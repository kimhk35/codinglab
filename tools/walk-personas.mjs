// Q-1 학생 네 명 따라가기 사진: ① 코딩 처음 중1(첫 방문·사용법·첫 실습·틀림·힌트) ② 수학 좋아하는 중3(수학 과정·도전 문제)
// ③ 선생님(확인 화면·진도 내보내기·사용법) ④ 휴대폰만 있는 학생(첫 화면→실습→실행→결과). 사진 이름 앞 번호 = 순서.
// 사용: node tools/walk-personas.mjs <폴더>
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const out = process.argv[2], PORT = 5197;
const s = await startServer(PORT), b = await chromium.launch({ channel: 'msedge' });
const log = [];
const ready = p => p.waitForFunction(() => (document.getElementById('runBtn')?.dataset.ready === '1' || document.body.classList.contains('mode-self')), null, { timeout: 90000 });
async function ctx(o = {}) {
  const c = await b.newContext({ viewport: { width: o.w || 1366, height: o.h || 768 }, isMobile: !!o.mobile, hasTouch: !!o.mobile });
  await c.addInitScript(o => { localStorage.setItem('coding-lab-3d', o.d3 || 'off'); localStorage.setItem('coding-lab-theme', 'light'); localStorage.setItem('coding-lab-night', '0');
    if (o.tourSeen) localStorage.setItem('coding-lab-tour', '1'); }, o);
  const p = await c.newPage(); p.on('pageerror', e => log.push('ERR ' + e)); p.on('console', m => { if (m.type() === 'error') log.push('console ' + m.text()); });
  return p;
}
const shot = async (p, n) => { await p.waitForTimeout(450); await p.screenshot({ path: `${out}/${n}.png` }); };
const tryClick = async (p, sel) => { try { await p.click(sel, { timeout: 3000 }); return true; } catch { log.push('못 누름 ' + sel); return false; } };

// ① 중1: 처음 방문(사용법 연습이 뜨는지)
let p = await ctx();
await p.goto(`http://127.0.0.1:${PORT}/`); await shot(p, 'a01-첫방문');
await tryClick(p, '#tourYes'); await p.waitForTimeout(2500); await shot(p, 'a02-사용법 1단계');
await p.evaluate(() => localStorage.setItem('coding-lab-tour', '1')); await p.goto(`http://127.0.0.1:${PORT}/`); await p.waitForTimeout(800); await shot(p, 'a03-첫화면(연습 뒤)');
await tryClick(p, '#startBtn'); await ready(p); await p.waitForTimeout(600); if (await p.locator("#conceptPanel[open]").count()) await p.keyboard.press("Escape"); await p.waitForTimeout(800); await shot(p, 'a04-첫 실습(카드 창)'); await p.keyboard.press('Escape'); await shot(p, 'a04b-첫 실습');
// 틀린 코드(따옴표 빠짐) 실행
await p.fill('#editor', 'print(안녕하세요!)'); await p.click('#runBtn'); await p.waitForTimeout(4000); await shot(p, 'a05-오류');
await p.fill('#editor', 'print("안녕")'); await p.click('#runBtn'); await p.waitForTimeout(3000); await shot(p, 'a06-틀린 결과');
await tryClick(p, '.hint-btn, #hintBtn, button:has-text("힌트 보기")'); await shot(p, 'a07-힌트');
await p.context().close();

// ② 중3: 수학 과정·도전 문제
p = await ctx({ tourSeen: true });
await p.goto(`http://127.0.0.1:${PORT}/#work`); await ready(p); await p.waitForTimeout(600); if (await p.locator("#conceptPanel[open]").count()) await p.keyboard.press("Escape");
await tryClick(p, '#partStop'); await p.waitForTimeout(1200); await shot(p, 'b01-수학 과정');
await tryClick(p, '#mapBtn'); await p.waitForTimeout(600); await shot(p, 'b02-학습 지도 수학');
await p.keyboard.press('Escape');
await tryClick(p, '#partStop'); await p.waitForTimeout(800); await tryClick(p, '#plusStop'); await p.waitForTimeout(1200); await shot(p, 'b03-도전 실습');
await p.context().close();

// ③ 선생님: 확인 화면·배지·내보내기
p = await ctx({ tourSeen: true });
await p.goto(`http://127.0.0.1:${PORT}/#work`); await ready(p); await p.waitForTimeout(600); if (await p.locator("#conceptPanel[open]").count()) await p.keyboard.press("Escape");
await tryClick(p, '#checkBtn'); await shot(p, 'c01-확인 화면');
await p.keyboard.press('Escape'); await tryClick(p, '#helpBtn, button:has-text("사용법")'); await shot(p, 'c02-사용법');
await p.context().close();

// ④ 휴대폰
p = await ctx({ w: 390, h: 844, mobile: true });
await p.goto(`http://127.0.0.1:${PORT}/`); await shot(p, 'd01-폰 첫화면');
await tryClick(p, '#tourNo'); await p.waitForTimeout(500); await shot(p, 'd02-폰 건너뛰기 뒤');
await tryClick(p, '#startBtn'); await ready(p); await p.waitForTimeout(600); if (await p.locator("#conceptPanel[open]").count()) await p.keyboard.press("Escape"); await shot(p, 'd03-폰 실습');
await p.evaluate(() => document.getElementById('editor').scrollIntoView()); await shot(p, 'd04-폰 편집기');
await p.fill('#editor', 'print("안녕하세요!")'); await p.click('#runBtn'); await p.waitForTimeout(4000);
await p.evaluate(() => document.getElementById('out').scrollIntoView({ block: 'center' })); await shot(p, 'd05-폰 결과');
await p.screenshot({ path: `${out}/d06-폰 전체.png`, fullPage: true });
await p.context().close();
console.log(log.join('\n') || '오류 없음');
await b.close(); s.close();
