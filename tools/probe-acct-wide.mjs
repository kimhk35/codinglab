// 넘치는 요소 찾기(로그인한 상태, 폭·화면을 받아)
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const [w, hash] = [Number(process.argv[2] || 560), process.argv[3] || ''];
const SB = 'https://fake-sb.test', b64u = o => Buffer.from(JSON.stringify(o)).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const sess = { on: process.argv[4] !== 'out', access: 'h.' + b64u({ sub: 'u1' }) + '.s', refresh: 'r', exp: Date.now() + 36e5, user: { id: 'u1', email: 'k@t.kr', name: '김코딩' } };
const s = await startServer(5183), b = await chromium.launch({ channel: 'msedge' });
const ctx = await b.newContext({ viewport: { width: w, height: 700 } });
await ctx.addInitScript(ss => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-3d', 'off'); localStorage.setItem('coding-lab-cards-auto', '0'); if (ss.on) localStorage.setItem('coding-lab-auth', JSON.stringify(ss)); }, sess);
await ctx.route('**/api/auth-config', r => r.fulfill({ contentType: 'application/json', body: JSON.stringify({ ok: true, url: SB, key: 'pk' }) }));
await ctx.route(SB + '/**', r => r.fulfill({ status: 200, contentType: 'application/json', body: '[]' }));
const p = await ctx.newPage(); await p.goto('http://127.0.0.1:5183/' + hash); await p.waitForTimeout(1500);
console.log(JSON.stringify(await p.evaluate(() => [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.right > innerWidth + 1 && getComputedStyle(e).position !== 'absolute'; }).slice(0, 8).map(e => (e.id || e.className || e.tagName) + ':' + Math.round(e.getBoundingClientRect().right)))));
await b.close(); s.close();
