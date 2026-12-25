// 오류·용어 사전(C-5) R·C·MATLAB 사진: 언어마다 오류 칸·이상 칸·용어 칸, R·C 실행 오류의 「사전에서 자세히」, 밑줄 말풍선.
// 사용: node tools/shot-dict-langs.mjs <폴더>
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const out = process.argv[2], s = await startServer(5188), url = 'http://127.0.0.1:5188/#work';
const b = await chromium.launch({ channel: 'msedge' });
const BAD = { r: 'nums <- c(3, 5, 8)\ncat(sum(numz), "\\n")', c: 'int a = 3\nprintf("%d\\n", a);' };
const TERM = { r: '벡터', c: '배열', m: '행렬' };
async function shot(lang, play, theme = 'light') {
  const name = `${lang}-${play}${theme === 'dark' ? '-dark' : ''}`;
  const c = await b.newContext({ viewport: { width: 1366, height: 800 } });
  await c.addInitScript(t => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-cards-auto', '0'); localStorage.setItem('coding-lab-theme', t); localStorage.setItem('coding-lab-3d', 'off'); }, theme);
  const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', name, String(e)));
  await p.goto(url); await p.selectOption('#langSel', lang);
  if (lang !== 'm') await p.waitForFunction(() => document.getElementById('runBtn').dataset.ready === '1', null, { timeout: 120000 });
  await p.waitForSelector('#dictBtn:not([hidden])'); await p.waitForTimeout(500);
  if (play === 'run') {
    await p.fill('#editor', BAD[lang]);
    await p.click('#runBtn'); await p.waitForSelector('#dictJump', { timeout: 90000 }); await p.locator('#errBox').scrollIntoViewIfNeeded();
  } else if (play === 'tip') {
    await p.waitForSelector('#guide .dc-term'); await p.locator('#guide .dc-term').first().hover();
  } else {
    await p.click('#dictBtn'); await p.waitForSelector('#dictPanel[open] .dc-item');
    if (play === 'err') await p.click('#dictList .dc-item >> nth=3');
    if (play === 'odd') { await p.click('#dictPanel .dc-tab[data-tab="odd"]'); await p.click('#dictList .dc-item >> nth=1'); }
    if (play === 'term') { await p.click('#dictPanel .dc-tab[data-tab="terms"]'); await p.fill('#dictSearch', TERM[lang]); await p.click('#dictList .dc-item >> nth=0'); }
  }
  await p.waitForTimeout(600);
  await p.screenshot({ path: `${out}/${name}.png` }); console.log(name); await c.close();
}
try {
  for (const lang of ['r', 'c', 'm']) for (const play of ['err', 'odd', 'term', 'tip']) await shot(lang, play);
  await shot('r', 'run'); await shot('c', 'run'); await shot('m', 'term', 'dark');
} finally { await b.close(); s.close(); }
