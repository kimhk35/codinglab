// 대문 캡처. 사용: node tools/shot-hero.mjs → tests/out/7-대문.png, 7-대문-휴대폰.png
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
import { fileURLToPath } from 'node:url';

const out = f => fileURLToPath(new URL('../tests/out/' + f, import.meta.url));
const server = await startServer(5195);
const browser = await chromium.launch({ executablePath: process.env.LOCALAPPDATA + '/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-win64/chrome-headless-shell.exe' });
for (const [name, vp] of [['7-대문.png', { width: 1280, height: 900 }], ['7-대문-휴대폰.png', { width: 390, height: 844 }]]) {
  const ctx = await browser.newContext({ viewport: vp, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('http://127.0.0.1:5195/');
  await page.evaluate(() => localStorage.setItem('coding-lab-v2', JSON.stringify({ app: 'coding-lab', v: 2, name: '', done: { py: Object.fromEntries(['py-u1-01', 'py-u1-02', 'py-u1-03', 'py-u1-04', 'py-u1-05', 'py-u1-06', 'py-u2-01', 'py-u2-02', 'py-u2-03', 'py-u2-04', 'py-u2-05', 'py-u2-06', 'py-u3-01', 'py-u3-02'].map(i => [i, 1])) }, drafts: {}, last: { py: 'py-u3-03' } })));
  await page.reload();
  for (let i = 0; i < 4; i++) await page.click('#demoNext');
  await page.evaluate(() => scrollTo(0, 0));
  await page.screenshot({ path: out(name), fullPage: false, clip: { x: 0, y: 0, width: vp.width, height: Math.min(1700, await page.evaluate(() => document.getElementById('work').offsetTop)) } });
  await ctx.close();
}
await browser.close(); server.close();
console.log('캡처 완료');
