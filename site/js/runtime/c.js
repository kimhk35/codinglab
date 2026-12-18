// 화면 쪽 C 실행기 손잡이(picoc 일꾼). 다른 언어 손잡이와 같은 모양: { ready, run, trace, stop }
// 한 줄씩 보기는 일꾼 안의 c-trace.js(작은 C 해석기)가 기록을 만든다.
import { loadFailMessage } from '../offline.js';

export function createCRunner({ onProgress = () => {} } = {}) {
  let worker, readyP, pending = null;

  function spawn() {
    onProgress('C 실행기를 준비하고 있어요…');
    worker = new Worker(new URL('./c-worker.js', import.meta.url), { type: 'module' });
    readyP = new Promise((ok, fail) => {
      worker.onmessage = ({ data }) => {
        if (data.type === 'ready') { onProgress(''); ok(); }
        else if (data.type === 'done' && pending) { const p = pending; pending = null; p.resolve(data); }
      };
      worker.onerror = e => { onProgress(loadFailMessage('C')); fail(e); };
    });
    readyP.catch(() => {});
  }
  spawn();

  function send(type, code, stdin) {
    return new Promise(resolve => {
      const job = { resolve }; pending = job;
      readyP.then(
        () => { if (pending === job) worker.postMessage({ type, code, stdin }); },
        () => { if (pending === job) { pending = null; resolve({ ok: false, stdout: '', error: loadFailMessage('C'), steps: [] }); } }
      );
    });
  }

  return {
    get ready() { return readyP; },
    run: (code, stdin = []) => send('run', code, stdin).then(d => ({ ok: d.ok, stdout: d.stdout, error: d.error })),
    trace: (code, stdin = []) => send('trace', code, stdin).then(d => ({ ok: d.ok, stdout: d.stdout, error: d.error, steps: d.steps || [], meta: d.meta || { conds: {}, loops: [] }, truncated: Boolean(d.truncated) })),
    stop() {
      worker.terminate();
      if (pending) { const p = pending; pending = null; p.resolve({ ok: false, stdout: '', error: 'KeyboardInterrupt', steps: [] }); }
      spawn();
    }
  };
}
