// 반 화면(L-3b): 선생님이 자기 반 학생들의 진도 요약을 본다(학생 표·막힌 곳 지도·한 명 자세히).
// 서버 함수 codinglab_class_progress 가 요약만 준다(코드·자유 실습 파일·AI 질문은 없음). 위쪽은 화면 없는 순수 함수.
import { streak, dayKey } from './daily.js';

export const STUCK_MISS = 3;   // 한 실습에서 이만큼 틀리고 아직 못 풀었으면 「막힘」
export const REST_DAYS = 5;    // 이만큼 안 들어왔으면 「쉬는 중」

export function ago(t, now = Date.now()) {
  if (!t) return '아직 없음';
  const s = Math.max(0, Math.round((now - new Date(t).getTime()) / 1000));
  if (s < 60) return '방금'; if (s < 3600) return `${Math.round(s / 60)}분 전`; if (s < 86400) return `${Math.round(s / 3600)}시간 전`;
  const d = Math.round(s / 86400); return d === 1 ? '어제' : `${d}일 전`;
}

/** 학생 한 명 요약. course = 기본 과정(units·lessons) */
export function studentSummary(st, course, now = Date.now()) {
  const ids = course.lessons.map(l => l.id), done = st.done || {}, miss = st.miss || {};
  const doneN = ids.filter(id => done[id]).length;
  const next = course.lessons.find(l => !done[l.id]);
  const unit = next ? next.unit : course.units.at(-1)?.id;
  const stars = ids.reduce((a, id) => a + (Number(st.stars?.[id]) || 0), 0);
  const qz = Object.values(st.quiz || {}); const qr = qz.reduce((a, q) => a + (q.r || 0), 0), qn = qz.reduce((a, q) => a + (q.n || 0), 0);
  const stuck = course.lessons.filter(l => !done[l.id] && (miss[l.id] || 0) >= STUCK_MISS).map(l => ({ id: l.id, title: l.title, unit: l.unit, miss: miss[l.id] }));
  const hard = course.lessons.filter(l => done[l.id] && (miss[l.id] || 0) >= STUCK_MISS).map(l => ({ id: l.id, title: l.title, unit: l.unit, miss: miss[l.id] }));
  const seen = st.seen ? new Date(st.seen).getTime() : 0;
  const state = stuck.length ? 'stuck' : (!seen || now - seen > REST_DAYS * 86400000) ? 'rest' : 'ok';
  const perUnit = course.units.map(u => { const ls = course.lessons.filter(l => l.unit === u.id); return { id: u.id, title: u.title, done: ls.filter(l => done[l.id]).length, total: ls.length }; });
  return { name: st.name, doneN, total: ids.length, unit, stars, quiz: qn ? { r: qr, n: qn } : null, streak: streak(st.daily || [], now), seen, today: Boolean(seen) && dayKey(seen) === dayKey(now), stuck, hard, state, perUnit, last: st.last || null };
}

/** 반 전체 요약: 학생들 + 위쪽 숫자 + 막힌 곳 지도(단원 × 실습) */
export function classSummary(data, course, now = Date.now()) {
  const students = (data.students || []).map(s => studentSummary(s, course, now));
  const n = students.length;
  const cards = { n, today: students.filter(s => s.today).length, avg: n ? Math.round(students.reduce((a, s) => a + s.doneN, 0) / n) : 0, stuck: students.filter(s => s.state === 'stuck').length };
  const raw = data.students || [];
  const heat = course.units.map(u => ({ id: u.id, title: u.title, cells: course.lessons.filter(l => l.unit === u.id).map((l, i) => {
    const solved = raw.filter(s => s.done?.[l.id]).map(s => s.name), missed = raw.filter(s => (s.miss?.[l.id] || 0) >= STUCK_MISS).map(s => s.name);
    const tries = raw.map(s => s.miss?.[l.id] || 0).filter(Boolean);
    return { id: l.id, no: i + 1, title: l.title, pct: n ? Math.round(solved.length / n * 100) : 0, solved, missed, open: raw.filter(s => !s.done?.[l.id]).map(s => s.name), avgMiss: tries.length ? tries.reduce((a, b) => a + b, 0) / tries.length : 0 };
  }) }));
  // 많이 틀리는 실습: 3번 이상 틀린 학생이 2명 이상이면서 반의 20% 이상
  const all = heat.flatMap(u => u.cells.map(c => ({ ...c, unit: u.id, unitTitle: u.title })));
  const hot = all.filter(c => c.missed.length >= Math.max(2, Math.ceil(n * 0.2))).sort((a, b) => b.missed.length - a.missed.length || a.pct - b.pct);
  return { students, cards, heat, hot };
}

