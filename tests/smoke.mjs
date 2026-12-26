// 연기 시험: 실제 브라우저로 주요 흐름을 확인한다.
// 사용: node tests/smoke.mjs [--url 주소] [--only 이름일부]
import { chromium } from 'playwright-core';
import { startServer } from '../tools/serve.mjs';
import { mkdirSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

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
assert.equal = (a, b, msg) => { if (a !== b) throw new Error((msg ? msg + " — " : "") + JSON.stringify(a) + " ≠ " + JSON.stringify(b)); };

// 사용법 연습을 이미 본 사람으로 만든다(시험마다 연습 안내가 가리지 않게)
// 개념 카드가 저절로 뜨면 다른 시험을 가리므로 끈다(카드 시험은 opts.cards 로 켬)
const seenTour = (ctx, cards = false) => ctx.addInitScript(c => { try { localStorage.setItem('coding-lab-tour', '1'); if (!c) localStorage.setItem('coding-lab-cards-auto', '0'); } catch { /* 무시 */ } }, cards);
const WORK = () => base.replace(/#.*$/, '') + '#work';
// opts.home: 첫 화면으로 연다(기본은 실습 화면) · opts.tour: 연습 안내를 아직 안 본 사람
async function open(opts = {}) {
  const ctx = await browser.newContext({ viewport: opts.viewport || { width: 1280, height: 900 }, acceptDownloads: true });
  if (!opts.tour) await seenTour(ctx, opts.cards);
  // 3D는 open3d 시험에서 따로 본다. 여기서는 3D를 끈 화면(느린 기기가 보는 화면)
  await ctx.addInitScript(() => { try { localStorage.setItem('coding-lab-3d', 'off'); } catch { /* 무시 */ } });
  const page = await ctx.newPage();
  page.errors = [];
  page.on('pageerror', e => page.errors.push(String(e)));
  page.on('console', m => { if (m.type() === 'error') page.errors.push(m.text()); });
  await page.goto(opts.home ? base : WORK(), { waitUntil: 'load' });
  return page;
}

// 책 QR(B-5): #go=언어-단원 으로 열면 그 언어·그 단원의 안 푼 첫 실습
check('책 QR: #go=r-u3 이 R 3단원 첫 실습을 연다', async () => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await seenTour(ctx); await ctx.addInitScript(() => { try { localStorage.setItem('coding-lab-3d', 'off'); } catch { /* 무시 */ } });
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.goto(base.replace(/#.*$/, '') + '#go=r-u3', { waitUntil: 'load' });
  await page.waitForFunction(() => location.hash === '#work' && document.querySelector('#guide')?.textContent.includes('비 오면 우산 챙기기'), null, { timeout: 15000 });
  assert(await page.$eval('#langSel', e => e.value) === 'r', '언어가 R 이 아님');
  assert(await page.isVisible('#editor'), '실습 화면이 아님');
  assert(errs.length === 0, errs.join(' | ')); await ctx.close();
});

// ---------- Task 1 ----------
check('책: 첫 화면과 메뉴에서 열리고, 세 파일을 받고, 오프라인 첫 화면을 바꾸지 않음', async () => {
  const page = await open({ home: true });
  assert(await page.isVisible('#bookLink') && await page.isVisible('#bookHome'), '책 단추 없음');
  await page.evaluate(() => navigator.serviceWorker?.ready); await page.waitForTimeout(800);
  await page.click('#bookHome'); await page.waitForSelector('main .bk');
  // 서가 = 네 권, 권마다 NEW·웹·PDF 링크
  assert(await page.locator('main .bk').count() === 4 && await page.locator('main .bk .nw').count() === 4, '서가 네 권·NEW');
  for (const f of ['first-python', 'first-r', 'first-c', 'first-matlab']) assert(await page.locator(`main a[href="${f}.html"]`).count() > 0 && await page.locator(`main a[href="${f}.pdf"]`).count() > 0, f + ' 링크');
  await page.click('main .bk .info h2 a[href="first-python.html"]'); await page.waitForSelector('.cover h1'); await page.waitForLoadState('load');
  { const nch = await page.locator('section.ch').count(), nq = await page.locator('.q').count(); assert(nch === 18 && nq === 120, `장·문제 수 ${nch}·${nq} ${page.url()}`); }
  for (const [f, head] of [['first-python.pdf', '%PDF'], ['first-python.docx', 'PK']]) { const r = await page.request.get(new URL('/book/' + f, base).href); assert(r.ok() && (await r.body()).toString('latin1').startsWith(head), f); }
  await page.waitForTimeout(500);
  const t = await page.evaluate(async () => { const r = await caches.match(new URL('/', location).href); return r ? r.text() : ''; });
  assert(!t || t.includes('id="startBtn"'), '첫 화면 저장본이 책으로 바뀜');
  await page.click('.bar a'); await page.waitForSelector('#editor', { state: 'visible' });
  assert(page.errors.length === 0, page.errors.join(' | ')); await page.context().close();
});
check('첫 화면: 오류 없음·움직이는 미리보기·언어 메뉴 4개 모두 활성', async () => {
  const page = await open({ home: true });
  await page.waitForTimeout(300);
  const c1 = await page.textContent('#demoCount');
  await page.waitForTimeout(1700);
  const c2 = await page.textContent('#demoCount');
  assert(c1 !== c2 && /\d+ \/ \d+/.test(c2), '대문 미리보기가 움직이지 않음: ' + c1 + ' / ' + c2);
  const cards = await page.$$eval('#langSel option', els => els.map(e => ({ t: e.textContent, dis: e.disabled })));
  assert(cards.length === 4, '언어 수: ' + cards.length);
  assert(cards[0].t.includes('Python') && !cards[0].dis, 'Python 이 활성이 아님');
  assert(cards[1].t === 'R' && !cards[1].dis, 'R 이 활성이 아님');
  assert(cards[2].t === 'C' && !cards[2].dis, 'C 가 활성이 아님');
  assert(cards[3].t === 'MATLAB' && !cards[3].dis, 'MATLAB 이 활성이 아님');
  assert(page.errors.length === 0, '콘솔 오류: ' + page.errors.join(' | '));
  await page.context().close();
});

// ---------- 고도화 5 조각 1: 첫 화면 3D ----------
// 시험용 브라우저에는 그래픽 장치가 없으니 흉내로 그리게 하고, 사용자가 「선명하게」를 고른 상태로 연다
async function open3d(opts = {}) {
  const b = await chromium.launch({ executablePath: exe, args: opts.args || ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const ctx = await b.newContext({ viewport: opts.size || { width: 1000, height: 700 }, deviceScaleFactor: opts.scale || 1, reducedMotion: opts.calm ? 'reduce' : 'no-preference' });
  await seenTour(ctx);
  await ctx.addInitScript(p => { if (!localStorage.getItem('coding-lab-3d')) localStorage.setItem('coding-lab-3d', p); }, opts.mode || 'full');
  const page = await ctx.newPage(); page.errors = []; page.done = () => b.close();
  page.on('pageerror', e => page.errors.push(String(e)));
  await page.goto(base);
  return page;
}
const on3d = page => page.waitForFunction(() => document.body.classList.contains('has-3d') && document.querySelector('#stage3d canvas'), null, { timeout: 30000 });
check('3D: 미리보기가 모니터에 붙고, 자판을 누르면 다음 줄로, 끄면 원래 자리로', async () => {
  const page = await open3d({ calm: true }); await on3d(page);
  assert(await page.evaluate(() => Boolean(document.querySelector('#stage3d #demo') && document.querySelector('#stage3d #demoNext'))), '모니터에 붙지 않음');
  const n1 = await page.textContent('#demoCount'); await page.click('#demoNext', { timeout: 15000 });
  assert(n1 !== await page.textContent('#demoCount'), '자판을 눌러도 그대로');
  await page.selectOption('#mode3d', 'off');
  const back = await page.evaluate(() => ({ on: document.body.classList.contains('has-3d'), cv: document.querySelectorAll('#stage3d canvas').length, home: document.querySelector('#demo').parentNode.id, foot: Boolean(document.querySelector('#demo .demo-foot #demoNext')), st: document.querySelector('#demo').getAttribute('style') }));
  assert(!back.on && back.cv === 0 && back.home === 'home' && back.foot && !back.st, '원래대로 돌아오지 않음: ' + JSON.stringify(back));
  await page.reload(); await page.waitForTimeout(800);
  assert(!await page.evaluate(() => document.body.classList.contains('has-3d')), '끄기를 기억하지 않음');
  await page.selectOption('#mode3d', 'lite'); await on3d(page);
  assert(await page.evaluate(() => document.body.dataset.mode3d) === 'lite', '가볍게가 켜지지 않음');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.done();
});
check('3D: 시작을 누르면 모니터로 들어가 실습이 열리고, 돌아오면 다시 첫 화면', async () => {
  const page = await open3d({ mode: 'lite' }); await on3d(page);
  await page.click('#startBtn', { timeout: 15000 });
  await page.waitForFunction(() => document.body.classList.contains('view-work'), null, { timeout: 20000 });
  assert(page.url().endsWith('#work'), '주소: ' + page.url());
  await page.click('#homeLink');
  assert(await page.evaluate(() => document.documentElement.scrollHeight <= innerHeight + 1 && document.documentElement.scrollWidth <= innerWidth), '3D 첫 화면이 한 화면에 안 들어감');
  await page.waitForFunction(() => document.body.classList.contains('view-home'));
  assert(await page.isVisible('#stage3d canvas'), '돌아왔을 때 3D가 없음');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.done();
});
check('3D: 진도 기둥은 이름이 뜬 그 단원을 엶', async () => {
  const page = await open3d({ mode: 'lite', calm: true }); await on3d(page);
  const r = await page.evaluate(() => { const b = document.getElementById('stage3d').getBoundingClientRect(); return [b.left, b.top, b.width, b.height]; });
  const seen = new Set();
  for (let y = r[1] + r[3] * .6; y < r[1] + r[3] && seen.size < 12; y += 10) for (let x = r[0] + r[2] * .5; x < r[0] + r[2]; x += 14) {
    await page.evaluate(([x, y]) => document.querySelector('#stage3d .css3d').dispatchEvent(new PointerEvent('pointermove', { clientX: x, clientY: y, bubbles: true })), [x, y]);
    const t = await page.getAttribute('#stage3d', 'title'); if (!t || seen.has(t)) continue;
    seen.add(t);
    if (!/^(1|5|11)단원|^프로젝트/.test(t)) continue;
    await page.mouse.click(x, y); await page.waitForFunction(() => document.body.classList.contains('view-work'), null, { timeout: 15000 });
    const id = await page.getAttribute('#guide', 'data-lesson'); await page.click('#homeLink'); await page.waitForTimeout(300);
    const want = t.startsWith('프로젝트') ? 'py-p' : 'py-u' + parseInt(t) + '-';
    assert(id.startsWith(want), t + ' 을 눌렀는데 ' + id);
  }
  assert(seen.size === 12, '이름이 뜬 기둥 수: ' + seen.size);
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.done();
});
check('3D: 들어가는 도중에 3D가 꺼져도 실습이 열림', async () => {
  const page = await open3d({ mode: 'lite' }); await on3d(page);
  await page.evaluate(() => { document.getElementById('startBtn').click(); const s = document.getElementById('mode3d'); s.value = 'off'; s.dispatchEvent(new Event('change')); });
  await page.waitForFunction(() => document.body.classList.contains('view-work'), null, { timeout: 3000 });
  await page.done();
});
check('3D: 3D를 켤 수 없는 기기는 원래 첫 화면', async () => {
  const page = await open3d({ mode: 'auto', args: ['--disable-gpu', '--disable-software-rasterizer', '--disable-3d-apis'] }); await page.waitForTimeout(2500);
  assert(!await page.evaluate(() => document.body.classList.contains('has-3d') || document.querySelector('#stage3d canvas')), '3D가 켜짐');
  assert(await page.isVisible('#demo') && await page.isVisible('#demoBoxes'), '원래 미리보기가 안 보임');
  await page.done();
});
check('3D: 느린 기기는 자동으로 화질을 낮추거나 끔', async () => {
  const page = await open3d({ mode: 'auto', size: { width: 1920, height: 1080 }, scale: 1.75 });
  await page.waitForFunction(() => document.body.dataset.fps && document.body.dataset.mode3d !== 'full', null, { timeout: 25000 });
  await page.done();
});

// ---------- 고도화 5 조각 2: 실습 화면 3D ----------
const WIDE = { width: 1280, height: 760 };
async function openWork3d(opts = {}) {
  const page = await open3d({ mode: 'lite', calm: true, size: WIDE, ...opts }); await on3d(page);
  await page.goto(base.replace(/#.*$/, '') + '#work'); await page.waitForFunction(() => document.body.classList.contains('view-work'));
  await ready(page); return page;
}
// 문서 안 요소의 차례(3D를 껐을 때 원래대로 돌아왔는지 본다)
const order = page => page.evaluate(() => [...document.querySelectorAll('#home [id],#work [id],.ide > *,.run-row > *')].map(e => e.id || e.className).filter(x => !/^(stage3d|selfDone|passNext|nextBadge)$/.test(x)).join());
// 화면에 실제로 그려진 점의 색
async function pixel(page, x, y) {
  const b64 = (await page.screenshot()).toString('base64');
  return page.evaluate(async ([d, x, y]) => { const i = new Image(); i.src = 'data:image/png;base64,' + d; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.drawImage(i, 0, 0); return [...g.getImageData(x, y, 1, 1).data]; }, [b64, x, y]);
}
check('3D 실습: 실행해 맞히고, 한 줄씩 보고, 끄면 원래 차례 그대로', async () => {
  const page = await openWork3d();
  assert(await page.evaluate(() => document.body.classList.contains('work-3d')), '넓은 화면인데 3D 방이 아님');
  const r = await runCode(page, 'print("안녕하세요!")');
  assert(r.out.trim() === '안녕하세요!' && await page.isVisible('#passNext'), '실행 결과: ' + r.out);
  // 결과 칸에 스크롤이 생겨도 위쪽 표지판이 그려져 있어야 한다(2026-12-17 브라우저가 안 그리던 문제)
  await page.waitForTimeout(300);
  const n = await page.evaluate(() => { const b = document.querySelector('#route .current .node').getBoundingClientRect(); return [Math.round(b.left + 5), Math.round(b.top + 6)]; }), c = await pixel(page, ...n);
  assert(c[0] > 200 && c[2] < 150, '표지판의 지금 단원이 안 보임: ' + c);
  await page.fill('#editor', 'total = 0\nfor i in range(1, 5):\n    total = total + i\nprint(total)');
  await page.click('#stepBtn'); await page.waitForSelector('#stepPanel:not([hidden])');
  for (let i = 0; i < 5; i++) await page.click('#stepNext');
  assert((await page.textContent('#varBoxes .box[data-name=total] .val')) === '3', 'total 상자');
  assert(await page.isHidden('#stepBtn') && await page.isVisible('#stepExit') && await page.isHidden('#guide'), '조작대·판이 안 바뀜');
  await page.click('#stepExit'); await page.waitForSelector('#stepBtn', { timeout: 5000 }); assert(await page.isVisible('#guide'), '편집으로 안 돌아감');
  await page.evaluate(() => { const s = document.getElementById('mode3d'); s.value = 'off'; s.dispatchEvent(new Event('change')); });
  const flat = await order(page), st = await page.evaluate(() => ['guide', 'route', 'runBtn', 'stepNext'].map(i => document.getElementById(i).getAttribute('style')).join(''));
  await page.reload(); await ready(page);
  assert(flat === await order(page), '3D를 끈 뒤 차례가 다름: ' + flat + ' ≠ ' + await order(page));
  assert(!st, '남은 스타일: ' + st);
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.done();
});
check('3D 실습: 세로가 짧은 노트북에서도 맞힌 뒤 다음 실습 단추가 바로 보임', async () => {
  const page = await openWork3d({ size: { width: 1366, height: 640 } });
  await page.click('#runBtn'); await page.waitForSelector('#passNext', { timeout: 60000 }); await page.waitForTimeout(600);
  const hit = await page.evaluate(() => { const r = document.getElementById('passNext').getBoundingClientRect(); return document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.id; });
  assert(hit === 'passNext', '단추 자리에 있는 것: ' + hit);
  await page.done();
});
check('3D 실습: 돌려 본 뒤 코드를 쓰면 정면, 글자는 원래 크기', async () => {
  const page = await openWork3d();
  const size = () => page.evaluate(() => { const e = document.getElementById('editor'), r = e.getBoundingClientRect(); return [r.width / e.offsetWidth, r.height / e.offsetHeight]; });
  const near = a => a.every(v => Math.abs(v - 1) < .002);
  assert(near(await size()), '정면 글자 크기: ' + await size());
  await page.mouse.move(1272, 500); await page.mouse.down(); await page.mouse.move(1000, 560, { steps: 5 }); await page.mouse.up(); await page.waitForTimeout(500);
  assert(!near(await size()) && await page.isVisible('#frontBtn'), '돌아가지 않음: ' + await size());
  await page.evaluate(() => document.getElementById('editor').focus()); await page.keyboard.type('#'); await page.waitForTimeout(500);
  assert(near(await size()) && await page.isHidden('#frontBtn'), '정면으로 안 돌아옴: ' + await size());
  await page.done();
});
check('3D 실습: 사용법 연습 6단계와 MATLAB 비교', async () => {
  const page = await openWork3d();
  await page.click('#helpBtn');
  const next = async () => { await page.waitForSelector('#coachNext:not([disabled])', { timeout: 60000 }); await page.click('#coachNext'); };
  await next(); await page.fill('#editor', 'a = 20\nb = 10\nprint(a + b)'); await next();
  await page.click('#runBtn'); await next(); await next(); await page.click('#stepBtn'); await next();
  await page.click('#stepExit'); await page.click('#hintNext'); await next();
  assert(await page.isHidden('#coach'), '연습이 안 끝남');
  await page.selectOption('#langSel', 'm');
  await page.waitForSelector('#cmpBtn', { timeout: 5000 }); assert(await page.isHidden('#runBtn'), '실행 자판이 남음');
  await page.click('#cmpBtn'); assert(await page.isVisible('#cmpVerdict'), '비교 결과 없음');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.done();
});
check('3D 실습: 좁은 화면은 편집기는 평면, 한 줄씩 볼 때만 값 상자가 3D', async () => {
  const page = await openWork3d({ size: { width: 700, height: 900 } });
  assert(!await page.evaluate(() => document.body.classList.contains('work-3d')) && await page.isHidden('#stage3d'), '좁은데 3D 방');
  await page.fill('#editor', 'a = 1\nb = [1, 2]\nprint(a)'); await page.click('#stepBtn'); await page.waitForSelector('#stepPanel:not([hidden])');
  await page.click('#stepNext'); await page.click('#stepNext');
  assert(await page.isVisible('#slot3d canvas'), '값 상자 3D 없음');
  await page.setViewportSize(WIDE); await page.waitForFunction(() => document.body.classList.contains('work-3d') && !document.querySelector('#slot3d canvas'), null, { timeout: 8000 });
  await page.waitForSelector('#stepNext', { timeout: 5000 });
  await page.click('#stepNext'); await page.setViewportSize({ width: 700, height: 900 }); await page.waitForSelector('#slot3d canvas', { timeout: 8000 });
  assert(await page.isVisible('#slot3d canvas') && await page.isVisible('#stepPanel .step-ctrl #stepPrev'), '다시 좁혔을 때 안 돌아옴');
  await page.click('#stepExit'); assert(await page.isHidden('#stage3d'), '끝내도 3D가 남음');
  await page.click('#homeLink'); assert(await page.isVisible('#stage3d canvas'), '첫 화면 3D 없음');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.done();
});

// ---------- 고도화 5 조각 3: 학습 지도·확인 화면 3D 방 ----------
const inView = (page, sel) => page.evaluate(q => [...document.querySelectorAll(q)].every(e => { const r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight; }), sel);
check('3D 방: 학습 지도 계단을 골라 실습을 열고, Esc로 닫으면 원래 화면', async () => {
  const page = await openWork3d();
  await page.click('#mapBtn'); await page.waitForTimeout(400);
  assert(await page.locator('.stair').count() === 12 && await inView(page, '.stair'), '계단 12개가 화면 안에 다 안 보임');
  await page.locator('.stair').nth(2).click(); await page.waitForTimeout(300);
  assert(await page.locator('.sheet3d section.unit:visible').count() === 1, '고른 단원만 보여야 함');
  await page.keyboard.press('Escape'); await page.waitForTimeout(300);
  assert(await page.locator('#mapPanel #unitMap').count() === 1 && await page.isVisible('#editor'), '닫은 뒤 내용이 창으로 안 돌아감');
  await page.click('#mapBtn'); await page.locator('.stair').nth(1).click(); await page.waitForTimeout(300);
  await page.locator('.sheet3d .map-row:visible').first().click(); await page.waitForTimeout(300);
  assert((await page.textContent('#filename')).startsWith('u2-01') && await page.isVisible('#editor'), '2단원 첫 실습이 안 열림: ' + await page.textContent('#filename'));
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | ')); await page.done();
});
check('3D 방: 확인 화면에서 이름을 쓰고, 좁히거나 3D를 끄면 창으로 이어짐', async () => {
  const page = await openWork3d();
  await page.click('#checkBtn'); await page.waitForTimeout(400);
  assert(await page.locator('.sheet3d #checkName').isVisible(), '확인 판 없음');
  await page.fill('#checkName', '홍길동'); await page.setViewportSize({ width: 700, height: 900 }); await page.waitForTimeout(500);
  assert(await page.evaluate(() => document.getElementById('checkScreen').open) && await page.inputValue('#checkName') === '홍길동', '창으로 안 이어짐');
  await page.locator('#checkScreen [data-close]').first().click(); await page.setViewportSize(WIDE); await page.waitForTimeout(500);
  await page.click('#mapBtn'); await page.waitForTimeout(300);
  await page.click('#checkBtn'); await page.waitForTimeout(300);
  assert(await page.locator('#mapPanel #unitMap').count() === 1 && await page.locator('.sheet3d #checkName').isVisible(), '방에서 방으로 못 감');
  await page.evaluate(() => { const s = document.getElementById('mode3d'); s.value = 'off'; s.dispatchEvent(new Event('change')); });
  assert(await page.evaluate(() => document.getElementById('checkScreen').open && !document.querySelector('.sheet3d') && !document.body.classList.contains('in-room')), '3D를 끈 뒤 창이 아님');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | ')); await page.done();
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

// ---------- 계획서2 Task 1: 실행 추적 ----------
async function traceIn(page, code, stdin = []) {
  return page.evaluate(async ([code, stdin]) => {
    window.__tr ??= (await import('./js/runtime/python.js')).createPythonRunner();
    const t0 = performance.now(); const r = await window.__tr.trace(code, stdin); r.ms = performance.now() - t0; return r;
  }, [code, stdin]);
}
check('추적: 합계 반복의 줄 순서와 최종 값', async () => {
  const page = await open();
  const r = await traceIn(page, 'total = 0\nfor i in range(1, 5):\n    total = total + i\nprint(total)');
  const lines = r.steps.map(s => s.line);
  assert(JSON.stringify(lines.slice(0, 11)) === JSON.stringify([1, 2, 3, 2, 3, 2, 3, 2, 3, 2, 4]), '줄 순서: ' + lines);
  const last = r.steps[r.steps.length - 1];
  assert(last.globals.total.v === '10' && last.out === '10\n', '마지막: ' + JSON.stringify(last));
  assert(r.ok && !r.truncated, '상태: ' + JSON.stringify([r.ok, r.truncated, r.error]));
  await page.context().close();
});
check('추적: 무한 반복은 1000단계에서 멈춤', async () => {
  const page = await open();
  await traceIn(page, 'print(0)');
  const r = await traceIn(page, 'while True:\n    pass');
  assert(r.truncated && r.steps.length === 1000, '단계: ' + r.steps.length + ' ' + r.truncated);
  assert(r.ms < 3000, '시간: ' + r.ms);
  await page.context().close();
});
check('추적: 함수 안 변수와 값 줄임·종류', async () => {
  const page = await open();
  const r = await traceIn(page, 'def add(a, b):\n    return a + b\nprint(add(2, 3))');
  const inF = r.steps.find(s => s.func === 'add');
  assert(inF && inF.locals.a.v === '2' && inF.locals.b.v === '3', '함수 단계: ' + JSON.stringify(inF));
  assert(r.steps.some(s => s.globals.add?.t === '함수'), '함수 상자 없음');
  const x = await traceIn(page, "x = 'a' * 100\ny = [1, 2]");
  const lx = x.steps[x.steps.length - 1];
  assert(lx.globals.x.v.length <= 40 && lx.globals.y.t === '리스트', '값: ' + JSON.stringify(lx.globals));
  await page.context().close();
});

// ---------- 계획서2 Task 2: 한 줄씩 보기 ----------
const SUM = 'total = 0\nfor i in range(1, 5):\n    total = total + i\nprint(total)';
async function startStep(page, code, stdin = '') {
  await page.fill('#editor', code); await page.fill('#stdin', stdin);
  await page.click('#stepBtn');
  await page.waitForFunction(() => !document.getElementById('stepPanel').hidden && document.getElementById('stepCount').textContent.includes('/'), null, { timeout: 90000 });
}
check('한 줄씩: 세 번 넘기면 3번째 줄과 total 상자 1', async () => {
  const page = await open();
  await startStep(page, SUM);
  for (let i = 0; i < 3; i++) await page.click('#stepNext');
  assert(await page.getAttribute('#lineMark', 'data-line') === '3', '지금 줄: ' + await page.getAttribute('#lineMark', 'data-line'));
  const box = await page.$('#varBoxes .box[data-name="total"].changed');
  assert(box, 'total 상자가 바뀜 표시 없음');
  assert((await box.$eval('.val', e => e.textContent)) === '1', 'total 값');
  assert((await box.$eval('.hist', e => e.textContent)).includes('0'), '지나온 값 0 없음');
  assert((await page.textContent('#stepSay')).includes('total'), '말풍선: ' + await page.textContent('#stepSay'));
  await page.$eval('#stepSlider', e => { e.value = e.max; e.dispatchEvent(new Event('input')); });
  assert((await page.textContent('#stepOut')).trim() === '10', '끝 출력: ' + await page.textContent('#stepOut'));
  await page.context().close();
});
check('한 줄씩: 보는 동안 편집 잠금, 돌아가기', async () => {
  const page = await open();
  await startStep(page, SUM);
  assert(await page.$eval('#editor', e => e.readOnly), '편집기가 잠기지 않음');
  await page.click('#stepExit');
  assert(!(await page.$eval('#editor', e => e.readOnly)), '편집기가 풀리지 않음');
  assert(await page.isVisible('#out') && !(await page.isVisible('#stepPanel')), '콘솔로 돌아오지 않음');
  await page.context().close();
});
check('한 줄씩: 입력이 모자라면 오류 풀이', async () => {
  const page = await open();
  await startStep(page, 'n = int(input())\nprint(n)', '');
  assert((await page.textContent('#errBox')).includes('입력값이 모자라요'), '오류 풀이 없음');
  await page.context().close();
});
check('한 줄씩: 함수 안 상자 묶음, 태블릿 폭에서 넘치지 않음', async () => {
  const page = await open({ viewport: { width: 768, height: 1024 } });
  await startStep(page, 'def add(a, b):\n    return a + b\nprint(add(2, 3))');
  let found = false;
  for (let i = 0; i < 6 && !found; i++) { await page.click('#stepNext'); found = (await page.textContent('#varBoxes')).includes('add 안의 상자'); }
  assert(found, '함수 상자 묶음 제목 없음');
  const over = await page.$eval('#stepPanel', e => e.scrollWidth - e.clientWidth);
  assert(over <= 1, '가로 넘침: ' + over);
  await page.context().close();
});

// ---------- 계획서2 Task 3: 길 모양 학습 지도 ----------
check('길 지도: 정류장 수·지금 여기·완료 칸·단원 열기', async () => {
  const page = await open(); await ready(page);
  const units = await page.evaluate(async () => (await import('./js/courses/py.js')).default.units.map(u => u.id));
  const stops = await page.$$eval('#route .stop:not(.part-stop)', els => els.map(e => e.dataset.unit));
  assert(JSON.stringify(stops) === JSON.stringify(units), '정류장: ' + stops);
  const here = await page.$$eval('#route .stop .here', els => els.map(e => e.closest('.stop').dataset.unit));
  assert(here.length === 1 && here[0] === 'u1', '지금 여기: ' + here);
  const before = await page.$$eval('#route .stop[data-unit="u1"] .dots .d', e => e.length);
  await openLesson(page, 'py-u1-01');
  await runCode(page, 'print("안녕하세요!")');
  const after = await page.$$eval('#route .stop[data-unit="u1"] .dots .d', e => e.length);
  assert(after === before + 1, `완료 칸 ${before} → ${after}`);
  const last = units[units.length - 1];
  await page.click(`#route .stop[data-unit="${last}"] .node`);
  await page.waitForFunction(() => document.getElementById('mapPanel').open);
  const inView = await page.$eval(`#unitMap section[data-unit="${last}"] h3`, el => { const r = el.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; });
  assert(inView, '누른 단원 제목이 화면 밖');
  await page.context().close();
});

// ---------- 계획서2 Task 4: 결과 비교·축하 카드 ----------
check('길 지도: 단원 12개가 PC 폭에 다 들어가고, 휴대폰에서는 지금 단원이 보임', async () => {
  for (const vp of [{ width: 1280, height: 900 }, { width: 390, height: 844 }]) {
    const page = await open({ viewport: vp }); await ready(page);
    await openLesson(page, 'py-u10-03');
    await page.waitForTimeout(300);
    const m = await page.evaluate(() => {
      const r = document.getElementById('route'), rb = r.getBoundingClientRect();
      const cur = r.querySelector('.stop.current .node').getBoundingClientRect();
      const tall = [...r.querySelectorAll('.dots')].some(d => d.getBoundingClientRect().height > 14);
      const wrapped = [...r.querySelectorAll('.stop h4')].some(h => h.getBoundingClientRect().height > 24);
      return { fits: r.scrollWidth <= r.clientWidth + 1, curIn: cur.left >= rb.left && cur.right <= rb.right, tall, wrapped };
    });
    if (vp.width > 1000) assert(m.fits, 'PC 폭에서 길 지도가 넘침');
    assert(m.curIn, vp.width + 'px: 지금 단원이 길 지도 밖');
    assert(!m.tall, vp.width + 'px: 진도 점이 두 줄로 넘침');
    assert(!m.wrapped, vp.width + 'px: 단원 이름이 두 줄');
    await page.context().close();
  }
});
check('결과: 맞은 줄 ✓·다른 줄 빨강·줄 번호 안내', async () => {
  const page = await open(); await ready(page);
  await openLesson(page, 'py-u1-06');
  const r = await runCode(page, 'print("김밥", 3000)\nprint("라면", 4000)\nprint("합계", 3000)');
  const ok = await page.$$eval('#diff tr.ok', e => e.length), bad = await page.$$eval('#diff tr.bad', e => e.length);
  assert(ok === 2 && bad === 1, `ok ${ok} bad ${bad}`);
  assert(r.fb.includes('3번째 줄'), '안내: ' + r.fb);
  await page.context().close();
});
check('결과: 축하 카드의 다음 실습·다음 단원 단추', async () => {
  const page = await open(); await ready(page);
  const py = await page.evaluate(async () => { const c = (await import('./js/courses/py.js')).default; return { units: c.units.map(u => u.id), sol: Object.fromEntries(c.lessons.map(l => [l.id, l.solution])) }; });
  await openLesson(page, 'py-u1-03');
  await runCode(page, py.sol['py-u1-03']);
  assert((await page.textContent('#passNext')).includes('다음 실습'), '단추: ' + await page.textContent('#passNext'));
  assert((await page.textContent('#diff')).includes('완성'), '축하 문구 없음');
  await page.click('#passNext');
  assert(await page.getAttribute('#guide', 'data-lesson') === 'py-u1-04', '다음 실습으로 안 감');
  await openLesson(page, 'py-u1-08');
  await runCode(page, py.sol['py-u1-08']);
  const want = py.units.length > 1 ? '다음 단원 시작하기' : '과정을 모두 마쳤어요';
  assert((await page.textContent('#diff')).includes(want), `"${want}" 없음: ` + await page.textContent('#diff'));
  await page.context().close();
});

// ---------- 계획서2 Task 8 ----------
check('정리: 실행 중에는 실습 이동이 막힘', async () => {
  const page = await open(); await ready(page);
  await openLesson(page, 'py-u1-02');
  await page.fill('#editor', 'while True:\n    pass');
  await page.click('#runBtn'); await page.waitForTimeout(500);
  await page.click('#guide .step-nav button:last-child');
  assert(await page.getAttribute('#guide', 'data-lesson') === 'py-u1-02', '실행 중에 이동함');
  assert((await page.textContent('#feedback')).includes('실행이 끝난 뒤'), '안내 없음: ' + await page.textContent('#feedback'));
  await page.click('#stopBtn');
  await page.context().close();
});
check('정리: 대화창 이름 연결', async () => {
  const page = await open();
  const ok = await page.$$eval('dialog', ds => ds.every(d => { const id = d.getAttribute('aria-labelledby'); return id && document.getElementById(id); }));
  assert(ok, 'aria-labelledby 없음');
  await page.context().close();
});

// ---------- 계획서3 Task 1: 추적기 2판 ----------
check('추적2: if 조건 풀이와 else 범위', async () => {
  const page = await open();
  const r = await traceIn(page, 'score = 75\nif score >= 60:\n    print(1)\nelse:\n    print(2)');
  const s = r.steps.find(x => x.line === 2);
  assert(s?.cond?.sub === '75 >= 60' && s.cond.val === true, 'cond: ' + JSON.stringify(s?.cond));
  const m = r.meta?.conds?.[2];
  assert(m && m.kind === 'if' && JSON.stringify(m.body) === '[3,3]' && JSON.stringify(m.orelse) === '[5,5]', 'meta: ' + JSON.stringify(r.meta));
  await page.context().close();
});
check('추적2: 함수 호출이 든 조건은 미리 계산하지 않음(입력을 두 번 안 읽음)', async () => {
  const page = await open();
  const r = await traceIn(page, 'if len([1]) > 0:\n    pass\nwhile input() != "q":\n    print("받음")', ['a', 'q']);
  assert(r.meta.conds[1].pure === false && r.meta.conds[3].pure === false && r.meta.conds[3].kind === 'while', 'pure: ' + JSON.stringify(r.meta.conds));
  assert(!r.steps.some(x => x.cond), 'cond 가 있음');
  assert(r.stdout === '받음\n', '입력을 먹음: ' + JSON.stringify(r.stdout));
  await page.context().close();
});
check('추적2: elif 사슬과 반복 정보·리스트 원소', async () => {
  const page = await open();
  const r = await traceIn(page, "x = 5\nif x > 3:\n    pass\nelif x > 1:\n    pass\nelse:\n    pass\ncart = ['a', 'a']\nfor it in cart:\n    pass");
  assert(r.meta.conds[4]?.kind === 'elif' && JSON.stringify(r.meta.conds[2].orelse) === '[4,7]', 'elif: ' + JSON.stringify(r.meta.conds));
  assert(JSON.stringify(r.meta.loops) === JSON.stringify([{ line: 9, end: 10, kind: 'for', target: 'it', iter: 'cart' }]), 'loops: ' + JSON.stringify(r.meta.loops));
  const last = r.steps[r.steps.length - 1];
  assert(JSON.stringify(last.globals.cart.items) === JSON.stringify(["'a'", "'a'"]), 'items: ' + JSON.stringify(last.globals.cart));
  await page.context().close();
});
check('추적2: 재귀의 호출 쌓임과 돌려준 값', async () => {
  const page = await open();
  const r = await traceIn(page, 'def f(n):\n    if n == 0:\n        return 0\n    return f(n - 1)\nf(2)');
  assert(r.steps.some(s => s.stack?.length === 4), '쌓임: ' + r.steps.map(s => s.stack?.length).join(','));
  const top = r.steps.find(s => s.stack?.length === 4).stack;
  assert(top[0].func === '<module>' && top[3].func === 'f' && top[3].vars.n.v === '0', 'stack: ' + JSON.stringify(top));
  const backs = r.steps.filter(s => s.back);
  assert(backs.length === 3 && backs.every(x => x.ret.func === 'f' && x.ret.v === '0') && backs.map(b => b.stack.length).join() === '3,2,1', 'back: ' + JSON.stringify(backs.map(b => [b.ret, b.stack.length])));
  await page.context().close();
});

// ---------- 계획서3 Task 3~8: 시각화 2차 ----------
async function stepTo(page, n) {
  await page.evaluate(n => { const s = document.getElementById('stepSlider'); s.value = String(n); s.dispatchEvent(new Event('input')); }, n);
}
const skipped = page => page.$$eval('.skipMark', els => els.map(e => Number(e.dataset.line)).sort((a, b) => a - b));
const IFELSE = s => `score = ${s}\nif score >= 60:\n    print("통과")\nelse:\n    print("재도전")`;
check('조건 풀이: 참이면 칩 3개와 else 쪽 건너뜀', async () => {
  const page = await open(); await ready(page);
  await startStep(page, IFELSE(75)); await stepTo(page, 2);
  const t = await page.textContent('#condEval');
  assert(await page.isVisible('#condEval') && t.includes('score >= 60') && t.includes('75 >= 60') && t.includes('참'), '풀이: ' + t);
  assert(JSON.stringify(await skipped(page)) === '[4,5]', '건너뜀: ' + JSON.stringify(await skipped(page)));
  await stepTo(page, 1);
  assert(await page.isHidden('#condEval') && (await skipped(page)).length === 0, '조건 줄 전에도 보임');
  await page.context().close();
});
check('조건 풀이: 거짓이면 if 몸통 건너뜀', async () => {
  const page = await open(); await ready(page);
  await startStep(page, IFELSE(45)); await stepTo(page, 2);
  assert((await page.textContent('#condEval')).includes('거짓'), '거짓 없음');
  assert(JSON.stringify(await skipped(page)) === '[3]', '건너뜀: ' + JSON.stringify(await skipped(page)));
  await page.context().close();
});
check('조건 풀이: elif 사슬·함수 든 조건', async () => {
  const page = await open(); await ready(page);
  await startStep(page, 'x = 5\nif x > 3:\n    print(1)\nelif x > 1:\n    print(2)\nelse:\n    print(3)'); await stepTo(page, 2);
  assert(JSON.stringify(await skipped(page)) === '[4,5,6,7]', 'elif 건너뜀: ' + JSON.stringify(await skipped(page)));
  await page.click('#stepExit');
  await startStep(page, 'w = input()\nif len(w) > 2:\n    print("길어요")', 'abcd'); await stepTo(page, 2);
  const t = await page.textContent('#condEval');
  assert(t.includes('len(w) > 2') && t.includes('참') && !t.includes('4 > 2'), '함수 든 조건: ' + t);
  await page.context().close();
});

const cells = (page, name) => page.$$eval(`.box[data-name="${name}"] .cell`, els => els.map(e => ({ cls: e.className, t: e.textContent })));
check('리스트 칸: append 새 칸과 for 의 ▼', async () => {
  const page = await open(); await ready(page);
  await startStep(page, 'cart = ["우유", "달걀"]\ncart.append("사과")\nfor item in cart:\n    print(item)');
  await stepTo(page, 2);
  let c = await cells(page, 'cart');
  assert(c.length === 3 && c[2].cls.includes('new') && !c[0].cls.includes('new') && c[2].t.includes('[-1]') && c[0].t.includes('[0]'), 'append: ' + JSON.stringify(c));
  assert((await page.textContent('#stepSay')).includes('칸'), 'append 설명: ' + await page.textContent('#stepSay'));
  await stepTo(page, 5);
  c = await cells(page, 'cart');
  assert(c[1].cls.includes('cur') && c[1].t.includes('▼ item') && !c[0].cls.includes('cur'), 'for: ' + JSON.stringify(c));
  await page.context().close();
});
check('리스트 칸: 같은 값이어도 ▼는 자리를 따라감', async () => {
  const page = await open(); await ready(page);
  await startStep(page, "cart = ['a', 'a']\nfor x in cart:\n    pass");
  await stepTo(page, 4);
  const c = await cells(page, 'cart');
  assert(!c[0].cls.includes('cur') && c[1].cls.includes('cur'), '같은 값: ' + JSON.stringify(c));
  await page.context().close();
});

check('호출 카드: 함수 카드가 위에 쌓이고 돌려준 값 화살표', async () => {
  const page = await open(); await ready(page);
  await startStep(page, 'def area(w, h):\n    return w * h\n\nresult = area(4, 5)\nprint(result)');
  await stepTo(page, 2);
  const cards = await page.$$eval('#varBoxes .frame', els => els.map(e => ({ f: e.dataset.func, top: e.classList.contains('top'), names: [...e.querySelectorAll('.box')].map(b => b.dataset.name) })));
  assert(cards.length === 2 && cards[1].f === 'area' && cards[1].top && !cards[0].top && cards[1].names.join() === 'w,h', '카드: ' + JSON.stringify(cards));
  assert(await page.isHidden('#retArrow'), '돌려주기 전에 화살표');
  await stepTo(page, 3);
  assert(await page.isVisible('#retArrow') && (await page.textContent('#retArrow')).includes('20'), '화살표: ' + await page.textContent('#retArrow'));
  assert((await page.$$('#varBoxes .frame')).length === 1, '카드가 안 사라짐');
  await page.context().close();
});
check('호출 카드: 재귀는 카드 4장까지 쌓임', async () => {
  const page = await open(); await ready(page);
  await startStep(page, 'def f(n):\n    if n == 0:\n        return 0\n    return f(n - 1)\nf(2)');
  let most = 0;
  const total = Number((await page.textContent('#stepCount')).split('/')[1]);
  for (let i = 1; i <= total; i++) { await stepTo(page, i); most = Math.max(most, (await page.$$('#varBoxes .frame')).length); }
  assert(most === 4, '최대 카드: ' + most);
  await page.context().close();
});

check('실행 횟수: 줄마다 ×n 과 되돌아간 화살표', async () => {
  const page = await open(); await ready(page);
  await startStep(page, SUM);
  const total = Number((await page.textContent('#stepCount')).split('/')[1]);
  await stepTo(page, total);
  const counts = await page.$$eval('.countMark', els => Object.fromEntries(els.map(e => [e.dataset.line, e.textContent])));
  assert(counts[2] === '×5' && counts[3] === '×4' && counts[1] === '×1', '횟수: ' + JSON.stringify(counts));
  const labels = await page.$$eval('#loopArrows .loopLabel', els => els.map(e => e.textContent));
  assert(labels.length === 1 && labels[0] === '4번 되돌아감', '화살표: ' + JSON.stringify(labels));
  await stepTo(page, 3);
  assert((await page.$$('#loopArrows .loopLabel')).length === 0, '첫 반복 중에 화살표');
  await page.context().close();
});

check('출력 잇기: 결과 줄을 누르면 찍은 코드 줄과 반복 번호', async () => {
  const page = await open(); await ready(page);
  await startStep(page, 'for i in range(3):\n    print("반복", i)\nprint("끝")');
  const total = Number((await page.textContent('#stepCount')).split('/')[1]);
  await stepTo(page, total);
  const outs = await page.$$eval('#stepOut .outLine', els => els.map(e => e.textContent));
  assert(outs.join('|') === '반복 0|반복 1|반복 2|끝', '출력 줄: ' + outs.join('|'));
  await page.click('#stepOut .outLine:nth-child(2)');
  assert(await page.isVisible('#linkMark') && await page.getAttribute('#linkMark', 'data-line') === '2', 'linkMark: ' + await page.getAttribute('#linkMark', 'data-line'));
  const say = await page.textContent('#stepSay');
  assert(say.includes('2번째 줄') && say.includes('2번째 반복'), '설명: ' + say);
  await page.click('#stepOut .outLine:nth-child(4)');
  assert(await page.getAttribute('#linkMark', 'data-line') === '3' && !(await page.textContent('#stepSay')).includes('반복)'), '끝 줄');
  await page.context().close();
});
check('값 그래프: 가장 많이 바뀐 변수의 꺾은선', async () => {
  const page = await open(); await ready(page);
  await startStep(page, SUM);
  const total = Number((await page.textContent('#stepCount')).split('/')[1]);
  await stepTo(page, total);
  assert(await page.isVisible('#valueGraph'), '그래프 없음');
  const pts = await page.$$eval('#valueGraph .pt', els => els.map(e => e.dataset.v));
  assert(pts.join() === '0,1,3,6,10', '점: ' + pts.join());
  assert((await page.textContent('#graphName')).includes('total'), '이름: ' + await page.textContent('#graphName'));
  await page.click('#varBoxes .box[data-name="i"] .tag');
  assert((await page.textContent('#graphName')).includes('i') && (await page.$$eval('#valueGraph .pt', els => els.map(e => e.dataset.v))).join() === '1,2,3,4', '변수 바꾸기');
  await stepTo(page, 1);
  assert(await page.isHidden('#graphWrap'), '처음에도 그래프');
  await page.context().close();
});

check('오류 위치: 그 줄에 물결과 말풍선, 고치면 사라짐', async () => {
  const page = await open(); await ready(page);
  await runCode(page, 'score = 1\nif score >= 60\n    print(1)');
  assert(await page.isVisible('#errMark') && await page.getAttribute('#errMark', 'data-line') === '2', '문법 줄: ' + await page.getAttribute('#errMark', 'data-line'));
  const tip = await page.textContent('#errTip');
  assert(tip.includes('2번째 줄 · 줄 끝에 콜론') && !tip.includes('2번째 줄 · 2번째') && tip.length < 120 && await page.isVisible('#errCaret'), '말풍선: ' + tip);
  await runCode(page, 'x = 2\nprint(x / 0)');
  assert(await page.getAttribute('#errMark', 'data-line') === '2' && await page.isHidden('#errCaret'), '실행 오류 줄');
  await page.click('#editor'); await page.keyboard.press('End'); await page.keyboard.type(' ');
  assert(await page.isHidden('#errMark') && await page.isHidden('#errTip'), '고쳐도 남음');
  await startStep(page, 'x = 1\nprint(y)');
  assert(await page.isVisible('#errMark') && await page.getAttribute('#errMark', 'data-line') === '2', '한 줄씩 보기 오류');
  await page.click('#stepExit');
  assert(await page.isHidden('#errMark'), '편집으로 돌아가도 남음');
  await page.context().close();
});

// ---------- 계획서3 최종 검토 ----------
check('검토3#1: 미리 계산이 반복자를 써 버리지 않음', async () => {
  const page = await open();
  const r = await traceIn(page, 'nums = map(int, "1 2 3".split())\nif 2 in nums:\n    print("yes")\nprint(list(nums))');
  assert(r.stdout === 'yes\n[3]\n', '결과가 바뀜: ' + JSON.stringify(r.stdout));
  assert(!r.steps.some(s => s.cond), '반복자 조건을 계산함');
  const c = await traceIn(page, 'nums = [1, 5]\nif [i for i in nums if i > 2]:\n    pass');
  assert(!c.steps.some(s => s.cond), '내포식 조건을 계산함');
  await page.context().close();
});
check('검토3#2: 잡힌 오류·제너레이터·내포식은 돌려준 값으로 안 셈', async () => {
  const page = await open();
  const r = await traceIn(page, 'def g():\n    return 1 / 0\ntry:\n    g()\nexcept ZeroDivisionError:\n    pass\nnums = [1, 2]\ns = sum(x * x for x in nums)\ndef h():\n    try:\n        1 / 0\n    except ZeroDivisionError:\n        return 5\nprint(s, h())');
  const rets = r.steps.filter(s => s.back).map(s => s.ret.func + '=' + s.ret.v);
  assert(rets.join() === 'h=5', '돌려준 값: ' + rets.join());
  assert(!r.steps.some(s => (s.func || '').startsWith('<') || (s.stack || []).some(f => f.func !== '<module>' && f.func.startsWith('<'))), '<genexpr> 단계');
  await page.context().close();
});
check('검토3#3: 재귀 카드가 한 장씩 풀림', async () => {
  const page = await open(); await ready(page);
  await startStep(page, 'def f(n):\n    if n == 0:\n        return 0\n    return n + f(n - 1)\nprint(f(2))');
  const total = Number((await page.textContent('#stepCount')).split('/')[1]);
  const seq = [];
  for (let i = 1; i <= total; i++) { await stepTo(page, i); const n = (await page.$$('#varBoxes .frame')).length; if (seq[seq.length - 1] !== n) seq.push(n); }
  assert(seq.join() === '1,2,3,4,3,2,1', '카드 수 흐름: ' + seq.join());
  await page.context().close();
});
check('검토3#4: 큰 리스트가 있어도 추적이 빠름', async () => {
  const page = await open();
  await traceIn(page, 'print(0)');
  const r = await traceIn(page, 'big = list(range(100000))\ndef f(n):\n    if n == 0:\n        return 0\n    return f(n - 1)\nfor i in range(100):\n    f(10)');
  assert(r.steps.length === 1000 && r.ms < 8000, '시간: ' + Math.round(r.ms) + 'ms, 단계 ' + r.steps.length);
  assert(r.steps[5].globals.big.items.length === 20 && r.steps[5].globals.big.n === 100000, 'items: ' + JSON.stringify(r.steps[5].globals.big).slice(0, 200));
  await page.context().close();
});
check('검토3#5: 한 줄씩 보기 중에도 편집기를 스크롤할 수 있음', async () => {
  const page = await open(); await ready(page);
  const code = Array.from({ length: 40 }, (_, i) => `x${i} = ${i}`).join('\n');
  await startStep(page, code); await stepTo(page, 1);
  await page.evaluate(() => { const e = document.getElementById('editor'); e.scrollTop = 400; e.dispatchEvent(new Event('scroll')); });
  await page.waitForTimeout(100);
  assert(await page.evaluate(() => document.getElementById('editor').scrollTop) >= 390, '스크롤이 되돌아감');
  await page.context().close();
});

// ---------- 대문 ----------
check('대문: 처음 온 사람은 1단원부터 시작', async () => {
  const page = await open({ home: true });
  assert((await page.textContent('#startBtn')).includes('1단원부터 시작하기'), '시작 단추: ' + await page.textContent('#startBtn'));
  assert(await page.isHidden('#restartLink'), '진도가 없는데 처음부터 하기가 보임');
  const st = await page.$$eval('#homeProg .seg', els => els.map(e => e.getAttribute('aria-label')));
  assert(st.length === 12 && st[2].includes('조건') && st[11].startsWith('프로젝트 4개') && st[11].includes('12개'), '진도 막대: ' + st.join('|'));
  await page.click('#homeProg .seg:nth-child(3)');
  assert(await page.getAttribute('#guide', 'data-lesson') === 'py-u3-01', '단원 누르기: ' + await page.getAttribute('#guide', 'data-lesson'));
  assert(await page.isVisible('#guide') && await page.isHidden('#demo'), '실습 화면으로 안 바뀜');
  await page.context().close();
});
check('대문: 진도가 있으면 시작 단추가 이어서 하기', async () => {
  const page = await open(); await ready(page);
  await openLesson(page, 'py-u1-01');
  await page.click('#runBtn');
  await page.waitForFunction(() => document.getElementById('feedback').textContent.includes('완료'), null, { timeout: 30000 });
  await openLesson(page, 'py-u2-03');
  await page.goto(base, { waitUntil: 'load' });
  const t = await page.textContent('#startBtn');
  assert(t.includes('이어서 하기') && t.includes('2단원'), '시작 단추 글: ' + t);
  assert((await page.textContent('#homeProg')).includes('1개'), '진도 글: ' + await page.textContent('#homeProg'));
  assert(await page.isVisible('#restartLink'), '처음부터 하기 없음');
  await page.click('#startBtn');
  assert(await page.getAttribute('#guide', 'data-lesson') === 'py-u2-03', '이어서: ' + await page.getAttribute('#guide', 'data-lesson'));
  await page.context().close();
});
check('대문2: 첫 화면은 스크롤 없는 한 화면, 실습 화면과 오갈 수 있음', async () => {
  const page = await open({ home: true });
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  assert(h <= 900, '첫 화면 높이: ' + h);
  for (const sel of ['#guide', '#editor', '#trackList', '.helps', '#pathPreview']) assert(await page.isHidden(sel), sel + ' 가 첫 화면에 보임');
  await page.click('#startBtn');
  assert(await page.isVisible('#editor') && await page.isHidden('#demo'), '실습 화면으로 안 바뀜');
  assert(await page.evaluate(() => location.hash) === '#work', '주소: ' + await page.evaluate(() => location.hash));
  await page.click('#homeLink');
  assert(await page.isVisible('#demo') && await page.isHidden('#editor'), '첫 화면으로 안 돌아옴');
  await page.goBack();
  assert(await page.isVisible('#editor'), '뒤로 가기로 실습 화면이 안 열림');
  await page.context().close();
});

// ---------- 사용법 연습(튜토리얼) ----------
const coachReady = page => page.waitForFunction(() => !document.getElementById('coachNext').disabled, null, { timeout: 60000 });
check('연습: 처음 온 사람은 실습 화면에서 연습을 물어보고, 6단계를 끝까지', async () => {
  const page = await open({ home: true, tour: true });
  assert(await page.isHidden('#tourWelcome'), '첫 화면에서 바로 물어봄');
  await page.click('#startBtn');
  assert(await page.isVisible('#tourWelcome'), '연습을 묻지 않음');
  await page.click('#tourYes');
  assert(await page.isVisible('#coach') && (await page.textContent('#coach')).includes('1 / 6'), '1단계: ' + await page.textContent('#coach'));
  assert(await page.getAttribute('#guide', 'data-lesson') === 'tutorial', '연습 코드가 안 열림');
  await page.click('#coachNext');
  assert(await page.isDisabled('#coachNext'), '코드를 안 고쳤는데 다음이 눌림');
  await page.fill('#editor', 'a = 20\nb = 10\nprint(a + b)');
  await coachReady(page); await page.click('#coachNext');
  await ready(page); await page.click('#runBtn');
  await coachReady(page); await page.click('#coachNext');
  assert((await page.textContent('#out')).includes('30'), '결과: ' + await page.textContent('#out'));
  await page.click('#coachNext');
  await page.click('#stepBtn');
  await coachReady(page); await page.click('#coachNext');
  await page.click('#hintNext');
  await coachReady(page);
  assert((await page.textContent('#coachNext')).includes('끝내기'), '마지막 단추: ' + await page.textContent('#coachNext'));
  await page.click('#coachNext');
  assert(await page.isHidden('#coach'), '연습 안내가 안 닫힘');
  assert(await page.getAttribute('#guide', 'data-lesson') === 'py-u1-01', '연습 뒤 1단원으로 안 감');
  const st = await page.evaluate(() => [localStorage.getItem('coding-lab-tour'), localStorage.getItem('coding-lab-v2') || ''].join('|'));
  assert(st.startsWith('1|') && !st.includes('tutorial'), '저장: ' + st);
  await page.reload({ waitUntil: 'load' });
  assert(await page.isHidden('#tourWelcome'), '두 번째에도 물어봄');
  assert(page.errors.length === 0, '콘솔 오류: ' + page.errors.join(' | '));
  await page.context().close();
});
check('연습: 건너뛰기·그만 보기, ? 사용법으로 다시 보기', async () => {
  const page = await open({ home: true, tour: true });
  await page.click('#startBtn'); await page.click('#tourNo');
  assert(await page.isHidden('#coach') && await page.evaluate(() => localStorage.getItem('coding-lab-tour')) === '1', '건너뛰기가 저장 안 됨');
  await page.fill('#editor', 'print("내 코드")');
  await page.click('#helpBtn');
  assert(await page.isVisible('#coach') && await page.getAttribute('#guide', 'data-lesson') === 'tutorial', '? 사용법으로 안 열림');
  await page.click('#coachSkip');
  assert(await page.isHidden('#coach') && await page.getAttribute('#guide', 'data-lesson') === 'py-u1-01', '그만 보기 뒤 원래 실습으로 안 감');
  assert((await page.inputValue('#editor')).includes('내 코드'), '내 코드가 사라짐');
  await page.context().close();
});
check('대문: 움직임 줄이기 설정이면 미리보기가 멈춰 있음', async () => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
  await seenTour(ctx); const page = await ctx.newPage(); await page.goto(base, { waitUntil: 'load' });
  const c1 = await page.textContent('#demoCount'); await page.waitForTimeout(1700);
  assert(c1 === await page.textContent('#demoCount'), '저절로 움직임');
  await page.click('#demoNext');
  assert(c1 !== await page.textContent('#demoCount'), '다음 단추가 안 됨');
  await ctx.close();
});
check('대문: 휴대폰 폭에서 가로 넘침 없음', async () => {
  const page = await open({ home: true, viewport: { width: 390, height: 800 } });
  const w = await page.evaluate(() => document.documentElement.scrollWidth);
  assert(w <= 390, '가로 폭: ' + w);
  await page.click('#helpBtn');
  const box = await page.$eval('#coach', e => { const r = e.getBoundingClientRect(); return [r.left, r.right]; });
  assert(box[0] >= 0 && box[1] <= 390, '휴대폰에서 안내 상자가 화면 밖: ' + box);
  await page.context().close();
});

// ---------- 계획서2 최종 검토 ----------
check('검토2#1: except 가 있는 무한 반복도 1000단계에서 멈춤', async () => {
  const page = await open();
  const r = await Promise.race([
    traceIn(page, 'i = 0\nwhile True:\n    try:\n        i += 1\n    except:\n        pass'),
    new Promise(res => setTimeout(() => res(null), 15000))
  ]);
  assert(r && r.truncated && r.steps.length === 1000, '멈추지 않음: ' + JSON.stringify(r && [r.truncated, r.steps.length]));
  const again = await traceIn(page, 'print(1)');
  assert(again.ok && again.stdout === '1\n', '다음 추적 실패: ' + JSON.stringify(again));
  await page.context().close();
});
check('검토2#2: 한 줄씩 보기 중에는 기호 줄로 코드가 안 바뀜', async () => {
  const page = await open(); await ready(page);
  await startStep(page, 'print(1)');
  await page.evaluate(() => document.querySelector('#symbolBar [data-sym="("]').click());
  assert(await page.inputValue('#editor') === 'print(1)', '바뀜: ' + await page.inputValue('#editor'));
  await page.context().close();
});
check('검토2#3: 추적 단계에 호출 깊이', async () => {
  const page = await open();
  const r = await traceIn(page, 'def f(a):\n    return a + 1\ndef g(x):\n    y = f(x)\n    return y\nprint(g(1))');
  const ds = r.steps.map(s => s.depth).join('');
  assert(ds.includes('0') && ds.includes('1') && ds.includes('2'), '깊이: ' + ds);
  await page.context().close();
});

// ---------- 최종 검토 수정 ----------
check('검토#1: 불러오는 중 실행→중지→다시 실행', async () => {
  // 캐시 덕에 실행기가 너무 빨리 준비되면 '불러오는 중'이 안 생기므로, 첫 실행기 파일만 1.5초 늦춘다.
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  let slowed = false;
  await ctx.route('**/pyodide.asm.wasm', async r => { if (!slowed) { slowed = true; await new Promise(z => setTimeout(z, 1500)); } r.continue(); });
  await seenTour(ctx); const page = await ctx.newPage(); await page.goto(WORK(), { waitUntil: 'load' });
  await page.fill('#editor', 'print(1)');
  await page.click('#runBtn');
  await page.click('#stopBtn');
  await page.waitForFunction(() => document.getElementById('runState').textContent === '멈춤', null, { timeout: 2000 });
  const r = await runCode(page, 'print(7)');
  assert(r.out.trim() === '7', '다시 실행 출력: ' + JSON.stringify(r.out));
  await page.context().close();
});
check('검토#2: 줄바꿈 없는 출력도 나오고 다음 실행에 붙지 않음', async () => {
  const page = await open(); await ready(page);
  const a = await runCode(page, 'print("a", end="")');
  assert(a.out.trim() === 'a', '첫 출력: ' + JSON.stringify(a.out));
  const b = await runCode(page, 'print("b")');
  assert(b.out.trim() === 'b', '둘째 출력: ' + JSON.stringify(b.out));
  await page.context().close();
});
check('검토#3: 조용한 채점 실행 중 중지하면 멈춤', async () => {
  const page = await open(); await ready(page);
  await page.fill('#editor', 'try:\n    input()\nexcept EOFError:\n    while True:\n        pass');
  await page.fill('#stdin', 'x');
  await page.click('#runBtn');
  await page.waitForTimeout(1500);
  await page.click('#stopBtn');
  await page.waitForFunction(() => document.getElementById('runState').textContent === '멈춤', null, { timeout: 2000 });
  assert(!(await page.textContent('#diff')), '비교표가 보임');
  await page.context().close();
});
check('검토#3b: 조용한 채점 실행이 오류면 오류 풀이와 입력 안내', async () => {
  const page = await open(); await ready(page);
  await page.fill('#editor', 'try:\n    input()\nexcept EOFError:\n    print(1/0)');
  await page.fill('#stdin', 'x');
  await page.click('#runBtn');
  await page.waitForFunction(() => document.getElementById('runState').textContent === '실행 오류', null, { timeout: 30000 });
  const t = (await page.textContent('#errBox')) + (await page.textContent('#feedback'));
  assert(t.includes('0으로 나눌 수 없어요') && t.includes('입력'), '안내: ' + t);
  await page.context().close();
});

// ---------- Task 4: 과정 화면 ----------
async function openLesson(page, id) {
  await page.click('#mapBtn');
  await page.click(`#unitMap [data-lesson="${id}"]`);
  await page.waitForFunction(i => document.getElementById('guide').dataset.lesson === i, id);
}

check('과정: 모든 실습의 정답이 모든 검사 사례를 통과', async () => {
  const page = await open();
  const bad = await page.evaluate(async () => {
    const { createPythonRunner } = await import('./js/runtime/python.js');
    const { compareOutput } = await import('./js/grade.js');
    const py = (await import('./js/courses/py.js')).default;
    const runner = createPythonRunner(); const bad = [];
    for (const l of py.lessons) for (const c of l.cases) {
      const r = await runner.run(l.solution, c.stdin);
      if (!r.ok || !compareOutput(c.expected, r.stdout).pass) bad.push(l.id + ' → ' + JSON.stringify(r.stdout || r.error));
      if (l.kind === 'read' || l.kind === 'follow') {
        const s = await runner.run(l.starter, c.stdin);
        if (!compareOutput(c.expected, s.stdout).pass) bad.push(l.id + ' starter 불일치');
      }
      if (l.kind === 'change' && c === l.cases[0]) {
        const s = await runner.run(l.starter, c.stdin);
        if (s.ok && compareOutput(c.expected, s.stdout).pass) bad.push(l.id + ' 고치기 전 코드가 이미 정답');
      }
    }
    return bad;
  });
  assert(bad.length === 0, bad.join(' / '));
  await page.context().close();
});
check('과정: 모든 정답을 한 줄씩 보기로 기록해도 오류 없음', async () => {
  const page = await open();
  const bad = await page.evaluate(async () => {
    const { createPythonRunner } = await import('./js/runtime/python.js');
    const py = (await import('./js/courses/py.js')).default;
    const runner = createPythonRunner(); const bad = [];
    for (const l of py.lessons) {
      const t = await runner.trace(l.solution, l.cases[0].stdin);
      if (t.error) bad.push(l.id + ' → ' + t.error.split('\n').slice(-1)[0]);
      else if (!t.steps.length) bad.push(l.id + ' → 단계 없음');
    }
    return bad;
  });
  assert(bad.length === 0, bad.join(' / '));
  await page.context().close();
});
check('과정: 빈칸을 남기고 실행하면 안내', async () => {
  const page = await open(); await ready(page);
  await openLesson(page, 'py-u1-04');
  assert((await page.inputValue('#editor')).includes('___'), '빈칸 실습 starter 에 ___ 없음');
  await page.click('#runBtn');
  await page.waitForFunction(() => document.getElementById('feedback').textContent.includes('빈칸'), null, { timeout: 5000 });
  assert(!(await page.textContent('#errBox')).includes('NameError'), 'Python 오류가 보임');
  await page.context().close();
});
check('과정: 틀린 답은 기대/내 출력 비교, 맞은 답은 완료가 새로고침 뒤에도 남음', async () => {
  const page = await open(); await ready(page);
  await openLesson(page, 'py-u1-06');
  await runCode(page, 'print("김밥 3000")');
  const diff = await page.textContent('#diff');
  assert(diff.includes('기대한 출력') && diff.includes('내 출력'), '비교 표 없음: ' + diff);
  assert(await page.$('#diff .mismatch'), '다른 줄 강조 없음');
  const sol = await page.evaluate(async () => (await import('./js/courses/py.js')).default.lessons.find(l => l.id === 'py-u1-06').solution);
  const r = await runCode(page, sol);
  assert(r.fb.includes('완료'), '완료 표시 없음: ' + r.fb);
  await page.reload(); await page.click('#mapBtn');
  const row = await page.textContent('#unitMap [data-lesson="py-u1-06"]');
  assert(/✓|★/.test(row), '새로고침 뒤 완료 표시(✓·별) 없음: ' + row);
  await page.context().close();
});
check('과정: 힌트 3단계와 정답 보기', async () => {
  const page = await open();
  await openLesson(page, 'py-u1-03');
  for (let i = 1; i <= 3; i++) {
    await page.click('#hintNext');
    const n = await page.$$eval('#hintList li', els => els.length);
    assert(n === i, `힌트 ${i}번째 클릭 뒤 ${n}개`);
  }
  assert(await page.$('#showSolution'), '정답 보기 단추 없음');
  await page.context().close();
});
check('과정: 태블릿 폭에서 기호 줄과 Tab 기호', async () => {
  const page = await open({ viewport: { width: 768, height: 1024 } });
  assert(await page.isVisible('#symbolBar'), '기호 줄이 안 보임');
  await page.fill('#editor', 'if True:\n');
  await page.focus('#editor');
  await page.evaluate(() => { const e = document.getElementById('editor'); e.selectionStart = e.selectionEnd = e.value.length; });
  await page.click('#symbolBar [data-sym="tab"]');
  assert((await page.inputValue('#editor')) === 'if True:\n    ', 'Tab 결과: ' + JSON.stringify(await page.inputValue('#editor')));
  const wide = await open();
  assert(!(await wide.isVisible('#symbolBar')), 'PC 폭에서도 기호 줄이 보임');
  await page.context().close(); await wide.context().close();
});
check('과정: 확인 화면과 진도 내보내기·불러오기', async () => {
  const page = await open(); await ready(page);
  await openLesson(page, 'py-u1-01');
  await runCode(page, 'print("안녕하세요!")');
  await page.click('#checkBtn');
  await page.fill('#checkName', '김코딩');
  const txt = await page.textContent('#checkScreen');
  for (const w of ['김코딩', 'Python', '출력과 값', '1 / 8']) assert(txt.includes(w), `확인 화면에 "${w}" 없음`);
  assert(/\d{1,2}:\d{2}/.test(txt), '마지막 완료 시각 없음');
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#exportBtn')]);
  const file = fileURLToPath(new URL('./out/progress.json', import.meta.url));
  await dl.saveAs(file);
  await page.evaluate(() => localStorage.clear()); await page.reload();
  await page.click('#checkBtn');
  assert((await page.textContent('#checkScreen')).includes('0 / 8'), '지운 뒤에도 진도가 남음');
  await page.setInputFiles('#importInput', file);
  await page.waitForFunction(() => document.getElementById('checkScreen').textContent.includes('1 / 8'), null, { timeout: 5000 });
  await page.context().close();
});

// ---------- 계획서4 ①: 오프라인 저장 ----------
async function controlled(page) {
  await page.evaluate(() => navigator.serviceWorker.ready);
  if (!(await page.evaluate(() => Boolean(navigator.serviceWorker.controller)))) await page.reload();
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller), null, { timeout: 15000 });
}
check('오프라인: 한 번 열고 실행하면 인터넷이 끊겨도 열리고 실행됨', async () => {
  const page = await open(); await controlled(page); await ready(page);
  let r = await runCode(page, 'print("연결됨")');
  assert(r.out.trim() === '연결됨', '처음 실행: ' + r.out);
  assert(/오프라인에서도 열림/.test(await page.textContent('#netBadge')) && await page.isVisible('#netBadge'), '저장됨 표시 없음');
  // 한 번 실행한 실행기는 저장소에 들어가야 한다(첫 방문엔 일꾼이 서비스 워커보다 먼저 떠도)
  await page.waitForFunction(async () => (await (await caches.open('coding-lab-runtime-v1')).keys()).length >= 5, null, { timeout: 30000, polling: 500 });
  await page.waitForTimeout(4000); // 이름이 먼저 보이고 내용(12MB)은 뒤이어 저장된다. 다 저장되기 전에 끊으면 원래 안 된다
  await page.context().setOffline(true);
  await page.reload({ waitUntil: 'load' }); await ready(page);
  r = await runCode(page, 'print(6 * 7)');
  assert(r.out.trim() === '42', '끊긴 뒤 실행: ' + r.out + ' / ' + r.fb);
  assert((await page.textContent('#netBadge')).includes('● 오프라인'), '오프라인 표시 없음');
  await page.context().close();
});
check('오프라인: 확인 화면에서 실행기를 모두 받아 둠', async () => {
  const page = await open(); await controlled(page);
  await page.click('#checkBtn');
  const st = '#offlineBox .dl-row[data-lang="py"] .dl-st';
  await page.waitForFunction(s => !/확인 중/.test(document.querySelector(s)?.textContent || '확인 중'), st);
  await page.click('#dlAll');
  await page.waitForFunction(s => document.querySelector(s).textContent.includes('✓ 받아 둠'), st, { timeout: 60000 });
  assert(await page.isDisabled('#dlAll'), '다 받은 뒤에도 모두 받기 단추가 눌림');
  const n = await page.evaluate(async () => (await (await caches.open('coding-lab-runtime-v1')).keys()).length);
  assert(n >= 5, '저장된 실행기 파일 수: ' + n);
  await page.context().close();
});

// ---------- 계획서4 ②: R ----------
// 과정 하나의 정답·처음 코드를 실제 실행기로 검사한다(Python 검사와 같은 규칙)
async function courseSolutions(page, coursePath, runtimePath, factory) {
  return page.evaluate(async ([coursePath, runtimePath, factory]) => {
    const mod = await import(runtimePath);
    const { compareOutput } = await import('./js/grade.js');
    const course = (await import(coursePath)).default;
    const runner = mod[factory](); const bad = [];
    for (const l of course.lessons) for (const c of l.cases) {
      const r = await runner.run(l.solution, c.stdin);
      if (!r.ok || !compareOutput(c.expected, r.stdout).pass) bad.push(l.id + ' → ' + JSON.stringify(r.stdout || r.error));
      if (l.kind === 'read' || l.kind === 'follow') {
        const s = await runner.run(l.starter, c.stdin);
        if (!compareOutput(c.expected, s.stdout).pass) bad.push(l.id + ' starter 불일치');
      }
      if (l.kind === 'change' && c === l.cases[0]) {
        const s = await runner.run(l.starter, c.stdin);
        if (s.ok && compareOutput(c.expected, s.stdout).pass) bad.push(l.id + ' 고치기 전 코드가 이미 정답');
      }
    }
    return bad;
  }, [coursePath, runtimePath, factory]);
}
async function toLang(page, l) {
  await page.selectOption('#langSel', l);
  await page.waitForFunction(x => document.getElementById('guide').dataset.lesson?.startsWith(x + '-'), l);
  await ready(page);
}
check('R: 언어를 바꾸면 R 과정·실행·입력·오류 풀이와 위치', async () => {
  const page = await open(); await ready(page);
  await toLang(page, 'r');
  assert((await page.textContent('#filename')) === 'u1-01.R', '파일 이름: ' + await page.textContent('#filename'));
  let r = await runCode(page, 'name <- readline()\ncat("안녕,", name, "\\n")\nx <- c(3, 1, 2)\nprint(sort(x))', '지민');
  assert(r.out.replace(/ +$/gm, '').trim() === '안녕, 지민\n[1] 1 2 3', '출력: ' + JSON.stringify(r.out));
  r = await runCode(page, 'a <- 1\nb <- totl + 1');
  assert(r.state === '실행 오류' && r.fb.includes('모르는 이름') && r.fb.includes('totl'), '오류 풀이: ' + r.fb);
  assert(await page.getAttribute('#errMark', 'data-line') === '2', '오류 줄: ' + await page.getAttribute('#errMark', 'data-line'));
  const syms = await page.$$eval('#symbolBar .sym', b => b.map(x => x.dataset.sym));
  assert(syms.includes('<-') && syms.includes('%%'), 'R 기호 줄: ' + syms.join(' '));
  assert(page.errors.length === 0, '콘솔 오류: ' + page.errors.join(' | '));
  await page.context().close();
});
check('R: 무한 반복을 중지하고 다시 실행', async () => {
  const page = await open(); await ready(page); await toLang(page, 'r');
  await page.fill('#editor', 'i <- 0\nwhile (TRUE) {\n  i <- i + 1\n}');
  await page.click('#runBtn');
  await page.waitForTimeout(1500);
  await page.click('#stopBtn');
  await page.waitForFunction(() => document.getElementById('runState').textContent === '멈춤', null, { timeout: 15000 });
  await ready(page);
  const r = await runCode(page, 'cat(1 + 1, "\\n")');
  assert(r.out.trim() === '2', '다시 실행: ' + r.out);
  await page.context().close();
});
check('R: 한 줄씩 보기 — 반복·벡터 칸은 [1]부터·함수 안 상자', async () => {
  const page = await open(); await ready(page); await toLang(page, 'r');
  await startStep(page, 'xs <- c(5, 7)\nxs <- c(xs, 9)\nsq <- function(v) {\n  w <- v * v\n  w\n}\nk <- sq(3)\ntotal <- 0\nfor (x in xs) {\n  total <- total + x\n}\ncat(total, k, "\\n")');
  await page.click('#stepNext'); await page.click('#stepNext');
  const cells = await page.$$eval('#varBoxes .box[data-name="xs"] .cell .ci', e => e.map(x => x.textContent));
  assert(cells.join(',') === '[1],[2],[3]', '벡터 칸 번호: ' + cells.join(','));
  let inside = false;
  for (let i = 0; i < 8 && !inside; i++) { await page.click('#stepNext'); inside = (await page.textContent('#varBoxes')).includes('sq 안의 상자'); }
  assert(inside, '함수 안 상자 묶음 없음');
  await page.$eval('#stepSlider', e => { e.value = e.max; e.dispatchEvent(new Event('input')); });
  assert((await page.textContent('#stepOut')).trim() === '21 9', '끝 출력: ' + await page.textContent('#stepOut'));
  assert(/×3/.test(await page.textContent('#codeMarks')), '반복 줄 실행 횟수 표시 없음: ' + await page.textContent('#codeMarks'));
  await page.context().close();
});
check('R: 고른 언어는 새로고침 뒤에도 남고 첫 화면도 R 을 따라감', async () => {
  const page = await open(); await ready(page); await toLang(page, 'r');
  await page.goto(base, { waitUntil: 'load' });
  assert((await page.inputValue('#langSel')) === 'r', '언어: ' + await page.inputValue('#langSel'));
  assert((await page.textContent('#heroLead')).includes('진짜 R을'), '첫 화면 소개: ' + await page.textContent('#heroLead'));
  assert((await page.textContent('#homeCount')).includes('100개 중'), '진도 막대');
  await page.selectOption('#langSel', 'py');
  assert((await page.textContent('#heroLead')).includes('진짜 Python을'), '다시 Python');
  await page.context().close();
});
check('R 과정: 모든 실습의 정답이 모든 검사 사례를 통과', async () => {
  const page = await open();
  const bad = await courseSolutions(page, './js/courses/r.js', './js/runtime/r.js', 'createRRunner');
  assert(bad.length === 0, bad.join(' / '));
  await page.context().close();
});

// ---------- 계획서4 ③: C ----------
check('C: 언어를 바꾸면 C 과정·scanf 입력·줄바꿈 없는 출력·오류 풀이와 위치', async () => {
  const page = await open(); await ready(page);
  await toLang(page, 'c');
  assert((await page.textContent('#filename')) === 'u1-01.c', '파일 이름: ' + await page.textContent('#filename'));
  assert((await page.textContent('#stdinHint')).includes('scanf()'), '입력칸 안내: ' + await page.textContent('#stdinHint'));
  let r = await runCode(page, '#include <stdio.h>\n\nint main() {\n  int a, b;\n  scanf("%d", &a);\n  scanf("%d", &b);\n  printf("합 %d\\n", a + b);\n  printf("끝");\n  return 0;\n}', '3\n4');
  assert(r.out.trim() === '합 7\n끝', '출력: ' + JSON.stringify(r.out));
  r = await runCode(page, '#include <stdio.h>\n\nint main() {\n  int x = 1;\n  printf("%d\\n", totl);\n  return 0;\n}');
  assert(r.state === '실행 오류' && r.fb.includes('totl') && (r.fb.includes('모르는 이름') || r.fb.includes('만들지 않았어요')), '오류 풀이: ' + r.fb);
  assert(await page.getAttribute('#errMark', 'data-line') === '5', '오류 줄: ' + await page.getAttribute('#errMark', 'data-line'));
  r = await runCode(page, '#include <stdio.h>\n\nint main() {\n  int x = 3\n  printf("%d\\n", x);\n  return 0;\n}');
  assert(r.fb.includes('세미콜론'), '세미콜론 풀이: ' + r.fb);
  const syms = await page.$$eval('#symbolBar .sym', b => b.map(x => x.dataset.sym));
  assert(syms.includes(';') && syms.includes('&'), 'C 기호 줄: ' + syms.join(' '));
  assert(page.errors.length === 0, '콘솔 오류: ' + page.errors.join(' | '));
  await page.context().close();
});
check('C: 한 줄씩 보기(상자·조건 풀이·함수 카드·배열 칸), 무한 반복 중지 뒤 다시 실행', async () => {
  const page = await open(); await ready(page); await toLang(page, 'c');
  await startStep(page, '#include <stdio.h>\n\nint twice(int x) {\n  return x * 2;\n}\n\nint main() {\n  int a[3] = {1, 2, 3};\n  int total = 0;\n  int i;\n  for (i = 0; i < 3; i++) {\n    total = total + twice(a[i]);\n  }\n  printf("%d\\n", total);\n  return 0;\n}');
  for (let i = 0; i < 4; i++) await page.click('#stepNext');
  assert(await page.getAttribute('#lineMark', 'data-line') === '11', '지금 줄: ' + await page.getAttribute('#lineMark', 'data-line'));
  assert((await page.textContent('#condEval')).includes('0 < 3'), '조건 풀이: ' + await page.textContent('#condEval'));
  const cells = await page.$$eval('#varBoxes .box[data-name="a"] .cell .ci', c => c.map(x => x.textContent).join(' '));
  assert(cells === '[0] [1] [2]', '배열 칸 번호(C에는 [-1]이 없음): ' + cells);
  await page.click('#stepNext');
  assert(await page.$$eval('#varBoxes .frame', f => f.length) === 2, '함수 카드가 쌓이지 않음');
  assert((await page.textContent('#stepSay')).includes('twice'), '말풍선: ' + await page.textContent('#stepSay'));
  await page.$eval('#stepSlider', e => { e.value = e.max; e.dispatchEvent(new Event('input')); });
  assert((await page.textContent('#stepOut')).trim() === '12', '끝 출력: ' + await page.textContent('#stepOut'));
  assert((await page.textContent('#varBoxes .box[data-name="total"] .val')) === '12', 'total 상자');
  await page.click('#stepExit');
  await startStep(page, '#include <stdlib.h>\nint main() {\n  int *p = malloc(4);\n  return 0;\n}');
  assert((await page.textContent('#errBox')).includes('한 줄씩 보기로는 볼 수 없는'), '모르는 문법 안내: ' + await page.textContent('#errBox'));
  await page.click('#stepExit');
  await startStep(page, '#include <stdio.h>\nint main() {\n  int x = 1\n  return 0;\n}');
  assert((await page.textContent('#errBox')).includes('세미콜론'), '문법 오류는 picoc 풀이: ' + await page.textContent('#errBox'));
  await page.click('#stepExit');
  await page.fill('#editor', '#include <stdio.h>\n\nint main() {\n  int i = 0;\n  while (1) {\n    i++;\n  }\n  return 0;\n}');
  await page.click('#runBtn');
  await page.waitForTimeout(1200);
  await page.click('#stopBtn');
  await page.waitForFunction(() => document.getElementById('runState').textContent === '멈춤', null, { timeout: 15000 });
  await ready(page);
  const r = await runCode(page, '#include <stdio.h>\n\nint main() {\n  printf("%d\\n", 1 + 1);\n  return 0;\n}');
  assert(r.out.trim() === '2', '다시 실행: ' + r.out);
  await page.context().close();
});
check('C 과정: 모든 실습의 정답이 모든 검사 사례를 통과', async () => {
  const page = await open();
  const bad = await courseSolutions(page, './js/courses/c.js', './js/runtime/c.js', 'createCRunner');
  assert(bad.length === 0, bad.join(' / '));
  await page.context().close();
});

// ---------- MATLAB: 실행 대신 모범 답안과 비교 ----------
async function toMatlab(page) {
  await page.selectOption('#langSel', 'm');
  await page.waitForFunction(() => document.getElementById('guide').dataset.lesson?.startsWith('m-'));
}
check('MATLAB: 실행 단추 대신 비교 단추, 읽기 실습은 예상 결과가 처음부터 보임', async () => {
  const page = await open(); await ready(page);
  await toMatlab(page);
  assert((await page.textContent('#filename')) === 'u1-01.m', '파일 이름: ' + await page.textContent('#filename'));
  for (const id of ['#runBtn', '#stopBtn', '#stepBtn', '#stdin']) assert(await page.isHidden(id), id + ' 가 보임');
  assert(await page.isVisible('#cmpBtn'), '비교 단추가 안 보임');
  assert((await page.textContent('#runState')) === '예상 결과', '상태: ' + await page.textContent('#runState'));
  assert((await page.textContent('#out')).trim() === '안녕하세요!', '예상 결과: ' + await page.textContent('#out'));
  assert(await page.isHidden('#selfDone'), '비교 전에 완료 단추가 보임');
  const syms = await page.$$eval('#symbolBar .sym', b => b.map(x => x.dataset.sym));
  assert(syms.includes(';') && syms.includes("'") && syms.includes('end'), 'MATLAB 기호 줄: ' + syms.join(' '));
  assert(page.errors.length === 0, '콘솔 오류: ' + page.errors.join(' | '));
  await page.context().close();
});
check('MATLAB: 고치기 실습은 비교 뒤에 예상 결과·다른 줄·스스로 완료', async () => {
  const page = await open(); await ready(page);
  await toMatlab(page);
  await page.click('#mapBtn');
  await page.click('#unitMap [data-lesson="m-u4-03"]');
  await page.waitForFunction(() => document.getElementById('guide').dataset.lesson === 'm-u4-03');
  assert(!(await page.textContent('#out')).includes('5050'), '비교 전에 예상 결과가 보임');
  await page.click('#cmpBtn');
  assert((await page.textContent('#cmpVerdict')).includes('1개'), '다른 줄 안내: ' + await page.textContent('#cmpVerdict'));
  assert((await page.$$('#diff .cmp-table tr.bad')).length === 1, '노란 줄 수');
  assert((await page.textContent('#out')).includes('합계: 5050'), '비교 뒤 예상 결과: ' + await page.textContent('#out'));
  const code = await page.inputValue('#editor');
  await page.fill('#editor', code.replace('1:10', '1:100'));
  await page.keyboard.press('Control+Enter');
  assert((await page.textContent('#cmpVerdict')).includes('같아요'), '같을 때 안내: ' + await page.textContent('#cmpVerdict'));
  await page.click('#selfDone');
  assert((await page.textContent('#position')).includes('✓'), '완료 표시 없음');
  assert(await page.isVisible('#diff .cmp-table'), '완료 뒤에도 비교 표가 남아야 함');
  assert(await page.isVisible('#passNext'), '축하 카드의 다음 실습 단추');
  await page.click('#checkBtn');
  const heads = await page.$$eval('.check-lang h3', h => h.map(x => x.textContent));
  assert(heads.some(h => h.includes('MATLAB') && h.includes('자기 확인')), '확인 화면 표시: ' + heads.join(' / '));
  assert(page.errors.length === 0, '콘솔 오류: ' + page.errors.join(' | '));
  await page.context().close();
});
check('MATLAB: 빈칸이 남으면 비교하지 않음, 입력 실습은 입력 예를 보여 줌, Python 으로 돌아오면 실행 단추', async () => {
  const page = await open(); await ready(page);
  await toMatlab(page);
  await page.click('#mapBtn');
  await page.click('#unitMap [data-lesson="m-u1-04"]');
  await page.click('#cmpBtn');
  assert((await page.textContent('#feedback')).includes('빈칸'), '빈칸 안내: ' + await page.textContent('#feedback'));
  assert(await page.isHidden('#selfDone'), '빈칸인데 완료 단추가 보임');
  await page.click('#mapBtn');
  await page.click('#unitMap [data-lesson="m-u2-05"]');
  await page.click('#cmpBtn');
  assert((await page.textContent('#runState')).includes('입력 예: 15'), '입력 예: ' + await page.textContent('#runState'));
  await page.selectOption('#langSel', 'py');
  await page.waitForFunction(() => document.getElementById('guide').dataset.lesson?.startsWith('py-'));
  await ready(page);
  assert(await page.isVisible('#runBtn') && await page.isHidden('#cmpBtn'), 'Python 화면에 실행 단추가 돌아오지 않음');
  await page.context().close();
});

// ---------- 고도화 5 조각 5: AI 선생님 (진짜 AI 대신 가짜 서버 응답) ----------
async function fakeTeacher(page, opts = {}) {
  const sent = [];
  await page.route('**/api/ai-teacher', async route => {
    const b = JSON.parse(route.request().postData()); sent.push(b);
    let res = { ok: true, text: 'range 의 끝 숫자는 들어가지 않아요. 끝값을 확인해 볼까요?', left: 9 - sent.filter(x => x.mode !== 'check').length + 1, hidden: false };
    if (b.mode === 'check') res = b.pass === '사과나무' ? { ok: true } : { ok: false, why: 'pass' };
    if (b.mode !== 'check' && opts.limit && sent.filter(x => x.mode !== 'check').length > opts.limit) res = { ok: false, why: 'person', limit: opts.limit };
    await route.fulfill({ status: res.ok ? 200 : 401, contentType: 'application/json', body: JSON.stringify(res) });
  });
  return sent;
}
check('AI 선생님: 암호 전에는 잠김, 맞는 암호 뒤 과제·코드·결과를 보내고 대답을 보여 줌', async () => {
  const page = await open(); const sent = await fakeTeacher(page); await ready(page);
  assert(await page.isVisible('#aiBox') && await page.isVisible('#aiPass'), 'AI 칸·암호 칸이 안 보임');
  assert(await page.isDisabled('#aiBox [data-mode=why]'), '암호 전에 단추가 켜짐');
  await page.fill('#aiPass', '틀린암호'); await page.click('#aiPassRow button');
  await page.waitForFunction(() => document.getElementById('aiAnswer').textContent.includes('암호가 맞지'));
  await page.fill('#aiPass', '사과나무'); await page.click('#aiPassRow button');
  await page.waitForSelector('#aiPassRow', { state: 'hidden' });
  await runCode(page, 'total = 0\nfor i in range(1, 5):\n    total = total + i\nprint(total)');
  await page.click('#aiBox [data-mode=why]');
  await page.waitForFunction(() => document.getElementById('aiAnswer').textContent.includes('끝값'));
  const b = sent.at(-1);
  assert(b.mode === 'why' && b.lang === 'Python' && b.code.includes('range(1, 5)') && b.output.includes('10') && /^[a-f0-9]{24}$/.test(b.who), '보낸 것: ' + JSON.stringify(b).slice(0, 300));
  assert(!('name' in b), '이름을 보냄');
  assert((await page.textContent('#aiLeft')).includes('9번'), '남은 횟수: ' + await page.textContent('#aiLeft'));
  assert(await page.isEnabled('#aiBox [data-mode=easier]'), '더 쉽게 단추가 안 켜짐');
  await Promise.all([page.waitForResponse('**/api/ai-teacher'), page.click('#aiBox [data-mode=easier]')]);
  assert(sent.at(-1).prev.includes('끝값'), '앞 설명을 안 보냄');
  // 오류 원문도 보낸다
  await runCode(page, 'print("2" + 3)');
  await page.fill('#aiQuestion', '왜 안 돼요?');
  await Promise.all([page.waitForResponse('**/api/ai-teacher'), page.click('.ai-ask button')]);
  assert(sent.at(-1).mode === 'ask' && sent.at(-1).error.includes('TypeError') && sent.at(-1).question === '왜 안 돼요?', '질문·오류: ' + JSON.stringify(sent.at(-1)).slice(0, 300));
  // 다른 실습으로 가도 암호는 기억
  await page.click('.step-nav button:last-child');
  assert(await page.isHidden('#aiPassRow') && await page.isEnabled('#aiBox [data-mode=hint]'), '다음 실습에서 다시 잠김');
  page.errors = page.errors.filter(e => !e.includes('401')); // 틀린 암호에 대한 거절은 예상한 것
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});
check('AI 선생님: 하루 한도·인터넷 끊김 안내, 사용법 연습에는 없음', async () => {
  const page = await open(); await fakeTeacher(page, { limit: 1 }); await ready(page);
  await page.evaluate(() => localStorage.setItem('coding-lab-ai-pass', '사과나무')); await page.reload(); await ready(page);
  await page.click('#aiBox [data-mode=hint]'); await page.waitForFunction(() => document.getElementById('aiAnswer').dataset.kind === 'answer');
  await page.click('#aiBox [data-mode=hint]'); await page.waitForFunction(() => document.getElementById('aiAnswer').textContent.includes('오늘 질문을 다 썼어요'));
  await page.context().setOffline(true); await page.waitForTimeout(200);
  assert((await page.textContent('#aiAnswer')).includes('인터넷') && await page.isDisabled('#aiBox [data-mode=why]'), '오프라인 안내');
  await page.context().setOffline(false); await page.waitForTimeout(200);
  assert(await page.isEnabled('#aiBox [data-mode=why]'), '다시 연결돼도 꺼져 있음');
  await page.click('#helpBtn'); await page.waitForTimeout(400);
  assert(await page.locator('#aiBox').count() === 0, '사용법 연습에 AI 칸이 있음');
  await page.context().close();
});
check('AI 선생님: 3D 실습 판에서도 보이고 누를 수 있음', async () => {
  const page = await openWork3d();
  const hit = await page.evaluate(() => { const r = document.getElementById('aiPass').getBoundingClientRect(); return r.width > 50 && document.elementFromPoint(r.left + 10, r.top + r.height / 2)?.id; });
  assert(hit === 'aiPass', 'AI 암호 칸 자리에 있는 것: ' + hit);
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.done();
});

// ---------- 고도화 5 조각 6: 오늘의 복습 ----------
// 날짜가 지난 복습 둘(Python 마지막 복습, R 첫 복습)을 넣어 둔 진도
const SEED = { app: 'coding-lab', v: 2, name: '', done: { py: { 'py-u4-03': 1 }, r: { 'r-u5-02': 1 } }, drafts: { py: { 'py-u4-03': '# 맞힌 코드' } }, last: {},
  review: { py: { 'py-u4-03': { miss: 0, saw: false, stage: 2, due: 0, why: 'miss' } }, r: { 'r-u5-02': { miss: 0, saw: true, stage: 1, due: 0, why: 'saw' } } }, rdrafts: {}, rday: { day: '', n: 0 } };
const seed = async page => { await page.evaluate(s => localStorage.setItem('coding-lab-v2', JSON.stringify(s)), SEED); await page.reload(); };
const saved = page => page.evaluate(() => JSON.parse(localStorage.getItem('coding-lab-v2')));
check('복습: 개수 표시 → 목록 → 처음 코드로 다시 풀기 → 다음 복습(다른 언어)으로', async () => {
  const page = await open({ home: true }); await seed(page);
  assert(await page.isVisible('#reviewHome') && (await page.textContent('#reviewHome')).includes('2개'), '첫 화면 복습 단추');
  assert((await page.textContent('#reviewCount')) === '2', '메뉴 개수: ' + await page.textContent('#reviewCount'));
  await page.click('#reviewHome'); await page.waitForSelector('#reviewPanel[open] .rv-row');
  const rows = await page.$$eval('#reviewPanel .rv-row', r => r.map(x => x.textContent));
  assert(rows.length === 2 && rows[0].includes('Python') && rows[0].includes('마지막 복습') && rows[1].includes('정답을 보고 푼'), '목록: ' + rows.join(' / '));
  assert(await page.locator('.rv-plan span').count() === 7, '7일 칸');
  await page.click('#reviewPanel .rv-go[data-id="py-u4-03"]');
  await page.waitForSelector('#reviewBar'); await ready(page);
  assert(!(await page.inputValue('#editor')).includes('맞힌 코드') && (await page.inputValue('#editor')).includes('range(1, 100)'), '처음 코드가 아님');
  await page.fill('#editor', 'total = 0\nfor i in range(1, 101):\n    total = total + i\nprint(total)');
  await page.click('#runBtn'); await page.waitForSelector('.review-note', { timeout: 60000 });
  assert((await page.textContent('.review-note')).includes('완전히 익혔어요'), '맞힘 말: ' + await page.textContent('.review-note'));
  assert((await page.textContent('#passNext')).includes('다음 복습') && (await page.textContent('#reviewCount')) === '1', '다음 복습 단추·개수');
  let s = await saved(page);
  assert(!s.review.py['py-u4-03'] && s.drafts.py['py-u4-03'] === '# 맞힌 코드' && s.rday.n === 1, '저장: ' + JSON.stringify(s.review) + JSON.stringify(s.rday));
  await page.click('#passNext');
  await page.waitForFunction(() => document.getElementById('guide').dataset.lesson === 'r-u5-02');
  assert(await page.inputValue('#langSel') === 'r' && await page.isVisible('#reviewBar'), 'R 복습으로 안 넘어감');
  // 복습 중에 쓴 코드는 따로, 그냥 열면 복습 띠 없음
  await page.fill('#editor', '# 복습 중'); s = await saved(page);
  assert(s.rdrafts.r['r-u5-02'] === '# 복습 중' && !s.drafts.r?.['r-u5-02'], '복습 코드 저장 자리');
  await page.click('.step-nav button:first-child'); await page.click('.step-nav button:last-child');
  assert(await page.locator('#reviewBar').count() === 0, '그냥 연 실습에 복습 띠');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});
check('복습: 세 번 틀린 뒤 맞히면 3일 뒤로 잡힘, 오늘 몫이 없으면 다음 날짜를 알려 줌', async () => {
  const page = await open(); await ready(page);
  await page.click('#mapBtn'); await page.click('#unitMap [data-lesson="py-u1-05"]'); await ready(page);
  for (let i = 0; i < 3; i++) { await page.click('#runBtn'); await page.waitForFunction(() => document.getElementById('runState').textContent === '실행 완료' && document.getElementById('feedback').textContent); await page.fill('#stdin', String(i)); }
  await page.fill('#editor', 'print(2 + 3)'); await page.click('#runBtn'); await page.waitForSelector('.review-note', { timeout: 60000 });
  assert((await page.textContent('.review-note')).includes('다시 만나요'), '맞힘 말: ' + await page.textContent('.review-note'));
  const r = (await saved(page)).review.py['py-u1-05'];
  const want = new Date(); want.setHours(0, 0, 0, 0); want.setDate(want.getDate() + 3);
  assert(r.stage === 1 && r.due === want.getTime(), '저장: ' + JSON.stringify(r));
  assert(await page.isHidden('#reviewCount'), '오늘 개수가 보임');
  await page.click('#reviewBtn'); await page.waitForSelector('#reviewPanel[open]');
  const t = await page.textContent('#reviewList');
  assert(t.includes('오늘 복습할 실습이 없어요') && t.includes('다음 복습:') && t.includes('1개'), '빈 목록: ' + t);
  await page.context().close();
});
check('복습: 3D 복습 방에서 카드를 눌러 풀기', async () => {
  const page = await open3d({ mode: 'lite', calm: true, size: WIDE }); await on3d(page); await seed(page); await on3d(page);
  await page.click('#reviewBtn'); await page.waitForFunction(() => document.body.classList.contains('room-review'));
  await page.waitForTimeout(1200);
  const cards = await page.locator('.rv-card .rv-go').count();
  const hit = await page.evaluate(() => { const b = document.querySelector('.rv-card .rv-go'), r = b.getBoundingClientRect(); return document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.closest('.rv-go') === b; });
  assert(cards === 2 && hit, `카드 ${cards}장, 누를 수 있음 ${hit}`);
  assert(await page.isVisible('.sheet3d #reviewList .rv-row'), '옆 판에 목록이 없음');
  await page.click('.rv-card .rv-go');
  await page.waitForFunction(() => document.body.classList.contains('view-work') && !document.body.classList.contains('in-room'));
  await page.waitForSelector('#reviewBar');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.done();
});

check('복습: 메뉴 단추가 늘어도 어느 폭에서나 가로로 넘치지 않음', async () => {
  for (const width of [360, 390, 480, 720, 820, 1000, 1100, 1200, 1280, 1366]) for (const home of [false, true]) {
    const page = await open({ home, viewport: { width, height: 800 } });
    const w = await page.evaluate(() => document.documentElement.scrollWidth);
    assert(w <= width, `${width}px ${home ? '첫' : '실습'} 화면 가로 폭: ${w}`);
    await page.context().close();
  }
});

// ---------- 고도화 5 조각 7: 자유 실습장 ----------
const freeMsg = page => page.textContent('#freeMsg');
check('자유 실습장: hello 실행 → 새 파일·이름 바꾸기·복사·지우기(확인) → 새로 고쳐도 그대로', async () => {
  const page = await open(); await ready(page);
  await page.click('#freeBtn'); await page.waitForSelector('#freePanel');
  assert(page.url().endsWith('#free') && (await page.textContent('#filename')) === 'hello.py', '주소·파일: ' + page.url() + ' ' + await page.textContent('#filename'));
  assert((await page.textContent('#route')).includes('자유 실습장') && await page.isHidden('#reset') && await page.isHidden('#toFree'), '실습용 단추가 남음');
  await ready(page); await page.click('#runBtn');
  await page.waitForFunction(() => document.getElementById('runState').textContent === '실행 완료');
  assert((await page.textContent('#out')).trim() === '안녕하세요!' && await page.locator('#passNext').count() === 0, '실행 결과·채점');
  // 새 파일(입력칸도 씀)
  await page.click('.free-new'); await page.fill('#freeName', '별찍기.py'); await page.click('.free-ask .go');
  await page.waitForFunction(() => document.getElementById('filename').textContent === '별찍기.py');
  const r = await runCode(page, 'n = int(input())\nfor i in range(n):\n    print("*" * (i + 1))', '3');
  assert(r.out.trim() === '*\n**\n***' && r.state === '실행 완료', '별찍기: ' + r.out);
  // 같은 이름은 거절, 이름 바꾸기
  await page.click('.free-new'); await page.fill('#freeName', 'hello'); await page.click('.free-ask .go');
  assert((await freeMsg(page)).includes('같은 이름'), '같은 이름 안내: ' + await freeMsg(page));
  await page.click('.free-ask button:not(.go)');
  await page.click('.free-rename'); await page.fill('#freeName', '삼각형'); await page.click('.free-ask .go');
  await page.waitForFunction(() => document.getElementById('filename').textContent === '삼각형.py');
  // 복사 → 지우기(그만두기 먼저)
  await page.click('.free-copy'); await page.waitForFunction(() => document.getElementById('filename').textContent === '삼각형 복사본.py');
  assert((await page.inputValue('#editor')).includes('"*" * (i + 1)'), '복사본 내용');
  await page.click('.free-del'); assert((await page.textContent('.free-ask.danger')).includes('되돌릴 수 없어요'), '지우기 확인 없음');
  await page.click('.free-ask.danger button:not(.free-del-yes)'); assert(await page.locator('.free-file').count() === 3, '그만두기인데 지워짐');
  await page.click('.free-del'); await page.click('.free-del-yes');
  await page.waitForFunction(() => document.querySelectorAll('.free-file').length === 2);
  // 새로 고쳐도 자유 실습장, 마지막 파일
  await page.reload(); await page.waitForSelector('#freePanel');
  assert((await page.textContent('.free-file[aria-pressed=true]')).includes('삼각형') || (await page.textContent('#filename')).endsWith('.py'), '새로 고친 뒤 파일');
  const names = await page.$$eval('.free-file .free-name', e => e.map(x => x.textContent));
  assert(names.includes('삼각형.py') && names.includes('hello.py'), '목록: ' + names);
  // 다른 언어 탭, MATLAB 은 꺼짐
  await page.click('.free-tab[data-lang=c]'); await page.waitForFunction(() => document.getElementById('filename').textContent === 'hello.c');
  assert((await page.inputValue('#editor')).includes('printf') && await page.isDisabled('.free-tab.off'), 'C 탭·MATLAB');
  // 학습 지도에서 실습을 고르면 자유 실습장에서 나옴
  await page.click('#mapBtn'); await page.click('#unitMap [data-lesson="py-u1-02"]');
  await page.waitForFunction(() => location.hash === '#work' && !document.getElementById('freePanel'));
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});
check('자유 실습장: 실습 코드를 가져가고, 한 줄씩 보기도 됨', async () => {
  const page = await open(); await ready(page);
  await page.click('#mapBtn'); await page.click('#unitMap [data-lesson="py-u1-05"]');
  await page.fill('#editor', 'print(2 + 3)\nx = 10\nprint(x * 2)');
  await page.click('#toFree'); await page.waitForSelector('#freePanel');
  assert((await page.textContent('#filename')) === '글자 2와 수 2는 달라요.py', '파일 이름: ' + await page.textContent('#filename'));
  assert((await page.inputValue('#editor')).includes('x * 2') && (await freeMsg(page)).includes('가져왔어요'), '가져온 내용·안내');
  await ready(page); await page.click('#stepBtn'); await page.waitForSelector('#stepPanel:not([hidden])');
  for (let i = 0; i < 2; i++) await page.click('#stepNext');
  assert((await page.textContent('#varBoxes .box[data-name=x] .val')) === '10', 'x 상자');
  await page.click('#stepExit');
  // 원래 실습 코드는 그대로
  await page.goBack(); await page.waitForFunction(() => location.hash === '#work' && document.getElementById('guide').dataset.lesson === 'py-u1-05');
  assert((await page.inputValue('#editor')).includes('x * 2'), '실습 코드가 사라짐');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});
// 보이는 글자마다 실제 바탕색을 찾아 대비(밝기 차이 비율)를 잰다. 3.0 아래인 곳을 돌려준다(바탕을 못 찾으면 건너뜀)
const lowContrast = page => page.evaluate(() => {
  const rgb = s => { const m = s.match(/[\d.]+/g); return m ? m.map(Number) : null; };
  const lum = ([r, g, b]) => { const f = v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
  const bgOf = el => { for (let e = el; e; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.backgroundImage.includes('gradient')) { const m = cs.backgroundImage.match(/rgba?\([^)]+\)/); if (m) return rgb(m[0]); } const c = rgb(cs.backgroundColor); if (c && (c[3] === undefined || c[3] > .5)) return c; if (e.id === 'stage3d') return null; } return null; };
  const bad = [];
  for (const el of document.querySelectorAll('body *')) {
    const own = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    if (!own || el.closest('svg,[hidden],#stage3d canvas')) continue;
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    if (!r.width || !r.height || cs.visibility === 'hidden' || +cs.opacity < .5 || r.bottom < 0 || r.top > innerHeight) continue;
    const fg = rgb(cs.color), bg = bgOf(el); if (!fg || !bg) continue;
    const [a, b] = [lum(fg), lum(bg)].sort((x, y) => y - x), ratio = (a + .05) / (b + .05);
    if (ratio < 3 && !el.disabled && !el.closest(':disabled')) bad.push(`${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}.${[...el.classList].join('.')} 「${el.textContent.trim().slice(0, 14)}」 ${ratio.toFixed(1)}`);
  }
  return bad;
});
check('단원 그림: 학습 지도·확인 화면에 12단원 모두 그림이 있음', async () => {
  const page = await open(); await ready(page);
  await page.click('#mapBtn');
  assert((await page.$$('#unitMap .unit-h svg.unit-art')).length === 12, '지도 그림 수');
  await page.keyboard.press('Escape'); await page.click('#checkBtn');
  assert((await page.$$('#checkBody .check-row svg.unit-art')).length === 12 * 4, '확인 화면 그림 수(네 언어)');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});
check('화면 밝기: 어둡게 고르면 기억하고, 자동은 컴퓨터 설정을 따르며, 글자가 모두 잘 읽힘', async () => {
  const page = await open(); await ready(page);
  assert(await page.evaluate(() => document.documentElement.dataset.theme) === 'light', '처음은 밝게');
  await page.selectOption('#themeSel', 'dark');
  assert(await page.evaluate(() => document.documentElement.dataset.theme) === 'dark', '어둡게 안 바뀜');
  await page.reload(); await ready(page);
  assert(await page.evaluate(() => document.documentElement.dataset.theme) === 'dark' && await page.inputValue('#themeSel') === 'dark', '다시 열면 기억 못 함');
  const bad = [];
  await page.fill('#editor', 'total = 0\nfor i in range(1, 4):\n    total = total + i\nprint("합계:", total)\nprint(nope)');
  await page.click('#runBtn'); await page.waitForFunction(() => /완료|오류/.test(document.getElementById('runState').textContent));
  bad.push(...await lowContrast(page));
  await page.click('#mapBtn'); bad.push(...await lowContrast(page)); await page.keyboard.press('Escape');
  await page.click('#checkBtn'); bad.push(...await lowContrast(page)); await page.keyboard.press('Escape');
  await page.click('#freeBtn'); await page.waitForSelector('#freePanel'); bad.push(...await lowContrast(page));
  await page.click('#homeLink'); bad.push(...await lowContrast(page));
  assert(bad.length === 0, '잘 안 읽히는 글자: ' + [...new Set(bad)].join(' / '));
  await page.selectOption('#themeSel', 'auto');
  await page.emulateMedia({ colorScheme: 'dark' }); await page.waitForTimeout(100);
  assert(await page.evaluate(() => document.documentElement.dataset.theme) === 'dark', '자동인데 컴퓨터 설정(어둡게)을 안 따름');
  await page.emulateMedia({ colorScheme: 'light' }); await page.waitForTimeout(100);
  assert(await page.evaluate(() => document.documentElement.dataset.theme) === 'light', '자동인데 밝게로 안 돌아옴');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});
check('설계도: ⊕로 상자 넣기·고치기·지우기 → 코드 뼈대 새 파일 → 파일마다 따로 저장(실습 화면엔 탭 없음)', async () => {
  const page = await open(); await ready(page);
  assert(await page.isHidden('#designTab'), '실습 화면에 설계도 탭이 보임');
  await page.click('#freeBtn'); await page.waitForSelector('#freePanel');
  await page.click('#designTab'); await page.waitForSelector('#designView .plus');
  const put = async (slot, kind, text) => {
    await page.click(`#designView .plus[data-slot="${slot}"]`); await page.click(`.design-kinds [data-kind="${kind}"]`);
    await page.fill('#designText', text); await page.click('#designEdit .go');
    await page.waitForFunction(() => document.getElementById('designEdit').hidden);
  };
  await put('m:0', 'do', 'total = 0');
  await put('m:1', 'loop', 'for s in [90, 75]');
  await put('m.1b:0', 'if', 's >= 80');
  await put('m.1b.0t:0', 'io', '합격 알리기');
  await put('m:2', 'io', 'print(total)');
  assert((await page.$$('#designView .fn[data-lines]')).length === 5, '상자 수');
  await page.click('#designView .fn[data-lines="5"]'); await page.fill('#designText', 'print("끝", total)'); await page.click('#designEdit .go');
  assert((await page.textContent('#designView')).includes('print("끝", total)'), '고치기');
  // 안에 상자가 든 반복을 지울 때는 한 번 더 묻는다
  await page.click('#designView .fn[data-lines="2"]'); await page.click('.design-del');
  assert((await page.textContent('#designMsg')).includes('2개도 함께'), '두 번 묻기: ' + await page.textContent('#designMsg'));
  await page.click('#designEdit button:last-child');
  await page.reload(); await ready(page); await page.click('#designTab'); await page.waitForSelector('#designView .fn[data-lines="5"]');
  await page.click('#designCode');
  await page.waitForFunction(() => document.getElementById('filename').textContent === 'hello-뼈대.py');
  const code = await page.inputValue('#editor');
  assert(code.includes('for s in [90, 75]:') && code.includes('    if s >= 80:') && code.includes('print("합격 알리기")'), '뼈대: ' + code);
  assert(await page.isVisible('#out') && (await page.textContent('#feedback')).includes('뼈대'), '결과 탭·안내');
  await page.click('#designTab'); await page.waitForSelector('#designView .plus');
  assert((await page.$$('#designView .fn[data-lines]')).length === 0, '새 파일의 설계도는 비어 있어야 함');
  await page.click('#runBtn'); await page.waitForFunction(() => document.getElementById('runState').textContent === '실행 완료', null, { timeout: 90000 });
  assert((await page.textContent('#out')).includes('끝 0'), '뼈대 실행: ' + await page.textContent('#out'));
  await page.click('#designTab');
  const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 8000 }).catch(async e => { throw new Error('저장 안 됨: ' + await page.textContent('#designMsg') + ' | ' + page.errors.join(' | ')); }), page.click('#designPng')]);
  assert(dl.suggestedFilename() === 'hello-뼈대-설계도.png', 'PNG 이름');
  await page.click('#mapBtn'); await page.click('#unitMap [data-lesson="py-u1-05"]');
  assert(await page.isHidden('#designTab') && await page.isVisible('#out'), '실습으로 돌아오면 결과 탭');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});
check('자유 실습장: 3D 실습 방의 판에서도 파일을 고를 수 있음', async () => {
  const page = await openWork3d();
  await page.click('#freeBtn'); await page.waitForSelector('#freePanel');
  await page.click('.free-new'); await page.fill('#freeName', '삼디'); await page.click('.free-ask .go');
  const hit = await page.evaluate(() => { const b = document.querySelector('.free-file[aria-pressed=true]'), r = b.getBoundingClientRect(); return document.elementFromPoint(r.left + 20, r.top + r.height / 2)?.closest('.free-file') === b; });
  assert(hit && (await page.textContent('#filename')) === '삼디.py', '3D 판에서 파일 단추를 못 누름');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.done();
});

// ---------- 고도화 5 조각 8: 순서도 ----------
const FLOW_CODE = 'total = 0\nfor s in [90, 75]:\n    if s >= 80:\n        print(s, "합격")\n    else:\n        print(s, "다시")\n    total = total + s\nprint(total)';
check('순서도: 탭을 누르면 그려지고, 고치면 다시 그려지고, 상자를 누르면 그 줄을 고르고, 실행하면 결과로 돌아감', async () => {
  const page = await open(); await ready(page);
  await page.fill('#editor', FLOW_CODE);
  await page.click('#flowTab'); await page.waitForSelector('#flowView .flow-svg');
  assert(await page.isHidden('#out') && await page.isVisible('#flowPane'), '결과 칸이 안 바뀜');
  assert(await page.locator('#flowView .fn[data-lines]').count() === 7, '상자 수: ' + await page.locator('#flowView .fn[data-lines]').count());
  assert((await page.textContent('#flowView')).includes('다 꺼냈으면'), '반복 나가는 길 글자');
  // 고치면 다시 그림
  await page.focus('#editor'); await page.keyboard.press('Control+End'); await page.keyboard.type('\nprint("끝")');
  await page.waitForFunction(() => document.querySelectorAll('#flowView .fn[data-lines]').length === 8);
  // 상자 → 줄 고르기
  await page.click('#flowView .fn.ask[data-lines="3"]');
  const sel = await page.evaluate(() => { const e = document.getElementById('editor'); return e.value.slice(e.selectionStart, e.selectionEnd); });
  assert(sel === '    if s >= 80:', '고른 줄: ' + JSON.stringify(sel));
  assert((await page.textContent('#flowMsg')).includes('3번째 줄'), '안내: ' + await page.textContent('#flowMsg'));
  // 크게 보기
  await page.click('#flowBig'); await page.waitForSelector('#flowDialog[open] .flow-svg');
  await page.click('#flowDialog .fn[data-lines="1"]'); await page.waitForFunction(() => !document.getElementById('flowDialog').open);
  // 실행하면 결과 칸으로
  await page.click('#runBtn'); await page.waitForFunction(() => document.getElementById('runState').textContent === '실행 완료' || document.getElementById('runState').textContent === '정답');
  assert(await page.isVisible('#out') && await page.isHidden('#flowPane') && (await page.getAttribute('#outTab', 'aria-selected')) === 'true', '결과 칸으로 안 돌아옴');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});
check('순서도: 한 줄씩 보기를 하면 지금 줄의 상자가 빛나고, 끝나면 「끝」이 빛남', async () => {
  const page = await open(); await ready(page);
  await page.fill('#editor', FLOW_CODE); await page.click('#flowTab'); await page.waitForSelector('#flowView .flow-svg');
  await page.click('#stepBtn'); await page.waitForSelector('#stepPanel:not([hidden]) #stepFlow:not([hidden]) .flow-svg');
  assert((await page.getAttribute('#stepFlowBtn', 'aria-pressed')) === 'true', '순서도 단추');
  for (const want of ['1', '2', '3']) {
    await page.click('#stepNext');
    const on = await page.$$eval('#stepFlow .fn.on', e => e.map(x => x.dataset.lines));
    assert(on.length === 1 && on[0] === want, `${want}번째 줄이어야 하는데 ${on}`);
  }
  await page.fill('#stepSlider', await page.getAttribute('#stepSlider', 'max')); await page.dispatchEvent('#stepSlider', 'input');
  await page.waitForFunction(() => document.querySelector('#stepFlow .fn.on')?.dataset.end === 'main');
  await page.click('#stepFlowBtn'); assert(await page.isHidden('#stepFlow'), '순서도 끄기');
  await page.click('#stepExit');
  assert(await page.locator('.flow-svg .fn.on').count() === 0, '나온 뒤에도 빛남');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});
check('순서도: 그림으로 저장하면 PNG 파일이 내려받아지고, 자유 실습장의 C 코드도 그림', async () => {
  const page = await open(); await ready(page);
  await page.click('#freeBtn'); await page.waitForSelector('#freePanel');
  await page.click('.free-tab[data-lang=c]'); await page.waitForFunction(() => document.getElementById('filename').textContent === 'hello.c');
  await page.click('#flowTab'); await page.waitForSelector('#flowView .flow-svg');
  assert((await page.textContent('#flowView')).includes('printf'), 'C 상자');
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#flowPng')]);
  assert(dl.suggestedFilename() === 'hello-순서도.png', '파일 이름: ' + dl.suggestedFilename());
  const buf = await readFile(await dl.path());
  assert(buf.length > 2000 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47, 'PNG 아님: ' + buf.length);
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});
check('순서도: 「지나간 길 보기」는 지나간 횟수를 칠하고 안 지나간 줄을 알려 주며, 고치면 지워짐', async () => {
  const page = await open(); await ready(page);
  await page.fill('#editor', FLOW_CODE.replace('[90, 75]', '[90, 85, 88]'));
  await page.click('#flowTab'); await page.waitForSelector('#flowView .flow-svg');
  await page.click('#flowHeat'); await page.waitForSelector('#flowView .flow-svg.heat');
  assert((await page.getAttribute('#flowHeat', 'aria-pressed')) === 'true' && (await page.textContent('#flowHeat')) === '흔적 지우기', '단추 상태');
  const cold = await page.$$eval('#flowView .fn.cold', e => e.map(x => x.dataset.lines));
  assert(cold.length === 1 && cold[0] === '6', '안 지나간 상자: ' + cold);
  const txt = await page.textContent('#flowView');
  assert(txt.includes('예 3번') && txt.includes('아니오 0번') && txt.includes('3번 돌았어요') && txt.includes('×3'), '글자: ' + txt.slice(0, 200));
  assert((await page.textContent('#flowMsg')).includes('6번째 줄') && (await page.textContent('#flowMsg')).includes('한 번도'), '안내: ' + await page.textContent('#flowMsg'));
  // 한 줄씩 보기에서는 지금까지 지나간 만큼만
  await page.click('#stepBtn'); await page.waitForSelector('#stepFlow:not([hidden]) .flow-svg');
  for (let i = 0; i < 4; i++) await page.click('#stepNext');
  const badges = await page.$$eval('#stepFlow .cnt text', e => e.map(x => x.textContent));
  assert(badges.includes('×1') && !badges.includes('×3'), '한 줄씩 보기 딱지: ' + badges);
  await page.click('#stepExit');
  // 고치면 흔적이 지워짐
  await page.focus('#editor'); await page.keyboard.press('Control+End'); await page.keyboard.type('\nprint(1)');
  await page.waitForFunction(() => !document.querySelector('#flowView .flow-svg.heat') && document.getElementById('flowHeat').getAttribute('aria-pressed') === 'false');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});
check('순서도: 3D 길로 보기 — 순서도 방에서 공이 한 줄씩 따라가고, 닫으면 실습으로 돌아옴(3D를 끄면 단추가 숨음)', async () => {
  const flat = await open(); await ready(flat);
  await flat.click('#flowTab'); assert(await flat.isHidden('#flowRoom'), '3D를 껐는데 단추가 보임'); await flat.context().close();
  const page = await openWork3d();
  await page.fill('#editor', FLOW_CODE); await page.click('#flowTab'); await page.waitForSelector('#flowView .flow-svg');
  await page.waitForFunction(() => document.getElementById('runBtn').dataset.ready === '1', null, { timeout: 90000 });
  await page.click('#flowRoom'); await page.waitForFunction(() => document.body.classList.contains('room-flow'));
  for (let i = 0; i < 4; i++) await page.click('#frNext');
  assert((await page.textContent('#frCount')).startsWith('4 /'), '단계: ' + await page.textContent('#frCount'));
  assert((await page.textContent('#frSay')).includes('4번째 줄'), '설명: ' + await page.textContent('#frSay'));
  assert((await page.textContent('#frVars')).includes('total = 0') && (await page.textContent('#frVars')).includes('s = 90'), '값: ' + await page.textContent('#frVars'));
  await page.fill('#frSlider', await page.getAttribute('#frSlider', 'max')); await page.dispatchEvent('#frSlider', 'input');
  assert((await page.textContent('#frOut')).includes('75 다시') && (await page.textContent('#frSay')).includes('끝났어요'), '끝: ' + await page.textContent('#frOut'));
  await page.click('.sheet3d [data-close]');
  await page.waitForFunction(() => !document.body.classList.contains('room-flow') && !!document.querySelector('#flowRoomPanel #frNext'));
  await page.waitForSelector('#flowView .flow-svg', { state: 'visible', timeout: 5000 });
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.done();
});
check('순서도: 3D 실습 방에서도 탭과 상자를 누를 수 있음', async () => {
  const page = await openWork3d();
  await page.fill('#editor', FLOW_CODE);
  await page.click('#flowTab'); await page.waitForSelector('#flowView .flow-svg');
  const hit = await page.evaluate(() => { const g = document.querySelector('#flowView .fn[data-lines="1"]'), r = g.getBoundingClientRect(); return r.width > 20 && document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.closest('.fn') === g; });
  assert(hit, '3D 판에서 상자가 안 보이거나 못 누름');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.done();
});

// ---------- 개념 카드(C-1) ----------
// 진짜 실행기가 있는 언어(Python·R·C)만 돌린다. MATLAB 은 실행기가 없어 단위 시험이 형식만 본다.
// C 카드는 main( 이 없으면 겉봉투로 감싼다. 줄 끝 빈칸은 견주지 않는다(R cat 의 끝 빈칸).
for (const [lang, name, rt, factory] of [['py', 'Python', 'python', 'createPythonRunner'], ['r', 'R', 'r', 'createRRunner'], ['c', 'C', 'c', 'createCRunner']]) {
  check(`개념 카드: 모든 ${name} 카드 코드를 진짜 ${name}(으)로 돌리면 적힌 결과와 같음`, async () => {
    const page = await open();
    const bad = await page.evaluate(async ([lang, rt, factory]) => {
      const mod = await import(`./js/runtime/${rt}.js`);
      const cards = (await import(`./js/concepts/${lang}.js`)).default, runner = mod[factory](), bad = [];
      const norm = t => t.split('\n').map(x => x.replace(/\s+$/, '')).join('\n').replace(/\s+$/, '');
      const wrap = c => lang === 'c' && !/\bmain\s*\(/.test(c) ? '#include <stdio.h>\n#include <string.h>\n#include <ctype.h>\n\nint main() {\n' + c + '\n  return 0;\n}' : c;
      for (const [u, list] of Object.entries(cards)) for (const c of list) {
        if (!c.code) continue;
        const r = await runner.run(wrap(c.code), c.stdin || []);
        if (!r.ok || norm(r.stdout) !== c.out) bad.push(`${u} 「${c.t}」 → ${JSON.stringify(r.stdout || r.error)}`);
      }
      return bad;
    }, [lang, rt, factory]);
    assert(bad.length === 0, bad.join(' / '));
    await page.context().close();
  });
}
check('개념 카드: 단원 첫 실습에서 한 번 저절로 열리고, 넘겨서 실습으로·단추·학습 지도에서 다시 열림', async () => {
  const page = await open({ cards: true }); await ready(page);
  await page.waitForSelector('#conceptPanel[open] .cc-card', { timeout: 8000 });
  assert((await page.textContent('#conceptTitle')).includes('1단원'), '제목: ' + await page.textContent('#conceptTitle'));
  await page.click('.cc-card .cc-flip'); await page.waitForFunction(() => document.querySelector('.cc-card').classList.contains('flip'));
  for (let k = 0; k < 3; k++) await page.click('#ccNext');
  assert((await page.textContent('#ccNext')).includes('실습'), '마지막 카드 단추: ' + await page.textContent('#ccNext'));
  await page.click('#ccNext'); await page.waitForFunction(() => !document.getElementById('conceptPanel').open);
  await page.reload(); await ready(page); await page.waitForTimeout(600);
  assert(!(await page.evaluate(() => document.getElementById('conceptPanel').open)), '두 번째에도 저절로 열림');
  await page.click('#cardsBtn'); await page.waitForSelector('#conceptPanel[open] .cc-card');
  await page.keyboard.press('ArrowRight'); assert((await page.textContent('.cc-card .cc-count')).startsWith('2 /'), '화살표 키로 안 넘어감');
  await page.click('#conceptPanel [data-close]');
  await page.click('#mapBtn'); await page.click('#unitMap .cc-map[data-unit="u4"]');
  await page.waitForSelector('#conceptPanel[open]'); assert((await page.textContent('#conceptTitle')).includes('4단원'), '지도에서 연 단원');
  await page.click('#ccNext'); await page.click('#ccNext'); await page.click('#ccNext'); await page.click('#ccNext');
  await page.waitForFunction(() => document.getElementById('filename').textContent.startsWith('u4-'));
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});
check('개념 카드: 3D 카드 방에서 넘기고 닫으면 창으로 돌아감', async () => {
  const page = await openWork3d();
  await page.click('#cardsBtn'); await page.waitForFunction(() => document.body.classList.contains('room-cards'));
  await page.click('.sheet3d #ccNext'); await page.click('.sheet3d #ccNext');
  assert((await page.textContent('.sheet3d .cc-count')).startsWith('3 /'), '3D 방에서 안 넘어감');
  await page.click('.sheet3d [data-close]');
  await page.waitForFunction(() => !document.body.classList.contains('room-cards') && !!document.querySelector('#conceptPanel #conceptBody'));
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.done();
});

// ---------- 개념 퀴즈(C-2) ----------
check('개념 퀴즈: 모든 문제를 진짜 실행기로 돌리면 정답 보기만 맞음(오답 보기·빈칸·오류 줄까지)', async () => {
  const page = await open();
  const res = await page.evaluate(async () => {
    const { QUIZ_LANGS } = await import('./js/quizzes/index.js'), { checkQuizzes } = await import('./js/quiz-check.js'), out = [];
    for (const l of QUIZ_LANGS) { const r = await checkQuizzes(l); out.push(...r.bad.map(b => l + ' ' + b)); }
    return out;
  });
  assert(res.length === 0, res.slice(0, 8).join(' / '));
  await page.context().close();
});
// 정답 번호(보기 순서): line 은 오류 줄의 보기 자리
const quizAnswers = page => page.evaluate(async () => {
  const all = (await import('./js/quizzes/py.js')).default, { lineChoices } = await import('./js/quiz-check.js');
  return Object.fromEntries(Object.entries(all).map(([u, l]) => [u, l.map(q => q.k === 'line' ? lineChoices(q.code).findIndex(x => x.n === q.bad) : q.ok)]));
});
check('개념 퀴즈: 안내 칸에서 열어 풀고(1개 틀림) 한 줄씩 보기·별·학습 지도·다음 날 복습까지', async () => {
  const page = await open(); await ready(page);
  await page.waitForSelector('#quizBtn'); const ans = (await quizAnswers(page)).u1;
  await page.click('#quizBtn'); await page.waitForSelector('#quizPanel[open] .qz-card');
  assert((await page.textContent('#quizTitle')).includes('1단원'), '제목: ' + await page.textContent('#quizTitle'));
  let stepped = false;
  for (let i = 0; i < ans.length; i++) {
    const picks = page.locator('#quizBody .qz-pick');
    const wrong = i === 0 ? (ans[0] + 1) % await picks.count() : ans[i];
    await picks.nth(wrong).click();
    await page.waitForSelector('#quizBody .qz-why');
    if (i === 0) {
      assert(await page.isVisible('#quizBody .qz-why.no'), '틀렸는데 틀림 풀이가 안 나옴');
      assert(await page.isVisible('#quizBody .qz-pick.ok'), '정답 보기 표시 없음');
      if (await page.isVisible('#quizBody .qz-step-btn')) {
        await page.click('#quizBody .qz-step-btn'); await page.waitForSelector('#quizBody .qz-steps .hl', { timeout: 30000 });
        await page.click('#quizBody .qz-steps .main'); stepped = true;
      }
    }
    await page.click('#qzNext');
  }
  assert(stepped, '첫 문제(결과 맞히기)에 한 줄씩 보기가 없음');
  await page.waitForSelector('#quizBody .qz-end');
  assert((await page.textContent('.qz-end-score')).includes('11문제'), '점수: ' + await page.textContent('.qz-end-score'));
  assert((await page.textContent('.qz-end-stars')).startsWith('★★☆'), '별: ' + await page.textContent('.qz-end-stars'));
  assert(await page.isVisible('#qzAgain'), '틀린 문제 다시 풀기 단추 없음');
  await page.click('#qzLeave'); await page.waitForFunction(() => !document.getElementById('quizPanel').open);
  assert((await page.textContent('#quizBtn')).includes('★★'), '안내 칸 단추에 별 없음');
  await page.click('#mapBtn'); assert((await page.textContent('#unitMap .qz-map[data-unit="u1"]')).includes('★★'), '학습 지도에 별 없음');
  await page.click('#mapPanel [data-close]');
  // 다음 날: 틀린 1문제가 오늘의 복습에
  await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('coding-lab-v2')); s.qreview.py.u1.due = 0; localStorage.setItem('coding-lab-v2', JSON.stringify(s)); });
  await page.reload(); await ready(page);
  assert(await page.textContent('#reviewCount') === '1', '복습 수: ' + await page.textContent('#reviewCount'));
  await page.click('#reviewBtn'); await page.click('#reviewList .rv-quiz .rv-go');
  await page.waitForSelector('#quizPanel[open] .qz-card');
  assert((await page.textContent('#quizBody .qz-count')).trim() === '1 / 1', '복습 문제 수');
  await page.locator('#quizBody .qz-pick').nth(ans[0]).click(); await page.click('#qzNext');
  await page.waitForSelector('#quizBody .qz-end');
  assert(!(await page.isVisible('.qz-end-stars')), '복습인데 별이 나옴');
  await page.click('#qzLeave');
  assert(await page.isHidden('#reviewCount'), '맞혔는데 복습에 남음');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});
