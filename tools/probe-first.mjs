// Q-4 ② 처음 온 학생이 만나는 창 순서 기록(휴대폰·PC). 사용: node tools/probe-first.mjs
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const PORT = 5193, s = await startServer(PORT), b = await chromium.launch({ channel: 'msedge' });
for (const [name, vp] of [['phone', { width: 390, height: 844 }], ['pc', { width: 1366, height: 860 }]]) {
  const c = await b.newContext({ viewport: vp, isMobile: name === 'phone', hasTouch: name === 'phone' });
  await c.addInitScript(() => localStorage.setItem('coding-lab-3d', 'off'));
  const p = await c.newPage(); const log = [];
  await p.exposeFunction('__log', t => log.push(t));
  await p.addInitScript(() => { const t0 = Date.now(); new MutationObserver(ms => { for (const m of ms) if (m.attributeName === 'open' && m.target.tagName === 'DIALOG') window.__log(((Date.now() - t0) / 1000).toFixed(1) + 's ' + m.target.id + (m.target.open ? ' 열림' : ' 닫힘')); }).observe(document, { subtree: true, attributes: true, attributeFilter: ['open'] }); });
  await p.goto(`http://127.0.0.1:${PORT}/`); await p.waitForTimeout(1500);
  log.push('— 시작 단추'); await p.click('#startBtn'); await p.waitForTimeout(4000);
  if (await p.isVisible('#tourNo')) { log.push('— 건너뛰기'); await p.click('#tourNo'); await p.waitForTimeout(2500); }
  if (await p.isVisible('#conceptPanel [data-close]')) { log.push('— 카드 닫기'); await p.click('#conceptPanel [data-close]'); await p.waitForTimeout(2500); }
  log.push('— 다음 실습'); await p.evaluate(() => location.hash = '#work'); await p.waitForTimeout(500);
  console.log(name, '\n  ' + log.join('\n  '));
  await c.close();
}
await b.close(); s.close();
