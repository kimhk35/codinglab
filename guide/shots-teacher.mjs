// 설명서 교사편 사진: site/guide/img/t-*.jpg (가짜 로그인·가짜 반만 씀). 사용: node guide/shots-teacher.mjs [이름 일부…]
import { start, stop, newPage, mark as mark0, unmark, shot as shot0, signIn, seedProgress } from './env.mjs';
// 창(dialog)이 열려 있으면 번호 동그라미를 그 창 안으로 옮긴다(창은 맨 위 층이라 body 에 그린 표시가 가려짐)
async function mark(page, marks, o) {
  await mark0(page, marks, o);
  await page.evaluate(sel => { const t = document.querySelector(sel); const d = t?.closest('dialog[open]') || [...document.querySelectorAll('dialog[open]')].at(-1); if (d) document.querySelectorAll('.gd-mark').forEach(m => d.appendChild(m)); }, marks[0][0]);
}
// 사진 찍기 전 알림(저장했어요·새 배지)을 숨긴다 — 설명할 곳을 가림
async function shot(page, name, o) { await page.addStyleTag({ content: '#syncToast,#badgeToast{display:none!important}' }).catch(() => {}); return shot0(page, name, o); }

const only = process.argv.slice(2);
const want = n => !only.length || only.some(o => n.includes(o));
const fails = [];
async function step(name, fn) { if (!want(name)) return; try { await fn(); console.log('찍음', name); } catch (e) { fails.push(name); console.log('실패', name, String(e.message).split('\n')[0].slice(0, 200)); } }
const ready = p => p.waitForFunction(() => document.getElementById('runBtn')?.dataset.ready === '1' || document.body.classList.contains('mode-self'), null, { timeout: 90000 });
const closeDlg = (p, id) => p.evaluate(i => { const d = document.getElementById(i); if (d?.open) d.close(); }, id);
const CODE = 'scores = [90, 75, 88]\ntotal = 0\nfor s in scores:\n    total = total + s\nprint("합계:", total)\nprint("평균:", total / len(scores))';

const base = await start(5189);

// ───────── A. 선생님(로그인 전 → 로그인 → 반 만들기 → 반 화면 → 과제) ─────────
const tp = await newPage(base, { teacher: true, login: '김선생', seed: seedProgress({ py: 24 }) });
await tp.goto(base, { waitUntil: 'load' }); await tp.waitForTimeout(1500);

