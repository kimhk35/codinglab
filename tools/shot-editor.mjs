// 편집기 도움(F-1) 사진: 네 언어 색칠(평면·어두운 화면), 괄호 짝, 설정 창, 한 줄씩 보기, 3D 편집기, 휴대폰.
// 사용: node tools/shot-editor.mjs <폴더>
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const out = process.argv[2], PORT = 5194;
const s = await startServer(PORT), b = await chromium.launch({ channel: 'msedge' });
const ready = p => p.waitForFunction(() => (document.getElementById('runBtn')?.dataset.ready === '1' || document.body.classList.contains('mode-self')), null, { timeout: 90000 });
async function page(v) {
  const c = await b.newContext({ viewport: { width: v.w || 1366, height: v.h || 768 } });
  await c.addInitScript(o => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-3d', o.d3 || 'off'); localStorage.setItem('coding-lab-theme', o.theme || 'light'); localStorage.setItem('coding-lab-cards-auto', '0'); localStorage.setItem('coding-lab-night', '0'); }, v);
  const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', String(e)));
  await p.goto(`http://127.0.0.1:${PORT}/#work`); await ready(p); return p;
}
// 각 언어: 도전 실습 c4-09 모범 답안(조건·반복·문자열이 고루 있음)을 편집기에 넣고 편집기 부분만 찍는다
async function lang(p, lg) {
  await p.selectOption('#langSel', lg); await ready(p);
  const code = await p.evaluate(async lg => (await import('./js/courses/' + lg + '-plus.js')).default.lessons.find(x => x.id.endsWith('c3-05')).solution, lg);
  await p.evaluate(c => { const e = document.getElementById('editor'); e.value = c; e.dispatchEvent(new Event('input')); e.focus(); e.setSelectionRange(c.indexOf('(') + 1, c.indexOf('(') + 1); }, code);
  await p.waitForTimeout(400);
}
const ide = p => p.$('.ide');
let p = await page({});
for (const lg of ['py', 'r', 'c', 'm']) { await lang(p, lg); await (await ide(p)).screenshot({ path: `${out}/${lg}-flat.png` }); }
await lang(p, 'py');
await p.click('#edSetBtn'); await p.waitForTimeout(300); await (await ide(p)).screenshot({ path: `${out}/settings.png` }); await p.keyboard.press('Escape');
await p.screenshot({ path: `${out}/whole.png` });
await p.click('#stepBtn'); await p.waitForSelector('#stepPanel:not([hidden])', { timeout: 60000 }); await p.click('#stepNext').catch(() => {}); await p.click('#stepNext').catch(() => {}); await p.waitForTimeout(500);
await (await ide(p)).screenshot({ path: `${out}/step.png` });
await p.context().close();
p = await page({ theme: 'dark' });
for (const lg of ['py', 'c']) { await lang(p, lg); await (await ide(p)).screenshot({ path: `${out}/${lg}-dark.png` }); }
await p.context().close();
p = await page({ d3: 'full' }); await lang(p, 'py'); await p.waitForTimeout(1500); await p.screenshot({ path: `${out}/3d.png` }); await p.context().close();
p = await page({ w: 390, h: 844 }); await lang(p, 'py'); await p.screenshot({ path: `${out}/phone.png`, fullPage: false }); await p.context().close();
console.log('ok');
await b.close(); s.close();
