// 확인용 화면 캡처. 사용: node tools/shots.mjs → tests/out/*.png
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
import { fileURLToPath } from 'node:url';

const out = f => fileURLToPath(new URL('../tests/out/' + f, import.meta.url));
const server = await startServer(5198);
const browser = await chromium.launch({ executablePath: process.env.LOCALAPPDATA + '/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-win64/chrome-headless-shell.exe' });
const base = 'http://127.0.0.1:5198/';
const ready = p => p.waitForFunction(() => document.getElementById('runBtn').dataset.ready === '1', null, { timeout: 90000 });
async function go(page, id) { await page.click('#mapBtn'); await page.click(`#unitMap [data-lesson="${id}"]`); }

// 1) PC: 처음부터 짜기 실습에서 틀린 답 → 비교 표, 힌트 2개 열림
const pc = await (await browser.newContext({ viewport: { width: 1280, height: 860 }, deviceScaleFactor: 1 })).newPage();
await pc.goto(base); await ready(pc); await go(pc, 'py-u1-06');
await pc.fill('#editor', 'print("김밥", 3000)\nprint("라면", 4000)\nprint("합계", 7000 + 0)\nprint("감사합니다")');
await pc.click('#runBtn'); await pc.waitForFunction(() => document.getElementById('diff').textContent.length > 0);
await pc.click('#hintNext'); await pc.click('#hintNext');
await pc.locator('#work').screenshot({ path: out('1-PC-처음부터짜기.png') });

// 2) 태블릿 768: 빈칸 실습, 오류 풀이
const tab = await (await browser.newContext({ viewport: { width: 768, height: 1024 }, deviceScaleFactor: 1 })).newPage();
await tab.goto(base); await ready(tab); await go(tab, 'py-u1-04');
await tab.fill('#editor', 'print("사과 값:", 1200 * 3'); await tab.click('#runBtn');
await tab.waitForFunction(() => document.getElementById('runState').textContent === '실행 오류');
await tab.locator('#work').screenshot({ path: out('2-태블릿-빈칸과오류.png') });

// 3) 확인 화면
await go(pc, 'py-u1-01'); await pc.click('#runBtn'); await pc.waitForFunction(() => document.getElementById('feedback').textContent.includes('완료'));
await pc.click('#checkBtn'); await pc.fill('#checkName', '김코딩');
await pc.locator('#checkScreen').screenshot({ path: out('3-확인화면.png') });

await browser.close(); server.close();
console.log('캡처 완료');
