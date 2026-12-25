// 한글 조합 중 커서 사진(CDP imeSetComposition 으로 조합을 흉내). 사용: node tools/shot-ime.mjs 폴더 이름
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import { startServer } from './serve.mjs';
const out = process.argv[2] || 'shots-ime', name = process.argv[3] || 'ime'; mkdirSync(out, { recursive: true });
const s = await startServer(5181), b = await chromium.launch({ channel: 'msedge' });
const ctx = await b.newContext({ viewport: { width: 1280, height: 860 }, deviceScaleFactor: 2 });
await ctx.addInitScript(() => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-3d', 'off'); localStorage.setItem('coding-lab-cards-auto', '0'); });
const p = await ctx.newPage(); await p.goto('http://127.0.0.1:5181/#work');
await p.waitForFunction(() => document.getElementById('runBtn')?.dataset.ready === '1', null, { timeout: 90000 });
const cdp = await ctx.newCDPSession(p);
await p.click('#editor'); await p.keyboard.press('End'); await p.keyboard.press('Enter'); await p.keyboard.type('# ');
await cdp.send('Input.imeSetComposition', { text: '한', selectionStart: 1, selectionEnd: 1 });
await p.waitForTimeout(120); if (process.argv[4] === 'nocolor') await p.addStyleTag({ content: '#codeColor{visibility:hidden}' });
const r = await p.locator('#editor').boundingBox();
for (let i = 0; i < 3; i++) { await p.screenshot({ path: `${out}/${name}-${i}.png`, clip: { x: r.x, y: r.y, width: 260, height: 70 } }); await p.waitForTimeout(260); }
console.log(JSON.stringify(await p.evaluate(() => ({ cls: document.getElementById('editor').className, caret: getComputedStyle(document.getElementById('editor')).caretColor }))));
await b.close(); s.close();
