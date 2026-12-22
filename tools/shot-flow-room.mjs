// 3D 순서도 길 사진. 사용: node tools/shot-flow-room.mjs <폴더> [가로x세로]
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const [,, out, size = '1366x768'] = process.argv, [width, height] = size.split('x').map(Number);
const s = await startServer(5197), b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] });
const c = await b.newContext({ viewport: { width, height } }), p = await c.newPage(); p.setDefaultTimeout(20000);
p.on('pageerror', e => console.log('ERR', e.stack)); p.on('console', m => { if (m.type() === 'error') console.log('CON', m.text()); });
const shot = n => p.screenshot({ path: `${out}/fr-${n}.png` }), url = 'http://127.0.0.1:5197/';
const CODE = 'scores = [90, 75, 88]\ntotal = 0\nfor s in scores:\n    if s >= 80:\n        print(s, "합격")\n    else:\n        print(s, "다시")\n    total = total + s\nprint("평균:", total / len(scores))\n';
try {
  await p.goto(url); await p.evaluate(() => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-3d', 'full'); });
  await p.goto(url + '#free'); await p.waitForSelector('#freePanel'); await p.waitForTimeout(2500);
  await p.fill('#editor', CODE); await p.click('#flowTab');
  await p.waitForFunction(() => document.getElementById('runBtn').dataset.ready === '1', null, { timeout: 90000 });
  await p.click('#flowRoom'); await p.waitForFunction(() => document.body.classList.contains('room-flow')); await p.waitForTimeout(1600);
  await shot('start');
  for (let i = 0; i < 5; i++) { await p.click('#frNext'); await p.waitForTimeout(500); }
  await p.waitForTimeout(500); await shot('mid');
  for (let i = 0; i < 6; i++) { await p.click('#frNext'); await p.waitForTimeout(480); }
  await p.waitForTimeout(600); await shot('loop');
  console.log('say', await p.textContent('#frSay'), '| vars', await p.textContent('#frVars'), '| out', JSON.stringify(await p.textContent('#frOut')));
  await p.click('.sheet3d [data-close]'); await p.waitForTimeout(1000);
  console.log('closed', await p.evaluate(() => document.body.classList.contains('room-flow')), await p.isVisible('#flowView .flow-svg'));
} catch (e) { console.log('멈춤', e.message.slice(0, 600)); await shot('err'); }
await b.close(); s.close();
