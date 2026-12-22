// 오늘의 복습 사진: 3D 복습 방, 복습 중 실습 화면, 3D를 끈 창. 사용: node tools/shot-review.mjs <폴더> [가로x세로] [이름]
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const [,, out, size = '1366x768', tag = 'rv'] = process.argv, [width, height] = size.split('x').map(Number);
const s = await startServer(5196), b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] });
const c = await b.newContext({ viewport: { width, height } }), p = await c.newPage(); p.setDefaultTimeout(15000);
p.on('pageerror', e => console.log('ERR', e.stack)); p.on('console', m => { if (m.type() === 'error') console.log('CON', m.text()); });
const shot = (n, o) => p.screenshot({ path: `${out}/${tag}-${n}.png`, ...o }), url = 'http://127.0.0.1:5196/';
try {
  await p.goto(url);
  await p.evaluate(async () => {
    localStorage.setItem('coding-lab-tour', '1');
    const g = (await import('./js/progress.js')).createProgress(localStorage), day = 864e5, now = Date.now();
    const put = (l, id, why, stage, due) => { g.markDone(l, id); g.load().review[l] ??= {}; g.load().review[l][id] = { miss: 0, saw: why === 'saw', stage, due, why }; };
    put('py', 'py-u4-03', 'miss', 1, now - 2 * day); put('c', 'c-u5-05', 'saw', 1, now - day); put('r', 'r-u5-02', 'miss', 2, now - day);
    put('py', 'py-u3-03', 'miss', 1, now + day); put('py', 'py-u5-03', 'saw', 2, now + 3 * day); put('c', 'c-u2-05', 'miss', 1, now + 3 * day); put('m', 'm-u5-08', 'saw', 1, now + 5 * day);
    g.setName('');
  });
  await p.reload(); await p.waitForTimeout(3500); await shot('home');
  await p.click('#reviewBtn'); await p.waitForTimeout(2600); await shot('room');
  await p.locator('.rv-card .rv-go').first().click(); await p.waitForSelector('#reviewBar'); await p.waitForTimeout(2500); await shot('work');
  await p.evaluate(() => localStorage.setItem('coding-lab-3d', 'off')); await p.reload(); await p.waitForTimeout(800);
  await p.click('#reviewBtn'); await p.waitForTimeout(400); await shot('flat');
} catch (e) { console.log('멈춤', e.message.slice(0, 600)); await shot('err'); }
await b.close(); s.close();