await step('t-home', async () => {
  await mark(tp, [['#langSel', '①'], ['#startBtn', '②'], ['#galleryHome', '③'], ['#bookHome', '④', 'tr']]);
  await shot(tp, 't-home'); await unmark(tp);
});
await step('t-login', async () => {
  await tp.waitForSelector('#acctBtn:not([hidden])');
  await mark(tp, [['#acctBtn', '①', 'tr']]); await shot(tp, 't-login-btn', { clip: 'header' }); await unmark(tp);
  await tp.click('#acctBtn'); await tp.waitForSelector('#loginPanel[open]'); await tp.waitForTimeout(300);
  await mark(tp, [['#loginGoogle', '①']]); await shot(tp, 't-login', { clip: '#loginPanel' }); await unmark(tp);
  await Promise.all([tp.waitForURL(u => !String(u).includes('access_token') && !String(u).includes('fake-sb')), tp.click('#loginGoogle')]);
  await tp.waitForFunction(() => document.getElementById('acctBtn')?.classList.contains('in')); await tp.waitForTimeout(800);
});
await step('t-menu', async () => {
  if (!(await tp.$('#acctBtn.in'))) await signIn(tp);
  await tp.click('#acctBtn'); await tp.waitForSelector('#amMake'); await tp.waitForTimeout(300);
  await mark(tp, [['#amMake', '①', 'l'], ['#amTeach0', '②', 'l']]);
  await shot(tp, 't-menu', { clip: '#acctMenu,#acctBtn', pad: 24 }); await unmark(tp);
});
await step('t-make', async () => {
  if (!(await tp.$('#amMake:visible'))) { await tp.click('#acctBtn'); await tp.waitForSelector('#amMake'); }
  await tp.click('#amMake'); await tp.waitForSelector('#cmName');
  await tp.fill('#cmName', '2학년 3반 파이썬'); await tp.waitForTimeout(200);
  await mark(tp, [['#cmName', '①'], ['#cmLang', '②'], ['#cmTeacher', '③'], ['#cmYes', '④']]);
  await shot(tp, 't-make', { clip: '#classPanel' }); await unmark(tp);
});
await step('t-code', async () => {
  await tp.click('#cmYes'); await tp.waitForSelector('#ctCode');
  await tp.waitForFunction(() => document.getElementById('ctList')?.textContent.includes('강')); await tp.waitForTimeout(300);
  await tp.evaluate(() => { const l = document.getElementById('ctLink'); l.textContent = l.textContent.replace(/^https?:\/\/[^/]+/, 'https://codinglab.mathmckay.kr'); });
  await mark(tp, [['#ctCode', '①'], ['#ctQr', '②'], ['#ctLink', '③'], ['#ctList', '④'], ['#ctView', '⑤']]);
  await shot(tp, 't-code', { clip: '#classPanel' }); await unmark(tp);
});
await step('t-newcode', async () => {
  await tp.click('#ctNew'); await tp.waitForSelector('#cfYes'); await tp.waitForTimeout(200);
  await mark(tp, [['#cfYes', '①']]); await shot(tp, 't-newcode', { clip: '#classPanel' }); await unmark(tp);
  await tp.click('#cfYes'); await tp.waitForSelector('#ctCode'); await tp.waitForTimeout(400);
});
await step('t-view', async () => {
  if (!(await tp.$('#ctView'))) throw new Error('반 코드 창 없음');
  await tp.click('#ctView'); await tp.waitForSelector('#tvTable'); await tp.waitForTimeout(500);
  await mark(tp, [['#tvCards', '①'], ['.tv-sort[data-k="done"]', '②'], ['.tv-name', '③', 'l'], ['.tv-tag.st', '④', 'l'], ['#tvStatus', '⑤', 'l']]);
  await shot(tp, 't-view'); await unmark(tp);
});
await step('t-heat', async () => {
  await tp.click('#tvHeat'); await tp.waitForSelector('#tvGrid'); await tp.waitForTimeout(300);
  await mark(tp, [['#tvGrid .tv-cell.hot', '①'], ['.tv-legend', '②', 'l'], ['#tvHot', '③', 'l']]);
  await shot(tp, 't-heat'); await unmark(tp);
  await tp.click('#tvGrid .tv-cell.hot'); await tp.waitForSelector('#tvCellInfo'); await tp.waitForTimeout(200);
  await tp.$eval('#tvCellInfo', e => e.scrollIntoView({ block: 'end' }));
  await mark(tp, [['#tvCellInfo', '①', 'l'], ['#tvOpenLesson', '②', 'l']]);
  await shot(tp, 't-heat-cell', { clip: '#teachPanel' }); await unmark(tp);
});
await step('t-detail', async () => {
  await tp.click('#tvStudents'); await tp.waitForSelector('#tvTable');
  await tp.click('.tv-name >> nth=1'); await tp.waitForSelector('#tvDetail'); await tp.waitForTimeout(300);
  await mark(tp, [['#tvDetail .tv-unit', '①', 'l'], ['#tvDetail .tv-stuck, #tvDetail .tv-box', '②', 'l'], ['#tvDetail .tv-hint', '③', 'l'], ['#tvBack', '④', 'l']]);
  await shot(tp, 't-detail'); await unmark(tp);
  await tp.click('#tvBack');
});
await step('t-assign-list', async () => {
  await tp.click('#tvAssign'); await tp.waitForSelector('.ta-card'); await tp.click('.ta-card .ta-who'); await tp.waitForTimeout(300);
  await mark(tp, [['#taNew', '①'], ['.ta-card', '②', 'tl'], ['.ta-card .ta-who', '③', 'l']]);
  await shot(tp, 't-assign-list'); await unmark(tp);
});
await step('t-assign-new', async () => {
  if (!(await tp.$('#taNew'))) { await tp.click('#tvAssign'); await tp.waitForSelector('#taNew'); }
  await tp.click('#taNew'); await tp.waitForSelector('#taUnit');
  await tp.fill('#taTitle', '4단원 반복 연습'); await tp.selectOption('#taUnit', 'u4');
  await tp.click('.ta-pick >> nth=0'); await tp.click('.ta-pick >> nth=2'); await tp.click('.ta-pick >> nth=-1'); await tp.waitForTimeout(300);
  await mark(tp, [['#taTitle', '①'], ['#taDue', '②'], ['#taUnit', '③'], ['.ta-pick', '④', 'l'], ['#taChosen', '⑤', 'l'], ['#taSave', '⑥']]);
  await shot(tp, 't-assign-new'); await unmark(tp);
  await tp.click('#taCancel'); await tp.waitForTimeout(200);
});
await step('t-heat-lesson', async () => {
  await tp.click('#tvHeat'); await tp.waitForSelector('#tvGrid'); await tp.click('#tvGrid .tv-cell.hot'); await tp.waitForSelector('#tvOpenLesson');
  await tp.click('#tvOpenLesson'); await ready(tp); await tp.waitForTimeout(800);
  await mark(tp, [['#guide', '①', 'tl'], ['#editor', '②', 'tl']]);
  await shot(tp, 't-heat-lesson'); await unmark(tp);
});
await step('t-delete', async () => {
  await tp.click('#acctBtn'); await tp.waitForSelector('#amTeach0'); await tp.click('#amTeach0'); await tp.waitForSelector('#tvCode');
  await tp.click('#tvCode'); await tp.waitForSelector('#ctDel'); await tp.click('#ctDel'); await tp.waitForSelector('#cfYes'); await tp.waitForTimeout(200);
  await mark(tp, [['#cfYes', '①']]); await shot(tp, 't-delete', { clip: '#classPanel' }); await unmark(tp);
  await tp.click('#cfNo'); await closeDlg(tp, 'classPanel');
});

