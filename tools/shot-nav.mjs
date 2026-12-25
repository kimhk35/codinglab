// 메뉴 줄 사진(폭 여러 개). 사용: node tools/shot-nav.mjs 폴더
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import { startServer } from './serve.mjs';
const out = process.argv[2] || 'shots-nav'; mkdirSync(out, { recursive: true });
const s = await startServer(5183), b = await chromium.launch({ channel: 'msedge' });
for (const w of [360, 768, 1280]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 2 });
  await ctx.addInitScript(() => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-3d', 'off'); localStorage.setItem('coding-lab-cards-auto', '0'); });
  const p = await ctx.newPage(); await p.goto('http://127.0.0.1:5183/#work');
  await p.waitForSelector('#helpBtn'); await p.waitForTimeout(800);
  await p.evaluate(() => scrollTo(0, 0)); await p.locator('nav').first().screenshot({ path: `${out}/nav-${w}.png` });
  await ctx.close();
}
await b.close(); s.close(); console.log('끝');
