// R-6 사진: 확인 화면 → 보고서(진도 조금), 다 마친 언어의 수료증, 인쇄 모양(PDF). 사용: node tools/shot-report.mjs <폴더> [light|dark]
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const [,, out, theme = 'light'] = process.argv, PORT = 5191;
const s = await startServer(PORT), b = await chromium.launch({ channel: 'msedge' });
const c = await b.newContext({ viewport: { width: 1280, height: 900 } });
const course = (await import('../site/js/courses/py.js')).default;
await c.addInitScript(([t, ids]) => { if (sessionStorage.getItem('seeded')) return; sessionStorage.setItem('seeded', '1');
  localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-3d', 'off'); localStorage.setItem('coding-lab-theme', t); localStorage.setItem('coding-lab-cards-auto', '0');
  const done = {}, stars = {}; ids.forEach((id, i) => { done[id] = Date.now() - i * 6e4; stars[id] = 1 + (i % 3); });
  const st = { app: 'coding-lab', v: 2, name: '김코딩', done: { py: done }, drafts: {}, last: {}, review: { py: { [ids[3]]: { miss: 4, saw: false, stage: 1, due: 0, why: 'miss' }, [ids[8]]: { miss: 2, saw: false, stage: 1, due: 0, why: 'miss' } } }, rdrafts: {}, rday: { day: '', n: 0 }, free: {},
    stars: { py: stars }, quiz: { py: { u1: { s: 3, r: 12, n: 12 }, u2: { s: 2, r: 10, n: 12 } } }, puzzle: { py: { u1: [0, 1, 2, 3], u2: [0] } }, bugs: { py: { u1: [0, 1] } }, badges: { first: 1, run10: 1 }, stats: { days: ['2026-12-20', '2026-12-24', '2026-12-25'] }, daily: ['2026-12-24', '2026-12-25'] };
  localStorage.setItem('coding-lab-v2', JSON.stringify(st)); }, [theme, course.lessons.map(l => l.id)]);
const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', String(e)));
await p.goto(`http://127.0.0.1:${PORT}/#work`); await p.waitForFunction(() => document.getElementById('runBtn')?.dataset.ready === '1', null, { timeout: 90000 });
await p.click('#checkBtn'); await p.waitForSelector('#checkScreen[open]'); await p.screenshot({ path: `${out}/${theme}-1-check.png` });
await p.click('#reportBtn'); await p.waitForSelector('#reportPanel[open] .rp-page'); await p.waitForTimeout(500);
await p.fill('#reportName', '김코딩'); await p.screenshot({ path: `${out}/${theme}-2-report.png` });
await p.$eval('#reportCert', e => e.scrollIntoView()).catch(() => console.log('수료증 없음'));
await p.waitForTimeout(300); await p.screenshot({ path: `${out}/${theme}-3-cert.png` });
await p.selectOption('#reportLang', 'r'); await p.waitForTimeout(500); console.log('R 남은 안내:', await p.textContent('#reportLeft').catch(() => '없음'));
await p.selectOption('#reportLang', 'py'); await p.waitForTimeout(500);
await p.evaluate(() => document.body.classList.add('printing')); await p.emulateMedia({ media: 'print' });
await p.pdf({ path: `${out}/${theme}-report.pdf`, format: 'A4', printBackground: true }).catch(e => console.log('PDF', e.message.slice(0, 100)));
await p.screenshot({ path: `${out}/${theme}-4-print.png`, fullPage: true });
await c.close(); await b.close(); s.close(); console.log('ok');
