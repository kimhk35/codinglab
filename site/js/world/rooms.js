// 학습 지도 방(두 층 계단)과 확인 화면 방(진도 기둥 도시).
// 글이 많은 판은 카메라를 똑바로 보게 세워 100px 이 화면 100px 이 되게 한다(글자가 흐려지지 않게).
import { Group, Mesh, BoxGeometry, ConeGeometry, RoundedBoxGeometry, Raycaster, Vector2, Shape, ExtrudeGeometry, MeshStandardMaterial } from '../lib/three-kit.js';
import { V, ease } from './world.js';
import { unitArt } from '../unit-art.js';

const EDGE = 16, FLOOR = -2;
const node = (tag, cls, txt) => { const el = document.createElement(tag); if (cls) el.className = cls; if (txt !== undefined) el.textContent = txt; return el; };

// 창(dialog) 안의 내용을 통째로 옮겨 담는 판
export function createSheet(w, parent, name) {
  const g = new Group(), el = node('div', 'sheet3d'), pin = w.pin(el, 0, 0, 0, g, true);
  parent.add(g); el.setAttribute('role', 'region'); el.setAttribute('aria-label', name);
  let back = null, tray = null, held = [];
  return {
    el,
    hold(dialog) { if (held.length) return; held = [...dialog.childNodes].map(n => { const mark = document.createComment('3D'); n.replaceWith(mark); el.append(n); return [n, mark]; }); },
    release() { for (const [n, mark] of held) mark.replaceWith(n); held = []; },
    // seat 에서 볼 때 화면의 (l, t) 자리에 pw×ph 크기로
    place(seat, l, t, pw, ph) {
      const W = w.host.clientWidth, H = w.host.clientHeight, D = H / 100 / (2 * Math.tan(w.cam.fov * Math.PI / 360)), c = w.cam.clone();
      c.position.copy(seat.p); c.lookAt(seat.t); g.quaternion.copy(c.quaternion);
      g.position.copy(V((l + pw / 2 - W / 2) / 100, (H / 2 - t - ph / 2) / 100, -D).applyQuaternion(c.quaternion).add(seat.p));
      el.style.width = pw + 'px'; el.style.height = ph + 'px';
      for (const o of [back, tray]) if (o) { o.geometry.dispose(); o.removeFromParent(); }
      back = new Mesh(new RoundedBoxGeometry((pw + EDGE * 2) / 100, (ph + EDGE * 2) / 100, .34, 3, .14), w.mat.white); back.position.z = -.19;
      tray = new Mesh(new RoundedBoxGeometry((pw + EDGE * 2) / 100, .2, .7, 3, .08), w.mat.orange); tray.position.set(0, -ph / 200 - .24, -.05);
      g.add(back, tray);
    },
    dispose() { this.release(); w.unpin(pin); for (const o of [back, tray]) o?.geometry.dispose(); g.removeFromParent(); }
  };
}

// 마우스가 가리키는 물건 찾기
function createPicker(w) {
  const ray = new Raycaster(), at = new Vector2();
  return (e, list) => {
    const r = w.dom.getBoundingClientRect(); at.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2);
    ray.setFromCamera(at, w.cam); return ray.intersectObjects(list)[0]?.object || null;
  };
}
export const sheetBox = (w, right) => {
  const W = w.host.clientWidth, H = w.host.clientHeight, pw = Math.round(Math.max(340, Math.min(440, W * .33)) / 2) * 2, ph = Math.round((H - 24 - EDGE * 2 - 22) / 2) * 2;
  return { W, H, pw, ph, t: 12 + EDGE, l: right ? W - pw - EDGE - 26 : EDGE + 26, taken: pw + EDGE * 2 + 40 };
};

