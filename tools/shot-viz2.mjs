// 시각화 2차 캡처. 사용: node tools/shot-viz2.mjs → tests/out/8-*.png
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
import { fileURLToPath } from 'node:url';

const out = f => fileURLToPath(new URL('../tests/out/' + f, import.meta.url));
const server = await startServer(5193);
const browser = await chromium.launch({ executablePath: process.env.LOCALAPPDATA + '/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-win64/chrome-headless-shell.exe' });
const page = await (await browser.newContext({ viewport: { width: 1280, height: 1100 }, reducedMotion: 'reduce' })).newPage();
await page.goto('http://127.0.0.1:5193/');
await page.waitForFunction(() => document.getElementById('runBtn').dataset.ready === '1', null, { timeout: 90000 });
async function shot(name, code, stdin, at) {
  if (!(await page.isHidden('#stepPanel'))) await page.click('#stepExit');
  await page.fill('#editor', code); await page.fill('#stdin', stdin);
  await page.click('#stepBtn');
  await page.waitForFunction(() => !document.getElementById('stepPanel').hidden && document.getElementById('stepCount').textContent.includes('/'));
  const total = Number((await page.textContent('#stepCount')).split('/')[1]);
  const n = at < 0 ? total + at + 1 : at;
  await page.evaluate(n => { const s = document.getElementById('stepSlider'); s.value = String(n); s.dispatchEvent(new Event('input')); }, n);
  await page.locator('.ide').screenshot({ path: out(name) });
}
await shot('8-조건.png', 'score = 45\nif score >= 60:\n    print("통과")\nelse:\n    print("재도전")', '', 2);
await shot('8-리스트.png', 'cart = ["우유", "달걀"]\ncart.append("사과")\nfor item in cart:\n    print(item)', '', 5);
await shot('8-함수.png', 'def area(w, h):\n    return w * h\n\nresult = area(4, 5)\nprint(result)', '', 2);
await shot('8-반복.png', 'total = 0\nfor i in range(1, 5):\n    total = total + i\nprint(total)', '', -1);
if (!(await page.isHidden('#stepPanel'))) await page.click('#stepExit');
await page.fill('#editor', 'score = 1\nif score >= 60\n    print(1)'); await page.click('#runBtn');
await page.waitForSelector('#errMark:not([hidden])');
await page.locator('.ide').screenshot({ path: out('8-오류.png') });
await browser.close(); server.close();
console.log('캡처 완료');
