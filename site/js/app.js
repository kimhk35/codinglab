import { mountHero } from './hero.js';
import { createPythonRunner } from './runtime/python.js';
import { explainError } from './errors-ko.js';
import { pinpoint, applyFix } from './pinpoint.js';
import { errorLocation } from './viz.js';
import { createProgress } from './progress.js';
import { renderGuide, gradeLesson, renderDiff, renderMap, renderCheck, renderRoute, renderPass, mismatchMessage } from './lesson.js';
import py from './courses/py.js';
import rCourse from './courses/r.js';
import cCourse from './courses/c.js';
import mCourse from './courses/m.js';
import { compareCode, expectFirst } from './compare.js';
import { openStepper, closeStepper } from './stepper.js';
import { checkBlanks } from './grade.js';
import { createTour, TUTORIAL } from './tour.js';
import { registerOffline, renderOfflinePanel, loadFailMessage, keepRuntime } from './offline.js';
import { mountAiTeacher } from './ai-teacher.js';
import { reviewData, renderReviewList, passNote } from './review.js';
import { renderFreePanel, FREE_LESSON } from './free.js';
import { FREE } from './progress.js';
import { setupFlow } from './flow-view.js';
import { setupDesign } from './design-view.js';
import { starsFor, starWhy, confetti, ding, soundOn, setSound } from './cheer.js';
import { loadConcepts } from './concepts/index.js';
import { renderDeck } from './concept-cards.js';
import { loadQuizzes } from './quizzes/index.js';
import { loadPuzzles } from './puzzles/index.js';
import { renderPuzzle } from './puzzle.js';
import { puzzleRunnable } from './puzzle-check.js';
import { loadBugs } from './bugs/index.js';
import { renderBug } from './bug.js';
import { bugRunnable } from './bug-check.js';
import { dailyPick, dayKey, streak, weekCells } from './daily.js';
import { setupPresent } from './present.js';
import { reportData, renderReport } from './report.js';
import { renderQuiz, quizStars } from './quiz.js';
import { wrapCode } from './quiz-check.js';
import { loadMath, MATH_LANGS } from './courses/math-index.js';
import { loadPlus, PLUS_LANGS } from './courses/plus-index.js';
import { setupEditorHelp } from './editor-help.js';
import { setupAutocomplete, learnedWords } from './autocomplete.js';
import { loadView, saveView, applyView, readButton, speakText, stopSpeak, canSpeak, codeToSpeech, outputToSpeech } from './view-settings.js';
import { newBadges, BADGES, nextBadge } from './badges.js';
import { renderBadgeWall, toastBadges } from './badge-wall.js';
import { loadDict, DICT_LANGS } from './dict/index.js';
import { findErrorEntry } from './dict-check.js';
import { renderDict, underlineTerms } from './dictionary.js';
import { loadGallery, GALLERY_LANGS, GALLERY_CATS } from './gallery/index.js';
import { renderGallery } from './gallery.js';
import { setupAccount } from './account.js';
import { setupClasses } from './classes.js';
import { readGoHash, pickInUnit } from './golink.js';

const $ = id => document.getElementById(id);
function node(tag, cls, txt) { const el = document.createElement(tag); if (cls) el.className = cls; if (txt !== undefined) el.textContent = txt; return el; }

const tracks = {
  py: { name: 'Python', mark: 'Py', note: `처음 배우기 쉬운 언어 · ${py.lessons.length}개 실습`, color: '#2d71b3', course: py },
  r: { name: 'R', mark: 'R', note: `데이터와 기초 통계 · ${rCourse.lessons.length}개 실습`, color: '#387d67', course: rCourse },
  c: { name: 'C', mark: 'C', note: `자료형과 연산의 기초 · ${cCourse.lessons.length}개 실습`, color: '#845da6', course: cCourse },
  m: { name: 'MATLAB', mark: 'M', note: `수치 계산과 행렬 · ${mCourse.lessons.length}개 실습 (비교로 확인)`, color: '#b85c23', course: mCourse }
};
const courses = Object.values(tracks).map(t => t.course).filter(Boolean);
let storage = null; try { storage = window.localStorage; } catch { /* 막힌 저장소 */ }
const progress = createProgress(storage);
let account = null; // 어디서나 이어 하기(L-1), 아래에서 켠다
// AI 선생님을 계정으로(L-2): 로그인했으면 수업 암호 대신 로그인 표
const aiAuth = { signedIn: () => Boolean(account?.session), token: () => account?.accessToken() ?? null, openLogin: () => account?.open(), available: () => Boolean(account?.available()) };
let lang = tracks[progress.getLang()]?.course ? progress.getLang() : 'py', course = tracks[lang].course, idx = 0, touring = false;
let part = 'basic'; // 수학과 함께 코딩(C-3)·도전 실습(C-4): 'basic' | 'math' | 'plus'
const mathStore = {}, plusStore = {};
let freeLang = null, freeId = null, freeUi = null; // 자유 실습장에 있을 때 그 언어·열린 파일
const lesson = () => touring ? TUTORIAL : freeLang ? FREE_LESSON : course.lessons[idx];
// 실행하지 않는 과정(MATLAB): 실행 단추 대신 "모범 답안과 비교"로 스스로 확인한다
const selfMode = () => !touring && !freeLang && Boolean(course.selfCheck);
let hero = null;

// 위쪽 언어 메뉴: 열린 과정만 고를 수 있다
function paintTracks() {
  $('langSel').replaceChildren(...Object.entries(tracks).map(([id, t]) => {
    const o = node('option', '', t.course ? t.name : `${t.name} (준비 중)`); o.value = id; o.disabled = !t.course; o.selected = id === lang;
    return o;
  }));
}

// ---------- 화면 바꾸기: 첫 화면 ↔ 실습 화면(#work) ----------
function setView() {
  const free = location.hash === '#free', work = location.hash === '#work' || free;
  if (free && !freeLang && !touring) enterFree(null, null, true);
  else if (!free && freeLang && work) select(idx);
  document.body.classList.toggle('view-work', work);
  document.body.classList.toggle('view-home', !work);
  hero?.show(!work); // 3D 장면도 같이 옮겨 간다
  if (work && !free && tour && !course.lessons.some(l => progress.isDone(lang, l.id))) tour.ask();
}
function goWork() { if (location.hash !== '#work') history.pushState(null, '', '#work'); setView(); scrollTo(0, 0); }
function goHome() { if (location.hash) history.pushState(null, '', location.pathname + location.search); setView(); scrollTo(0, 0); }
addEventListener('popstate', setView);
addEventListener('hashchange', setView);
for (const id of ['homeLink', 'brandLink']) $(id).addEventListener('click', e => { e.preventDefault(); goHome(); });

// ---------- 편집기 ----------
const editor = $('editor');
function numbers() { $('gutter').textContent = editor.value.split('\n').map((_, i) => i + 1).join('\n') + '\n '; $('gutter').scrollTop = editor.scrollTop; edHelp?.paint(); }
// 편집기 도움(F-1): 색칠·괄호 짝·자동 들여쓰기·여러 줄 Tab·자동 닫기. var: numbers() 가 이 줄보다 먼저 불릴 수 있다
var edHelp = setupEditorHelp({ editor, lang: () => (touring ? 'py' : freeLang || lang) });
// Q-3 ② 자동 완성: 배운 낱말 = 앞선 실습 모범 답안 + 지금 실습 처음 코드(답은 안 보여 줌). 자유 실습장·수학·도전 과정은 기본 과정 전체를 배운 셈.
let acCache = { key: '', set: new Set() };
function acPool() {
  if (touring) return new Set();
  const lg = freeLang || lang, key = [lg, freeLang ? 'free' : part, freeLang ? '' : idx].join('|');
  if (acCache.key === key) return acCache.set;
  const basic = tracks[lg]?.course?.lessons || [];
  const set = freeLang ? learnedWords(lg, basic) : part === 'basic' ? learnedWords(lg, course.lessons.slice(0, idx), course.lessons[idx])
    : learnedWords(lg, [...basic, ...course.lessons.slice(0, idx)], course.lessons[idx]);
  acCache = { key, set }; return set;
}
var acHelp = setupAutocomplete({ editor, lang: () => (touring ? 'py' : freeLang || lang), pool: acPool, isOn: () => edHelp.get().ac !== false,
  put: (text, a, b) => { editor.setSelectionRange(a, b); if (!document.execCommand?.('insertText', false, text)) { editor.setRangeText(text, a, b, 'end'); editor.dispatchEvent(new Event('input')); } } });
function paintEdSet() {
  const box = $('edSetBox'), s = edHelp.get();
  box.querySelectorAll('input[data-k]').forEach(c => { c.checked = s[c.dataset.k]; });
}
$('edSetBtn').onclick = e => { e.stopPropagation(); const box = $('edSetBox'); box.hidden = !box.hidden; $('edSetBtn').setAttribute('aria-expanded', String(!box.hidden)); paintEdSet(); };
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('edSetBox').hidden) { $('edSetBox').hidden = true; $('edSetBtn').setAttribute('aria-expanded', 'false'); } });
$('edSetBox').addEventListener('change', e => { const k = e.target.dataset.k; if (k) { edHelp.set(k, e.target.checked); editor.focus(); } });
document.addEventListener('click', e => { const box = $('edSetBox'); if (!box.hidden && !box.contains(e.target) && e.target !== $('edSetBtn')) { box.hidden = true; $('edSetBtn').setAttribute('aria-expanded', 'false'); } });
editor.addEventListener('scroll', () => { $('gutter').scrollTop = editor.scrollTop; positionErr(); });
editor.addEventListener('input', () => {
  numbers();
  if (freeLang) { if (freeId) { const r = progress.freeSave(freeLang, freeId, editor.value); $('feedback').textContent = r.ok ? '' : r.message; } }
  else if (!touring) (fresh() ? progress.setRDraft : progress.setDraft)(lang, lesson().id, editor.value); if (lastErr) placeErrMark(null);
  if (selfMode()) { if (compared) $('feedback').textContent = '고친 뒤에는 다시 비교해 보세요.'; return; }
  if ($('runState').textContent !== '대기') { $('runState').textContent = '수정 후 실행 필요'; $('feedback').textContent = ''; }
});
function insertAtCursor(text) {
  if (editor.readOnly) return; // 한 줄씩 보기 중(setRangeText 는 readOnly 를 무시한다)
  const s = editor.selectionStart, e = editor.selectionEnd;
  editor.setRangeText(text, s, e, 'end'); editor.focus();
  editor.dispatchEvent(new Event('input'));
}
// 태블릿용 기호 줄: 언어마다 자주 쓰는 기호가 다르다(들여쓰기도 Python 4칸, R·C 2칸)
const chars = s => s.split('').map(c => [c, c, c]);
const SYMS = {
  py: [['tab', 'Tab', '    '], ...chars('()[]{}"\':=,#')],
  r: [['tab', 'Tab', '  '], ['<-', '<-', ' <- '], ...chars('()[]{}"=,#$'), ['%%', '%%', '%%']],
  c: [['tab', 'Tab', '  '], ...chars(';()[]{}"&%=,#')],
  m: [['tab', 'Tab', '    '], ...chars(";()[]':=,%"), ['end', 'end', 'end']]
};
function paintSymbols(l) {
  $('symbolBar').replaceChildren(...(SYMS[l] || SYMS.py).map(([key, label, text]) => {
    const b = node('button', 'sym', label); b.dataset.sym = key; b.type = 'button';
    b.addEventListener('mousedown', e => e.preventDefault());
    b.onclick = () => insertAtCursor(text);
    return b;
  }));
}
paintSymbols(lang);

