// 언어별 실습·한 줄씩 보기 화면 찍기: node tools/shot-lang.mjs <r|c> [주소] → tests/out/lang-<언어>-*.png
import { chromium } from 'playwright-core';
const lang = process.argv[2] || 'r';
const base = process.argv[3] || 'http://127.0.0.1:5173/';
const CODE = {
  r: 'scores <- c(70, 85, 90)\ntotal <- 0\nfor (s in scores) {\n  total <- total + s\n}\nhalf <- function(v) {\n  v / 2\n}\ncat("합계", total, "\\n")\ncat("반", half(total), "\\n")',
  c: '#include <stdio.h>\n\nint main() {\n  int total = 0;\n  for (int i = 1; i <= 3; i++) {\n    total += i;\n  }\n  printf("합계 %d\\n", total);\n  return 0;\n}'
};
const browser = await chromium.launch({ executablePath: process.env.LOCALAPPDATA + '/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-win64/chrome-headless-shell.exe' });
for (const [name, vp] of [['pc', { width: 1280, height: 900 }], ['phone', { width: 390, height: 844 }]]) {
  const ctx = await browser.newContext({ viewport: vp });
  await ctx.addInitScript(() => localStorage.setItem('coding-lab-tour', '1'));
  const page = await ctx.newPage();
  await page.goto(base + '#work', { waitUntil: 'load' });
  await page.selectOption('#langSel', lang);
  await page.waitForFunction(() => document.getElementById('runBtn').dataset.ready === '1', null, { timeout: 120000 });
  await page.screenshot({ path: `tests/out/lang-${lang}-${name}-work.png` });
  await page.fill('#editor', CODE[lang]);
  await page.click('#runBtn');
  await page.waitForFunction(() => ['실행 완료', '실행 오류'].includes(document.getElementById('runState').textContent), null, { timeout: 60000 });
  await page.screenshot({ path: `tests/out/lang-${lang}-${name}-run.png`, fullPage: name === 'phone' });
  if (!(await page.isDisabled('#stepBtn'))) {
    await page.click('#stepBtn');
    await page.waitForTimeout(1500);
    for (let i = 0; i < 5; i++) await page.click('#stepNext').catch(() => {});
    await page.waitForTimeout(300);
    await page.screenshot({ path: `tests/out/lang-${lang}-${name}-step.png`, fullPage: name === 'phone' });
  }
  await ctx.close();
}
await browser.close();
