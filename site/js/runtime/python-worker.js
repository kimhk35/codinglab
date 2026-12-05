// Pyodide 일꾼: 화면과 따로 Python을 실행한다.
import { loadPyodide } from '../../vendor/pyodide/pyodide.mjs';

const MAX_LINES = 5000;
const indexURL = new URL('../../vendor/pyodide/', import.meta.url).href;
const decoder = new TextDecoder();
let text = '', lineCount = 0, cut = false;

// 출력 글자를 받은 그대로 모은다(줄바꿈 없는 출력도 놓치지 않게). 줄 수가 넘치면 버린다.
function write(buf) {
  if (!cut) {
    const s = decoder.decode(buf, { stream: true });
    for (const ch of s) {
      if (ch === '\n' && ++lineCount >= MAX_LINES) { cut = true; break; }
      text += ch;
    }
  }
  return buf.length;
}

const py = await loadPyodide({ indexURL });
py.setStdout({ write });
py.setStderr({ write });
postMessage({ type: 'ready' });

// Pyodide 내부 줄은 지우고 학생 코드(<exec>) 부분만 남긴다.
function cleanTrace(msg) {
  const ls = String(msg).split('\n');
  const start = ls.findIndex(l => l.includes('File "<exec>"'));
  if (start < 0) return ls.filter(l => !/\/lib\/python|_pyodide/.test(l)).join('\n').trim();
  return ['Traceback (most recent call last):', ...ls.slice(start)].join('\n').trim();
}

// 한 줄씩 보기용 추적기. 학생 코드(<exec>)의 line 사건마다 상태를 rec 로 넘긴다.
const TRACER = `
import sys, types, json, ast
class _Stop(BaseException): pass
def _val(o):
    if isinstance(o, types.FunctionType): return {'v': o.__name__, 't': '함수'}
    if isinstance(o, bool): t = '참거짓'
    elif isinstance(o, (int, float)): t = '수'
    elif isinstance(o, str): t = '글자'
    elif isinstance(o, (list, tuple)): t = '리스트'
    elif o is None: t = '없음'
    else: t = '기타'
    r = repr(o)
    if len(r) > 40: r = r[:37] + '...'
    v = {'v': r, 't': t}
    if isinstance(o, (list, tuple)):
        v['n'] = len(o)
        v['items'] = [(x if len(x) <= 20 else x[:17] + '...') for x in (repr(e) for e in list(o)[:20])]
    return v
def _vars(d):
    return {k: _val(v) for k, v in list(d.items()) if not k.startswith('__') and not isinstance(v, (types.ModuleType, type))}
def _depth(frame):
    d = -1
    while frame is not None:
        if frame.f_code.co_filename == '<exec>': d += 1
        frame = frame.f_back
    return d
def _stack(frame, g):
    fs = []
    while frame is not None:
        if frame.f_code.co_filename == '<exec>' and frame.f_code.co_name != '<module>':
            fs.append({'func': frame.f_code.co_name, 'vars': _vars(frame.f_locals)})
        frame = frame.f_back
    fs = fs[:12]
    fs.reverse()
    return [{'func': '<module>', 'vars': _vars(g)}] + fs
_IMPURE = (ast.Call, ast.NamedExpr, ast.Await, ast.Yield, ast.YieldFrom)
def _pure(node):
    return not any(isinstance(x, _IMPURE) for x in ast.walk(node))
def _span(body):
    return [body[0].lineno, max(x.end_lineno for x in body)] if body else None
def _meta(tree, src):
    lines = src.split(chr(10))
    conds, loops = {}, []
    for node in ast.walk(tree):
        if isinstance(node, (ast.If, ast.While)):
            head = lines[node.lineno - 1].lstrip()
            kind = 'while' if isinstance(node, ast.While) else ('elif' if head.startswith('elif') else 'if')
            conds[node.lineno] = {'src': ast.unparse(node.test), 'kind': kind, 'body': _span(node.body), 'orelse': _span(node.orelse), 'pure': _pure(node.test)}
        if isinstance(node, ast.For):
            loops.append({'line': node.lineno, 'end': node.end_lineno, 'kind': 'for',
                          'target': node.target.id if isinstance(node.target, ast.Name) else None,
                          'iter': node.iter.id if isinstance(node.iter, ast.Name) else None})
        elif isinstance(node, ast.While):
            loops.append({'line': node.lineno, 'end': node.end_lineno, 'kind': 'while', 'target': None, 'iter': None})
    loops.sort(key=lambda x: x['line'])
    return {'conds': conds, 'loops': loops}
class _Sub(ast.NodeTransformer):
    def __init__(self, frame): self.frame = frame
    def visit_Name(self, node):
        for d in (self.frame.f_locals, self.frame.f_globals):
            if node.id in d and not callable(d[node.id]):
                return ast.Name(id=_val(d[node.id])['v'], ctx=ast.Load())
        return node
def _cond(info, frame):
    if not info['pure']: return None
    try:
        test = ast.parse(info['src'], mode='eval').body
        val = bool(eval(compile(ast.Expression(test), '<cond>', 'eval'), frame.f_globals, frame.f_locals))
        return {'sub': ast.unparse(_Sub(frame).visit(ast.parse(info['src'], mode='eval').body)), 'val': val}
    except Exception:
        return None
def trace_run(src, rec, limit, on_limit, on_meta):
    g = {'__name__': '__main__'}
    n = [0]
    rets = []
    tree = ast.parse(src, '<exec>')
    meta = _meta(tree, src)
    on_meta(json.dumps(meta, ensure_ascii=False))
    def step(frame, line, f):
        st = {'line': line, 'func': f, 'globals': _vars(g), 'locals': _vars(frame.f_locals) if f else None,
              'depth': _depth(frame) if f is not None or line else 0, 'stack': _stack(frame, g) if line else [{'func': '<module>', 'vars': _vars(g)}]}
        if line and line in meta['conds']:
            c = _cond(meta['conds'][line], frame)
            if c is not None: st['cond'] = c
        if rets:
            st['rets'] = list(rets)
            rets.clear()
        rec(json.dumps(st, ensure_ascii=False))
    def tr(frame, event, arg):
        if frame.f_code.co_filename != '<exec>': return None
        name = frame.f_code.co_name
        if event == 'line':
            step(frame, frame.f_lineno, None if name == '<module>' else name)
            n[0] += 1
            if n[0] >= limit:
                on_limit()
                raise _Stop()
        elif event == 'return' and name != '<module>':
            r = dict(_val(arg))
            r['func'] = name
            rets.append(r)
        return tr
    code = compile(tree, '<exec>', 'exec')
    sys.settrace(tr)
    try:
        exec(code, g)
    except _Stop:
        return 'truncated'
    finally:
        sys.settrace(None)
    step(sys._getframe(), 0, None)
    return 'ok'
trace_run
`;
const traceRun = py.runPython(TRACER, { filename: '<tracer>' });
const TRACE_LIMIT = 1000;

