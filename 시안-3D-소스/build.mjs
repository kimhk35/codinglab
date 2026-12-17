// 사용: node build.mjs <gfx 폴더> <P27 package.json> <결과 html> <사진 폴더>
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
const [,, gfx, projPkg, out, shots] = process.argv;
const here = fileURLToPath(new URL('.', import.meta.url));
const esbuild = createRequire(gfx + '/package.json')('esbuild');
const r = await esbuild.build({ entryPoints: [here + 'main.js'], bundle: true, minify: true, format: 'iife', write: false, nodePaths: [gfx + '/node_modules'], charset: 'utf8' });
const js = r.outputFiles[0].text.replaceAll('</script', '<\\/script');
writeFileSync(out, readFileSync(here + 'page.html', 'utf8').replace('/*BUNDLE*/', () => js));
console.log('크기 KB', Math.round(statSync(out).size / 1024));
const { chromium } = createRequire(projPkg)('playwright-core');
const root = process.env.LOCALAPPDATA + '/ms-playwright/';
const dir = readdirSync(root).filter(d => d.startsWith('chromium_headless_shell')).sort().pop();
const b = await chromium.launch({ executablePath: root + dir + '/chrome-headless-shell-win64/chrome-headless-shell.exe', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
for (const [n, w, h] of [['pc', 1366, 768], ['ph', 390, 844]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } }); p.setDefaultTimeout(20000);
  p.on('pageerror', e => console.log('ERR', String(e))); p.on('console', m => { if (m.type() === 'error') console.log('CON', m.text()); });
  await p.goto(pathToFileURL(out).href); await p.waitForSelector('body[data-ready]'); if (n === 'pc') { await p.waitForTimeout(4000); await p.screenshot({ path: `${shots}/t-pc-full.png` }); }
  await p.click('#lite');
  for (const v of ['home', 'work', 'map', 'check']) {
    await p.click(`header .key[data-go=${v}]`); await p.waitForTimeout(4500);
    if (v === 'work') { for (let i = 0; i < 3; i++) { await p.click('#one'); await p.waitForTimeout(300); } await p.waitForTimeout(1500); console.log(n, 'step:', await p.textContent('.say')); }
    if (v === 'map') { await p.locator('.stepb').nth(6).click(); await p.waitForTimeout(2500); console.log(n, 'unit:', await p.textContent('#uTitle')); }
    await p.screenshot({ path: `${shots}/t-${n}-${v}.png` });
    if (n === 'pc' && v === 'work') { await p.click('#run'); await p.waitForTimeout(1500); console.log('run:', await p.textContent('.outv'), await p.isVisible('#pass')); await p.mouse.move(700, 700); await p.mouse.move(680, 110); await p.mouse.down(); await p.mouse.move(500, 160, { steps: 4 }); await p.mouse.up(); await p.waitForTimeout(2500); await p.screenshot({ path: `${shots}/t-pc-turn.png` }); }
  }
  await p.close();
}
await b.close();
const e = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] });
const p = await e.newPage({ viewport: { width: 1366, height: 768 } }); await p.goto(pathToFileURL(out).href); await p.waitForSelector('body[data-ready]');
console.log('그래픽:', await p.evaluate(() => { const g = document.createElement('canvas').getContext('webgl'); const x = g.getExtension('WEBGL_debug_renderer_info'); return x ? g.getParameter(x.UNMASKED_RENDERER_WEBGL) : '모름'; }));
for (const m of ['보통', '가벼운']) { if (m !== '보통') await p.click('#lite'); await p.evaluate(() => delete document.body.dataset.fps); await p.click('#speed'); await p.waitForSelector('body[data-fps]', { timeout: 20000 }); console.log(m, await p.textContent('#speedOut')); }
await e.close();
