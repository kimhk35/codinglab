// 오프라인 표시·받아 두기 칸 화면 찍기: node tools/shot-offline.mjs [주소] → tests/out/offline-*.png
import { chromium } from 'playwright-core';
const base = process.argv[2] || 'http://127.0.0.1:5173/';
const browser = await chromium.launch({ executablePath: process.env.LOCALAPPDATA + '/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-win64/chrome-headless-shell.exe' });
for (const [name, vp] of [['pc', { width: 1280, height: 860 }], ['laptop', { width: 1024, height: 760 }], ['phone', { width: 390, height: 800 }]]) {
  const ctx = await browser.newContext({ viewport: vp });
  await ctx.addInitScript(() => localStorage.setItem('coding-lab-tour', '1'));
  const page = await ctx.newPage();
  await page.goto(base, { waitUntil: 'load' });
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller), null, { timeout: 15000 }).catch(() => page.reload());
  await page.waitForTimeout(500);
  await page.screenshot({ path: `tests/out/offline-${name}-home.png` });
  await page.click('#checkBtn'); await page.waitForTimeout(800);
  if (await page.isEnabled('#dlAll')) { await page.click('#dlAll'); await page.waitForTimeout(150); }
  await page.screenshot({ path: `tests/out/offline-${name}-check.png` });
  await ctx.setOffline(true); await page.keyboard.press('Escape'); await page.waitForTimeout(300);
  await page.screenshot({ path: `tests/out/offline-${name}-off.png` });
  await ctx.close();
}
await browser.close();
