// R-3 기억 그림 사진: 재귀(호출 더미)·딕셔너리 서랍을 한 줄씩 보기로. 사용: node tools/shot-memory.mjs <폴더> [off|full]
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const [,, out, mode = 'off'] = process.argv, PORT = 5194;
const CODE = 'age = {"지민": 14, "서준": 15}\nage["하윤"] = 13\n\ndef fact(n):\n    if n == 1:\n        return 1\n    return n * fact(n - 1)\n\nprint(fact(3))\nprint(age)';
const s = await startServer(PORT), b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] });
const c = await b.newContext({ viewport: { width: 1366, height: 900 } });
await c.addInitScript(m => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-3d', m); localStorage.setItem('coding-lab-cards-auto', '0'); }, mode);
const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', String(e)));
await p.goto(`http://127.0.0.1:${PORT}/#work`);
await p.waitForFunction(() => document.getElementById('runBtn')?.dataset.ready === '1', null, { timeout: 90000 });
await p.fill('#editor', CODE); await p.click('#stepBtn'); await p.waitForSelector('#stepPanel:not([hidden])');
const shots = { 3: 'dict', 9: 'pile3', 12: 'back' };
for (let i = 1; i <= 12; i++) {
  await p.click('#stepNext'); await p.waitForTimeout(120);
  if (shots[i]) { await p.$eval('#varBoxes', e => e.scrollIntoView({ block: 'center' })); await p.waitForTimeout(400); await p.screenshot({ path: `${out}/${mode}-${i}-${shots[i]}.png` }); }
}
console.log(await p.$eval('#varBoxes', e => e.innerText.replace(/\s+/g, ' ').slice(0, 400)));
await c.close(); await b.close(); s.close();