// ---------- 학습 지도 ----------
export function createMapRoom(w) {
  const { mat } = w, room = new Group(), stairs = new Group(), sheet = createSheet(w, room, '고른 단원의 실습');
  w.scene.add(room); room.add(stairs); stairs.position.y = FLOOR;
  let steps = [], cur = -1, data = null;

  const flag = new Group(); w.box(.09, 1.9, .09, mat.white, 0, .95, 0, .04, flag);
  const cloth = new Mesh(new ConeGeometry(.42, 1.05, 4), mat.red); cloth.rotation.z = -Math.PI / 2; cloth.position.set(.55, 1.6, 0); cloth.scale.z = .2; cloth.castShadow = true; flag.add(cloth); stairs.add(flag);

  function clear() { for (const s of steps) { w.unpin(s.pin); s.g.traverse(o => o.geometry?.dispose?.()); s.g.removeFromParent(); } steps = []; }
  function build() {
    clear();
    steps = data.units.map((u, i) => {
      const low = i < 6, k = i % 6, h = low ? 1.3 + k * .45 : 4.55 + k * .45, g = new Group();
      g.position.set((low ? k - 2.5 : 2.5 - k) * 2.95, 0, low ? 2 : -1.6); stairs.add(g); // 윗층은 되돌아 올라간다
      const full = u.done === u.total, m = full ? mat.green : u.done ? mat.orange : mat.white;
      w.box(2.8, h, 2.9, m, 0, h / 2, 0, .12, g);
      const n = u.flags.length, tw = 2.4 / n;
      u.flags.forEach((d, j) => w.box(tw * .74, .16, .34, d ? mat.green : full || u.done ? mat.white : mat.edge, -1.2 + tw * (j + .5), h + .08, .95, .04, g));
      const btn = node('button', 'stair' + (full ? ' full' : u.done ? ' half' : '')); btn.type = 'button';
      const top = node('div', 'stair-top'), art = unitArt(u.id, 'unit-art stair-art'); top.append(node('b', '', u.last ? '★' : String(i + 1))); if (art) top.prepend(art);
      btn.append(top, node('span', '', u.short));
      btn.setAttribute('aria-label', `${u.label}, ${u.total}개 중 ${u.done}개 완료`); btn.onclick = () => pick(i);
      return { g, h, btn, pin: w.pin(btn, 0, h - .56, 1.46, g) };
    });
  }
  function pick(i, quiet) {
    cur = i; steps.forEach((s, k) => s.btn.setAttribute('aria-pressed', String(k === i)));
    for (const s of sheet.el.querySelectorAll('section.unit')) s.hidden = s.dataset.unit !== data.units[i].id;
    sheet.el.scrollTop = 0;
    const s = steps[i], a = flag.position.clone(), b = V(s.g.position.x - .95, s.h, s.g.position.z - .3);
    w.tween(quiet ? 0 : 620, k => { const e = ease(k); flag.position.lerpVectors(a, b, e); flag.position.y += Math.sin(e * Math.PI) * 2.2; });
  }
  function seat() {
    const { W, taken } = sheetBox(w, true), d = w.fit(22.4 * W / (W - taken), 12.6), shift = taken / 2 / (w.host.clientHeight / (2 * d * Math.tan(w.cam.fov * Math.PI / 360)));
    const dir = V(0, .3, 1).normalize();
    return { t: V(shift, 2.1, 0), p: V(shift, 2.1, 0).add(dir.multiplyScalar(d)), turn: .5, up: [.9, 1.45] };
  }
  return {
    group: room, name: 'map', sheet,
    open(d) { const same = data && steps.length; data = d; build(); pick(Math.max(0, d.units.findIndex(u => u.id === d.at)), !same); },
    layout() { const b = sheetBox(w, true); sheet.place(seat(), b.l, b.t, b.pw, b.ph); },
    sit: (ms = 0) => w.fly(seat(), ms),
    arrive() { const s = seat(); w.fly({ t: s.t, p: s.p.clone().add(V(-5, 5, 7)) }, 0); w.fly(s, 900); },
    focus: () => steps[cur]?.btn.focus({ preventScroll: true }),
    leave() { for (const s of sheet.el.querySelectorAll('section.unit')) s.hidden = false; },
    dispose() { clear(); sheet.dispose(); room.removeFromParent(); }
  };
}

