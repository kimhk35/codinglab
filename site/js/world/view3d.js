// 3D를 켜고 끄는 일과 장면(첫 화면·실습·학습 지도·확인 화면)을 오가는 일: 고른 값 기억, 속도 재기, 못 켜면 원래 화면 그대로.
import { PREFS, cleanPref, fpsOf, nextMode, startMode } from './quality.js';

const KEY = 'coding-lab-3d';
const read = (s, k) => { try { return window[s].getItem(k); } catch { return null; } };
const write = (s, k, v) => { try { window[s].setItem(k, v); } catch { /* 막힌 저장소 */ } };

// paint(home): 켜진 첫 화면 장면에 지금 단계와 진도를 그려 넣는다 · slot: 좁은 화면에서 값 상자 3D가 들어갈 자리
// dialogs: { map, check, review } 3D 방을 못 쓸 때의 창. 방은 이 창의 내용을 빌려 쓴다
export function createView3d({ host, slot, demo, next, select, frontBtn, dialogs, onUnit, paint }) {
  let w = null, home = null, work = null, rooms = {}, roomy = null, mode = 'off', turn = 0, view = 'home', entering = null, frames = null;
  let room = null, opener = null; // 열린 방, 방을 연 단추
  const spot = document.createComment('3D 자리'); host.before(spot);
  const pref = () => cleanPref(read('localStorage', KEY));
  select.replaceChildren(...PREFS.map(([id, name]) => new Option(name, id, false, id === pref())));

  function arrive() { const then = entering; entering = null; then?.(); }
  // 방에서 나와 내용을 창에 돌려놓는다. 돌려준 값: 열려 있던 방 이름
  function leaveRoom() {
    if (!room) return null;
    const name = room.name; room.leave(); room.sheet.release(); room = null;
    document.body.classList.remove('in-room', 'room-map', 'room-check', 'room-review', 'room-flow', 'room-cards', 'room-quiz', 'room-dict', 'room-gallery'); return name;
  }
  function off() {
    turn++; const gone = w, was = leaveRoom(); if (host.previousSibling !== spot) spot.after(host);
    for (const r of Object.values(rooms)) r.dispose();
    work?.dispose(); home?.dispose(); w = home = work = null; rooms = {}; mode = 'off';
    gone?.dispose();
    document.body.classList.remove('has-3d'); delete document.body.dataset.mode3d;
    if (was) dialogs[was].showModal(); // 보던 것은 창으로 이어 본다
    arrive(); // 들어가던 중에 3D가 꺼져도 실습은 열린다
  }
  function setMode(m) { mode = m; w.quality(m); document.body.dataset.mode3d = m; }

  // 지금 화면과 크기에 맞게 장면을 세운다. 카메라는 부르는 쪽이 정한다
  function stage() {
    const big = roomy();
    if (room && !big) { const name = leaveRoom(); dialogs[name].showModal(); } // 창이 좁아지면 방 대신 창으로
    const inWork = view === 'work', mini = inWork && !big;
    // 자리는 한 줄씩 보기 판 안에 있고 그 판은 3D 안에 붙으니, 세우기 전에 먼저 꺼내고 눕힌 뒤에 넣는다
    if (!mini && host.previousSibling !== spot) spot.after(host);
    if (big) work.raise(); else work.lower();
    if (mini && host.parentNode !== slot) slot.append(host);
    home.group.visible = !inWork && !room; work.group.visible = inWork && !room;
    for (const r of Object.values(rooms)) r.group.visible = r === room;
    w.scene.fog.near = room ? 46 : 30; w.scene.fog.far = room ? 120 : 78;
    w.dom.style.touchAction = big && (inWork || room) ? 'none' : 'pan-y';
    w.show(!mini || Boolean(frames)); // 좁은 실습 화면에서는 한 줄씩 볼 때만
    w.resize(); work.layout(); room?.layout();
  }
  const scene = () => room || (view === 'work' ? work : home);

  async function start() {
    off();
    const my = turn, want = pref(), first = startMode(want, read('sessionStorage', KEY));
    if (first === 'off') return;
    let kit;
    try { kit = await Promise.all([import('./world.js'), import('./home3d.js'), import('./work3d.js'), import('./rooms.js'), import('./flow-room.js')]); } catch { return; } // 인터넷이 끊겨 못 받음
    if (my !== turn) return;
    document.body.classList.add('has-3d'); // 크기를 재려면 자리가 먼저 있어야 한다
    try { w = kit[0].createWorld(host, { strict: want === 'auto', onLost: () => { if (my === turn) off(); } }); }
    catch { host.replaceChildren(); document.body.classList.remove('has-3d'); return; }
    roomy = kit[2].roomy;
    home = kit[1].createHome3d(w, { demo, next, onUnit }); work = kit[2].createWork3d(w);
    rooms = { map: kit[3].createMapRoom(w), check: kit[3].createCheckRoom(w), review: kit[3].createReviewRoom(w), cards: kit[3].createCardsRoom(w), quiz: kit[3].createQuizRoom(w), dict: kit[3].createDictRoom(w), gallery: kit[3].createGalleryRoom(w), flow: kit[4].createFlowRoom(w) };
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

  // 방 닫기. 열려 있었으면 true
  function close() {
    if (!room) return false;
    leaveRoom(); stage(); scene().arrive();
    opener?.focus?.({ preventScroll: true }); opener = null; return true;
  }
  addEventListener('keydown', e => { if (e.key === 'Escape' && room && !document.querySelector('dialog[open]')) close(); });

  start();
  return {
    get scene() { return home; },
    get room() { return room?.name || null; },
    show(v) {
      const was = leaveRoom();
      if (v === view && !was) return; view = v; opener = null; if (!w) return;
      stage(); if (v === 'work') work.arrive(); else if (was) home.arrive(); else home.sit(700);
    },
    // 3D 방을 연다. 3D가 아니거나 좁으면 false(부른 쪽이 창을 연다)
    open(name, data) {
      if (!w || !roomy() || document.querySelector('dialog[open]')) return false;
      const again = room?.name === name;
      if (!again) {
        if (!room) opener = document.activeElement;
        leaveRoom(); room = rooms[name]; room.sheet.hold(dialogs[name]); document.body.classList.add('in-room', 'room-' + name); stage();
      }
      room.open(data); if (!again) { room.arrive(); room.focus(); }
      return true;
    },
    close,
    boxes(f) {
      const flip = Boolean(frames) !== Boolean(f); frames = f; if (!w) return;
      if (flip && !roomy()) { stage(); work.sit(); }
      work.boxes(f);
    },
    cheer(stars) {
      if (!w || view !== 'work') return;
      work.cheer(stars);
      // 세로가 짧으면 결과 칸 안에 숨는 「다음 실습」이 보이게
      if (roomy()) requestAnimationFrame(() => document.getElementById('passNext')?.scrollIntoView({ block: 'nearest' }));
    },
    // 3D면 모니터로 들어간 뒤, 아니면 바로
    enter(then) { entering = then; if (w && view === 'home' && !room) home.dive(arrive); else arrive(); }
  };
}
