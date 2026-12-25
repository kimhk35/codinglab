// 실습 화면: 안내 칸 그리기, 채점, 학습 지도, 확인 화면
import { compareOutput, checkBlanks, typedAnswers } from './grade.js';
import { unitArt } from './unit-art.js';
import { starText } from './cheer.js';
import { mathNodes, mathSpeech } from './math-text.js';

const $ = id => document.getElementById(id);
function node(tag, cls, txt) { const el = document.createElement(tag); if (cls) el.className = cls; if (txt !== undefined) el.textContent = txt; return el; }

export const KIND = {
  read: { label: '개념 읽기', guide: '실행해 보며 읽어요' },
  follow: { label: '따라 하기', guide: '예제를 그대로 실행해요' },
  change: { label: '한 줄 바꾸기', guide: '한 곳을 고쳐 결과를 바꿔요' },
  blank: { label: '빈칸 채우기', guide: '빈칸 ___ 을 채워요' },
  write: { label: '처음부터 짜기', guide: '과제를 보고 직접 짜요' }
};

// 실행하지 않는 과정(MATLAB)에서 "실행"이 들어간 안내를 바꿔 쓴다
const SELF_GUIDE = { read: '읽고 예상 결과와 맞춰 봐요', follow: '예제를 그대로 따라 써요' };

// 안내 칸을 그린다. ctx: { course, lesson, index, done, onPrev, onNext, onShowSolution }
export function renderGuide(ctx) {
  const { course, lesson: l, index, done } = ctx, g = $('guide');
  g.classList.toggle('is-challenge', Boolean(l.challenge));
  g.dataset.lesson = l.id; g.replaceChildren();
  const unit = course.units.find(u => u.id === l.unit);
  const meta = node('div', 'meta');
  const kind = node('span', 'kind kind-' + l.kind, KIND[l.kind].label); kind.id = 'lessonKind';
  meta.append(kind);
  if (l.challenge) { const b = node('span', 'ch-badge', '🔥 도전 문제'); b.id = 'chBadge'; meta.append(b); }
  meta.append( node('span', '', unit.title), node('span', '', '약 ' + l.time + '분'));
  const mission = node('div', 'mission');
  const guide = (course.selfCheck && SELF_GUIDE[l.kind]) || KIND[l.kind].guide;
  mission.append(node('span', 'mission-label', '✧  ' + guide), node('p', 'task', l.task));
  const hints = node('div', 'hints');
  const list = node('ol'); list.id = 'hintList';
  const next = node('button', 'hint-next', '힌트 보기 (1/3)'); next.id = 'hintNext';
  // 🔥 도전 문제(C-4): 힌트는 두 번 해 본 뒤, 정답 보기는 세 번 해 본 뒤 열린다(ctx.tries() = 실행·비교 횟수)
  const gate = (need, what) => { if (!l.challenge) return true; const t = ctx.tries?.() || 0; if (t >= need) return true; lockMsg.textContent = `🔒 ${what}는 ${need}번 해 본 뒤 열려요 (지금 ${t}번). 먼저 스스로 부딪혀 봐요!`; lockMsg.hidden = false; return false; };
  const lockMsg = node('p', 'ch-lock'); lockMsg.id = 'chLock'; lockMsg.hidden = true;
  if (l.challenge) next.textContent = '🔒 힌트 보기 (1/3)';
  next.onclick = () => {
    const n = list.children.length;
    if (n >= 3) return;
    if (n === 0 && !gate(2, '힌트')) return;
    lockMsg.hidden = true;
    list.append(node('li', '', l.hints[n])); ctx.onHint?.();
    if (n + 1 < 3) next.textContent = `힌트 더 보기 (${n + 2}/3)`;
    else { next.remove(); const s = node('button', 'show-solution', l.challenge ? '🔒 정답 보기' : '정답 보기'); s.id = 'showSolution'; s.onclick = () => { if (gate(3, '정답 보기')) ctx.onShowSolution(); }; hints.append(s); }
  };
  hints.append(list, next, lockMsg);
  const note = node('details', 'syntax'); note.append(node('summary', '', '이 실습의 문법'), node('p', '', l.note));
  const nav = node('div', 'step-nav');
  const prev = node('button', '', '이전 실습'); prev.disabled = index === 0; prev.onclick = ctx.onPrev;
  const pos = node('span', '', `${index + 1} / ${course.lessons.length}` + (done ? '  ✓' : '')); pos.id = 'position';
  const nx = node('button', '', '다음 실습'); nx.disabled = index === course.lessons.length - 1; nx.onclick = ctx.onNext;
  nav.append(prev, pos, nx);
  const parts = [meta];
  if (l.math) { // 수학과 함께 코딩(C-3): 학년·수학 단원·필요한 코딩 이름표
    const tags = node('div', 'math-tags'); tags.append(node('span', 'mtag g-' + ({ 중1: 1, 중2: 2, 중3: 3 }[l.grade] || 'h'), `${l.grade} · ${l.topic}`), node('span', 'mneeds', '필요한 코딩: ' + l.needs)); parts.push(tags);
  }
  parts.push(node('h3', '', l.title), node('p', 'lead', l.lead));
  if (l.math) { const m = node('div', 'math-box'); m.append(node('b', '', '수학 칸'), document.createElement('br'), mathNodes(l.math)); m.setAttribute('aria-label', '수학 칸: ' + mathSpeech(l.math)); parts.push(m); }
  g.append(...parts, mission, hints, note, nav);
}

