// 화면 밝기 사진: 3D 끈 평면 화면을 밝게/어둡게 찍는다. 사용: node tools/shot-theme.mjs <폴더> [light|dark] [3d]
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const [,, out, theme = 'dark', three] = process.argv;
const s = await startServer(5199), b = await chromium.launch({ channel: 'msedge', args: three ? ['--use-angle=d3d11', '--ignore-gpu-blocklist'] : [] });
const c = await b.newContext({ viewport: { width: 1366, height: 820 } });
await c.addInitScript(([t, m]) => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-3d', m); localStorage.setItem('coding-lab-theme', t); }, [theme, three ? 'full' : 'off']);
const p = await c.newPage(); p.setDefaultTimeout(20000);
p.on('pageerror', e => console.log('ERR', e.message));
const url = 'http://127.0.0.1:5199/', shot = n => p.screenshot({ path: `${out}/${theme}-${n}.png` });
const ready = () => p.waitForFunction(() => document.getElementById('runBtn').dataset.ready === '1', null, { timeout: 90000 });
try {
  await p.goto(url); await p.waitForTimeout(three ? 5000 : 800); await shot('home');
  await p.goto(url + '#work'); await ready();
  await p.fill('#editor', 'total = 0\nfor i in range(1, 4):\n    total = total + i\nprint("합계:", total)\nprint(undefined_name)\n');
  await p.click('#runBtn'); await p.waitForFunction(() => /완료|오류/.test(document.getElementById('runState').textContent)); await p.waitForTimeout(400);
  await shot('work-error');
  await p.click('.hint-next').catch(() => {}); await p.click('.hint-next').catch(() => {});
  await p.evaluate(() => document.querySelector('.guide')?.scrollTo(0, 9999)); await shot('work-hint');
  await p.fill('#editor', 'total = 0\nfor i in range(1, 4):\n    total = total + i\nprint("합계:", total)\n');
  await p.click('#stepBtn'); await p.waitForSelector('.step-ctrl:not([hidden]) #stepNext, #stepNext'); for (let i = 0; i < 4; i++) await p.click('#stepNext');
  await p.waitForTimeout(400); await shot('step');
  await p.click('#stepExit'); await p.click('#flowTab'); await p.waitForTimeout(500); await shot('flow');
  await p.click('#mapBtn'); await p.waitForTimeout(500); await shot('map'); await p.keyboard.press('Escape');
  await p.click('#checkBtn'); await p.waitForTimeout(500); await shot('check'); await p.keyboard.press('Escape');
  await p.click('#reviewBtn'); await p.waitForTimeout(500); await shot('review'); await p.keyboard.press('Escape');
  await p.click('#freeBtn'); await p.waitForSelector('#freePanel'); await p.click('#designTab'); await p.waitForTimeout(400); await shot('free');
} catch (e) { console.log('멈춤', e.message.split('\n')[0]); await shot('err'); }
await b.close(); s.close();
