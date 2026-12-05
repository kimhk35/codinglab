// 첫 화면·사용법 연습 화면 찍기: node tools/shot-tour.mjs [주소]  → tests/out/tour-*.png
import { chromium } from 'playwright-core';
const base = process.argv[2] || 'http://127.0.0.1:5173/';
const browser = await chromium.launch({ executablePath: process.env.LOCALAPPDATA + '/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-win64/chrome-headless-shell.exe' });
for (const [name, vp] of [['pc', { width: 1280, height: 860 }], ['phone', { width: 390, height: 800 }]]) {
  const page = await (await browser.newContext({ viewport: vp })).newPage();
  await page.goto(base, { waitUntil: 'load' }); await page.waitForTimeout(600);
  await page.screenshot({ path: `tests/out/tour-${name}-home.png` });
  await page.click('#startBtn'); await page.waitForTimeout(400);
  await page.screenshot({ path: `tests/out/tour-${name}-welcome.png` });
  await page.click('#tourYes'); await page.click('#coachNext'); await page.waitForTimeout(700);
  await page.screenshot({ path: `tests/out/tour-${name}-step2.png` });
  await page.fill('#editor', 'a = 20\nb = 10\nprint(a + b)'); await page.click('#coachNext');
  await page.waitForFunction(() => document.getElementById('runBtn').dataset.ready === '1', null, { timeout: 90000 });
  await page.click('#runBtn'); await page.waitForTimeout(1200); await page.click('#coachNext'); await page.waitForTimeout(700);
  await page.screenshot({ path: `tests/out/tour-${name}-step4.png` });
  await page.context().close();
}
await browser.close();
