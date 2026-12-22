// 단원 그림 사진: 학습 지도·확인 화면(밝게·어둡게)과 3D 지도 방. 사용: node tools/shot-art.mjs <폴더>
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const out = process.argv[2], s = await startServer(5197), b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] });
for (const [theme, m] of [['light', 'off'], ['dark', 'off'], ['light', 'full'], ['dark', 'full']]) {
  const c = await b.newContext({ viewport: { width: 1366, height: 820 } });
  await c.addInitScript(([t, m]) => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-3d', m); localStorage.setItem('coding-lab-theme', t); }, [theme, m]);
  const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('http://127.0.0.1:5197/#work'); await p.waitForTimeout(m === 'full' ? 5000 : 1200);
  await p.click('#mapBtn'); await p.waitForTimeout(m === 'full' ? 2500 : 500);
  if (m === 'off') await p.evaluate(() => document.querySelector('#unitMap section[data-unit="u4"]').scrollIntoView());
  await p.screenshot({ path: `${out}/${theme}-${m}-map.png` });
  if (m === 'off') { await p.keyboard.press('Escape'); await p.click('#checkBtn'); await p.waitForTimeout(500); await p.screenshot({ path: `${out}/${theme}-check.png` }); }
  await c.close();
}
await b.close(); s.close();
