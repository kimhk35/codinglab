// 업적·배지(F-2) 사진: 새 배지 알림, 확인 화면 단추, 배지 벽(밝은·어두운·휴대폰), 3D 책상 배지 선반.
// 사용: node tools/shot-badges.mjs <폴더>
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const out = process.argv[2], PORT = 5195;
const s = await startServer(PORT), b = await chromium.launch({ channel: 'msedge' });
const ready = p => p.waitForFunction(() => (document.getElementById('runBtn')?.dataset.ready === '1' || document.body.classList.contains('mode-self')), null, { timeout: 90000 });
const SOME = ['first', 'run1', 'unit1', 'star10', 'step10', 'days3', 'quiz', 'cards', 'ch1', 'ai', 'fast', 'dark'];
async function page(v, seed = true) {
  const c = await b.newContext({ viewport: { width: v.w || 1366, height: v.h || 768 } });
  await c.addInitScript(o => {
    localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-3d', o.d3 || 'off'); localStorage.setItem('coding-lab-theme', o.theme || 'light'); localStorage.setItem('coding-lab-cards-auto', '0'); localStorage.setItem('coding-lab-night', '0');
    if (o.seed && !localStorage.getItem('coding-lab-v2')) localStorage.setItem('coding-lab-v2', JSON.stringify({ app: 'coding-lab', v: 2, done: {}, drafts: {}, last: {}, review: {}, rdrafts: {}, free: {}, badges: Object.fromEntries(o.some.map((id, i) => [id, Date.now() - i * 864e5])) }));
  }, { ...v, seed, some: SOME });
  const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', String(e)));
  await p.goto(`http://127.0.0.1:${PORT}/${v.home ? '' : '#work'}`); if (!v.home) await ready(p); return p;
}
async function wall(p, name) {
  await p.click('#checkBtn'); await p.waitForSelector('#checkScreen[open]'); await p.waitForTimeout(300);
  if (name === 'flat') await p.screenshot({ path: `${out}/check.png` });
  await p.click('#badgeBtn'); await p.waitForSelector('#badgePanel[open] .bw-card'); await p.waitForTimeout(400);
  await p.screenshot({ path: `${out}/wall-${name}.png` });
}
// 1) 처음 정답 → 알림
let p = await page({}, false);
const l = await p.evaluate(async () => (await import('./js/courses/py.js')).default.lessons[0]);
await p.fill('#editor', l.solution); await p.click('#runBtn'); await p.waitForSelector('#badgeToast:not([hidden])', { timeout: 60000 }); await p.waitForTimeout(500);
await p.screenshot({ path: `${out}/toast.png` }); await p.context().close();
// 2) 배지 벽
p = await page({}); await wall(p, 'flat'); await p.context().close();
p = await page({ theme: 'dark' }); await wall(p, 'dark'); await p.context().close();
p = await page({ w: 390, h: 844 }); await wall(p, 'phone'); await p.context().close();
// 3) 3D 책상 배지 선반
p = await page({ d3: 'full', home: true }); await p.waitForTimeout(6000); await p.screenshot({ path: `${out}/shelf-3d.png` }); await p.context().close();
console.log('ok');
await b.close(); s.close();