check('개념 퀴즈: 카드 마지막 장의 단추로 열리고, 오류 줄 문제는 줄을 눌러 답함', async () => {
  const page = await open(); await ready(page); await page.waitForSelector('#quizBtn');
  const all = await quizAnswers(page);
  await page.click('#cardsBtn'); await page.waitForSelector('#conceptPanel[open] .cc-card');
  for (let k = 0; k < 3; k++) await page.click('#ccNext');
  assert(await page.isVisible('#ccQuiz'), '마지막 카드에 퀴즈 단추 없음');
  await page.click('#ccQuiz'); await page.waitForSelector('#quizPanel[open] .qz-card');
  const kinds = await page.evaluate(async () => (await import('./js/quizzes/py.js')).default.u1.map(q => q.k));
  const li = kinds.indexOf('line');
  for (let i = 0; i <= li; i++) { await page.locator('#quizBody .qz-pick').nth(all.u1[i]).click(); if (i < li) await page.click('#qzNext'); }
  assert(await page.isVisible('#quizBody .qz-ch.lines') && await page.isVisible('#quizBody .qz-fix'), '오류 줄 문제 모양·고친 줄 없음');
  assert(await page.isVisible('#quizBody .qz-why.ok'), '맞힌 표시 없음');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});
check('개념 퀴즈: 3D 퀴즈 방에서 풀면 카드가 옮겨 가고, 닫으면 창으로 돌아감', async () => {
  const page = await openWork3d();
  await page.waitForSelector('#quizBtn'); const ans = (await quizAnswers(page)).u1;
  await page.click('#quizBtn'); await page.waitForFunction(() => document.body.classList.contains('room-quiz'));
  await page.locator('.sheet3d .qz-pick').nth(ans[0]).click(); await page.click('.sheet3d #qzNext');
  assert((await page.textContent('.sheet3d .qz-count')).startsWith('2 /'), '3D 방에서 안 넘어감');
  await page.click('.sheet3d [data-close]');
  await page.waitForFunction(() => !document.body.classList.contains('room-quiz') && !!document.querySelector('#quizPanel #quizBody'));
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.done();
});

