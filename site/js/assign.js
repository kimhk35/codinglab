// 과제(L-3c): 선생님이 실습·조각 맞추기·버그 잡기를 골라 마감일과 함께 낸다. 학생 첫 화면에 「📌 선생님 과제」 띠.
// 과제 칸 모양 — { k: 'lesson', id } (기본 과정 실습 하나) | { k: 'puzzle', unit } | { k: 'bug', unit } (그 단원 묶음 전체)
// 누가 보고 내는지는 Supabase 규칙(codinglab_assignments RLS·codinglab_my_assignments)이 지킨다. 여기서는 계산과 화면만.

export const MAX_ITEMS = 30;
const DAY = 864e5;

function el(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) { if (k === 'cls') e.className = v; else if (k in e) e[k] = v; else e.setAttribute(k, v); }
  for (const k of kids) if (k != null) e.append(k);
  return e;
}

/** 과제 칸 → 같은지 가릴 열쇠 */
export const itemKey = it => it.k === 'lesson' ? 'l:' + it.id : `${it.k}:${it.unit}`;

function unitName(course, unitId) {
  const i = course.units.findIndex(u => u.id === unitId);
  if (i < 0) return '없는 단원';
  return unitId === 'p' ? course.units[i].title : `${i + 1}단원`;
}

/** 과제 칸 이름(사람이 읽는 글) */
export function itemLabel(it, course) {
  if (it.k === 'lesson') {
    const l = course.lessons.find(x => x.id === it.id); if (!l) return '없는 실습';
    const no = course.lessons.filter(x => x.unit === l.unit).indexOf(l) + 1;
    return `${unitName(course, l.unit)} ${no}번 「${l.title}」`;
  }
  return it.k === 'puzzle' ? `🧩 ${unitName(course, it.unit)} 조각 맞추기` : `🐞 ${unitName(course, it.unit)} 버그 잡기`;
}

/** 반 진도 json(codinglab_class_progress 의 학생 한 명) → 진도 묻는 모양 */
export const fromJson = s => ({
  isDone: id => Boolean(s?.done?.[id]),
  puzzleOf: u => (Array.isArray(s?.puzzle?.[u]) ? s.puzzle[u] : []),
  bugOf: u => (Array.isArray(s?.bugs?.[u]) ? s.bugs[u] : [])
});
/** 이 컴퓨터 진도(progress.js) → 같은 모양 */
export const fromProgress = (progress, lang) => ({
  isDone: id => progress.isDone(lang, id), puzzleOf: u => progress.puzzleOf(lang, u), bugOf: u => progress.bugOf(lang, u)
});

/** 칸 하나를 얼마나 했나: { got, need }. sizes = { puzzle: {단원: 개수}, bug: {단원: 개수} } */
export function itemState(it, st, sizes = {}) {
  if (it.k === 'lesson') return { got: st.isDone(it.id) ? 1 : 0, need: 1 };
  const solved = new Set(it.k === 'puzzle' ? st.puzzleOf(it.unit) : st.bugOf(it.unit));
  const need = sizes[it.k]?.[it.unit] || Math.max(1, solved.size);
  return { got: Math.min(solved.size, need), need };
}
export const itemFinished = (it, st, sizes) => { const s = itemState(it, st, sizes); return s.got >= s.need; };

/** 과제 하나를 학생 한 명이 얼마나: { done(끝낸 칸 수), total, all(모두 끝냄) } */
export function assignStatus(a, st, sizes) {
  const items = Array.isArray(a?.items) ? a.items : [];
  const done = items.filter(it => itemFinished(it, st, sizes)).length;
  return { done, total: items.length, all: items.length > 0 && done === items.length };
}

/** 반 전체: { finished:[이름], partial:[{name,done,total}], none:[이름] } */
export function classAssign(a, students, sizes) {
  const out = { finished: [], partial: [], none: [] };
  for (const s of students || []) {
    const r = assignStatus(a, fromJson(s), sizes);
    if (r.all) out.finished.push(s.name); else if (r.done) out.partial.push({ name: s.name, done: r.done, total: r.total }); else out.none.push(s.name);
  }
  return out;
}