// 채점. execute(code, stdin) 는 화면에 결과를 보여 주는 실행, silent(code, stdin) 는 조용한 실행.
// 돌려주는 값: { status: 'blank' | 'error' | 'stopped' | 'wrong' | 'typed' | 'pass', mismatch?, nums? }  typed = 결과는 맞지만 답 숫자를 코드에 직접 씀
export async function gradeLesson(lesson, code, userStdin, execute, silent) {
  if (!checkBlanks(code)) return { status: 'blank' };
  const shown = await execute(code, userStdin);
  if (shown.error === 'KeyboardInterrupt') return { status: 'stopped' };
  if (!shown.ok) return { status: 'error' };
  for (const c of lesson.cases) {
    const same = c.stdin.join('\n') === userStdin.join('\n');
    const r = same ? shown : await silent(code, c.stdin);
    if (r.error === 'KeyboardInterrupt') return { status: 'stopped' };
    if (!r.ok) return { status: 'error', caseStdin: c.stdin, error: r.error };
    const cmp = compareOutput(c.expected, r.stdout);
    if (!cmp.pass) return { status: 'wrong', mismatch: { stdin: c.stdin, ...cmp } };
  }
  const typed = typedAnswers(lesson, code);
  if (typed.length) return { status: 'typed', nums: typed };
  return { status: 'pass' };
}

export function renderDiff(m) {
  const box = $('diff'); box.replaceChildren();
  if (!m) return;
  if (m.stdin.length) box.append(node('p', 'diff-input', '입력: ' + m.stdin.join(' / ')));
  const t = node('table', 'diff-table');
  const head = node('tr'); head.append(node('th', '', ''), node('th', '', '기대한 출력'), node('th', '', '내 출력')); t.append(head);
  const n = Math.max(m.expectedLines.length, m.actualLines.length, 1);
  for (let i = 0; i < n; i++) {
    const same = m.expectedLines[i] === m.actualLines[i];
    const tr = node('tr', same ? 'ok' : 'bad' + (i === m.firstMismatch ? ' mismatch' : ''));
    tr.append(node('td', 'no', String(i + 1)), node('td', '', m.expectedLines[i] ?? '(없음)'), node('td', 'mine', m.actualLines[i] ?? '(없음)'));
    t.append(tr);
  }
  box.append(t);
}

// 다른 줄 안내 문장
export function mismatchMessage(m) {
  const i = m.firstMismatch;
  if (m.actualLines.length < m.expectedLines.length && i === m.actualLines.length) return `${i + 1}번째 줄이 빠졌어요. 출력할 줄이 ${m.expectedLines.length}줄인지 확인하세요.`;
  if (i >= m.expectedLines.length) return `${i + 1}번째 줄은 기대한 출력에 없는 줄이에요. 출력을 ${m.expectedLines.length}줄로 맞춰 보세요.`;
  return `${i + 1}번째 줄이 달라요. 빨간 줄의 기대한 출력과 내 출력을 글자 하나씩 비교해 보세요.`;
}

