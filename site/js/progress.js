// 진도·작성 코드 저장. 저장소가 없거나 막혀도 메모리로 동작한다.
// 오늘의 복습(조각 6): review[언어][실습] = { miss, saw, stage, due, why } · rdrafts = 복습 때 쓴 코드(맞힌 코드와 따로) · rday = 오늘 끝낸 복습 수
const KEY = 'coding-lab-v2';
const empty = () => ({ app: 'coding-lab', v: 2, name: '', done: {}, drafts: {}, last: {}, review: {}, rdrafts: {}, rday: { day: '', n: 0 }, free: {} });
// 자유 실습장(조각 7): free[언어] = { files: { 번호: { name, code, t } }, cur, init }
export const FREE = { max: 30, chars: 50000, nameLen: 30, langs: ['py', 'r', 'c'], ext: { py: 'py', r: 'R', c: 'c' } };
export const HELLO = { py: 'print("안녕하세요!")\n', r: 'cat("안녕하세요!\\n")\n', c: '#include <stdio.h>\n\nint main() {\n  printf("안녕하세요!\\n");\n  return 0;\n}\n' };
const BAD_NAME = /[\\/:*?"<>|]/;
export const REVIEW = { first: 3, second: 7, perDay: 3, misses: 3 };
// 그 날의 0시(브라우저 시각). 날짜 계산은 여름시간이 없어도 안전하게 Date 로 한다
export const dayStart = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
const addDays = (t, n) => { const d = new Date(dayStart(t)); d.setDate(d.getDate() + n); return d.getTime(); };
const dayKey = t => { const d = new Date(t); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };

export function createProgress(storage) {
  let state = empty();
  try {
    const raw = storage?.getItem(KEY);
    if (raw) { const s = JSON.parse(raw); if (s?.app === 'coding-lab') state = { ...empty(), ...s }; }
  } catch { /* 막힌 저장소: 메모리만 씀 */ }
  // 어디서나 이어 하기(L-1): 저장할 때마다 듣는 곳(account.js)에 알린다
  const listeners = new Set();
  const save = () => { try { storage?.setItem(KEY, JSON.stringify(state)); } catch { /* 무시 */ } for (const fn of listeners) { try { fn(); } catch { /* 듣는 곳 오류는 무시 */ } } };
  const bucket = (k, lang) => ((state[k] ??= {})[lang] ??= {});
  // 날짜가 된 복습 전부(언어 상관없이), 오래 기다린 것부터
  const waiting = until => Object.entries(state.review || {}).flatMap(([lang, b]) => Object.entries(b || {})
    .filter(([, r]) => r?.stage && r.due <= until).map(([id, r]) => ({ lang, id, stage: r.stage, due: r.due, why: r.why || 'miss' })))
    .sort((a, b) => a.due - b.due || a.lang.localeCompare(b.lang) || a.id.localeCompare(b.id));
  // 언어마다 처음 열 때 인사 파일 하나를 만들어 둔다(다 지운 뒤에는 다시 만들지 않는다)
  function freeBox(lang) {
    const b = ((state.free ??= {})[lang] ??= { files: {}, cur: null, init: false });
    b.files ??= {};
    if (!b.init) { b.init = true; if (!Object.keys(b.files).length) { const id = 'f0' + lang; b.files[id] = { name: 'hello', code: HELLO[lang] || '', t: 0 }; b.cur = id; } save(); }
    return b;
  }
  const taken = (b, n) => Object.values(b.files).some(f => f.name.toLowerCase() === n.toLowerCase());
  const tooLong = `한 파일은 ${FREE.chars.toLocaleString()}자까지 저장돼요. 파일을 나눠 주세요.`;
  function cleanName(lang, raw) {
    let n = String(raw ?? '').trim().replace(/\s+/g, ' ');
    const ext = '.' + FREE.ext[lang]; if (n.toLowerCase().endsWith(ext.toLowerCase())) n = n.slice(0, -ext.length).trim();
    if (!n) return { message: '파일 이름을 써 주세요.' };
    if (BAD_NAME.test(n) || n.startsWith('.')) return { message: '이름에 \\ / : * ? " < > | 는 쓸 수 없어요.' };
    if (n.length > FREE.nameLen) return { message: `이름은 ${FREE.nameLen}자까지 쓸 수 있어요.` };
    return { name: n };
  }
  return {
    load: () => state,
    markDone(lang, id) { bucket('done', lang)[id] = Date.now(); save(); },
    isDone: (lang, id) => Boolean(state.done[lang]?.[id]),
    setDraft(lang, id, code, now = Date.now()) { bucket('drafts', lang)[id] = code; bucket('dtime', lang)[id] = now; save(); }, // dtime = 고친 시각(합치기 때 더 나중 것)
    getDraft: (lang, id) => state.drafts[lang]?.[id],
    clearDraft(lang, id) { delete bucket('drafts', lang)[id]; save(); },
    setLast(lang, id) { state.last[lang] = id; save(); },
    getLast: lang => state.last[lang],
    setLang(lang) { state.lang = lang; save(); },
    // 수학과 함께 코딩(C-3)·도전 실습(C-4): 언어마다 지금 과정('basic'·'math'·'plus')과 과정마다 마지막으로 연 실습
    getPart: lang => ['math', 'plus'].includes(state.part?.[lang]) ? state.part[lang] : 'basic',
    setPart(lang, p) { (state.part ??= {})[lang] = p; save(); },
    getMathLast: lang => state.mlast?.[lang],
    setMathLast(lang, id) { (state.mlast ??= {})[lang] = id; save(); },
    getPlusLast: lang => state.plast?.[lang],
    setPlusLast(lang, id) { (state.plast ??= {})[lang] = id; save(); },
    getLang: () => state.lang || 'py',
    setName(name) { state.name = String(name); save(); },
    // ---------- 개념 카드(C-1): 단원마다 한 번 저절로 열렸는지 ----------
    cardsSeen: (lang, unit) => Boolean(state.cards?.[lang]?.[unit]),
    setCardsSeen(lang, unit) { bucket('cards', lang)[unit] = 1; save(); },
    // ---------- 개념 퀴즈(C-2): 단원마다 가장 좋았던 점수 · 틀린 문제는 다음 날 복습 ----------
    quizOf: (lang, unit) => state.quiz?.[lang]?.[unit] || null,
    // 코드 조각 맞추기(R-1): puzzle[언어][단원] = [푼 번호]
    puzzleOf: (lang, unit) => state.puzzle?.[lang]?.[unit] || [],
    // 버그 잡기(R-2): bugs[언어][단원] = [푼 번호]
    bugOf: (lang, unit) => state.bugs?.[lang]?.[unit] || [],
    bugDone(lang, unit, id) { const b = bucket('bugs', lang), l = (b[unit] ??= []); if (!l.includes(id)) { l.push(id); save(); return true; } return false; },
    puzzleDone(lang, unit, id) { const b = bucket('puzzle', lang), l = (b[unit] ??= []); if (!l.includes(id)) { l.push(id); save(); return true; } return false; },
    setQuiz(lang, unit, right, total, stars) { const b = bucket('quiz', lang), was = b[unit]; if (!was || stars > was.s || (stars === was.s && right > was.r)) { b[unit] = { s: stars, r: right, n: total }; save(); } return { best: b[unit], before: was || null }; },
    quizWrong(lang, unit, id, now = Date.now()) { const b = bucket('qreview', lang), r = (b[unit] ??= { ids: [], due: 0 }); if (!r.ids.includes(id)) r.ids.push(id); r.due = addDays(now, 1); save(); },
    quizRight(lang, unit, id) { const b = bucket('qreview', lang), r = b[unit]; if (!r) return; r.ids = r.ids.filter(x => x !== id); if (!r.ids.length) delete b[unit]; save(); },
    quizReviewToday: (now = Date.now()) => Object.entries(state.qreview || {}).flatMap(([lang, b]) => Object.entries(b || {})
      .filter(([, r]) => r?.ids?.length && r.due <= now).map(([unit, r]) => ({ lang, unit, ids: [...r.ids], due: r.due }))).sort((a, b) => a.due - b.due),
    // ---------- 별 점수(G-3): 가장 좋았던 별만 남긴다 ----------
    starsOf: (lang, id) => state.stars?.[lang]?.[id] || 0,
    setStars(lang, id, n) { const b = bucket('stars', lang), before = b[id] || 0; if (n > before) { b[id] = n; save(); } return { stars: n, best: Math.max(n, before), before }; },
    // ---------- 오늘의 복습 ----------
    noteMiss(lang, id) { const b = bucket('review', lang); (b[id] ??= { miss: 0, saw: false, stage: 0 }).miss++; save(); },
    noteSaw(lang, id) { const b = bucket('review', lang); (b[id] ??= { miss: 0, saw: false, stage: 0 }).saw = true; save(); },
    reviewOf: (lang, id) => state.review[lang]?.[id] || null,
    // 맞혔을 때. review: 복습 목록에서 열어 푼 것 · wasDone: 맞히기 전에 이미 완료였는지
    // 돌려준 값: { kind: 'scheduled'(3일 뒤) | 'again'(다시 3일 뒤) | 'next'(7일 뒤) | 'mastered', due } 또는 null
    notePass(lang, id, { review = false, wasDone = false, now = Date.now() } = {}) {
      const b = bucket('review', lang), r = b[id], hard = Boolean(r && (r.miss >= REVIEW.misses || r.saw));
      const why = r?.saw ? 'saw' : 'miss', fresh = (days, stage, w = why) => (b[id] = { miss: 0, saw: false, stage, due: addDays(now, days), why: w });
      let res = null;
      if (review && r?.stage) {
        if (hard) res = { kind: 'again', due: fresh(REVIEW.first, 1).due };
        else if (r.stage === 1) res = { kind: 'next', due: fresh(REVIEW.second, 2, r.why).due };
        else { delete b[id]; res = { kind: 'mastered' }; }
        const k = dayKey(now); state.rday = { day: k, n: (state.rday?.day === k ? state.rday.n : 0) + 1 };
        delete state.rdrafts[lang]?.[id];
      } else if (r?.stage) { r.miss = 0; r.saw = false; } // 잡힌 복습 날짜 전에 그냥 다시 푼 것: 날짜는 그대로
      else if (!wasDone && hard) res = { kind: 'scheduled', due: fresh(REVIEW.first, 1).due };
      else delete b[id];
      save(); return res;
    },
    // 오늘 꺼낼 복습(하루 perDay 개까지, 오래 기다린 것부터)
    reviewToday(now = Date.now()) {
      const used = state.rday?.day === dayKey(now) ? state.rday.n : 0, all = waiting(now);
      return { items: all.slice(0, Math.max(0, REVIEW.perDay - used)), waiting: all.length, used };
    },
    // 앞으로 days 일 동안 날마다 꺼낼 개수(하루 한도를 넘친 것은 다음 날로 밀린다)
    reviewPlan(now = Date.now(), days = 7) {
      const queue = waiting(Infinity), used = state.rday?.day === dayKey(now) ? state.rday.n : 0, plan = [];
      for (let k = 0; k < days; k++) {
        const end = addDays(now, k + 1), cap = k === 0 ? Math.max(0, REVIEW.perDay - used) : REVIEW.perDay;
        let n = 0; while (n < cap && queue.length && queue[0].due < end) { queue.shift(); n++; }
        plan.push({ day: addDays(now, k), n });
      }
      return plan;
    },
    // ---------- 자유 실습장 ----------
    freeList(lang) { const b = freeBox(lang); return Object.entries(b.files).map(([id, f]) => ({ id, ...f })).sort((a, b) => b.t - a.t || a.name.localeCompare(b.name)); },
    freeGet: (lang, id) => { const f = freeBox(lang).files[id]; return f ? { id, ...f } : null; },
    freeCur(lang) { const b = freeBox(lang); if (!b.files[b.cur]) b.cur = this.freeList(lang)[0]?.id || null; return b.cur; },
    freeSetCur(lang, id) { const b = freeBox(lang); if (b.files[id]) { b.cur = id; save(); } },
    // auto: 같은 이름이 있으면 (2), (3)… 을 붙인다(복사·가져오기). 아니면 안내를 돌려준다
    freeNew(lang, name, code = HELLO[lang], { auto = false, now = Date.now() } = {}) {
      const b = freeBox(lang);
      if (Object.keys(b.files).length >= FREE.max) return { ok: false, message: `파일은 ${FREE.max}개까지 만들 수 있어요. 안 쓰는 파일을 지워 주세요.` };
      if (auto) name = String(name ?? '').replace(new RegExp(BAD_NAME.source, 'g'), '').replace(/^\.+/, '').trim().slice(0, FREE.nameLen) || '새 파일';
      let n = cleanName(lang, name); if (n.message) return { ok: false, message: n.message }; n = n.name;
      if (taken(b, n)) { if (!auto) return { ok: false, message: '같은 이름의 파일이 있어요. 다른 이름을 써 주세요.' }; let k = 2; const base = n.slice(0, FREE.nameLen - 4); while (taken(b, `${base} (${k})`)) k++; n = `${base} (${k})`; }
      if (String(code).length > FREE.chars) return { ok: false, message: tooLong };
      const id = 'f' + now.toString(36) + Math.random().toString(36).slice(2, 6);
      b.files[id] = { name: n, code: String(code), t: now }; b.cur = id; const st = (state.stats ??= {}); st.freeNew = (st.freeNew || 0) + 1; save(); return { ok: true, id, name: n };
    },
    freeRename(lang, id, name) {
      const b = freeBox(lang), f = b.files[id]; if (!f) return { ok: false, message: '파일을 찾을 수 없어요.' };
      const n = cleanName(lang, name); if (n.message) return { ok: false, message: n.message };
      if (n.name !== f.name && taken(b, n.name)) return { ok: false, message: '같은 이름의 파일이 있어요. 다른 이름을 써 주세요.' };
      f.name = n.name; save(); return { ok: true, name: n.name };
    },
    freeCopy(lang, id) { const f = freeBox(lang).files[id]; return f ? this.freeNew(lang, f.name + ' 복사본', f.code, { auto: true }) : { ok: false, message: '파일을 찾을 수 없어요.' }; },
    freeDelete(lang, id) { const b = freeBox(lang); delete b.files[id]; if (b.cur === id) b.cur = null; save(); },
    freeDesign: (lang, id) => freeBox(lang).files[id]?.design || null,
    freeSetDesign(lang, id, design) {
      const f = freeBox(lang).files[id]; if (!f) return { ok: false, message: '파일을 찾을 수 없어요.' };
      const s = JSON.stringify(design); if (s.length > 40000) return { ok: false, message: '설계도가 너무 커요. 상자를 줄여 주세요.' };
      f.design = JSON.parse(s); save(); return { ok: true };
    },
    freeSave(lang, id, code, now = Date.now()) {
      const f = freeBox(lang).files[id]; if (!f) return { ok: false, message: '파일을 찾을 수 없어요.' };
      if (String(code).length > FREE.chars) return { ok: false, message: tooLong };
      f.code = String(code); f.t = now; save(); return { ok: true };
    },
    // ---------- 업적·배지(F-2): 셈(stats)과 받은 배지(badges) ----------
    stats: () => ({ ...(state.stats || {}) }),
    bump(k, n = 1) { const s = (state.stats ??= {}); s[k] = (s[k] || 0) + n; save(); },
    // 공부한 날 적기. 7일 넘게 쉬었다 오면 comeback 을 센다. 오늘 끝낸 실습 수(today)와 가장 많았던 날(bestDay)도
    noteDay(now = Date.now(), passed = false) {
      const s = (state.stats ??= {}), k = dayKey(now), days = (s.days ??= []);
      if (days.at(-1) !== k) {
        const last = days.at(-1);
        if (last) { const [y, m, d] = last.split('-').map(Number); if (dayStart(now) - new Date(y, m - 1, d).getTime() > 7 * 864e5) s.comeback = (s.comeback || 0) + 1; }
        days.push(k); if (days.length > 400) days.splice(0, days.length - 400); s.todayKey = k; s.today = 0;
      }
      if (passed) { if (s.todayKey !== k) { s.todayKey = k; s.today = 0; } s.today = (s.today || 0) + 1; s.bestDay = Math.max(s.bestDay || 0, s.today); }
      save();
    },
    // 오늘의 문제(R-4): 푼 날 목록(언어 상관없이 하루 한 칸)
    dailyDays: () => [...(state.daily || [])],
    dailyDone(key) { const d = (state.daily ??= []); if (d.includes(key)) return false; d.push(key); if (d.length > 400) d.splice(0, d.length - 400); save(); return true; },
    badges: () => ({ ...(state.badges || {}) }),
    giveBadge(id, now = Date.now()) { (state.badges ??= {})[id] ??= now; save(); },
    getRDraft: (lang, id) => state.rdrafts[lang]?.[id],
    setRDraft(lang, id, code) { bucket('rdrafts', lang)[id] = code; save(); },
    clearRDraft(lang, id) { delete bucket('rdrafts', lang)[id]; save(); },
    exportJSON: () => JSON.stringify(state, null, 1),
    // 어디서나 이어 하기(L-1)
    snapshot: () => JSON.parse(JSON.stringify(state)),
    replaceAll(s) { if (s?.app !== 'coding-lab') return false; state = { ...empty(), ...JSON.parse(JSON.stringify(s)) }; save(); return true; },
    onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    importJSON(text) {
      let s;
      try { s = JSON.parse(text); } catch { return { ok: false, message: '진도 파일을 읽을 수 없어요. 코딩랩에서 내보낸 파일인지 확인하세요.' }; }
      if (s?.app !== 'coding-lab') return { ok: false, message: '코딩랩 진도 파일이 아니에요.' };
      const isObj = v => v === undefined || (v !== null && typeof v === 'object' && !Array.isArray(v));
      if (!isObj(s.done) || !isObj(s.drafts) || !isObj(s.last) || !isObj(s.review) || !isObj(s.rdrafts) || !isObj(s.free) || !isObj(s.stars) || !isObj(s.cards) || !isObj(s.quiz) || !isObj(s.qreview) || !isObj(s.part) || !isObj(s.mlast) || !isObj(s.plast) || !isObj(s.stats) || !isObj(s.badges) || !isObj(s.puzzle) || !isObj(s.bugs) || (s.daily !== undefined && !Array.isArray(s.daily))) return { ok: false, message: '진도 파일 내용이 손상됐어요. 다시 내보낸 파일로 불러오세요.' };
      state = { ...empty(), ...s }; save();
      return { ok: true, message: '진도를 불러왔어요.' };
    }
  };
}
