// 자유 실습장 사진: 3D 실습 방, 지우기 확인, 3D를 끈 화면, 첫 화면 단추. 사용: node tools/shot-free.mjs <폴더> [가로x세로] [이름]
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const [,, out, size = '1366x768', tag = 'fr'] = process.argv, [width, height] = size.split('x').map(Number);
const s = await startServer(5193), b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] });
const c = await b.newContext({ viewport: { width, height } }), p = await c.newPage(); p.setDefaultTimeout(20000);
p.on('pageerror', e => console.log('ERR', e.stack)); p.on('console', m => { if (m.type() === 'error') console.log('CON', m.text()); });
const shot = (n, o) => p.screenshot({ path: `${out}/${tag}-${n}.png`, ...o }), url = 'http://127.0.0.1:5193/';
try {
  await p.goto(url);
  await p.evaluate(async () => {
    localStorage.setItem('coding-lab-tour', '1');
    const g = (await import('./js/progress.js')).createProgress(localStorage), h = 36e5, now = Date.now();
    g.freeNew('py', '성적표', 'scores = [90, 75, 88]\ntotal = 0\nfor s in scores:\n    total = total + s\nprint("평균:", total / len(scores))\n', { now: now - 30 * h });
    g.freeNew('py', '별찍기', 'n = int(input())\nfor i in range(n):\n    print("*" * (i + 1))\n', { now: now - 3 * h });
    g.freeNew('r', '키 분석', 'h <- c(152, 160, 148)\ncat("평균 키:", mean(h), "\\n")\n', { now: now - 50 * h });
  });
  await p.reload(); await p.waitForTimeout(3500); await shot('home');
  await p.click('#freeBtn'); await p.waitForSelector('#freePanel'); await p.waitForTimeout(2500);
  await p.click('.free-file:has-text("별찍기")'); await p.fill('#stdin', '4');
  await p.waitForFunction(() => document.getElementById('runBtn').dataset.ready === '1', null, { timeout: 90000 });
  await p.click('#runBtn'); await p.waitForFunction(() => document.getElementById('runState').textContent === '실행 완료'); await p.waitForTimeout(800); await shot('room');
  await p.click('.free-del'); await p.waitForTimeout(400); await shot('delete');
  await p.click('.free-ask.danger button:not(.free-del-yes)');
  await p.evaluate(() => localStorage.setItem('coding-lab-3d', 'off')); await p.reload(); await p.waitForSelector('#freePanel'); await p.waitForTimeout(800);
  await p.click('.free-new'); await p.waitForTimeout(300); await shot('flat', { fullPage: true });
} catch (e) { console.log('멈춤', e.message.slice(0, 600)); await shot('err'); }
await b.close(); s.close();
