// 도전 실습(C-4) 사진: 길 막대 🚀 칸, 학습 지도 도전 탭, 도전 문제 안내 칸(잠금 안내), 정답 뒤, 어두운 화면, 휴대폰, 3D 실습 방.
// 사용: node tools/shot-plus.mjs <폴더> [언어 py·r·c·m, 기본 py]
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const out = process.argv[2], L = process.argv[3] || 'py', PORT = 5193;
const s = await startServer(PORT), b = await chromium.launch({ channel: 'msedge' });
const ready = p => p.waitForFunction(() => (document.getElementById('runBtn')?.dataset.ready === '1' || document.body.classList.contains('mode-self')), null, { timeout: 90000 });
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
  await p.goto(`http://127.0.0.1:${PORT}/#work`); await ready(p);
  await p.evaluate(async lg => { const { createProgress } = await import('./js/progress.js'); createProgress(localStorage).setLang(lg); }, L);
  await p.reload(); await ready(p); await p.waitForTimeout(800);
  if (v.name === 'flat') await (await p.$('#route')).screenshot({ path: `${out}/route-basic.png` });
  await p.click('#plusStop button');
  await p.waitForFunction(() => /p-c1-01$/.test(document.getElementById('guide').dataset.lesson));
  const course = await p.evaluate(async lg => (await import('./js/courses/' + lg + '-plus.js')).default, L);
  const l = course.lessons.filter(x => x.challenge)[6], i = course.lessons.indexOf(l); // c4 첫 도전 문제(2048 한 줄 밀기)
  await p.click('#mapBtn'); await p.waitForTimeout(900);
  if (v.name !== 'phone') await p.screenshot({ path: `${out}/map-${v.name}.png` });
  await p.evaluate(id => document.querySelector('[data-lesson="' + id + '"].map-row').click(), l.id);
  await p.waitForFunction(id => document.getElementById('guide').dataset.lesson === id, l.id); await p.waitForTimeout(1000);
  await p.click('#hintNext'); await p.waitForTimeout(300);
  if (v.name === 'flat') await (await p.$('#route')).screenshot({ path: `${out}/route-plus.png` });
  await p.screenshot({ path: `${out}/lesson-${v.name}.png` });
  if (v.name !== '3d') await (await p.$('#guide')).screenshot({ path: `${out}/guide-${v.name}.png` });
  await p.evaluate(([code, inp]) => { const e = document.getElementById('editor'); e.value = code; e.dispatchEvent(new Event('input')); document.getElementById('stdin').value = inp; }, [l.solution, l.cases[0].stdin.join('\n')]);
  if (L === 'm') { await p.click('#cmpBtn'); await p.click('#selfDone'); } else await p.click('#runBtn');
  await p.waitForSelector('#passNext', { timeout: 60000 }); await p.waitForTimeout(2200);
  await p.screenshot({ path: `${out}/pass-${v.name}.png` });
  console.log(v.name, 'ok', i);
  await c.close();
}
await b.close(); s.close();
