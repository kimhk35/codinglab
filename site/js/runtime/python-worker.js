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
import sys, types, json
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
    return {'v': r, 't': t}
def _vars(d):
    return {k: _val(v) for k, v in list(d.items()) if not k.startswith('__') and not isinstance(v, (types.ModuleType, type))}
def _depth(frame):
    d = -1
    while frame is not None:
        if frame.f_code.co_filename == '<exec>': d += 1
        frame = frame.f_back
    return d
def trace_run(src, rec, limit, on_limit):
    g = {'__name__': '__main__'}
    n = [0]
    def tr(frame, event, arg):
        if frame.f_code.co_filename != '<exec>': return None
        if event == 'line':
            name = frame.f_code.co_name
            f = None if name == '<module>' else name
            rec(frame.f_lineno, f, json.dumps(_vars(g), ensure_ascii=False), json.dumps(_vars(frame.f_locals), ensure_ascii=False) if f else '', _depth(frame))
            n[0] += 1
            if n[0] >= limit:
                on_limit()
                raise _Stop()
        return tr
    code = compile(src, '<exec>', 'exec')
    sys.settrace(tr)
    try:
        exec(code, g)
    except _Stop:
        return 'truncated'
    finally:
        sys.settrace(None)
    rec(0, None, json.dumps(_vars(g), ensure_ascii=False), '', 0)
    return 'ok'
trace_run
`;
const traceRun = py.runPython(TRACER);
const TRACE_LIMIT = 1000;

onmessage = async ({ data }) => {
  if (data.type !== 'run' && data.type !== 'trace') return;
  text = ''; lineCount = 0; cut = false;
  const queue = [...data.stdin];
  py.setStdin({ stdin: () => (queue.length ? queue.shift() : undefined), autoEOF: true });
  let error = null, steps = null, truncated = false, early = false;
  try {
    if (data.type === 'trace') {
      steps = [];
      const rec = (line, func, g, l, depth) => { steps.push({ line, func: func ?? null, globals: JSON.parse(g), locals: l ? JSON.parse(l) : null, out: text, depth }); };
      // 한도에 닿으면 결과를 바로 보낸다. 학생 코드의 except 가 멈춤 신호를 삼켜 끝나지 않을 수 있어서다(화면 쪽이 일꾼을 새로 띄운다).
      const onLimit = () => { early = true; postMessage({ type: 'done', ok: true, stdout: text, error: null, steps, truncated: true, early: true }); };
      truncated = traceRun(data.code, rec, TRACE_LIMIT, onLimit) === 'truncated';
    } else {
      await py.runPythonAsync(data.code, { globals: py.globals.get('dict')(), filename: '<exec>' });
    }
  } catch (e) {
    error = cleanTrace(e.message);
  } finally {
    try { py.runPython('import sys; sys.stdout.flush(); sys.stderr.flush()'); } catch { /* 무시 */ }
  }
  if (cut) text += '\n… (출력이 너무 많아 앞의 ' + MAX_LINES + '줄만 보여 줘요)';
  if (!early) postMessage({ type: 'done', ok: !error, stdout: text, error, steps, truncated });
};