// ---------- 확인 화면 ----------
export function createCheckRoom(w) {
  const { mat, host } = w, room = new Group(), city = new Group(), sheet = createSheet(w, room, '완료 확인'), pickAt = createPicker(w);
  w.scene.add(room); room.add(city); city.position.y = FLOOR;
  w.box(21.4, .4, 13.2, mat.navy, 0, .2, 0, .15, city);
  let towers = [], made = [];

  function clear() { for (const m of made) { m.geometry.dispose(); m.removeFromParent(); } made = []; towers = []; host.title = ''; }
  function open(d) {
    clear();
    d.langs.forEach((lang, r) => {
      const z = -4.7 + r * 3.12;
      // 언어 이름 팻말: 카메라 쪽으로 비스듬히 누운 판
      const text = w.face(`${lang.name}  ${lang.done} / ${lang.total}`, '#f3f7fb', '#142e59', 92, 900, 220), plain = mat.edge;
      const sign = new Mesh(new BoxGeometry(4.1, 1, .16), [plain, plain, plain, plain, text, plain]); sign.position.set(-8.4, .85, z + .2); sign.rotation.x = -.85; sign.castShadow = true; city.add(sign); made.push(sign);
      lang.units.forEach((u, i) => {
        const full = u.done === u.total, c = full ? '#4fb383' : u.done ? '#ffab4d' : '#d5e0e9', side = full ? mat.green : u.done ? mat.orange : mat.white;
        const m = new Mesh(new BoxGeometry(1.06, 1, 1.4), [side, side, w.face(String(u.done), c, '#13283f', 140), side, side, side]);
        m.castShadow = m.receiveShadow = true; m.position.set(-5.4 + i * 1.3, .4, z); city.add(m); made.push(m);
        towers.push({ m, h: .25 + u.done / u.total * 2.1, i, r, label: `${lang.name} ${u.label} · ${u.done} / ${u.total}` });
      });
    });
    w.tween(1300, k => { for (const t of towers) { const h = Math.max(.05, t.h * ease(Math.max(0, Math.min(1, k * 2.1 - t.i * .07 - t.r * .1)))); t.m.scale.y = h; t.m.position.y = .4 + h / 2; } });
  }
  const onMove = e => { if (!room.visible || e.buttons || w.flying) return; const o = pickAt(e, towers.map(t => t.m)); host.title = towers.find(t => t.m === o)?.label || ''; };
  w.dom.addEventListener('pointermove', onMove);
  function seat() {
    const { W, taken } = sheetBox(w, false), d = w.fit(26.5 * W / (W - taken), 14.5), shift = -taken / 2 / (host.clientHeight / (2 * d * Math.tan(w.cam.fov * Math.PI / 360)));
    return { t: V(shift, -1, .2), p: V(shift, -1, .2).add(V(0, .95, 1).normalize().multiplyScalar(d)), turn: .5, up: [.35, 1.35] };
  }
  return {
    group: room, name: 'check', sheet, open,
    layout() { const b = sheetBox(w, false); sheet.place(seat(), b.l, b.t, b.pw, b.ph); },
    sit: (ms = 0) => w.fly(seat(), ms),
    arrive() { const s = seat(); w.fly({ t: s.t, p: s.p.clone().add(V(6, 3, 8)) }, 0); w.fly(s, 900); },
    focus: () => sheet.el.querySelector('#checkName')?.focus({ preventScroll: true }),
    leave() { host.title = ''; },
    dispose() { w.dom.removeEventListener('pointermove', onMove); clear(); sheet.dispose(); room.removeFromParent(); }
  };
}

// ---------- 오늘의 복습(조각 6) ----------
// 책상 위에 오늘 할 실습 카드가 서 있고, 앞쪽 바닥에 앞으로 7일 동안 꺼낼 개수가 블록으로 쌓인다. 창 내용은 오른쪽 판에.
export function createReviewRoom(w) {
  const { mat } = w, room = new Group(), set = new Group(), sheet = createSheet(w, room, '오늘의 복습');
  w.scene.add(room); room.add(set); set.position.y = FLOOR;
  w.box(13.4, .5, 4.6, mat.desk, 0, 2.55, -.6, .14, set);
  for (const x of [-6.2, 6.2]) for (const z of [-2.4, 1.2]) w.box(.4, 2.4, .4, mat.leg, x, 1.2, z, .08, set);
  let made = [], pins = [];

  function clear() { for (const p of pins) w.unpin(p); for (const m of made) { m.traverse(o => o.geometry?.dispose?.()); m.removeFromParent(); } made = []; pins = []; }
  function card(item, i, n) {
    const g = new Group(), x = (i - (n - 1) / 2) * 4.1; g.position.set(x, 2.8, -.7); g.rotation.y = ((n - 1) / 2 - i) * .09; set.add(g); made.push(g);
    w.box(3.3, 4, .26, mat.white, 0, 2, 0, .16, g); w.box(3.3, .22, .3, item ? mat.orange : mat.green, 0, .11, .02, .06, g);
    const el = node('div', 'rv-card' + (item ? '' : ' empty'));
    if (item) {
      el.append(node('span', 'rv-tag', item.langName), node('b', '', item.title), node('span', 'rv-why', item.whyText), node('span', 'rv-stage', item.stageText));
      const go = node('button', 'rv-go', '다시 풀기'); go.type = 'button'; go.dataset.lang = item.lang; go.dataset.id = item.id; go.onclick = () => item.open(); el.append(go);
    } else el.append(node('b', '', '오늘 복습 끝!'), node('span', 'rv-why', item === null ? '오늘 꺼낼 실습이 없어요.' : ''));
    pins.push(w.pin(el, 0, 2.05, .14, g));
    return g;
  }
  function open(d) {
    clear();
    const cards = d.items.length ? d.items.map((it, i) => card(it, i, d.items.length)) : [card(null, 0, 1)];
    d.plan.forEach((p, k) => {
      const col = new Group(); col.position.set(-5.4 + k * 1.8, 0, 2.9); set.add(col); made.push(col);
      const plate = new Mesh(new BoxGeometry(1.5, .46, .12), [mat.edge, mat.edge, mat.edge, mat.edge, w.face(p.label, k ? '#e7eef5' : '#4fb383', k ? '#1d3f78' : '#08321d', 74, 330, 104), mat.edge]);
      plate.position.set(0, .3, .9); plate.rotation.x = -.6; col.add(plate);
      for (let j = 0; j < p.n; j++) { const b = w.box(1.2, .4, 1.2, k ? mat.orange : mat.green, 0, .24 + j * .46, 0, .08, col); b.userData.y = b.position.y; }
    });
    // 카드는 책상에서 솟아오르고 블록은 차례로 떨어져 쌓인다
    w.tween(900, k => {
      cards.forEach((g, i) => { const e = ease(Math.max(0, Math.min(1, k * 1.6 - i * .2))); g.scale.y = Math.max(.01, e); });
      for (const col of made) col.children.forEach((b, j) => { if (b.userData.y === undefined) return; const e = ease(Math.max(0, Math.min(1, k * 2 - j * .15))); b.position.y = b.userData.y + (1 - e) * 4; });
    });
  }
  function seat() {
    const { W, taken } = sheetBox(w, true), d = w.fit(15 * W / (W - taken), 12.4), shift = taken / 2 / (w.host.clientHeight / (2 * d * Math.tan(w.cam.fov * Math.PI / 360)));
    return { t: V(shift, 1.1, .9), p: V(shift, 1.1, .9).add(V(0, .5, 1).normalize().multiplyScalar(d)), turn: .55, up: [.9, 1.4] };
  }
  return {
    group: room, name: 'review', sheet, open,
    layout() { const b = sheetBox(w, true); sheet.place(seat(), b.l, b.t, b.pw, b.ph); },
    sit: (ms = 0) => w.fly(seat(), ms),
    arrive() { const s = seat(); w.fly({ t: s.t, p: s.p.clone().add(V(4, 4, 6)) }, 0); w.fly(s, 900); },
    focus: () => (room.parent && document.querySelector('.rv-go') || sheet.el.querySelector('button'))?.focus({ preventScroll: true }),
    leave() {},
    dispose() { clear(); sheet.dispose(); room.removeFromParent(); }
  };
}

