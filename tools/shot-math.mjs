// 수학과 함께 코딩(C-3) 사진: 길 막대 ∑ 칸, 수학 실습 안내 칸, 정답 카드, 학습 지도 탭, 어두운 화면, 휴대폰, 3D 실습 방.
// 사용: node tools/shot-math.mjs <폴더> [실습 id, 기본 pym-n3-06 — rm-·cm-·mm- 로 시작하면 R·C·MATLAB]
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const out = process.argv[2], want = process.argv[3] || 'pym-n3-06', PORT = 5192;
const L = { pym: 'py', rm: 'r', cm: 'c', mm: 'm' }[want.split('-')[0]] || 'py', PRE = want.split('-')[0] + '-';
const s = await startServer(PORT), b = await chromium.launch({ channel: 'msedge' });
const shots = [
  { name: 'flat', w: 1366, h: 768, theme: 'light', d3: 'off' },
  { name: 'dark', w: 1366, h: 768, theme: 'dark', d3: 'off' },
  { name: 'phone', w: 390, h: 844, theme: 'light', d3: 'off' },
  { name: '3d', w: 1366, h: 768, theme: 'light', d3: 'full' }
];
for (const v of shots) {
  const c = await b.newContext({ viewport: { width: v.w, height: v.h } });
  await c.addInitScript(o => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-3d', o.d3); localStorage.setItem('coding-lab-theme', o.theme); localStorage.setItem('coding-lab-cards-auto', '0'); localStorage.setItem('coding-lab-night', '0'); }, v);
  const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', String(e)));
  await p.goto(`http://127.0.0.1:${PORT}/#work`);
  await p.waitForFunction(() => (document.getElementById('runBtn')?.dataset.ready === '1' || document.body.classList.contains('mode-self')), null, { timeout: 90000 });
  await p.evaluate(async lg => { const { createProgress } = await import('./js/progress.js'); createProgress(localStorage).setLang(lg); }, L);
  await p.reload(); await p.waitForFunction(() => (document.getElementById('runBtn')?.dataset.ready === '1' || document.body.classList.contains('mode-self')), null, { timeout: 90000 });
  await p.waitForTimeout(800);
  if (v.name === 'flat') await (await p.$('#route')).screenshot({ path: `${out}/route-basic.png` });
  await p.click('#partStop button');
  await p.waitForFunction(pre => document.getElementById('guide').dataset.lesson.startsWith(pre), PRE);
  await p.click('#mapBtn'); await p.waitForTimeout(900);
  if (v.name === 'flat') await p.screenshot({ path: `${out}/map-${v.name}.png` });
  if (v.name === '3d') await p.screenshot({ path: `${out}/map-3d.png` });
  await p.evaluate(async i => { const { createProgress } = await import('./js/progress.js'); createProgress(localStorage).setMathLast(i.split('|')[0], i.split('|')[1]); }, L + '|' + want);
  await p.reload(); await p.waitForFunction(() => (document.getElementById('runBtn')?.dataset.ready === '1' || document.body.classList.contains('mode-self')), null, { timeout: 90000 });
  await p.waitForFunction(i => document.getElementById('guide').dataset.lesson === i, want, { timeout: 15000 }).catch(() => console.log(v.name, '실습 이동 못 함'));
  await p.waitForTimeout(1200);
  if (v.name === 'flat') await (await p.$('#route')).screenshot({ path: `${out}/route-math.png` });
  await p.screenshot({ path: `${out}/lesson-${v.name}.png` });
  const l = await p.evaluate(async i => (await import('./js/courses/' + i.split('|')[0] + '-math.js')).default.lessons.find(x => x.id === i.split('|')[1]), L + '|' + want);
  await p.evaluate(([code, inp]) => { const e = document.getElementById('editor'); e.value = code; e.dispatchEvent(new Event('input')); document.getElementById('stdin').value = inp; }, [l.solution, l.cases[0].stdin.join('\n')]);
  if (L === 'm') { await p.click('#cmpBtn'); await p.click('#selfDone'); } else await p.click('#runBtn');
  await p.waitForSelector('#passNext', { timeout: 60000 }); await p.waitForTimeout(2200);
  await p.screenshot({ path: `${out}/pass-${v.name}.png` });
  if (v.name !== '3d') await (await p.$('#diff .pass-card')).screenshot({ path: `${out}/card-${v.name}.png` });
  if (v.name !== '3d') await (await p.$('#guide')).screenshot({ path: `${out}/guide-${v.name}.png` });
  console.log(v.name, 'ok');
  await c.close();
}
await b.close(); s.close();
