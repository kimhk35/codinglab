// 도전 실습(C-4) 과정 불러오기: 언어마다 파일 하나(js/courses/<언어>-plus.js). 아직 없는 언어는 null.
// 5단원(c1~c5) × 10개, 단원마다 마지막 2개는 🔥 도전 문제(challenge:true — 힌트는 두 번 해 본 뒤, 정답 보기는 세 번 해 본 뒤 열림).
export const PLUS_LANGS = ['py', 'r', 'c', 'm'];
const cache = new Map();
export function loadPlus(lang) {
  if (!PLUS_LANGS.includes(lang)) return Promise.resolve(null);
  if (!cache.has(lang)) cache.set(lang, import(`./${lang}-plus.js`).then(m => m.default, () => { cache.delete(lang); return null; }));
  return cache.get(lang);
}
