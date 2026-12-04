// 연기 시험: 실제 브라우저로 주요 흐름을 확인한다.
// 사용: node tests/smoke.mjs [--url 주소] [--only 이름일부]
import { chromium } from 'playwright-core';
import { startServer } from '../tools/serve.mjs';
import { mkdirSync } from 'node:fs';

const args = process.argv.slice(2);
const opt = n => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
const only = opt('--only');
const exe = process.env.LOCALAPPDATA + '/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-win64/chrome-headless-shell.exe';
mkdirSync(new URL('./out/', import.meta.url), { recursive: true });

let base = opt('--url'), server = null;
if (!base) { server = await startServer(5199); base = 'http://127.0.0.1:5199/'; }
const browser = await chromium.launch({ executablePath: exe });

const checks = [];
const check = (name, fn) => checks.push({ name, fn });
const assert = (cond, msg) => { if (!cond) throw new Error(msg); };

async function open(opts = {}) {
  const ctx = await browser.newContext({ viewport: opts.viewport || { width: 1280, height: 900 }, acceptDownloads: true });
  const page = await ctx.newPage();
  page.errors = [];
  page.on('pageerror', e => page.errors.push(String(e)));
  page.on('console', m => { if (m.type() === 'error') page.errors.push(m.text()); });
  await page.goto(base, { waitUntil: 'load' });
  return page;
}

// ---------- Task 1 ----------
check('첫 화면: 오류 없음·그림·언어 카드 4개·Python 활성', async () => {
  const page = await open();
  await page.waitForTimeout(300);
  const painted = await page.evaluate(() => {
    const c = document.getElementById('art'); const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
    let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) n++; return n;
  });
  assert(painted > 10000, '큐브 그림이 그려지지 않음: ' + painted);
  const cards = await page.$$eval('#trackList .track', els => els.map(e => ({ t: e.textContent, dis: e.disabled })));
  assert(cards.length === 4, '언어 카드 수: ' + cards.length);
  assert(cards[0].t.includes('Python') && !cards[0].dis, 'Python 카드가 활성이 아님');
  assert(cards.slice(1).every(c => c.t.includes('준비 중')), '나머지 카드에 준비 중 표시 없음');
  assert(page.errors.length === 0, '콘솔 오류: ' + page.errors.join(' | '));
  await page.context().close();
});

// ---------- 실행 ----------
let failed = 0;
for (const c of checks) {
  if (only && !c.name.includes(only)) continue;
  try { await c.fn(); console.log('✔', c.name); }
  catch (e) { failed++; console.log('✘', c.name, '\n   ', e.message.split('\n')[0]); }
}
await browser.close();
server?.close();
console.log(failed ? `실패 ${failed}개` : '모두 통과');
process.exit(failed ? 1 : 0);