// ---------- 실행 ----------
// 실행기는 언어마다 하나씩, 그 언어를 처음 고를 때 만든다(받는 양이 큰 R 은 R 을 고를 때만 받는다).
const NAMES = { py: 'Python', r: 'R', c: 'C' };
const activeLang = () => touring ? 'py' : freeLang || lang; // 사용법 연습은 늘 Python
const flow = setupFlow({ editor, lang: () => activeLang(), fileName: () => $('filename').textContent, trace: traceForFlow, openRoom: (name, data) => hero.openRoom(name, data), designer: () => design });
const design = setupDesign({
  progress, savePng: (...a) => flow.savePng(...a),
  file: () => { const f = freeLang && freeId && progress.freeGet(freeLang, freeId); return f ? { lang: freeLang, id: freeId, name: f.name } : null; },
  onCode(code, name) {
    const r = progress.freeNew(freeLang, name, code, { auto: true });
    if (!r.ok) { $('designMsg').textContent = r.message; return; }
    bump('design');
    const l = freeLang; enterFree(l, r.id); flow.showOutput();
    $('feedback').textContent = `설계도에서 「${r.name}」 파일을 만들었어요. 설명 줄(주석)을 보며 코드를 채워 보세요.`;
  }
});
async function traceForFlow(code) {
  if (running || stepping || !LOADERS[activeLang()]) return null;
  running = true; $('stopBtn').disabled = false; $('runBtn').disabled = true; $('stepBtn').disabled = true;
  try { return await runner().trace(code, stdinLines()); }
  catch { return null; }
  finally { running = false; $('stopBtn').disabled = true; $('runBtn').disabled = false; $('stepBtn').disabled = false; markReady(); }
}
const progressFor = l => msg => { if (msg && activeLang() === l) $('runLabel').textContent = '준비 중…'; };
const LOADERS = {
  py: () => Promise.resolve(createPythonRunner({ onProgress: progressFor('py') })),
  r: () => import('./runtime/r.js').then(m => m.createRRunner({ onProgress: progressFor('r') })),
  c: () => import('./runtime/c.js').then(m => m.createCRunner({ onProgress: progressFor('c') }))
};
const STOPPED = { ok: false, stdout: '', error: 'KeyboardInterrupt', steps: [], meta: { conds: {}, loops: [] }, truncated: false };
// 모듈을 받는 동안 부른 실행도 기다렸다가 돌린다. 그 사이 중지하면 돌리지 않는다.
function lazyRunner(load) {
  let real = null, gen = 0;
  const p = load().then(r => (real = r));
  const later = pick => (code, stdin) => { const g = gen; return p.then(r => (g !== gen ? STOPPED : pick(r)(code, stdin)), () => ({ ...STOPPED, error: loadFailMessage(NAMES[lang]) })); };
  return {
    get ready() { return real ? real.ready : p.then(r => r.ready); },
    run: later(r => r.run), trace: later(r => r.trace),
    stop() { gen++; real?.stop(); }
  };
}
const runners = {};
const runnerFor = l => (runners[l] ??= lazyRunner(LOADERS[l]));
const runner = () => runnerFor(activeLang());
let readyFor = null;
const READS = { py: 'input()', r: 'readline()', c: 'scanf()' };
function markReady() {
  if (selfMode()) return; // 실행기가 없는 과정
  const l = activeLang(), r = runnerFor(l);
  $('stdinHint').textContent = `${READS[l]}이 읽을 값을 한 줄에 하나씩`;
  if (readyFor !== l) { readyFor = l; $('runBtn').dataset.ready = '0'; $('runLabel').textContent = '준비 중…'; }
  r.ready.then(() => { keepRuntime(l); if (activeLang() !== l) return; $('runBtn').dataset.ready = '1'; $('runLabel').textContent = '코드 실행'; },
    () => { if (activeLang() !== l) return; $('runLabel').textContent = '불러오기 실패'; $('feedback').textContent = loadFailMessage(NAMES[l]); });
}

let running = false, slowTimer = 0, reviewing = false; // reviewing: 복습 목록에서 연 실습
let dailyOn = null, dailyFresh = false; // 오늘의 문제(R-4)로 연 실습: 그날 날짜 · 이미 끝낸 실습이면 처음 코드로(복습처럼 코드를 따로 둠)
const fresh = () => reviewing || dailyFresh;
const stdinLines = () => { const v = $('stdin').value.replace(/\r/g, ''); return v === '' ? [] : v.split('\n'); };

let lastRaw = ''; // AI 선생님에게 보낼 마지막 오류 원문
function showError(raw, code) {
  lastRaw = raw && raw !== 'KeyboardInterrupt' ? String(raw) : '';
  const box = $('errBox'); box.replaceChildren();
  if (!raw || raw === 'KeyboardInterrupt') { placeErrMark(null); return; }
  // Q-3 ① 오류 콕 짚기: 실행한 코드가 편집기 글과 같을 때만(줄 번호가 맞아야 함)
  const pp = (code == null || code === editor.value) ? pinpoint(lang, editor.value, raw) : null;
  let ex = explainError(lang, raw);
  if (pp) ex = { title: `${pp.line}번째 줄 · ${pp.title}`, body: pp.body, raw: String(raw), pp };
  if (ex) box.append(node('strong', 'err-title', ex.title), node('p', 'err-body', ex.body));
  if (pp) box.append(pinpointView(pp));
  const d = node('details', 'err-raw'); d.append(node('summary', '', '오류 원문 보기'), node('pre', '', raw));
  if (!ex) d.open = true;
  box.append(d);
  placeErrMark(raw, ex);
  addDictLink(box, raw);
}

// G. 오류 위치 짚어 주기: 편집기의 그 줄에 물결, 문법 오류면 ▲, 옆에 짧은 말풍선.
let lastErr = null;
// 짚은 줄 + ^ 표시, 「이렇게 고치면 돼요」(보여만 줌 — 학생이 직접 고친다)
function pinpointView(pp) {
  const wrap = node('div', 'pp'), src = editor.value.split('\n')[pp.line - 1] ?? '';
  const snip = node('pre', 'pp-snip');
  snip.append(node('span', 'pp-no', String(pp.line).padStart(2) + ' │ '), document.createTextNode(src.replace(/\t/g, '    ') + '\n'),
    node('span', 'pp-no', '   │ '), node('span', 'pp-caret', ' '.repeat(Math.max(0, pp.col)) + '^'.repeat(Math.max(1, pp.len || 1))));
  wrap.append(snip);
  if (pp.fix) {
    const box = node('div', 'pp-fix');
    const lines = applyFix(editor.value, pp.fix).split('\n'), from = pp.fix.from, cnt = pp.fix.text == null ? 0 : String(pp.fix.text).split('\n').length;
    box.append(node('b', '', '이렇게 고치면 돼요'));
    const pre = node('pre', '');
    if (!cnt) pre.textContent = `${pp.fix.from}번째 줄을 지워요`;
    else for (let i = 0; i < cnt; i++) { pre.append(node('span', 'pp-no', String(from + i).padStart(2) + ' │ '), document.createTextNode(lines[from - 1 + i] + (i < cnt - 1 ? '\n' : ''))); }
    box.append(pre, node('small', '', '직접 고쳐서 다시 실행해 보세요.'));
    wrap.append(box);
  }
  return wrap;
}
function placeErrMark(raw, ex) {
  let loc = raw && raw !== 'KeyboardInterrupt' ? errorLocation(raw) : null;
  if (ex?.pp) { const t = editor.value.split('\n')[ex.pp.line - 1] || '', ind = t.length - t.trimStart().length; loc = { line: ex.pp.line, col: ex.pp.col >= ind ? ex.pp.col - ind : null }; }
  lastErr = loc && loc.line <= editor.value.split('\n').length ? { loc, ex } : null;
  positionErr();
}
function positionErr() {
  const mark = $('errMark'), tip = $('errTip'), caret = $('errCaret');
  if (!lastErr) { mark.hidden = true; tip.hidden = true; return; }
  const { loc, ex } = lastErr, lh = parseFloat(getComputedStyle(editor).lineHeight);
  const top = editor.offsetTop + (loc.line - 1) * lh - editor.scrollTop;
  mark.style.top = top + 'px'; mark.style.height = lh + 'px'; mark.dataset.line = String(loc.line); mark.hidden = false;
  if (loc.col !== null) {
    const text = editor.value.split('\n')[loc.line - 1] || '', indent = text.length - text.trimStart().length;
    const ctx = (positionErr.c ??= document.createElement('canvas').getContext('2d'));
    ctx.font = getComputedStyle(editor).font;
    const cw = ctx.measureText(text.slice(0, indent + loc.col).replace(/\t/g, '    ')).width;
    caret.style.left = (editor.offsetLeft - editor.scrollLeft + cw) + 'px'; caret.hidden = false;
  } else caret.hidden = true;
  tip.replaceChildren();
  const title = ex ? ex.title.replace(/^\d+번째 줄 · /, '') : '오류가 났어요';
  tip.append(node('b', '', `${loc.line}번째 줄 · ${title}`));
  if (ex) tip.append(node('span', '', ex.body.split(/(?<=요\.)\s/)[0]));
  tip.style.top = (top + lh + 4) + 'px'; tip.hidden = false;
}

function clearResult() {
  $('runState').textContent = '대기'; $('out').textContent = '코드를 실행하면 결과가 여기에 나타납니다.';
  $('feedback').textContent = ''; showError(null); renderDiff(null);
}

async function execute(code, stdin) {
  $('runState').textContent = '실행 중';
  $('out').textContent = ''; showError(null);
  const r = await runner().run(code, stdin);
  const stopped = r.error === 'KeyboardInterrupt';
  $('out').textContent = r.stdout || (r.ok ? '출력된 값이 없습니다.' : '');
  showError(r.error, code);
  if (stopped) { $('runState').textContent = '멈춤'; $('feedback').textContent = '실행을 멈췄어요.'; }
  return r;
}

