// L-1 사진: 로그인 단추(여러 폭)·로그인 창·합치기 창·내 계정 메뉴·권유 알림 — 가짜 Supabase 로(진짜 서버에 안 감)
// 사용: node tools/shot-login.mjs 폴더 [light|dark]
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import { startServer } from './serve.mjs';
const out = process.argv[2] || 'shots-login', theme = process.argv[3] || 'light';
mkdirSync(out, { recursive: true });
const PORT = 5185, base = `http://127.0.0.1:${PORT}/`, SB = 'https://fake-sb.test';
const b64u = o => Buffer.from(JSON.stringify(o)).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const JWT = 'h.' + b64u({ sub: '00000000-0000-0000-0000-0000000000a1', email: 'kim@test.kr', user_metadata: { full_name: '김코딩' } }) + '.s';
const seed = done => ({ app: 'coding-lab', v: 2, name: '', done: { py: done }, drafts: {}, last: {}, review: {}, rdrafts: {}, rday: { day: '', n: 0 }, free: {} });
const server = await startServer(PORT), browser = await chromium.launch({ channel: 'msedge' });
async function open(size, { local, row } = {}) {
  const ctx = await browser.newContext({ viewport: size });
  await ctx.addInitScript(([t, l]) => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-cards-auto', '0'); localStorage.setItem('coding-lab-3d', 'off'); localStorage.setItem('coding-lab-theme', t);
    if (l && !sessionStorage.getItem('s')) { sessionStorage.setItem('s', '1'); localStorage.setItem('coding-lab-v2', JSON.stringify(l)); } }, [theme, local || null]);
  const sv = { row: row || null };
  await ctx.route('**/api/auth-config', r => r.fulfill({ contentType: 'application/json', body: JSON.stringify({ ok: true, url: SB, key: 'pk' }) }));
  await ctx.route(SB + '/**', async route => {
    const req = route.request(), u = new URL(req.url()), m = req.method(), json = (st, b) => route.fulfill({ status: st, contentType: 'application/json', body: JSON.stringify(b) });
    if (u.pathname === '/auth/v1/authorize') return route.fulfill({ status: 302, headers: { location: u.searchParams.get('redirect_to') + '#access_token=' + JWT + '&refresh_token=r&expires_in=3600' } });
    if (m === 'GET') return json(200, sv.row ? [sv.row] : []);
    if (m === 'POST') { sv.row = { data: JSON.parse(req.postData()).data, rev: 1 }; return json(201, [sv.row]); }
    if (m === 'PATCH') { const b = JSON.parse(req.postData()); sv.row = { data: b.data, rev: b.rev }; return json(200, [sv.row]); }
    return route.fulfill({ status: 204 });
  });
  const page = await ctx.newPage(); await page.goto(base, { waitUntil: 'load' }); await page.waitForSelector('#acctBtn:not([hidden])');
  return { page, ctx };
}
const signIn = async page => { await page.click('#acctBtn'); await page.waitForSelector('#loginPanel[open]'); await Promise.all([page.waitForURL(u => !String(u).includes('access_token') && !String(u).includes('fake-sb')), page.click('#loginGoogle')]); };
const header = async (page, name) => page.screenshot({ path: `${out}/${theme}-${name}.png`, clip: { x: 0, y: 0, width: page.viewportSize().width, height: 90 } });

for (const w of [1440, 1280, 1024, 768, 390]) { const { page, ctx } = await open({ width: w, height: 800 }); await header(page, `1-button-${w}`); await ctx.close(); }
{ const { page, ctx } = await open({ width: 1280, height: 800 }); await page.click('#acctBtn'); await page.waitForSelector('#loginPanel[open]'); await page.screenshot({ path: `${out}/${theme}-2-login.png` }); await ctx.close(); }
{ const { page, ctx } = await open({ width: 1280, height: 800 }, { local: seed({ 'py-u1-03': 3, 'py-u2-01': 1 }), row: { data: seed({ 'py-u1-01': 1, 'py-u1-02': 2, 'py-u1-03': 1 }), rev: 3 } });
  await signIn(page); await page.waitForSelector('#syncPanel[open]'); await page.screenshot({ path: `${out}/${theme}-3-merge.png` });
  await page.click('#syMerge'); await page.waitForSelector('#syncToast:not([hidden])'); await page.waitForTimeout(300); await page.screenshot({ path: `${out}/${theme}-4-merged.png` });
  await page.click('#acctBtn'); await page.waitForSelector('#acctMenu:not([hidden])'); await page.screenshot({ path: `${out}/${theme}-5-menu.png`, clip: { x: 680, y: 0, width: 600, height: 300 } });
  await ctx.close(); }
{ const { page, ctx } = await open({ width: 390, height: 800 }, { local: seed({ 'py-u1-01': 1 }) }); await signIn(page); await page.waitForTimeout(800); await page.click('#acctBtn'); await page.waitForSelector('#acctMenu:not([hidden])'); await page.screenshot({ path: `${out}/${theme}-6-phone-menu.png` }); await ctx.close(); }
await browser.close(); server.close(); console.log('ok');
