// Q-3 ④ 사진: 3D 실습 화면 조작대의 「가」 단추와 그 위에 뜬 글자·읽기 설정 상자.
// 사용: node tools/shot-view3d.mjs <폴더>
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const out = process.argv[2], PORT = 5191;
const s = await startServer(PORT), b = await chromium.launch({ channel: 'msedge', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const ready = p => p.waitForFunction(() => (document.getElementById('runBtn')?.dataset.ready === '1' || document.body.classList.contains('mode-self')), null, { timeout: 90000 });
for (const theme of ['light', 'dark']) {
  const c = await b.newContext({ viewport: { width: 1440, height: 900 } });
  await c.addInitScript(t => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-3d', 'full'); localStorage.setItem('coding-lab-theme', t); localStorage.setItem('coding-lab-cards-auto', '0'); localStorage.setItem('coding-lab-night', '0'); }, theme);
  const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', String(e)));
  await p.goto(`http://127.0.0.1:${PORT}/#work`); await ready(p); await p.waitForTimeout(2500);
  console.log(theme, 'work-3d:', await p.evaluate(() => document.querySelector('.work-3d') ? 'yes' : 'no'), '가 보임:', await p.isVisible('#viewSet3dBtn'));
  if (theme === 'light') await p.screenshot({ path: `${out}/3d-key.png` });
  await p.click('#viewSet3dBtn'); await p.waitForTimeout(400);
  console.log('상자 보임:', await p.isVisible('#viewSetBox'));
  await p.screenshot({ path: `${out}/3d-open-${theme}.png` });
  await p.selectOption('#viewCode', '2'); await p.waitForTimeout(300);
  await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  console.log('닫힘·제자리:', await p.isHidden('#viewSetBox'), await p.evaluate(() => document.getElementById('viewSetBox').parentElement.className));
  if (theme === 'light') await p.screenshot({ path: `${out}/3d-after.png` });
  await c.close();
}
console.log('ok'); await b.close(); s.close();
