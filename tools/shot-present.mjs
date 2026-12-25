// R-5 사진: 발표 모드(실행 결과·한 줄씩 보기), 3D 켠 화면에서도. 사용: node tools/shot-present.mjs <폴더> [off|full] [가로x세로]
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const [,, out, mode = 'off', size = '1600x900'] = process.argv, [width, height] = size.split('x').map(Number), PORT = 5192;
const CODE = 'nums = [3, 5, 2]\ntotal = 0\nfor n in nums:\n    total = total + n * 2\nprint(total)';
const s = await startServer(PORT), b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] });
const c = await b.newContext({ viewport: { width, height } });
await c.addInitScript(m => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-3d', m); localStorage.setItem('coding-lab-cards-auto', '0'); }, mode);
const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', String(e)));
await p.goto(`http://127.0.0.1:${PORT}/#work`);
await p.waitForFunction(() => document.getElementById('runBtn')?.dataset.ready === '1', null, { timeout: 90000 });
await p.fill('#editor', CODE); await p.click('#presentBtn'); await p.waitForSelector('#presentPanel[open] .pr-code');
await p.keyboard.press('Enter'); await p.waitForTimeout(2500); await p.screenshot({ path: `${out}/${mode}-1-run.png` });
for (let i = 0; i < 6; i++) { await p.keyboard.press('ArrowRight'); await p.waitForTimeout(250); }
await p.waitForTimeout(600); await p.screenshot({ path: `${out}/${mode}-2-step.png` });
console.log('지금 줄', await p.$eval('#presentBody .pr-line.cur .pr-no', e => e.textContent).catch(() => '없음'), '|', await p.textContent('#presentBody .pr-count'));
await p.keyboard.press('Escape'); await p.waitForTimeout(400); console.log('닫힘', !(await p.$('#presentPanel[open]')));
await c.close(); await b.close(); s.close();
