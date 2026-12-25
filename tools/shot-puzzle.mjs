// R-1 사진: 코드 조각 맞추기 창(처음·틀림·정답), 휴대폰·어두운 화면. 사용: node tools/shot-puzzle.mjs <폴더> [언어] [단원]
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const [,, out, lang = 'py', unit = 'u1'] = process.argv, PORT = 5195;
const s = await startServer(PORT), b = await chromium.launch({ channel: 'msedge' });
for (const [name, vp, theme] of [['pc', { width: 1280, height: 860 }, 'light'], ['phone', { width: 390, height: 844 }, 'light'], ['dark', { width: 1280, height: 860 }, 'dark']]) {
  const c = await b.newContext({ viewport: vp });
  await c.addInitScript(([t, l]) => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-3d', 'off'); localStorage.setItem('coding-lab-theme', t); localStorage.setItem('coding-lab-cards-auto', '0'); localStorage.setItem('coding-lab-v2', JSON.stringify({ app: 'coding-lab', v: 2, lang: l, done: {} })); }, [theme, lang]);
  const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', String(e)));
  await p.goto(`http://127.0.0.1:${PORT}/#work`);
  await p.waitForFunction(() => document.getElementById('runBtn')?.dataset.ready === '1' || document.body.classList.contains('mode-self'), null, { timeout: 90000 });
  if (lang !== 'py') { await p.selectOption('#langSel', lang); await p.waitForTimeout(1500); }
  await p.waitForSelector('#puzzleBtn', { timeout: 15000 });
  await p.click('#puzzleBtn'); await p.waitForSelector('#puzzlePanel[open] .pz-line');
  const pzs = await p.evaluate(async ([l, u]) => (await import('./js/puzzles/index.js')).loadPuzzles(l).then(a => a[u]), [lang, unit]);
  await p.waitForTimeout(300); await p.screenshot({ path: `${out}/${name}-1-start.png` });
  // 틀리게: 조각을 눌러 섞인 그대로 붙이고 맞춰 보기
  const n = await p.locator('#puzzleBody .pz-pool .pz-line').count();
  for (let k = 0; k < n; k++) await p.locator('#puzzleBody .pz-pool .pz-line').first().click();
  await p.click('#puzzleBody .pz-go'); await p.waitForTimeout(500);
  await p.screenshot({ path: `${out}/${name}-2-wrong.png` });
  // 바르게: 처음부터 → 정답 줄 차례대로 누르기
  await p.click('#puzzleBody .pz-reset');
  for (const line of pzs[0].lines) await p.locator('#puzzleBody .pz-pool .pz-line', { hasText: line.trim() }).first().click();
  await p.click('#puzzleBody .pz-go'); await p.waitForSelector('#puzzleBody .pz-ok', { timeout: 30000 }); await p.waitForTimeout(600);
  await p.screenshot({ path: `${out}/${name}-3-ok.png` });
  await c.close();
}
console.log('ok'); await b.close(); s.close();
