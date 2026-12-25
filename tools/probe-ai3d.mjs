// AI 암호 칸이 3D 실습 판에서 무엇에 가려지는지 본다
import { chromium } from 'playwright-core';
const root = process.argv[2];
const { startServer } = await import('file:///' + root.replace(/\\/g, '/') + '/tools/serve.mjs');
const s = await startServer(5189), b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] });
const c = await b.newContext({ viewport: { width: 1280, height: 760 }, reducedMotion: 'reduce' });
await c.addInitScript(() => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-3d', 'lite'); localStorage.setItem('coding-lab-cards-auto', '0'); });
const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', String(e)));
await p.goto('http://127.0.0.1:5189/#work');
await p.waitForFunction(() => document.getElementById('runBtn')?.dataset.ready === '1', null, { timeout: 90000 });
await p.waitForTimeout(3000);
const info = await p.evaluate(() => { const r = document.getElementById('aiPass').getBoundingClientRect(); const e = document.elementFromPoint(r.left + 10, r.top + r.height / 2); return { r: [r.left, r.top, r.width, r.height], hit: e && (e.id || e.className || e.tagName), vh: innerHeight }; });
console.log(JSON.stringify(info));
await p.screenshot({ path: process.argv[3] });
await c.close(); await b.close(); s.close();
