// 개념 카드(C-1) 사진: 평면 창(밝게·어둡게, 앞면·뒷면), 3D 카드 방, 좁은 화면. 사용: node tools/shot-cards.mjs <폴더> [단원] [언어 py·r·c·m]
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const out = process.argv[2], unit = process.argv[3] || 'u4', lang = process.argv[4] || 'py', s = await startServer(5194), url = 'http://127.0.0.1:5194/#work';
const b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] });
async function shot(name, { theme = 'light', mode = 'off', w = 1366, h = 768, flip = false, next = 1 } = {}) {
  const c = await b.newContext({ viewport: { width: w, height: h } });
  await c.addInitScript(([t, m]) => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-cards-auto', '0'); localStorage.setItem('coding-lab-theme', t); localStorage.setItem('coding-lab-3d', m); }, [theme, mode]);
  const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', name, String(e)));
  await p.goto(url); await p.waitForTimeout(mode === 'off' ? 1500 : 4500);
  if (lang !== 'py') { await p.selectOption('#langSel', lang); await p.waitForTimeout(1500); }
  if (mode === 'off') { await p.click('#mapBtn'); await p.waitForTimeout(300); await p.click(`#unitMap .cc-map[data-unit="${unit}"]`); await p.waitForTimeout(500); }
  else { await p.click('#cardsBtn'); await p.waitForTimeout(1800); } // 3D 학습 지도 방은 고른 단원만 보여 줘서 안내 칸 단추로 연다
  for (let k = 0; k < next; k++) { await p.click('#ccNext'); await p.waitForTimeout(mode === 'off' ? 500 : 900); }
  if (flip) { await p.click('.cc-card .cc-flip'); await p.waitForTimeout(900); await p.click('.cc-a summary'); await p.waitForTimeout(200); }
  await p.screenshot({ path: `${out}/${name}.png` }); console.log(name); await c.close();
}
await shot('flat-light');
await shot('flat-back', { flip: true });
await shot('flat-dark', { theme: 'dark', next: 2 });
await shot('room-3d', { mode: 'full', next: 2 });
await shot('phone', { w: 390, h: 844, next: 0 });
await b.close(); s.close();
