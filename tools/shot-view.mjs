// 글자 크기·읽기 도움(F-3) 사진: 설정 창, 아주 크게(화면·코드), 어두운 화면, 휴대폰, 3D 첫 화면, 카드·사전의 🔊. 폭마다 보기 도구 줄 넘침도 잰다.
// 사용: node tools/shot-view.mjs <폴더>
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const out = process.argv[2], PORT = 5196;
const s = await startServer(PORT), b = await chromium.launch({ channel: 'msedge' });
const ready = p => p.waitForFunction(() => (document.getElementById('runBtn')?.dataset.ready === '1' || document.body.classList.contains('mode-self')), null, { timeout: 90000 });
async function page(o = {}) {
  const c = await b.newContext({ viewport: { width: o.w || 1366, height: o.h || 768 } });
  await c.addInitScript(o => {
    localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-3d', o.d3 || 'off'); localStorage.setItem('coding-lab-theme', o.theme || 'light'); localStorage.setItem('coding-lab-cards-auto', '0'); localStorage.setItem('coding-lab-night', '0');
    if (o.view) localStorage.setItem('coding-lab-view', JSON.stringify(o.view));
  }, o);
  const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', String(e)));
  await p.goto(`http://127.0.0.1:${PORT}/${o.home ? '' : '#work'}`); if (!o.home) await ready(p); return p;
}
let p = await page({ home: true });
await p.click('#viewSetBtn'); await p.waitForTimeout(300); await p.screenshot({ path: `${out}/popup.png` }); await p.context().close();
p = await page({ view: { ui: 3, code: 3, wide: true, read: true } }); await p.waitForTimeout(500); await p.screenshot({ path: `${out}/big.png` });
await p.click('#cardsBtn, .cc-open').catch(() => {}); await p.waitForTimeout(700); await p.screenshot({ path: `${out}/big-cards.png` }); await p.context().close();
p = await page({ view: { ui: 0, code: 0, wide: false, read: true } }); await p.waitForTimeout(500); await p.screenshot({ path: `${out}/small.png` }); await p.context().close();
p = await page({ theme: 'dark', view: { ui: 2, code: 2, wide: false, read: true } }); await p.click('#dictBtn'); await p.waitForTimeout(800); await p.screenshot({ path: `${out}/dark-dict.png` }); await p.context().close();
p = await page({ w: 390, h: 844, view: { ui: 3, code: 2, wide: true, read: true } }); await p.waitForTimeout(500); await p.screenshot({ path: `${out}/phone.png`, fullPage: false }); await p.context().close();
p = await page({ d3: 'full', home: true }); await p.waitForTimeout(5000); await p.click('#viewSetBtn'); await p.waitForTimeout(400); await p.screenshot({ path: `${out}/home3d.png` }); await p.context().close();
// 넘침 재기
for (const w of [360, 390, 768, 1024, 1366, 1440]) {
  p = await page({ w, h: 800, home: true });
  const r = await p.evaluate(() => { const v = document.querySelector('.view-tools'); return { over: document.documentElement.scrollWidth - innerWidth, vt: v ? v.scrollWidth - v.clientWidth : 0 }; });
  console.log(w, '쪽 넘침', r.over, '도구 줄 넘침', r.vt); await p.context().close();
}
await b.close(); s.close();