export const heatColor = pct => pct > 85 ? 'h4' : pct > 60 ? 'h3' : pct > 35 ? 'h2' : pct > 0 ? 'h1' : 'h0';

/** 학생 표 줄 세우기 */
export function sortStudents(list, key, dir = 1) {
  const v = s => key === 'name' ? s.name : key === 'done' ? s.doneN : key === 'unit' ? s.unit : key === 'stars' ? s.stars : key === 'quiz' ? (s.quiz ? s.quiz.r / s.quiz.n : -1) : key === 'streak' ? s.streak : key === 'seen' ? s.seen : key === 'state' ? ['stuck', 'ok', 'rest'].indexOf(s.state) : 0;
  return [...list].sort((a, b) => { const x = v(a), y = v(b); return (typeof x === 'string' ? x.localeCompare(y, 'ko', { numeric: true }) : x - y) * dir; });
}

// ---------------- 화면 ----------------
function el(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) { if (k === 'cls') e.className = v; else if (k in e) e[k] = v; else e.setAttribute(k, v); }
  for (const k of kids) if (k != null) e.append(k);
  return e;
}
const STATE = { ok: ['잘 가는 중', 'ok'], stuck: ['막힘', 'st'], rest: ['쉬는 중', 'zz'] };

/** 선생님 반 화면을 연다. load() → 서버 요약, course = 그 반 언어의 기본 과정 */
export function openTeacherView({ dlg, body, cls, course, load, langName, onCode, onLesson, assign = null, now = () => Date.now() }) {
  const aState = { list: null, form: null, msg: '', sure: null, open: null };
  let data = null, sum = null, tab = 'students', sortKey = 'name', sortDir = 1, detail = null, cell = null, timer = 0, busy = false;
  const status = el('span', { id: 'tvStatus', cls: 'tv-status', role: 'status' });
  async function fetchNow() {
    if (busy) return; busy = true; status.textContent = '받는 중…';
    try {
      const r = await load();
      if (r?.ok) { data = r; sum = classSummary(r, course, now()); status.textContent = `${new Date(now()).toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })} 기준 · 30초마다 새로`; if (!(tab === 'assign' && aState.form && body.querySelector('#taForm'))) paint(); }
      else status.textContent = '이 반을 볼 수 없어요.';
    } catch { status.textContent = '서버에 닿지 않았어요. 잠시 뒤 다시 받아요.'; }
    busy = false;
  }
  const tabBtn = (id, key, text) => el('button', { type: 'button', id, cls: 'tv-tab' + (tab === key && !detail ? ' on' : ''), textContent: text, onclick: () => { tab = key; detail = null; cell = null; paint(); } });
  function head() {
    return el('div', { cls: 'tv-head' },
      el('div', { cls: 'tv-title' }, el('h2', { id: 'teachTitle' }, `🧑‍🏫 ${cls.name}`), el('small', {}, `${langName} · 반 코드 `, el('b', {}, cls.code))),
      el('div', { cls: 'tv-tabs' }, tabBtn('tvStudents', 'students', '학생'), tabBtn('tvHeat', 'heat', '막힌 곳'), assign ? tabBtn('tvAssign', 'assign', '📌 과제') : null,
        el('button', { type: 'button', id: 'tvCode', cls: 'tv-tab', textContent: '반 코드·QR', onclick: () => { stop(); dlg.close(); onCode(); } }),
        el('button', { type: 'button', id: 'tvRefresh', cls: 'tv-tab', textContent: '↻', title: '지금 새로 받기', 'aria-label': '지금 새로 받기', onclick: fetchNow }),
        el('button', { type: 'button', id: 'tvClose', cls: 'tv-tab', textContent: '닫기', onclick: () => dlg.close() })));
  }
  function cards() {
    const c = sum.cards, one = (b, s) => el('div', {}, el('b', {}, b), el('span', {}, s));
    return el('div', { id: 'tvCards', cls: 'tv-cards' }, one(`${c.n}명`, '반 학생'), one(`${c.today}명`, '오늘 공부함'), one(`${c.avg}개`, `평균 진도 / ${course.lessons.length}`), one(`${c.stuck}명`, '막혀 있는 학생'));
  }
  function studentsTab() {
    if (!sum.students.length) return el('div', { cls: 'tv-panel tv-empty' }, '아직 들어온 학생이 없어요. 「반 코드·QR」로 반 코드를 알려 주세요.');
    const cols = [['name', '학생'], ['done', '기본 과정'], ['unit', '지금'], ['stars', '별'], ['quiz', '퀴즈'], ['streak', '연속'], ['seen', '마지막 활동'], ['state', '상태']];
    const th = cols.map(([k, t]) => el('th', { scope: 'col' }, el('button', { type: 'button', cls: 'tv-sort', 'data-k': k, textContent: t + (sortKey === k ? (sortDir > 0 ? ' ▲' : ' ▼') : ''), onclick: () => { sortDir = sortKey === k ? -sortDir : 1; sortKey = k; paint(); } })));
    const unitName = id => { const i = course.units.findIndex(u => u.id === id); return i < 0 ? '-' : `${i + 1}단원`; };
    const rows = sortStudents(sum.students, sortKey, sortDir).map(s => el('tr', {},
      el('td', {}, el('button', { type: 'button', cls: 'tv-name', textContent: s.name, onclick: () => { detail = s.name; paint(); } })),
      el('td', {}, `${s.doneN}/${s.total}`, el('div', { cls: 'tv-bar' }, el('i', { style: `width:${Math.round(s.doneN / s.total * 100)}%` }))),
      el('td', {}, unitName(s.unit)), el('td', {}, `★${s.stars}`), el('td', {}, s.quiz ? `${s.quiz.r}/${s.quiz.n}` : '-'),
      el('td', {}, s.streak ? `🔥${s.streak}일` : '-'), el('td', {}, ago(s.seen, now())),
      el('td', {}, el('span', { cls: 'tv-tag ' + STATE[s.state][1] }, STATE[s.state][0] + (s.state === 'stuck' ? ` ${s.stuck.length}` : '')))));
    return el('div', { cls: 'tv-panel' }, el('div', { cls: 'tv-scroll' }, el('table', { id: 'tvTable', cls: 'tv-table' }, el('thead', {}, el('tr', {}, ...th)), el('tbody', {}, ...rows))),
      el('p', { cls: 'tv-hint' }, '제목을 누르면 줄 세우기 · 학생 이름을 누르면 자세히 · 「막힘」 = 한 실습에서 3번 이상 틀리고 아직 못 푼 것'));
  }
  function heatTab() {
    const max = Math.max(...sum.heat.map(u => u.cells.length));
    const grid = el('div', { id: 'tvGrid', cls: 'tv-grid', style: `grid-template-columns:80px repeat(${max},minmax(34px,1fr))` });
    grid.append(el('div', { cls: 'tv-lab' }), ...Array.from({ length: max }, (_, i) => el('div', { cls: 'tv-lab c' }, String(i + 1))));
    const hotIds = new Set(sum.hot.map(h => h.id));
    sum.heat.forEach((u, ui) => {
      grid.append(el('div', { cls: 'tv-lab', title: u.title }, `${ui + 1}단원`));
      for (let i = 0; i < max; i++) {
        const c = u.cells[i];
        grid.append(c ? el('button', { type: 'button', cls: `tv-cell ${heatColor(c.pct)}${hotIds.has(c.id) ? ' hot' : ''}${cell === c.id ? ' sel' : ''}`, 'data-id': c.id, title: `${c.title} · ${c.pct}%`, 'aria-label': `${ui + 1}단원 ${c.no}번 ${c.title}, 푼 학생 ${c.pct}%`, textContent: sum.cards.n ? c.pct + '%' : '', onclick: () => { cell = c.id; paint(); } }) : el('div'));
      }
    });
    const legend = el('div', { cls: 'tv-legend' }, ...[['h4', '거의 다 풂'], ['h3', '절반 넘게'], ['h2', '절반쯤'], ['h1', '적게'], ['h0', '아직 아무도']].map(([k, t]) => el('span', {}, el('i', { cls: k }), t)), el('span', {}, el('i', { cls: 'h2 hotk' }), '많이 틀리는 실습'));
    const parts = [el('p', { cls: 'tv-hint' }, '실습마다 푼 학생 비율이에요. 칸을 누르면 누가 풀었는지 보여요.'), grid, legend];
    const pick = cell && sum.heat.flatMap((u, ui) => u.cells.map(c => ({ ...c, u: ui + 1 }))).find(c => c.id === cell);
    if (pick) parts.push(el('div', { id: 'tvCellInfo', cls: 'tv-info' }, el('b', {}, `${pick.u}단원 ${pick.no}번 「${pick.title}」 — 푼 학생 ${pick.solved.length}명 / ${sum.cards.n}명`),
      el('div', {}, '✅ 풂: ' + (pick.solved.join(', ') || '없음')), el('div', {}, '⏳ 아직: ' + (pick.open.join(', ') || '없음')),
      pick.missed.length ? el('div', {}, '🔴 3번 이상 틀림: ' + pick.missed.join(', ')) : null,
      el('button', { type: 'button', id: 'tvOpenLesson', cls: 'tv-tab', textContent: '이 실습 열어 보기', onclick: () => { dlg.close(); onLesson(pick.id); } })));
    else if (sum.hot.length) { const h = sum.hot[0], ui = course.units.findIndex(u => u.id === h.unit) + 1;
      parts.push(el('div', { id: 'tvHot', cls: 'tv-info' }, `🔴 ${ui}단원 ${h.no}번 「${h.title}」 — 푼 학생 ${h.pct}%, 3번 이상 틀린 학생 ${h.missed.length}명`, ' ',
        el('button', { type: 'button', cls: 'tv-tab', textContent: '자세히', onclick: () => { cell = h.id; paint(); } }))); }
    return el('div', { cls: 'tv-panel' }, ...parts);
  }
  function detailView() {
    const s = sum.students.find(x => x.name === detail); if (!s) { detail = null; return studentsTab(); }
    const bars = s.perUnit.map((u, i) => el('div', { cls: 'tv-unit' }, el('span', {}, `${i + 1}단원 ${u.title}`), el('span', {}, `${u.done}/${u.total}`), el('div', { cls: 'tv-bar wide' }, el('i', { style: `width:${u.total ? Math.round(u.done / u.total * 100) : 0}%` }))));
    const item = (x, solved) => el('li', {}, el('span', { cls: 'tv-tag st' }, `${x.miss}번 틀림`), ` ${course.units.findIndex(u => u.id === x.unit) + 1}단원 「${x.title}」 — ${solved ? '결국 풂' : '아직 못 풂'}`);
    return el('div', { id: 'tvDetail', cls: 'tv-panel tv-two' },
      el('div', {}, el('button', { type: 'button', id: 'tvBack', cls: 'tv-tab', textContent: '← 반 화면', onclick: () => { detail = null; paint(); } }), el('h3', {}, s.name), el('b', {}, '단원별 진도'), ...bars),
      el('div', {}, el('b', {}, '요즘 모습'),
        el('div', { cls: 'tv-box' }, `마지막 활동: ${ago(s.seen, now())} · 오늘의 문제 ${s.streak ? '🔥' + s.streak + '일 연속' : '연속 없음'}`, el('br'), `퀴즈: ${s.quiz ? s.quiz.r + '/' + s.quiz.n : '아직 없음'} · 별 ★${s.stars} · 기본 과정 ${s.doneN}/${s.total}`),
        el('b', {}, '막힌 실습'), (s.stuck.length || s.hard.length) ? el('ul', { cls: 'tv-stuck' }, ...s.stuck.map(x => item(x, false)), ...s.hard.map(x => item(x, true))) : el('div', { cls: 'tv-box' }, '많이 틀린 실습이 없어요. 👍'),
        el('p', { cls: 'tv-hint' }, '학생이 쓴 코드는 보이지 않아요. 도움이 필요하면 학생에게 직접 물어보세요.')));
  }
  function paint() {
    if (!dlg.open) return;
    const scroll = body.querySelector('.tv-scroll')?.scrollTop || 0;
    const kids = [head(), status];
    if (!sum) kids.push(el('div', { cls: 'tv-panel tv-empty' }, '반 학생들의 진도를 받는 중이에요…'));
    else kids.push(cards(), detail ? detailView() : tab === 'heat' ? heatTab() : tab === 'assign' && assign ? assign.render({ course, students: data.students, state: aState, now: now() }) : studentsTab());
    body.replaceChildren(...kids);
    const sc = body.querySelector('.tv-scroll'); if (sc) sc.scrollTop = scroll;
  }
  function stop() { clearInterval(timer); timer = 0; }
  dlg.addEventListener('close', stop, { once: true });
  if (!dlg.open) dlg.showModal();
  paint(); fetchNow();
  timer = setInterval(() => { if (!dlg.open) { stop(); return; } if (document.visibilityState === 'visible') fetchNow(); }, 30000);
  body.querySelector('#tvStudents')?.focus();
  return { refresh: fetchNow, get summary() { return sum; } };
}
