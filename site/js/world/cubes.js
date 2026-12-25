// 한 줄씩 보기의 값 상자를 책상 위 입체 상자로 세운다.
// 값 하나 = 큰 상자, 리스트 = 이어 붙은 작은 상자, 함수 = 한 단 높은 받침.
import { Group, Mesh, BoxGeometry } from '../lib/three-kit.js';
import { ease } from './world.js';

const BIG = .8, SMALL = .56, GAP = .16, SHOW = 10;
const cut = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

export function createCubes(w, parent) {
  const g = new Group(); parent.add(g);
  let made = [], avail = 8;

  function solid(width, h, d, mats, x, y, z, to) {
    const m = new Mesh(new BoxGeometry(width, h, d), mats); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; to.add(m); made.push(m); return m;
  }
  // 글자가 앞면에 있는 상자. 앞면 비에 맞춰 무늬를 그린다
  function cube(text, color, width, size, x, y, to) {
    const f = w.face(text, color, '#fff', text.length < 3 ? 118 : 92, Math.round(256 * width / size), 256), side = w.face('', color);
    return solid(width, size, size, [side, side, side, side, f, side], x, y + size / 2, 0, to);
  }
  const hop = m => { const y = m.position.y; w.tween(460, k => { m.position.y = y + Math.sin(k * Math.PI) * .42; m.rotation.x = (1 - ease(k)) * -1.2; }); };
  const drop = m => { const y = m.position.y; w.tween(420, k => { m.position.y = y + (1 - ease(k)) * 1.5; }); };

  function varGroup(v) {
    const o = new Group(); let width;
    if (v.items) {
      const items = v.items.slice(0, SHOW), rest = v.n - items.length; let x = 0;
      const cell = (text, color) => { const t = cut(text, v.keys ? 9 : 7), cw = Math.max(SMALL, .2 + t.length * .12), m = cube(t, color, cw, SMALL, x + cw / 2, 0, o); x += cw + .03; return m; };
      items.forEach((it, i) => {
        if (v.keys) it = String(v.keys[i]).replace(/^['"]|['"]$/g, '') + ':' + it; // 딕셔너리 서랍 = 이름표:값
        const m = cell(it, i === v.at ? '#c97a1e' : i >= v.before ? '#2f9a68' : '#3f6aa0');
        if (i === v.at) m.position.y += .16; // for 가 지금 꺼낸 칸은 솟아 있다
        if (i >= v.before) drop(m);
      });
      if (rest > 0) cell('+' + rest, '#56697c');
      if (!items.length) cell('빔', '#56697c');
      width = x;
    } else {
      const t = cut(v.v, 12); width = Math.max(BIG, .34 + t.length * .17);
      const m = cube(t, v.changed ? '#2f9a68' : '#3f6aa0', width, BIG, width / 2, 0, o);
      if (v.changed) hop(m);
    }
    // 이름표는 받침 앞면에 붙는다(값을 가리지 않게)
    const name = cut(v.name, 12), nw = Math.max(.5, .24 + name.length * .145);
    const tag = w.face(name, '#e8eef4', '#142e59', 150, Math.round(220 * nw / .3), 220), plain = w.face('', '#c5d1db');
    solid(nw, .3, .08, [plain, plain, plain, plain, tag, plain], Math.max(nw, width) / 2, -.17, .84, o);
    return { o, width: Math.max(nw, width) };
  }

  function clear() { for (const m of made) m.geometry.dispose(); made = []; g.clear(); }
  function show(frames) {
    clear();
    if (!frames) { w.wake(4); return; }
    let x = 0;
    frames.forEach((f, i) => {
      f = { ...f, vars: f.vars.filter(v => v.t !== '함수') }; // 함수 이름은 값이 아니라 뺀다
      if (!f.vars.length && !f.title) return;
      const fr = new Group(), rise = .36 + (i ? .28 : 0); let fx = GAP * 1.5;
      for (const v of f.vars) { const b = varGroup(v); b.o.position.set(fx, rise, 0); fr.add(b.o); fx += b.width + GAP; }
      const wide = Math.max(fx + GAP * .5, f.title ? 1.9 : 1);
      made.push(w.box(wide, rise, 1.6, i && f.top ? w.mat.orange : w.mat.dark, wide / 2, rise / 2, .06, .06, fr));
      if (f.title && i) {
        const t = w.face(f.title, '#ffd7ad', '#4a2c08', 130, 1400, 200);
        solid(1.75, .25, .05, [t, t, t, t, t, t], wide / 2, .15, .87, fr).castShadow = false;
      }
      fr.position.x = x; g.add(fr); x += wide + .22;
    });
    const total = Math.max(.1, x - .22);
    g.scale.setScalar(Math.min(1.1, avail / total)); g.children.forEach(c => { c.position.x -= total / 2; });
    w.wake(4);
  }
  return { group: g, show, set avail(v) { avail = v; } };
}
