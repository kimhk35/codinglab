// 버그 잡기(R-2) 불러오기: 언어마다 파일 하나(js/bugs/<언어>.js). 아직 없는 언어는 null.
// 파일 모양 — export default { u1: [버그 3개], ..., u11: [...], p: [...] }  (기본 과정 단원 id 와 같게)
// 버그 모양 — { t: 제목, q: 이 코드가 하려던 일(학생에게 보임), kind: 'error'(실행하면 오류) | 'logic'(오류는 없는데 결과가 틀림),
//              code: 버그가 든 코드, fix: 고친 코드(code 와 bad 줄만 다름), bad: [고쳐야 할 줄 번호(1부터), 보통 1개],
//              out: 고친 코드의 실행 결과, stdin?: [입력 줄], hint: 막혔을 때 한 문장, why: 고친 뒤 보여 줄 풀이 }
//   C 는 main 안의 줄만 써도 된다(겉봉투를 씌워 실행 — 퀴즈와 같은 규칙). 줄 번호는 학생에게 보이는 코드 기준.
export const BUG_LANGS = ['py', 'r', 'c', 'm'];
const cache = new Map();
export function loadBugs(lang) {
  if (!BUG_LANGS.includes(lang)) return Promise.resolve(null);
  if (!cache.has(lang)) cache.set(lang, import(`./${lang}.js`).then(m => m.default, () => { cache.delete(lang); return null; }));
  return cache.get(lang);
}
