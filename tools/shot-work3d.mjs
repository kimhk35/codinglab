// 실습 화면 3D 사진(처음·맞힘·한 줄씩·리스트와 함수·돌려 보기). 사용: node tools/shot-work3d.mjs <폴더> [가로x세로] [이름]
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const [,, out, size = '1366x768', tag = 'k'] = process.argv, [width, height] = size.split('x').map(Number);
const s = await startServer(5197), b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] });
const c = await b.newContext({ viewport: { width, height } }); await c.addInitScript(() => localStorage.setItem('coding-lab-tour', '1'));
const p = await c.newPage(); p.setDefaultTimeout(12000);
p.on('pageerror', e => console.log('ERR', e.stack)); p.on('console', m => { if (m.type() === 'error') console.log('CON', m.text()); });
const shot = n => p.screenshot({ path: `${out}/${tag}-${n}.png` });
try {
  await p.goto('http://127.0.0.1:5197/#work'); await p.waitForTimeout(4000); await shot('1');
  console.log(await p.evaluate(() => [document.body.className, document.body.dataset.mode3d, document.body.dataset.fps]));
  await p.click('#runBtn'); await p.waitForSelector('#passNext'); await p.waitForTimeout(650); await shot('2');
  const step = async (code, n, name) => {
    if (await p.isVisible('#stepExit')) await p.click('#stepExit');
    await p.fill('#editor', code); await p.click('#stepBtn'); await p.waitForSelector('#stepPanel:not([hidden])');
    for (let i = 0; i < n; i++) await p.click('#stepNext');
    await p.waitForTimeout(1200); await shot(name);
  };
  await step('total = 0\nfor i in range(1, 5):\n    total = total + i\nprint(total)', 5, '3');
  await step('def double(x):\n    y = x * 2\n    return y\nname = "홍길동"\nscores = [80, 95, 70]\nscores.append(100)\nfor s in scores:\n    r = double(s)\nprint(r)', 11, '4');
  if (width >= 960) { await p.mouse.move(width - 12, height * .6); await p.mouse.down(); await p.mouse.move(width - 330, height * .68, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(700); await shot('5'); }
} catch (e) { console.log('멈춤', e.message.slice(0, 600)); await shot('err'); }
await b.close(); s.close();