/** 'YYYY-MM-DD' (그 나라 시각 기준 오늘) */
export function dayStr(t) { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }

/** 마감 → { text, cls, days } (cls: far·soon·today·late·none) */
export function dueInfo(due, now = Date.now()) {
  if (!due) return { text: '마감 없음', cls: 'none', days: null };
  const [y, m, d] = String(due).split('-').map(Number);
  const t0 = new Date(new Date(now).getFullYear(), new Date(now).getMonth(), new Date(now).getDate()).getTime();
  const days = Math.round((new Date(y, m - 1, d).getTime() - t0) / DAY);
  if (days < 0) return { text: '마감 지남', cls: 'late', days };
  if (days === 0) return { text: '오늘 마감', cls: 'today', days };
  if (days === 1) return { text: '내일 마감', cls: 'soon', days };
  return { text: `D-${days}`, cls: days <= 3 ? 'soon' : 'far', days };
}

/** 낼 수 있는 과제인지: 문제 글(없으면 null) */
export function assignProblem({ title, items, due }, now = Date.now()) {
  const t = String(title || '').trim();
  if (!t || t.length > 60) return '과제 이름을 1~60자로 적어 주세요.';
  if (!Array.isArray(items) || !items.length) return '과제로 낼 실습을 하나 이상 골라 주세요.';
  if (items.length > MAX_ITEMS) return `한 과제에는 ${MAX_ITEMS}칸까지 넣을 수 있어요.`;
  if (due && dueInfo(due, now).days < 0) return '마감일이 이미 지났어요.';
  return null;
}

/** 학생 띠에 보일 과제 고르기: 아직 다 안 한 것 중 마감이 가장 가까운 것(없으면 null) */
export function pickBand(list, stOf, sizesOf, now = Date.now()) {
  const open = (list || []).map(a => ({ a, s: assignStatus(a, stOf(a.lang), sizesOf(a.lang)), d: dueInfo(a.due, now) }))
    .filter(x => !x.s.all && !(x.d.days != null && x.d.days < -14));
  open.sort((x, y) => (x.d.days ?? 1e9) - (y.d.days ?? 1e9));
  return open[0] || null;
}

// ---------- 선생님: 반 화면의 「과제」 판 ----------
/**
 * renderAssignTab({ cls, course, students, sizes, api:{list,add,del}, now, onChange }) → 판 요소
 * api.list() → [{id,title,items,due}] · api.add({title,items,due}) → {ok}|{ok:false,msg} · api.del(id)
 */
