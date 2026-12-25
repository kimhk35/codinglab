// 버그 잡기(R-2) 확인: 형식 + 버그 코드는 kind 대로, 고친 코드는 out(MATLAB 은 형식만).
// 사용: node tools/check-bug.mjs <언어 py·r·c·m> [--port 5197]
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';

const args = process.argv.slice(2), lang = args[0] || 'py';
const port = Number(args[args.indexOf('--port') + 1]) || 5196;
const exe = process.env.LOCALAPPDATA + '/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-win64/chrome-headless-shell.exe';
const server = await startServer(port), base = `http://127.0.0.1:${port}/`;
const browser = await chromium.launch({ executablePath: exe });
try {
  const page = await browser.newPage();
  await page.goto(base + 'index.html?notour', { waitUntil: 'load' });
  const res = await page.evaluate(async lang => (await import('./js/bug-check.js')).checkBugs(lang), lang);
  console.log(`버그 ${res.total}개 · 실행 확인 ${res.ran ? '함' : '안 함(형식만)'}`);
  if (res.bad.length) { console.log(`✘ 문제 ${res.bad.length}개`); for (const b of res.bad) console.log('  - ' + b); process.exitCode = 1; }
  else console.log('✔ 모두 맞음');
} finally { await browser.close(); server.close(); }
