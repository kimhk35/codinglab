// 3D 공간의 바탕: 그리기·카메라·움직임·상자·글자 붙이기. 장면(첫 화면 등)은 이 위에 물건을 놓는다.
import { WebGLRenderer, Scene, Color, Fog, PerspectiveCamera, HemisphereLight, DirectionalLight, PointLight, MeshStandardMaterial, Mesh, Vector3, CircleGeometry, GridHelper, CanvasTexture, SRGBColorSpace, PCFShadowMap, OrbitControls, RoundedBoxGeometry, CSS3DRenderer, CSS3DObject } from '../lib/three-kit.js';

export const V = (x, y, z) => new Vector3(x, y, z);
export const ease = k => (k < .5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);
const SKY = '#1a3868';
const calm = matchMedia('(prefers-reduced-motion: reduce)');

// host: 3D를 담을 요소, strict: 그래픽 장치 없이 흉내로 그리는 기기면 켜지 않음
export function createWorld(host, { strict = true, onLost } = {}) {
  const gl = new WebGLRenderer({ antialias: true, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: strict });
  gl.shadowMap.enabled = true; gl.shadowMap.type = PCFShadowMap;
  gl.domElement.setAttribute('aria-hidden', 'true');
  gl.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); onLost?.(); });
  const css = new CSS3DRenderer(); css.domElement.className = 'css3d';
  host.append(gl.domElement, css.domElement);

  const scene = new Scene(); scene.background = new Color(SKY); scene.fog = new Fog(SKY, 30, 78);
  const cam = new PerspectiveCamera(40, 1, .1, 200);
  const hemi = new HemisphereLight('#e6f0ff', '#8c9fc2', 2.3); scene.add(hemi);
  const sun = new DirectionalLight('#fff1dc', 2.6);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03;
  Object.assign(sun.shadow.camera, { left: -17, right: 17, top: 17, bottom: -17, near: 1, far: 70 });
  sun.position.set(-9, 22, 15); scene.add(sun, sun.target);

  const M = (color, roughness = .55) => new MeshStandardMaterial({ color, roughness });
  const mat = { white: M('#eef4f9'), edge: M('#b9c9d7'), dark: M('#22364a'), black: M('#0f1c29', .8), orange: M('#ffab4d'), green: M('#4fb383'), floor: M('#274a82', .9), desk: M('#d8b48a', .7), leg: M('#8d6a48'), navy: M('#1d3f78'), red: M('#d9513f') };
  const floor = new Mesh(new CircleGeometry(90, 48), mat.floor); floor.rotation.x = -Math.PI / 2; floor.position.y = -2; floor.receiveShadow = true;
  const grid = new GridHelper(180, 90, '#33588f', '#33588f'); grid.position.y = -1.99;
  scene.add(floor, grid);

  function box(w, h, d, m, x, y, z, r = .12, parent = scene) {
    const o = new Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), m);
    o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; parent.add(o); return o;
  }
  // 글자를 그린 상자 면. w·h 는 무늬 크기(상자 면의 가로세로 비에 맞춘다)
  const faces = new Map();
  function face(text, bg, fg = '#fff', size = 130, fw = 256, fh = 256) {
    const key = [text, bg, fg, size, fw, fh].join('|');
    if (faces.has(key)) return faces.get(key);
    if (faces.size > 400) { for (const m of faces.values()) { m.map.dispose(); m.dispose(); } faces.clear(); } // 버린 무늬도 쓰이면 저절로 다시 올라간다
    const c = document.createElement('canvas'); c.width = fw; c.height = fh;
    const g = c.getContext('2d');
    g.fillStyle = bg; g.fillRect(0, 0, fw, fh);
    g.fillStyle = fg; g.font = `800 ${size}px "Malgun Gothic","Apple SD Gothic Neo",sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, fw / 2, fh * .53, fw * .92);
    const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8;
    const m = new MeshStandardMaterial({ map: t, roughness: .5 }); faces.set(key, m); return m;
  }
  // 진짜 HTML 요소를 3D 물건에 붙인다(1 = 100px). 글자 선택·화면 낭독기·누르기가 그대로 된다.
  // solid: 글을 고르고 스크롤하는 판이라 그 위에서는 돌리지 않는다. 원래 자리는 빈 표시로 남겨 unpin 때 되돌린다.
  function pin(el, x, y, z, parent = scene, solid = false) {
    const o = new CSS3DObject(el); o.position.set(x, y, z); o.scale.setScalar(.01); parent.add(o);
    if (el.parentNode) { o.userData.mark = document.createComment('3D'); el.replaceWith(o.userData.mark); }
    layer.append(el); // 안 보이는 동안에도 문서 안에 있어야 다른 코드가 찾을 수 있다
    el.addEventListener('pointerdown', solid ? stopAll : stopDrag); return o;
  }
  const layer = css.domElement.firstElementChild.firstElementChild;
  const stopAll = e => e.stopPropagation();
  const stopDrag = e => { if (e.target.closest('button')) e.stopPropagation(); }; // 돌리기가 누르기를 가로채지 않게
  function unpin(o) {
    o.removeFromParent(); if (o.userData.mark) o.userData.mark.replaceWith(o.element); else o.element.remove();
    o.element.removeEventListener('pointerdown', stopDrag); o.element.removeEventListener('pointerdown', stopAll); o.element.removeAttribute('style'); o.element.removeAttribute('draggable');
  }

  // ---------- 카메라 ----------
  const ctl = new OrbitControls(cam, css.domElement);
  ctl.enablePan = false; ctl.enableZoom = false; ctl.enableDamping = !calm.matches; ctl.rotateSpeed = .5;
  css.domElement.style.touchAction = 'pan-y'; // 휴대폰에서는 위아래로 밀면 화면이 넘어가게
  // 초점이 옮겨 갈 때 브라우저가 3D 판을 밀어 두지 못하게
  for (const e of [host, css.domElement, css.domElement.firstElementChild, layer]) e.addEventListener('scroll', () => { e.scrollTop = e.scrollLeft = 0; });
  ctl.addEventListener('change', () => wake(3));
  const fit = (w, h) => Math.max(h, w / cam.aspect) / (2 * Math.tan(cam.fov * Math.PI / 360)); // 이 크기가 다 보이는 거리
  let flight = null;
  // to: { p: 카메라 자리, t: 바라보는 곳, turn: 좌우로, up: [위, 아래] 돌릴 수 있는 만큼 }. 도착하면 조금씩 돌려 볼 수 있다.
  function fly(to, ms, end) {
    if (flight) tweens.delete(flight);
    const p0 = cam.position.clone(), t0 = ctl.target.clone();
    ctl.enabled = false; ctl.minAzimuthAngle = -Infinity; ctl.maxAzimuthAngle = Infinity; ctl.minPolarAngle = 0; ctl.maxPolarAngle = Math.PI;
    flight = tween(ms, k => { const e = ease(k); cam.position.lerpVectors(p0, to.p, e); ctl.target.lerpVectors(t0, to.t, e); cam.lookAt(ctl.target); }, () => {
      flight = null; ctl.enabled = true;
      const az = ctl.getAzimuthalAngle(), d = to.p.clone().sub(to.t), here = Math.atan2(d.x, d.z);
      const turn = to.turn ?? .7, up = to.up || [.7, 1.5];
      ctl.minAzimuthAngle = here - turn; ctl.maxAzimuthAngle = here + turn; [ctl.minPolarAngle, ctl.maxPolarAngle] = up;
      if (az !== here) ctl.update();
      end?.();
    });
  }

  // ---------- 움직임과 그리기: 바뀐 것이 있을 때만 그린다 ----------
  const tweens = new Set();
  function tween(ms, fn, end) {
    if (calm.matches || ms <= 0) { fn(1); wake(3); end?.(); return null; }
    const t = { t0: performance.now(), ms, fn, end }; tweens.add(t); wake(2); return t;
  }
  let dirty = 0, raf = 0, shown = true, gone = false, last = 0, probe = null;
  function wake(n = 2) { dirty = Math.max(dirty, n); if (!raf && shown && !gone) { last = 0; raf = requestAnimationFrame(frame); } }
  function frame(now) {
    raf = 0;
    if (gone || !shown) return;
    for (const t of tweens) { const q = Math.max(0, Math.min(1, (now - t.t0) / t.ms)); t.fn(q); dirty = Math.max(dirty, 2); if (q >= 1) { tweens.delete(t); t.end?.(); } }
    if (gone) return;
    if (probe) { if (last) probe.gaps.push(now - last); dirty = Math.max(dirty, 2); if (now - (probe.t0 ??= now) >= probe.ms) { const p = probe; probe = null; p.done(p.gaps); if (gone) return; } }
    last = now;
    if (ctl.enabled) ctl.update();
    if (dirty > 0) { dirty--; gl.render(scene, cam); css.render(scene, cam); }
    if ((dirty > 0 || tweens.size) && !raf) raf = requestAnimationFrame(frame);
  }
  // ms 동안 쉬지 않고 그리면서 프레임 사이 시간을 모은다
  const measure = ms => new Promise(done => { probe = { ms, gaps: [], done }; wake(2); });

  function resize() {
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return false;
    cam.aspect = w / h; cam.updateProjectionMatrix(); gl.setSize(w, h); css.setSize(w, h); wake(4); return true;
  }
  // 가볍게(lite)일 때는 저녁 빛·소품을 끈다(G-4). 장면은 onQuality 로 듣는다
  const listeners = []; let lite = false;
  function quality(mode) {
    gl.setPixelRatio(mode === 'lite' ? Math.min(1, devicePixelRatio) : Math.min(1.75, devicePixelRatio));
    sun.castShadow = mode !== 'lite'; lite = mode === 'lite'; evening(); wake(6);
  }
  const onQuality = fn => { listeners.push(fn); fn(lite); };

  // ---------- 저녁 빛(G-4): 저녁 6시~새벽 6시면 방이 살짝 어두워지고 스탠드(lamp)가 따뜻하게 비춘다 ----------
  const lamp = new PointLight('#ffc27a', 0, 22, 1.3); lamp.position.set(8.9, 3.1, -1.2); scene.add(lamp);
  // 사진·시험용: localStorage coding-lab-night = '1'(늘 저녁)·'0'(늘 낮)
  const isNight = (h = new Date().getHours()) => { let o = null; try { o = localStorage.getItem('coding-lab-night'); } catch { /* 무시 */ } return o ? o === '1' : h >= 18 || h < 6; };
  let night = false;
  function evening(force) {
    const on = !lite && (force ?? isNight());
    night = on;
    hemi.intensity = on ? 1.25 : 2.3; sun.intensity = on ? 1.2 : 2.6; lamp.intensity = on ? 70 : 0;
    scene.background.set(on ? '#121f3d' : SKY); scene.fog.color.set(on ? '#121f3d' : SKY);
    listeners.forEach(fn => fn(lite)); wake(4); return on;
  }
  const clock = setInterval(() => { if (!gone && isNight() !== night) evening(); }, 60000);
  // 안 보일 때(실습 화면)는 그리지 않는다
  function show(on) { shown = on; if (on) { resize(); wake(6); } else if (raf) { cancelAnimationFrame(raf); raf = 0; } }
  function dispose() {
    gone = true; clearInterval(clock); cancelAnimationFrame(raf); tweens.clear(); ctl.dispose();
    scene.traverse(o => { o.geometry?.dispose?.(); for (const m of [o.material].flat()) { m?.map?.dispose(); m?.dispose(); } });
    for (const m of faces.values()) { m.map.dispose(); m.dispose(); }
    gl.dispose(); gl.forceContextLoss(); gl.domElement.remove(); css.domElement.remove();
  }
  return { host, scene, cam, ctl, mat, box, face, onQuality, evening, get night() { return night; }, get lite() { return lite; }, lamp, pin, unpin, fit, fly, tween, wake, measure, resize, quality, show, dispose, dom: css.domElement, get flying() { return Boolean(flight); } };
}
