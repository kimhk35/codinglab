// 코드 조각 맞추기(R-1) 불러오기: 언어마다 파일 하나(js/puzzles/<언어>.js). 아직 없는 언어는 null.
// 파일 모양 — export default { u1: [퍼즐 4개], u2: [...], ..., u11: [...], p: [...] }  (기본 과정 단원 id 와 같게)
// 퍼즐 모양 — { t: 제목, q: 무엇을 하는 코드인지(학생에게 보이는 문제), lines: [바른 순서의 코드 줄(들여쓰기 포함)],
//              out: 실행 결과(정답 코드를 돌린 출력), stdin?: [입력 줄], extra?: [헷갈리게 하는 가짜 줄 0~1개],
//              tab?: true(Python 만: 조각을 들여쓰기 없이 주고 학생이 ◀ ▶ 로 들여쓰기도 맞춤), why: 다 맞히면 보여 줄 한두 문장 풀이 }
//   lines 는 3~10줄, 빈 줄 없음, 같은 줄이 두 번 나오지 않음(순서를 정할 수 없어서). extra 는 lines 에 없는 줄.
//   C 는 main 안의 줄만 써도 된다(겉봉투 #include·main 을 시험·실행 때 씌움 — 개념 카드·퀴즈와 같은 규칙).
export const PUZZLE_LANGS = ['py', 'r', 'c', 'm'];
const cache = new Map();
export function loadPuzzles(lang) {
  if (!PUZZLE_LANGS.includes(lang)) return Promise.resolve(null);
  if (!cache.has(lang)) cache.set(lang, import(`./${lang}.js`).then(m => m.default, () => { cache.delete(lang); return null; }));
  return cache.get(lang);
}