onmessage = async ({ data }) => {
  if (data.type !== 'run' && data.type !== 'trace') return;
  text = ''; lineCount = 0; cut = false;
  const queue = [...data.stdin];
  py.setStdin({ stdin: () => (queue.length ? queue.shift() : undefined), autoEOF: true });
  let error = null, steps = null, meta = null, truncated = false, early = false;
  try {
    if (data.type === 'trace') {
      steps = [];
      const rec = j => { const st = JSON.parse(j); st.out = text; steps.push(st); };
      const onMeta = j => { meta = JSON.parse(j); };
      // 한도에 닿으면 결과를 바로 보낸다. 학생 코드의 except 가 멈춤 신호를 삼켜 끝나지 않을 수 있어서다(화면 쪽이 일꾼을 새로 띄운다).
      const onLimit = () => { early = true; postMessage({ type: 'done', ok: true, stdout: text, error: null, steps, meta, truncated: true, early: true }); };
      truncated = traceRun(data.code, rec, TRACE_LIMIT, onLimit, onMeta) === 'truncated';
    } else {
      await py.runPythonAsync(data.code, { globals: py.globals.get('dict')(), filename: '<exec>' });
    }
  } catch (e) {
    error = cleanTrace(e.message);
  } finally {
    try { py.runPython('import sys; sys.stdout.flush(); sys.stderr.flush()'); } catch { /* 무시 */ }
  }
  if (cut) text += '\n… (출력이 너무 많아 앞의 ' + MAX_LINES + '줄만 보여 줘요)';
  if (!early) postMessage({ type: 'done', ok: !error, stdout: text, error, steps, meta, truncated });
};