export function renderAssignTab({ course, students, sizes, api, now = Date.now(), state }) {
  // state 는 반 화면이 들고 있는 { list, form, msg, sure, open } (다시 그려도 남게)
  const box = el('div', { id: 'taPanel', cls: 'tv-panel ta-panel' });
  const repaint = () => box.replaceWith(renderAssignTab({ course, students, sizes, api, now, state }));
  async function reload() { try { state.list = await api.list(); state.msg = ''; } catch { state.msg = '과제 목록을 받지 못했어요.'; } repaint(); }
  if (!state.list) { box.append(el('div', { cls: 'tv-empty' }, '과제를 받는 중이에요…')); reload(); return box; }

  if (state.form) box.append(formView());
  else box.append(el('div', { cls: 'ta-top' }, el('button', { type: 'button', id: 'taNew', cls: 'tv-tab on', textContent: '＋ 과제 내기', onclick: () => {
    state.form = { title: '', due: dayStr(now + 7 * DAY), unit: course.units[0]?.id, picks: [] }; state.msg = ''; repaint(); } }),
    el('span', { cls: 'tv-hint' }, '실습·조각 맞추기·버그 잡기를 골라 내면 학생 첫 화면에 「📌 선생님 과제」가 떠요.')));
  if (state.msg) box.append(el('p', { id: 'taMsg', cls: 'ta-msg', role: 'alert' }, state.msg));

  if (!state.list.length && !state.form) box.append(el('div', { cls: 'tv-empty' }, '아직 낸 과제가 없어요.'));
  for (const a of state.list) {
    const r = classAssign(a, students, sizes), n = (students || []).length, d = dueInfo(a.due, now), open = state.open === a.id;
    const pct = n ? Math.round(r.finished.length / n * 100) : 0;
    const del = el('button', { type: 'button', cls: 'tv-tab ta-del', textContent: state.sure === a.id ? '한 번 더 누르면 지워요' : '지우기', onclick: async () => {
      if (state.sure !== a.id) { state.sure = a.id; repaint(); return; }
      state.sure = null; try { await api.del(a.id); } catch { state.msg = '지우지 못했어요. 잠시 뒤 다시 해 주세요.'; } reload(); } });
    box.append(el('div', { cls: 'ta-card', 'data-id': a.id },
      el('div', { cls: 'ta-row' }, el('b', { cls: 'ta-title' }, a.title), el('span', { cls: 'ta-due ' + d.cls }, d.text + (a.due ? ` · ${a.due.slice(5).replace('-', '/')}` : '')),
        el('span', { cls: 'ta-count' }, `끝낸 학생 ${r.finished.length}/${n}명`)),
      el('div', { cls: 'tv-bar wide' }, el('i', { style: `width:${pct}%` })),
      el('div', { cls: 'ta-items' }, ...a.items.map(it => el('span', { cls: 'ta-chip' }, itemLabel(it, course)))),
      el('div', { cls: 'ta-row' }, el('button', { type: 'button', cls: 'tv-tab ta-who', textContent: open ? '학생별 접기' : '학생별 보기', onclick: () => { state.open = open ? null : a.id; repaint(); } }), del),
      open ? el('div', { cls: 'tv-info ta-detail' },
        el('div', {}, '✅ 다 함: ' + (r.finished.join(', ') || '없음')),
        el('div', {}, '⏳ 하는 중: ' + (r.partial.map(p => `${p.name}(${p.done}/${p.total})`).join(', ') || '없음')),
        el('div', {}, '⬜ 아직: ' + (r.none.join(', ') || '없음'))) : null));
  }
  return box;

  function formView() {
    const f = state.form, keys = new Set(f.picks.map(itemKey));
    const toggle = it => { const k = itemKey(it); f.picks = keys.has(k) ? f.picks.filter(x => itemKey(x) !== k) : [...f.picks, it]; repaint(); };
    const pick = (it, label) => el('label', { cls: 'ta-pick' + (keys.has(itemKey(it)) ? ' on' : '') },
      el('input', { type: 'checkbox', checked: keys.has(itemKey(it)), 'data-key': itemKey(it), onchange: () => toggle(it) }), ' ' + label);
    const unit = course.units.find(u => u.id === f.unit) || course.units[0];
    const lessons = course.lessons.filter(l => l.unit === unit.id);
    const extra = [];
    if (sizes.puzzle?.[unit.id]) extra.push(pick({ k: 'puzzle', unit: unit.id }, `🧩 조각 맞추기 ${sizes.puzzle[unit.id]}개`));
    if (sizes.bug?.[unit.id]) extra.push(pick({ k: 'bug', unit: unit.id }, `🐞 버그 잡기 ${sizes.bug[unit.id]}개`));
    const title = el('input', { id: 'taTitle', type: 'text', maxLength: 60, value: f.title, placeholder: '예) 4단원 반복 연습', oninput: e => { f.title = e.target.value; } });
    const due = el('input', { id: 'taDue', type: 'date', value: f.due || '', min: dayStr(now), oninput: e => { f.due = e.target.value; } });
    const unitSel = el('select', { id: 'taUnit', onchange: e => { f.unit = e.target.value; repaint(); } },
      ...course.units.map((u, i) => el('option', { value: u.id, selected: u.id === unit.id }, u.id === 'p' ? u.title : `${i + 1}단원 ${u.title}`)));
    const save = el('button', { type: 'button', id: 'taSave', cls: 'tv-tab on', textContent: `과제 내기 (${f.picks.length}칸)`, onclick: async () => {
      const a = { title: f.title.trim(), items: f.picks, due: f.due || null }, p = assignProblem(a, now);
      if (p) { state.msg = p; repaint(); return; }
      save.disabled = true; const r = await api.add(a).catch(() => ({ ok: false }));
      if (r?.ok) { state.form = null; state.msg = `「${a.title}」 과제를 냈어요.`; state.list = null; }
      else state.msg = r?.msg || '과제를 내지 못했어요. 잠시 뒤 다시 해 주세요.';
      repaint(); } });
    return el('div', { id: 'taForm', cls: 'ta-form' },
      el('div', { cls: 'ta-fields' }, el('label', {}, '과제 이름 ', title), el('label', {}, '마감일 ', due)),
      el('div', { cls: 'ta-fields' }, el('label', {}, '단원 ', unitSel), el('span', { cls: 'tv-hint' }, '단원을 바꿔 가며 여러 단원에서 고를 수 있어요.')),
      el('div', { cls: 'ta-picks' }, ...lessons.map(l => pick({ k: 'lesson', id: l.id }, itemLabel({ k: 'lesson', id: l.id }, course))), ...extra),
      el('div', { id: 'taChosen', cls: 'ta-items' }, f.picks.length ? null : el('span', { cls: 'tv-hint' }, '고른 칸이 여기에 모여요.'),
        ...f.picks.map(it => el('button', { type: 'button', cls: 'ta-chip x', title: '빼기', textContent: itemLabel(it, course) + ' ✕', onclick: () => toggle(it) }))),
      el('div', { cls: 'ta-row' }, save, el('button', { type: 'button', id: 'taCancel', cls: 'tv-tab', textContent: '그만두기', onclick: () => { state.form = null; state.msg = ''; repaint(); } })));
  }
}