// 맞혔을 때 축하 카드. onNext() 는 다음 실습 열기
// keep: 앞의 내용(예: 모범 답안 비교표)을 지우지 않고 아래에 붙인다
export function renderPass(course, progress, lesson, onNext, keep = false, extra = {}) {
  const box = $('diff'); if (!keep) box.replaceChildren();
  const ui = course.units.findIndex(u => u.id === lesson.unit), unit = course.units[ui];
  const ls = course.lessons.filter(l => l.unit === unit.id);
  const done = ls.filter(l => progress.isDone(course.lang, l.id)).length;
  const lastInUnit = ls[ls.length - 1].id === lesson.id;
  const nextUnit = course.units[ui + 1];
  const card = node('div', 'pass-card');
  const txt = node('div');
  txt.append(node('b', '', `${lesson.title} 완성!`));
  const label = unit.id === 'p' ? '프로젝트' : `${ui + 1}단원`;
  let msg = `${label} ${ls.length}개 중 ${done}개를 마쳤어요.`;
  if (lastInUnit && nextUnit) msg += ` 다음은 "${nextUnit.title}"이에요.`;
  txt.append(node('p', '', msg));
  const last = course.lessons[course.lessons.length - 1].id === lesson.id;
  if (last) txt.append(node('p', 'finish', '과정을 모두 마쳤어요. 정말 잘했어요!'));
  else {
    const b = node('button', 'pass-next', lastInUnit ? '다음 단원 시작하기' : '다음 실습'); b.id = 'passNext'; b.onclick = onNext;
    txt.append(b);
  }
  if (lesson.check) { const c = node('p', 'math-check'); c.append(node('b', '', '수학으로 확인 '), mathNodes(lesson.check)); const nb = txt.querySelector('.pass-next'); if (nb) nb.before(c); else txt.append(c); }
  const trophy = extra.trophy;
  if (trophy) { card.classList.add('trophy-card'); txt.prepend(node('p', 'trophy-msg', `🏆 ${label} 트로피를 받았어요!`)); }
  if (extra.stars) {
    const st = node('div', 'pass-stars'); st.setAttribute('aria-label', `별 ${extra.stars}개`);
    for (let k = 0; k < 3; k++) { const s = node('span', k < extra.stars ? 'on' : '', '★'); s.style.setProperty('--d', (.25 + k * .22) + 's'); st.append(s); }
    txt.prepend(st);
    if (extra.why) txt.append(node('p', 'star-why', extra.why));
  }
  card.append(node('span', 'big' + (trophy ? ' trophy' : ''), trophy ? '🏆' : lastInUnit ? '🎉' : '✓'), txt);
  box.append(card);
}

// 학습 지도. onPick(index) · cards: { [단원]: 카드 목록 } 과 onCards(단원) 이 있으면 단원 제목 옆에 「📘 n장」
// quiz: { list, best(u), open(u) } 개념 퀴즈(C-2)가 있는 언어만
export function renderMap(course, progress, currentId, onPick, cards = null, onCards = null, quiz = null) {
  const root = $('unitMap'); root.replaceChildren();
  $('mapTitle').textContent = course.name + ' 학습 지도';
  course.units.forEach((u, ui) => {
    const sec = node('section', 'unit'); sec.dataset.unit = u.id;
    const ls = course.lessons.filter(l => l.unit === u.id);
    const cnt = ls.filter(l => progress.isDone(course.lang, l.id)).length;
    const h = node('h3', 'unit-h'), art = unitArt(u.id); if (art) h.append(art);
    h.append(node('span', '', u.id === 'p' ? u.title : `${ui + 1}단원 · ${u.title}`)); h.lastChild.append(node('small', '', `  ${cnt} / ${ls.length}`));
    if (cards?.[u.id]?.length && onCards) { const cb = node('button', 'cc-map', `📘 ${cards[u.id].length}장`); cb.type = 'button'; cb.dataset.unit = u.id; cb.title = '개념 카드 보기'; cb.onclick = () => onCards(u.id); h.append(cb); }
    if (quiz?.list?.[u.id]?.length) { const best = quiz.best(u.id), qb = node('button', 'qz-map', `📝 퀴즈${best ? ' ' + '★'.repeat(best.s) : ''}`); qb.type = 'button'; qb.dataset.unit = u.id; qb.title = best ? `개념 퀴즈 · 가장 좋았던 기록 ${best.r} / ${best.n}` : '개념 퀴즈 풀기'; qb.onclick = () => quiz.open(u.id); h.append(qb); }
    sec.append(h, node('p', 'unit-goal', u.goal));
    for (const l of ls) {
      const i = course.lessons.indexOf(l);
      const b = node('button', 'map-row'); b.dataset.lesson = l.id;
      const g = node('span'); g.append(node('small', '', l.challenge ? '🔥 도전 문제' : KIND[l.kind].label), node('strong', '', l.title));
      if (l.challenge) b.classList.add('ch-row');
      const done = progress.isDone(course.lang, l.id);
      const st = done ? progress.starsOf?.(course.lang, l.id) || 0 : 0;
      const badge = node('span', 'badge' + (st ? ' stars' : ''), done ? (st ? starText(st) : '✓ 완료') : l.id === currentId ? '현재 실습' : l.time + '분');
      if (st) badge.setAttribute('aria-label', `완료, 별 ${st}개`);
      if (done && l.challenge) badge.prepend('🔥 도전 성공 ');
      b.append(g, badge);
      b.onclick = () => onPick(i);
      sec.append(b);
    }
    root.append(sec);
  });
}