// ---------- 개념 카드(C-1) ----------
// 책상 왼쪽에 아직 안 본 카드 더미, 가운데에 본 카드 더미. 카드를 넘기면 한 장이 뒤집히며 옮겨 간다. 카드 내용은 오른쪽 판에.
export function createCardsRoom(w) {
  const { mat } = w, room = new Group(), set = new Group(), sheet = createSheet(w, room, '개념 카드');
  w.scene.add(room); room.add(set); set.position.y = FLOOR;
  w.box(13.4, .5, 4.6, mat.desk, 0, 2.55, -.6, .14, set);
  for (const x of [-6.2, 6.2]) for (const z of [-2.4, 1.2]) w.box(.4, 2.4, .4, mat.leg, x, 1.2, z, .08, set);
  const TOP = 2.8, T = .13, PILE = [V(-3.6, 0, -.5), V(.4, 0, -.5)], geo = new RoundedBoxGeometry(2.6, T, 3.4, 3, .06);
  const face = new Mesh(new BoxGeometry(2.2, .01, 2.9), mat.navy);
  let cards = [], at = 0, n = 0;
  function make(i) {
    const g = new Group(), m = new Mesh(geo, i % 2 ? mat.white : mat.edge); m.castShadow = m.receiveShadow = true; g.add(m);
    const f = face.clone(); f.position.y = T / 2 + .006; g.add(f); // 앞면(남색 칸에 카드 번호)
    const num = w.face(String(i + 1), '#1d3f78', '#ffd09b', 150, 256, 320); f.material = [mat.navy, mat.navy, num, mat.navy, mat.navy, mat.navy];
    const band = w.box(2.6, .02, .32, mat.orange, 0, T / 2 + .01, -1.4, .01, g); band.castShadow = false;
    set.add(g); return g;
  }
  const spot = (i) => { const seen = i < at, k = seen ? i : n - 1 - i; const p = PILE[seen ? 1 : 0]; return { x: p.x + (k % 2 ? .05 : -.04), y: TOP + T / 2 + k * (T + .01), z: p.z, rz: seen ? Math.PI : 0, ry: (k % 3 - 1) * .05 }; };
  function put(g, s) { g.position.set(s.x, s.y, s.z); g.rotation.set(0, s.ry, s.rz); }
  function open(d) {
    if (d.n !== n || !cards.length) { for (const g of cards) g.removeFromParent(); n = d.n; at = d.at; cards = Array.from({ length: n }, (_, i) => make(i)); cards.forEach((g, i) => put(g, spot(i))); w.wake(4); return; }
    if (d.back !== undefined && d.at === at) { // 지금 카드를 그 자리에서 뒤집는다(뒷면 = 직접 해 보기)
      const g = cards[at]; if (!g) return; const s = spot(at), r0 = g.rotation.z, r1 = d.back ? Math.PI : 0;
      w.wake(2); w.tween(560, k => { g.position.y = s.y + Math.sin(k * Math.PI) * 1.1; g.rotation.z = r0 + (r1 - r0) * ease(k); }); return;
    }
    const was = at; at = d.at; if (was === at) return;
    // 넘긴 한 장(앞으로: was, 뒤로: at)이 포물선을 그리며 뒤집혀 옮겨 간다
    const i = at > was ? was : at, g = cards[i];
    const a = { x: g.position.x, y: g.position.y, z: g.position.z, rz: g.rotation.z, ry: g.rotation.y }, b = spot(i);
    cards.forEach((c, j) => { if (j !== i) put(c, spot(j)); });
    w.wake(2);
    w.tween(620, k => { const e = ease(k); g.position.set(a.x + (b.x - a.x) * e, a.y + (b.y - a.y) * e + Math.sin(k * Math.PI) * 1.6, a.z + (b.z - a.z) * e); g.rotation.set(0, a.ry + (b.ry - a.ry) * e, a.rz + (b.rz - a.rz) * e); });
  }
  function seat() {
    const { W, taken } = sheetBox(w, true), d = w.fit(13 * W / (W - taken), 11), shift = taken / 2 / (w.host.clientHeight / (2 * d * Math.tan(w.cam.fov * Math.PI / 360)));
    return { t: V(shift - 1.2, 1.2, -.4), p: V(shift - 1.2, 1.2, -.4).add(V(0, .9, 1).normalize().multiplyScalar(d)), turn: .55, up: [.7, 1.3] };
  }
  return {
    group: room, name: 'cards', sheet, open,
    layout() { const b = sheetBox(w, true); sheet.place(seat(), b.l, b.t, b.pw, b.ph); },
    sit: (ms = 0) => w.fly(seat(), ms),
    arrive() { const s = seat(); w.fly({ t: s.t, p: s.p.clone().add(V(-4, 4, 6)) }, 0); w.fly(s, 900); },
    focus: () => sheet.el.querySelector('#ccNext')?.focus({ preventScroll: true }),
    leave() { for (const g of cards) { g.traverse(o => { if (o.geometry && o.geometry !== geo && o.geometry !== face.geometry) o.geometry.dispose(); }); g.removeFromParent(); } cards = []; n = 0; },
    dispose() { this.leave(); geo.dispose(); face.geometry.dispose(); sheet.dispose(); room.removeFromParent(); }
  };
}

