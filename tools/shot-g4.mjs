// G-4 3D 방 작은 변화 사진: 첫 화면 낮·저녁(트로피·스탠드·머그컵), 실습 방에서 맞혔을 때 튀어 오르는 별.
// 사용: node tools/shot-g4.mjs <폴더>
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const out = process.argv[2], s = await startServer(5195), url = 'http://127.0.0.1:5195/';
const b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] });
async function page(night) {
  const c = await b.newContext({ viewport: { width: 1366, height: 768 } });
  await c.addInitScript(n => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-3d', 'full'); localStorage.setItem('coding-lab-night', n); }, night ? '1' : '0');
  const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', String(e)));
  await p.goto(url);
  await p.evaluate(async () => { const { createProgress } = await import('./js/progress.js'); const g = createProgress(localStorage), k = (await import('./js/courses/py.js')).default; k.lessons.slice(0, 29).forEach(l => g.markDone('py', l.id)); g.setLast('py', k.lessons[29].id); });
  await p.reload(); await p.waitForTimeout(5000); return p;
}
for (const night of [false, true]) { const p = await page(night); await p.screenshot({ path: `${out}/home-${night ? 'night' : 'day'}.png` }); await p.context().close(); }
// 실습 방: 아직 안 푼 첫 실습을 한 번에 맞혀 ★3
const p = await page(false);
await p.evaluate(() => { localStorage.removeItem('coding-lab-v2'); });
await p.goto(url + '#work'); await p.reload(); await p.waitForTimeout(2500);
await p.waitForFunction(() => document.getElementById('runBtn').dataset.ready === '1', null, { timeout: 90000 });
const sol = await p.evaluate(async () => (await import('./js/courses/py.js')).default.lessons[0].solution);
await p.fill('#editor', sol); await p.click('#runBtn');
await p.waitForSelector('#diff .pass-stars'); for (const ms of [250, 500, 900]) { await p.waitForTimeout(ms === 250 ? 250 : ms - 250 * (ms === 500 ? 1 : 2)); await p.screenshot({ path: `${out}/work-stars-${ms}.png` }); }
await p.waitForTimeout(2600); await p.screenshot({ path: `${out}/work-after.png` });
console.log('stars:', await p.textContent('#diff .pass-stars').catch(() => '없음'));
await b.close(); s.close();
