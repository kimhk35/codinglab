// 실습 화면의 3D 방: 과제 판(왼쪽), 모니터(편집기·결과), 단원 표지판(위), 눌리는 조작대와 값 상자(아래).
// 정면에서는 z=0 평면의 100px 이 화면 100px 과 똑같아 글자가 기울거나 흐려지지 않는다.
import { Group, Mesh, RoundedBoxGeometry, Shape, ExtrudeGeometry, MeshStandardMaterial } from '../lib/three-kit.js';
import { V, ease } from './world.js';
import { createCubes } from './cubes.js';

const $ = id => document.getElementById(id);
const TOP = 62, DESK = 122, CUBES = 146, EDGE = 15; // 표지판 높이, 책상 높이, 값 상자 자리, 모니터 테두리(px)
export const roomy = () => innerWidth >= 960 && innerHeight >= 600; // 이보다 좁으면 값 상자만 3D

// 조작대 자판: 단추, 폭(px), 색, 언제 보이는지
const stepping = () => !$('stepPanel').hidden, self = () => document.body.classList.contains('mode-self');
const KEYS = [
  ['runBtn', 158, 'orange', () => !self()],
  ['stepBtn', 152, 'white', () => !self() && !stepping()],
  ['stopBtn', 92, 'white', () => !self() && !stepping()],
  ['cmpBtn', 230, 'orange', self],
  ['download', 108, 'white', () => !stepping()],
  ['viewSet3dBtn', 64, 'orange', () => !stepping()], // Q-3 ④ 글자·읽기 설정
  ['stepPrev', 104, 'white', stepping],
  ['stepNext', 140, 'green', stepping],
  ['stepExit', 190, 'white', stepping]
];

