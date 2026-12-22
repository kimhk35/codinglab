// 정답 효과(G-3) 사진: 3D를 끈 첫 화면의 입체 진도 블록(밝게·어둡게). 사용: node tools/shot-cheer.mjs <폴더>
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const out = process.argv[2], s = await startServer(5196), b = await chromium.launch({ channel: 'msedge' });
for (const theme of ['light', 'dark']) {
  const c = await b.newContext({ viewport: { width: 1366, height: 768 } });
  await c.addInitScript(t => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-3d', 'off'); localStorage.setItem('coding-lab-theme', t); }, theme);
  const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', String(e)));
  await p.goto('http://127.0.0.1:5196/');
  await p.evaluate(async () => { const { createProgress } = await import('./js/progress.js'); const g = createProgress(localStorage), k = (await import('./js/courses/py.js')).default; k.lessons.slice(0, 22).forEach(l => g.markDone('py', l.id)); });
  await p.reload(); await p.waitForTimeout(1500);
  await (await p.$('#homeProg')).screenshot({ path: `${out}/segs-${theme}.png` });
  await p.screenshot({ path: `${out}/home-${theme}.png` });
  console.log(theme, 'ok');
  await c.close();
}
await b.close(); s.close();
