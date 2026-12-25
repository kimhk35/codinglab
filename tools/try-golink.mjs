// 책 QR 주소 #go=언어-단원 이 그 단원 실습을 여는지 진짜 브라우저로 본다.
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const port = 5700 + Math.floor(Math.random() * 200), server = await startServer(port), close = () => server.close();
const b = await chromium.launch({ channel: 'msedge' });
const p = await b.newPage();
await p.addInitScript(() => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-3d', 'off'); localStorage.setItem('coding-lab-cards-auto', '0'); });
const errs = []; p.on('pageerror', e => errs.push(e.message));
for (const h of ['#go=c-u5', '#go=m-u9', '#go=py-p']) {
  await p.goto(`http://127.0.0.1:${port}/${h}`, { waitUntil: 'load' }); await p.waitForTimeout(1800);
  const r = await p.evaluate(() => ({ hash: location.hash, work: document.body.classList.contains('view-work'), lang: document.getElementById('langSel').value, title: document.querySelector('#guide h2, #guide h3')?.textContent?.trim() }));
  console.log(h, JSON.stringify(r));
}
console.log('오류', errs.length ? errs : '없음');
await b.close(); await close();
