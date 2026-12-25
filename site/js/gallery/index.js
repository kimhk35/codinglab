// 예제 갤러리(C-6) 자료 목록. 언어마다 한 파일 <언어>.js → export const works = [...] (분야 4개 × 10 = 40)
// 한 작품의 모양
//   { id:'g-…', cat:'art'|'life'|'game'|'sci', t:제목, lv:1~3(난이도), d:한두 줄 설명, code:완성 코드, stdin?:[입력 줄],
//     out:실행 결과(그대로), tr:[「여기를 고쳐 봐요」 도전 3개], unit:'u4'(관련 단원) }
export const GALLERY_LANGS = ['py', 'r', 'c', 'm'];
export const GALLERY_CATS = [
  { id: 'art', icon: '🎨', name: '글자 그림' },
  { id: 'life', icon: '🧰', name: '생활 도구' },
  { id: 'game', icon: '🎲', name: '놀이·암호' },
  { id: 'sci', icon: '🔭', name: '수학·과학' }
];
export const GALLERY_SIZE = 10; // 분야마다

export async function loadGallery(lang) {
  if (!GALLERY_LANGS.includes(lang)) return null;
  return (await import(`./${lang}.js`)).works;
}
