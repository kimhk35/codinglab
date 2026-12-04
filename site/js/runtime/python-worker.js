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

onmessage = async ({ data }) => {
  if (data.type !== 'run') return;
  text = ''; lineCount = 0; cut = false;
  const queue = [...data.stdin];
  py.setStdin({ stdin: () => (queue.length ? queue.shift() : undefined), autoEOF: true });
  let error = null;
  try {
    await py.runPythonAsync(data.code, { globals: py.globals.get('dict')(), filename: '<exec>' });
  } catch (e) {
    error = cleanTrace(e.message);
  } finally {
    try { py.runPython('import sys; sys.stdout.flush(); sys.stderr.flush()'); } catch { /* 무시 */ }
  }
  if (cut) text += '\n… (출력이 너무 많아 앞의 ' + MAX_LINES + '줄만 보여 줘요)';
  postMessage({ type: 'done', ok: !error, stdout: text, error });
};
