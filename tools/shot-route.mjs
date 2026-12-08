// 길 지도·첫 화면 찍기(단원이 많을 때): node tools/shot-route.mjs [언어] [실습 id] [주소] → tests/out/route-*.png
import { chromium } from 'playwright-core';
const lang = process.argv[2] || 'py';
const id = process.argv[3] || 'py-u10-03';
const base = process.argv[4] || 'http://127.0.0.1:5173/';
const browser = await chromium.launch({ executablePath: process.env.LOCALAPPDATA + '/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-win64/chrome-headless-shell.exe' });
for (const [name, vp] of [['pc', { width: 1280, height: 900 }], ['tablet', { width: 820, height: 1100 }], ['phone', { width: 390, height: 844 }]]) {
  const ctx = await browser.newContext({ viewport: vp });
  await ctx.addInitScript(() => localStorage.setItem('coding-lab-tour', '1'));
  const page = await ctx.newPage();
  await page.goto(base + '#work', { waitUntil: 'load' });
  if (lang !== 'py') await page.selectOption('#langSel', lang);
  await page.click('#mapBtn');
  await page.click(`#unitMap [data-lesson="${id}"]`);
  await page.waitForTimeout(400);
  await page.screenshot({ path: `tests/out/route-${name}-work.png` });
  await page.goto(base, { waitUntil: 'load' });
  await page.waitForTimeout(400);
  await page.screenshot({ path: `tests/out/route-${name}-home.png` });
  await ctx.close();
}
await browser.close();
