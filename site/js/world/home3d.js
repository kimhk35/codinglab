// 첫 화면의 3D 책상: 모니터(한 줄씩 보기), 값 상자, 눌리는 단추, 단원마다 하나씩 선 진도 기둥.
import { Group, Mesh, BoxGeometry, CylinderGeometry, ConeGeometry, SphereGeometry, MeshStandardMaterial, Raycaster, Vector2 } from '../lib/three-kit.js';
import { V, ease } from './world.js';

const BOX_X = { total: 1.1, i: 3.9 };
const narrow = () => innerWidth <= 900;

// demo: 미리보기 요소(모니터에 붙임), next: 다음 줄 단추(자판에 붙임), onUnit: 진도 기둥을 눌렀을 때
export function createHome3d(w, { demo, next, onUnit }) {
  const { mat, host } = w, scene = new Group(), box = (...a) => { a[7] ??= .12; a[8] ??= scene; return w.box(...a); };
  w.scene.add(scene);

  // ---------- 책상과 모니터 ----------
  box(21, .5, 8.4, mat.desk, 1, -.25, .6, .16);
  for (const x of [-8.6, 10.6]) for (const z of [-2.8, 4]) box(.5, 1.6, .5, mat.leg, x, -1.2, z);
  box(9.4, 5.5, .7, mat.dark, 3.4, 5.1, -1.6, .25); box(8.9, 5, .1, mat.black, 3.4, 5.1, -1.26, .04);
  box(1.1, 2.6, .5, mat.edge, 3.4, 1.3, -1.9); box(3.6, .22, 1.7, mat.edge, 3.4, .11, -1.8);
  box(5.6, .7, 1.9, mat.dark, 2.5, .35, .35, .12); // 값 상자 받침

  const pins = [];

  // ---------- 스탠드와 머그컵(G-4): 가볍게(lite)에서는 숨긴다. 스탠드는 저녁에 켜진다 ----------
  const gold = new MeshStandardMaterial({ color: '#f2b632', roughness: .28, metalness: .65 });
  const bulbOff = new MeshStandardMaterial({ color: '#f3ead8', roughness: .4 }), bulbOn = new MeshStandardMaterial({ color: '#fff3d6', emissive: '#ffd08a', emissiveIntensity: 3 });
  const cyl = (rt, rb, h, m, x, y, z, parent) => { const o = new Mesh(new CylinderGeometry(rt, rb, h, 28), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; parent.add(o); return o; };
  const props = new Group(); scene.add(props);
  const lampG = new Group(); lampG.position.set(9.7, 0, -1.7); props.add(lampG);
  cyl(.62, .7, .16, mat.dark, 0, .08, 0, lampG);
  const pole = cyl(.07, .07, 3.7, mat.edge, 0, 1.95, 0, lampG); pole.rotation.z = .12; pole.position.x = -.22;
  const head = new Mesh(new ConeGeometry(.72, .95, 28, 1, true), mat.dark); head.position.set(-.62, 3.75, .1); head.rotation.z = .5; head.castShadow = true; lampG.add(head);
  const bulb = new Mesh(new SphereGeometry(.26, 20, 14), bulbOff); bulb.position.set(-.86, 3.28, .1); lampG.add(bulb);
  const mug = new Group(); mug.position.set(9.9, 0, 2); props.add(mug);
  const cup = new MeshStandardMaterial({ color: '#f4efe6', roughness: .45 });
  cyl(.44, .4, .95, cup, 0, .48, 0, mug); cyl(.45, .45, .2, mat.orange, 0, .62, 0, mug);
  cyl(.37, .37, .02, new MeshStandardMaterial({ color: '#5a3a22', roughness: .3 }), 0, .94, 0, mug);
  box(.14, .5, .14, cup, .56, .5, 0, .06, mug); // 손잡이
  box(.26, .12, .14, cup, .46, .72, 0, .05, mug); box(.26, .12, .14, cup, .46, .28, 0, .05, mug);
  // ---------- 배지 선반(F-2): 동전 36개 자리, 받은 만큼 금색 ----------
  const shelf = new Group(); shelf.position.set(10.5, 0, .1); shelf.rotation.y = -.45; props.add(shelf);
  box(2.15, 1.55, .14, mat.dark, 0, .86, -.08, .05, shelf); box(2.3, .12, .55, mat.edge, 0, .06, .08, .03, shelf);
  const coinGeo = new CylinderGeometry(.095, .095, .05, 20), coinOff = new MeshStandardMaterial({ color: '#5b6f8c', roughness: .6 }), coins = [];
  for (let i = 0; i < 36; i++) { const c = new Mesh(coinGeo, coinOff); c.rotation.x = Math.PI / 2; c.position.set(((i % 9) - 4) * .225, 1.38 - Math.floor(i / 9) * .32, .02); shelf.add(c); coins.push(c); }
  let badgeN = -1;
  function setBadges(n) { if (n === badgeN) return; const was = badgeN; badgeN = n; coins.forEach((c, i) => { c.material = i < n ? gold : coinOff; }); if (was >= 0 && n > was) { const c = coins[n - 1]; if (c) w.tween(700, k => { c.rotation.z = k * Math.PI * 2; }); } w.wake(3); }
  w.onQuality(lite => { props.visible = !lite; bulb.material = w.night ? bulbOn : bulbOff; w.wake(3); });

  // ---------- 눌리는 「다음 줄」 자판 ----------
  const key = new Group(); key.position.set(7.2, 0, .45); scene.add(key);
  box(2.5, .2, 1.5, mat.dark, 0, .1, 0, .07, key);
  const cap = box(2.25, .7, 1.25, mat.orange, 0, .58, 0, .15, key);
  pins.push(w.pin(next, 0, 0, .64, cap), w.pin(demo, 3.4, 5.1, -1.19, scene)); // 단추가 미리보기 안에 있으니 단추부터 떼고, 되돌릴 때는 거꾸로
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
    for (const b of bars) { b.m.geometry.dispose(); b.m.removeFromParent(); b.tro?.removeFromParent(); }
    const gap = 9.8 / units.length;
    bars = units.map((u, i) => {
      const full = u.done === u.total, color = full ? '#4fb383' : u.done ? '#ffab4d' : '#e3ebf2';
      const side = full ? mat.green : u.done ? mat.orange : mat.white, f = w.face(u.last ? '★' : String(i + 1), color, '#13283f', 140);
      const m = new Mesh(new BoxGeometry(gap * .8, 1, gap * .8), [side, side, f, side, side, side]);
      m.castShadow = m.receiveShadow = true; m.position.x = (i - (units.length - 1) / 2) * gap; row.add(m);
      const b = { m, h: tall(u), i, label: u.label, up: 0 };
      if (full) { b.tro = trophy(); b.tro.position.x = m.position.x; b.tro.scale.setScalar(Math.min(1, gap * .9)); row.add(b.tro); } // 끝낸 단원 위 트로피(G-3·G-4)
      return b;
    });
    hover = null; host.title = '';
    w.tween(1100, k => bars.forEach(b => { const q = ease(Math.max(0, Math.min(1, k * 1.8 - b.i * .06))); size(b, .08 + (b.h - .08) * q); }));
  }
  // 올리면 떠오르지 않고 키가 자란다(떠오르면 밑으로 옆 기둥이 눌린다)
  const size = (b, h) => { b.m.scale.y = h + b.up; b.m.position.y = (h + b.up) / 2; if (b.tro) b.tro.position.y = h + b.up; };
  // 작은 금색 트로피: 받침·기둥·잔·손잡이. 모양은 한 번 만들어 같이 쓴다
  const tg = { base: new CylinderGeometry(.2, .24, .1, 20), stem: new CylinderGeometry(.045, .07, .2, 16), cup: new CylinderGeometry(.27, .1, .3, 24), ear: new BoxGeometry(.07, .16, .05) };
  function trophy() {
    const g = new Group(), add = (geo, y, x = 0) => { const o = new Mesh(geo, gold); o.position.set(x, y, 0); o.castShadow = true; g.add(o); return o; };
    const base = add(tg.base, .05); base.material = mat.dark;
    add(tg.stem, .2); add(tg.cup, .45); add(tg.ear, .47, -.3); add(tg.ear, .47, .3);
    return g;
  }
  const ray = new Raycaster(), at = new Vector2();
  function hit(e) {
    const r = w.dom.getBoundingClientRect(); at.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2);
    ray.setFromCamera(at, w.cam); const o = ray.intersectObjects(bars.map(b => b.m))[0]?.object;
    return bars.find(b => b.m === o) || null;
  }
  const lift = (b, up) => { if (b) { b.up = up; size(b, b.h); w.wake(2); } };
  const onMove = e => {
    if (e.buttons || w.flying || !scene.visible) return;
    const b = e.target.closest('button') ? null : hit(e); if (b === hover) return;
    lift(hover, 0); lift(b, .22); hover = b; host.title = b ? b.label : ''; w.dom.style.cursor = b ? 'pointer' : '';
  };
  let down = null;
  const onDown = e => { down = [e.clientX, e.clientY]; };
  const onClick = e => {
    if (!scene.visible || e.target.closest('button') || !down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return; // 돌려 보던 중
    const b = hit(e); if (b) onUnit(b.i);
  };
  w.dom.addEventListener('pointermove', onMove); w.dom.addEventListener('pointerdown', onDown, true); w.dom.addEventListener('click', onClick);

  // ---------- 카메라 ----------
  const seat = () => (narrow()
    ? { t: V(3.4, 3.3, 0), p: V(1.2, 6, w.fit(14, 9.4)) }
    : { t: V(-1.7, 3, -1), p: V(-6.5, 7, w.fit(22, 11.8)) });
  const far = () => { const s = seat(); return { t: s.t, p: s.p.clone().add(V(-9, 6, 12)) }; };
  function sit(ms = 0) { w.fly(seat(), ms); }

  return {
    group: scene, showStep, setUnits, setBadges, sit,
    arrive() { w.fly(far(), 0); sit(1500); },
    front: () => sit(700),
    // 모니터 속으로 들어간 뒤 end
    dive: end => w.fly({ t: V(3.4, 5.1, -1.2), p: V(3.4, 5.1, 2.4) }, 620, end),
    dispose() {
      next.removeEventListener('click', press); host.title = '';
      pins.reverse().forEach(w.unpin); // 원래 자리로 되돌린다
    }
  };
}