async function onRun() {
  if (running) return;
  flow.showOutput();
  running = true; $('stopBtn').disabled = false; $('runBtn').disabled = true;
  $('feedback').textContent = ''; renderDiff(null);
  clearTimeout(slowTimer); slowTimer = setTimeout(() => $('stopBtn').classList.add('urgent'), 5000);
  if (freeLang) {
    let r;
    try { r = await execute(editor.value, stdinLines()); }
    finally { clearTimeout(slowTimer); $('stopBtn').classList.remove('urgent'); running = false; $('stopBtn').disabled = true; $('runBtn').disabled = false; markReady(); }
    if (r.error === 'KeyboardInterrupt') return;
    bump('runs');
    $('runState').textContent = r.ok ? '실행 완료' : '실행 오류';
    $('feedback').textContent = r.ok ? '' : '표시된 줄을 살펴본 뒤 다시 실행하세요. 막히면 AI 선생님에게 물어보세요.';
    return;
  }
  const l = lesson();
  let g;
  try { g = await gradeLesson(l, editor.value, stdinLines(), execute, (c, s) => runner().run(c, s)); }
  finally {
    clearTimeout(slowTimer); $('stopBtn').classList.remove('urgent');
    running = false; $('stopBtn').disabled = true; $('runBtn').disabled = false;
    markReady();
  }
  const fb = $('feedback');
  if (g.status !== 'blank' && g.status !== 'stopped') { attempt.tries++; bump('runs'); }
  if (touring) tour.ran();
  if (!touring && (g.status === 'error' || g.status === 'wrong')) countMiss(l);
  if (touring && g.status === 'pass') { $('runState').textContent = '실행 완료'; fb.textContent = '✓ 연습 완료! 결과가 30이에요.'; return; }
  if (g.status === 'blank') { $('runState').textContent = '빈칸 남음'; fb.textContent = '빈칸(___)을 먼저 채워 주세요.'; }
  else if (g.status === 'stopped') { $('runState').textContent = '멈춤'; fb.textContent = '실행을 멈췄어요.'; }
  else if (g.status === 'error') {
    $('runState').textContent = '실행 오류';
    if (g.caseStdin) { showError(g.error); fb.textContent = `검사용 입력 [${g.caseStdin.join(', ') || '없음'}]으로 실행했을 때 오류가 났어요. 다른 입력에도 맞게 동작하는지 살펴보세요.`; }
    else fb.textContent = '표시된 줄을 살펴본 뒤 다시 실행하세요.';
  }
  else if (g.status === 'wrong') { $('runState').textContent = '실행 완료'; renderDiff(g.mismatch); fb.textContent = mismatchMessage(g.mismatch); }
  else if (g.status === 'typed') { $('runState').textContent = '거의 다 왔어요'; fb.textContent = `결과는 맞게 나왔어요. 그런데 답 숫자 ${g.nums.join(', ')}을(를) 코드에 직접 적었어요. 이 수는 코드가 계산해서 만들도록 바꿔 보세요.`; }
  else if (g.status === 'pass') {
    $('runState').textContent = '실행 완료'; fb.textContent = '✓ 도전 과제 완료!';
    const was = progress.isDone(lang, l.id), full = unitFull(l);
    progress.markDone(lang, l.id); paintRoute(); $('position').textContent = `${idx + 1} / ${course.lessons.length}  ✓`;
    renderPass(course, progress, l, () => { select(idx + 1); $('guide').scrollIntoView({ block: 'nearest' }); }, false, award(l, full));
    afterPass(l, was);
  }
}

// ---------- 한 줄씩 보기 ----------
let stepping = false;
function exitStep() {
  if (!stepping) return;
  stepping = false; closeStepper(); flow.stepping(false); placeErrMark(null);
  $('out').after($('errBox'));
}
async function onStep() {
  if (running) return;
  if (!checkBlanks(editor.value)) { exitStep(); $('runState').textContent = '빈칸 남음'; $('feedback').textContent = '빈칸(___)을 먼저 채워 주세요.'; return; }
  running = true; $('stopBtn').disabled = false; $('runBtn').disabled = true; $('stepBtn').disabled = true;
  $('stepBtn').textContent = '기록하는 중…'; bump('steps');
  const code = editor.value;
  let t;
  try { t = await runner().trace(code, stdinLines()); }
  finally {
    running = false; $('stopBtn').disabled = true; $('runBtn').disabled = false; $('stepBtn').disabled = false;
    $('stepBtn').textContent = '한 줄씩 보기'; markReady();
  }
  if (t.error === 'KeyboardInterrupt') { $('runState').textContent = '멈춤'; return; }
  stepping = true;
  openStepper(t, code);
  flow.stepping(true);
  $('stepPanel').querySelector('.step-foot').before($('errBox'));
  showError(t.error);
}
$('stepBtn').onclick = onStep;
$('stepExit').onclick = () => { exitStep(); editor.focus(); };

// ---------- 모범 답안과 비교(MATLAB) ----------
let compared = false;
const inputNote = l => l.cases[0].stdin.length ? ` · 입력 예: ${l.cases[0].stdin.join(', ')}` : '';
function showExpected(l) { $('runState').textContent = '예상 결과' + inputNote(l); $('out').textContent = l.cases[0].expected; }
// 실습을 열 때: 읽기·따라 하기는 예상 결과를 처음부터, 나머지는 비교한 뒤에 보여 준다
function paintSelf(l) {
  compared = false;
  if (expectFirst(l.kind)) showExpected(l);
  else { $('runState').textContent = '비교 전'; $('out').textContent = '코드를 다 썼으면 ⇆ 모범 답안과 비교를 눌러 보세요. 실행하면 나오는 결과도 그때 보여 드려요.'; }
}
function onCompare() {
  if (!selfMode()) return;
  const l = lesson();
  if (!checkBlanks(editor.value)) { $('feedback').textContent = '빈칸(___)을 먼저 채워 주세요.'; return; }
  const r = compareCode(editor.value, l.solution);
  attempt.tries++; compared = true; showExpected(l);
  if (!r.same) countMiss(l);
  const box = $('diff'); box.replaceChildren();
  const verdict = node('p', 'cmp-verdict' + (r.same ? ' same' : ''), r.same ? '모범 답안과 같아요!' : `모범 답안과 다른 줄이 ${r.diffCount}개 있어요. 노란 줄을 견주어 보세요. 이름만 다르고 뜻이 같다면 완료해도 돼요.`);
  verdict.id = 'cmpVerdict';
  const t = node('table', 'cmp-table');
  const head = node('tr'); head.append(node('th', '', '내 코드'), node('th', '', '모범 답안')); t.append(head);
  for (const row of r.rows) {
    const tr = node('tr', row.diff ? 'bad' : 'ok');
    tr.append(node('td', '', row.mine ?? '(없음)'), node('td', '', row.model ?? '(없음)'));
    t.append(tr);
  }
  const done = progress.isDone(lang, l.id) && !reviewing;
  const btn = node('button', 'self-done', done ? '✓ 완료한 실습이에요' : '✓ 맞게 썼어요 (완료)'); btn.id = 'selfDone'; btn.disabled = done;
  btn.onclick = () => {
    const was = progress.isDone(lang, l.id), full = unitFull(l);
    progress.markDone(lang, l.id); btn.disabled = true; btn.textContent = '✓ 완료한 실습이에요';
    $('feedback').textContent = '✓ 완료! 확인 화면에는 "자기 확인"으로 적혀요.';
    paintRoute(); $('position').textContent = `${idx + 1} / ${course.lessons.length}  ✓`;
    renderPass(course, progress, l, () => { select(idx + 1); $('guide').scrollIntoView({ block: 'nearest' }); }, true, award(l, full));
    afterPass(l, was);
  };
  box.append(verdict, t, btn);
  $('feedback').textContent = '';
}
$('cmpBtn').onclick = () => { flow.showOutput(); onCompare(); };
// 실행하지 않는 과정이면 실행·중지·한 줄씩 보기·입력칸을 숨기고 비교 단추를 보인다
function paintMode() { document.body.classList.toggle('mode-self', selfMode()); document.body.classList.toggle('mode-tour', touring); }

$('runBtn').onclick = () => { exitStep(); onRun(); };
$('stopBtn').onclick = () => { if (running) { runner().stop(); $('runBtn').dataset.ready = '0'; $('runLabel').textContent = '준비 중…'; } };
editor.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); if (selfMode()) { onCompare(); return; } exitStep(); onRun(); } });
$('download').onclick = () => {
  const u = URL.createObjectURL(new Blob([editor.value + '\n'], { type: 'text/plain;charset=utf-8' }));
  const a = node('a'); a.href = u; a.download = $('filename').textContent; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 2000);
};