// ---------- 수학과 함께 코딩(C-3) ----------
for (const [f, rt, fn, name] of [['py', 'python', 'createPythonRunner', 'Python'], ['r', 'r', 'createRRunner', 'R'], ['c', 'c', 'createCRunner', 'C']]) {
  check('수학과 함께(' + name + '): 모든 실습의 정답이 모든 검사 사례를 통과', async () => {
    const page = await open();
    const bad = await courseSolutions(page, './js/courses/' + f + '-math.js', './js/runtime/' + rt + '.js', fn);
    assert(bad.length === 0, bad.join(' / '));
    await page.context().close();
  });
}
check('수학과 함께: ∑ 칸으로 열고 이름표·수학 칸·정답 뒤 「수학으로 확인」·지도 탭·새로고침 뒤 유지·기본 과정으로', async () => {
  const page = await open(); await ready(page);
  await page.waitForSelector('#partStop button'); await page.click('#partStop button');
  await page.waitForFunction(() => /^pym-/.test(document.getElementById('guide').dataset.lesson));
  const id = await page.getAttribute('#guide', 'data-lesson');
  assert(await page.isVisible('#guide .math-tags .mtag'), '학년·수학 단원 이름표 없음');
  assert(await page.isVisible('#guide .math-box'), '수학 칸 없음');
  assert((await page.textContent('#filename')).startsWith('n1-'), '파일 이름: ' + await page.textContent('#filename'));
  assert((await page.textContent('#partStop')).includes('기본 과정'), '수학 과정에서 길 끝 칸: ' + await page.textContent('#partStop'));
  const l = await page.evaluate(async i => (await import('./js/courses/py-math.js')).default.lessons.find(x => x.id === i), id);
  await page.fill('#editor', l.solution); await page.fill('#stdin', l.cases[0].stdin.join('\n'));
  await page.click('#runBtn'); await page.waitForSelector('#passNext', { timeout: 60000 });
  assert(await page.isVisible('#diff .math-check'), '정답 카드에 「수학으로 확인」 없음');
  await page.click('#mapBtn'); await page.waitForSelector('#mapPanel[open] #mapTabs .map-tab.on');
  assert((await page.textContent('#mapTabs .map-tab.on')).includes('수학과 함께'), '지도 탭: ' + await page.textContent('#mapTabs .map-tab.on'));
  assert(await page.locator('#unitMap [data-lesson^="pym-"]').count() === 40, '지도에 수학 실습 40개가 아님');
  await page.click('#mapPanel [data-close]');
  await page.reload(); await ready(page);
  await page.waitForFunction(() => /^pym-/.test(document.getElementById('guide').dataset.lesson), null, { timeout: 30000 });
  await page.click('#partStop button');
  await page.waitForFunction(() => /^py-/.test(document.getElementById('guide').dataset.lesson));
  assert(!(await page.isVisible('#guide .math-box')), '기본 과정인데 수학 칸이 보임');
  assert((await page.textContent('#partStop')).includes('1 / 40'), '∑ 칸 진도: ' + await page.textContent('#partStop'));
  await page.context().close();
});

