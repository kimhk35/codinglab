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
import sys, types, json, ast, reprlib
class _Stop(BaseException): pass
_R = reprlib.Repr()
_R.maxlist = 10; _R.maxtuple = 10; _R.maxdict = 6; _R.maxset = 6; _R.maxstring = 36; _R.maxlong = 36; _R.maxother = 36; _R.maxlevel = 3
def _short(o, n):
    try: r = _R.repr(o)
    except Exception: r = '?'
    return r if len(r) <= n else r[:n - 3] + '...'
def _val(o):
    if isinstance(o, types.FunctionType): return {'v': o.__name__, 't': '함수'}
    if isinstance(o, bool): t = '참거짓'
    elif isinstance(o, (int, float)): t = '수'
    elif isinstance(o, str): t = '글자'
    elif isinstance(o, (list, tuple)): t = '리스트'
    elif isinstance(o, dict): t = '딕셔너리'
    elif o is None: t = '없음'
    else: t = '기타'
    v = {'v': _short(o, 40), 't': t}
    if isinstance(o, (list, tuple)):
        v['n'] = len(o)
        v['items'] = [_short(e, 20) for e in o[:20]]
    elif isinstance(o, dict):
        ks = list(o.keys())[:12]
        v['n'] = len(o)
        v['keys'] = [_short(k, 14) for k in ks]
        v['items'] = [_short(o[k], 20) for k in ks]
    return v
def _vars(d):
    return {k: _val(v) for k, v in list(d.items()) if not k.startswith('__') and not isinstance(v, (types.ModuleType, type))}
# 화면에 보여 줄 학생 코드 틀인가: 모듈·보통 함수만(내포식·제너레이터·클래스 본문은 뺀다)
def _shown(code):
    if code.co_filename != '<exec>': return False
    if code.co_name == '<module>': return True
    if code.co_name.startswith('<'): return False
    if not (code.co_flags & 1): return False
    if code.co_flags & 0x2a0: return False
    return True
def _depth(frame):
    d = -1
    while frame is not None:
        if _shown(frame.f_code): d += 1
        frame = frame.f_back
    return d
def _stack(frame, gv):
    fs = []
    while frame is not None:
        if _shown(frame.f_code) and frame.f_code.co_name != '<module>':
            fs.append({'func': frame.f_code.co_name, 'vars': _vars(frame.f_locals)})
        frame = frame.f_back
    fs = fs[:12]
    fs.reverse()
    return [{'func': '<module>', 'vars': gv}] + fs
# 미리 계산해도 안전한 조건: 이름·상수·연산·비교·자리 꺼내기만
_OK = (ast.Expression, ast.Name, ast.Constant, ast.BinOp, ast.BoolOp, ast.Compare, ast.UnaryOp, ast.Subscript, ast.Slice,
       ast.Tuple, ast.List, ast.Load, ast.operator, ast.boolop, ast.cmpop, ast.unaryop)
_SAFE = (int, float, str, bool, type(None), list, tuple, dict, set, frozenset, range)
def _pure(node):
    return all(isinstance(x, _OK) for x in ast.walk(node))
def _safe_value(v):
    if type(v) not in _SAFE: return False
    if type(v) in (list, tuple, set, frozenset):
        if len(v) > 1000: return False
        return all(type(e) in _SAFE and type(e) not in (list, tuple, dict, set, frozenset) for e in v)
    if type(v) is dict:
        if len(v) > 1000: return False
        return all(type(e) in _SAFE and type(e) not in (list, tuple, dict, set, frozenset) for e in list(v.keys()) + list(v.values()))
    return True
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
def _lookup(frame, name):
    if name in frame.f_locals: return True, frame.f_locals[name]
    if name in frame.f_globals: return True, frame.f_globals[name]
    return False, None
def _cond(info, frame):
    if not info['pure']: return None
    try:
        test = ast.parse(info['src'], mode='eval').body
        vals = {}
        for x in ast.walk(test):
            if isinstance(x, ast.Name):
                ok, v = _lookup(frame, x.id)
                if not ok or not _safe_value(v): return None
                vals[x.id] = v
        val = bool(eval(compile(ast.Expression(test), '<cond>', 'eval'), {'__builtins__': {}}, vals))
        class _Sub(ast.NodeTransformer):
            def visit_Name(self, node):
                return ast.Name(id=_short(vals[node.id], 40), ctx=ast.Load())
        return {'sub': ast.unparse(_Sub().visit(ast.parse(info['src'], mode='eval').body)), 'val': val}
    except Exception:
        return None
def trace_run(src, rec, limit, on_limit, on_meta):
    g = {'__name__': '__main__'}
    n = [0]
    err = set()
    tree = ast.parse(src, '<exec>')
    meta = _meta(tree, src)
    on_meta(json.dumps(meta, ensure_ascii=False))
    def bump():
        n[0] += 1
        if n[0] >= limit:
            on_limit()
            raise _Stop()
    def step(frame, line, f):
        gv = _vars(g)
        st = {'line': line, 'func': f, 'depth': _depth(frame) if line else 0,
              'stack': _stack(frame, gv) if line else [{'func': '<module>', 'vars': gv}]}
        if line and line in meta['conds']:
            c = _cond(meta['conds'][line], frame)
            if c is not None: st['cond'] = c
        rec(json.dumps(st, ensure_ascii=False))
    # 함수에서 돌아온 순간: 부른 쪽 줄에서, 돌아온 뒤의 상태와 돌려준 값을 기록한다
    def back(caller, name, arg):
        cn = caller.f_code.co_name
        r = dict(_val(arg))
        r['func'] = name
        st = {'line': caller.f_lineno, 'func': None if cn == '<module>' else cn, 'depth': _depth(caller),
              'stack': _stack(caller, _vars(g)), 'back': True, 'ret': r}
        rec(json.dumps(st, ensure_ascii=False))
    def tr(frame, event, arg):
        code = frame.f_code
        if not _shown(code): return None
        name = code.co_name
        if event == 'line':
            err.discard(id(frame))
            step(frame, frame.f_lineno, None if name == '<module>' else name)
            bump()
        elif event == 'exception':
            err.add(id(frame))
        elif event == 'return' and name != '<module>':
            if id(frame) in err:
                err.discard(id(frame))
            else:
                caller = frame.f_back
                while caller is not None and not _shown(caller.f_code): caller = caller.f_back
                if caller is not None:
                    back(caller, name, arg)
                    bump()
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
      const rec = j => {
        const st = JSON.parse(j); st.out = text;
        st.globals = st.stack[0].vars; st.locals = st.func ? st.stack[st.stack.length - 1].vars : null;
        steps.push(st);
      };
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
