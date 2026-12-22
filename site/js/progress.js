// 진도·작성 코드 저장. 저장소가 없거나 막혀도 메모리로 동작한다.
// 오늘의 복습(조각 6): review[언어][실습] = { miss, saw, stage, due, why } · rdrafts = 복습 때 쓴 코드(맞힌 코드와 따로) · rday = 오늘 끝낸 복습 수
const KEY = 'coding-lab-v2';
const empty = () => ({ app: 'coding-lab', v: 2, name: '', done: {}, drafts: {}, last: {}, review: {}, rdrafts: {}, rday: { day: '', n: 0 } });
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
  const save = () => { try { storage?.setItem(KEY, JSON.stringify(state)); } catch { /* 무시 */ } };
  const bucket = (k, lang) => ((state[k] ??= {})[lang] ??= {});
  // 날짜가 된 복습 전부(언어 상관없이), 오래 기다린 것부터
  const waiting = until => Object.entries(state.review || {}).flatMap(([lang, b]) => Object.entries(b || {})
    .filter(([, r]) => r?.stage && r.due <= until).map(([id, r]) => ({ lang, id, stage: r.stage, due: r.due, why: r.why || 'miss' })))
    .sort((a, b) => a.due - b.due || a.lang.localeCompare(b.lang) || a.id.localeCompare(b.id));
  return {
    load: () => state,
    markDone(lang, id) { bucket('done', lang)[id] = Date.now(); save(); },
    isDone: (lang, id) => Boolean(state.done[lang]?.[id]),
    setDraft(lang, id, code) { bucket('drafts', lang)[id] = code; save(); },
    getDraft: (lang, id) => state.drafts[lang]?.[id],
    clearDraft(lang, id) { delete bucket('drafts', lang)[id]; save(); },
    setLast(lang, id) { state.last[lang] = id; save(); },
    getLast: lang => state.last[lang],
    setLang(lang) { state.lang = lang; save(); },
    getLang: () => state.lang || 'py',
    setName(name) { state.name = String(name); save(); },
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
    getRDraft: (lang, id) => state.rdrafts[lang]?.[id],
    setRDraft(lang, id, code) { bucket('rdrafts', lang)[id] = code; save(); },
    clearRDraft(lang, id) { delete bucket('rdrafts', lang)[id]; save(); },
    exportJSON: () => JSON.stringify(state, null, 1),
    importJSON(text) {
      let s;
      try { s = JSON.parse(text); } catch { return { ok: false, message: '진도 파일을 읽을 수 없어요. 코딩랩에서 내보낸 파일인지 확인하세요.' }; }
      if (s?.app !== 'coding-lab') return { ok: false, message: '코딩랩 진도 파일이 아니에요.' };
      const isObj = v => v === undefined || (v !== null && typeof v === 'object' && !Array.isArray(v));
      if (!isObj(s.done) || !isObj(s.drafts) || !isObj(s.last) || !isObj(s.review) || !isObj(s.rdrafts)) return { ok: false, message: '진도 파일 내용이 손상됐어요. 다시 내보낸 파일로 불러오세요.' };
      state = { ...empty(), ...s }; save();
      return { ok: true, message: '진도를 불러왔어요.' };
    }
  };
}
