// 진도가 쌓인 첫 화면 3D 사진(정면·돌려 본 모습). 사용: node tools/shot-3d-progress.mjs <폴더>
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const out = process.argv[2], s = await startServer(5197), b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] });
const p = await (await b.newContext({ viewport: { width: 1366, height: 768 } })).newPage(); p.on('pageerror', e => console.log('ERR', String(e)));
await p.goto('http://127.0.0.1:5197/');
await p.evaluate(async () => { localStorage.setItem('coding-lab-tour', '1'); const { createProgress } = await import('./js/progress.js'); const g = createProgress(localStorage), k = (await import('./js/courses/py.js')).default; k.lessons.slice(0, 29).forEach(l => g.markDone('py', l.id)); g.setLast('py', k.lessons[29].id); });
await p.reload(); await p.waitForTimeout(5000); await p.screenshot({ path: out + '/seed.png' });
await p.mouse.move(800, 670); await p.mouse.down(); await p.mouse.move(600, 620, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(800); await p.screenshot({ path: out + '/turn.png' });
await b.close(); s.close();
