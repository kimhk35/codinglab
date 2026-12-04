// 한 줄씩 보기 화면 캡처. 사용: node tools/shot-step.mjs → tests/out/4-한줄씩보기.png
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
import { fileURLToPath } from 'node:url';

const server = await startServer(5197);
const browser = await chromium.launch({ executablePath: process.env.LOCALAPPDATA + '/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-win64/chrome-headless-shell.exe' });
const page = await (await browser.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
await page.goto('http://127.0.0.1:5197/');
await page.fill('#editor', 'total = 0\nfor i in range(1, 5):\n    total = total + i\nprint(total)');
await page.click('#stepBtn');
await page.waitForFunction(() => !document.getElementById('stepPanel').hidden, null, { timeout: 90000 });
for (let i = 0; i < 5; i++) await page.click('#stepNext');
await page.waitForTimeout(600);
await page.locator('.bench').screenshot({ path: fileURLToPath(new URL('../tests/out/4-한줄씩보기.png', import.meta.url)) });
await browser.close(); server.close();
console.log('캡처 완료');
