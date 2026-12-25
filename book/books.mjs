// 「코딩랩 교과서」 네 권의 설정. 원고는 book/src/<lang>/*.md, 삽화는 book/art/<lang>-chNN.png·<lang>-cover.png
export const BOOKS = {
  py: { lang: 'py', no: 1, title: '처음 만나는 파이썬', sub: '출력부터 사전까지, 손으로 익히는 첫 프로그래밍', file: 'first-python', name: '처음 만나는 파이썬',
    langName: 'Python', color: { main: '#1e4a86', dark: '#14305a', soft: '#eaf1fb', accent: '#e8862e' }, base: 0 },
  r: { lang: 'r', no: 2, title: '처음 만나는 R', sub: '벡터로 생각하고 표로 정리하는 데이터의 말', file: 'first-r', name: '처음 만나는 R',
    langName: 'R', color: { main: '#22705e', dark: '#174a40', soft: '#e8f5ef', accent: '#e8862e' }, base: 1 },
  c: { lang: 'c', no: 3, title: '처음 만나는 C', sub: '메모리 칸까지 들여다보는 단단한 기초', file: 'first-c', name: '처음 만나는 C',
    langName: 'C', color: { main: '#5b3f8c', dark: '#33244f', soft: '#f3eefb', accent: '#e8862e' }, base: 0 },
  m: { lang: 'm', no: 4, title: '처음 만나는 MATLAB', sub: '행렬 하나로 계산하는 수학 실험실', file: 'first-matlab', name: '처음 만나는 MATLAB',
    langName: 'MATLAB', color: { main: '#b0581a', dark: '#7a3c10', soft: '#fdf0e3', accent: '#14305a' }, base: 1 }
};
export const SERIES = '코딩랩 교과서';
export const SITE = 'https://codinglab.mathmckay.kr';
// 장 끝 「코딩랩에서 이어 하기」 주소: 그 언어·단원의 첫 실습이 열린다(app.js #go=)
export const labLink = (lang, unit) => `${SITE}/#go=${lang}-${unit}`;