// ---------- 학생: 과제 목록(반 창 안) ----------
export function renderMyAssignments(body, { list, courseOf, stOf, sizesOf, openItem, close, now = Date.now() }) {
  const kids = [el('h2', { id: 'classTitle' }, '📌 선생님 과제')];
  if (!list.length) kids.push(el('p', { cls: 'cl-note' }, '지금 낸 과제가 없어요.'));
  for (const a of list) {
    const c = courseOf(a.lang); if (!c) continue;
    const st = stOf(a.lang), sz = sizesOf(a.lang), s = assignStatus(a, st, sz), d = dueInfo(a.due, now);
    kids.push(el('div', { cls: 'ta-card my' + (s.all ? ' all' : '') },
      el('div', { cls: 'ta-row' }, el('b', { cls: 'ta-title' }, a.title), el('span', { cls: 'ta-due ' + d.cls }, d.text), el('span', { cls: 'ta-count' }, s.all ? '🎉 다 했어요' : `${s.done}/${s.total}`)),
      el('small', { cls: 'ta-sub' }, `${a.cls} · ${a.teacher} 선생님`),
      el('div', { cls: 'ta-items' }, ...a.items.map(it => { const x = itemState(it, st, sz), ok = x.got >= x.need;
        return el('button', { type: 'button', cls: 'ta-chip go' + (ok ? ' ok' : ''), 'data-key': itemKey(it),
          textContent: (ok ? '✅ ' : '') + itemLabel(it, c) + (it.k !== 'lesson' && !ok ? ` (${x.got}/${x.need})` : ''),
          onclick: () => { close(); openItem(a.lang, it); } }); }))));
  }
  kids.push(el('div', { cls: 'cl-row' }, el('button', { type: 'button', id: 'myAssignClose', cls: 'cl-btn pri', textContent: '닫기', onclick: close })));
  body.replaceChildren(...kids);
  body.querySelector('.ta-chip.go:not(.ok)')?.focus();
}