// ---------- 실습 고르기 ----------
function select(i, opts = {}) {
  if (running) { $('feedback').textContent = '실행이 끝난 뒤 이동할 수 있어요. 멈추려면 ■ 중지를 누르세요.'; return; }
  exitStep();
  if (touring) { touring = false; tour.stop(false, true); }
  leaveFree();
  idx = Math.max(0, Math.min(course.lessons.length - 1, i));
  const l = lesson();
  reviewing = Boolean(opts.review);
  dailyOn = opts.daily && part === 'basic' ? dayKey(Date.now()) : null; dailyFresh = Boolean(dailyOn && progress.isDone(lang, l.id));
  attempt = { miss: 0, hint: false, saw: false, tries: 0, at: Date.now() };
  if (part === 'math') progress.setMathLast(lang, l.id); else if (part === 'plus') progress.setPlusLast(lang, l.id); else progress.setLast(lang, l.id);
  renderGuide({
    course, lesson: l, index: idx, done: progress.isDone(lang, l.id),
    onPrev: () => select(idx - 1), onNext: () => select(idx + 1), onHint: () => { attempt.hint = true; }, tries: () => attempt.tries,
    onShowSolution: () => {
      if (document.getElementById('solutionBox')) return;
      attempt.saw = true;
      if (reviewing || !progress.isDone(lang, l.id)) progress.noteSaw(lang, l.id);
      const box = node('div', 'solution'); box.id = 'solutionBox';
      box.append(node('pre', '', l.solution));
      const use = node('button', '', '편집기에 넣기'); use.onclick = () => { editor.value = l.solution; editor.dispatchEvent(new Event('input')); };
      box.append(use); $('showSolution').after(box);
    }
  });
  const ai = mountAiTeacher($('guide'), () => {
    const out = $('out').textContent, fb = $('feedback').textContent;
    const shown = /^코드를 실행하면|^출력된 값이 없습니다/.test(out) ? '' : out;
    return { lang: NAMES[lang] || 'MATLAB', lesson: l, code: editor.value, stdin: $('stdin').value,
      output: shown + (fb ? `\n[채점 안내] ${fb}` : ''), error: lastRaw };
  }, aiFetch, aiAuth);
  $('guide').querySelector('.hints')?.after(ai);
  addGuideRead(l);
  if (reviewing) { const bar = node('div', 'review-bar', '🔁 복습 중 · 처음 코드로 다시 풀어 보세요. 힌트와 AI 선생님도 쓸 수 있어요.'); bar.id = 'reviewBar'; $('guide').prepend(bar); }
  $('filename').textContent = l.id.replace(/^[a-z]+-/, '') + '.' + course.ext;
  if (dailyOn) { const bar = node('div', 'review-bar daily-bar', '📅 오늘의 문제' + (dailyFresh ? ' · 전에 푼 실습이에요. 처음 코드로 다시 풀어 보세요.' : ' · 풀면 오늘 달력이 칠해져요.')); bar.id = 'dailyBar'; $('guide').prepend(bar); }
  editor.value = (fresh() ? progress.getRDraft(lang, l.id) : progress.getDraft(lang, l.id)) ?? l.starter; editor.scrollTop = 0; numbers();
  $('stdin').value = l.cases[0].stdin.join('\n');
  clearResult();
  paintMode(); if (selfMode()) paintSelf(l);
  paintRoute();
  markReady();
  cardsFor(l).then(() => quizFor(l)).then(() => puzzleFor(l)).then(() => bugFor(l));
  paintDictBtn(); dictFor(lang).then(() => dictUnderline(l));
  paintGalleryBtn();
}
function paintRoute() {
  hero?.refresh();
  if (touring) { const r = $('route'); r.replaceChildren(node('p', 'route-tut', '사용법 연습 · 1분')); return; }
  if (freeLang) { const r = $('route'); r.replaceChildren(node('p', 'route-tut', '자유 실습장 · 채점 없이 마음대로')); return; }
  renderRoute(course, progress, lesson().id, openMap, partStops());
}
// ---------- 수학과 함께 코딩(C-3): 기본 과정 ↔ 수학 과정 ----------
const hasMath = l => MATH_LANGS.includes(l), hasPlus = l => PLUS_LANGS.includes(l);
// 덧붙는 과정: 수학과 함께 코딩(C-3) · 도전 실습(C-4)
const PARTS = {
  math: { store: mathStore, load: loadMath, has: hasMath, mark: '∑', label: '수학 코딩', title: '수학과 함께 코딩 과정 열기', tab: '∑ 수학과 함께', n: 40, last: l => progress.getMathLast(l) },
  plus: { store: plusStore, load: loadPlus, has: hasPlus, mark: '🚀', label: '도전 실습', title: '도전 실습 과정 열기', tab: '🚀 도전', n: 50, last: l => progress.getPlusLast(l) }
};
const partCount = p => { const m = PARTS[p].store[lang]; return m ? `${m.lessons.filter(x => progress.isDone(lang, x.id)).length} / ${m.lessons.length}` : ''; };
function partStops() {
  if (part !== 'basic') return [{ mark: '↩', label: '기본 과정', title: '기본 과정으로 돌아가기', count: '', onClick: () => setPart('basic') }];
  const out = [];
  for (const [p, d] of Object.entries(PARTS)) {
    if (!d.has(lang)) continue;
    if (!(lang in d.store)) { const l = lang; d.store[l] = null; d.load(l).then(m => { d.store[l] ??= m; if (l === lang && part === 'basic') paintRoute(); }); }
    out.push({ id: p, mark: d.mark, label: d.label, title: d.title, count: partCount(p), isNew: true, onClick: () => setPart(p) });
  }
  return out;
}
// 과정만 바꾼다(실습은 고르지 않음). 못 바꾸면 false
async function usePart(p) {
  if (p === part) return true;
  const d = PARTS[p], m = d ? (d.store[lang] ??= await d.load(lang)) : null;
  if (d && !m) return false;
  part = p; course = m || tracks[lang].course; progress.setPart(lang, p);
  return true;
}
async function setPart(p, id = null) {
  if (running) { $('feedback').textContent = '실행이 끝난 뒤 이동할 수 있어요. 멈추려면 ■ 중지를 누르세요.'; return; }
  if (!(await usePart(p))) return;
  const want = id || (PARTS[p] ? PARTS[p].last(lang) : progress.getLast(lang)), i = course.lessons.findIndex(l => l.id === want);
  select(i >= 0 ? i : 0);
  if ($('mapPanel').open || hero.room === 'map') openMap();
}
// 기본·수학 과정의 실습을 모두 담은 목록(복습 이름 찾기용)
const allLessons = l => [...tracks[l].course.lessons, ...(mathStore[l]?.lessons || []), ...(plusStore[l]?.lessons || [])];
function paintMapTabs() {
  const box = $('mapTabs'); box.hidden = !hasMath(lang) && !hasPlus(lang); if (box.hidden) return;
  const mk = (p, label, n, isNew) => { const b = node('button', 'map-tab' + (p === part ? ' on' : ''), label); b.type = 'button'; b.dataset.part = p; b.setAttribute('aria-pressed', String(p === part)); b.append(node('small', '', ' ' + n)); if (isNew) b.append(' ', node('b', 'new', 'NEW')); b.onclick = () => { if (p !== part) setPart(p); }; return b; };
  box.replaceChildren(mk('basic', '기본 과정', tracks[lang].course.lessons.length), ...Object.entries(PARTS).filter(([, d]) => d.has(lang)).map(([p, d]) => mk(p, d.tab, d.store[lang]?.lessons.length || d.n, true)));
}
$('reset').onclick = () => {
  const l = lesson();
  if (touring) { editor.value = l.starter; editor.dispatchEvent(new Event('input')); return; }
  if (editor.value !== l.starter && !confirm('작성한 코드를 이 실습의 처음 코드로 되돌릴까요?')) return;
  if (fresh()) { progress.clearRDraft(lang, l.id); select(idx, { review: reviewing, daily: Boolean(dailyOn) }); return; }
  progress.clearDraft(lang, l.id); select(idx, { daily: Boolean(dailyOn) });
};

// ---------- 개념 카드(C-1) ----------
// 언어마다 불러 둔 카드. 불러오기 전이면 undefined, 카드가 없는 언어면 null
var conceptStore; // var: 처음 실습을 고를 때 이 줄보다 먼저 쓰인다(그래서 쓸 때 ??= {})
const conceptsOf = l => conceptStore?.[l] || null;
const cardsAuto = () => { try { return localStorage.getItem('coding-lab-cards-auto') !== '0' && localStorage.getItem('coding-lab-tour'); } catch { return false; } };
// 실습을 열 때: 안내 칸에 「📘 개념 카드」 단추를 달고, 단원 첫 실습을 처음 열면 카드를 한 번 저절로 연다
// Q-4 ② 환영 창을 「건너뛰기」로 닫으면 그다음 차례로 지금 단원 카드를 연다(연습을 하면 연습이 끝난 뒤 select 가 연다)
$('tourWelcome')?.addEventListener('close', () => setTimeout(() => { if (!touring && document.body.classList.contains('view-work') && !freeLang) cardsFor(lesson()); }, 250));
async function cardsFor(l) {
  const myLang = lang, store = (conceptStore ??= {}), cs = store[myLang] ??= await loadConcepts(myLang);
  const cards = cs?.[l.unit]; if (!cards?.length || freeLang || lesson() !== l || lang !== myLang) return;
  const meta = $('guide').querySelector('.meta');
  if (meta && !meta.querySelector('.cc-open')) {
    const b = node('button', 'cc-open'); b.append(...mbLabel('📘', '카드')); b.type = 'button'; b.id = 'cardsBtn'; b.title = `개념 카드 ${cards.length}장 보기`; b.setAttribute('aria-label', b.title);
    b.onclick = () => openConcepts(l.unit); meta.append(b);
  }
  const first = course.lessons.find(x => x.unit === l.unit) === l;
  if (!first || reviewing || touring || progress.cardsSeen(myLang, l.unit) || !cardsAuto()) return;
  setTimeout(() => {
    if (!document.body.classList.contains('view-work') || lesson() !== l || document.querySelector('dialog[open]') || hero.room) return;
    openConcepts(l.unit, true);
  }, 0);
}
// 카드 묶음 열기. auto: 저절로 연 것(본 것으로 적는다)
function openConcepts(unitId, auto = false) {
  const cards = conceptsOf(lang)?.[unitId]; if (!cards?.length) return;
  progress.setCardsSeen(lang, unitId);
  const ui = course.units.findIndex(u => u.id === unitId), u = course.units[ui];
  const title = unitId === 'p' ? `${u.title} · 프로그램 짜는 순서` : `${ui + 1}단원 ${u.title} · 개념 카드`;
  $('conceptTitle').textContent = title;
  const firstIdx = course.lessons.findIndex(x => x.unit === unitId), inUnit = lesson().unit === unitId;
  const close = () => { if (!hero.closeRoom()) $('conceptPanel').close(); };
  const deck = renderDeck($('conceptBody'), {
    title: auto ? '실습 전에 넘겨 보는 카드예요' : (inUnit ? '이 단원의 개념 카드' : '단원 미리 보기'), cards, outLabel: course.selfCheck ? 'MATLAB에서 돌리면' : '실행 결과',
    startLabel: inUnit ? '실습으로 돌아가기 ▶' : `${unitId === 'p' ? '프로젝트' : ui + 1 + '단원'} 1번 실습 시작하기 ▶`,
    quizLabel: quizzesOf(lang)?.[unitId]?.length ? `📝 퀴즈 ${quizzesOf(lang)[unitId].length}문제 풀기` : '',
    onQuiz: () => { close(); openQuiz(unitId); },
    onMove: (at, n) => { if (hero.room === 'cards') hero.openRoom('cards', { n, at }); },
    onFlip: back => { if (hero.room === 'cards') hero.openRoom('cards', { n: cards.length, at: deck?.at ?? 0, back }); },
    onStart: () => { close(); if (!inUnit) { select(firstIdx); goWork(); } editor.focus({ preventScroll: true }); }
  });
  if (hero.openRoom('cards', { n: cards.length, at: 0 })) return;
  if (!$('conceptPanel').open) $('conceptPanel').showModal();
  deck.focus();
}

