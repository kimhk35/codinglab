// 오류·용어 사전(C-5) 자료 목록. 언어마다 두 파일:
//   <언어>-err.js   → export const errors = [...] (오류 40), export const odd = [...] (결과가 이상해요 20)
//   <언어>-terms.js → export const terms = [...] (용어 140)
// 한 칸의 모양
//   오류  { id:'e-…', cat, k:제목, s:한 줄 요약(오류 원문 핵심), match:오류 원문을 알아볼 정규식 글(없으면 연결 안 함),
//          easy:쉬운 뜻, why:왜 생기나, bad:틀린 코드, err:실행하면 오류 원문에 꼭 들어 있는 글, good:고친 코드, out:고친 코드의 출력,
//          stdin?:[입력 줄], norun?:'진짜로 돌려 볼 수 없는 까닭'(끝없는 반복 같은 것만), see:[다른 칸 id], unit?:'u4'(관련 단원) }
//   이상  { id:'o-…', cat, k, s, easy, why:어떻게 고치나, bad, badOut:틀린 코드의 (이상한) 출력, good, out, stdin?, see, unit? }
//   용어  { id:'t-…', cat, k:용어, s, alias:[안내 글에서 밑줄 그을 낱말], easy, like:비유, ex:예시 코드, out:예시 출력, stdin?,
//          langs:[Python, R, C, MATLAB 에서 부르는 법], see, unit? }
export const DICT_LANGS = ['py', 'r', 'c', 'm'];
export const DICT_SIZE = { errors: 40, odd: 20, terms: 140 };

export async function loadDict(lang) {
  if (!DICT_LANGS.includes(lang)) return null;
  const [e, t] = await Promise.all([import(`./${lang}-err.js`), import(`./${lang}-terms.js`)]);
  return { errors: e.errors, odd: e.odd, terms: t.terms };
}
