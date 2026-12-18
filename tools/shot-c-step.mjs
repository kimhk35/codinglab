// C 한 줄씩 보기 사진(3D 켬·끔). 사용: node tools/shot-c-step.mjs <폴더> [가로x세로]
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const [,, out, size = '1366x768'] = process.argv, [width, height] = size.split('x').map(Number);
const CODE = '#include <stdio.h>\n\nstruct Item {\n  char name[10];\n  int count;\n};\n\nint twice(int x) {\n  return x * 2;\n}\n\nint main() {\n  int a[4] = {3, 5, 2, 7};\n  struct Item it = {"pen", 0};\n  int i;\n  for (i = 0; i < 4; i++) {\n    if (a[i] > 4) {\n      it.count = it.count + twice(a[i]);\n    }\n  }\n  printf("%s %d\\n", it.name, it.count);\n  return 0;\n}';
const s = await startServer(5198), b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] });
for (const mode of ['full', 'off']) {
  const c = await b.newContext({ viewport: { width, height } });
  await c.addInitScript(m => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-3d', m); localStorage.setItem('coding-lab-lang', 'c'); }, mode);
  const p = await c.newPage(); p.setDefaultTimeout(20000);
  p.on('pageerror', e => console.log('ERR', e.stack));
  try {
    await p.goto('http://127.0.0.1:5198/#work'); await p.waitForTimeout(3500);
    if (await p.$eval('#langSel', e => e.value) !== 'c') { await p.selectOption('#langSel', 'c'); await p.waitForTimeout(1500); }
    await p.fill('#editor', CODE); await p.click('#stepBtn'); await p.waitForSelector('#stepPanel:not([hidden])');
    for (let i = 0; i < 9; i++) await p.click('#stepNext');
    await p.waitForTimeout(1500); await p.screenshot({ path: `${out}/c-${mode}-1.png` });
    for (let i = 0; i < 2; i++) await p.click('#stepNext');
    await p.waitForTimeout(1500); await p.screenshot({ path: `${out}/c-${mode}-2.png` });
    if (mode === 'off') { await p.$eval('#stepPanel', e => e.scrollIntoView()); await p.waitForTimeout(300); await p.screenshot({ path: `${out}/c-${mode}-3.png`, fullPage: true }); }
  } catch (e) { console.log('멈춤', e.message.slice(0, 400)); await p.screenshot({ path: `${out}/c-${mode}-err.png` }); }
  await c.close();
}
await b.close(); s.close();
