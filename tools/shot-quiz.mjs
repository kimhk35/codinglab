// 개념 퀴즈(C-2) 사진: 문제·틀림+한 줄씩 보기·오류 줄·결과(밝게·어둡게), 3D 퀴즈 방, 좁은 화면.
// 사용: node tools/shot-quiz.mjs <폴더> [단원] [언어 py·r·c·m] (3D 사진은 첫 실습의 1단원 퀴즈)
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const out = process.argv[2], unit = process.argv[3] || 'u4', lang = process.argv[4] || 'py', s = await startServer(5193), url = 'http://127.0.0.1:5193/#work';
const b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] });
// 정답 보기 자리
const answers = (p, u) => p.evaluate(async ([l, u]) => {
  const all = (await import(`./js/quizzes/${l}.js`)).default, { lineChoices } = await import('./js/quiz-check.js');
  return all[u].map(q => ({ k: q.k, a: q.k === 'line' ? lineChoices(q.code).findIndex(x => x.n === q.bad) : q.ok }));
}, [lang, u]);
// play: 'first'(첫 문제) · 'wrong'(첫 문제 틀리고 한 줄씩 보기) · 'line'(오류 줄 문제를 맞힘) · 'end'(다 풀기, 둘 틀림)
async function shot(name, { theme = 'light', mode = 'off', w = 1366, h = 768, play = 'first' } = {}) {
  const c = await b.newContext({ viewport: { width: w, height: h } });
  await c.addInitScript(([t, m]) => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-cards-auto', '0'); localStorage.setItem('coding-lab-theme', t); localStorage.setItem('coding-lab-3d', m); }, [theme, mode]);
  const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', name, String(e)));
  await p.goto(url); await p.waitForTimeout(mode === 'off' ? 1500 : 4500);
  if (lang !== 'py') { await p.selectOption('#langSel', lang); await p.waitForTimeout(1500); }
  if (mode === 'off') { await p.click('#mapBtn'); await p.waitForTimeout(300); await p.click(`#unitMap .qz-map[data-unit="${unit}"]`); await p.waitForTimeout(600); }
  else { await p.click('#quizBtn'); await p.waitForTimeout(1800); }
  const A = await answers(p, mode === 'off' ? unit : 'u1'), pick = async i => { await p.locator('.qz-pick').nth(i).click(); await p.waitForTimeout(mode === 'off' ? 250 : 700); };
  if (play === 'wrong') { await pick((A[0].a + 1) % 4); const sb = p.locator('.qz-step-btn'); if (await sb.count()) { await sb.click(); await p.waitForSelector('.qz-steps .hl', { timeout: 40000 }); for (let k = 0; k < 2; k++) await p.click('.qz-steps .main'); } await p.waitForTimeout(400); await p.locator('.qz-steps').scrollIntoViewIfNeeded().catch(() => {}); }
  if (play === 'line') { const li = A.findIndex(x => x.k === 'line'); for (let i = 0; i <= li; i++) { await pick(A[i].a); if (i < li) await p.click('#qzNext'); } }
  if (play === 'end') for (let i = 0; i < A.length; i++) { await pick(i === 2 || i === 6 ? (A[i].k === 'line' ? A[i].a + 1 : (A[i].a + 1) % 4) : A[i].a); await p.click('#qzNext'); await p.waitForTimeout(mode === 'off' ? 150 : 500); }
  await p.waitForTimeout(mode === 'off' ? 500 : 1800);
  await p.screenshot({ path: `${out}/${name}.png` }); console.log(name); await c.close();
}
await shot('flat-first');
await shot('flat-wrong-step', { play: 'wrong', h: 900 });
await shot('flat-line', { play: 'line' });
await shot('flat-end', { play: 'end' });
await shot('dark-wrong', { theme: 'dark', play: 'wrong', h: 900 });
await shot('room-3d', { mode: 'full', play: 'line' });
await shot('room-3d-end', { mode: 'full', play: 'end' });
await shot('phone', { w: 390, h: 844, play: 'wrong' });
await b.close(); s.close();