// ---------- 개념 퀴즈(C-2) ----------
var quizStore; // 개념 카드와 같은 방식(불러오기 전 undefined, 없는 언어 null)
const quizzesOf = l => quizStore?.[l] || null;
async function quizFor(l) {
  const myLang = lang, store = (quizStore ??= {}), qs = store[myLang] ??= await loadQuizzes(myLang);
  const list = qs?.[l.unit]; if (!list?.length || freeLang || lesson() !== l || lang !== myLang) return;
  const meta = $('guide').querySelector('.meta');
  if (meta && !meta.querySelector('.qz-open')) {
    const best = progress.quizOf(myLang, l.unit);
    const b = node('button', 'qz-open'); b.append(...mbLabel('📝', '퀴즈', best ? ' ' + '★'.repeat(best.s) : '')); b.type = 'button'; b.id = 'quizBtn'; b.title = `개념 퀴즈 ${list.length}문제 풀기`; b.setAttribute('aria-label', b.title);
    b.onclick = () => openQuiz(l.unit);
    const cc = meta.querySelector('.cc-open'), box = node('span', 'meta-btns'); if (cc) { cc.before(box); box.append(cc); } box.append(b); if (!cc) meta.append(box);
  }
}
// ---------- 코드 조각 맞추기(R-1) ----------
var puzzleStore;
const puzzlesOf = l => puzzleStore?.[l] || null;
async function puzzleFor(l) {
  const myLang = lang, store = (puzzleStore ??= {}), ps = store[myLang] ??= await loadPuzzles(myLang);
  const list = ps?.[l.unit]; if (!list?.length || freeLang || lesson() !== l || lang !== myLang || course !== tracks[myLang].course) return;
  const meta = $('guide').querySelector('.meta'); if (!meta || meta.querySelector('.pz-open')) return;
  const b = node('button', 'pz-open'); b.type = 'button'; b.id = 'puzzleBtn'; b.title = `코드 조각 맞추기 ${list.length}개`; b.setAttribute('aria-label', b.title);
  paintPuzzleBtn(b, myLang, l.unit, list.length);
  b.onclick = () => openPuzzle(l.unit);
  let box = meta.querySelector('.meta-btns'); if (!box) { box = node('span', 'meta-btns'); meta.append(box); }
  box.append(b);
}
function paintPuzzleBtn(b, pl, unit, n) { if (!b) return; const k = progress.puzzleOf(pl, unit).length; b.replaceChildren(...mbLabel('🧩', '퍼즐', k ? ` ${k}/${n}` : '')); b.classList.toggle('all', k >= n); }
async function openPuzzle(unitId, opts = {}) {
  const pl = opts.lang || lang, all = (puzzleStore ??= {})[pl] ??= await loadPuzzles(pl), list = all?.[unitId];
  if (!list?.length) return;
  const c = tracks[pl].course, ui = c.units.findIndex(u => u.id === unitId), u = c.units[ui];
  $('puzzleTitle').textContent = (unitId === 'p' ? u.title : `${ui + 1}단원 ${u.title}`) + ' · 코드 조각 맞추기';
  const close = () => $('puzzlePanel').close();
  const pz = renderPuzzle($('puzzleBody'), {
    items: list.map((p, id) => ({ p, id })), solved: progress.puzzleOf(pl, unitId), lang: pl,
    title: c.selfCheck ? '섞인 줄을 바른 순서로 놓아요 · 결과는 MATLAB에서 돌린 모양' : '섞인 줄을 바른 순서로 놓아요',
    outLabel: c.selfCheck ? 'MATLAB에서 돌리면' : '실행 결과',
    run: puzzleRunnable(pl) ? (code, stdin) => runnerFor(pl).run(wrapCode(pl, code), stdin) : null,
    onSolved: id => {
      if (progress.puzzleDone(pl, unitId, id)) bump('puzzle');
      paintPuzzleBtn($('puzzleBtn'), pl, unitId, list.length);
      if (progress.puzzleOf(pl, unitId).length === list.length) { confetti(); if (soundOn()) ding(); }
    },
    leaveLabel: lesson().unit === unitId && pl === lang ? '실습으로 돌아가기 ▶' : '닫기', onLeave: () => { close(); editor.focus({ preventScroll: true }); }
  });
  if (!$('puzzlePanel').open) $('puzzlePanel').showModal();
  pz.focus();
}
// 안내 칸 단추 글: 그림 + 낱말(좁은 3D 판에서는 낱말을 숨겨 한 줄에 들게) + 덧붙임(별·개수)
function mbLabel(icon, word, rest = '') { const w = node('span', 'mb-w', word); return rest ? [icon + ' ', w, rest] : [icon + ' ', w]; }
// ---------- 버그 잡기(R-2) ----------
var bugStore;
async function bugFor(l) {
  const myLang = lang, store = (bugStore ??= {}), bs = store[myLang] ??= await loadBugs(myLang);
  const list = bs?.[l.unit]; if (!list?.length || freeLang || lesson() !== l || lang !== myLang || course !== tracks[myLang].course) return;
  const meta = $('guide').querySelector('.meta'); if (!meta || meta.querySelector('.bg-open')) return;
  const b = node('button', 'bg-open'); b.type = 'button'; b.id = 'bugBtn'; b.title = `버그 잡기 ${list.length}개`; b.setAttribute('aria-label', b.title);
  paintBugBtn(b, myLang, l.unit, list.length); b.onclick = () => openBug(l.unit);
  let box = meta.querySelector('.meta-btns'); if (!box) { box = node('span', 'meta-btns'); meta.append(box); }
  box.append(b);
}
function paintBugBtn(b, bl, unit, n) { if (!b) return; const k = progress.bugOf(bl, unit).length; b.replaceChildren(...mbLabel('🐞', '버그', k ? ` ${k}/${n}` : '')); b.classList.toggle('all', k >= n); }
async function openBug(unitId, opts = {}) {
  const bl = opts.lang || lang, all = (bugStore ??= {})[bl] ??= await loadBugs(bl), list = all?.[unitId];
  if (!list?.length) return;
  const c = tracks[bl].course, ui = c.units.findIndex(u => u.id === unitId), u = c.units[ui];
  $('bugTitle').textContent = (unitId === 'p' ? u.title : `${ui + 1}단원 ${u.title}`) + ' · 버그 잡기';
  const view = renderBug($('bugBody'), {
    items: list.map((b, id) => ({ b, id })), solved: progress.bugOf(bl, unitId), lang: bl,
    outLabel: c.selfCheck ? 'MATLAB에서 돌리면' : '실행 결과',
    run: bugRunnable(bl) ? (code, stdin) => runnerFor(bl).run(wrapCode(bl, code), stdin) : null,
    onSolved: id => {
      if (progress.bugDone(bl, unitId, id)) bump('bug');
      paintBugBtn($('bugBtn'), bl, unitId, list.length);
      if (progress.bugOf(bl, unitId).length === list.length) { confetti(); if (soundOn()) ding(); }
    },
    leaveLabel: lesson().unit === unitId && bl === lang ? '실습으로 돌아가기 ▶' : '닫기', onLeave: () => { $('bugPanel').close(); editor.focus({ preventScroll: true }); }
  });
  if (!$('bugPanel').open) $('bugPanel').showModal();
  view.focus();
}
const quizTrace = l => (['py', 'r', 'c'].includes(l) ? async (code, stdin) => {
  const t = await runnerFor(l).trace(wrapCode(l, code), stdin);
  // C 겉봉투(5줄)를 씌웠으면 줄 번호를 문제 코드에 맞춘다
  const shift = wrapCode(l, code) === code ? 0 : 5;
  if (shift && t?.steps) t.steps = t.steps.filter(st => st.line === 0 || st.line > shift).map(st => ({ ...st, line: st.line ? st.line - shift : 0 }));
  return t;
} : null);
// 퀴즈 열기. opts.ids: 이 번호의 문제만(복습) · opts.lang: 다른 언어의 복습
async function openQuiz(unitId, opts = {}) {
  const ql = opts.lang || lang, all = (quizStore ??= {})[ql] ??= await loadQuizzes(ql), list = all?.[unitId];
  if (!list?.length) return;
  const c = tracks[ql].course, ui = c.units.findIndex(u => u.id === unitId), u = c.units[ui], review = Boolean(opts.ids);
  const items = list.map((q, id) => ({ q, id })).filter(x => !review || opts.ids.includes(x.id));
  if (!items.length) return;
  $('quizTitle').textContent = (unitId === 'p' ? u.title : `${ui + 1}단원 ${u.title}`) + (review ? ' · 퀴즈 다시 풀기' : ' · 개념 퀴즈');
  const close = () => { if (!hero.closeRoom()) $('quizPanel').close(); };
  const quiz = renderQuiz($('quizBody'), {
    title: review ? '어제 틀린 문제예요' : (c.selfCheck ? '결과는 MATLAB에서 돌린 모양이에요' : '코드를 읽고 답을 골라요'), items, review,
    outLabel: c.selfCheck ? 'MATLAB에서 돌리면' : '실행 결과', trace: quizTrace(ql),
    onAnswer: (id, ok, again) => { if (ok) progress.quizRight(ql, unitId, id); else if (!again) progress.quizWrong(ql, unitId, id); },
    onDone: r => {
      paintReview();
      if (r.review) return {};
      const stars = quizStars(r.right, r.total), b = progress.setQuiz(ql, unitId, r.right, r.total, stars);
      if (r.right === r.total) { confetti(); if (soundOn()) ding(); }
      document.getElementById('quizBtn')?.replaceChildren(...mbLabel('📝', '퀴즈', ' ' + '★'.repeat(progress.quizOf(ql, unitId)?.s || 0)));
      return { stars, note: b.before && b.before.s > stars ? `가장 좋았던 기록 ★${b.before.s}은 그대로 남아요.` : '' };
    },
    onMove: d => { if (hero.room === 'quiz') hero.openRoom('quiz', d); },
    leaveLabel: lesson().unit === unitId && ql === lang ? '실습으로 돌아가기 ▶' : '닫기', onLeave: () => { close(); editor.focus({ preventScroll: true }); }
  });
  if (hero.openRoom('quiz', { at: 0, n: items.length, res: [] })) { quiz.focus(); return; }
  if (!$('quizPanel').open) $('quizPanel').showModal();
  quiz.focus();
}
function openQuizReview(q) {
  if (!hero.closeRoom() && $('reviewPanel').open) $('reviewPanel').close();
  openQuiz(q.unit, { ids: q.ids, lang: q.lang });
}

