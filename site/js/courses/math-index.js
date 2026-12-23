// 수학과 함께 코딩(C-3) 과정 불러오기: 언어마다 파일 하나(js/courses/<언어>-math.js). 아직 없는 언어는 null.
export const MATH_LANGS = ['py', 'r', 'c', 'm'];
const cache = new Map();
export function loadMath(lang) {
  if (!MATH_LANGS.includes(lang)) return Promise.resolve(null);
  if (!cache.has(lang)) cache.set(lang, import(`./${lang}-math.js`).then(m => m.default, () => { cache.delete(lang); return null; }));
  return cache.get(lang);
}
