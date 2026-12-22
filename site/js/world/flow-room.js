// 3D 순서도 길(순서도 8-2): 순서도가 책상 위의 입체 판 길로 깔리고, 한 줄씩 넘길 때마다 공이 다음 판으로 통통 튀어 간다.
// 그림 자리는 flow.js 의 geo(상자)·paths(화살표)를 그대로 쓴다(1px → s 칸).
import { Group, Mesh, MeshStandardMaterial, CylinderGeometry, SphereGeometry, PlaneGeometry, BoxGeometry } from '../lib/three-kit.js';
import { V, ease } from './world.js';
import { createSheet, sheetBox } from './rooms.js';

const FLOOR = -2, TOP = 2.8, BLOCK = .34;
const M = (color, roughness = .5) => new MeshStandardMaterial({ color, roughness });
const LOOK = {
  do: ['#2f6db5', '#f4f7fa', '#1d3046'], io: ['#2f8a5f', '#e9f7ef', '#173d29'], jump: ['#b5473b', '#fdf0f0', '#7a2520'],
  ask: ['#c27a2c', '#fff6e6', '#5b3608'], loop: ['#c27a2c', '#fff6e6', '#5b3608'], start: ['#1b3a6e', '#1b3a6e', '#ffffff'], stop: ['#1b3a6e', '#1b3a6e', '#ffffff']
};

// "M x y H x V y …" → 점 목록
function points(d) {
  const pts = []; let x = 0, y = 0;
  for (const [, c, a, b] of d.matchAll(/([MHV])\s*(-?[\d.]+)(?:\s+(-?[\d.]+))?/g)) {
    if (c === 'M') { x = +a; y = +b; } else if (c === 'H') x = +a; else y = +a;
    pts.push([x, y]);
  }
  return pts;
}

