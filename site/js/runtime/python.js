// 화면 쪽 Python 실행기 손잡이.
// createPythonRunner({onProgress}) → { ready, run(code, stdin), stop() }
export function createPythonRunner({ onProgress = () => {} } = {}) {
  let worker, readyP, pending = null;

  function spawn() {
    onProgress('Python 실행기를 준비하고 있어요…');
    worker = new Worker(new URL('./python-worker.js', import.meta.url), { type: 'module' });
    readyP = new Promise((ok, fail) => {
      worker.onmessage = ({ data }) => {
        if (data.type === 'ready') { onProgress(''); ok(); }
        else if (data.type === 'done' && pending) { const p = pending; pending = null; p.resolve({ ok: data.ok, stdout: data.stdout, error: data.error }); }
      };
      worker.onerror = e => { onProgress('실행기를 불러오지 못했어요. 인터넷 연결을 확인하고 새로고침하세요.'); fail(e); };
    });
    readyP.catch(() => {});
  }
  spawn();

  return {
    get ready() { return readyP; },
    async run(code, stdin = []) {
      await readyP;
      return new Promise(resolve => { pending = { resolve }; worker.postMessage({ type: 'run', code, stdin }); });
    },
    stop() {
      worker.terminate();
      if (pending) { const p = pending; pending = null; p.resolve({ ok: false, stdout: '', error: 'KeyboardInterrupt' }); }
      spawn();
    }
  };
}