// ───────── B. 실습 화면·수업 도구·AI·확인 화면(선생님 로그인 그대로) ─────────
await tp.goto(base + '#work'); await ready(tp); await tp.waitForTimeout(1000);
await closeDlg(tp, 'classPanel'); await closeDlg(tp, 'teachPanel');
await step('t-work', async () => {
  await mark(tp, [['#route', '①', 'tl'], ['#guide', '②', 'tl'], ['#editor', '③', 'tl'], ['#runBtn', '④'], ['#out', '⑤', 'tl']]);
  await shot(tp, 't-work'); await unmark(tp);
});
await step('t-route', async () => {
  await mark(tp, [['#route .stop', '①', 'l'], ['#partStop', '②', 'tl'], ['#plusStop', '③', 'tl']]);
  await shot(tp, 't-route', { clip: '#route', pad: 20 }); await unmark(tp);
});
await step('t-ai', async () => {
  await tp.$eval('#aiBox', e => e.scrollIntoView({ block: 'center' }));
  await tp.click('#aiBox .ai-btn[data-mode="why"]'); await tp.waitForFunction(() => !document.getElementById('aiAnswer').hidden); await tp.waitForTimeout(300);
  await mark(tp, [['#aiBox .ai-btns', '①', 'l'], ['#aiQuestion', '②', 'l'], ['#aiLeft', '③', 'tr'], ['#aiAnswer', '④', 'l']]);
  await shot(tp, 't-ai', { clip: '#aiBox', pad: 22 }); await unmark(tp);
});
await step('t-present-btn', async () => {
  await tp.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); await tp.waitForTimeout(300);
  await mark(tp, [['#presentBtn', '①', 'tr'], ['#stepBtn', '②', 'tr']]);
  await shot(tp, 't-present-btn'); await unmark(tp);
});
// 수업 도구는 자유 실습장 새 파일에서(채점 말이 끼지 않게), 화면을 조금 높게
const wp = await newPage(base, { h: 1000 });
async function freeFile() {
  await wp.goto(base); await wp.waitForTimeout(500); await wp.goto(base + '#free'); await wp.waitForSelector('#freePanel'); await wp.waitForTimeout(1500);
  await wp.click('.free-new'); await wp.fill('#freeName', '수업 예시'); await wp.click('.free-ask .go');
  await wp.fill('#editor', CODE); await wp.dispatchEvent('#editor', 'input'); await ready(wp); await wp.waitForTimeout(500);
}
if (['t-present', 't-step', 't-flow'].some(want)) await freeFile();
await step('t-present', async () => {
  await wp.click('#presentBtn'); await wp.waitForSelector('#presentPanel[open] .pr-code');
  await wp.keyboard.press('Enter'); await wp.waitForTimeout(2500); await shot(wp, 't-present');
  for (let i = 0; i < 6; i++) { await wp.keyboard.press('ArrowRight'); await wp.waitForTimeout(250); }
  await wp.waitForTimeout(600); await shot(wp, 't-present-step');
  await wp.keyboard.press('Escape'); await wp.waitForTimeout(400); await closeDlg(wp, 'presentPanel');
});
await step('t-step', async () => {
  await wp.click('#stepBtn'); await wp.waitForSelector('#stepPanel:not([hidden])');
  for (let i = 0; i < 6; i++) await wp.click('#stepNext');
  await wp.click('#stepFlowBtn'); await wp.waitForTimeout(800);
  await mark(wp, [['#stepNext', '①'], ['#stepSay', '②', 'l'], ['#stepFlowBtn', '③'], ['#stepExit', '④']]);
  await shot(wp, 't-step'); await unmark(wp);
  await wp.click('#stepExit'); await wp.waitForTimeout(300);
});
await step('t-flow', async () => {
  await wp.click('#flowTab'); await wp.waitForTimeout(900);
  await mark(wp, [['#flowTab', '①'], ['#flowHeat', '②'], ['#flowBig', '③'], ['#flowPng', '④']]);
  await shot(wp, 't-flow'); await unmark(wp);
});
console.log('도구 창 오류', wp.errs);
await step('t-check', async () => {
  await tp.click('#checkBtn'); await tp.waitForSelector('#checkScreen[open]'); await tp.waitForTimeout(500);
  await mark(tp, [['#checkName', '①', 'l'], ['#reportBtn', '②', 'l']]);
  await shot(tp, 't-check'); await unmark(tp);
});
await step('t-export', async () => {
  if (!(await tp.$('#checkScreen[open]'))) { await tp.click('#checkBtn'); await tp.waitForSelector('#checkScreen[open]'); }
  await tp.$eval('.check-files', e => e.scrollIntoView({ block: 'center' })); await tp.waitForTimeout(300);
  await mark(tp, [['#exportBtn', '①'], ['.check-files .import', '②']]);
  await shot(tp, 't-export', { clip: '.check-files', pad: 22 }); await unmark(tp);
  await tp.$eval('#offlineBox', e => e.scrollIntoView({ block: 'center' })); await tp.waitForTimeout(300);
  await mark(tp, [['#dlAll', '①']]); await shot(tp, 't-offline', { clip: '#offlineBox', pad: 16 }); await unmark(tp);
});
await step('t-report', async () => {
  if (!(await tp.$('#checkScreen[open]'))) { await tp.click('#checkBtn'); await tp.waitForSelector('#checkScreen[open]'); }
  await tp.click('#reportBtn'); await tp.waitForSelector('#reportPanel[open] .rp-page'); await tp.waitForTimeout(500);
  await tp.fill('#reportName', '7번 김민준'); await tp.waitForTimeout(200);
  await mark(tp, [['#reportName', '①', 'l'], ['#reportLang', '②', 'l']]);
  await shot(tp, 't-report'); await unmark(tp);
  await closeDlg(tp, 'reportPanel'); await closeDlg(tp, 'checkScreen');
});

