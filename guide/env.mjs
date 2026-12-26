// 설명서 사진·영상 공용 도구: 미리보기 서버 + 브라우저 + 가짜 로그인·가짜 반(진짜 학생 정보 없음) + 번호 동그라미
import { chromium } from 'playwright-core';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { mkdirSync } from 'node:fs';
import { startServer } from '../tools/serve.mjs';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const IMG = join(ROOT, 'site', 'guide', 'img');
const EXE = join(process.env.LOCALAPPDATA, 'ms-playwright', 'chromium_headless_shell-1248', 'chrome-headless-shell-win64', 'chrome-headless-shell.exe');
const SB = 'https://fake-sb.test';
const b64u = o => Buffer.from(JSON.stringify(o)).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const jwt = name => 'h.' + b64u({ sub: 'me', email: 'guide@test.kr', exp: Math.floor(Date.now() / 1000) + 3600, user_metadata: { full_name: name } }) + '.s';
const day = n => { const d = new Date(Date.now() + n * 864e5); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

// 가짜 반: 선생님 반 하나(학생 12명), 학생으로 들어간 반 하나(과제 2개)
export const CLASS = { id: 'k1', name: '2학년 3반 파이썬', lang: 'py', teacher: '김선생', code: 'K7QX2M', n: 12 };
const PY = (await import('../site/js/courses/py.js')).default, RC = (await import('../site/js/courses/r.js')).default;
const ids = PY.lessons.map(l => l.id), rids = RC.lessons.map(l => l.id);
const names = ['1번 강○○', '2번 김○○', '3번 박○○', '4번 서○○', '5번 이○○', '6번 정○○', '7번 조○○', '8번 최○○', '9번 한○○', '10번 홍○○', '11번 윤○○', '12번 임○○'];
const reach = [100, 74, 41, 63, 12, 55, 48, 30, 80, 22, 66, 35];
export const STUDENTS = names.map((name, k) => {
  const done = {}, stars = {}, miss = {};
  ids.slice(0, reach[k]).forEach((id, j) => { done[id] = 1; stars[id] = 1 + (j + k) % 3; });
  if (k % 3 === 1) miss[ids[reach[k]]] = 4 + (k % 3); if (k % 2) miss['py-u3-04'] = 3 + (k % 4);
  return { name, seen: k === 4 ? new Date(Date.now() - 6 * 864e5).toISOString() : new Date(Date.now() - k * 7 * 60000).toISOString(), done, stars, quiz: { u1: { s: 2, r: 6 + k % 6, n: 12 } }, miss, daily: [] };
});
export const ASSIGNS = [
  { id: 'a1', class_id: 'k1', title: '3단원 조건 복습', due: day(2), lang: 'py', cls: '방과후 코딩반', teacher: '이선생', items: [{ k: 'lesson', id: 'py-u3-01' }, { k: 'lesson', id: 'py-u3-04' }, { k: 'puzzle', unit: 'u3' }, { k: 'bug', unit: 'u3' }] },
  { id: 'a2', class_id: 'k1', title: '1단원 첫 과제', due: day(-1), lang: 'py', cls: '방과후 코딩반', teacher: '이선생', items: [{ k: 'lesson', id: 'py-u1-01' }, { k: 'lesson', id: 'py-u1-02' }] },
];

// 학생 진도 씨앗: 기본 과정 Python n개를 푼 사람(별·퀴즈·배지 조금)
export function seedProgress({ py = 24, r = 0, name = '' } = {}) {
  const done = { py: {}, r: {} }, stars = { py: {} };
  ids.slice(0, py).forEach((id, j) => { done.py[id] = Date.now() - (py - j) * 36e5; stars.py[id] = 1 + (j % 3); });
  rids.slice(0, r).forEach(id => { done.r[id] = Date.now(); });
  return { app: 'coding-lab', v: 2, name, done, stars, drafts: {}, last: { py: ids[py] || ids[0] }, review: {}, rdrafts: {}, rday: { day: '', n: 0 }, free: {},
    quiz: { py: { u1: { s: 3, r: 12, n: 12 }, u2: { s: 2, r: 10, n: 12 } } }, cards: { py: { u1: 1, u2: 1, u3: 1 } },
    stats: { runs: 140, steps: 22, days: [day(-3), day(-2), day(-1), day(0)] }, badges: { first: Date.now(), run1: Date.now(), unit1: Date.now(), loop: Date.now() } };
}

let server = null, browser = null;
export async function start(port = 5188) {
  server = await startServer(port);
  browser = await chromium.launch({ executablePath: EXE });
  mkdirSync(IMG, { recursive: true });
  return `http://127.0.0.1:${port}/`;
}
export async function stop() { await browser?.close(); await new Promise(r => server ? server.close(r) : r()); }

// 새 창: opts = { w, h, scale, dark, three:'off'|'full', tour:false, cards:false, seed, login:'학생 이름'|'선생 이름'|null, ai:true, video:{dir,size} }
export async function newPage(base, opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: opts.w || 1280, height: opts.h || 800 }, deviceScaleFactor: opts.scale ?? 1.5,
    ...(opts.video ? { recordVideo: opts.video } : {}) });
  await ctx.addInitScript(o => {
    try {
      if (!o.tour) localStorage.setItem('coding-lab-tour', '1');
      if (!o.cards) localStorage.setItem('coding-lab-cards-auto', '0');
      localStorage.setItem('coding-lab-3d', o.three || 'off');
      localStorage.setItem('coding-lab-night', '0');
      if (o.dark) localStorage.setItem('coding-lab-theme', 'dark'); else localStorage.setItem('coding-lab-theme', 'light');
      if (o.seed && !sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('coding-lab-v2', JSON.stringify(o.seed)); }
    } catch { /* 무시 */ }
  }, { tour: opts.tour, cards: opts.cards, three: opts.three, dark: opts.dark, seed: opts.seed || null });
  // 로그인 서버(가짜): auth-config 를 켜면 로그인 단추가 보인다
  await ctx.route('**/api/auth-config', r => r.fulfill({ contentType: 'application/json', body: JSON.stringify({ ok: true, url: SB, key: 'pk' }) }));
  const who = opts.login || '김코딩';
  await ctx.route(SB + '/**', async route => {
    const req = route.request(), u = new URL(req.url()), m = req.method(), j = b => route.fulfill({ contentType: 'application/json', body: JSON.stringify(b) });
    if (u.pathname === '/auth/v1/authorize') return route.fulfill({ status: 302, headers: { location: u.searchParams.get('redirect_to') + '#access_token=' + jwt(who) + '&refresh_token=rt&expires_in=3600' } });
    if (u.pathname === '/auth/v1/logout') return route.fulfill({ status: 204 });
    if (u.pathname.includes('my_classes')) return j({ teach: opts.teacher ? [CLASS] : [], learn: [{ ...CLASS, id: 'k2', name: '방과후 코딩반', teacher: '이선생', display: '7번 김민준' }] });
    if (u.pathname.includes('my_assignments')) return j(ASSIGNS);
    if (u.pathname === '/rest/v1/codinglab_assignments') return m === 'GET' ? j(ASSIGNS) : route.fulfill({ status: m === 'DELETE' ? 204 : 201, body: '' });
    if (u.pathname.includes('class_progress')) return j({ ok: true, lang: 'py', students: STUDENTS });
    if (u.pathname.includes('class_peek')) return j({ name: '방과후 코딩반', lang: 'py', teacher: '이선생', n: 23 });
    if (u.pathname.includes('class_join')) return j({ ok: true, id: 'k2', again: false });
    if (u.pathname.includes('class_create')) return j({ ok: true, id: 'k1', code: 'K7QX2M' });
    if (u.pathname.includes('class_newcode')) return j({ ok: true, code: 'PQ3R9T' });
    if (u.pathname === '/rest/v1/codinglab_members') return m === 'GET' ? j(names.slice(0, 12).map(display_name => ({ display_name }))) : route.fulfill({ status: 204 });
    if (u.pathname === '/rest/v1/codinglab_progress') return m === 'GET' ? j([]) : j([{ data: {}, rev: 1 }]);
    return route.fulfill({ status: 404 });
  });
  // AI 선생님(가짜 대답, 돈 안 듦)
  if (opts.ai !== false) await ctx.route('**/api/ai-teacher', async route => {
    const b = JSON.parse(route.request().postData() || '{}');
    const text = b.mode === 'check' ? null : (b.mode === 'why' ? '결과에 10이 나온 까닭은 range(1, 5)가 1, 2, 3, 4까지만 돌기 때문이에요. 5까지 더하려면 끝 숫자를 어떻게 바꾸면 될까요?' : '반복이 몇 번 도는지 먼저 세어 볼까요? range 의 끝 숫자는 들어가지 않아요.');
    await route.fulfill({ contentType: 'application/json', body: JSON.stringify(b.mode === 'check' ? { ok: true } : { ok: true, text, left: 8, hidden: false }) });
  });
  const page = await ctx.newPage(); page.errs = [];
  page.on('pageerror', e => page.errs.push(e.message));
  return page;
}