// ---------- 오늘의 복습 ----------
// 틀림은 아직 못 푼 실습이거나 복습 중일 때만 센다(다 푼 실습을 다시 해 보는 것은 세지 않는다)
function countMiss(l) { attempt.miss++; if (reviewing || !progress.isDone(lang, l.id)) progress.noteMiss(lang, l.id); }
// 한 번 풀기(실습을 열 때마다 새로): 틀린 횟수·힌트·정답 보기 → 별
var attempt = { miss: 0, hint: false, saw: false }; // var: 처음 실습을 고를 때 이 줄보다 먼저 쓰인다
const unitFull = (l) => course.lessons.filter(x => x.unit === l.unit).every(x => progress.isDone(lang, x.id));
// 맞혔을 때 별을 매기고 효과를 낸다. 돌려준 값은 renderPass 의 extra
function award(l, fullBefore) {
  const n = starsFor(attempt), r = progress.setStars(lang, l.id, n), trophy = !fullBefore && unitFull(l);
  hero.cheer(n); confetti(trophy); ding(trophy);
  return { stars: n, trophy, why: starWhy(attempt) + (r.before > n ? ` (가장 좋았던 기록 ★${r.before}은 그대로 남아요)` : '') };
}
function afterPass(l, wasDone) {
  setTimeout(() => account?.nudge(), 2500); // 첫 정답 뒤 한 번만 로그인 권유(L-1)
  const res = progress.notePass(lang, l.id, { review: reviewing, wasDone });
  // 업적·배지(F-2) 셈
  const now = new Date(), h = now.getHours();
  progress.noteDay(now.getTime(), !wasDone);
  if (!wasDone && attempt.miss > 0) progress.bump('fixes');
  if (!wasDone && l.challenge) progress.bump('challenge');
  if (reviewing) progress.bump('reviews');
  if (h >= 21) progress.bump('night'); else if (h < 7) progress.bump('dawn');
  if (!wasDone && Date.now() - (attempt.at || 0) < 30000) progress.bump('fast');
  if (document.body.classList.contains('has-3d')) progress.bump('pass3d');
  if (document.documentElement.dataset.theme === 'dark') progress.bump('passDark');
  checkBadges();
  const card = document.querySelector('#diff .pass-card > div');
  if (res && card) card.append(node('p', 'review-note', passNote(res)));
  // Q-3 ⑤ 다음 배지까지
  const nx = nextBadge(badgeCtx(), progress.badges());
  if (nx && card) { const p = node('p', 'next-badge'); p.id = 'nextBadge'; const bar = node('span', 'nb-bar'); const f = node('i'); f.style.width = (nx.now / nx.need * 100) + '%'; bar.append(f);
    p.append(node('b', '', `다음 배지 ${nx.badge.icon} ${nx.badge.name}`), bar, node('small', '', `${nx.now} / ${nx.need} · ${nx.badge.how}`)); card.append(p); }
  if (reviewing) {
    const left = progress.reviewToday().items, b = $('passNext');
    const nb = b || node('button', 'pass-next'); nb.id = 'passNext';
    if (!b) card?.append(nb);
    if (left.length) { nb.textContent = '다음 복습 ▶'; nb.onclick = () => openReviewItem(left[0]); }
    else { nb.textContent = '오늘 복습 끝! 복습 상자 보기'; nb.onclick = () => openReview(); }
  }
  if (dailyOn && dailyOn === dayKey(Date.now())) {
    const first = progress.dailyDone(dailyOn);
    if (first) { progress.bump('daily'); checkBadges(); }
    if (card) card.append(node('p', 'daily-note', `📅 오늘의 문제 성공! 연속 ${streak(progress.dailyDays())}일째`));
    paintDaily();
  }
  paintReview();
}
// ---------- 오늘의 문제(R-4): 첫 화면 카드 ----------
function paintDaily() {
  const box = $('dailyHome'); if (!box) return;
  const c = tracks[lang].course, now = Date.now(), key = dayKey(now);
  const p = dailyPick(c, c.lessons.filter(l => progress.isDone(lang, l.id)).map(l => l.id), key, lang);
  if (!p) { box.hidden = true; return; }
  const days = progress.dailyDays(), solved = days.includes(key), d = new Date(now), n = streak(days, now);
  const head = node('div', 'dl-head');
  const dt = node('span', 'dl-date', `${d.getMonth() + 1}월 ${d.getDate()}일 오늘의 문제 `); dt.append(node('b', 'new', 'NEW'));
  head.append(dt, node('span', 'dl-stars', '★'.repeat(p.stars) + '☆'.repeat(3 - p.stars)));
  const title = node('b', 'dl-title', p.lesson.title);
  const week = node('div', 'dl-week');
  for (const w of weekCells(days, now)) { const cell = node('span', 'dl-day' + (w.done ? ' done' : '') + (w.today ? ' today' : '')); cell.title = `${w.key}${w.done ? ' 풀었어요' : ''}`; cell.append(node('small', '', w.label), node('i', '', w.done ? '✓' : String(w.date))); week.append(cell); }
  const foot = node('div', 'dl-foot');
  foot.append(node('span', 'dl-streak', n ? `🔥 ${n}일 연속` : '오늘부터 이어 가 봐요'));
  const go = node('button', 'dl-go', solved ? '다시 풀기 ▶' : '풀기 ▶'); go.type = 'button'; go.id = 'dailyGo';
  go.onclick = async () => { if (!(await usePart('basic'))) return; select(p.index, { daily: true }); goWork(); editor.focus({ preventScroll: true }); };
  foot.append(go);
  const row = node('div', 'dly-row'); row.append(week, foot); // 첫 화면이 한 화면에 들도록 달력·단추를 한 줄에
  box.replaceChildren(head, title, row); box.classList.toggle('solved', solved); box.hidden = false;
}
function paintReview() {
  const n = progress.reviewToday().items.length + progress.quizReviewToday().length, c = $('reviewCount'), h = $('reviewHome');
  c.hidden = !n; c.textContent = String(n); $('reviewBtn').setAttribute('aria-label', n ? `오늘의 복습 ${n}개` : '오늘의 복습');
  h.hidden = !n; h.textContent = `🔁 오늘의 복습 ${n}개`;
}
// 반 화면(L-3b)에서 실습 한 칸 열기: 그 언어 기본 과정의 실습
// 과제(L-3c) 한 칸 열기: 실습 · 그 단원 조각 맞추기 · 버그 잡기
async function openAssignItem(l, it) {
  if (it.k === 'lesson') return openLessonById(l, it.id);
  if (it.k === 'puzzle') return openPuzzle(it.unit, { lang: l });
  if (it.k === 'bug') return openBug(it.unit, { lang: l });
}
async function openLessonById(l, id) {
  if (running) { $('feedback').textContent = '실행이 끝난 뒤 이동할 수 있어요. 멈추려면 ■ 중지를 누르세요.'; return; }
  if (!tracks[l]) return;
  if (l !== lang) { $('langSel').value = l; setLang(l, false); }
  if (!(await usePart('basic'))) return;
  const i = course.lessons.findIndex(x => x.id === id); if (i < 0) return;
  select(i); goWork();
}
async function openReviewItem(it) {
  if (running) { $('feedback').textContent = '실행이 끝난 뒤 이동할 수 있어요. 멈추려면 ■ 중지를 누르세요.'; return; }
  if (!hero.closeRoom() && $('reviewPanel').open) $('reviewPanel').close();
  if (it.lang !== lang) { $('langSel').value = it.lang; setLang(it.lang, false); }
  const inPart = Object.keys(PARTS).find(p => PARTS[p].store[lang]?.lessons.some(x => x.id === it.id));
  if (!(await usePart(tracks[lang].course.lessons.some(x => x.id === it.id) ? 'basic' : inPart || 'math'))) return;
  const i = course.lessons.findIndex(x => x.id === it.id); if (i < 0) return;
  select(i, { review: true }); goWork(); editor.focus({ preventScroll: true });
}
function openReview() {
  const both = Object.fromEntries(Object.entries(tracks).map(([l, t]) => [l, { ...t, course: { ...t.course, lessons: allLessons(l) } }]));
  const d = reviewData(progress, both, openReviewItem, Date.now(), openQuizReview);
  renderReviewList($('reviewList'), d);
  if (!hero.openRoom('review', d) && !$('reviewPanel').open) $('reviewPanel').showModal();
}
$('reviewBtn').onclick = openReview;

// ---------- 자유 실습장 ----------
function leaveFree() {
  if (!freeLang) return;
  flow.leaveDesign();
  freeLang = freeId = null; freeUi = null; editor.readOnly = false; document.body.classList.remove('mode-free');
  if (location.hash === '#free') history.replaceState(null, '', '#work');
}
function showFreeFile(l, id) {
  const f = id && progress.freeGet(l, id);
  freeLang = l; freeId = f ? id : null;
  $('filename').textContent = f ? `${f.name}.${FREE.ext[l]}` : '파일 없음';
  editor.value = f ? f.code : ''; editor.readOnly = !f; editor.scrollTop = 0; numbers();
  $('stdin').value = ''; clearResult(); markReady();
}
// l: 언어(없으면 지금 언어, MATLAB 이면 Python) · id: 열 파일 · fromHash: 주소(#free)로 들어온 것
function enterFree(l, id, fromHash) {
  if (running) { $('feedback').textContent = '실행이 끝난 뒤 이동할 수 있어요. 멈추려면 ■ 중지를 누르세요.'; if (fromHash) history.replaceState(null, '', '#work'); return; }
  exitStep();
  if (touring) { touring = false; tour.stop(false, true); }
  reviewing = false;
  l = l || freeLang || (FREE.langs.includes(lang) ? lang : 'py');
  if (id) progress.freeSetCur(l, id);
  freeLang = l; document.body.classList.add('mode-free'); paintMode();
  const g = $('guide'); g.dataset.lesson = 'free';
  freeUi = renderFreePanel(g, { progress, lang: l, onOpen: showFreeFile, onEmpty: lg => showFreeFile(lg, null), hasGallery: lg => GALLERY_LANGS.includes(lg), onGallery: lg => openGallery({}, lg) });
  const ai = mountAiTeacher(g, () => {
    const out = $('out').textContent, fb = $('feedback').textContent;
    const shown = /^코드를 실행하면|^출력된 값이 없습니다/.test(out) ? '' : out;
    return { lang: NAMES[freeLang] || 'Python', lesson: FREE_LESSON, code: editor.value, stdin: $('stdin').value, output: shown + (fb ? `\n[안내] ${fb}` : ''), error: lastRaw };
  }, aiFetch, aiAuth);
  g.append(ai);
  paintRoute();
  if (!fromHash) { if (location.hash !== '#free') history.pushState(null, '', '#free'); setView(); scrollTo(0, 0); }
}
$('freeBtn').onclick = () => enterFree();
$('freeHome').onclick = () => enterFree();
// 지금 실습의 코드를 자유 실습장에 새 파일로
$('toFree').onclick = () => {
  if (touring || freeLang || selfMode()) return;
  const l = lesson(), r = progress.freeNew(lang, l.title, editor.value, { auto: true });
  if (!r.ok) { $('feedback').textContent = r.message; return; }
  enterFree(lang, r.id); freeUi?.say(`"${l.title}" 코드를 "${r.name}" 파일로 가져왔어요. 마음대로 바꿔 보세요.`);
};

