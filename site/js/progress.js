// 진도·작성 코드 저장. 저장소가 없거나 막혀도 메모리로 동작한다.
const KEY = 'coding-lab-v2';
const empty = () => ({ app: 'coding-lab', v: 2, name: '', done: {}, drafts: {}, last: {} });

export function createProgress(storage) {
  let state = empty();
  try {
    const raw = storage?.getItem(KEY);
    if (raw) { const s = JSON.parse(raw); if (s?.app === 'coding-lab') state = { ...empty(), ...s }; }
  } catch { /* 막힌 저장소: 메모리만 씀 */ }
  const save = () => { try { storage?.setItem(KEY, JSON.stringify(state)); } catch { /* 무시 */ } };
  const bucket = (k, lang) => (state[k][lang] ??= {});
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
    exportJSON: () => JSON.stringify(state, null, 1),
    importJSON(text) {
      let s;
      try { s = JSON.parse(text); } catch { return { ok: false, message: '진도 파일을 읽을 수 없어요. 코딩랩에서 내보낸 파일인지 확인하세요.' }; }
      if (s?.app !== 'coding-lab') return { ok: false, message: '코딩랩 진도 파일이 아니에요.' };
      const isObj = v => v === undefined || (v !== null && typeof v === 'object' && !Array.isArray(v));
      if (!isObj(s.done) || !isObj(s.drafts) || !isObj(s.last)) return { ok: false, message: '진도 파일 내용이 손상됐어요. 다시 내보낸 파일로 불러오세요.' };
      state = { ...empty(), ...s }; save();
      return { ok: true, message: '진도를 불러왔어요.' };
    }
  };
}