// 첫 화면: 오늘의 문제
await step('t-daily', async () => {
  await tp.goto(base); await tp.waitForSelector('#dailyHome:not([hidden])', { timeout: 60000 }); await tp.waitForTimeout(800);
  await mark(tp, [['#dailyGo', '①']]); await shot(tp, 't-daily', { clip: '#dailyHome', pad: 26 }); await unmark(tp);
  await tp.click('#dailyGo'); await ready(tp); await tp.waitForSelector('#dailyBar'); await tp.waitForTimeout(600);
  await mark(tp, [['#dailyBar', '①', 'l']]); await shot(tp, 't-daily-bar'); await unmark(tp);
});

// 책 QR → 그 단원 바로 열기, 책 서가
await step('t-golink', async () => {
  await tp.goto(base + 'book/first-python.html'); await tp.waitForTimeout(1200);
  await tp.goto(base + 'book/first-python.html#ch4'); await tp.waitForTimeout(1200);
  const ok = await tp.evaluate(() => { const b = document.querySelectorAll('.box.lab')[3]; if (!b) return false; b.id = 'gdLab'; b.scrollIntoView({ block: 'center', behavior: 'instant' }); return true; });
  if (!ok) throw new Error('보이는 QR 상자 없음'); await tp.waitForTimeout(500);
  await mark(tp, [['#gdLab .qr', '①', 'tl']]); await shot(tp, 't-book-qr', { clip: '#gdLab', pad: 20 }); await unmark(tp);
  await tp.goto(base + '#go=py-u4'); await ready(tp); await tp.waitForTimeout(1000);
  await mark(tp, [['#route', '①', 'tl'], ['#guide', '②', 'tl']]); await shot(tp, 't-golink'); await unmark(tp);
});
await step('t-shelf', async () => {
  await tp.goto(base + 'book/'); await tp.waitForTimeout(1500); await shot(tp, 't-shelf');
});
console.log('선생님 창 오류', tp.errs);