// ---------- 편집기 도움(F-1) ----------
check('편집기 도움: 색칠 판이 글 상자와 꼭 겹침, Enter 자동 들여쓰기, Tab·Shift+Tab 여러 줄, 괄호 짝, 설정 끄면 원래 글자', async () => {
  const page = await open(); await ready(page);
  const geo = () => page.evaluate(() => { const a = document.getElementById('editor').getBoundingClientRect(), b = document.getElementById('codeColor').getBoundingClientRect(); return [a.left - b.left, a.top - b.top, a.width - b.width, a.height - b.height].map(Math.round); });
  assert((await geo()).every(v => Math.abs(v) <= 1), '색칠 판 자리: ' + await geo());
  await page.fill('#editor', ''); await page.click('#editor');
  await page.keyboard.type('for x in [1, 2]:'); await page.keyboard.press('Enter'); await page.keyboard.type('print(x)');
  assert.equal(await page.inputValue('#editor'), 'for x in [1, 2]:\n    print(x)');
  assert.equal(await page.textContent('#codeColor'), 'for x in [1, 2]:\n    print(x)\n', '색칠 판 글이 다름');
  assert(await page.locator('#codeColor .k-kw', { hasText: 'for' }).count() === 1, 'for 가 예약어 색이 아님');
  await page.keyboard.press('End'); await page.keyboard.press('ArrowLeft');
  assert(await page.locator('#codeColor .k-pr').count() === 2, '괄호 짝 표시 없음');
  await page.keyboard.press('Control+A'); await page.keyboard.press('Tab');
  assert.equal(await page.inputValue('#editor'), '    for x in [1, 2]:\n        print(x)', 'Tab 여러 줄');
  await page.keyboard.press('Shift+Tab'); await page.keyboard.press('Shift+Tab');
  assert.equal(await page.inputValue('#editor'), 'for x in [1, 2]:\nprint(x)', 'Shift+Tab 여러 줄');
  await page.keyboard.press('Control+z');
  assert.equal(await page.inputValue('#editor'), 'for x in [1, 2]:\n    print(x)', 'Ctrl+Z 되돌리기가 안 됨');
  assert(await page.isVisible('#edSetBtn'), '⚙ 편집기 단추 없음');
  await page.click('#edSetBtn'); await page.waitForSelector('#edSetBox:not([hidden])');
  assert(!(await page.isChecked('#edSetBox [data-k="close"]')), '자동 닫기가 기본으로 켜져 있음');
  await page.uncheck('#edSetBox [data-k="color"]');
  assert(await page.evaluate(() => getComputedStyle(document.getElementById('editor')).color !== 'rgba(0, 0, 0, 0)' && document.getElementById('codeColor').hidden), '색칠을 꺼도 글자가 투명함');
  await page.check('#edSetBox [data-k="color"]'); await page.check('#edSetBox [data-k="close"]');
  await page.keyboard.press('Escape'); assert(await page.isHidden('#edSetBox'), 'Esc 로 설정 창이 안 닫힘');
  await page.click('#editor'); await page.keyboard.press('Control+End'); await page.keyboard.press('Enter'); await page.keyboard.type('print(');
  assert((await page.inputValue('#editor')).endsWith('print()'), '자동 닫기');
  await page.reload(); await ready(page);
  assert(await page.evaluate(() => JSON.parse(localStorage.getItem('coding-lab-editor')).close === true), '설정이 저장 안 됨');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});