// 로그인(가짜 Google): 로그인 단추 → 창 → Google
export async function signIn(page) {
  await page.waitForSelector('#acctBtn:not([hidden])');
  await page.click('#acctBtn'); await page.waitForSelector('#loginPanel[open]');
  await Promise.all([page.waitForURL(u => !String(u).includes('access_token') && !String(u).includes('fake-sb')), page.click('#loginGoogle')]);
  await page.waitForFunction(() => document.getElementById('acctBtn')?.classList.contains('in'));
}

// 사진 속 번호 동그라미: marks = [[선택자, '1', 'tl'|'tr'|'l'|'r'|'c'], …] (기본 왼쪽 위), box=true 면 테두리도
export async function mark(page, marks, { box = true } = {}) {
  await page.evaluate(({ marks, box }) => {
    document.querySelectorAll('.gd-mark').forEach(x => x.remove());
    const N = ['', '①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨'];
    for (const [sel, n, at = 'tl'] of marks) {
      const el = document.querySelector(sel); if (!el) { console.warn('mark: 없음 ' + sel); continue; }
      const r = el.getBoundingClientRect(); if (!r.width) continue;
      if (box) { const o = document.createElement('div'); o.className = 'gd-mark'; Object.assign(o.style, { position: 'fixed', left: r.left - 3 + 'px', top: r.top - 3 + 'px', width: r.width + 6 + 'px', height: r.height + 6 + 'px', border: '3px solid #e8862e', borderRadius: '8px', zIndex: 2147483646, pointerEvents: 'none', boxShadow: '0 0 0 2px #fff8' }); document.body.appendChild(o); }
      const c = document.createElement('div'); c.className = 'gd-mark'; c.textContent = n;
      const x = at.includes('r') ? r.right - 14 : at === 'c' ? r.left + r.width / 2 - 15 : r.left - 16, y = at === 'l' || at === 'r' || at === 'c' ? r.top + r.height / 2 - 15 : r.top - 16;
      Object.assign(c.style, { position: 'fixed', left: Math.max(2, x) + 'px', top: Math.max(2, y) + 'px', width: '30px', height: '30px', borderRadius: '50%', background: '#e8862e', color: '#fff', font: '800 17px/30px "Malgun Gothic",sans-serif', textAlign: 'center', zIndex: 2147483647, pointerEvents: 'none', boxShadow: '0 2px 6px #0006', border: '2px solid #fff' });
      document.body.appendChild(c);
    }
  }, { marks, box });
}
export const unmark = page => page.evaluate(() => document.querySelectorAll('.gd-mark').forEach(x => x.remove()));

// 사진 찍기: 이름.jpg (clip = 선택자이면 그 부분만, pad 여백)
export async function shot(page, name, { clip = null, pad = 12, full = false } = {}) {
  await page.waitForTimeout(250);
  const o = { path: join(IMG, name + '.jpg'), type: 'jpeg', quality: 84, fullPage: full };
  if (clip) {
    const r = await page.evaluate(([s, p]) => { const els = s.split(',').map(x => document.querySelector(x.trim())).filter(Boolean); if (!els.length) return null;
      const rs = els.map(e => e.getBoundingClientRect()); const l = Math.min(...rs.map(r => r.left)), t = Math.min(...rs.map(r => r.top)), rr = Math.max(...rs.map(r => r.right)), b = Math.max(...rs.map(r => r.bottom));
      return { x: Math.max(0, l - p), y: Math.max(0, t - p), width: Math.min(innerWidth, rr + p) - Math.max(0, l - p), height: Math.min(innerHeight, b + p) - Math.max(0, t - p) }; }, [clip, pad]);
    if (!r) throw new Error('사진 범위 없음: ' + clip);
    o.clip = r;
  }
  await page.screenshot(o);
  return name;
}