$('reviewHome').onclick = openReview;


// ---------- 창 ----------
const unitData = (c, l) => c.units.map((u, i) => {
  const flags = c.lessons.filter(x => x.unit === u.id).map(x => progress.isDone(l, x.id));
  return { id: u.id, last: u.id === 'p', short: u.title.replace(/\s*\(.*\)$/, ''), label: u.id === 'p' ? u.title : `${i + 1}단원 ${u.title}`, flags, done: flags.filter(Boolean).length, total: flags.length };
});
// unitId: 처음에 보여 줄 단원(없으면 지금 실습의 단원)
function openMap(unitId) {
  const id = lesson().id; paintMapTabs();
  renderMap(course, progress, id, i => { select(i); $('mapPanel').close(); goWork(); }, conceptsOf(lang), u => { if (!hero.closeRoom()) $('mapPanel').close(); openConcepts(u); },
    quizzesOf(lang) && { list: quizzesOf(lang), best: u => progress.quizOf(lang, u), open: u => { if (!hero.closeRoom()) $('mapPanel').close(); openQuiz(u); } });
  if (hero.openRoom('map', { units: unitData(course, lang), at: unitId || course.lessons[idx].unit })) return;
  if (!$('mapPanel').open) $('mapPanel').showModal();
  if (unitId) document.querySelector(`#unitMap section[data-unit="${unitId}"]`)?.scrollIntoView({ block: 'start' });
}
$('mapBtn').onclick = () => openMap();

// ---------- 오류·용어 사전(C-5) ----------
var dictStore, dictView; // 언어마다 사전 자료(불러오기 전 undefined, 없는 언어 null)
const dictOf = l => dictStore?.[l] || null;
async function dictFor(l) { const s = (dictStore ??= {}); if (!(l in s)) s[l] = await loadDict(l); return s[l]; }
function paintDictBtn() { $('dictBtn').hidden = !DICT_LANGS.includes(lang); }
// 안내 글(설명·할 일) 속 용어에 점선 밑줄
function dictUnderline(l) {
  const d = dictOf(lang); if (!d || freeLang || lesson() !== l) return;
  const g = $('guide'), meta = g.querySelector('.meta');
  if (meta && !meta.querySelector('.dc-meta')) { // 좁은 화면(메뉴에 사전 단추가 없을 때)용
    const b = node('button', 'dc-meta', '📖'); b.type = 'button'; b.title = '오류·용어 사전'; b.setAttribute('aria-label', b.title); b.onclick = () => openDict(); meta.append(b);
  }
  if (g.querySelector('.dc-term')) return;
  underlineTerms([g.querySelector('.lead'), g.querySelector('.task')], d, id => openDict({ id }));
}
// 오류 칸에 「사전에서 자세히」 단추
function addDictLink(box, raw) {
  if (!raw || raw === 'KeyboardInterrupt') return;
  const my = lang, text = String(raw);
  dictFor(my).then(d => {
    if (!d || lang !== my || lastRaw !== text || box.querySelector('.dc-jump')) return;
    const e = findErrorEntry(d, text), b = node('button', 'dc-jump', e ? '📖 사전에서 자세히 — ' + e.k : '📖 오류 사전에서 찾아보기');
    b.type = 'button'; b.id = 'dictJump'; b.onclick = () => openDict(e ? { id: e.id } : { tab: 'errors' });
    const det = box.querySelector('.err-raw'); if (det) det.before(b); else box.append(b);
  });
}
async function openDict(start = {}) {
  const d = await dictFor(lang); if (!d) return;
  const basic = tracks[lang].course;
  const unitName = u => { const i = basic.units.findIndex(x => x.id === u); return i < 0 ? '' : u === 'p' ? basic.units[i].title : `${i + 1}단원`; };
  const close = () => { if (!hero.closeRoom()) $('dictPanel').close(); };
  const toBasic = async () => { if (part !== 'basic') await setPart('basic'); };
  dictView = renderDict($('dictBody'), {
    d, start, unitName, hint: { py: 'IndexError, 리스트, 들여쓰기', r: 'not found, 벡터, NA', c: '세미콜론, 배열, printf', m: 'Index exceeds, 행렬, .*' }[lang],
    onCard: conceptsOf(lang) ? async u => { close(); await toBasic(); openConcepts(u); } : null,
    onLesson: async u => { if (running) return; close(); await toBasic(); const i = course.lessons.findIndex(x => x.unit === u); if (i >= 0) select(i); goWork(); },
    onMove: m => { bump('dict'); if (hero.room === 'dict') hero.openRoom('dict', m); }
  });
  if (hero.openRoom('dict', { id: dictView.cur?.id, turn: 0 })) { dictView.focus(); return; }
  if (!$('dictPanel').open) $('dictPanel').showModal();
  dictView.focus();
}
$('dictBtn').onclick = () => openDict();

