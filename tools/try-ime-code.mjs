// 반 코드 칸에 한글 자판 상태로 치는 것을 흉내 내 본다(CDP 조합 입력). 사용: node tools/try-ime-code.mjs
import { chromium } from 'playwright-core';
const b = await chromium.launch({ channel: 'msedge' });
const p = await b.newPage();
await p.goto('http://127.0.0.1:5173/');
await p.evaluate(async () => {
  const m = await import('/js/classes.js');
  const i = document.createElement('input'); i.id = 'tc'; document.body.prepend(i);
  const fix = () => { const c = m.cleanCode(i.value); if (i.value !== c) i.value = c; };
  i.addEventListener('input', e => { if (!e.isComposing) fix(); });
  i.addEventListener('compositionend', () => setTimeout(fix, 0));
});
await p.focus('#tc');
const cdp = await p.context().newCDPSession(p);
const comp = async (steps, commit) => {
  for (const s of steps) await cdp.send('Input.imeSetComposition', { text: s, selectionStart: s.length, selectionEnd: s.length });
  await cdp.send('Input.insertText', { text: commit });
};
// K7QX2M 을 한글 상태로: ㅏ 7 ㅂ ㅌ 2 ㅡ
await comp(['ㅏ'], 'ㅏ'); await p.keyboard.type('7');
await comp(['ㅂ'], 'ㅂ'); await comp(['ㅌ'], 'ㅌ'); await p.keyboard.type('2'); await comp(['ㅡ'], 'ㅡ');
await p.waitForTimeout(100);
console.log('결과1:', await p.inputValue('#tc'));
await p.fill('#tc', '');
// GK 가 「하」로 합쳐지는 경우
await comp(['ㅎ', '하'], '하'); await p.keyboard.type('3');
await p.waitForTimeout(100);
console.log('결과2:', await p.inputValue('#tc'));
await b.close();