// 확인 화면 본문
export function renderCheck(courses, progress) {
  const body = $('checkBody'); body.replaceChildren();
  const st = progress.load();
  body.append(node('p', 'check-big', st.name || '(이름 없음)'));
  let lastTime = 0;
  for (const c of courses) {
    const box = node('div', 'check-lang'), h = node('h3', '', c.name);
    if (c.selfCheck) h.append(node('small', 'self-tag', ' 자기 확인'));
    box.append(h);
    c.units.forEach((u, ui) => {
      const ls = c.lessons.filter(l => l.unit === u.id);
      const cnt = ls.filter(l => progress.isDone(c.lang, l.id)).length;
      const row = node('p', 'check-row'), name = node('span', '', u.id === 'p' ? u.title : `${ui + 1}단원 ${u.title}`), art = unitArt(u.id, 'unit-art mini');
      if (art) name.prepend(art);
      row.append(name, node('b', '', `${cnt} / ${ls.length}`));
      box.append(row);
    });
    for (const t of Object.values(st.done[c.lang] || {})) lastTime = Math.max(lastTime, t);
    body.append(box);
  }
  const when = lastTime ? new Date(lastTime).toLocaleString('ko-KR', { month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }) : '아직 없음';
  body.append(node('p', 'check-last', '마지막 완료: ' + when));
}

// 길 모양 학습 지도. onUnit(unitId)
// extra: 길 끝에 붙는 과정 바꾸기 칸 목록 [{ id?, mark, label, count, title, isNew, onClick }] (수학과 함께 코딩 C-3 · 도전 실습 C-4)
export function renderRoute(course, progress, currentId, onUnit, extra = null) {
  const root = $('route'); root.replaceChildren();
  const cur = course.lessons.find(l => l.id === currentId);
  const track = node('div', 'route-track' + (course.units.length > 8 ? ' many' : ''));
  const extras = extra ? [].concat(extra) : [];
  track.style.setProperty('--n', course.units.length + extras.length);
  course.units.forEach((u, ui) => {
    const ls = course.lessons.filter(l => l.unit === u.id);
    const done = ls.filter(l => progress.isDone(course.lang, l.id)).length;
    const isProj = u.id === 'p';
    const isHere = cur && cur.unit === u.id;
    const stop = node('div', 'stop' + (done === ls.length && ls.length ? ' done' : done ? ' half' : '') + (isProj ? ' proj' : '') + (isHere ? ' current' : ''));
    stop.dataset.unit = u.id;
    if (isHere) stop.append(node('span', 'here', '지금 여기'));
    const btn = node('button', 'node', isProj ? '★' : String(ui + 1));
    btn.setAttribute('aria-label', `${isProj ? (u.title.includes('프로젝트') ? '' : '프로젝트 ') : ui + 1 + '단원 '}${u.title} 실습 목록 열기`);
    btn.onclick = () => onUnit(u.id);
    const dots = node('div', 'dots');
    ls.forEach(l => { const d = node('span', progress.isDone(course.lang, l.id) ? 'd' : l.id === currentId ? 'c' : ''); d.title = l.title; dots.append(d); });
    // 길 지도에는 괄호 풀이를 뺀 짧은 이름을 쓴다(전체 이름은 마우스를 올리면 보임)
    const h = node('h4', '', u.title.replace(/\s*\(.*\)$/, '')); h.title = u.title;
    stop.append(btn, h, dots, node('p', '', `${done} / ${ls.length}`));
    stop.onclick = e => { if (!btn.contains(e.target)) btn.click(); }; // Q-4: 글자·점을 눌러도 열림(키보드는 단추)
    track.append(stop);
  });
  for (const extra of extras) {
    const stop = node('div', 'stop part-stop' + (extra.id ? ' part-' + extra.id : '')); stop.id = extra.id === 'plus' ? 'plusStop' : 'partStop';
    const btn = node('button', 'node', extra.mark); btn.setAttribute('aria-label', extra.title); btn.title = extra.title; btn.onclick = extra.onClick;
    const h = node('h4', '', extra.label); if (extra.isNew) stop.append(node('b', 'new part-new', 'NEW'));
    stop.append(btn, h, node('p', '', extra.count || '')); stop.onclick = e => { if (!btn.contains(e.target)) btn.click(); }; track.append(stop);
  }
  root.append(track);
  // 길이 화면보다 길면 지금 단원이 가운데 오게 옆으로 밀어 둔다
  const here = track.querySelector('.stop.current');
  if (here && root.scrollWidth > root.clientWidth) {
    const off = here.getBoundingClientRect().left - root.getBoundingClientRect().left + root.scrollLeft;
    root.scrollLeft = Math.max(0, off - (root.clientWidth - here.offsetWidth) / 2);
  }
}
