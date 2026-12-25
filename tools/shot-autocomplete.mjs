// 자동 완성(Q-3 ②) 사진: 네 언어에서 낱말 앞부분을 쳐서 목록을 띄우고 편집기를 찍는다(밝은·어두운·휴대폰).
// 사용: node tools/shot-autocomplete.mjs <폴더>
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const out = process.argv[2], PORT = 5192;
const s = await startServer(PORT), b = await chromium.launch({ channel: 'msedge' });
const ready = p => p.waitForFunction(() => (document.getElementById('runBtn')?.dataset.ready === '1' || document.body.classList.contains('mode-self')), null, { timeout: 90000 });
async function page(v) {
  const c = await b.newContext({ viewport: { width: v.w || 1366, height: v.h || 800 } });
  await c.addInitScript(o => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-3d', 'off'); localStorage.setItem('coding-lab-theme', o.theme || 'light'); localStorage.setItem('coding-lab-cards-auto', '0'); localStorage.setItem('coding-lab-night', '0'); }, v);
  const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', String(e)));
  await p.goto(`http://127.0.0.1:${PORT}/#work`); await ready(p); return p;
}
const CASES = { py: ['py-u4-01', 'total = 0\nfor i in ra'], r: ['r-u5-01', 'scores <- c(80, 90)\nca'], c: ['c-u3-01', '#include <stdio.h>\n\nint main() {\n  int score = 90;\n  pr'], m: ['m-u3-01', 'score = 90;\nfp'] };
async function shot(p, lg, tag = '') {
  if ((await p.inputValue('#langSel')) !== lg) { await p.selectOption('#langSel', lg); await ready(p); }
  await p.click('#mapBtn'); await p.click(`#unitMap [data-lesson="${CASES[lg][0]}"]`); await p.waitForTimeout(300);
  await p.fill('#editor', ''); await p.click('#editor'); await p.keyboard.type(CASES[lg][1]);
  await p.waitForSelector('#acBox:not([hidden])', { timeout: 5000 }).catch(() => console.log('목록 안 뜸', lg));
  await (await p.$('.ide')).screenshot({ path: `${out}/${lg}${tag}.png`, clip: undefined });
}
let p = await page({});
for (const lg of ['py', 'r', 'c', 'm']) await shot(p, lg);
await p.context().close();
p = await page({ theme: 'dark' }); await shot(p, 'py', '-dark'); await p.context().close();
p = await page({ w: 390, h: 844 }); await shot(p, 'py', '-phone'); await p.context().close();
console.log('ok'); await b.close(); s.close();
