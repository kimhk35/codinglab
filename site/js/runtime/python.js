import { loadFailMessage } from '../offline.js';
// 화면 쪽 Python 실행기 손잡이.
// createPythonRunner({onProgress}) → { ready, run(code, stdin), trace(code, stdin), stop() }
export function createPythonRunner({ onProgress = () => {} } = {}) {
  let worker, readyP, pending = null;

  function spawn() {
    onProgress('Python 실행기를 준비하고 있어요…');
    worker = new Worker(new URL('./python-worker.js', import.meta.url), { type: 'module' });
    readyP = new Promise((ok, fail) => {
      worker.onmessage = ({ data }) => {
        if (data.type === 'ready') { onProgress(''); ok(); }
        else if (data.type === 'done' && pending) {
          const p = pending; pending = null;
          // 단계 한도로 일찍 받은 결과: 일꾼이 아직 끝나지 않은 반복을 돌고 있을 수 있어 새로 띄운다.
          if (data.early) { worker.terminate(); spawn(); }
          p.resolve(data);
        }
      };
      worker.onerror = e => { onProgress(loadFailMessage('Python')); fail(e); };
    });
    readyP.catch(() => {});
  }
  spawn();

  // 준비 전에 불러도 기다리는 동안 중지할 수 있게 pending 을 먼저 잡는다.
  function send(type, code, stdin) {
    return new Promise(resolve => {
      const job = { resolve }; pending = job;
      readyP.then(
        () => { if (pending === job) worker.postMessage({ type, code, stdin }); },
        () => { if (pending === job) { pending = null; resolve({ ok: false, stdout: '', error: loadFailMessage('Python'), steps: [], truncated: false }); } }
      );
    });
  }

  return {
    get ready() { return readyP; },
    run: (code, stdin = []) => send('run', code, stdin).then(d => ({ ok: d.ok, stdout: d.stdout, error: d.error })),
    trace: (code, stdin = []) => send('trace', code, stdin).then(d => ({ ok: d.ok, stdout: d.stdout, error: d.error, steps: d.steps || [], meta: d.meta || { conds: {}, loops: [] }, truncated: Boolean(d.truncated) })),
    stop() {
      worker.terminate();
      if (pending) { const p = pending; pending = null; p.resolve({ ok: false, stdout: '', error: 'KeyboardInterrupt', steps: [], truncated: false }); }
      spawn();
    }
  };
}
