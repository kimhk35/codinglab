// Q-4 ③ 휴대폰(390×844) 주요 화면 사진 + 가로 넘침·작은 누름 칸 재기. 사용: node tools/shot-phone.mjs <폴더> [dark]
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const out = process.argv[2], theme = process.argv[3] || 'light', PORT = 5194;
const s = await startServer(PORT), b = await chromium.launch({ channel: 'msedge' });
const c = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
await c.addInitScript(t => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-3d', 'off'); localStorage.setItem('coding-lab-theme', t); localStorage.setItem('coding-lab-cards-auto', '0'); }, theme);
const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', String(e)));
const measure = async name => {
  const r = await p.evaluate(() => {
    const wide = document.documentElement.scrollWidth > innerWidth + 1;
    const small = [...document.querySelectorAll('button, a[href], select, summary, [role=button]')].filter(e => { const b = e.getBoundingClientRect(); const st = getComputedStyle(e); return b.width > 0 && b.height > 0 && st.visibility !== 'hidden' && b.top < innerHeight && b.bottom > 0 && (b.height < 32 || b.width < 32); })
      .map(e => (e.id || e.className || e.tagName).toString().slice(0, 24) + ' ' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height));
    return { wide, sw: document.documentElement.scrollWidth, small: [...new Set(small)].slice(0, 14) };
  });
  console.log(name, r.wide ? '가로 넘침 ' + r.sw : '넘침 없음', '| 작은 칸:', r.small.join(', ') || '없음');
  await p.screenshot({ path: `${out}/${theme}-${name}.png` });
};
await p.goto(`http://127.0.0.1:${PORT}/`); await p.waitForTimeout(1500); await measure('1-home');
await p.click('#startBtn'); await p.waitForFunction(() => document.getElementById('runBtn')?.dataset.ready === '1', null, { timeout: 90000 }); await p.waitForTimeout(500);
await measure('2-work-top');
await p.evaluate(() => document.querySelector('.editor-head').scrollIntoView()); await p.waitForTimeout(300); await measure('3-editor');
await p.click('#runBtn'); await p.waitForSelector('#passNext', { timeout: 60000 }); await p.waitForTimeout(3000);
await p.evaluate(() => document.querySelector('.console').scrollIntoView()); await p.waitForTimeout(300); await measure('4-pass');
for (const [btn, dlg, nm] of [['#mapBtn', '#mapPanel', '5-map'], ['#checkBtn', '#checkScreen', '6-check'], ['#dictBtn', '#dictPanel', '7-dict']]) {
  await p.evaluate(() => scrollTo(0, 0));
  if (!(await p.isVisible(btn))) { console.log(nm, '단추 안 보임'); continue; }
  await p.click(btn); await p.waitForSelector(dlg + '[open]'); await p.waitForTimeout(600); await measure(nm);
  await p.click(dlg + ' [data-close]'); await p.waitForTimeout(300);
}
console.log('ok'); await b.close(); s.close();
