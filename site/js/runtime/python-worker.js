// Pyodide 일꾼: 화면과 따로 Python을 실행한다.
import { loadPyodide } from '../../vendor/pyodide/pyodide.mjs';

const MAX_LINES = 5000;
const indexURL = new URL('../../vendor/pyodide/', import.meta.url).href;
let lines = [], cut = false;
const push = s => { if (lines.length < MAX_LINES) lines.push(s); else cut = true; };

const py = await loadPyodide({ indexURL, stdout: push, stderr: push });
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
  lines = []; cut = false;
  const queue = [...data.stdin];
  py.setStdin({ stdin: () => (queue.length ? queue.shift() : undefined), autoEOF: true });
  py.setStdout({ batched: push });
  py.setStderr({ batched: push });
  let error = null;
  try {
    await py.runPythonAsync(data.code, { globals: py.globals.get('dict')(), filename: '<exec>' });
  } catch (e) {
    error = cleanTrace(e.message);
  }
  if (cut) lines.push('… (출력이 너무 많아 앞의 ' + MAX_LINES + '줄만 보여 줘요)');
  postMessage({ type: 'done', ok: !error, stdout: lines.join('\n'), error });
};
