// 3D를 켜고 끄는 일과 두 장면(첫 화면·실습)을 오가는 일: 고른 값 기억, 속도 재기, 못 켜면 원래 화면 그대로.
import { PREFS, cleanPref, fpsOf, nextMode, startMode } from './quality.js';

const KEY = 'coding-lab-3d';
const read = (s, k) => { try { return window[s].getItem(k); } catch { return null; } };
const write = (s, k, v) => { try { window[s].setItem(k, v); } catch { /* 막힌 저장소 */ } };

// paint(home): 켜진 첫 화면 장면에 지금 단계와 진도를 그려 넣는다 · slot: 좁은 화면에서 값 상자 3D가 들어갈 자리
export function createView3d({ host, slot, demo, next, select, frontBtn, onUnit, paint }) {
  let w = null, home = null, work = null, roomy = null, mode = 'off', turn = 0, view = 'home', entering = null, frames = null;
  const spot = document.createComment('3D 자리'); host.before(spot);
  const pref = () => cleanPref(read('localStorage', KEY));
  select.replaceChildren(...PREFS.map(([id, name]) => new Option(name, id, false, id === pref())));

  function arrive() { const then = entering; entering = null; then?.(); }
  function off() {
    turn++; const gone = w; if (host.previousSibling !== spot) spot.after(host); work?.dispose(); home?.dispose(); w = home = work = null; mode = 'off';
    gone?.dispose();
    document.body.classList.remove('has-3d'); delete document.body.dataset.mode3d;
    arrive(); // 들어가던 중에 3D가 꺼져도 실습은 열린다
  }
  function setMode(m) { mode = m; w.quality(m); document.body.dataset.mode3d = m; }

  // 지금 화면과 크기에 맞게 장면을 세운다. 카메라는 부르는 쪽이 정한다
  function stage() {
    const inWork = view === 'work', big = roomy();
    // 자리는 한 줄씩 보기 판 안에 있고 그 판은 3D 안에 붙으니, 세우기 전에 먼저 꺼내고 눕힌 뒤에 넣는다
    if ((big || !inWork) && host.previousSibling !== spot) spot.after(host);
    if (big) work.raise(); else work.lower();
    if (inWork && !big && host.parentNode !== slot) slot.append(host);
    home.group.visible = !inWork; work.group.visible = inWork;
    w.dom.style.touchAction = inWork && big ? 'none' : 'pan-y';
    w.show(!inWork || big || Boolean(frames)); // 좁은 실습 화면에서는 한 줄씩 볼 때만
    w.resize(); work.layout();
  }
  const scene = () => (view === 'work' ? work : home);

  async function start() {
    off();
    const my = turn, want = pref(), first = startMode(want, read('sessionStorage', KEY));
    if (first === 'off') return;
    let kit;
    try { kit = await Promise.all([import('./world.js'), import('./home3d.js'), import('./work3d.js')]); } catch { return; } // 인터넷이 끊겨 못 받음
    if (my !== turn) return;
    document.body.classList.add('has-3d'); // 크기를 재려면 자리가 먼저 있어야 한다
    try { w = kit[0].createWorld(host, { strict: want === 'auto', onLost: () => { if (my === turn) off(); } }); }
    catch { host.replaceChildren(); document.body.classList.remove('has-3d'); return; }
    roomy = kit[2].roomy;
    home = kit[1].createHome3d(w, { demo, next, onUnit }); work = kit[2].createWork3d(w);
    setMode(first); paint(home); stage(); if (frames) work.boxes(frames); scene().arrive();
    if (want !== 'auto') return;
    // 자동: 날아와 자리 잡을 때까지 속도를 재고, 느리면 한 단계씩 낮춘다
    for (;;) {
      const fps = fpsOf(await w.measure(2400)); if (my !== turn) return;
      const m = nextMode(mode, fps); document.body.dataset.fps = String(Math.round(fps || 0));
      write('sessionStorage', KEY, m);
      if (m === 'off') { off(); return; }
      if (m === mode) return;
      setMode(m);
    }
  }
  select.onchange = () => { write('localStorage', KEY, select.value); try { sessionStorage.removeItem(KEY); } catch { /* 무시 */ } start(); };
  frontBtn.onclick = () => { if (w) scene().sit(600); };
  addEventListener('resize', () => { if (w) { stage(); scene().sit(); } });
  start();
  return {
    get scene() { return home; },
    show(v) {
      if (v === view) return; view = v; if (!w) return;
      stage(); if (v === 'work') work.arrive(); else home.sit(700);
    },
    boxes(f) {
      const flip = Boolean(frames) !== Boolean(f); frames = f; if (!w) return;
      if (flip && !roomy()) { stage(); work.sit(); }
      work.boxes(f);
    },
    cheer() {
      if (!w || view !== 'work') return;
      work.cheer();
      // 세로가 짧으면 결과 칸 안에 숨는 「다음 실습」이 보이게
      if (roomy()) requestAnimationFrame(() => document.getElementById('passNext')?.scrollIntoView({ block: 'nearest' }));
    },
    // 3D면 모니터로 들어간 뒤, 아니면 바로
    enter(then) { entering = then; if (w && view === 'home') home.dive(arrive); else arrive(); }
  };
}