// 개념 퀴즈 방(C-2): 책상 왼쪽에 문제 카드 더미, 풀 때마다 한 장씩 뒤집혀 오른쪽으로 — 맞히면 초록, 틀리면 빨강.
// 다 풀면 받은 별이 오른쪽 더미 위로 튀어 오른다.
export function createQuizRoom(w) {
  const { mat } = w, room = new Group(), set = new Group(), sheet = createSheet(w, room, '개념 퀴즈');
  w.scene.add(room); room.add(set); set.position.y = FLOOR;
  w.box(13.4, .5, 4.6, mat.desk, 0, 2.55, -.6, .14, set);
  for (const x of [-6.2, 6.2]) for (const z of [-2.4, 1.2]) w.box(.4, 2.4, .4, mat.leg, x, 1.2, z, .08, set);
  const TOP = 2.8, T = .1, PILE = [V(-3.6, 0, -.5), V(.4, 0, -.5)], geo = new RoundedBoxGeometry(2.4, T, 3, 3, .05);
  const faceGeo = new BoxGeometry(2, .01, 2.6);
  const starMat = new MeshStandardMaterial({ color: '#ffc531', roughness: .3, metalness: .5, emissive: '#7a4a00', emissiveIntensity: .35 });
  let starGeo = null, cards = [], res = [], n = 0, ended = false;
  function starShape() {
    const p = new Shape();
    for (let i = 0; i < 10; i++) { const r = i % 2 ? .21 : .5, a = Math.PI / 2 + i * Math.PI / 5; p[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
    p.closePath(); const g = new ExtrudeGeometry(p, { depth: .14, bevelEnabled: true, bevelThickness: .04, bevelSize: .04, bevelSegments: 2 }); g.center(); return g;
  }
  function make(i) {
    const g = new Group(), m = new Mesh(geo, mat.white); m.castShadow = m.receiveShadow = true; g.add(m);
    const top = new Mesh(faceGeo, mat.navy); top.position.y = T / 2 + .006; g.add(top);   // 앞면: 남색 + 번호
    top.material = [mat.navy, mat.navy, w.face(String(i + 1), '#1d3f78', '#ffd09b', 150, 256, 320), mat.navy, mat.navy, mat.navy];
    const under = new Mesh(faceGeo, mat.edge); under.position.y = -T / 2 - .006; g.add(under); // 뒷면: 맞힘·틀림 색
    g.userData.under = under; set.add(g); return g;
  }
  const answered = () => res.filter(x => x !== undefined && x !== null).length;
  // 안 푼 카드는 왼쪽(맨 위가 지금 문제), 푼 카드는 푼 차례대로 오른쪽에 뒤집혀 쌓인다
  function spot(i) {
    const done = res[i] === true || res[i] === false;
    if (done) { const k = res.slice(0, i).filter(x => x === true || x === false).length; return { x: PILE[1].x + (k % 2 ? .06 : -.05), y: TOP + T / 2 + k * (T + .01), z: PILE[1].z, rz: Math.PI, ry: (k % 3 - 1) * .06 }; }
    const left = cards.map((_, j) => j).filter(j => !(res[j] === true || res[j] === false)), k = left.length - 1 - left.indexOf(i);
    return { x: PILE[0].x + (k % 2 ? .05 : -.04), y: TOP + T / 2 + k * (T + .01), z: PILE[0].z, rz: 0, ry: (k % 3 - 1) * .05 };
  }
  const put = (g, p) => { g.position.set(p.x, p.y, p.z); g.rotation.set(0, p.ry, p.rz); };
  const paint = (g, r) => { g.userData.under.material = r === true ? mat.green : r === false ? mat.red : mat.edge; };
  function popStars(k) {
    starGeo ??= starShape();
    const g = new Group(); set.add(g);
    const stars = Array.from({ length: k }, (_, i) => { const m = new Mesh(starGeo, starMat); m.castShadow = true; m.scale.setScalar(.01); g.add(m); return { m, x: PILE[1].x + (i - (k - 1) / 2) * 1.2, d: i * .14 }; });
    const base = TOP + n * (T + .01) + .8;
    w.wake(4);
    w.tween(3600, t => stars.forEach(st => {
      const q = Math.max(0, Math.min(1, (t - st.d) / .32)), out = Math.max(0, (t - .86) / .14);
      st.m.position.set(st.x, base + Math.sin(q * Math.PI) * .9, PILE[1].z + .4); st.m.scale.setScalar(Math.max(.01, (q > 0 ? Math.min(1, q * 3) : 0) * (1 - out) * 1.1)); st.m.rotation.set(0, (1 - ease(q)) * Math.PI * 2, 0);
    }), () => { g.removeFromParent(); w.wake(4); });
  }
  function open(d) {
    if (d.n !== n || !cards.length || (!d.res.length && answered())) { // 새 퀴즈(또는 다시 풀기)
      for (const g of cards) g.removeFromParent(); n = d.n; res = []; ended = false;
      cards = Array.from({ length: n }, (_, i) => make(i)); cards.forEach((g, i) => put(g, spot(i))); w.wake(4); return;
    }
    const before = res; res = d.res.slice();
    const flew = res.findIndex((r, i) => (r === true || r === false) && !(before[i] === true || before[i] === false));
    cards.forEach((g, i) => { paint(g, res[i]); if (i !== flew) put(g, spot(i)); });
    if (flew >= 0) {
      const g = cards[flew], a = { x: g.position.x, y: g.position.y, z: g.position.z, rz: g.rotation.z, ry: g.rotation.y }, b = spot(flew);
      w.wake(2);
      w.tween(640, k => { const e = ease(k); g.position.set(a.x + (b.x - a.x) * e, a.y + (b.y - a.y) * e + Math.sin(k * Math.PI) * 1.8, a.z + (b.z - a.z) * e); g.rotation.set(0, a.ry + (b.ry - a.ry) * e, a.rz + (b.rz - a.rz) * e); });
    }
    if (d.end && !ended) { ended = true; if (d.stars) setTimeout(() => popStars(d.stars), 300); }
  }
  function seat() {
    const { W, taken } = sheetBox(w, true), dd = w.fit(13 * W / (W - taken), 11), shift = taken / 2 / (w.host.clientHeight / (2 * dd * Math.tan(w.cam.fov * Math.PI / 360)));
    return { t: V(shift - 1.2, 1.2, -.4), p: V(shift - 1.2, 1.2, -.4).add(V(0, .9, 1).normalize().multiplyScalar(dd)), turn: .55, up: [.7, 1.3] };
  }
  return {
    group: room, name: 'quiz', sheet, open,
    layout() { const b = sheetBox(w, true); sheet.place(seat(), b.l, b.t, b.pw, b.ph); },
    sit: (ms = 0) => w.fly(seat(), ms),
    arrive() { const p = seat(); w.fly({ t: p.t, p: p.p.clone().add(V(-4, 4, 6)) }, 0); w.fly(p, 900); },
    focus: () => sheet.el.querySelector('.qz-pick:not(:disabled), #qzNext')?.focus({ preventScroll: true }),
    leave() { for (const g of cards) { g.traverse(o => { if (o.geometry && o.geometry !== geo && o.geometry !== faceGeo) o.geometry.dispose(); }); g.removeFromParent(); } cards = []; n = 0; res = []; },
    dispose() { this.leave(); geo.dispose(); faceGeo.dispose(); starGeo?.dispose(); starMat.dispose(); sheet.dispose(); room.removeFromParent(); }
  };
}

// 오류·용어 사전 방(C-5): 책상 위에 펼친 두꺼운 사전. 칸을 옮길 때마다 한 장이 넘어가고,
// 지금 탭(오류·이상해요·용어)의 책갈피 끈이 솟는다. 사전 판은 넓게(목록 + 자세히) 오른쪽에.
export function createDictRoom(w) {
  const { mat } = w, room = new Group(), set = new Group(), sheet = createSheet(w, room, '오류·용어 사전');
  w.scene.add(room); room.add(set); set.position.y = FLOOR;
  w.box(13.4, .5, 4.6, mat.desk, 0, 2.55, -.6, .14, set);
  for (const x of [-6.2, 6.2]) for (const z of [-2.4, 1.2]) w.box(.4, 2.4, .4, mat.leg, x, 1.2, z, .08, set);
  const TOP = 2.8, BX = -3.4, BZ = -.5, PW = 2.3, PD = 3.2, purple = new MeshStandardMaterial({ color: '#9a6bd6', roughness: .6 });
  const book = new Group(); book.position.set(BX, TOP, BZ); book.rotation.y = .12; set.add(book);
  w.box(PW * 2 + .3, .14, PD + .3, mat.navy, 0, .07, 0, .06, book);                          // 겉표지
  for (const s of [-1, 1]) { const p = w.box(PW, .34, PD, mat.white, s * (PW / 2 + .03), .31, 0, .05, book); p.rotation.z = -s * .04; } // 양쪽 종이 뭉치
  w.box(.16, .3, PD + .3, mat.dark, 0, .2, 0, .06, book);                                    // 등
  const RIB = [mat.red, purple, mat.navy], KIND = { e: 0, o: 1, t: 2 };
  const ribbons = RIB.map((m, i) => { const r = w.box(.26, .03, 1, m, -.9 + i * .9, .5, -PD / 2 - .3, .01, book); return r; });
  const pageGeo = new RoundedBoxGeometry(PW, .02, PD - .1, 2, .01);
  let turn = 0, kind = -1;
  function lift(i) {
    if (i === kind) return; kind = i;
    ribbons.forEach((r, j) => { const y0 = r.position.y, y1 = j === i ? .62 : .5, z0 = r.position.z, z1 = j === i ? -PD / 2 - .55 : -PD / 2 - .3; w.tween(360, k => { const e = ease(k); r.position.y = y0 + (y1 - y0) * e; r.position.z = z0 + (z1 - z0) * e; }); });
  }
  function flip(back) { // 오른쪽 한 장이 등을 축으로 왼쪽으로 넘어간다(뒤로 가기면 반대로)
    const pivot = new Group(); pivot.position.set(0, .5, 0); book.add(pivot);
    const page = new Mesh(pageGeo, mat.white); page.castShadow = true; page.position.x = PW / 2; pivot.add(page);
    const a = back ? Math.PI : 0, b = back ? 0 : Math.PI; pivot.rotation.z = a;
    w.wake(2);
    w.tween(620, k => { const e = ease(k); pivot.rotation.z = a + (b - a) * e; pivot.position.y = .5 + Math.sin(k * Math.PI) * .12; page.rotation.z = Math.sin(k * Math.PI) * -.25; }, () => { pivot.removeFromParent(); w.wake(1); });
  }
  function open(d) {
    lift(KIND[(d.id || 'e')[0]] ?? 0);
    if (d.turn && d.turn !== turn) flip(d.turn < turn);
    turn = d.turn || 0; w.wake(2);
  }
  // 사전 판: 목록과 자세히를 함께 보도록 넓게
  const box = () => {
    const W = w.host.clientWidth, H = w.host.clientHeight, pw = Math.round(Math.max(560, Math.min(860, W * .56)) / 2) * 2, ph = Math.round((H - 24 - EDGE * 2 - 22) / 2) * 2;
    return { W, H, pw, ph, t: 12 + EDGE, l: W - pw - EDGE - 26, taken: pw + EDGE * 2 + 40 };
  };
  function seat() {
    const { W, taken } = box(), dd = w.fit(9 * W / Math.max(200, W - taken), 9), shift = taken / 2 / (w.host.clientHeight / (2 * dd * Math.tan(w.cam.fov * Math.PI / 360)));
    return { t: V(shift + BX, 1.4, -.4), p: V(shift + BX, 1.4, -.4).add(V(0, 1.1, 1).normalize().multiplyScalar(dd)), turn: .55, up: [.7, 1.3] };
  }
  return {
    group: room, name: 'dict', sheet, open,
    layout() { const b = box(); sheet.place(seat(), b.l, b.t, b.pw, b.ph); },
    sit: (ms = 0) => w.fly(seat(), ms),
    arrive() { const p = seat(); w.fly({ t: p.t, p: p.p.clone().add(V(-4, 4, 6)) }, 0); w.fly(p, 900); },
    focus: () => sheet.el.querySelector('#dictSearch')?.focus({ preventScroll: true }),
    leave() { turn = 0; kind = -1; },
    dispose() { pageGeo.dispose(); purple.dispose(); sheet.dispose(); room.removeFromParent(); }
  };
}

// 예제 갤러리(C-6) 방: 책상 위에 선 전시판(분야마다 한 줄, 작품마다 작은 액자). 고른 작품의 액자가 앞으로 나오고, 판에 코드·결과가 펼쳐진다.
export function createGalleryRoom(w) {
  const { mat } = w, room = new Group(), set = new Group(), sheet = createSheet(w, room, '예제 갤러리');
  w.scene.add(room); room.add(set); set.position.y = FLOOR;
  w.box(13.4, .5, 4.6, mat.desk, 0, 2.55, -.6, .14, set);
  for (const x of [-6.2, 6.2]) for (const z of [-2.4, 1.2]) w.box(.4, 2.4, .4, mat.leg, x, 1.2, z, .08, set);
  const TOP = 2.8, BX = -3.4, BZ = -1.7, purple = new MeshStandardMaterial({ color: '#9a6bd6', roughness: .6 });
  const board = new Group(); board.position.set(BX, TOP, BZ); board.rotation.x = -.12; set.add(board);
  w.box(6.2, 3.3, .2, mat.navy, 0, 1.95, 0, .1, board);                              // 전시판
  w.box(.3, .5, 1.2, mat.dark, -2.4, .25, .2, .06, board); w.box(.3, .5, 1.2, mat.dark, 2.4, .25, .2, .06, board); // 받침
  const ROW = [mat.orange, mat.green, mat.red, purple], frames = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 10; c++) {
    const g = new Group(); g.position.set(-2.7 + c * .6, 3.2 - r * .74, .14); board.add(g);
    w.box(.5, .58, .08, ROW[r], 0, 0, 0, .03, g); w.box(.38, .44, .04, mat.black, 0, 0, .05, .02, g);
    frames.push(g);
  }
  let on = null;
  function pick(row, col) {
    const f = frames[row * 10 + col]; if (!f || f === on) return;
    const prev = on; on = f; w.wake(2);
    w.tween(380, k => {
      const e = ease(k);
      if (prev) { prev.position.z = .14 + .45 * (1 - e); prev.scale.setScalar(1 + .35 * (1 - e)); }
      f.position.z = .14 + .45 * e; f.scale.setScalar(1 + .35 * e);
    }, () => w.wake(1));
  }
  const open = d => { if (d.row !== undefined) pick(d.row, d.col); w.wake(2); };
  const box = () => {
    const W = w.host.clientWidth, H = w.host.clientHeight, pw = Math.round(Math.max(560, Math.min(860, W * .56)) / 2) * 2, ph = Math.round((H - 24 - EDGE * 2 - 22) / 2) * 2;
    return { W, H, pw, ph, t: 12 + EDGE, l: W - pw - EDGE - 26, taken: pw + EDGE * 2 + 40 };
  };
  function seat() {
    const { W, taken } = box(), dd = w.fit(9 * W / Math.max(200, W - taken), 9), shift = taken / 2 / (w.host.clientHeight / (2 * dd * Math.tan(w.cam.fov * Math.PI / 360)));
    return { t: V(shift + BX, 2.6, -1), p: V(shift + BX, 2.6, -1).add(V(0, .55, 1).normalize().multiplyScalar(dd)), turn: .55, up: [.8, 1.35] };
  }
  return {
    group: room, name: 'gallery', sheet, open,
    layout() { const b = box(); sheet.place(seat(), b.l, b.t, b.pw, b.ph); },
    sit: (ms = 0) => w.fly(seat(), ms),
    arrive() { const p = seat(); w.fly({ t: p.t, p: p.p.clone().add(V(-4, 4, 6)) }, 0); w.fly(p, 900); },
    focus: () => sheet.el.querySelector('.gl-item.on')?.focus({ preventScroll: true }),
    leave() { if (on) { on.position.z = .14; on.scale.setScalar(1); } on = null; },
    dispose() { purple.dispose(); sheet.dispose(); room.removeFromParent(); }
  };
}
