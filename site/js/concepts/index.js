// 개념 카드(C-1) 불러오기: 언어마다 파일 하나(js/concepts/<언어>.js). 아직 없는 언어는 null.
export const CONCEPT_LANGS = ['py', 'r', 'c', 'm'];
const cache = new Map();
export function loadConcepts(lang) {
  if (!CONCEPT_LANGS.includes(lang)) return Promise.resolve(null);
  if (!cache.has(lang)) cache.set(lang, import(`./${lang}.js`).then(m => m.default, () => { cache.delete(lang); return null; }));
  return cache.get(lang);
}
