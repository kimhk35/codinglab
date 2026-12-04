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
    // 준비 전에 불러도 기다리는 동안 중지할 수 있게 pending 을 먼저 잡는다.
    run(code, stdin = []) {
      return new Promise(resolve => {
        const job = { resolve }; pending = job;
        readyP.then(
          () => { if (pending === job) worker.postMessage({ type: 'run', code, stdin }); },
          () => { if (pending === job) { pending = null; resolve({ ok: false, stdout: '', error: '실행기를 불러오지 못했어요. 인터넷 연결을 확인하고 새로고침하세요.' }); } }
        );
      });
    },
    stop() {
      worker.terminate();
      if (pending) { const p = pending; pending = null; p.resolve({ ok: false, stdout: '', error: 'KeyboardInterrupt' }); }
      spawn();
    }
  };
}
