// Q-3 ⑤ 사진: 정답 칸의 「다음 배지」와 배지 벽의 막대(밝게·어둡게).
// 사용: node tools/shot-nextbadge.mjs <폴더>
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const out = process.argv[2], PORT = 5192;
const s = await startServer(PORT), b = await chromium.launch({ channel: 'msedge' });
for (const theme of ['light', 'dark']) {
  const c = await b.newContext({ viewport: { width: 1280, height: 860 } });
  await c.addInitScript(t => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-3d', 'off'); localStorage.setItem('coding-lab-theme', t); localStorage.setItem('coding-lab-cards-auto', '0');
    const st = { done: { py: {} }, stars: { py: {} } }; localStorage.setItem('coding-lab-v2', JSON.stringify(st)); }, theme);
  const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', String(e)));
  await p.goto(`http://127.0.0.1:${PORT}/#work`);
  await p.waitForFunction(() => document.getElementById('runBtn')?.dataset.ready === '1', null, { timeout: 90000 });
  const l = await p.evaluate(async () => (await import('./js/courses/py.js')).default.lessons[0]);
  await p.fill('#editor', l.solution); await p.click('#runBtn'); await p.waitForSelector('#nextBadge', { timeout: 60000 });
  await p.waitForTimeout(3500);
  await p.locator('#diff').screenshot({ path: `${out}/pass-${theme}.png` });
  await p.click('#checkBtn'); await p.waitForSelector('#checkScreen[open]'); await p.click('#badgeBtn'); await p.waitForSelector('#badgePanel[open] .bw-card');
  await p.waitForTimeout(400); await p.screenshot({ path: `${out}/wall-${theme}.png` });
  await c.close();
}
console.log('ok'); await b.close(); s.close();
