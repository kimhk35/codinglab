// R-2 사진: 버그 잡기 창(줄 찾기·틀린 줄·고치기·정답), 휴대폰·어두운 화면. 사용: node tools/shot-bug.mjs <폴더> [언어]
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const [,, out, lang = 'py'] = process.argv, PORT = 5187;
const s = await startServer(PORT), b = await chromium.launch({ channel: 'msedge' });
for (const [name, vp, theme] of [['pc', { width: 1280, height: 860 }, 'light'], ['phone', { width: 390, height: 844 }, 'light'], ['dark', { width: 1280, height: 860 }, 'dark']]) {
  const c = await b.newContext({ viewport: vp });
  await c.addInitScript(t => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-3d', 'off'); localStorage.setItem('coding-lab-theme', t); localStorage.setItem('coding-lab-cards-auto', '0'); }, theme);
  const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', String(e)));
  await p.goto(`http://127.0.0.1:${PORT}/#work`);
  await p.waitForFunction(() => document.getElementById('runBtn')?.dataset.ready === '1', null, { timeout: 90000 });
  if (lang !== 'py') { await p.selectOption('#langSel', lang); await p.waitForTimeout(1500); }
  await p.waitForSelector('#bugBtn', { timeout: 15000 }); await p.click('#bugBtn'); await p.waitForSelector('#bugPanel[open] .bg-line');
  const bg = await p.evaluate(async l => (await import('./js/bugs/index.js')).loadBugs(l).then(a => a.u1[0]), lang);
  const wrongLine = bg.bad[0] === 1 ? 2 : 1;
  await p.locator('#bugBody .bg-line').nth(wrongLine - 1).click(); await p.waitForTimeout(200);
  await p.screenshot({ path: `${out}/${name}-1-pick.png` });
  await p.locator('#bugBody .bg-line').nth(bg.bad[0] - 1).click(); await p.waitForSelector('#bugBody .bg-edit, #bugBody .bg-ok');
  if (await p.isVisible('#bugBody .bg-edit')) {
    await p.click('#bugBody .bg-go'); await p.waitForSelector('#bugBody .bg-bad', { timeout: 30000 });
    await p.screenshot({ path: `${out}/${name}-2-edit.png` });
    await p.fill('#bugBody .bg-edit', bg.fix); await p.click('#bugBody .bg-go'); await p.waitForSelector('#bugBody .bg-ok', { timeout: 30000 });
  }
  await p.waitForTimeout(500); await p.screenshot({ path: `${out}/${name}-3-ok.png` });
  await c.close();
}
console.log('ok'); await b.close(); s.close();
