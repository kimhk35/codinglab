// 개념 퀴즈(C-2) 불러오기: 언어마다 파일 하나(js/quizzes/<언어>.js). 아직 없는 언어는 null.
// 문제 모양 — k: 'out'(결과 맞히기) · 'blank'(빈칸 고르기) · 'line'(오류 나는 줄 찾기)
//   out:   { k, code, stdin?, ch: [보기 4개], ok: 정답 번호, why, q? }  · 보기 '오류가 나요' 가 정답이면 실행이 오류여야 한다
//   blank: { k, q, code(▢ 한 개), want: 바라는 출력, stdin?, ch, ok, why }
//   line:  { k, code, bad: 오류 줄(1부터), fix: 고친 그 줄, stdin?, why, q? }  · 보기는 코드의 줄들
export const QUIZ_LANGS = ['py', 'r', 'c', 'm'];
const cache = new Map();
export function loadQuizzes(lang) {
  if (!QUIZ_LANGS.includes(lang)) return Promise.resolve(null);
  if (!cache.has(lang)) cache.set(lang, import(`./${lang}.js`).then(m => m.default, () => { cache.delete(lang); return null; }));
  return cache.get(lang);
}