export function createFlowRoom(w) {
  const room = new Group(), set = new Group(), sheet = createSheet(w, room, '3D 순서도 길');
  w.scene.add(room); room.add(set); set.position.y = FLOOR;
  const mats = {
    side: Object.fromEntries(Object.entries(LOOK).map(([k, [edge]]) => [k, M(edge)])),
    cold: M('#c3ccd6'), path: M('#7d93ab'), back: M('#5d8fd0'), warm: M('#f0a648'), hot: M('#e07b00'), pathCold: M('#cfd7df'),
    ball: new MeshStandardMaterial({ color: '#ff9a1f', roughness: .25, metalness: .1 }), board: M('#f5e6cc', .8)
  };
  let made = [], blocks = [], segs = [], ball = null, s = .03, size = { W: 0, D: 0 }, focusZ = 0, at = null;

  function clear() {
    for (const m of made) { m.traverse(o => { if (o.geometry && !o.userData.keep) o.geometry.dispose(); }); m.removeFromParent(); }
    made = []; blocks = []; segs = []; ball = null; at = null;
  }
  const P = (x, y) => V((x - size.px / 2) * s, 0, (y - size.py / 2) * s);   // 그림 px → 책상 위 자리

  function build(chart) {
    clear();
    size.px = chart.width; size.py = chart.height;
    s = Math.min(.04, 12 / chart.width, 20 / chart.height);
    size.W = chart.width * s; size.D = chart.height * s;
    const g = new Group(); g.position.y = TOP; set.add(g); made.push(g);
    w.box(size.W + 1.4, .36, size.D + 1.4, mats.board, 0, -.18, 0, .16, g);
    const legs = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
    for (const [a, b] of legs) w.box(.36, TOP, .36, w.mat.leg, a * (size.W / 2 + .3), -TOP / 2 - .2, b * (size.D / 2 + .3), .08, g);
    // 화살표 길: 얇은 띠
    for (const p of chart.paths) {
      const pts = points(p.d).map(([x, y]) => [x + p.dx, y + p.dy]), parts = [];
      for (let i = 1; i < pts.length; i++) {
        const a = P(...pts[i - 1]), b = P(...pts[i]), len = a.distanceTo(b);
        if (len < .01) continue;
        const m = new Mesh(new BoxGeometry(Math.abs(b.x - a.x) + .09, .06, Math.abs(b.z - a.z) + .09), p.back ? mats.back : mats.path);
        m.position.set((a.x + b.x) / 2, .04, (a.z + b.z) / 2); m.receiveShadow = true; g.add(m); parts.push(m);
      }
      segs.push({ parts, back: p.back });
    }
    // 판: 상자는 둥근 판, 조건·반복은 마름모 기둥, 시작·끝은 타원
    for (const q of chart.geo) {
      const [, top, fg] = LOOK[q.kind] || LOOK.do, c = P(q.x, q.y), bw = q.w * s, bd = q.h * s;
      const blk = new Group(); blk.position.set(c.x, 0, c.z); g.add(blk);
      let body;
      if (q.kind === 'ask' || q.kind === 'loop') { body = new Mesh(new CylinderGeometry(1, 1, BLOCK, 4), mats.side[q.kind]); body.scale.set(bw / 2, 1, bd / 2); }
      else if (q.kind === 'start' || q.kind === 'stop') { body = new Mesh(new CylinderGeometry(1, 1, BLOCK, 32), mats.side[q.kind]); body.scale.set(bw / 2, 1, bd / 2); }
      else { body = w.box(bw, BLOCK, bd, mats.side[q.kind] || mats.side.do, 0, 0, 0, .08, blk); }
      body.position.y = BLOCK / 2; body.castShadow = body.receiveShadow = true; blk.add(body);
      // 윗면 글자
      const diamond = q.kind === 'ask' || q.kind === 'loop', lw = bw * (diamond ? .62 : .92), ld = bd * (diamond ? .5 : .78);
      const fh = 64, fw = Math.max(64, Math.round(fh * lw / ld / 2) * 2), text = q.text.length > 26 ? q.text.slice(0, 25) + '…' : q.text;
      const label = new Mesh(new PlaneGeometry(lw, ld), w.face(text, top, fg, 30, Math.min(fw, 1024), fh));
      label.rotation.x = -Math.PI / 2; label.position.y = BLOCK + .012; blk.add(label);
      blocks.push({ q, blk, body, label });
    }
    ball = new Mesh(new SphereGeometry(.28, 28, 20), mats.ball); ball.castShadow = true; g.add(ball);
    place(-1, 0);
  }
  const spot = line => {
    const pick = q => line > 0 ? q.lines.includes(line) : q.kind === (line === 0 ? 'stop' : 'start') && q.chart === 0;
    const b = blocks.find(x => pick(x.q)) || blocks[0];
    return b ? P(b.q.x, b.q.y).setY(BLOCK + .28) : V(0, 1, 0);
  };
  // 공 옮기기: 위로 튀어 오르며 다음 판으로
  function place(line, ms = 420) {
    if (!ball) return;
    const to = spot(line), from = ball.position.clone(), far = from.distanceTo(to), arc = Math.min(2.2, .5 + far * .25);
    if (ms === 0 || !at) { ball.position.copy(to); at = to; return; }
    at = to;
    w.tween(ms, k => { const e = ease(k); ball.position.lerpVectors(from, to, e); ball.position.y += Math.sin(Math.PI * k) * arc; ball.rotation.x += .25; });
  }
  // 지나간 만큼 칠하기: 지나간 판은 살짝 눌리고 많이 지나간 길은 주황
  function paint(counts, paths) {
    for (const b of blocks) {
      const n = b.q.lines.length ? counts?.[b.q.lines[0]] || 0 : 1;
      b.blk.position.y = n ? -.08 : 0;
      b.body.material = counts && !n && b.q.lines.length ? mats.cold : mats.side[b.q.kind] || mats.side.do;
    }
    segs.forEach((sg, i) => {
      const n = paths?.[i]?.n;
      const m = n === undefined || !counts ? (sg.back ? mats.back : mats.path) : n === 0 ? mats.pathCold : n >= 2 ? mats.hot : mats.warm;
      for (const p of sg.parts) p.material = m;
    });
  }

  function seat() {
    const { W, taken } = sheetBox(w, true), wide = size.W + 2.4, deep = Math.min(size.D + 2, 15);
    const d = w.fit(wide * W / (W - taken), deep), shift = taken / 2 / (w.host.clientHeight / (2 * d * Math.tan(w.cam.fov * Math.PI / 360)));
    const tz = size.D + 2 > 15 ? Math.max(-size.D / 2 + 6, Math.min(size.D / 2 - 6, focusZ)) : 0;
    const t = V(shift, FLOOR + TOP, tz);
    return { t, p: t.clone().add(V(0, 2.4, 1).normalize().multiplyScalar(d * 1.08)), turn: .5, up: [.3, 1.2] };
  }
  let api = null;
  function layout() { const b = sheetBox(w, true); sheet.place(seat(), b.l, b.t, b.pw, b.ph); }
  function open(d) {
    if (d.chart) { build(d.chart); focusZ = 0; layout(); }
    api = {
      move(line, counts, paths) {
        paint(counts, paths); place(line);
        const z = spot(line).z;
        if (size.D + 2 > 15 && Math.abs(z - focusZ) > 3) { focusZ = z; layout(); w.fly(seat(), 500); }
      }
    };
    d.bind?.(api);
  }
  return {
    group: room, name: 'flow', sheet, open,
    layout,
    sit: (ms = 0) => w.fly(seat(), ms),
    arrive() { const st = seat(); w.fly({ t: st.t, p: st.p.clone().add(V(-3, 5, 5)) }, 0); w.fly(st, 900); },
    focus: () => document.getElementById('frNext')?.focus({ preventScroll: true }),
    leave() { api = null; },
    dispose() { clear(); sheet.dispose(); room.removeFromParent(); }
  };
}
