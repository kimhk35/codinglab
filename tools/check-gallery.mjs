// 예제 갤러리(C-6) 확인: 모든 작품을 진짜 실행기로 돌려 본다.
// 사용: node tools/check-gallery.mjs <언어 py·r·c·m> [--port 5186]
// 검사 규칙은 site/js/gallery-check.js 한 곳에 있다(연기 시험도 같은 규칙을 쓴다).
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';

const args = process.argv.slice(2), lang = args[0] || 'py';
const port = Number(args[args.indexOf('--port') + 1]) || 5186;
const exe = process.env.LOCALAPPDATA + '/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-win64/chrome-headless-shell.exe';
const server = await startServer(port), base = `http://127.0.0.1:${port}/`;
const browser = await chromium.launch({ executablePath: exe });
try {
  const page = await browser.newPage();
  await page.goto(base + 'index.html?notour', { waitUntil: 'load' });
  const res = await page.evaluate(async lang => {
    const { checkGallery } = await import('./js/gallery-check.js');
    return checkGallery(lang);
  }, lang);
  console.log(`갤러리 ${res.total}개 · 실행 확인 ${res.ran ? '함' : '안 함(형식만)'}`);
  if (res.bad.length) { console.log(`✘ 고칠 곳 ${res.bad.length}개`); for (const b of res.bad) console.log('  - ' + b); process.exitCode = 1; }
  else console.log('✔ 모두 맞음');
} finally { await browser.close(); server.close(); }
