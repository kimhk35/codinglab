// 오류 콕 짚기(Q-3 ①) 사진: 언어마다 흔한 실수 코드를 실행해 결과 칸(오류 풀이)과 편집기를 찍는다.
// 사용: node tools/shot-pinpoint.mjs <폴더>
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const out = process.argv[2], PORT = 5193;
const s = await startServer(PORT), b = await chromium.launch({ channel: 'msedge' });
const ready = p => p.waitForFunction(() => (document.getElementById('runBtn')?.dataset.ready === '1' || document.body.classList.contains('mode-self')), null, { timeout: 90000 });
async function page(v) {
  const c = await b.newContext({ viewport: { width: v.w || 1366, height: v.h || 900 } });
  await c.addInitScript(o => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-3d', 'off'); localStorage.setItem('coding-lab-theme', o.theme || 'light'); localStorage.setItem('coding-lab-cards-auto', '0'); localStorage.setItem('coding-lab-night', '0'); }, v);
  const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', String(e)));
  await p.goto(`http://127.0.0.1:${PORT}/#work`); await ready(p); return p;
}
const CASES = [
  ['py', 'quote', 'name = "지민"\nprint("안녕, + name)'],
  ['py', 'colon', 'score = 90\nif score >= 60\n    print("통과")'],
  ['py', 'concat', 'age = 14\nprint("내 나이는 " + age + "살")'],
  ['py', 'input', 'age = input()\nprint(age + 1)', ['14']],
  ['r', 'else', 'x <- 3\nif (x > 5) {\n  cat("크다\\n")\n}\nelse {\n  cat("작다\\n")\n}'],
  ['r', 'comma', 'scores <- c(80 90 75)\ncat(sum(scores), "\\n")'],
  ['c', 'semi', '#include <stdio.h>\n\nint main() {\n  int apple = 500\n  printf("%d\\n", apple * 3);\n  return 0;\n}'],
  ['c', 'scanf', '#include <stdio.h>\n\nint main() {\n  int x;\n  scanf("%d", x);\n  printf("%d\\n", x * 2);\n  return 0;\n}', ['7']],
];
async function shot(p, [lg, name, code, stdin], tag = '') {
  if ((await p.inputValue('#langSel')) !== lg) { await p.selectOption('#langSel', lg); await ready(p); }
  await p.evaluate(({ code, stdin }) => { const e = document.getElementById('editor'); e.value = code; e.dispatchEvent(new Event('input')); const i = document.getElementById('stdin'); if (i) { i.value = (stdin || []).join('\n'); i.dispatchEvent(new Event('input')); } }, { code, stdin });
  await p.click('#runBtn'); await p.waitForFunction(() => /오류|완료/.test(document.getElementById('runState').textContent), null, { timeout: 60000 }); await p.waitForTimeout(400);
  await (await p.$('.ide')).screenshot({ path: `${out}/${lg}-${name}${tag}.png` });
}
let p = await page({});
for (const c of CASES) await shot(p, c);
await p.context().close();
p = await page({ theme: 'dark' }); await shot(p, CASES[0], '-dark'); await p.context().close();
p = await page({ w: 390, h: 844 }); await shot(p, CASES[1], '-phone'); await p.screenshot({ path: `${out}/phone-whole.png`, fullPage: true }); await p.context().close();
console.log('ok'); await b.close(); s.close();