export function createWork3d(w) {
  const { mat, host } = w, room = new Group(), set = new Group(); // set: 넓은 화면에서만 있는 것
  w.scene.add(room); room.add(set);
  const desk = w.box(1, .5, 6.4, mat.desk, 0, -.25, 1.6, .16, room);
  const panel = new Group(); panel.rotation.x = -.5; panel.position.set(0, .26, 3.4); panel.scale.setScalar(.8); set.add(panel);
  const cubes = createCubes(w, room);
  let full = false, pins = [], board = null, step = 0, parts = {}, keys = [], at = null, watch = null, busy = false;

  // 크기가 바뀌는 물건: 모서리가 늘어나지 않게 모양을 새로 만든다
  function part(name, m, pw, ph, pd, x, y, z, r, parent = set) {
    let o = parts[name]; const key = [pw, ph, pd].map(v => v.toFixed(2)).join();
    if (!o) { o = parts[name] = new Mesh(undefined, m); o.castShadow = o.receiveShadow = true; parent.add(o); }
    if (o.userData.key !== key) { o.geometry?.dispose(); o.geometry = new RoundedBoxGeometry(pw, ph, pd, 3, Math.min(r, pw / 2.1, ph / 2.1, pd / 2.1)); o.userData.key = key; }
    o.position.set(x, y, z); return o;
  }

  // ---------- 조작대 ----------
  function buildKeys() {
    keys = KEYS.map(([id, wpx, color, on]) => {
      const el = $(id), g = new Group(), cw = wpx / 100; panel.add(g);
      w.box(cw + .08, .56, .12, mat.black, 0, 0, .02, .05, g);
      const cap = w.box(cw, .46, .3, mat[color], 0, 0, .2, .08, g), pin = w.pin(el, 0, 0, .16, cap);
      el.classList.add('k3d'); el.style.setProperty('--w', wpx + 'px');
      const rest = () => (el.disabled ? .1 : .2);
      const press = () => w.tween(210, k => { cap.position.z = rest() - Math.sin(k * Math.PI) * .14; });
      el.addEventListener('click', press);
      return { el, g, cap, pin, cw, color, on, rest, off() { el.removeEventListener('click', press); el.classList.remove('k3d'); } };
    });
  }
  function placeKeys() {
    const shown = keys.filter(k => k.on()), gap = .13, total = shown.reduce((a, k) => a + k.cw + gap, -gap);
    let x = -total / 2;
    for (const k of keys) {
      const on = shown.includes(k); k.g.visible = on; if (!on) continue;
      k.g.position.x = x + k.cw / 2; x += k.cw + gap;
      k.cap.material = k.el.classList.contains('urgent') ? mat.red : k.el.disabled ? mat.edge : mat[k.color]; k.cap.position.z = k.rest();
    }
    part('panel', mat.dark, total + .34, .8, .34, 0, 0, -.16, .1, panel);
    w.wake(4);
  }

  // ---------- 자리 잡기(px 로 계산해 공간에 놓는다) ----------
  function layout() {
    const W = host.clientWidth, H = host.clientHeight; if (!full || !W || !H) return;
    const cy = H / 200 - DESK / 100, X = px => (px - W / 2) / 100, Y = px => cy + (H / 2 - px) / 100;
    const even = v => Math.round(v / 2) * 2, wide = Math.min(W - 60, 1340), x0 = Math.round((W - wide) / 2);
    const bw = even(Math.max(350, Math.min(490, wide * .37))), top = TOP + 24 + EDGE, bh = even(H - DESK - 14 - top);
    const mx = x0 + bw + 26 + EDGE * 2, mw = even(x0 + wide - mx - EDGE), mh = even(bh - CUBES * step);
    const put = (pin, l, t, pw, ph) => { pin.position.set(X(l + pw / 2), Y(t + ph / 2), 0); pin.element.style.width = pw + 'px'; pin.element.style.height = ph + 'px'; };
    // 과제 판
    board.g.position.set(X(x0 + EDGE + bw / 2), Y(top + bh / 2), 0);
    board.el.style.width = bw + 'px'; board.el.style.height = bh + 'px';
    part('board', mat.white, bw / 100 + .3, bh / 100 + .3, .34, 0, 0, -.19, .14, board.g);
    part('tray', mat.orange, bw / 100 + .3, .2, .7, 0, -bh / 200 - .22, -.05, .08, board.g);
    // 모니터
    put(at.ide, mx, top, mw, mh);
    const cx = X(mx + mw / 2), my = Y(top + mh / 2), low = my - mh / 200;
    part('screen', mat.dark, (mw + EDGE * 2) / 100, (mh + EDGE * 2) / 100, .5, cx, my, -.27, .16);
    part('neck', mat.edge, 1.1, Math.max(.3, low + .4), .4, cx, low / 2, -.9, .1); part('foot', mat.edge, 3.4, .16, 1.3, cx, .08, -.8, .07);
    // 표지판
    const rw = even(wide); put(at.route, Math.round((W - rw) / 2), 10, rw, TOP);
    part('beam', mat.navy, rw / 100 + .24, TOP / 100 + .14, .4, X(W / 2), Y(10 + TOP / 2), -.22, .12);
    for (const s of [-1, 1]) part('rope' + s, mat.edge, .07, 3, .07, s * rw / 260, Y(10) + 1.5, -.25, .03);
    desk.geometry.dispose(); desk.geometry = new RoundedBoxGeometry(W / 100 + 6, .5, 6.4, 3, .16);
    const D = seat().p.z; panel.scale.setScalar(1.22 * (D - 3.4) / D); // 화면 높이가 달라도 조작대는 같은 크기로 보이게
    cubes.group.position.set(cx, 0, .35); cubes.avail = mw / 100 * .9;
    w.wake(6);
  }
  function seat() {
    const H = host.clientHeight, D = H / 100 / (2 * Math.tan(w.cam.fov * Math.PI / 360)), y = H / 200 - DESK / 100;
    return { t: V(0, y, 0), p: V(0, y, D), turn: .55, up: [1.05, 1.62] };
  }
  const miniSeat = () => ({ t: V(0, .62, 0), p: V(0, 1.9, w.fit(7.6, 2)), turn: .5, up: [.9, 1.5] });
  const sit = (ms = 0) => { document.body.classList.remove('turned'); w.fly(full ? seat() : miniSeat(), ms); };

  // ---------- 넓은 화면으로 세우기·되돌리기 ----------
  function raise() {
    if (full) return; full = true;
    buildKeys(); // 판 안의 단추를 먼저 떼어 낸다
    const el = document.createElement('div'); el.className = 'board3d';
    const keep = [$('guide'), $('stepPanel')].map(n => { const mark = document.createComment('3D'); n.replaceWith(mark); el.append(n); return [n, mark]; });
    board = { el, g: new Group(), keep }; set.add(board.g);
    at = { route: w.pin($('route'), 0, 0, 0, set, true), ide: w.pin(document.querySelector('.ide'), 0, 0, 0, set, true) };
    pins = [w.pin(el, 0, 0, 0, board.g, true), at.route, at.ide];
    document.body.classList.add('work-3d'); set.visible = true;
    // 단추의 켜짐·보이기가 바뀌면 자판도 따라간다
    watch = new MutationObserver(placeKeys);
    for (const k of keys) watch.observe(k.el, { attributes: true, attributeFilter: ['disabled', 'class'] });
    watch.observe(document.body, { attributes: true, attributeFilter: ['class'] }); watch.observe($('stepPanel'), { attributes: true, attributeFilter: ['hidden'] });
    step = stepping() ? 1 : 0; placeKeys(); layout();
  }
  function lower() {
    set.visible = false; if (!full) return; full = false;
    watch.disconnect(); pins.forEach(w.unpin); board.keep.forEach(([n, mark]) => mark.replaceWith(n));
    for (const k of keys) { k.off(); w.unpin(k.pin); panel.remove(k.g); }
    set.remove(board.g);
    for (const o of Object.values(parts)) { o.geometry.dispose(); o.removeFromParent(); }
    parts = {}; keys = []; pins = []; board = at = null; document.body.classList.remove('work-3d');
    desk.geometry.dispose(); desk.geometry = new RoundedBoxGeometry(16, .5, 6.4, 3, .16);
    cubes.group.position.set(0, 0, .35); cubes.avail = 7.2;
  }

  // frames: 값 상자 묶음 목록, 닫히면 null
  function boxes(frames) {
    const on = Boolean(frames), was = busy; busy = on;
    cubes.show(frames);
    if (!full || on === was) return;
    const s0 = step, s1 = on ? 1 : 0;
    w.tween(380, k => { step = s0 + (s1 - s0) * ease(k); layout(); });
    w.tween(460, k => { if (board) board.g.rotation.y = (1 - ease(k)) * -1.5; }); // 판이 돌아서며 내용이 바뀐다
  }

  // 별(G-4): 받은 별 수만큼 금색 별이 값 상자 위로 튀어 올랐다가 사라진다
  let starGeo = null; const starMat = new MeshStandardMaterial({ color: '#ffc531', roughness: .3, metalness: .5, emissive: '#7a4a00', emissiveIntensity: .35 });
  function starShape() {
    const s = new Shape();
    for (let i = 0; i < 10; i++) { const r = i % 2 ? .21 : .5, a = Math.PI / 2 + i * Math.PI / 5; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
    s.closePath(); const g = new ExtrudeGeometry(s, { depth: .14, bevelEnabled: true, bevelThickness: .04, bevelSize: .04, bevelSegments: 2 }); g.center(); return g;
  }
  // 판(진짜 화면)은 3D 그림보다 늘 위에 그려지므로, 별은 판이 없는 책상 띠(조작대 오른쪽)에서 튄다
  function popStars(n) {
    starGeo ??= starShape();
    const W = host.clientWidth, D = seat().p.z, z = 2.9, k3 = (D - z) / D, xc = W * .392 / 100 * k3;
    const g = new Group(); room.add(g);
    const stars = Array.from({ length: n }, (_, i) => { const m = new Mesh(starGeo, starMat); m.castShadow = true; m.scale.setScalar(.01); g.add(m); return { m, x: xc + (i - (n - 1) / 2) * 1.12 * k3, d: i * .14 }; });
    const R = .36; // 별 반지름(크기 .72)
    w.tween(3600, k => stars.forEach(s => {
      const q = Math.max(0, Math.min(1, (k - s.d) / .32)), out = Math.max(0, (k - .86) / .14);
      const hop = Math.sin(q * Math.PI) * .55 * (1 - q * .3), sc = (q > 0 ? Math.min(1, q * 3) : 0) * (1 - out) * .72;
      s.m.position.set(s.x, R * .72 / .5 * .5 + hop, z); s.m.scale.setScalar(Math.max(.01, sc)); s.m.rotation.set(0, (1 - ease(q)) * Math.PI * 2, 0);
    }), () => { g.removeFromParent(); w.wake(4); });
  }

  // 맞혔을 때: 색 조각이 모니터 앞에서 쏟아지고, 받은 별(stars)이 튀어 오른다
  function cheer(stars = 0) {
    if (!full) return;
    if (stars) popStars(stars);
    const g = new Group(), cx = parts.screen.position.x, ms = ['orange', 'green', 'white', 'red']; room.add(g);
    const bits = Array.from({ length: 34 }, (_, i) => ({ o: w.box(.16, .16, .16, mat[ms[i % 4]], 0, 0, 0, .03, g), x: cx + (i / 33 - .5) * 8, up: 1.6 + (i * 7 % 10) / 6, z: .9 + (i * 3 % 7) / 5, r: i }));
    w.tween(1700, k => bits.forEach(b => { b.o.position.set(b.x, Math.max(.08, 1.2 + b.up * 4.4 * k - 8.6 * k * k), b.z); b.o.rotation.set(b.r + k * 9, k * 7, b.r); }),
      () => { g.traverse(o => o.geometry?.dispose()); g.removeFromParent(); w.wake(4); });
  }

  // 코드를 쓰기 시작하면 정면으로
  const square = () => Math.abs(w.ctl.getAzimuthalAngle()) < .002 && Math.abs(w.ctl.getPolarAngle() - Math.PI / 2) < .002;
  const onWrite = e => { if (full && room.visible && !w.flying && e.target.matches('textarea') && !square()) sit(320); };
  // 돌려 본 동안에만 「정면으로」를 보인다
  const onTurn = () => document.body.classList.toggle('turned', full && room.visible && !w.flying && !square());
  w.ctl.addEventListener('change', onTurn);
  document.addEventListener('focusin', onWrite); document.addEventListener('input', onWrite);

  return {
    group: room, boxes, cheer, sit, layout, raise, lower,
    arrive() { if (!full) { sit(); return; } const s = seat(); w.fly({ t: s.t, p: s.p.clone().add(V(0, 1.2, 4.5)) }, 0); sit(800); },
    dispose() { lower(); w.ctl.removeEventListener('change', onTurn); document.body.classList.remove('turned'); document.removeEventListener('focusin', onWrite); document.removeEventListener('input', onWrite); }
  };
}
