import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { CSS3DRenderer, CSS3DObject } from 'three/examples/jsm/renderers/CSS3DRenderer.js';

const $ = id => document.getElementById(id);
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const narrow = () => innerWidth < 860;

// ---------- 자료(예시) ----------
const U = [['출력과 값', '화면에 글자와 수를 보여 줄 수 있어요'], ['변수와 계산', '값에 이름을 붙여 저장하고 다시 쓸 수 있어요'], ['조건', '상황에 따라 다른 일을 하게 만들 수 있어요'], ['반복', '같은 일을 여러 번 시킬 수 있어요'], ['묶음 자료', '여러 값을 한 이름으로 묶어 다룰 수 있어요'], ['함수', '자주 쓰는 일을 묶어 이름을 붙일 수 있어요'], ['글자 다루기', '글자를 세고 자르고 바꿀 수 있어요'], ['반복 더 깊게', '반복 안의 반복으로 더 어려운 문제를 풀어요'], ['표 자료', '줄과 칸이 있는 표를 만들고 계산할 수 있어요'], ['찾기와 정렬', '원하는 값을 찾고 차례대로 줄 세울 수 있어요'], ['이름표 자료', '값에 이름표를 붙여 담고 꺼낼 수 있어요'], ['프로젝트', '배운 것을 모아 작은 프로그램 네 개를 완성해요']];
const done = [8, 8, 8, 3, 0, 0, 0, 0, 0, 0, 0, 0], tot = i => i === 11 ? 12 : 8;
const LANGS = [['Python', done], ['R', [8, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], ['C', [2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], ['MATLAB', Array(12).fill(0)]];
const src = ['total = 0', 'for i in range(1, 5):', '    total = total + i', 'print(total)'];
const st = [[0, 0, null, 'total 상자를 만들고 0을 넣어요.', 'total']];
for (let i = 1, t = 0; i < 5; i++) { st.push([1, t, i, `i 상자에 ${i}${i % 2 ? '을' : '를'} 넣어요.`, 'i']); st.push([2, t + i, i, `${t} + ${i} = ${t + i}, total이 바뀌어요.`, 'total']); t += i; }
st.push([3, 10, 4, 'total을 출력해요. 결과는 10이에요.', '']);

// ---------- 무대 ----------
const stage = $('stage');
let gl;
try { gl = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); }
catch { $('fail').hidden = false; throw new Error('WebGL 없음'); }
gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFShadowMap;
stage.append(gl.domElement);
const css = new CSS3DRenderer(); css.domElement.className = 'css3d'; stage.append(css.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color('#1a3868'); scene.fog = new THREE.Fog('#1a3868', 34, 78);
const cam = new THREE.PerspectiveCamera(40, 1, .1, 200);
const ctl = new OrbitControls(cam, css.domElement);
ctl.enablePan = false; ctl.enableDamping = !still; ctl.maxPolarAngle = 1.5; ctl.minPolarAngle = .5;
let dirty = 30; const wake = (n = 2) => { dirty = Math.max(dirty, n); };
ctl.addEventListener('change', () => wake(3));

scene.add(new THREE.HemisphereLight('#e6f0ff', '#8c9fc2', 2.3));
const sun = new THREE.DirectionalLight('#fff1dc', 2.6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03;
Object.assign(sun.shadow.camera, { left: -17, right: 17, top: 17, bottom: -17, near: 1, far: 70 }); scene.add(sun, sun.target);

const M = (c, r = .55) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
const mat = { white: M('#eef4f9'), edge: M('#b9c9d7'), dark: M('#22364a'), black: M('#0f1c29', .8), orange: M('#ffab4d'), green: M('#4fb383'), floor: M('#274a82', .9), desk: M('#d8b48a', .7), leg: M('#8d6a48'), red: M('#ee6a35') };
function box(w, h, d, m, x, y, z, r = .12, parent = scene) {
  const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), m);
  o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; parent.add(o); return o;
}
const ground = new THREE.Mesh(new THREE.CircleGeometry(90, 48), mat.floor); ground.rotation.x = -Math.PI / 2; ground.position.y = -2; ground.receiveShadow = true; scene.add(ground);
const grid = new THREE.GridHelper(180, 90, '#4a72b3', '#33588f'); grid.position.y = -1.99; scene.add(grid);

// 글자를 그린 무늬(상자 면·기둥 윗면)
const cache = new Map();
function face(text, bg, fg = '#fff', size = 130) {
  const k = text + bg + fg + size; if (cache.has(k)) return cache.get(k);
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, 256, 256); g.fillStyle = fg; g.font = `800 ${size}px "Malgun Gothic",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 128, 136);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const m = new THREE.MeshStandardMaterial({ map: t, roughness: .5 }); cache.set(k, m); return m;
}
// HTML 요소를 3D 공간에 붙이기(1 = 100px)
function pin(e, x, y, z, ry = 0, rx = 0, parent = scene) {
  const o = new CSS3DObject(e); o.position.set(x, y, z); o.rotation.set(rx, ry, 0, 'YXZ'); o.scale.setScalar(.01); parent.add(o);
  e.querySelectorAll('button').forEach(guard); if (e.matches('button')) guard(e); return o;
}
const guard = b => b.addEventListener('pointerdown', e => e.stopPropagation()); // 돌리기가 누르기를 가로채지 않게

// ---------- 움직임 ----------
const tweens = new Set();
function tween(ms, fn, end) {
  if (still) { fn(1); end?.(); wake(3); return; }
  const t = { t0: performance.now(), ms, fn, end }; tweens.add(t); return t;
}
const ease = k => k < .5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2;
const bounce = k => k < .7 ? 1 - (k / .7) ** 2 : .12 * Math.sin((k - .7) / .3 * Math.PI);

// ---------- 책상 ----------
box(19, .5, 7.6, mat.desk, 0, -.25, .4, .16);
for (const x of [-8.6, 8.6]) for (const z of [-2.6, 3.4]) box(.5, 1.6, .5, mat.leg, x, -1.2, z);
box(9.2, 5.1, .7, mat.dark, 3.4, 5.2, -1.2, .25); box(8.6, 4.5, .1, mat.black, 3.4, 5.2, -.86, .04);
box(1.1, 3, .5, mat.edge, 3.4, 1.5, -1.5); box(3.6, .22, 1.7, mat.edge, 3.4, .11, -1.4);
box(6.4, .6, 2, mat.dark, 2.7, .3, .5, .12);
const board = new THREE.Group(); scene.add(board);
box(6.7, 6.5, .5, mat.white, -5.3, 3.9, -.9, .2, board); box(6.7, .5, .8, mat.orange, -5.3, .55, -.8, .15, board);

// 화면 글
const codeBox = el('div', 'code'), say = el('p', 'say'), outv = el('p', 'outv');
const screen = el('div', 'screen'); screen.append(codeBox, say, outv);
const showCode = k => codeBox.replaceChildren(...src.map((t, i) => { const r = el('span', 'ln' + (i === k ? ' now' : '')); r.append(el('i', '', String(i + 1)), document.createTextNode(t)); return r; }));
const task = $('task');
let screenPin, taskPin; const keyPins = [];

// 값 상자
const boxes = {};
function setBox(name, val, hot) {
  let b = boxes[name];
  if (val === null) { if (b) b.g.visible = b.tag.visible = false; return; }
  if (!b) {
    const g = new THREE.Group(); g.position.set(name === 'total' ? 1.2 : 4.2, .6, .5); scene.add(g);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.5, 1.5)); mesh.castShadow = mesh.receiveShadow = true; mesh.position.y = .75; g.add(mesh);
    const tag = pin(el('div', 'tag', name), 0, 1.85, .4, 0, 0, g); b = boxes[name] = { g, mesh, tag };
  }
  b.g.visible = b.tag.visible = true;
  const bg = hot ? '#2f9a68' : '#3f6aa0'; const f = face(String(val), bg, '#fff', String(val).length > 1 ? 120 : 150), top = face('', bg); b.mesh.material = [f, f, top, top, f, f];
  if (hot) tween(520, k => { b.mesh.position.y = .75 + bounce(k) * 1.6; });
  wake(4);
}
function showStep(s) { showCode(s[0]); say.textContent = s[3]; setBox('total', s[1], s[4] === 'total'); setBox('i', s[2], s[4] === 'i'); }

// 눌리는 자판
const keyGroups = [];
const keys = [['run', '코드 실행', mat.orange], ['one', '한 줄씩 보기', mat.white], ['again', '처음 코드로', mat.white]].map(([id, label, m], n) => {
  const g = new THREE.Group(); keyGroups.push(g); g.position.set(-.1 + n * 2.65, 0, 2.95); scene.add(g);
  box(2.45, .16, 1.15, mat.dark, 0, .08, 0, .06, g); const cap = box(2.25, .62, .95, m, 0, .5, 0, .13, g);
  const b = el('button', 'cap', label); b.id = id; cap.userData.b = b;
  const press = () => tween(230, k => { cap.position.y = .5 - Math.sin(k * Math.PI) * .27; });
  b.addEventListener('click', press); return { g, cap, b };
});

// ---------- 계단 ----------
const stairs = new THREE.Group(); stairs.position.set(0, -2, -31); scene.add(stairs);
let cur = 3; const steps = U.map(([name], i) => {
  const a = Math.PI - .12 - i * (Math.PI - .24) / 11, h = 1.1 + i * .62, g = new THREE.Group();
  g.position.set(Math.cos(a) * 12, 0, -Math.sin(a) * 9); g.rotation.y = a - Math.PI / 2; stairs.add(g);
  const m = done[i] === tot(i) ? mat.green : done[i] ? mat.orange : mat.white;
  const b = box(2.75, h, 2.6, m, 0, h / 2, 0, .12, g);
  const dots = tot(i), w = 2.3 / dots;
  for (let k = 0; k < dots; k++) box(w * .74, .18, .3, k < done[i] ? mat.green : mat.edge, -1.15 + w * (k + .5), h + .09, .85, .04, g);
  const btn = el('button', 'stepb' + (m === mat.white ? '' : m === mat.green ? ' d' : ' c')); btn.append(el('b', '', i === 11 ? '★' : String(i + 1)), el('span', '', name));
  btn.onclick = () => pick(i); pin(btn, 0, h - .58, 1.33, 0, 0, g);
  return { g, b, h, btn };
});
const flag = new THREE.Group(); box(.1, 2.2, .1, mat.white, 0, 1.1, 0, .04, flag);
const cloth = new THREE.Mesh(new THREE.ConeGeometry(.5, 1.2, 4), mat.red); cloth.rotation.z = -Math.PI / 2; cloth.position.set(.62, 1.85, 0); cloth.scale.z = .2; cloth.castShadow = true; flag.add(cloth); stairs.add(flag);
function pick(i, quiet) {
  cur = i; steps.forEach((s, k) => s.btn.setAttribute('aria-pressed', k === i));
  const s = steps[i], a = flag.position.clone(), b = new THREE.Vector3(s.g.position.x, s.h, s.g.position.z - .5);
  tween(quiet ? 1 : 620, k => { const e = ease(Math.min(1, k)); flag.position.lerpVectors(a, b, e); flag.position.y += Math.sin(e * Math.PI) * 2.4; wake(3); });
  $('uTitle').textContent = i === 11 ? '프로젝트' : `${i + 1}단원 ${U[i][0]}`; $('uGoal').textContent = `${U[i][1]}. ${tot(i)}개 중 ${done[i]}개 완료`;
  $('uGo').textContent = done[i] === tot(i) ? '다시 보기' : done[i] ? '이어서 하기' : '시작하기';
}

// ---------- 진도 도시 ----------
const city = new THREE.Group(); city.position.set(44, -2, -14); scene.add(city);
box(19.6, .4, 13, mat.dark, 0, .2, 0, .15, city);
const towers = [];
LANGS.forEach(([name, a], r) => {
  a.forEach((v, i) => {
    const full = v === tot(i), c = full ? '#4fb383' : v ? '#ffab4d' : '#d5e0e9', side = full ? mat.green : v ? mat.orange : mat.white, h = .25 + v * .24;
    const m = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1, 1.25), [side, side, face(String(v), c, '#13283f', 140), side, side, side]);
    m.castShadow = m.receiveShadow = true; m.position.set(-5.6 + i * 1.28, .4 + h / 2, -4.6 + r * 3.1); m.scale.y = h; city.add(m); towers.push({ m, h, i, r });
  });
  const sum = a.reduce((x, y) => x + y, 0), t = el('div', 'plate'); t.append(el('b', '', name), el('span', '', `100개 중 ${sum}개`)); pin(t, -7.95, .42, -4.6 + r * 3.1, 0, -Math.PI / 2, city);
});
const grow = () => tween(1300, k => { for (const t of towers) { const q = ease(Math.max(0, Math.min(1, k * 2.1 - t.i * .07 - t.r * .1))), h = Math.max(.05, t.h * q); t.m.scale.y = h; t.m.position.y = .4 + h / 2; } wake(3); });

// ---------- 카메라 ----------
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const fit = (w, h) => Math.max(h, w / cam.aspect) / (2 * Math.tan(Math.PI / 9)); // 이 크기가 다 보이는 거리
function place(v) {
  const n = narrow();
  if (v === 'home') return n ? { t: V(3.2, 2.9, 0), p: V(-3, 5.5, fit(11.5, 8.5)) } : { t: V(-2.1, 2.7, -2), p: V(-8.5, 7.2, fit(21, 11.5)) };
  if (v === 'work') return n ? { t: V(2.7, 1.5, .5), p: V(2.7, 4.4, 1 + fit(7, 4)) } : { t: V(0, 3.75, -.8), p: V(0, 3.95, fit(19, 11.2) - .8) };
  if (v === 'map') { const d = fit(n ? 27 : 31, 13); return { t: V(0, n ? 2 : 1.2, -34), p: V(0, d * .42, -34 + d) }; }
  const d = fit(n ? 22 : 24, 15.5); return { t: V(43.8, -1, n ? -13.6 : -12.6), p: V(43.8, d * .86, -13.6 + d * .58) };
}
let view = '', flying = false;
function light(t) { sun.target.position.copy(t); sun.position.copy(t).add(V(-9, 22, 15)); }
function go(v, instant) {
  const to = place(v), first = !view, p0 = cam.position.clone(), t0 = ctl.target.clone(), old = view; view = v;
  document.body.dataset.view = v; document.querySelectorAll('header [data-go]').forEach(b => b.setAttribute('aria-current', b.dataset.go === v ? 'page' : 'false'));
  ctl.enabled = false; flying = true; ctl.minDistance = 0; ctl.maxDistance = Infinity; ctl.minAzimuthAngle = -Infinity; ctl.maxAzimuthAngle = Infinity;
  const far = p0.distanceTo(to.p), lift = old && old !== v ? Math.min(7, far * .16) : 0, b0 = board.position.y, b1 = v === 'work' ? 0 : -9;
  const land = () => { flying = false; ctl.enabled = true; const d = to.p.distanceTo(to.t), az = Math.atan2(to.p.x - to.t.x, to.p.z - to.t.z); ctl.minDistance = d * .55; ctl.maxDistance = d * 1.25; ctl.minAzimuthAngle = az - .95; ctl.maxAzimuthAngle = az + .95; wake(10); };
  const move = k => { const e = ease(k); cam.position.lerpVectors(p0, to.p, e); cam.position.y += Math.sin(e * Math.PI) * lift; ctl.target.lerpVectors(t0, to.t, e); cam.lookAt(ctl.target); board.position.y = b0 + (b1 - b0) * e; if (taskPin) taskPin.position.y = 4.15 + board.position.y; light(ctl.target); wake(4); };
  layPins(); if (first || instant) { move(1); land(); } else tween(1250, move, land);
  task.inert = v !== 'work'; steps.forEach(s => { s.btn.tabIndex = v === 'map' ? 0 : -1; }); keys.forEach(k => { k.b.tabIndex = v === 'work' ? 0 : -1; });
  if (v === 'work') reset(); if (v === 'home') { h = 0; showStep(st[0]); outv.textContent = ''; } if (v === 'check') grow();
  if (!first) history.replaceState(null, '', '#' + v);
}

// ---------- 실습(정해진 예제) ----------
let k = -1, h = 0;
function reset() { k = -1; showCode(-1); say.textContent = '아래 자판을 눌러 보세요.'; outv.textContent = ''; setBox('total', null); setBox('i', null); $('one').textContent = '한 줄씩 보기'; $('pass').hidden = true; wake(4); }
$ && keys.forEach(x => $('sheetKeys').append(x.b));
$('again').onclick = reset;
$('run').onclick = () => { showCode(-1); setBox('total', 10, true); setBox('i', 4, false); say.textContent = '실행 결과'; outv.textContent = '10'; $('pass').hidden = false; };
$('one').onclick = () => { k = (k + 1) % st.length; showStep(st[k]); outv.textContent = k === st.length - 1 ? '10' : ''; $('one').textContent = k === st.length - 1 ? '처음부터 보기' : '다음 줄'; };
$('ask').onclick = () => { $('talk').hidden = !$('talk').hidden; };
if (!still) setInterval(() => { if (view === 'home' && !flying && !document.hidden) { h = (h + 1) % st.length; showStep(st[h]); outv.textContent = h === st.length - 1 ? '10' : ''; } }, 1900);

// 넓은 화면: 글을 3D 물건에 붙인다 / 좁은 화면: 글은 아래 종이에 놓는다
let mode = null;
function layPins() {
  const n = narrow() && view === 'work'; keyGroups.forEach(g => { g.visible = !n; });
  if (n !== mode) {
    mode = n; for (const o of [taskPin, screenPin, ...keyPins]) o?.removeFromParent(); keyPins.length = 0; taskPin = screenPin = null;
    for (const e of [task, screen, ...keys.map(x => x.b)]) e.removeAttribute('style');
    if (n) { $('sheetWork').append(task, screen, $('sheetKeys')); $('sheetKeys').append(...keys.map(x => x.b)); }
    else { screenPin = pin(screen, 3.4, 5.2, -.79); taskPin = pin(task, -5.3, 4.15, -.62); keys.forEach(x => keyPins.push(pin(x.b, 0, 0, .485, 0, 0, x.cap))); }
  }
}
function layout() {
  const w = stage.clientWidth, hh = stage.clientHeight; cam.aspect = w / hh; cam.updateProjectionMatrix(); gl.setSize(w, hh); css.setSize(w, hh);
  if (view) go(view, true); wake(20);
}

// ---------- 화질과 속도 ----------
let lite = false;
function quality(on) { lite = on; gl.setPixelRatio(on ? Math.min(1, devicePixelRatio) : Math.min(1.75, devicePixelRatio)); sun.castShadow = !on; $('lite').setAttribute('aria-pressed', on); wake(20); }
$('lite').onclick = () => quality(!lite);
let probe = null;
$('speed').onclick = () => { if (probe || flying) return; probe = { t0: performance.now(), n: 0, az: cam.position.clone().sub(ctl.target) }; $('speedOut').textContent = '재는 중'; };

function frame(now) {
  requestAnimationFrame(frame);
  for (const t of tweens) { const q = Math.min(1, (now - t.t0) / t.ms); t.fn(Math.max(0, q)); wake(2); if (q >= 1) { tweens.delete(t); t.end?.(); } }
  if (probe) {
    const s = (now - probe.t0) / 3000; probe.n++; ctl.enabled = false;
    cam.position.copy(ctl.target).add(probe.az.clone().applyAxisAngle(V(0, 1, 0), Math.sin(Math.min(1, s) * Math.PI * 2) * .5)); cam.lookAt(ctl.target); wake(2);
    if (s >= 1) { const f = Math.round(probe.n / ((now - probe.t0) / 1000)); $('speedOut').textContent = `1초에 ${f}장. ` + (f >= 45 ? '아주 부드러워요' : f >= 25 ? '쓸 만해요' : lite ? '이 PC에는 무거워요' : '가벼운 화면을 켜 보세요'); document.body.dataset.fps = f; probe = null; ctl.enabled = true; }
  } else if (!flying && ctl.enabled) ctl.update();
  if (dirty > 0) { dirty--; gl.render(scene, cam); css.render(scene, cam); }
}
document.querySelectorAll('[data-go]').forEach(b => { b.onclick = () => go(b.dataset.go); });
quality(false); layout(); pick(3, true);
go(['home', 'work', 'map', 'check'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home', true);
addEventListener('resize', layout); requestAnimationFrame(frame);
document.body.dataset.ready = '1';
