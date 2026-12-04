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

// ---------- Task 3: Python 실행기 ----------
const DONE_STATES = ['실행 완료', '실행 오류', '멈춤'];
async function runCode(page, code, stdin = '') {
  await page.fill('#editor', code);
  await page.fill('#stdin', stdin);
  await page.click('#runBtn');
  await page.waitForFunction(s => s.includes(document.getElementById('runState').textContent), DONE_STATES, { timeout: 90000 });
  return { out: await page.textContent('#out'), state: await page.textContent('#runState'), fb: (await page.textContent('#feedback')) + (await page.textContent('#errBox')) };
}
async function ready(page) {
  await page.waitForFunction(() => document.getElementById('runBtn').dataset.ready === '1', null, { timeout: 90000 });
}

check('실행기: print 두 줄', async () => {
  const page = await open(); await ready(page);
  const r = await runCode(page, 'print("안녕")\nprint(1+2)');
  assert(r.out.trim() === '안녕\n3', '출력: ' + JSON.stringify(r.out));
  assert(r.state === '실행 완료', '상태: ' + r.state);
  await page.context().close();
});
check('실행기: 입력칸 값으로 input()', async () => {
  const page = await open(); await ready(page);
  const r = await runCode(page, 'n=int(input())\nprint(n*2)', '7');
  assert(r.out.trim() === '14', '출력: ' + JSON.stringify(r.out));
  await page.context().close();
});
check('실행기: 입력칸이 비면 한국어 입력 안내', async () => {
  const page = await open(); await ready(page);
  const r = await runCode(page, 'n=int(input())\nprint(n*2)', '');
  assert(r.state === '실행 오류', '상태: ' + r.state);
  assert((r.out + r.fb).includes('입력칸'), '안내 없음: ' + r.out + r.fb);
  await page.context().close();
});
check('실행기: 실제 오류에서 줄 번호와 한국어 풀이', async () => {
  const page = await open(); await ready(page);
  const r = await runCode(page, 'x = 1\nprint(x / 0)');
  assert(r.fb.includes('2번째 줄 · 0으로 나눌 수 없어요'), '안내: ' + r.fb);
  assert(!r.fb.includes('_pyodide'), '내부 줄이 남음: ' + r.fb);
  const s = await runCode(page, 'print("안녕)');
  assert(s.fb.includes('따옴표'), '문법 오류 안내: ' + s.fb);
  await page.context().close();
});
check('실행기: 무한 반복을 중지하고 다시 실행', async () => {
  const page = await open(); await ready(page);
  await page.fill('#editor', 'while True:\n    pass'); await page.fill('#stdin', '');
  await page.click('#runBtn');
  await page.waitForTimeout(800);
  const t0 = Date.now();
  await page.click('#stopBtn');
  await page.waitForFunction(() => document.getElementById('runState').textContent === '멈춤', null, { timeout: 1000 });
  assert(Date.now() - t0 <= 1200, '멈추는 데 너무 오래 걸림');
  const r = await runCode(page, 'print(5)');
  assert(r.out.trim() === '5', '중지 뒤 출력: ' + JSON.stringify(r.out));
  await page.context().close();
});
check('실행기: 준비 중에 실행을 눌러도 결과가 나옴', async () => {
  const page = await open();
  const r = await runCode(page, 'print(42)');
  assert(r.out.trim() === '42', '출력: ' + JSON.stringify(r.out));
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