// ───────── C. 수료증(파이썬 기본 과정을 다 마친 학생) ─────────
const cp = await newPage(base, { seed: seedProgress({ py: 100, name: '7번 김민준' }) });
await step('t-cert', async () => {
  await cp.goto(base + '#work'); await ready(cp); await cp.click('#checkBtn'); await cp.waitForSelector('#checkScreen[open]');
  await cp.click('#reportBtn'); await cp.waitForSelector('#reportPanel[open] .rp-page'); await cp.fill('#reportName', '7번 김민준');
  await cp.$eval('#reportCert', e => e.scrollIntoView({ block: 'center' })); await cp.waitForTimeout(500);
  await shot(cp, 't-cert', { clip: '#reportCert', pad: 16 });
});

// ───────── D. 학생 쪽(반 들어가기·과제 띠·반 나가기·로그인 없는 AI) ─────────
const jp = await newPage(base, { login: '김민준', w: 390, h: 844, scale: 2 });
await step('t-join', async () => {
  await jp.goto(base + '#join=K7QX2M'); await jp.waitForSelector('#loginPanel[open]'); await jp.waitForTimeout(300);
  await shot(jp, 't-join-login');
  await Promise.all([jp.waitForURL(u => !String(u).includes('access_token') && !String(u).includes('fake-sb')), jp.click('#loginGoogle')]);
  await jp.waitForSelector('#cjPeek.ok'); await jp.fill('#cjName', '7번 김민준'); await jp.waitForTimeout(300);
  await mark(jp, [['#cjCode', '①', 'l'], ['#cjPeek', '②', 'l'], ['#cjName', '③', 'l']]);
  await shot(jp, 't-join'); await unmark(jp);
});
await step('t-phone-band', async () => {
  await jp.click('#classPanel button.pri, #cjYes').catch(() => {}); await jp.waitForTimeout(800); await closeDlg(jp, 'classPanel');
  await jp.evaluate(() => { location.hash = ''; }); await jp.waitForSelector('#assignHome:not([hidden])'); await jp.waitForTimeout(400);
  await jp.$eval('#assignHome', e => e.scrollIntoView({ block: 'center', behavior: 'instant' })); await jp.waitForTimeout(300);
  await mark(jp, [['#assignHome', '①', 'tl']]); await shot(jp, 't-phone-band'); await unmark(jp);
});
const sp = await newPage(base, { login: '김민준', seed: seedProgress({ py: 24 }) });
await step('t-band', async () => {
  await sp.goto(base); await sp.waitForTimeout(800); await signIn(sp);
  await sp.waitForSelector('#assignHome:not([hidden])'); await sp.waitForTimeout(400);
  await mark(sp, [['#assignHome', '①', 'l'], ['#assignOpen', '②', 'tr']]); await shot(sp, 't-band'); await unmark(sp);
  await sp.click('#assignOpen'); await sp.waitForSelector('.ta-card.my'); await sp.waitForTimeout(300);
  await shot(sp, 't-mine', { clip: '#classPanel' });
  await closeDlg(sp, 'classPanel');
});
await step('t-leave', async () => {
  await sp.click('#acctBtn'); await sp.waitForSelector('#amLearn0'); await sp.click('#amLearn0'); await sp.waitForSelector('#clLeave'); await sp.waitForTimeout(200);
  await mark(sp, [['#clName', '①', 'l'], ['.cl-note', '②', 'l'], ['#clLeave', '③']]);
  await shot(sp, 't-leave', { clip: '#classPanel' }); await unmark(sp);
});
const ap = await newPage(base, {});
await step('t-ai-pass', async () => {
  await ap.goto(base + '#work'); await ready(ap); await ap.waitForSelector('#aiLogin:not([hidden])').catch(() => {});
  await ap.$eval('#aiBox', e => e.scrollIntoView({ block: 'center' })); await ap.waitForTimeout(300);
  await mark(ap, [['#aiPassRow', '①', 'l'], ['#aiLogin', '②', 'l']]);
  await shot(ap, 't-ai-pass', { clip: '#aiBox', pad: 22 }); await unmark(ap);
});
// AI 선생님 하루 한도에 닿았을 때(가짜 대답)
const lp = await newPage(base, { login: '김민준', ai: false });
await step('t-ai-limit', async () => {
  await lp.context().route('**/api/ai-teacher', r => r.fulfill({ status: 429, contentType: 'application/json', body: JSON.stringify({ ok: false, why: 'person', limit: 10 }) }));
  await lp.goto(base); await lp.waitForTimeout(600); await signIn(lp); await lp.goto(base + '#work'); await ready(lp);
  await lp.$eval('#aiBox', e => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await lp.click('#aiBox .ai-btn[data-mode="hint"]'); await lp.waitForFunction(() => !document.getElementById('aiAnswer').hidden); await lp.waitForTimeout(300);
  await mark(lp, [['#aiAnswer', '①', 'l']]); await shot(lp, 't-ai-limit', { clip: '#aiBox', pad: 22 }); await unmark(lp);
});
console.log('학생 창 오류', [...cp.errs, ...jp.errs, ...sp.errs, ...ap.errs]);
console.log('실패', fails);
await stop();
