// MATLAB 실습 화면 찍기: node tools/shot-matlab.mjs [주소] → tests/out/matlab-*.png
import { chromium } from 'playwright-core';
const base = process.argv[2] || 'http://127.0.0.1:5173/';
const browser = await chromium.launch({ executablePath: process.env.LOCALAPPDATA + '/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-win64/chrome-headless-shell.exe' });
for (const [name, vp] of [['pc', { width: 1280, height: 900 }], ['phone', { width: 390, height: 844 }]]) {
  const ctx = await browser.newContext({ viewport: vp });
  await ctx.addInitScript(() => localStorage.setItem('coding-lab-tour', '1'));
  const page = await ctx.newPage();
  await page.goto(base + '#work', { waitUntil: 'load' });
  await page.selectOption('#langSel', 'm');
  await page.waitForFunction(() => document.getElementById('guide').dataset.lesson?.startsWith('m-'));
  await page.screenshot({ path: `tests/out/matlab-${name}-read.png`, fullPage: name === 'phone' });
  await page.click('#mapBtn');
  await page.click('#unitMap [data-lesson="m-u4-03"]');
  await page.click('#cmpBtn');
  await page.screenshot({ path: `tests/out/matlab-${name}-compare.png`, fullPage: name === 'phone' });
  await page.click('#selfDone');
  await page.screenshot({ path: `tests/out/matlab-${name}-done.png`, fullPage: name === 'phone' });
  await ctx.close();
}
await browser.close();
