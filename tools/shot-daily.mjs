// R-4 사진: 첫 화면 오늘의 문제 카드(평면·3D·어두운 화면·휴대폰), 풀기 → 실습 띠 → 푼 뒤 카드. 사용: node tools/shot-daily.mjs <폴더>
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const [,, out] = process.argv, PORT = 5193;
const s = await startServer(PORT), b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] });
const k = n => { const d = new Date(Date.now() - n * 864e5); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
for (const [name, vp, theme, d3] of [['pc', { width: 1366, height: 860 }, 'light', 'off'], ['3d', { width: 1366, height: 860 }, 'light', 'full'], ['dark', { width: 1366, height: 860 }, 'dark', 'off'], ['phone', { width: 390, height: 844 }, 'light', 'off']]) {
  const c = await b.newContext({ viewport: vp });
  await c.addInitScript(([t, m, days]) => { if (sessionStorage.getItem('seeded')) return; sessionStorage.setItem('seeded', '1'); localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-3d', m); localStorage.setItem('coding-lab-theme', t); localStorage.setItem('coding-lab-cards-auto', '0');
    const st = JSON.parse(localStorage.getItem('coding-lab-v2') || 'null') || { app: 'coding-lab', v: 2, name: '', done: {}, drafts: {}, last: {}, review: {}, rdrafts: {}, rday: { day: '', n: 0 }, free: {} };
    st.daily = days; localStorage.setItem('coding-lab-v2', JSON.stringify(st)); }, [theme, d3, [k(3), k(2), k(1)]]);
  const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', String(e)));
  await p.goto(`http://127.0.0.1:${PORT}/`); await p.waitForSelector('#dailyHome:not([hidden])', { timeout: 60000 }); await p.waitForTimeout(d3 === 'full' ? 2500 : 600);
  await p.screenshot({ path: `${out}/${name}-1-home.png` });
  if (name === 'pc') {
    await p.click('#dailyGo'); await p.waitForFunction(() => document.getElementById('runBtn')?.dataset.ready === '1', null, { timeout: 90000 });
    const sol = await p.evaluate(async () => { const id = document.getElementById('guide').dataset.lesson; const c = (await import('./js/courses/py.js')).default; const l = c.lessons.find(x => x.id === id); return { code: l.solution, stdin: (l.tests?.[0]?.stdin ?? '') }; });
    await p.fill('#editor', sol.code); if (sol.stdin) await p.fill('#stdin', Array.isArray(sol.stdin) ? sol.stdin.join('\n') : sol.stdin);
    await p.screenshot({ path: `${out}/${name}-2-work.png` });
    await p.click('#runBtn'); await p.waitForSelector('.pass-card', { timeout: 60000 }).catch(() => console.log('정답 칸 없음'));
    await p.waitForTimeout(800); await p.screenshot({ path: `${out}/${name}-3-pass.png` });
    await p.click('#homeLink').catch(async () => { await p.goto(`http://127.0.0.1:${PORT}/`); });
    await p.waitForTimeout(800); await p.screenshot({ path: `${out}/${name}-4-solved.png` });
    console.log('달력', await p.evaluate(() => JSON.parse(localStorage.getItem('coding-lab-v2')).daily));
  }
  await c.close();
}
await b.close(); s.close(); console.log('ok');
