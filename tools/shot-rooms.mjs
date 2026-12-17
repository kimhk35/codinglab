// 학습 지도·확인 화면 3D 방과, 3D를 끈 화면 사진. 사용: node tools/shot-rooms.mjs <폴더> [가로x세로] [이름]
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const [,, out, size = '1366x768', tag = 'm'] = process.argv, [width, height] = size.split('x').map(Number);
const s = await startServer(5197), b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] });
const c = await b.newContext({ viewport: { width, height } }), p = await c.newPage(); p.setDefaultTimeout(12000);
p.on('pageerror', e => console.log('ERR', e.stack)); p.on('console', m => { if (m.type() === 'error') console.log('CON', m.text()); });
const shot = (n, o) => p.screenshot({ path: `${out}/${tag}-${n}.png`, ...o }), url = 'http://127.0.0.1:5197/';
try {
  await p.goto(url);
  await p.evaluate(async () => {
    localStorage.setItem('coding-lab-tour', '1'); const g = (await import('./js/progress.js')).createProgress(localStorage); g.setName('홍길동');
    for (const [l, n] of [['py', 29], ['r', 13], ['c', 2]]) { const k = (await import(`./js/courses/${l}.js`)).default; k.lessons.slice(0, n).forEach(x => g.markDone(l, x.id)); if (l === 'py') g.setLast('py', k.lessons[29].id); }
  });
  await p.reload(); await p.waitForTimeout(4000);
  await p.click('#mapBtn'); await p.waitForTimeout(2000); await shot('map');
  if (await p.isVisible('.stair')) { await p.locator('.stair').nth(8).click(); await p.waitForTimeout(1200); await shot('map2'); }
  await p.click('#checkBtn'); await p.waitForTimeout(2600); await shot('check');
  await p.locator('[data-close]:visible').first().click(); await p.waitForTimeout(1500); await shot('back');
  await p.evaluate(() => localStorage.setItem('coding-lab-3d', 'off')); await p.reload(); await p.waitForTimeout(800); await shot('flat-home');
  await p.click('#startBtn'); await p.waitForFunction(() => document.getElementById('runBtn').dataset.ready === '1'); await p.fill('#editor', 'total = 0\nfor i in range(1, 5):\n    total = total + i\nprint(total)');
  await p.click('#stepBtn'); await p.waitForSelector('#stepPanel:not([hidden])'); for (let i = 0; i < 5; i++) await p.click('#stepNext'); await p.waitForTimeout(600); await shot('flat-work', { fullPage: true });
  await p.click('#mapBtn'); await p.waitForTimeout(300); await shot('flat-map');
} catch (e) { console.log('멈춤', e.message.slice(0, 600)); await shot('err'); }
await b.close(); s.close();
