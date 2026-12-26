// 설명서 학생편 사진: node guide/shots-student.mjs [이름 일부만 다시 찍기 …]
// 결과 = site/guide/img/s-*.jpg. 가짜 진도·가짜 로그인·가짜 AI 대답만 씀(진짜 서버·돈 안 씀).
import { start, stop, newPage, mark as mark0, unmark, shot, signIn, seedProgress } from './env.mjs';

const only = process.argv.slice(2);
const base = await start(5188);
const ready = p => p.waitForFunction(() => document.getElementById('runBtn')?.dataset.ready === '1' || document.body.classList.contains('mode-self'), null, { timeout: 90000 });
const fails = [];
const day = n => { const d = new Date(Date.now() + n * 864e5); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
const day2 = n => { const d = new Date(Date.now() + n * 864e5); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

// 묶음 하나 = 창 하나. 실패해도 다음 묶음은 계속.
async function job(name, fn, opts = {}) {
  if (only.length && !only.some(o => name.includes(o))) return;
  const p = await newPage(base, opts);
  await p.context().addInitScript(() => addEventListener('DOMContentLoaded', () => { const st = document.createElement('style'); st.textContent = '#badgeToast,#syncToast{display:none!important}'; document.head.appendChild(st); }));
  try { await fn(p); console.log('찍음', name); }
  catch (e) { fails.push(name); console.log('실패', name, e.message.split('\n')[0]); await shot(p, '_fail-' + name).catch(() => {}); }
  if (p.errs.length) console.log('  화면 오류', name, p.errs.slice(0, 3));
  await p.context().close();
}
const goWork = async (p, hash = '#work') => { await p.goto(base + hash, { waitUntil: 'load' }); await ready(p); await p.waitForTimeout(500); };
const setCode = (p, code, stdin = '') => p.evaluate(([c, s]) => { const e = document.getElementById('editor'); e.value = c; e.dispatchEvent(new Event('input')); const i = document.getElementById('stdin'); if (i) { i.value = s; i.dispatchEvent(new Event('input')); } }, [code, stdin]);
const openLesson = async (p, id) => { await p.click('#mapBtn'); await p.waitForSelector('#mapPanel[open]'); await p.waitForTimeout(200); await p.evaluate(id => document.querySelector(`#unitMap [data-lesson="${id}"]`).click(), id); await p.waitForFunction(id => document.getElementById('guide').dataset.lesson === id, id); await p.waitForTimeout(400); };
const lessonOf = (p, id) => p.evaluate(async id => { const lg = id.split('-')[0]; const f = { py: 'py', r: 'r', c: 'c', m: 'matlab' }[lg] || lg; const k = (await import('./js/courses/' + lg + '.js')).default; const l = k.lessons.find(x => x.id === id); return { solution: l.solution, stdin: (l.cases?.[0]?.stdin || l.tests?.[0]?.stdin || []) }; }, id);
const runAndWait = async p => { await p.click('#runBtn'); await p.waitForFunction(() => /오류|완료|정답|다르/.test(document.getElementById('runState').textContent), null, { timeout: 60000 }); await p.waitForTimeout(700); };
const SEED = () => { const s = seedProgress({ py: 24 }); const t = Date.now(); s.badges = { first: t, run1: t, unit1: t, star10: t, step10: t, days3: t }; s.stats.runs = 60; return s; };
// 번호 동그라미: 열린 창(dialog)이 있으면 그 안으로 옮겨야 창 위에 보인다
const mark = async (p, marks, o) => { await mark0(p, marks, o); await p.evaluate(() => { const d = [...document.querySelectorAll('dialog[open]')].pop(); if (d) document.querySelectorAll('.gd-mark').forEach(m => d.appendChild(m)); }); };

// ── 1장 코딩랩은 이런 곳 ──
await job('home', async p => {
  await p.goto(base, { waitUntil: 'load' }); await p.waitForTimeout(1200);
  await mark(p, [['#langSel', '①'], ['#startBtn', '②'], ['#bookHome', '③'], ['#demo', '④']]);
  await shot(p, 's-home');
}, { seed: SEED() });
await job('menu', async p => {
  await p.goto(base, { waitUntil: 'load' }); await p.waitForTimeout(1000);
  await mark(p, [['#langSel', '①'], ['#mapBtn', '②'], ['#reviewBtn', '③'], ['#freeBtn', '④'], ['#checkBtn', '⑤'], ['#dictBtn', '⑥'], ['#helpBtn', '⑦'], ['#acctBtn', '⑧']]);
  await shot(p, 's-menu', { clip: 'header', pad: 0 });
}, { w: 1600, seed: SEED() });
await job('home3d', async p => {
  await p.goto(base, { waitUntil: 'load' }); await p.waitForTimeout(6500);
  await shot(p, 's-home3d');
}, { three: 'full', seed: SEED() });

// ── 2장 첫 실습 ──
await job('work', async p => {
  await goWork(p);
  await mark(p, [['#route', '①'], ['#guide', '②'], ['.codewrap', '③'], ['#stdin', '④'], ['#runBtn', '⑤'], ['#stepBtn', '⑥'], ['.console', '⑦']]);
  await shot(p, 's-work');
}, { seed: SEED() });
await job('wrong', async p => {
  await goWork(p);
  await setCode(p, 'for i in range(3):\n    print("할 수 있어!")');
  await runAndWait(p); await p.locator('.console').scrollIntoViewIfNeeded(); await p.waitForTimeout(300);
  await mark(p, [['#runBtn', '①'], ['#diff', '②']]);
  await shot(p, 's-wrong', { clip: '.run-row,.console' });
}, { seed: SEED(), h: 1100 });
await job('pass', async p => {
  await goWork(p);
  const l = await lessonOf(p, 'py-u4-01');
  await setCode(p, l.solution, [].concat(l.stdin).join('\n'));
  await runAndWait(p); await p.waitForSelector('#passNext', { timeout: 30000 }); await p.waitForTimeout(1800);
  await p.locator('#passNext').scrollIntoViewIfNeeded(); await p.waitForTimeout(300);
  await mark(p, [['#diff .pass-card', '①'], ['#nextBadge', '②'], ['#passNext', '③']]);
  await shot(p, 's-pass', { clip: '.console' });
}, { seed: SEED(), h: 1100 });
await job('matlab', async p => {
  await goWork(p); await p.selectOption('#langSel', 'm'); await p.waitForFunction(() => document.getElementById('guide').dataset.lesson?.startsWith('m-'));
  await openLesson(p, 'm-u1-02'); await p.click('#cmpBtn'); await p.waitForSelector('#selfDone'); await p.waitForTimeout(600);
  await p.locator('#selfDone').scrollIntoViewIfNeeded(); await p.waitForTimeout(300);
  await mark(p, [['#cmpBtn', '①'], ['#diff', '②'], ['#selfDone', '③']]);
  await shot(p, 's-matlab', { clip: '.ide' });
}, { seed: SEED(), h: 1300 });

// ── 3장 막혔을 때 ──
await job('hint', async p => {
  await goWork(p); await p.click('#hintNext'); await p.waitForTimeout(300); await p.click('#hintNext').catch(() => {}); await p.waitForTimeout(300);
  await mark(p, [['#hintList', '①'], ['#hintNext', '②'], ['#showSolution', '③']]);
  await shot(p, 's-hint', { clip: '#guide' });
}, { seed: SEED(), h: 1000 });
await job('pinpoint', async p => {
  await goWork(p);
  await setCode(p, 'score = 90\nif score >= 60\n    print("통과")');
  await runAndWait(p);
  await mark(p, [['#errBox', '①']]);
  await shot(p, 's-pinpoint', { clip: '.ide' });
}, { seed: SEED() });
await job('dict', async p => {
  await goWork(p);
  await setCode(p, 'nums = [3, 5, 8]\nfor i in range(4):\n    print(nums[i])');
  await runAndWait(p); await p.waitForSelector('#dictJump', { timeout: 30000 });
  await p.locator('#dictJump').scrollIntoViewIfNeeded(); await p.waitForTimeout(300);
  await mark(p, [['#errBox', '①'], ['#dictJump', '②']]);
  await shot(p, 's-dict-jump', { clip: '.console' });
  await unmark(p); await p.click('#dictJump'); await p.waitForSelector('#dictPanel[open]'); await p.waitForTimeout(600);
  await mark(p, [['#dictSearch', '①'], ['#dictBody .dc-tab', '②']]);
  await shot(p, 's-dict');
}, { seed: SEED() });
await job('step', async p => {
  await goWork(p);
  await setCode(p, 'total = 0\nfor i in range(1, 5):\n    total = total + i\nprint(total)');
  await p.click('#stepBtn'); await p.waitForSelector('#stepPanel:not([hidden])', { timeout: 60000 });
  for (let i = 0; i < 5; i++) await p.click('#stepNext');
  await p.waitForTimeout(600);
  await mark(p, [['#lineMark', '①', 'l'], ['#stepSay', '②'], ['#stepNext', '③'], ['#varBoxes', '④']]);
  await shot(p, 's-step', { clip: '.codewrap,#stepPanel .step-ctrl,#varBoxes' });
}, { seed: SEED(), h: 1100 });
await job('memory', async p => {
  await goWork(p);
  await setCode(p, 'age = {"지민": 14, "서준": 15}\nage["하윤"] = 13\n\ndef fact(n):\n    if n == 1:\n        return 1\n    return n * fact(n - 1)\n\nprint(fact(3))\nprint(age)');
  await p.click('#stepBtn'); await p.waitForSelector('#stepPanel:not([hidden])', { timeout: 60000 });
  for (let i = 0; i < 9; i++) { await p.click('#stepNext'); await p.waitForTimeout(80); }
  await p.$eval('#varBoxes', e => e.scrollIntoView({ block: 'center' })); await p.waitForTimeout(500);
  await mark(p, [['#callPile', '①'], ['#varBoxes .box.dict', '②']]);
  await shot(p, 's-memory', { clip: '#varBoxes', pad: 24 });
}, { seed: SEED(), h: 1300 });
await job('flow', async p => {
  await goWork(p);
  await setCode(p, 'scores = [90, 75, 88]\nfor s in scores:\n    if s >= 80:\n        print(s, "합격")\n    else:\n        print(s, "다시")\n');
  await p.click('#flowTab'); await p.waitForTimeout(900);
  await mark(p, [['#flowTab', '①'], ['#flowHeat', '②'], ['#flowBig', '③']]);
  await shot(p, 's-flow', { clip: '.ide' });
}, { seed: SEED(), h: 900 });
await job('ai', async p => {
  await goWork(p); await signIn(p); await ready(p); await p.waitForTimeout(600);
  await setCode(p, 'total = 0\nfor i in range(1, 5):\n    total = total + i\nprint(total)');
  await p.locator('#aiBox').scrollIntoViewIfNeeded();
  await p.click('#aiBox .ai-btn[data-mode="why"]'); await p.waitForSelector('#aiAnswer:not([hidden])'); await p.waitForTimeout(500);
  await mark(p, [['#aiBox .ai-btns', '①'], ['#aiQuestion', '②'], ['#aiAnswer', '③']]);
  await shot(p, 's-ai', { clip: '#aiBox', pad: 24 });
}, { seed: SEED(), h: 1000 });

// ── 4장 더 공부하기 ──
await job('cards', async p => {
  await goWork(p); await mark(p, [['#cardsBtn', '①'], ['#quizBtn', '②'], ['#puzzleBtn', '③'], ['#bugBtn', '④']]);
  await shot(p, 's-meta-btns', { clip: '#guide .meta-btns', pad: 26 });
  await unmark(p); await p.click('#cardsBtn'); await p.waitForSelector('#conceptPanel[open]'); await p.waitForTimeout(700);
  await shot(p, 's-cards');
}, { seed: SEED() });
await job('quiz', async p => {
  await goWork(p); await p.click('#quizBtn'); await p.waitForSelector('#quizPanel[open] .qz-pick'); await p.waitForTimeout(400);
  const unit = await p.evaluate(() => document.getElementById('guide').dataset.lesson.split('-')[1]);
  const A = await p.evaluate(async u => { const all = (await import('./js/quizzes/py.js')).default; return all[u].map(q => q.ok); }, unit);
  await p.locator('.qz-pick').nth(((A[0] ?? 0) + 1) % 4).click(); await p.waitForTimeout(400);
  const sb = p.locator('.qz-step-btn'); if (await sb.count()) { await sb.click(); await p.waitForSelector('.qz-steps .hl', { timeout: 40000 }); await p.click('.qz-steps .main'); await p.click('.qz-steps .main'); }
  await p.waitForTimeout(400); await p.locator('.qz-steps').scrollIntoViewIfNeeded().catch(() => {});
  await shot(p, 's-quiz-wrong');
}, { seed: SEED(), h: 900 });
await job('puzzle', async p => {
  await goWork(p); await p.click('#puzzleBtn'); await p.waitForSelector('#puzzlePanel[open] .pz-line');
  const unit = await p.evaluate(() => document.getElementById('guide').dataset.lesson.split('-')[1]);
  const pz = await p.evaluate(async u => (await import('./js/puzzles/index.js')).loadPuzzles('py').then(a => a[u][0]), unit);
  for (const line of pz.lines.slice(0, 2)) await p.locator('#puzzleBody .pz-pool .pz-line', { hasText: line.trim() }).first().click();
  await p.waitForTimeout(300);
  await mark(p, [['#puzzleBody .pz-pool', '①'], ['#puzzleBody .pz-go', '②']]);
  await shot(p, 's-puzzle');
}, { seed: SEED(), h: 860 });
await job('bug', async p => {
  await goWork(p); await p.click('#bugBtn'); await p.waitForSelector('#bugPanel[open] .bg-line');
  const unit = await p.evaluate(() => document.getElementById('guide').dataset.lesson.split('-')[1]);
  const bg = await p.evaluate(async u => (await import('./js/bugs/index.js')).loadBugs('py').then(a => a[u][0]), unit);
  await p.locator('#bugBody .bg-line').nth(bg.bad[0] - 1).click(); await p.waitForSelector('#bugBody .bg-edit, #bugBody .bg-ok');
  await p.waitForTimeout(300);
  await mark(p, [['#bugBody .bg-edit', '①'], ['#bugBody .bg-go', '②']]);
  await shot(p, 's-bug');
}, { seed: SEED(), h: 860 });
const REV = () => { const s = SEED(); const now = Date.now(), d = 864e5; s.review = { py: { 'py-u2-03': { miss: 3, saw: false, stage: 1, due: now - d, why: 'miss' }, 'py-u2-07': { miss: 0, saw: true, stage: 1, due: now - 2 * d, why: 'saw' }, 'py-u3-02': { miss: 2, saw: false, stage: 2, due: now + 2 * d, why: 'miss' } } }; s.daily = [day(-3), day(-2), day(-1)]; return s; };
await job('review', async p => {
  await p.goto(base, { waitUntil: 'load' }); await p.waitForTimeout(1000);
  await mark(p, [['#reviewBtn', '①'], ['#reviewHome', '②'], ['#dailyHome', '③']]);
  await shot(p, 's-home-review');
}, { seed: REV() });
await job('math', async p => {
  await goWork(p);
  await mark(p, [['#partStop', '①'], ['#plusStop', '②']]);
  await shot(p, 's-route', { clip: '#route', pad: 20 });
}, { seed: SEED(), h: 1000 });
await job('plus', async p => {
  await goWork(p); await p.click('#plusStop button'); await p.waitForFunction(() => /p-c1-01$/.test(document.getElementById('guide').dataset.lesson));
  const id = await p.evaluate(async () => (await import('./js/courses/py-plus.js')).default.lessons.filter(x => x.challenge)[0].id);
  await p.click('#mapBtn'); await p.waitForTimeout(500);
  await p.evaluate(id => document.querySelector('[data-lesson="' + id + '"].map-row').click(), id);
  await p.waitForFunction(id => document.getElementById('guide').dataset.lesson === id, id); await p.waitForTimeout(800);
  await p.click('#hintNext'); await p.waitForSelector('#chLock:not([hidden])'); await p.waitForTimeout(300);
  await mark(p, [['#guide .ch-badge', '①'], ['#chLock', '②']]);
  await shot(p, 's-plus', { clip: '#guide' });
}, { seed: SEED(), h: 1000 });

// ── 5장 자유 실습장 ──
const FREE = () => { const s = SEED(); const now = Date.now(), h = 36e5; s.free = { py: { init: true, cur: '2', files: { '1': { name: '성적표', code: 'scores = [90, 75, 88]\ntotal = 0\nfor s in scores:\n    total = total + s\nprint("평균:", total / len(scores))\n', t: now - 30 * h }, '2': { name: '별찍기', code: 'n = int(input())\nfor i in range(n):\n    print("*" * (i + 1))\n', t: now - 3 * h } } } }; return s; };
await job('free', async p => {
  await p.goto(base + '#free', { waitUntil: 'load' }); await p.waitForSelector('#freePanel'); await ready(p); await p.waitForTimeout(600);
  await p.click('.free-file:has-text("별찍기")').catch(() => {}); await p.fill('#stdin', '4');
  await runAndWait(p);
  await mark(p, [['#freePanel .free-new', '①'], ['#freePanel .free-file', '②'], ['#freeGallery', '③'], ['#designTab', '④']]);
  await shot(p, 's-free');
}, { seed: FREE(), h: 860 });
await job('gallery', async p => {
  await p.goto(base, { waitUntil: 'load' }); await p.waitForTimeout(800);
  await p.click('#galleryHome'); await p.waitForSelector('#galleryPanel[open]'); await p.waitForTimeout(400);
  await p.click('#galleryPanel .gl-tab[data-cat="game"]'); await p.locator('#galleryPanel .gl-item').nth(0).click(); await p.waitForTimeout(400);
  await mark(p, [['#galleryPanel .gl-tab[data-cat="game"]', '①'], ['#galleryTake', '②']]);
  await shot(p, 's-gallery');
}, { seed: SEED(), h: 860 });
await job('design', async p => {
  await p.goto(base + '#free', { waitUntil: 'load' }); await p.waitForSelector('#freePanel'); await p.click('#designTab');
  const put = async (slot, kind, text) => { await p.click(`#designView .plus[data-slot="${slot}"]`); await p.click(`.design-kinds [data-kind="${kind}"]`); await p.fill('#designText', text); await p.click('#designEdit .go'); };
  await put('m:0', 'io', '점수 다섯 개 받기');
  await put('m:1', 'loop', '점수가 남았나?');
  await put('m.1b:0', 'if', '80점 이상인가?');
  await put('m.1b.0t:0', 'do', '합격 수 늘리기');
  await put('m:2', 'io', '합격 수 보이기');
  await p.waitForTimeout(400);
  await mark(p, [['#designTab', '①'], ['#designView .plus', '②'], ['#designCode', '③']]);
  await shot(p, 's-design', { clip: '.console' });
}, { seed: SEED(), h: 900 });

// ── 6장 내 기록 ──
await job('map', async p => {
  await goWork(p); await p.click('#mapBtn'); await p.waitForSelector('#mapPanel[open]'); await p.waitForTimeout(600);
  await shot(p, 's-map');
}, { seed: SEED() });
await job('check', async p => {
  await goWork(p); await p.click('#checkBtn'); await p.waitForSelector('#checkScreen[open]'); await p.waitForTimeout(500);
  await mark(p, [['#checkName', '①'], ['#badgeBtn', '②'], ['#reportBtn', '③'], ['#exportBtn', '④'], ['.check-files .import', '⑤']]);
  await shot(p, 's-check');
  await unmark(p); await p.click('#badgeBtn'); await p.waitForSelector('#badgePanel[open] .bw-card'); await p.waitForTimeout(500);
  await shot(p, 's-badges');
}, { seed: SEED() });
await job('report', async p => {
  await goWork(p); await p.click('#checkBtn'); await p.waitForSelector('#checkScreen[open]');
  await p.click('#reportBtn'); await p.waitForSelector('#reportPanel[open] .rp-page'); await p.waitForTimeout(500);
  await p.fill('#reportName', '김코딩'); await p.waitForTimeout(300);
  await shot(p, 's-report');
}, { seed: SEED(), h: 900 });
// ── 7장 로그인과 반 ──
await job('login', async p => {
  await p.goto(base, { waitUntil: 'load' }); await p.waitForSelector('#acctBtn:not([hidden])'); await p.waitForTimeout(500);
  await p.click('#acctBtn'); await p.waitForSelector('#loginPanel[open]'); await p.waitForTimeout(300);
  await mark(p, [['#loginGoogle', '①'], ['#loginPanel .lg-skip', '②']]);
  await shot(p, 's-login');
  await unmark(p); await p.evaluate(() => document.getElementById('loginPanel').close());
  await signIn(p); await p.waitForTimeout(800);
  await p.click('#acctBtn'); await p.waitForSelector('#acctMenu:not([hidden])'); await p.waitForTimeout(300);
  await shot(p, 's-acct', { clip: '#acctMenu,#acctBtn', pad: 16 });
}, { seed: SEED() });
await job('join', async p => {
  await p.goto(base + '#join=K7QX2M', { waitUntil: 'load' }); await p.waitForSelector('#loginPanel[open]');
  await Promise.all([p.waitForURL(u => !String(u).includes('access_token') && !String(u).includes('fake-sb')), p.click('#loginGoogle')]);
  await p.waitForSelector('#cjPeek.ok'); await p.fill('#cjName', '7번 김민준'); await p.waitForTimeout(300);
  await mark(p, [['#cjPeek', '①'], ['#cjName', '②']]);
  await shot(p, 's-join');
}, { seed: SEED() });
await job('assign', async p => {
  await p.goto(base, { waitUntil: 'load' }); await signIn(p); await p.waitForSelector('#assignHome:not([hidden])'); await p.waitForTimeout(500);
  await mark(p, [['#assignHome', '①'], ['#assignOpen', '②']]);
  await shot(p, 's-assign-band');
  await unmark(p); await p.click('#assignOpen'); await p.waitForSelector('.ta-card.my'); await p.waitForTimeout(300);
  await shot(p, 's-assign');
}, { seed: SEED() });

// ── 8장 내게 맞게 바꾸기와 책 ──
await job('view', async p => {
  await p.goto(base, { waitUntil: 'load' }); await p.waitForTimeout(800);
  await mark(p, [['#themeSel', '①'], ['#mode3d', '②'], ['#soundBtn', '③'], ['#viewSetBtn', '④']]);
  await shot(p, 's-viewtools', { clip: '.view-tools', pad: 26 });
  await unmark(p); await p.click('#viewSetBtn'); await p.waitForTimeout(300);
  await shot(p, 's-viewset', { clip: '#viewSetBox', pad: 16 });
}, { seed: SEED() });
await job('dark', async p => {
  await p.goto(base, { waitUntil: 'load' }); await p.waitForTimeout(1000); await shot(p, 's-dark');
}, { seed: SEED(), dark: true });
await job('edset', async p => {
  await goWork(p); await p.click('#edSetBtn'); await p.waitForTimeout(300);
  await mark(p, [['#edSetBtn', '①'], ['#edSetBox', '②']]);
  await shot(p, 's-edset', { clip: '.ide' });
}, { seed: SEED() });
await job('autocomplete', async p => {
  await goWork(p);
  await p.click('#editor'); await p.keyboard.press('Control+End'); await p.keyboard.press('Enter'); await p.keyboard.type('pri', { delay: 60 }); await p.waitForTimeout(500);
  await mark(p, [['#acBox', '①', 'tr']]);
  await shot(p, 's-autocomplete', { clip: '.codewrap', pad: 30 });
}, { seed: SEED() });
await job('book', async p => {
  await p.goto(base + 'book/', { waitUntil: 'load' }); await p.waitForTimeout(1200);
  await shot(p, 's-book');
}, { seed: SEED() });
console.log(fails.length ? '실패: ' + fails.join(', ') : '모두 찍음');
await stop();