check('편집기 도움: 한 줄씩 보기 중에도 색칠이 글과 맞고, R·C·MATLAB 도 칠해짐', async () => {
  const page = await open(); await ready(page);
  await page.click('#stepBtn'); await page.waitForSelector('#stepPanel:not([hidden])', { timeout: 60000 });
  assert.equal(await page.textContent('#codeColor'), (await page.inputValue('#editor')) + '\n', '한 줄씩 보기 중 색칠 판 글');
  await page.click('#stepExit');
  for (const [lg, word] of [['r', 'cat'], ['c', 'printf'], ['m', 'disp']]) {
    await page.selectOption('#langSel', lg);
    await page.waitForFunction(w => document.getElementById('codeColor').textContent === document.getElementById('editor').value + '\n', word, { timeout: 60000 });
    assert(await page.locator('#codeColor .k-kw, #codeColor .k-fn').count() > 0, lg + ' 색칠 없음');
  }
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});

// ---------- 오류 콕 짚기(Q-3 ①) ----------
check('오류 콕 짚기: 따옴표를 빠뜨리면 그 줄과 ^ 자리, 고친 줄을 보여 줌', async () => {
  const page = await open(); await ready(page);
  await openLesson(page, 'py-u1-06');
  await page.fill('#editor', 'name = "지민"\nprint("안녕, + name)');
  await page.click('#runBtn'); await page.waitForSelector('#errBox .pp-fix', { timeout: 60000 });
  const t = await page.textContent('#errBox');
  assert(t.includes('2번째 줄') && t.includes('따옴표'), '제목: ' + t.slice(0, 80));
  assert((await page.textContent('#errBox .pp-caret')).trim() === '^', '^ 표시 없음');
  assert((await page.textContent('#errBox .pp-fix pre')).includes('print("안녕," + name)'), '고친 줄 없음');
  assert(!(await page.locator('#errMark').isHidden()), '편집기 표시 없음');
  assert((await page.inputValue('#editor')).includes('print("안녕, + name)'), '편집기 글을 바꾸면 안 됨');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});

