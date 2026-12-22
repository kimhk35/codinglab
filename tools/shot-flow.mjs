// 순서도 사진: 3D 실습 방의 순서도 탭, 한 줄씩 보기와 함께, 3D를 끈 화면, 크게 보기, 저장한 PNG. 사용: node tools/shot-flow.mjs <폴더> [가로x세로]
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
import { copyFile } from 'node:fs/promises';
const [,, out, size = '1366x768'] = process.argv, [width, height] = size.split('x').map(Number);
const s = await startServer(5195), b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] });
const c = await b.newContext({ viewport: { width, height }, acceptDownloads: true }), p = await c.newPage(); p.setDefaultTimeout(20000);
p.on('pageerror', e => console.log('ERR', e.stack)); p.on('console', m => { if (m.type() === 'error') console.log('CON', m.text()); });
const shot = (n, o) => p.screenshot({ path: `${out}/fl-${n}.png`, ...o }), url = 'http://127.0.0.1:5195/';
const CODE = 'scores = [90, 75, 88]\ntotal = 0\nfor s in scores:\n    if s >= 80:\n        print(s, "합격")\n    else:\n        print(s, "다시")\n    total = total + s\nprint("평균:", total / len(scores))\n';
try {
  await p.goto(url); await p.evaluate(() => localStorage.setItem('coding-lab-tour', '1'));
  await p.goto(url + '#free'); await p.waitForSelector('#freePanel'); await p.waitForTimeout(2500);
  await p.click('.free-new'); await p.fill('#freeName', '성적표'); await p.click('.free-ask .go');
  await p.fill('#editor', CODE); await p.click('#flowTab'); await p.waitForTimeout(900); await shot('tab');
  await p.waitForFunction(() => document.getElementById('runBtn').dataset.ready === '1', null, { timeout: 90000 });
  await p.click('#stepBtn'); await p.waitForSelector('#stepFlow:not([hidden]) .flow-svg');
  for (let i = 0; i < 6; i++) await p.click('#stepNext');
  await p.waitForTimeout(700); await shot('step');
  await p.click('#stepExit');
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#flowPng')]); await copyFile(await dl.path(), `${out}/fl-saved.png`);
  await p.evaluate(() => localStorage.setItem('coding-lab-3d', 'off')); await p.reload(); await p.waitForSelector('#freePanel'); await p.waitForTimeout(800);
  await p.fill('#editor', 'def grade(x):\n    if x >= 80:\n        return "합격"\n    return "다시"\n\nn = int(input())\nwhile n > 0:\n    print(grade(n))\n    n = n - 30\n');
  await p.click('#flowTab'); await p.waitForTimeout(500); await shot('flat', { fullPage: true });
  await p.click('#flowBig'); await p.waitForTimeout(500); await shot('big');
} catch (e) { console.log('멈춤', e.message.slice(0, 600)); await shot('err'); }
await b.close(); s.close();
