// 예제 갤러리(C-6) 사진: 첫 화면 단추, 창(밝게·어둡게·분야 탭), 가져간 뒤 자유 실습장, 3D 갤러리 방, 좁은 화면.
// 사용: node tools/shot-gallery.mjs <폴더> [언어 py]
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const out = process.argv[2], lang = process.argv[3] || 'py', s = await startServer(5187), base = 'http://127.0.0.1:5187/';
const b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] });
async function shot(name, { theme = 'light', mode = 'off', w = 1366, h = 800, play = 'open', nth = 0, cat } = {}) {
  const c = await b.newContext({ viewport: { width: w, height: h } });
  await c.addInitScript(([t, m, l]) => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-cards-auto', '0'); localStorage.setItem('coding-lab-theme', t); localStorage.setItem('coding-lab-3d', m); }, [theme, mode, lang]);
  const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', name, String(e)));
  await p.goto(base); await p.waitForTimeout(mode === 'off' ? 600 : 3500);
  if (lang !== 'py') { await p.selectOption('#langSel', lang); await p.goto(base); await p.waitForTimeout(800); }
  if (play === 'home') { await p.screenshot({ path: `${out}/${name}.png` }); console.log(name); await c.close(); return; }
  await p.click('#galleryHome'); await p.waitForTimeout(mode === 'off' ? 500 : 2200);
  const sc = mode === 'off' ? '#galleryPanel' : '.sheet3d';
  if (cat) await p.click(`${sc} .gl-tab[data-cat="${cat}"]`);
  await p.locator(`${sc} .gl-item`).nth(nth).click(); await p.waitForTimeout(mode === 'off' ? 300 : 1200);
  if (play === 'take') { await p.click('#galleryTake'); await p.waitForFunction(() => document.body.classList.contains('mode-free')); await p.waitForTimeout(800); }
  await p.screenshot({ path: `${out}/${name}.png` }); console.log(name); await c.close();
}
try {
  await shot('home', { play: 'home' });
  await shot('flat-art');
  await shot('flat-life', { cat: 'life', nth: 0 });
  await shot('flat-game', { cat: 'game', nth: 0 });
  await shot('flat-sci', { cat: 'sci', nth: 1 });
  await shot('dark-sci', { theme: 'dark', cat: 'sci', nth: 1 });
  if (lang !== 'm') await shot('take', { play: 'take', cat: 'game', nth: 0 }); // MATLAB 은 자유 실습장이 없음
  await shot('room-3d', { mode: 'full', nth: 3 });
  await shot('phone', { w: 390, h: 844, cat: 'art', nth: 1 });
} finally { await b.close(); s.close(); }