// ---------- 자동 완성(Q-3 ②) ----------
check('자동 완성: 배운 낱말이 뜨고 Tab 으로 넣음, Esc 로 닫힘, 설정에서 끄면 안 뜸', async () => {
  const page = await open(); await ready(page);
  await openLesson(page, 'py-u2-01');
  await page.fill('#editor', ''); await page.click('#editor');
  await page.keyboard.type('price = 3\npr');
  await page.waitForSelector('#acBox:not([hidden])');
  const rows = await page.evaluate(() => [...document.querySelectorAll('#acBox .ac-row b')].map(x => x.textContent));
  assert(rows[0] === 'price' && rows.includes('print'), '목록: ' + rows);
  await page.keyboard.press('ArrowDown'); await page.keyboard.press('Tab');
  assert((await page.inputValue('#editor')).endsWith('\nprint'), '넣기: ' + JSON.stringify(await page.inputValue('#editor')));
  assert(await page.isHidden('#acBox'), '넣은 뒤 닫혀야 함');
  await page.keyboard.type('(pr'); await page.waitForSelector('#acBox:not([hidden])');
  await page.keyboard.press('Escape'); assert(await page.isHidden('#acBox'), 'Esc');
  await page.keyboard.press('Enter'); assert((await page.inputValue('#editor')).endsWith('(pr\n'), 'Esc 다음 Enter 는 줄바꿈');
  await page.click('#edSetBtn'); await page.click('#edSetBox input[data-k="ac"]'); await page.keyboard.press('Escape');
  await page.click('#editor'); await page.keyboard.press('Control+End'); await page.keyboard.type('pri'); await page.waitForTimeout(200);
  assert(await page.isHidden('#acBox'), '끄면 안 떠야 함');
  assert(await page.evaluate(() => JSON.parse(localStorage.getItem('coding-lab-editor')).ac === false), '설정 저장');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});

// ---------- 코드·결과 읽어 주기(Q-3 ③) ----------
check('읽어 주기: 「🔊 줄」은 커서 줄을 기호까지 말로, 「🔊 결과」는 결과·오류를, 빠르기 설정이 목소리에 들어감', async () => {
  const page = await open(); await ready(page);
  await page.evaluate(() => { window.__said = []; if (window.speechSynthesis) { speechSynthesis.speak = u => { window.__said.push({ t: u.text, r: u.rate }); u.onend?.(); }; } });
  await page.fill('#editor', 'for i in range(3):\n    print(i * 2)');
  await page.click('#editor'); await page.keyboard.press('Control+End');
  await page.click('#readLineBtn');
  let said = await page.evaluate(() => window.__said.pop());
  assert(said && said.t.startsWith('2번째 줄') && said.t.includes('곱하기') && said.t.includes('들여쓰기'), '줄 읽기: ' + JSON.stringify(said));
  await page.click('#runBtn'); await page.waitForFunction(() => /완료|오류/.test(document.getElementById('runState').textContent), null, { timeout: 60000 });
  await page.click('#readOutBtn');
  said = await page.evaluate(() => window.__said.pop());
  assert(said && said.t.includes('3줄') && said.t.includes('4'), '결과 읽기: ' + JSON.stringify(said));
  await page.click('#viewSetBtn'); await page.selectOption('#viewRate', '1.25'); await page.keyboard.press('Escape');
  await page.click('#readLineBtn'); said = await page.evaluate(() => window.__said.pop());
  assert(Math.abs(said.r - 0.95 * 1.25) < 0.01, '빠르기: ' + said.r);
  await page.fill('#editor', 'print("안녕)'); await page.click('#runBtn'); await page.waitForSelector('#errBox .err-title', { timeout: 60000 });
  await page.click('#readOutBtn'); said = await page.evaluate(() => window.__said.pop());
  assert(said.t.includes('따옴표'), '오류 읽기: ' + said.t);
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});

// ---------- 답 숫자 직접 쓰기 막기(Q-2) ----------
check('답 숫자 직접 쓰기: 결과만 찍으면 「거의 다 왔어요」로 막고, 계산하면 완료', async () => {
  const page = await open(); await ready(page);
  await openLesson(page, 'py-u1-06');
  await page.fill('#editor', 'print("김밥 3000")\nprint("라면 4000")\nprint("합계 7000")');
  await page.click('#runBtn'); await page.waitForFunction(() => /거의 다 왔어요/.test(document.getElementById('runState').textContent), null, { timeout: 60000 });
  assert((await page.textContent('#feedback')).includes('7000'), '안내에 숫자가 없음');
  assert(!(await page.locator('#passNext').count()), '막아야 하는데 완료됨');
  await page.fill('#editor', 'print("김밥", 3000)\nprint("라면", 4000)\nprint("합계", 3000 + 4000)');
  await page.click('#runBtn'); await page.waitForSelector('#passNext', { timeout: 60000 });
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});

// ---------- 글자 크기·읽기 도움(F-3) ----------
check('글자·읽기: 코드 글자 크기를 바꾸면 색칠 판·줄 번호가 함께 커지고, 화면 글자·줄 간격·읽어 주기 단추가 저장됨', async () => {
  const page = await open(); await ready(page);
  const fs0 = await page.$eval('#editor', e => parseFloat(getComputedStyle(e).fontSize));
  await page.click('#viewSetBtn'); await page.waitForSelector('#viewSetBox:not([hidden])');
  await page.selectOption('#viewCode', '3'); await page.selectOption('#viewUi', '2'); await page.check('#viewWide');
  const g = await page.evaluate(() => { const e = document.getElementById('editor'), c = document.getElementById('codeColor'), cs = getComputedStyle(e);
    return { ed: parseFloat(cs.fontSize), col: parseFloat(getComputedStyle(c).fontSize), lh: cs.lineHeight, clh: getComputedStyle(c).lineHeight, ui: document.documentElement.dataset.ui, wide: document.documentElement.dataset.wide }; });
  assert(g.ed > fs0 + 4, '코드 글자 안 커짐 ' + fs0 + '→' + g.ed);
  assert.equal(g.col, g.ed, '색칠 판 글자'); assert.equal(g.clh, g.lh, '색칠 판 줄 높이');
  assert.equal(g.ui, '2'); assert.equal(g.wide, '1');
  assert(await page.locator('#guide .read-btn').count() === 1, '안내 🔊 없음');
  await page.uncheck('#viewRead');
  assert(!(await page.locator('#guide .read-btn').isVisible()), '읽어 주기 끄면 숨겨야 함');
  await page.keyboard.press('Escape'); assert(await page.locator('#viewSetBox').isHidden(), 'Esc 로 안 닫힘');
  await page.reload(); await ready(page);
  const after = await page.evaluate(() => ({ ui: document.documentElement.dataset.ui, code: document.documentElement.dataset.code, read: document.documentElement.classList.contains('no-read') }));
  assert.equal(after.ui, '2'); assert.equal(after.code, '3'); assert(after.read, '읽어 주기 끔 유지');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});

// ---------- 업적·배지(F-2) ----------
check('배지: 첫 정답에 「새 배지!」 알림, 확인 화면 배지 수, 배지 벽(받은 것 색·숨은 것 ???), 새로고침 뒤 유지', async () => {
  const page = await open(); await ready(page);
  const l = await page.evaluate(async () => (await import('./js/courses/py.js')).default.lessons[0]);
  await page.fill('#editor', l.solution); await page.fill('#stdin', l.cases[0].stdin.join('\n'));
  await page.click('#runBtn'); await page.waitForSelector('#passNext', { timeout: 60000 });
  await page.waitForSelector('#badgeToast:not([hidden])', { timeout: 5000 });
  assert((await page.textContent('#badgeToast')).includes('새 배지'), '알림 글: ' + await page.textContent('#badgeToast'));
  const have = await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('coding-lab-v2')).badges || {}));
  for (const id of ['first', 'run1', 'fast']) assert(have.includes(id), id + ' 배지 없음: ' + have);
  await page.click('#checkBtn'); await page.waitForSelector('#checkScreen[open]');
  assert.equal(await page.textContent('#badgeCount'), have.length + ' / 36');
  await page.click('#badgeBtn'); await page.waitForSelector('#badgePanel[open] .bw-card');
  assert(await page.locator('#badgeBody .bw-card').count() === 36, '배지 벽 칸 수');
  assert(await page.locator('#badgeBody .bw-card.on').count() === have.length, '색칠된 배지 수');
  assert((await page.textContent('#badgeBody [data-badge="back"]')).includes('???'), '숨은 배지가 보임');
  assert((await page.textContent('#badgeBody [data-badge="first"]')).includes('첫걸음'), '첫걸음 칸');
  await page.click('#badgePanel [data-close]');
  await page.reload(); await ready(page);
  await page.click('#checkBtn'); await page.waitForSelector('#checkScreen[open]');
  assert.equal(await page.textContent('#badgeCount'), have.length + ' / 36', '새로고침 뒤 배지 수');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});

check('다음 배지까지: 정답 칸에 가장 가까운 배지와 막대, 배지 벽에 못 받은 배지의 막대(숨은 배지는 없음)', async () => {
  const page = await open(); await ready(page);
  const l = await page.evaluate(async () => (await import('./js/courses/py.js')).default.lessons[0]);
  await page.fill('#editor', l.solution); await page.fill('#stdin', l.cases[0].stdin.join('\n'));
  await page.click('#runBtn'); await page.waitForSelector('#nextBadge', { timeout: 60000 });
  const t = await page.textContent('#nextBadge');
  assert(t.includes('다음 배지') && /\d+ \/ \d+/.test(t), '다음 배지 글: ' + t);
  await page.click('#checkBtn'); await page.waitForSelector('#checkScreen[open]');
  await page.click('#badgeBtn'); await page.waitForSelector('#badgePanel[open] .bw-card');
  assert(await page.locator('#badgeBody [data-badge="unit1"] .bw-prog').count() === 1, '기초 다지기 막대 없음');
  assert((await page.textContent('#badgeBody [data-badge="unit1"]')).match(/1 \/ \d+/), '기초 다지기 1 / N');
  assert(await page.locator('#badgeBody [data-badge="run100"] .bw-prog').count() === 0, '숨은 배지에 막대');
  assert(await page.locator('#badgeBody [data-badge="first"] .bw-prog').count() === 0, '받은 배지에 막대');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});

// ---------- 화면·3D 완성도(Q-4) ----------
check('Q-4: 길 막대 단원 이름·수학·도전 칸 글자를 눌러도 열림', async () => {
  const page = await open(); await ready(page);
  await page.click('#route .stop[data-unit="u3"] h4');
  await page.waitForFunction(() => document.getElementById('mapPanel').open, null, { timeout: 5000 });
  await page.click('#mapPanel [data-close]');
  await page.click('#plusStop h4'); await page.waitForFunction(() => /^pyp-/.test(document.getElementById('guide').dataset.lesson || ''), null, { timeout: 10000 });
  await page.click('#partStop h4'); await page.waitForFunction(() => /^py-u/.test(document.getElementById('guide').dataset.lesson || ''), null, { timeout: 10000 });
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});
check('Q-4: 처음 온 학생이 연습을 건너뛰면 그다음에 1단원 카드가 차례로 열림(겹치지 않음)', async () => {
  const page = await open({ home: true, tour: true, cards: true });
  await page.click('#startBtn'); await page.waitForSelector('#tourWelcome[open]');
  assert(!(await page.evaluate(() => document.getElementById('conceptPanel').open)), '환영 창과 카드가 같이 열림');
  await page.click('#tourNo');
  await page.waitForFunction(() => document.getElementById('conceptPanel').open, null, { timeout: 8000 });
  assert(await page.isHidden('#tourWelcome'), '환영 창이 남음');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});
check('Q-4: 휴대폰 폭에서 편집기 위 줄 단추·파일 이름이 한 줄(꺾이지 않음)', async () => {
  const page = await open(); await page.setViewportSize({ width: 390, height: 844 }); await ready(page);
  const tall = await page.evaluate(() => ['filename', 'toFree', 'reset', 'readLineBtn', 'outTab'].map(id => { const e = document.getElementById(id); const lh = parseFloat(getComputedStyle(e).lineHeight) || 20; return [id, e.getBoundingClientRect().height, lh]; }).filter(([, h, lh]) => h > Math.max(40, lh * 1.8)));
  assert(!tall.length, '꺾인 단추: ' + JSON.stringify(tall));
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), '가로 넘침');
  await page.context().close();
});

// ---------- 코드 조각 맞추기(R-1) ----------
check('퍼즐: 「🧩 퍼즐」로 열고, 틀리면 빨간 줄, 바른 순서면 정답·결과·진도 저장, 단추에 1/4', async () => {
  const page = await open(); await ready(page);
  await page.waitForSelector('#puzzleBtn', { timeout: 15000 });
  await page.click('#puzzleBtn'); await page.waitForSelector('#puzzlePanel[open] .pz-pool .pz-line');
  const p = await page.evaluate(async () => (await import('./js/puzzles/py.js')).default.u1[0]);
  const n = await page.locator('#puzzleBody .pz-pool .pz-line').count();
  for (let k = 0; k < n; k++) await page.locator('#puzzleBody .pz-pool .pz-line').first().click();
  await page.click('#puzzleBody .pz-go'); await page.waitForSelector('#puzzleBody .pz-bad', { timeout: 30000 });
  assert(await page.locator('#puzzleBody .pz-line.bad').count() >= 1, '틀린 줄 표시 없음');
  assert((await page.textContent('#puzzleBody .pz-bad')).includes('번째 줄'), '틀림 안내: ' + await page.textContent('#puzzleBody .pz-msg'));
  await page.click('#puzzleBody .pz-reset');
  for (const line of p.lines) await page.locator('#puzzleBody .pz-pool .pz-line', { hasText: line.trim() }).first().click();
  await page.click('#puzzleBody .pz-go'); await page.waitForSelector('#puzzleBody .pz-ok', { timeout: 30000 });
  assert((await page.textContent('#puzzleBody .pz-out')).includes(p.out.split('\n')[0]), '결과 안 보임');
  assert((await page.textContent('#puzzleBody .pz-tab.on')).includes('✓'), '탭에 ✓ 없음');
  const st = await page.evaluate(() => JSON.parse(localStorage.getItem('coding-lab-v2')).puzzle?.py?.u1);
  assert(JSON.stringify(st) === '[0]', '진도 저장: ' + JSON.stringify(st));
  await page.click('#puzzlePanel [data-close]');
  assert((await page.textContent('#puzzleBtn')).includes('1/4'), '단추 글: ' + await page.textContent('#puzzleBtn'));
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});

