// 첫 화면 3D 사진. 사용: node tools/shot-3d.mjs <폴더> [gpu]
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const [,, out, gpu] = process.argv;
const server = await startServer(5198), url = 'http://127.0.0.1:5198/';
const b = await chromium.launch({ channel: 'msedge', args: gpu ? ['--use-angle=d3d11', '--ignore-gpu-blocklist'] : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
for (const [n, w, h] of [['pc', 1366, 768], ['wide', 1920, 1000], ['tab', 1024, 768], ['ph', 390, 844]]) {
  const c = await b.newContext({ viewport: { width: w, height: h } });
  await c.addInitScript(p => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-3d', p);
    localStorage.setItem('__seed', '1'); }, gpu ? 'auto' : 'full');
  const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', n, String(e))); p.on('console', m => { if (m.type() === 'error') console.log('CON', n, m.text()); });
  await p.goto(url); await p.waitForTimeout(6500);
  console.log(n, await p.evaluate(() => ({ cls: document.body.className, mode: document.body.dataset.mode3d, fps: document.body.dataset.fps, over: document.documentElement.scrollWidth - innerWidth })));
  await p.screenshot({ path: `${out}/${n}.png` }); await c.close();
}
await b.close(); server.close();