// ---------- 예제 갤러리(C-6) ----------
var galleryStore, galleryView; // 언어마다 작품 목록(없는 언어 null)
async function galleryFor(l) { const s = (galleryStore ??= {}); if (!(l in s)) s[l] = await loadGallery(l); return s[l]; }
function paintGalleryBtn() { $('galleryHome').hidden = !GALLERY_LANGS.includes(lang); }
// 3D 전시판의 자리: 분야 = 줄, 그 분야 안의 차례 = 칸
const galleryPos = (works, m) => ({ ...m, row: GALLERY_CATS.findIndex(c => c.id === m.cat), col: works.filter(x => x.cat === m.cat).findIndex(x => x.id === m.id) });
async function openGallery(start = {}, l = lang) {
  const works = await galleryFor(l); if (!works) return;
  const basic = tracks[l].course;
  const unitName = u => { const i = basic.units.findIndex(x => x.id === u); return i < 0 ? '' : u === 'p' ? basic.units[i].title : `${i + 1}단원`; };
  const close = () => { if (!hero.closeRoom()) $('galleryPanel').close(); };
  const toBasic = async () => { if (part !== 'basic') await setPart('basic'); };
  const sameLang = l === lang;
  galleryView = renderGallery($('galleryBody'), {
    works, start, unitName, outLabel: l === 'm' ? 'MATLAB에서 돌리면' : '실행 결과',
    onTake: FREE.langs.includes(l) ? (w, say) => {
      if (running) return say('실행이 끝난 뒤 가져올 수 있어요.', true);
      const r = progress.freeNew(l, w.t, w.code, { auto: true }); if (!r.ok) return say(r.message, true);
      bump('gallery');
      close(); enterFree(l, r.id);
      if (w.stdin?.length) $('stdin').value = w.stdin.join('\n');
      freeUi?.say(`갤러리의 "${w.t}"을(를) "${r.name}" 파일로 가져왔어요. 「여기를 고쳐 봐요」를 해 보세요!`);
    } : null,
    onCard: sameLang && conceptsOf(l) ? async u => { close(); leaveFree(); await toBasic(); openConcepts(u); } : null,
    onLesson: sameLang ? async u => { if (running) return; close(); leaveFree(); await toBasic(); const i = course.lessons.findIndex(x => x.unit === u); if (i >= 0) select(i); goWork(); } : null,
    onMove: m => { if (hero.room === 'gallery') hero.openRoom('gallery', galleryPos(works, m)); }
  });
  const c = galleryView.cur;
  if (hero.openRoom('gallery', galleryPos(works, { id: c.id, cat: c.cat }))) { galleryView.focus(); return; }
  if (!$('galleryPanel').open) $('galleryPanel').showModal();
  galleryView.focus();
}
$('galleryHome').onclick = () => openGallery();
function setLang(next, keepPart = true) {
  if (!tracks[next]?.course || next === lang) return;
  exitStep();
  if (touring) { touring = false; tour.stop(false, true); }
  lang = next; part = 'basic'; course = tracks[next].course; progress.setLang(next);
  paintSymbols(next); paintTracks(); hero?.setCourse(course, lang); paintDaily();
  const last = course.lessons.findIndex(l => l.id === progress.getLast(lang));
  select(last >= 0 ? last : 0);
  if (hero?.room === 'map') openMap();
  const np = progress.getPart(next); if (keepPart && PARTS[np]?.has(next)) setPart(np);
}
$('langSel').onchange = () => {
  const next = $('langSel').value;
  if (running) { $('langSel').value = lang; $('feedback').textContent = '실행이 끝난 뒤 언어를 바꿀 수 있어요. 멈추려면 ■ 중지를 누르세요.'; return; }
  setLang(next);
};
const openCheck = () => { $('checkName').value = progress.load().name; renderCheck(courses, progress); renderOfflinePanel($('offlineBox')); $('importMsg').textContent = '';
  const langs = Object.entries(tracks).map(([l, t]) => { const units = unitData(t.course, l); return { name: t.name, units, done: units.reduce((a, u) => a + u.done, 0), total: t.course.lessons.length }; });
  if (!hero.openRoom('check', { langs }) && !$('checkScreen').open) $('checkScreen').showModal();
};
$('checkBtn').onclick = openCheck;
// ---------- 학습 보고서·수료증(R-6) ----------
async function openReport() {
  const count = all => Object.fromEntries(Object.entries(all || {}).map(([u, l]) => [u, l.length]));
  renderReport($('reportBody'), {
    langs: Object.entries(tracks).map(([id, t]) => ({ id, name: t.name })), lang, name: $('checkName').value || progress.load().name,
    build: async l => reportData({ course: tracks[l].course, lang: l, p: progress, extra: { puzzles: count(await loadPuzzles(l)), bugs: count(await loadBugs(l)) },
      badges: BADGES, have: progress.badges(), streakDays: streak(progress.dailyDays()) }),
    onPrint: () => { document.body.classList.add('printing'); bump('report'); setTimeout(() => print(), 50); }
  });
  if (!$('reportPanel').open) $('reportPanel').showModal();
}
addEventListener('afterprint', () => document.body.classList.remove('printing'));
$('reportBtn').onclick = openReport;
// ---------- 글자 크기·읽기 도움(F-3) ----------
function addGuideRead(l) {
  const h = $('guide').querySelector('h1, h2, h3'); if (!h || h.querySelector('.read-btn')) return;
  h.append(readButton(() => { const g = $('guide'); const t = s => g.querySelector(s)?.textContent || '';
    return speakText([l.title, t('.lead'), t('.task')]); }, '안내 읽어 주기'));
}
(function setupView() {
  const v = loadView(); applyView(v);
  const box = $('viewSetBox'), btn = $('viewSetBtn');
  const paint = () => { const c = loadView(); $('viewUi').value = c.ui; $('viewCode').value = c.code; $('viewWide').checked = c.wide; $('viewRead').checked = c.read; $('viewRate').value = String(c.rate);
    $('viewRead').disabled = !canSpeak(); if (!canSpeak()) $('viewReadNote').textContent = '이 브라우저는 읽어 주기를 못 해요.'; };
  // Q-3 ④ 3D 실습 화면: 보기 도구 줄이 숨어 있어 조작대의 「가」(#viewSet3dBtn)로 연다 → 상자를 body 로 옮겨 그 단추 위에 띄우고, 닫으면 제자리로
  const home = box.parentElement;
  const show = (on, anchor = null) => {
    box.hidden = !on; btn.setAttribute('aria-expanded', String(on)); if (on) paint();
    if (on && anchor) {
      document.body.append(box); box.classList.add('vs-float');
      const r = anchor.getBoundingClientRect(), w = box.offsetWidth || 270;
      box.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px'; box.style.bottom = Math.max(8, innerHeight - r.top + 10) + 'px';
    } else if (!on && box.classList.contains('vs-float')) { box.classList.remove('vs-float'); box.style.left = box.style.bottom = ''; home.append(box); }
  };
  btn.onclick = e => { e.stopPropagation(); show(box.hidden); };
  $('viewSet3dBtn').onclick = e => { e.stopPropagation(); show(box.hidden, $('viewSet3dBtn')); };
  box.onclick = e => e.stopPropagation();
  const save = () => { saveView({ ui: +$('viewUi').value, code: +$('viewCode').value, wide: $('viewWide').checked, read: $('viewRead').checked, rate: +$('viewRate').value }); if (!$('viewRead').checked) stopSpeak(); edHelp?.paint(); numbers(); };
  ['viewUi', 'viewCode', 'viewWide', 'viewRead', 'viewRate'].forEach(id => { $(id).onchange = save; });
  // Q-3 ③ 코드 한 줄·결과 읽어 주기
  const lineNow = () => { const v = editor.value, s = editor.selectionStart, n = v.slice(0, s).split('\n').length; return { n, text: v.split('\n')[n - 1] ?? '' }; };
  const lineBtn = readButton(() => { const { n, text } = lineNow(); return `${n}번째 줄. ${codeToSpeech(text, touring ? 'py' : freeLang || lang)}`; }, '커서가 있는 줄 읽기');
  lineBtn.id = 'readLineBtn'; lineBtn.textContent = '🔊 줄'; lineBtn.onmousedown = e => e.preventDefault();
  document.querySelector('.editor-head .head-btns').prepend(lineBtn);
  const outBtn = readButton(() => { const eb = $('errBox'); if (eb.textContent.trim()) return speakText([eb.querySelector('.err-title')?.textContent, eb.querySelector('.err-body')?.textContent]); return outputToSpeech($('out').textContent === '코드를 실행하면 결과가 여기에 나타납니다.' ? '' : $('out').textContent); }, '실행 결과 읽기');
  outBtn.id = 'readOutBtn'; outBtn.textContent = '🔊 결과';
  $('runState').before(outBtn);
  document.addEventListener('click', () => show(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) show(false); });
  addEventListener('hashchange', stopSpeak);
})();
// ---------- 수업 발표 모드(R-5) ----------
(() => {
  const pr = setupPresent({
    info: () => {
      const l = lesson(), lg = touring ? 'py' : freeLang || lang;
      if (freeLang) return { head: '자유 실습장', lang: lg };
      const ui = course.units.findIndex(u => u.id === l.unit), u = course.units[ui];
      return { head: `${u ? (u.id === 'p' ? u.title : `${ui + 1}단원 ${u.title}`) : ''} · ${l.title} · ${idx + 1} / ${course.lessons.length}`, lang: lg };
    },
    nextLesson: () => { if (!freeLang) select(idx + 1); },
    prevLesson: () => { if (!freeLang) select(idx - 1); }
  });
  const b = node('button', 'present-btn'); b.type = 'button'; b.id = 'presentBtn'; b.title = '수업 발표 모드(프로젝터용 큰 화면)'; b.setAttribute('aria-label', b.title);
  b.append('📽️ 발표 ', node('b', 'new', 'NEW')); b.onmousedown = e => e.preventDefault(); b.onclick = () => { pr.open(); bump('present'); };
  document.querySelector('.editor-head .head-btns').prepend(b);
})();
// ---------- 업적·배지(F-2) ----------
function bump(k) { progress.bump(k); checkBadges(); }
// AI 선생님: 진짜 질문(암호 확인 말고)을 보낼 때만 센다
function aiFetch(url, init) { try { if (JSON.parse(init?.body || '{}').mode !== 'check') bump('ai'); } catch { /* 무시 */ } return fetch(url, init); }
function badgeCtx() { return { st: progress.load(), stats: progress.stats(), basic: Object.fromEntries(Object.entries(tracks).map(([l, t]) => [l, t.course])), now: Date.now() }; }
function checkBadges() {
  const basic = Object.fromEntries(Object.entries(tracks).map(([l, t]) => [l, t.course]));
  const got = newBadges(badgeCtx(), progress.badges());
  if (!got.length) return;
  got.forEach(b => progress.giveBadge(b.id));
  paintBadgeCount(); hero.refresh();
  toastBadges(got, id => openBadges(id));
}
function paintBadgeCount() { $('badgeCount').textContent = `${Object.keys(progress.badges()).length} / ${BADGES.length}`; }
function openBadges(fresh = null) {
  hero.closeRoom(); if ($('checkScreen').open) $('checkScreen').close();
  renderBadgeWall($('badgeBody'), { have: progress.badges(), fresh, ctx: badgeCtx() });
  if (!$('badgePanel').open) $('badgePanel').showModal();
  if (fresh) $('badgeBody').querySelector(`[data-badge="${fresh}"]`)?.scrollIntoView({ block: 'center' });
}
$('badgeBtn').onclick = () => openBadges();
paintBadgeCount();
$('checkName').addEventListener('input', () => { progress.setName($('checkName').value.trim()); renderCheck(courses, progress); });
$('exportBtn').onclick = () => {
  bump('export');
  const name = progress.load().name || '학생';
  const u = URL.createObjectURL(new Blob([progress.exportJSON()], { type: 'application/json' }));
  const a = node('a'); a.href = u; a.download = `코딩랩-진도-${name}.json`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 2000);
};
$('importInput').onchange = async e => {
  const f = e.target.files[0]; if (!f) return;
  const r = progress.importJSON(await f.text());
  $('importMsg').textContent = r.message; e.target.value = '';
  if (r.ok) { openCheck(); $('importMsg').textContent = r.message; select(idx); paintReview(); }
};
document.querySelectorAll('dialog [data-close]').forEach(b => { b.onclick = () => { if (!hero.closeRoom()) b.closest('dialog').close(); }; });

registerOffline();
paintTracks();
const last = course.lessons.findIndex(l => l.id === progress.getLast(lang));
select(last >= 0 ? last : 0);
if (PARTS[progress.getPart(lang)]?.has(lang)) setPart(progress.getPart(lang));
for (const d of Object.values(PARTS)) if (d.has(lang) && !(lang in d.store)) { const l = lang; d.store[l] = null; d.load(l).then(m => { d.store[l] ??= m; if (l === lang && part === 'basic') paintRoute(); }); } // 덧붙는 과정 칸의 진도 수
// ---------- 사용법 연습 ----------
function renderTutorialGuide() {
  const g = $('guide'), l = TUTORIAL; g.dataset.lesson = l.id; g.replaceChildren();
  const meta = node('div', 'meta'); meta.append(node('span', 'kind kind-tut', '연습'), node('span', '', '약 1분'));
  const mission = node('div', 'mission'); mission.append(node('span', 'mission-label', '✧  직접 해 봐요'), node('p', 'task', l.task));
  const hints = node('div', 'hints'), list = node('ol'); list.id = 'hintList';
  const next = node('button', 'hint-next', '힌트 보기 (1/3)'); next.id = 'hintNext';
  next.onclick = () => { const n = list.children.length; if (n >= 3) return; list.append(node('li', '', l.hints[n])); if (n + 1 < 3) next.textContent = `힌트 더 보기 (${n + 2}/3)`; else next.remove(); };
  hints.append(list, next);
  g.append(meta, node('h3', '', l.title), node('p', 'lead', l.lead), mission, hints);
}
let tourBack = 0;
const tour = createTour({
  enter() {
    if (running) { $('feedback').textContent = '실행이 끝난 뒤 사용법 연습을 열 수 있어요.'; return false; }
    exitStep();
    if (!touring) tourBack = idx;
    leaveFree(); touring = true; paintMode();
    renderTutorialGuide();
    $('filename').textContent = 'practice.py';
    editor.value = TUTORIAL.starter; editor.scrollTop = 0; numbers(); markReady();
    $('stdin').value = '';
    clearResult(); paintRoute(); goWork();
    return true;
  },
  leave() {
    const back = () => { if (running) { setTimeout(back, 100); return; } touring = false; select(tourBack); };
    if (running) runner().stop();
    back();
  }
});
$('helpBtn').onclick = () => tour.start();

hero = mountHero({ course, progress, lang, onTour: () => tour.start(), onPick(i) {
  select(i);
  if (lesson() === course.lessons[i]) { goWork(); editor.focus({ preventScroll: true }); }
} });
setView();
paintReview();
paintDaily();

// ---------- 어디서나 이어 하기(L-1) ----------
account = setupAccount({ progress, onBump: k => bump(k) });
// 책 QR 주소 #go=언어-단원 → 그 단원의 안 푼 첫 실습(B-5)
function openGoLink() {
  const go = readGoHash(location.hash); if (!go || !tracks[go.lang]?.course) return;
  history.replaceState(null, '', '#work');
  const id = pickInUnit(tracks[go.lang].course, go.unit, x => progress.isDone(go.lang, x));
  if (id) openLessonById(go.lang, id); else setView();
}
openGoLink(); addEventListener('hashchange', openGoLink);
setupClasses({ account, lang: () => lang, courseOf: l => tracks[l]?.course, onLesson: openLessonById, progress, openItem: openAssignItem }); // 반(L-3a·b·c)
// 다른 컴퓨터 진도를 받아 합쳤으면 화면을 새로 그린다(실행 중·연습 중·자유 실습장이면 건드리지 않음)
addEventListener('coding-lab-synced', () => {
  paintReview(); paintDaily(); hero?.setCourse(course, lang);
  if (running || touring || freeLang) return;
  paintTracks(); select(idx);
});

// 정답 소리 켜고 끄기(G-3, 기본 끔)
{
  const b = $('soundBtn'), paint = () => { const on = soundOn(); b.textContent = on ? '🔔 정답 소리 켬' : '🔇 정답 소리 끔'; b.setAttribute('aria-pressed', String(on)); };
  paint(); b.onclick = () => { setSound(!soundOn()); paint(); if (soundOn()) ding(); };
}
