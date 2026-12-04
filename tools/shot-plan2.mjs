// 계획서2 확인용 캡처. 사용: node tools/shot-plan2.mjs → tests/out/5-*.png, 6-*.png
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
import { fileURLToPath } from 'node:url';

const out = f => fileURLToPath(new URL('../tests/out/' + f, import.meta.url));
const server = await startServer(5196);
const browser = await chromium.launch({ executablePath: process.env.LOCALAPPDATA + '/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-win64/chrome-headless-shell.exe' });
const page = await (await browser.newContext({ viewport: { width: 1280, height: 1000 } })).newPage();
await page.goto('http://127.0.0.1:5196/');
await page.waitForFunction(() => document.getElementById('runBtn').dataset.ready === '1', null, { timeout: 90000 });
const sols = await page.evaluate(async () => Object.fromEntries((await import('./js/courses/py.js')).default.lessons.map(l => [l.id, [l.solution, l.cases[0].stdin.join('\n')]])));
async function solve(id) {
  await page.click('#mapBtn'); await page.click(`#unitMap [data-lesson="${id}"]`);
  await page.fill('#editor', sols[id][0]); await page.fill('#stdin', sols[id][1]);
  await page.click('#runBtn');
  await page.waitForFunction(() => document.getElementById('feedback').textContent.includes('완료'), null, { timeout: 30000 });
}
for (const id of ['py-u1-01', 'py-u1-02', 'py-u1-03', 'py-u1-04', 'py-u1-05', 'py-u1-06', 'py-u2-01', 'py-u2-02', 'py-u2-03', 'py-u2-04', 'py-u2-05', 'py-u2-06', 'py-u3-01', 'py-u3-02']) await solve(id);
await page.locator('#work').screenshot({ path: out('5-길지도와축하카드.png') });
await page.click('#mapBtn'); await page.click('#unitMap [data-lesson="py-u3-06"]');
await page.fill('#editor', 'weight = int(input())\nif weight <= 5:\n    print("택배비", 3000)\nelse:\n    print("택배비", 8000)');
await page.fill('#stdin', '7'); await page.click('#runBtn');
await page.waitForFunction(() => document.getElementById('diff').textContent.length > 0);
await page.locator('.bench').screenshot({ path: out('6-틀린줄비교.png') });
await browser.close(); server.close();
console.log('캡처 완료');