// ---------- 어디서나 이어 하기(L-1): 가짜 Supabase 로 로그인·합치기·자동 저장·로그아웃 ----------
const SB = 'https://fake-sb.test';
const b64u = o => Buffer.from(JSON.stringify(o)).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const FAKE_JWT = 'h.' + b64u({ sub: '00000000-0000-0000-0000-0000000000a1', email: 'kim@test.kr', user_metadata: { full_name: '김코딩' } }) + '.s';
// 서버 한 줄(row)을 시험이 들여다보고 바꿀 수 있게 돌려준다
async function fakeCloud(ctx, { row = null, off = false, classes = [], members = [], classProgress = null, assigns = [] } = {}) {
  const sv = { row, calls: [], classes, members, classProgress, assigns };
  await ctx.route('**/api/auth-config', r => r.fulfill({ status: off ? 503 : 200, contentType: 'application/json', body: JSON.stringify(off ? { ok: false } : { ok: true, url: SB, key: 'pk' }) }));
  await ctx.route(SB + '/**', async route => {
    const req = route.request(), u = new URL(req.url()), m = req.method();
    sv.calls.push(m + ' ' + u.pathname);
    if (u.pathname === '/auth/v1/authorize') { const back = u.searchParams.get('redirect_to'); return route.fulfill({ status: 302, headers: { location: back + '#access_token=' + FAKE_JWT + '&refresh_token=rt&expires_in=3600&token_type=bearer' } }); }
    if (u.pathname === '/auth/v1/logout') return route.fulfill({ status: 204 });
    const json = (st, b) => route.fulfill({ status: st, contentType: 'application/json', body: JSON.stringify(b) });
    if (u.pathname.startsWith('/rest/v1/rpc/codinglab_') || u.pathname === '/rest/v1/codinglab_members' || u.pathname === '/rest/v1/codinglab_classes' || u.pathname === '/rest/v1/codinglab_assignments') return fakeClassApi(sv, u, m, req, json, route);
    if (u.pathname !== '/rest/v1/codinglab_progress') return route.fulfill({ status: 404 });
    if (m === 'GET') return json(200, sv.row ? [{ data: sv.row.data, rev: sv.row.rev }] : []);
    if (m === 'POST') { if (sv.row) return json(409, {}); const b = JSON.parse(req.postData()); sv.row = { data: b.data, rev: 1 }; return json(201, [sv.row]); }
    if (m === 'PATCH') { const rev = Number(u.searchParams.get('rev').replace('eq.', '')); if (!sv.row || sv.row.rev !== rev) return json(200, []); const b = JSON.parse(req.postData()); sv.row = { data: b.data, rev: b.rev }; return json(200, [sv.row]); }
    if (m === 'DELETE') { sv.row = null; return route.fulfill({ status: 204 }); }
    return route.fulfill({ status: 405 });
  });
  return sv;
}
// 반(L-3a) 가짜 서버: 나 = FAKE_JWT 의 사용자
const ME = '00000000-0000-0000-0000-0000000000a1';
function fakeClassApi(sv, u, m, req, json, route) {
  const fn = u.pathname.replace('/rest/v1/rpc/', ''), b = req.postData() ? JSON.parse(req.postData()) : {};
  const eq = k => (u.searchParams.get(k) || '').replace('eq.', '');
  if (fn === 'codinglab_my_classes') return json(200, {
    teach: sv.classes.filter(c => c.owner === ME).map(c => ({ ...c, n: sv.members.filter(x => x.class_id === c.id).length })),
    learn: sv.members.filter(x => x.user_id === ME).map(x => { const c = sv.classes.find(k => k.id === x.class_id); return { id: c.id, name: c.name, lang: c.lang, teacher: c.teacher, display: x.display_name }; }) });
  if (fn === 'codinglab_class_peek') { const c = sv.classes.find(k => k.code === b.p_code); return json(200, c ? { name: c.name, lang: c.lang, teacher: c.teacher, n: sv.members.filter(x => x.class_id === c.id).length } : null); }
  if (fn === 'codinglab_class_join') {
    const c = sv.classes.find(k => k.code === b.p_code); if (!c) return json(200, { ok: false, why: 'code' });
    if (c.owner === ME) return json(200, { ok: false, why: 'own' });
    const had = sv.members.find(x => x.class_id === c.id && x.user_id === ME);
    if (had) had.display_name = b.p_name; else sv.members.push({ class_id: c.id, user_id: ME, display_name: b.p_name });
    return json(200, { ok: true, id: c.id, again: Boolean(had) });
  }
  if (fn === 'codinglab_class_create') { const c = { id: 'c' + (sv.classes.length + 1), owner: ME, name: b.p_name, lang: b.p_lang, teacher: b.p_teacher, code: 'K7QX2M' }; if (!b.p_name) return json(200, { ok: false, why: 'bad' }); sv.classes.push(c); return json(200, { ok: true, id: c.id, code: c.code }); }
  if (fn === 'codinglab_class_progress') { const c = sv.classes.find(k => k.id === b.p_class && k.owner === ME); return json(200, c ? { ok: true, lang: c.lang, students: sv.classProgress || [] } : { ok: false, why: 'own' }); }
  if (fn === 'codinglab_my_assignments') return json(200, sv.assigns.filter(a => sv.members.some(x => x.class_id === a.class_id && x.user_id === ME)).map(a => { const c = sv.classes.find(k => k.id === a.class_id); return { ...a, cls: c.name, teacher: c.teacher, lang: c.lang }; }));
  if (u.pathname === '/rest/v1/codinglab_assignments') {
    if (m === 'GET') return json(200, sv.assigns.filter(a => a.class_id === eq('class_id')));
    if (m === 'POST') { sv.assigns.push({ id: 'a' + (sv.assigns.length + 1), ...b }); return route.fulfill({ status: 201, body: '' }); }
    if (m === 'DELETE') { sv.assigns = sv.assigns.filter(a => a.id !== eq('id')); return route.fulfill({ status: 204 }); }
  }
  if (fn === 'codinglab_class_newcode') { const c = sv.classes.find(k => k.id === b.p_class); c.code = 'PQ3R9T'; return json(200, { ok: true, code: c.code }); }
  if (u.pathname === '/rest/v1/codinglab_members') {
    if (m === 'GET') return json(200, sv.members.filter(x => x.class_id === eq('class_id')).map(x => ({ display_name: x.display_name })));
    if (m === 'PATCH') { const x = sv.members.find(k => k.class_id === eq('class_id') && k.user_id === eq('user_id')); if (x) x.display_name = b.display_name; return route.fulfill({ status: 204 }); }
    if (m === 'DELETE') { sv.members = sv.members.filter(k => !(k.class_id === eq('class_id') && k.user_id === eq('user_id'))); return route.fulfill({ status: 204 }); }
  }
  if (u.pathname === '/rest/v1/codinglab_classes' && m === 'DELETE') { sv.classes = sv.classes.filter(k => k.id !== eq('id')); return route.fulfill({ status: 204 }); }
  return route.fulfill({ status: 404 });
}
async function openCloud(opts = {}) {
  const ctx = await browser.newContext({ viewport: opts.viewport || { width: 1280, height: 900 } });
  await seenTour(ctx);
  await ctx.addInitScript(([seed]) => { try { localStorage.setItem('coding-lab-3d', 'off'); if (seed && !sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('coding-lab-v2', JSON.stringify(seed)); } } catch { /* 무시 */ } }, [opts.seed || null]);
  const sv = await fakeCloud(ctx, opts);
  const page = await ctx.newPage(); page.errors = [];
  page.on('pageerror', e => page.errors.push(String(e)));
  await page.goto(opts.home ? base : WORK(), { waitUntil: 'load' });
  return { page, sv, ctx };
}
const localP = page => page.evaluate(() => JSON.parse(localStorage.getItem('coding-lab-v2') || '{}'));
const seedP = done => ({ app: 'coding-lab', v: 2, name: '', done: { py: done }, drafts: {}, last: {}, review: {}, rdrafts: {}, rday: { day: '', n: 0 }, free: {} });
async function signIn(page) {
  await page.waitForSelector('#acctBtn:not([hidden])');
  await page.click('#acctBtn'); await page.waitForSelector('#loginPanel[open]');
  await Promise.all([page.waitForURL(u => !String(u).includes('access_token') && !String(u).includes('fake-sb')), page.click('#loginGoogle')]);
  await page.waitForFunction(() => document.getElementById('acctBtn')?.classList.contains('in'));
}
check('로그인: 단추 → 로그인 창 → Google → 돌아오면 주소를 치우고 이름 표시, 이 컴퓨터 진도를 계정에 저장', async () => {
  const { page, sv, ctx } = await openCloud({ home: true, seed: seedP({ 'py-u1-01': 1 }) });
  assert((await page.textContent('#acctBtn')).includes('로그인'), '로그인 단추 글');
  await signIn(page);
  assert(!(await page.evaluate(() => location.hash)).includes('access_token'), '주소에 열쇠가 남음');
  assert((await page.textContent('#acctBtn')).includes('김'), '이름 표시');
  for (let i = 0; i < 100 && !sv.row; i++) await page.waitForTimeout(100);
  await page.waitForFunction(() => document.querySelector('#acctBtn .ac-dot')?.classList.contains('idle'));
  assert(sv.row?.data?.done?.py?.['py-u1-01'], '서버에 진도가 안 올라감: ' + JSON.stringify(sv.calls));
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await ctx.close();
});
check('로그인: 두 곳에 진도가 있으면 물어보고 합침(잃는 것 없음), 서버 판 번호가 오름', async () => {
  const remote = seedP({ 'py-u1-01': 1, 'py-u1-02': 2 });
  const { page, sv, ctx } = await openCloud({ home: true, seed: seedP({ 'py-u1-03': 3 }), row: { data: remote, rev: 5 } });
  await signIn(page);
  await page.waitForSelector('#syncPanel[open] #syMerge');
  assert((await page.textContent('#syncBody')).includes('Python 3개'), '합치면 3개라고 안 나옴: ' + await page.textContent('#syncBody'));
  await page.click('#syMerge');
  await page.waitForFunction(() => document.querySelector('#acctBtn .ac-dot')?.classList.contains('idle'));
  const done = Object.keys((await localP(page)).done.py).sort();
  assert(done.join() === 'py-u1-01,py-u1-02,py-u1-03', '이 컴퓨터 진도: ' + done);
  assert(sv.row.rev === 6 && Object.keys(sv.row.data.done.py).length === 3, '서버: ' + JSON.stringify({ rev: sv.row.rev, done: sv.row.data.done }));
  await ctx.close();
});
check('자동 저장: 코드를 고치면 몇 초 뒤 올라가고, 그 사이 다른 컴퓨터가 올린 진도와 합쳐짐', async () => {
  const { page, sv, ctx } = await openCloud({ seed: seedP({ 'py-u1-01': 1 }) });
  await signIn(page);
  for (let i = 0; i < 100 && !sv.row; i++) await page.waitForTimeout(100); // 처음 저장이 서버에 닿을 때까지
  await page.waitForFunction(() => document.querySelector('#acctBtn .ac-dot')?.classList.contains('idle'));
  assert(sv.row, '처음 저장이 안 올라감');
  // 다른 컴퓨터가 그 사이에 올림
  sv.row = { data: { ...sv.row.data, done: { py: { ...sv.row.data.done.py, 'py-u2-01': 9 } } }, rev: sv.row.rev + 1 };
  await page.click('#editor'); await page.keyboard.press('End'); await page.keyboard.type('\n# 집에서 쓴 줄');
  await page.waitForFunction(() => document.querySelector('#acctBtn .ac-dot')?.classList.contains('pending'));
  await page.waitForFunction(() => document.querySelector('#acctBtn .ac-dot')?.classList.contains('idle'), null, { timeout: 15000 });
  const d = sv.row.data;
  assert(d.done.py['py-u2-01'] && Object.values(d.drafts.py || {}).some(c => c.includes('집에서 쓴 줄')), '서버에 둘 다 있어야 함: ' + JSON.stringify({ done: d.done, drafts: d.drafts }));
  assert((await localP(page)).done.py['py-u2-01'], '다른 컴퓨터 진도가 이 컴퓨터로 안 옴');
  await ctx.close();
});
check('로그아웃: 메뉴 → 「이 컴퓨터에서도 지우기」면 진도를 지우고 다시 로그인 단추', async () => {
  const { page, ctx } = await openCloud({ home: true, seed: seedP({ 'py-u1-01': 1 }) });
  await signIn(page); await page.waitForFunction(() => document.querySelector('#acctBtn .ac-dot')?.classList.contains('idle'));
  await page.click('#acctBtn'); await page.waitForSelector('#acctMenu:not([hidden]) #amOut');
  assert((await page.textContent('#acctMenu')).includes('kim@test.kr'), '메뉴에 이메일');
  await page.click('#amOut'); await page.waitForSelector('#syncPanel[open] #syOutWipe');
  await Promise.all([page.waitForEvent('load'), page.click('#syOutWipe')]);
  await page.waitForSelector('#acctBtn:not([hidden])');
  assert(!(await page.$('#acctBtn.in')), '아직 로그인 상태');
  assert(!Object.keys((await localP(page)).done?.py || {}).length, '이 컴퓨터 진도가 남음');
  assert(!(await page.evaluate(() => localStorage.getItem('coding-lab-auth'))), '열쇠가 남음');
  await ctx.close();
});
check('로그인: 서버 설정이 없으면 단추를 숨기고, 첫 정답 뒤 권유는 한 번만', async () => {
  const off = await openCloud({ home: true, off: true });
  await off.page.waitForTimeout(800); assert(await off.page.isHidden('#acctBtn'), '설정이 없는데 단추가 보임'); await off.ctx.close();
  const { page, ctx } = await openCloud({});
  await page.waitForSelector('#acctBtn:not([hidden])');
  await page.evaluate(async () => { const s = (await import('./js/courses/py.js')).default.lessons[0]; const e = document.getElementById('editor'); e.value = s.solution; e.dispatchEvent(new Event('input')); });
  await page.click('#runBtn'); await page.waitForSelector('#syncToast:not([hidden]) .st-link', { timeout: 20000 });
  assert((await page.textContent('#syncToast')).includes('로그인'), '권유 글');
  await page.click('#syncToast .st-x');
  assert(await page.evaluate(() => localStorage.getItem('coding-lab-login-nudge')) === '1', '권유를 봤다는 표시');
  await ctx.close();
});

check('AI 선생님(L-2): 로그인 전엔 「로그인하면 암호 없이」 안내, 로그인하면 암호 칸 없이 로그인 표로 묻고 계정 횟수 표시', async () => {
  const { page, ctx } = await openCloud({ seed: seedP({}) });
  const sent = [];
  await page.route('**/api/ai-teacher', async route => { const b = JSON.parse(route.request().postData()); sent.push(b); await route.fulfill({ contentType: 'application/json', body: JSON.stringify({ ok: true, text: '끝값을 확인해 볼까요?', left: 7 }) }); });
  await page.waitForSelector('#aiLogin:not([hidden])');
  assert(await page.isVisible('#aiPassRow'), '로그인 전엔 암호 칸이 보여야 함');
  await page.click('#aiLogin'); await page.waitForSelector('#loginPanel[open]');
  await Promise.all([page.waitForURL(u => !String(u).includes('access_token') && !String(u).includes('fake-sb')), page.click('#loginGoogle')]);
  await page.waitForFunction(() => document.getElementById('acctBtn')?.classList.contains('in'));
  await page.waitForSelector('#aiLogin', { state: 'hidden' });
  assert(await page.isHidden('#aiPassRow'), '로그인했는데 암호 칸이 보임');
  assert(await page.isEnabled('.ai-btn[data-mode="hint"]'), '로그인했는데 단추가 잠김');
  await page.click('.ai-btn[data-mode="hint"]'); await page.waitForSelector('#aiAnswer:not([hidden])');
  await page.waitForFunction(() => document.getElementById('aiAnswer').textContent.includes('끝값'));
  const b = sent.at(-1);
  assert(b.token === FAKE_JWT && !b.pass && !b.who, '보낸 것: ' + JSON.stringify({ token: !!b.token, pass: b.pass, who: b.who }));
  assert((await page.textContent('#aiLeft')).includes('7번 남음') && (await page.textContent('#aiLeft')).includes('내 계정'), '남은 횟수: ' + await page.textContent('#aiLeft'));
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await ctx.close();
});

check('반(L-3a): 반 주소로 오면 로그인 → 들어가기 창(코드 채움·반 이름 보임) → 이름 넣고 들어가면 메뉴에 반, 이름 바꾸기·나가기', async () => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await seenTour(ctx); await ctx.addInitScript(() => localStorage.setItem('coding-lab-3d', 'off'));
  const sv = await fakeCloud(ctx, { classes: [{ id: 'k1', owner: 'someone', name: '2학년 3반 파이썬', lang: 'py', teacher: '김선생', code: 'K7QX2M' }] });
  const page = await ctx.newPage(); page.errors = []; page.on('pageerror', e => page.errors.push(String(e)));
  await page.goto(base + '#join=k7qx2m', { waitUntil: 'load' });
  await page.waitForSelector('#loginPanel[open]');
  assert(!(await page.evaluate(() => location.hash)).includes('join'), '주소에 반 코드가 남음');
  await Promise.all([page.waitForURL(u => !String(u).includes('access_token') && !String(u).includes('fake-sb')), page.click('#loginGoogle')]);
  await page.waitForSelector('#classPanel[open] #cjCode');
  assert(await page.inputValue('#cjCode') === 'K7QX2M', '반 코드가 안 채워짐');
  await page.waitForSelector('#cjPeek.ok');
  assert((await page.textContent('#cjPeek')).includes('2학년 3반 파이썬') && (await page.textContent('#cjPeek')).includes('김선생'), '반 이름: ' + await page.textContent('#cjPeek'));
  assert(await page.isDisabled('#cjYes'), '이름 없이 들어가기가 열림');
  assert((await page.textContent('#classBody')).includes('AI 질문은 안 봐요'), '개인정보 안내 없음');
  await page.fill('#cjName', '7번 김민준'); await page.click('#cjYes');
  await page.waitForFunction(() => !document.getElementById('classPanel').open);
  assert(sv.members.length === 1 && sv.members[0].display_name === '7번 김민준', '서버: ' + JSON.stringify(sv.members));
  await page.click('#acctBtn'); await page.waitForSelector('#amLearn0');
  assert((await page.textContent('#amLearn0')).includes('2학년 3반'), '메뉴에 반이 없음');
  await page.click('#amLearn0'); await page.waitForSelector('#classPanel[open] #clName');
  await page.fill('#clName', '7번 민준'); await page.click('#clSave');
  await page.waitForFunction(() => document.getElementById('clMsg').textContent.includes('바꿨어요'));
  assert(sv.members[0].display_name === '7번 민준', '이름 바꾸기 안 됨');
  await page.click('#clLeave'); await page.waitForSelector('#cfYes'); await page.click('#cfYes');
  await page.waitForFunction(() => !document.getElementById('classPanel').open);
  assert(sv.members.length === 0, '나가기 안 됨');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await ctx.close();
});
check('반(L-3a): 선생님이 반 만들기 → 반 코드·QR·주소, 학생 목록, 코드 새로 만들기, 반 없애기', async () => {
  const { page, sv, ctx } = await openCloud({ home: true });
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {});
  await signIn(page);
  await page.click('#acctBtn'); await page.click('#amMake');
  await page.waitForSelector('#classPanel[open] #cmName');
  assert(await page.inputValue('#cmTeacher') === '김코딩', '선생님 이름 기본값: ' + await page.inputValue('#cmTeacher'));
  await page.fill('#cmName', '2학년 3반 파이썬'); await page.click('#cmYes');
  await page.waitForSelector('#ctCode');
  assert((await page.textContent('#ctCode')) === 'K7QX2M', '반 코드');
  assert(await page.$('#ctQr svg'), 'QR 없음');
  assert((await page.textContent('#ctLink')).endsWith('/#join=K7QX2M'), '주소: ' + await page.textContent('#ctLink'));
  await page.waitForFunction(() => document.getElementById('ctList').textContent.includes('아직'));
  sv.members.push({ class_id: 'c1', user_id: 'u2', display_name: '3번 박○○' });
  await page.click('#ctNew'); await page.click('#cfYes');
  await page.waitForFunction(() => document.getElementById('ctCode')?.textContent === 'PQ3R9T');
  await page.waitForFunction(() => document.getElementById('ctList').textContent.includes('3번 박'));
  const shot = await page.locator('#classPanel').boundingBox();
  assert(shot && shot.height <= 900, '창이 화면보다 큼');
  await page.click('#ctDel'); await page.click('#cfYes');
  await page.waitForFunction(() => !document.getElementById('classPanel').open);
  assert(sv.classes.length === 0, '반 없애기 안 됨');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await ctx.close();
});

check('반 화면(L-3b): 메뉴 → 반 화면, 위쪽 숫자·학생 표·줄 세우기·한 명 자세히(막힌 실습)·막힌 곳 지도·실습 열기', async () => {
  const now = new Date().toISOString();
  const students = [
    { name: '1번 강', seen: now, done: { 'py-u1-01': 1, 'py-u1-02': 1, 'py-u1-03': 1 }, stars: { 'py-u1-01': 3 }, quiz: { u1: { s: 3, r: 12, n: 12 } }, miss: { 'py-u1-04': 3 }, daily: [] },
    { name: '2번 김', seen: now, done: { 'py-u1-01': 1 }, stars: {}, quiz: {}, miss: { 'py-u1-02': 4, 'py-u1-04': 5 }, daily: [] },
    { name: '3번 박', seen: null, done: {}, stars: {}, quiz: {}, miss: {}, daily: [] }];
  const { page, ctx } = await openCloud({ home: true, classes: [{ id: 'k1', owner: ME, name: '2학년 3반 파이썬', lang: 'py', teacher: '김선생', code: 'K7QX2M' }], classProgress: students });
  await signIn(page);
  await page.click('#acctBtn'); await page.waitForSelector('#amTeach0'); await page.click('#amTeach0');
  await page.waitForSelector('#teachPanel[open] #tvTable');
  const cards = await page.textContent('#tvCards');
  assert(cards.includes('3명') && cards.includes('2명') && cards.includes('평균 진도'), '위쪽 숫자: ' + cards);
  assert(await page.$$eval('#tvTable tbody tr', r => r.length) === 3, '학생 줄 수');
  await page.click('#tvTable .tv-sort[data-k="done"]'); await page.click('#tvTable .tv-sort[data-k="done"]');
  assert((await page.textContent('#tvTable tbody tr:first-child')).includes('1번 강'), '진도 순 줄 세우기');
  assert((await page.textContent('#tvTable')).includes('막힘') && (await page.textContent('#tvTable')).includes('쉬는 중'), '상태 표시');
  await page.click('#tvTable .tv-name:text("2번 김")'); await page.waitForSelector('#tvDetail');
  const d = await page.textContent('#tvDetail');
  assert(d.includes('4번 틀림') || d.includes('5번 틀림'), '막힌 실습: ' + d.slice(0, 200));
  assert(d.includes('코드는 보이지 않아요'), '코드 안 보임 안내');
  await page.click('#tvBack'); await page.click('#tvHeat'); await page.waitForSelector('#tvGrid');
  assert(await page.$('#tvGrid .tv-cell.hot[data-id="py-u1-04"]'), '많이 틀리는 실습 표시 없음');
  await page.click('#tvGrid .tv-cell[data-id="py-u1-02"]'); await page.waitForSelector('#tvCellInfo');
  assert((await page.textContent('#tvCellInfo')).includes('1번 강'), '푼 학생 목록');
  await page.click('#tvOpenLesson');
  await page.waitForFunction(() => location.hash === '#work' && !document.getElementById('teachPanel').open);
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await ctx.close();
});

check('과제(L-3c): 선생님이 단원에서 실습·버그 잡기를 골라 과제 내기 → 목록·끝낸 학생 수·학생별, 지우기', async () => {
  const students = [{ name: '1번 강', seen: new Date().toISOString(), done: { 'py-u1-01': 1, 'py-u1-02': 1 }, stars: {}, quiz: {}, miss: {}, daily: [] }, { name: '2번 김', seen: null, done: { 'py-u1-01': 1 }, stars: {}, quiz: {}, miss: {}, daily: [] }];
  const { page, sv, ctx } = await openCloud({ home: true, classes: [{ id: 'k1', owner: ME, name: '2학년 3반', lang: 'py', teacher: '김선생', code: 'K7QX2M' }], classProgress: students });
  await signIn(page);
  await page.click('#acctBtn'); await page.waitForSelector('#amTeach0'); await page.click('#amTeach0');
  await page.waitForSelector('#teachPanel[open] #tvAssign'); await page.click('#tvAssign');
  await page.waitForSelector('#taNew'); await page.click('#taNew');
  await page.click('#taSave'); await page.waitForSelector('#taMsg');
  assert((await page.textContent('#taMsg')).includes('이름'), '이름 없이 내면 막아야 함');
  await page.fill('#taTitle', '1단원 복습');
  await page.click('.ta-pick input[data-key="l:py-u1-01"]'); await page.click('.ta-pick input[data-key="l:py-u1-02"]');
  await page.click('.ta-pick input[data-key="bug:u1"]');
  assert((await page.textContent('#taSave')).includes('3칸'), '고른 칸 수');
  await page.click('#taSave');
  await page.waitForSelector('.ta-card[data-id="a1"]');
  assert(sv.assigns.length === 1 && sv.assigns[0].items.length === 3 && sv.assigns[0].class_id === 'k1' && /^\d{4}-\d\d-\d\d$/.test(sv.assigns[0].due), '서버에 과제: ' + JSON.stringify(sv.assigns));
  const card = await page.textContent('.ta-card[data-id="a1"]');
  assert(card.includes('끝낸 학생 0/2명') && card.includes('🐞 1단원 버그 잡기') && card.includes('D-7'), '과제 카드: ' + card);
  await page.click('.ta-card .ta-who'); await page.waitForSelector('.ta-detail');
  assert((await page.textContent('.ta-detail')).includes('1번 강(2/3)'), '학생별');
  await page.click('.ta-card .ta-del'); assert((await page.textContent('.ta-card .ta-del')).includes('한 번 더'), '지우기 다시 묻기');
  await page.click('.ta-card .ta-del'); await page.waitForFunction(() => !document.querySelector('.ta-card'));
  assert(sv.assigns.length === 0, '서버에서 지워짐');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await ctx.close();
});

check('과제(L-3c): 학생 첫 화면 띠 → 과제 보기 → 칸을 눌러 실습 열기, 푼 칸은 ✅', async () => {
  const classes = [{ id: 'k1', owner: 'teacher-x', name: '2학년 3반', lang: 'py', teacher: '김선생', code: 'K7QX2M' }];
  const members = [{ class_id: 'k1', user_id: ME, display_name: '7번 학생' }];
  const due = new Date(Date.now() + 2 * 864e5); const ds = due.getFullYear() + '-' + String(due.getMonth() + 1).padStart(2, '0') + '-' + String(due.getDate()).padStart(2, '0');
  const assigns = [{ id: 'a1', class_id: 'k1', title: '1단원 복습', due: ds, items: [{ k: 'lesson', id: 'py-u1-01' }, { k: 'lesson', id: 'py-u1-02' }, { k: 'puzzle', unit: 'u1' }] }];
  const { page, ctx } = await openCloud({ home: true, classes, members, assigns, seed: seedP({ 'py-u1-01': true }) });
  await signIn(page);
  await page.waitForSelector('#assignHome:not([hidden])');
  const band = await page.textContent('#assignHome');
  assert(band.includes('1단원 복습') && band.includes('1/3칸') && band.includes('D-2'), '띠: ' + band);
  await page.click('#assignOpen'); await page.waitForSelector('#classPanel[open] .ta-card.my');
  assert(await page.$('.ta-chip.go.ok[data-key="l:py-u1-01"]'), '푼 칸 ✅ 없음');
  assert((await page.textContent('.ta-chip.go[data-key="puzzle:u1"]')).includes('(0/4)'), '퍼즐 묶음 개수');
  await page.click('.ta-chip.go[data-key="l:py-u1-02"]');
  await page.waitForFunction(() => location.hash === '#work' && !document.getElementById('classPanel').open);
  assert((await page.textContent('#guide')).includes('자기소개'), '실습 2 열림');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await ctx.close();
});

