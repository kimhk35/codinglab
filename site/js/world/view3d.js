// 3D를 켜고 끄는 일: 고른 값 기억, 속도 재기, 못 켜면 원래 화면 그대로 두기.
import { PREFS, cleanPref, fpsOf, nextMode, startMode } from './quality.js';

const KEY = 'coding-lab-3d';
const read = (s, k) => { try { return window[s].getItem(k); } catch { return null; } };
const write = (s, k, v) => { try { window[s].setItem(k, v); } catch { /* 막힌 저장소 */ } };

// paint(scene): 켜진 장면에 지금 단계와 진도를 그려 넣는다
export function createView3d({ host, demo, next, select, frontBtn, onUnit, paint }) {
  let scene = null, mode = 'off', turn = 0, visible = true, entering = null;
  const pref = () => cleanPref(read('localStorage', KEY));
  select.replaceChildren(...PREFS.map(([id, name]) => new Option(name, id, false, id === pref())));

  function off() {
    turn++; const s = scene; scene = null; mode = 'off';
    s?.dispose(); document.body.classList.remove('has-3d'); delete document.body.dataset.mode3d;
    arrive(); // 들어가던 중에 3D가 꺼져도 실습은 열린다
  }
  function arrive() { const then = entering; entering = null; then?.(); }
  function setMode(m) { mode = m; scene.quality(m); document.body.dataset.mode3d = m; }

  async function start() {
    off();
    const my = turn, want = pref(), first = startMode(want, read('sessionStorage', KEY));
    if (first === 'off') return;
    let createHome3d;
    try { ({ createHome3d } = await import('./home3d.js')); } catch { return; } // 인터넷이 끊겨 못 받음
    if (my !== turn) return;
    document.body.classList.add('has-3d'); // 크기를 재려면 자리가 먼저 있어야 한다
    try { scene = createHome3d(host, { demo, next, strict: want === 'auto', onUnit, onLost: () => { if (my === turn) off(); } }); }
    catch { host.replaceChildren(); document.body.classList.remove('has-3d'); return; }
    setMode(first); paint(scene); scene.show(visible); if (visible) scene.arrive();
    if (want !== 'auto') return;
    // 자동: 날아와 자리 잡을 때까지 속도를 재고, 느리면 한 단계씩 낮춘다
    for (;;) {
      const fps = fpsOf(await scene.measure(2400)); if (my !== turn) return;
      const m = nextMode(mode, fps); document.body.dataset.fps = String(Math.round(fps || 0));
      write('sessionStorage', KEY, m);
      if (m === 'off') { off(); return; }
      if (m === mode) return;
      setMode(m);
    }
  }
  select.onchange = () => { write('localStorage', KEY, select.value); try { sessionStorage.removeItem(KEY); } catch { /* 무시 */ } start(); };
  frontBtn.onclick = () => scene?.front();
  start();
  return {
    get scene() { return scene; },
    show(on) { if (on === visible) return; visible = on; scene?.show(on); },
    // 3D면 모니터로 들어간 뒤, 아니면 바로
    enter(then) { entering = then; if (scene && visible) scene.dive(arrive); else arrive(); }
  };
}
