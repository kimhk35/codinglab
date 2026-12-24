// 오류·용어 사전(C-5) 사진: 오류 칸·용어 칸·찾기(밝게·어둡게), 실행 오류의 「사전에서 자세히」, 안내 글 밑줄 말풍선, 3D 사전 방, 좁은 화면.
// 사용: node tools/shot-dict.mjs <폴더>
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const out = process.argv[2], s = await startServer(5189), url = 'http://127.0.0.1:5189/#work';
const b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] });
// play: 'err'(IndexError 칸) · 'term'(리스트 칸) · 'odd' · 'search' · 'run'(실행 오류 칸) · 'tip'(밑줄 말풍선)
async function shot(name, { theme = 'light', mode = 'off', w = 1366, h = 800, play = 'err' } = {}) {
  const c = await b.newContext({ viewport: { width: w, height: h } });
  await c.addInitScript(([t, m]) => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-cards-auto', '0'); localStorage.setItem('coding-lab-theme', t); localStorage.setItem('coding-lab-3d', m); }, [theme, mode]);
  const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', name, String(e)));
  await p.goto(url); await p.waitForFunction(() => document.getElementById('runBtn').dataset.ready === '1', null, { timeout: 90000 });
  await p.waitForTimeout(mode === 'off' ? 300 : 3000);
  if (play === 'run' || play === 'tip') {
    if (play === 'run') {
      await p.fill('#editor', 'nums = [3, 5, 8]\nfor i in range(4):\n    print(nums[i])'); await p.click('#runBtn');
      await p.waitForSelector('#dictJump', { timeout: 60000 }); await p.locator('#errBox').scrollIntoViewIfNeeded();
    } else {
      await p.click('#mapBtn'); await p.waitForTimeout(300); await p.click('#unitMap [data-lesson="py-u5-01"]'); await p.waitForSelector('#guide .dc-term');
      await p.locator('#guide .dc-term').first().hover();
    }
  } else {
    await p.click(w <= 480 ? '#guide .dc-meta' : '#dictBtn'); await p.waitForTimeout(mode === 'off' ? 400 : 1800);
    const sc = mode === 'off' ? '#dictPanel' : '.sheet3d';
    if (play === 'err') await p.click(`${sc} .dc-item[data-id="e-index"]`);
    if (play === 'term') { await p.click(`${sc} .dc-tab[data-tab="terms"]`); await p.click(`${sc} .dc-item[data-id="t-list"]`); }
    if (play === 'odd') { await p.click(`${sc} .dc-tab[data-tab="odd"]`); await p.click(`${sc} .dc-item[data-id="o-reset-sum"]`); }
    if (play === 'search') { await p.fill('#dictSearch', '반복'); await p.click(`${sc} .dc-item >> nth=0`); }
  }
  await p.waitForTimeout(mode === 'off' ? 500 : 1600);
  await p.screenshot({ path: `${out}/${name}.png` }); console.log(name); await c.close();
}
await shot('flat-err');
await shot('flat-term', { play: 'term' });
await shot('flat-odd', { play: 'odd' });
await shot('flat-search', { play: 'search' });
await shot('dark-err', { theme: 'dark' });
await shot('dark-term', { theme: 'dark', play: 'term' });
await shot('run-error', { play: 'run' });
await shot('tip', { play: 'tip' });
await shot('room-3d', { mode: 'full' });
await shot('room-3d-term', { mode: 'full', play: 'term' });
await shot('phone', { w: 390, h: 844 });
await shot('phone-term', { w: 390, h: 844, play: 'term' });
await b.close(); s.close();