// ---------- 학습 보고서·수료증(R-6) ----------
check('보고서: 확인 화면 → 보고서(이름은 저장 안 함), 다 마친 언어만 수료증, 인쇄 모양은 보고서만', async () => {
  const page = await open(); await ready(page);
  const ids = await page.evaluate(async () => (await import('./js/courses/py.js')).default.lessons.map(l => l.id));
  await page.evaluate(ids => { const s = JSON.parse(localStorage.getItem('coding-lab-v2')); s.done = { py: Object.fromEntries(ids.map(id => [id, 1])) }; localStorage.setItem('coding-lab-v2', JSON.stringify(s)); }, ids);
  await page.reload(); await ready(page);
  await page.click('#checkBtn'); await page.waitForSelector('#checkScreen[open]');
  await page.click('#reportBtn'); await page.waitForSelector('#reportPanel[open] .rp-page');
  assert((await page.$$('#reportBody .rp-table tr')).length === 13, '단원 줄 수');
  await page.fill('#reportName', '시험학생'); assert((await page.textContent('#reportCert .rp-name')) === '시험학생', '수료증 이름');
  assert(!(await page.evaluate(() => localStorage.getItem('coding-lab-v2'))).includes('시험학생'), '이름이 저장됨');
  await page.selectOption('#reportLang', 'r'); await page.waitForSelector('#reportLeft');
  assert(!(await page.$('#reportCert')), 'R 은 안 마쳤는데 수료증');
  await page.selectOption('#reportLang', 'py'); await page.waitForSelector('#reportCert');
  await page.evaluate(() => document.body.classList.add('printing')); await page.emulateMedia({ media: 'print' });
  assert(await page.isHidden('#guide') && await page.isHidden('#reportBody .rp-bar') && await page.isVisible('#reportCert'), '인쇄 모양: 보고서만 보여야 함');
  await page.emulateMedia({ media: 'screen' });
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});

// ---------- 수업 발표 모드(R-5) ----------
check('발표 모드: 「📽️ 발표」로 열면 코드가 크게, Enter 실행 결과, → 로 한 줄씩(지금 줄·변수 상자), PageDown 다음 실습, Esc 로 닫힘', async () => {
  const page = await open(); await ready(page);
  await page.fill('#editor', 'total = 0\nfor i in range(1, 4):\n    total = total + i\nprint(total)');
  await page.click('#presentBtn'); await page.waitForSelector('#presentPanel[open] .pr-line');
  assert((await page.$$('#presentBody .pr-line')).length === 4, '코드 줄 수');
  const fs1 = await page.$eval('#presentBody .pr-code', e => parseFloat(getComputedStyle(e).fontSize));
  assert(fs1 >= 28, '코드 글자 크기 ' + fs1);
  await page.keyboard.press('Enter'); await page.waitForFunction(() => document.querySelector('#presentBody .pr-out')?.textContent.trim() === '6', null, { timeout: 30000 });
  await page.keyboard.press('ArrowRight'); await page.waitForSelector('#stepPanel:not([hidden])', { timeout: 30000 }); // 처음 → 는 한 줄씩 보기를 연다(기록을 만드는 데 시간이 걸림)
  for (let i = 0; i < 2; i++) await page.keyboard.press('ArrowRight');
  await page.waitForSelector('#presentBody .pr-line.cur', { timeout: 15000 });
  await page.waitForFunction(() => document.querySelector('#presentBody .pr-vars .box'), null, { timeout: 10000 });
  const head1 = await page.textContent('#presentBody .pr-head');
  await page.keyboard.press('PageDown'); await page.waitForFunction(h => document.querySelector('#presentBody .pr-head')?.textContent !== h, head1, { timeout: 10000 });
  assert((await page.textContent('#presentBody .pr-head')).includes('2 / 100'), await page.textContent('#presentBody .pr-head'));
  assert(await page.isHidden('#stepPanel'), '실습을 넘기면 한 줄씩 보기가 닫혀야 함');
  await page.keyboard.press('Escape'); await page.waitForTimeout(300);
  assert(!(await page.$('#presentPanel[open]')), 'Esc 로 안 닫힘');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});

// ---------- 오늘의 문제(R-4) ----------
check('오늘의 문제: 첫 화면 카드 → 풀기 → 정답이면 오늘 칸이 칠해지고 연속 날 수, 전에 푼 실습은 처음 코드로', async () => {
  const page = await open({ home: true }); await page.waitForSelector('#dailyHome:not([hidden])', { timeout: 30000 });
  const title = await page.textContent('#dailyHome .dl-title');
  assert((await page.$$('#dailyHome .dl-day')).length === 7, '달력 7칸');
  await page.click('#dailyGo'); await ready(page);
  assert(await page.isVisible('#dailyBar'), '오늘의 문제 띠 없음');
  const l = await page.evaluate(async () => { const id = document.getElementById('guide').dataset.lesson; const c = (await import('./js/courses/py.js')).default; return c.lessons.find(x => x.id === id); });
  assert(l.title === title, '카드 제목과 실습이 다름');
  await page.fill('#editor', l.solution);
  const sin = l.tests && l.tests[0] && l.tests[0].stdin; if (sin) await page.fill('#stdin', Array.isArray(sin) ? sin.join('\n') : String(sin));
  await page.click('#runBtn'); await page.waitForSelector('.daily-note', { timeout: 60000 });
  assert((await page.textContent('.daily-note')).includes('1일째'), await page.textContent('.daily-note'));
  const days = await page.evaluate(() => JSON.parse(localStorage.getItem('coding-lab-v2')).daily);
  assert(days.length === 1, '푼 날: ' + days);
  await page.click('#homeLink');
  await page.waitForSelector('#dailyHome.solved', { timeout: 10000 });
  await page.click('#dailyGo'); await ready(page);
  assert((await page.textContent('#dailyBar')).includes('처음 코드'), '두 번째는 처음 코드 안내');
  assert(await page.inputValue('#editor') === l.starter, '전에 푼 실습인데 처음 코드가 아님');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});

// ---------- 기억 그림(R-3) ----------
check('기억 그림: 딕셔너리는 이름표 서랍, 재귀는 호출 더미(위가 지금), 돌려줄 때 돌려준 값', async () => {
  const page = await open(); await ready(page);
  await page.fill('#editor', 'age = {"지민": 14}\nage["서준"] = 15\ndef fact(n):\n    if n == 1:\n        return 1\n    return n * fact(n - 1)\nprint(fact(3))');
  await page.click('#stepBtn'); await page.waitForSelector('#stepPanel:not([hidden])');
  for (let i = 0; i < 2; i++) await page.click('#stepNext');
  const keys = await page.$$eval('#varBoxes .box.dict .dk', e => e.map(x => x.textContent));
  assert(JSON.stringify(keys) === JSON.stringify(["'지민'", "'서준'"]), '서랍 이름표: ' + keys);
  let pile = [];
  for (let i = 0; i < 20 && pile.length < 4; i++) { await page.click('#stepNext'); pile = await page.$$eval('#callPile .pile-row', e => e.map(x => x.textContent)); }
  assert(pile[0].includes('n = 1') && pile[0].includes('지금') && pile[1].includes('n = 2') && pile[2].includes('n = 3') && pile[3].includes('바깥'), '호출 더미: ' + pile.join(' | '));
  assert(await page.$eval('#varBoxes', e => e.lastElementChild.id === 'callPile'), '호출 더미가 맨 위(마지막 자식)가 아님');
  let back = '';
  for (let i = 0; i < 10 && !back; i++) { await page.click('#stepNext'); back = await page.$eval('#callPile', e => e.querySelector('.pile-row.back')?.textContent || '').catch(() => ''); }
  assert(back.includes('1 돌려주고'), '돌려준 값: ' + back);
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});

// ---------- 버그 잡기(R-2) ----------
check('버그: 「🐞 버그」로 열고, 틀린 줄을 고르면 괜찮다고, 맞는 줄을 고르면 고치기로, 답을 바로 찍으면 막고, 고치면 정답·진도 저장', async () => {
  const page = await open(); await ready(page);
  await page.waitForSelector('#bugBtn', { timeout: 15000 });
  await page.click('#bugBtn'); await page.waitForSelector('#bugPanel[open] .bg-line');
  const b = await page.evaluate(async () => (await import('./js/bugs/py.js')).default.u1[0]);
  const other = b.bad[0] === 1 ? 2 : 1;
  await page.locator('#bugBody .bg-line').nth(other - 1).click();
  assert((await page.textContent('#bugBody .bg-bad')).includes('괜찮아요'), '틀린 줄 고르기 안내');
  await page.locator('#bugBody .bg-line').nth(b.bad[0] - 1).click(); await page.waitForSelector('#bugBody .bg-edit');
  await page.fill('#bugBody .bg-edit', 'x = 1\ny = 2\nz = 3\nprint(' + JSON.stringify(b.out) + ')\nw = 4');
  await page.click('#bugBody .bg-go'); await page.waitForSelector('#bugBody .bg-bad', { timeout: 30000 });
  assert((await page.textContent('#bugBody .bg-bad')).includes('너무 많이'), '통째로 다시 쓰기를 안 막음: ' + await page.textContent('#bugBody .bg-bad'));
  await page.fill('#bugBody .bg-edit', b.fix); await page.click('#bugBody .bg-go'); await page.waitForSelector('#bugBody .bg-ok', { timeout: 30000 });
  assert(await page.isVisible('#bugBody .bg-plus'), '고친 줄 보기 없음');
  const st = await page.evaluate(() => JSON.parse(localStorage.getItem('coding-lab-v2')).bugs?.py?.u1);
  assert(JSON.stringify(st) === '[0]', '진도 저장: ' + JSON.stringify(st));
  await page.click('#bugPanel [data-close]');
  assert((await page.textContent('#bugBtn')).includes('1/3'), '단추 글: ' + await page.textContent('#bugBtn'));
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});

// ---------- 도전 실습(C-4) ----------
for (const [f, rt, fn, name] of [['py', 'python', 'createPythonRunner', 'Python'], ['r', 'r', 'createRRunner', 'R'], ['c', 'c', 'createCRunner', 'C']]) {
  check('도전 실습(' + name + '): 모든 실습의 정답이 모든 검사 사례를 통과', async () => {
    const page = await open();
    const ok = await page.evaluate(async f => (await import('./js/courses/plus-index.js')).PLUS_LANGS.includes(f), f);
    if (!ok) { await page.context().close(); return; }
    const bad = await courseSolutions(page, './js/courses/' + f + '-plus.js', './js/runtime/' + rt + '.js', fn);
    assert(bad.length === 0, bad.join(' / '));
    await page.context().close();
  });
}
check('도전 실습: 🚀 칸으로 열고, 도전 문제는 힌트·정답 잠금(두 번·세 번), 풀면 지도에 「도전 성공」, 기본 과정으로', async () => {
  const page = await open(); await ready(page);
  await page.waitForSelector('#plusStop button'); await page.click('#plusStop button');
  await page.waitForFunction(() => /^pyp-/.test(document.getElementById('guide').dataset.lesson));
  assert((await page.textContent('#partStop')).includes('기본 과정'), '도전 과정에서 길 끝 칸: ' + await page.textContent('#partStop'));
  assert(!(await page.isVisible('#plusStop')), '도전 과정인데 🚀 칸이 또 보임');
  const course = await page.evaluate(async () => (await import('./js/courses/py-plus.js')).default);
  const i = course.lessons.findIndex(l => l.challenge), l = course.lessons[i];
  await page.click('#mapBtn'); await page.waitForSelector('#mapPanel[open] #mapTabs .map-tab.on');
  assert((await page.textContent('#mapTabs .map-tab.on')).includes('도전'), '지도 탭: ' + await page.textContent('#mapTabs .map-tab.on'));
  assert(await page.locator('#unitMap .map-row.ch-row').count() === 10, '지도의 도전 문제 수');
  await page.click('#unitMap [data-lesson="' + l.id + '"]');
  await page.waitForFunction(id => document.getElementById('guide').dataset.lesson === id, l.id);
  assert(await page.isVisible('#chBadge'), '도전 문제 표시 없음');
  await page.click('#hintNext');
  assert(await page.isVisible('#chLock') && !(await page.locator('#hintList li').count()), '실행 전인데 힌트가 열림');
  const wrong = l.kind === 'blank' ? l.starter.replaceAll('___', '0') : 'print("?")';
  for (let k = 0; k < 2; k++) { await page.fill('#editor', wrong); await page.click('#runBtn'); await page.waitForFunction(() => !document.getElementById('runBtn').disabled, null, { timeout: 60000 }); }
  await page.click('#hintNext'); await page.click('#hintNext'); await page.click('#hintNext');
  assert(await page.locator('#hintList li').count() === 3, '두 번 실행 뒤 힌트 3개가 안 열림');
  await page.click('#showSolution');
  assert(await page.isVisible('#chLock') && !(await page.isVisible('#solutionBox')), '두 번만에 정답이 열림');
  await page.fill('#editor', l.solution); await page.fill('#stdin', l.cases[0].stdin.join('\n'));
  await page.click('#runBtn'); await page.waitForSelector('#passNext', { timeout: 60000 });
  await page.click('#mapBtn'); await page.waitForSelector('#mapPanel[open]');
  assert((await page.textContent('#unitMap [data-lesson="' + l.id + '"]')).includes('도전 성공'), '지도에 도전 성공 표시 없음');
  await page.click('#mapPanel [data-close]');
  await page.click('#partStop button');
  await page.waitForFunction(() => /^py-/.test(document.getElementById('guide').dataset.lesson));
  assert((await page.textContent('#plusStop')).includes('1 / 50'), '🚀 칸 진도: ' + await page.textContent('#plusStop'));
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});

// ---------- 오류·용어 사전(C-5) ----------
check('사전: 모든 칸을 진짜 실행기로 — 틀린 코드는 그 오류, 고친 코드·예시는 적힌 결과', async () => {
  const page = await open();
  const res = await page.evaluate(async () => {
    const { DICT_LANGS } = await import('./js/dict/index.js'), { checkDict } = await import('./js/dict-check.js'), out = [];
    for (const l of DICT_LANGS) { const r = await checkDict(l); out.push(...r.bad.map(b => l + ' ' + b)); }
    return out;
  });
  assert(res.length === 0, res.slice(0, 8).join(' / '));
  await page.context().close();
});
check('사전: 메뉴로 열고 탭·찾기·함께 보기·뒤로·단원 실습으로, R·C·MATLAB 사전도 열림', async () => {
  const page = await open(); await ready(page);
  await page.waitForSelector('#dictBtn:not([hidden])'); await page.click('#dictBtn');
  await page.waitForSelector('#dictPanel[open] .dc-item');
  assert(await page.locator('#dictPanel .dc-tab.on').getAttribute('data-tab') === 'errors', '처음 탭이 오류 사전이 아님');
  assert(await page.locator('#dictList .dc-item').count() === 40, '오류 목록 수: ' + await page.locator('#dictList .dc-item').count());
  await page.click('#dictPanel .dc-tab[data-tab="terms"]');
  assert(await page.locator('#dictList .dc-item').count() === 140, '용어 목록 수');
  await page.fill('#dictSearch', '리스트');
  const found = await page.locator('#dictList .dc-item').count();
  assert(found >= 2 && found < 200, '찾기 결과 수: ' + found);
  await page.locator('#dictList .dc-item[data-id="t-list"]').click();
  assert((await page.textContent('#dictDetail h3')).includes('리스트'), '리스트 칸이 안 열림');
  assert(await page.locator('#dictDetail .dc-langs > div').count() === 4, '네 언어 비교 칸');
  const chip = page.locator('#dictDetail .dc-chip:not(.go)').first(), chipName = await chip.textContent();
  await chip.click();
  assert((await page.textContent('#dictDetail h3')) === chipName, '함께 보기로 안 옮겨 감');
  await page.click('#dictDetail .dc-back');
  assert((await page.textContent('#dictDetail h3')).includes('리스트'), '뒤로가 안 됨');
  const go = page.locator('#dictDetail .dc-chip.go', { hasText: '실습' });
  if (await go.count()) {
    await go.click(); await page.waitForFunction(() => !document.getElementById('dictPanel').open);
    const unit = await page.evaluate(async () => { const d = await (await import('./js/dict/index.js')).loadDict('py'); return d.terms.find(t => t.id === 't-list').unit; });
    const lessonUnit = await page.evaluate(async id => (await import('./js/courses/py.js')).default.lessons.find(l => l.id === id)?.unit, await page.getAttribute('#guide', 'data-lesson'));
    assert(lessonUnit === unit, '단원 실습 단추가 다른 단원을 엶: ' + lessonUnit + ' ≠ ' + unit);
  } else await page.click('#dictPanel [data-close]');
  for (const [l, word] of [['r', '벡터'], ['c', '배열'], ['m', '행렬']]) {
    await page.selectOption('#langSel', l); await page.waitForSelector('#dictBtn:not([hidden])');
    await page.waitForFunction(() => !document.getElementById('dictPanel').open);
    await page.click('#dictBtn'); await page.waitForSelector('#dictPanel[open] .dc-item');
    assert(await page.locator('#dictList .dc-item').count() === 40, l + ' 오류 목록 수');
    await page.fill('#dictSearch', word);
    assert(await page.locator('#dictList .dc-item').count() >= 1, l + ' 사전에서 「' + word + '」를 못 찾음');
    await page.click('#dictPanel [data-close]');
  }
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});
check('사전: 실행 오류가 나면 「사전에서 자세히」로 그 오류 칸이 열림', async () => {
  const page = await open(); await ready(page);
  await runCode(page, 'nums = [3, 5, 8]\nfor i in range(4):\n    print(nums[i])');
  await page.waitForSelector('#errBox #dictJump');
  assert((await page.textContent('#dictJump')).includes('IndexError'), '단추 글: ' + await page.textContent('#dictJump'));
  await page.click('#dictJump'); await page.waitForSelector('#dictPanel[open] #dictDetail h3');
  assert((await page.textContent('#dictDetail h3')).includes('IndexError'), '열린 칸: ' + await page.textContent('#dictDetail h3'));
  assert(await page.isVisible('#dictDetail .dc-out.err'), '틀린 코드의 오류 원문 칸이 없음');
  await page.click('#dictPanel [data-close]');
  await runCode(page, 'print("안녕"'); await page.waitForSelector('#errBox #dictJump');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});
check('사전: 안내 글 속 용어에 점선 밑줄 → 말풍선 → 사전의 그 용어', async () => {
  const page = await open(); await ready(page);
  const id = await page.evaluate(async () => {
    const d = await (await import('./js/dict/index.js')).loadDict('py'), { findTerms } = await import('./js/dict-check.js');
    return (await import('./js/courses/py.js')).default.lessons.find(l => findTerms(d, l.lead + ' ' + l.task).length)?.id;
  });
  assert(id, '밑줄이 그어질 실습이 하나도 없음');
  await page.click('#mapBtn'); await page.click(`#unitMap [data-lesson="${id}"]`);
  await page.waitForSelector('#guide .dc-term');
  const n = await page.locator('#guide .dc-term').count();
  assert(n >= 1 && n <= 4, '밑줄 수: ' + n);
  const term = page.locator('#guide .dc-term').first(), tid = await term.getAttribute('data-term');
  await term.hover(); await page.waitForSelector('#dictTip:not([hidden])');
  await page.click('#dictTip .dc-tip-go'); await page.waitForSelector('#dictPanel[open]');
  assert(await page.locator(`#dictList .dc-item.on[data-id="${tid}"]`).count() === 1, '말풍선에서 연 용어가 안 골라짐');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});
check('사전: 3D 사전 방에서 칸을 옮기고, 닫으면 창으로 돌아감', async () => {
  const page = await openWork3d();
  await page.waitForSelector('#dictBtn:not([hidden])'); await page.click('#dictBtn');
  await page.waitForFunction(() => document.body.classList.contains('room-dict'));
  await page.locator('.sheet3d #dictList .dc-item').nth(3).click();
  assert(await page.locator('.sheet3d #dictList .dc-item.on').count() === 1, '3D 방에서 칸이 안 골라짐');
  await page.click('.sheet3d [data-close]');
  await page.waitForFunction(() => !document.body.classList.contains('room-dict') && !!document.querySelector('#dictPanel #dictBody'));
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.done();
});

check('갤러리: 모든 작품을 진짜 실행기로 — 적힌 결과와 같음', async () => {
  const page = await open();
  const res = await page.evaluate(async () => {
    const { GALLERY_LANGS } = await import('./js/gallery/index.js'), { checkGallery } = await import('./js/gallery-check.js'), out = [];
    for (const l of GALLERY_LANGS) { const r = await checkGallery(l); out.push(...r.bad.map(b => l + ' ' + b)); }
    return out;
  });
  assert(res.length === 0, res.slice(0, 6).join(' / '));
  await page.context().close();
});
check('갤러리: 첫 화면에서 열고 분야·작품 고르기 → 자유 실습장으로 가져가 실행, 자유 실습장 단추로도 열림', async () => {
  const page = await open({ home: true });
  await page.waitForSelector('#galleryHome:not([hidden])'); await page.click('#galleryHome');
  await page.waitForSelector('#galleryPanel[open] .gl-item');
  assert(await page.locator('#galleryList .gl-item').count() === 40, '작품 수: ' + await page.locator('#galleryList .gl-item').count());
  await page.click('#galleryPanel .gl-tab[data-cat="game"]');
  assert(await page.locator('#galleryList .gl-item').count() === 10, '분야 탭 작품 수');
  await page.locator('#galleryList .gl-item').nth(2).click();
  const id = await page.getAttribute('#galleryList .gl-item.on', 'data-id');
  const w = await page.evaluate(async id => (await (await import('./js/gallery/index.js')).loadGallery('py')).find(x => x.id === id), id);
  assert((await page.textContent('#galleryDetail h3')).includes(w.t), '자세히 제목');
  assert(await page.locator('#galleryDetail .gl-try li').count() === 3, '도전 3개');
  await page.click('#galleryTake');
  await page.waitForFunction(() => !document.getElementById('galleryPanel').open && document.body.classList.contains('mode-free'));
  assert(await page.inputValue('#editor') === w.code, '가져온 코드가 다름');
  assert((await page.textContent('#filename')).startsWith(w.t.replace(/[\\/:*?"<>|]/g, '').slice(0, 10)), '파일 이름: ' + await page.textContent('#filename'));
  await ready(page); await page.click('#runBtn');
  await page.waitForFunction(() => /실행 완료|오류/.test(document.getElementById('runState').textContent), null, { timeout: 60000 });
  const out = (await page.textContent('#out')).replace(/\s+$/gm, '').trimEnd();
  assert(out === w.out.replace(/\s+$/gm, '').trimEnd(), '자유 실습장 실행 결과가 다름: ' + JSON.stringify(out.slice(0, 80)));
  await page.click('#freeGallery'); await page.waitForSelector('#galleryPanel[open] .gl-item');
  await page.click('#galleryPanel [data-close]');
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});
check('갤러리: R·C 는 자유 실습장으로 가져가고, MATLAB 은 「MATLAB에서 돌리면」과 코드 복사', async () => {
  const page = await open({ home: true });
  for (const l of ['r', 'c', 'm']) {
    await page.selectOption('#langSel', l);
    await page.waitForSelector('#galleryHome:not([hidden])'); await page.click('#galleryHome');
    await page.waitForSelector('#galleryPanel[open] .gl-item');
    assert(await page.locator('#galleryList .gl-item').count() === 40, l + ' 작품 수');
    const take = await page.textContent('#galleryTake'), lbl = await page.locator('#galleryDetail .gl-lbl').nth(1).textContent();
    if (l === 'm') { assert(take.includes('코드 복사'), 'MATLAB 단추: ' + take); assert(lbl.includes('MATLAB에서 돌리면'), 'MATLAB 결과 이름: ' + lbl); await page.click('#galleryPanel [data-close]'); }
    else {
      assert(take.includes('자유 실습장'), l + ' 단추: ' + take);
      await page.click('#galleryTake'); await page.waitForFunction(() => document.body.classList.contains('mode-free'));
      assert((await page.textContent('#filename')).endsWith(l === 'r' ? '.R' : '.c'), l + ' 파일 이름: ' + await page.textContent('#filename'));
      await page.click('#homeLink');
    }
  }
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.context().close();
});
check('갤러리: 3D 갤러리 방에서 작품을 옮기고, 닫으면 창으로 돌아감', async () => {
  const page = await open3d(); await on3d(page);
  await page.waitForSelector('#galleryHome:not([hidden])'); await page.click('#galleryHome');
  await page.waitForFunction(() => document.body.classList.contains('room-gallery'), null, { timeout: 20000 });
  await page.locator('.sheet3d #galleryList .gl-item').nth(5).click();
  assert(await page.locator('.sheet3d #galleryList .gl-item.on').count() === 1, '3D 방에서 작품이 안 골라짐');
  await page.click('.sheet3d [data-close]');
  await page.waitForFunction(() => !document.body.classList.contains('room-gallery') && !!document.querySelector('#galleryPanel #galleryBody'));
  assert(page.errors.length === 0, '오류: ' + page.errors.join(' | '));
  await page.done();
});

// ---------- 실행 ----------
let failed = 0;
for (const c of checks) {
  if (only && !c.name.includes(only)) continue;
  try { await c.fn(); console.log('✔', c.name); }
  catch (e) { failed++; console.log('✘', c.name, '\n   ', process.env.FULL ? e.message : e.message.split('\n')[0]); }
}
await browser.close();
server?.close();
console.log(failed ? `실패 ${failed}개` : '모두 통과');
process.exit(failed ? 1 : 0);
