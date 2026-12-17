// 첫 화면의 3D 책상: 모니터(한 줄씩 보기), 값 상자, 눌리는 단추, 단원마다 하나씩 선 진도 기둥.
import { Group, Mesh, BoxGeometry, Raycaster, Vector2 } from '../lib/three-kit.js';
import { createWorld, V, ease } from './world.js';

const BOX_X = { total: 1.1, i: 3.9 };
const narrow = () => innerWidth <= 900;

// demo: 미리보기 요소(모니터에 붙임), next: 다음 줄 단추(자판에 붙임), onUnit: 진도 기둥을 눌렀을 때
export function createHome3d(host, { demo, next, strict, onLost, onUnit }) {
  const w = createWorld(host, { strict, onLost }), { box, mat, scene } = w;

  // ---------- 책상과 모니터 ----------
  box(21, .5, 8.4, mat.desk, 1, -.25, .6, .16);
  for (const x of [-8.6, 10.6]) for (const z of [-2.8, 4]) box(.5, 1.6, .5, mat.leg, x, -1.2, z);
  box(9.4, 5.5, .7, mat.dark, 3.4, 5.1, -1.6, .25); box(8.9, 5, .1, mat.black, 3.4, 5.1, -1.26, .04);
  box(1.1, 2.6, .5, mat.edge, 3.4, 1.3, -1.9); box(3.6, .22, 1.7, mat.edge, 3.4, .11, -1.8);
  box(5.6, .7, 1.9, mat.dark, 2.5, .35, .35, .12); // 값 상자 받침

  const home = { demo: [demo.parentNode, demo.nextSibling], next: [next.parentNode, next.nextSibling] };
  const pins = [w.pin(demo, 3.4, 5.1, -1.19)];

  // ---------- 눌리는 「다음 줄」 자판 ----------
  const key = new Group(); key.position.set(7.2, 0, .45); scene.add(key);
  box(2.5, .2, 1.5, mat.dark, 0, .1, 0, .07, key);
  const cap = box(2.25, .7, 1.25, mat.orange, 0, .58, 0, .15, key);
  pins.push(w.pin(next, 0, 0, .64, cap));
  const press = () => w.tween(230, k => { cap.position.y = .58 - Math.sin(k * Math.PI) * .3; });
  next.addEventListener('click', press);

  // ---------- 값 상자 ----------
  const vals = {};
  function setBox(name, v, hot) {
    let b = vals[name];
    if (v === undefined) { if (b) b.g.visible = b.tag.visible = false; return; }
    if (!b) {
      const g = new Group(); g.position.set(BOX_X[name], .7, .35); scene.add(g);
      const m = new Mesh(new BoxGeometry(1.35, 1.35, 1.35)); m.castShadow = m.receiveShadow = true; m.position.y = .68; g.add(m);
      const t = document.createElement('div'); t.className = 'tag3d'; t.textContent = name; t.setAttribute('aria-hidden', 'true');
      b = vals[name] = { g, m, tag: w.pin(t, 0, -.35, .97, g) };
    }
    b.g.visible = b.tag.visible = true;
    const bg = hot ? '#2f9a68' : '#3f6aa0', f = w.face(String(v), bg, '#fff', String(v).length > 1 ? 120 : 150), side = w.face('', bg);
    b.m.material = [f, f, side, side, f, f];
    if (hot) w.tween(480, k => { b.m.position.y = .68 + Math.sin(k * Math.PI) * (1 - k * .4) * .55; b.m.rotation.y = (1 - ease(k)) * -.9; });
    w.wake(4);
  }
  function showStep(now, prev) { for (const n of Object.keys(BOX_X)) setBox(n, now[n], now[n] !== prev[n]); }

  // ---------- 진도 기둥 ----------
  const row = new Group(); row.position.set(3.4, 0, 3.8); scene.add(row);
  let bars = [], hover = null;
  const tall = u => .4 + u.done / u.total * .65;
  function setUnits(units) {
    for (const b of bars) { b.m.geometry.dispose(); b.m.removeFromParent(); }
    const gap = 9.8 / units.length;
    bars = units.map((u, i) => {
      const full = u.done === u.total, color = full ? '#4fb383' : u.done ? '#ffab4d' : '#e3ebf2';
      const side = full ? mat.green : u.done ? mat.orange : mat.white, f = w.face(u.last ? '★' : String(i + 1), color, '#13283f', 140);
      const m = new Mesh(new BoxGeometry(gap * .8, 1, gap * .8), [side, side, f, side, side, side]);
      m.castShadow = m.receiveShadow = true; m.position.x = (i - (units.length - 1) / 2) * gap; row.add(m);
      return { m, h: tall(u), i, label: u.label, up: 0 };
    });
    hover = null; host.title = '';
    w.tween(1100, k => bars.forEach(b => { const q = ease(Math.max(0, Math.min(1, k * 1.8 - b.i * .06))); size(b, .08 + (b.h - .08) * q); }));
  }
  // 올리면 떠오르지 않고 키가 자란다(떠오르면 밑으로 옆 기둥이 눌린다)
  const size = (b, h) => { b.m.scale.y = h + b.up; b.m.position.y = (h + b.up) / 2; };
  const ray = new Raycaster(), at = new Vector2();
  function hit(e) {
    const r = w.dom.getBoundingClientRect(); at.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2);
    ray.setFromCamera(at, w.cam); const o = ray.intersectObjects(bars.map(b => b.m))[0]?.object;
    return bars.find(b => b.m === o) || null;
  }
  const lift = (b, up) => { if (b) { b.up = up; size(b, b.h); w.wake(2); } };
  const onMove = e => {
    if (e.buttons || w.flying) return;
    const b = e.target.closest('button') ? null : hit(e); if (b === hover) return;
    lift(hover, 0); lift(b, .22); hover = b; host.title = b ? b.label : ''; w.dom.style.cursor = b ? 'pointer' : '';
  };
  let down = null;
  const onDown = e => { down = [e.clientX, e.clientY]; };
  const onClick = e => {
    if (e.target.closest('button') || !down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return; // 돌려 보던 중
    const b = hit(e); if (b) onUnit(b.i);
  };
  w.dom.addEventListener('pointermove', onMove); w.dom.addEventListener('pointerdown', onDown, true); w.dom.addEventListener('click', onClick);

  // ---------- 카메라 ----------
  const seat = () => (narrow()
    ? { t: V(3.4, 3.3, 0), p: V(1.2, 6, w.fit(14, 9.4)) }
    : { t: V(-1.7, 3, -1), p: V(-6.5, 7, w.fit(22, 11.8)) });
  const far = () => { const s = seat(); return { t: s.t, p: s.p.clone().add(V(-9, 6, 12)) }; };
  function sit(ms = 0) { w.fly(seat(), ms); }
  const onResize = () => { if (w.resize()) sit(); };
  addEventListener('resize', onResize);

  return {
    showStep, setUnits, measure: w.measure, quality: w.quality,
    arrive() { w.resize(); w.fly(far(), 0); sit(1500); },
    front: () => sit(700),
    // 모니터 속으로 들어간 뒤 end
    dive: end => w.fly({ t: V(3.4, 5.1, -1.2), p: V(3.4, 5.1, 2.4) }, 620, end),
    show(on) { w.show(on); if (on) sit(); },
    dispose() {
      removeEventListener('resize', onResize); next.removeEventListener('click', press); host.title = '';
      pins.forEach(w.unpin); // 원래 자리로 되돌린다
      home.next[0].insertBefore(next, home.next[1]); home.demo[0].insertBefore(demo, home.demo[1]);
      w.dispose();
    }
  };
}
