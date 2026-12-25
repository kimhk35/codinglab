// 로그인 단추를 넣은 뒤 폭마다 쪽이 옆으로 넘치는지(로그인 전·후) 잰다
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';
const SB = 'https://fake-sb.test', b64u = o => Buffer.from(JSON.stringify(o)).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const sess = { access: 'h.' + b64u({ sub: 'u1', email: 'k@t.kr', user_metadata: { full_name: '김코딩' } }) + '.s', refresh: 'r', exp: Date.now() + 36e5, user: { id: 'u1', email: 'k@t.kr', name: '김코딩' } };
const s = await startServer(5184), b = await chromium.launch({ channel: 'msedge' });
for (const login of [false, true]) for (const w of [360, 390, 480, 560, 768, 1024, 1200, 1280, 1366, 1440]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 700 } });
  await ctx.addInitScript(([l, ss]) => { localStorage.setItem('coding-lab-tour', '1'); localStorage.setItem('coding-lab-3d', 'off'); localStorage.setItem('coding-lab-cards-auto', '0'); if (l) localStorage.setItem('coding-lab-auth', JSON.stringify(ss)); }, [login, sess]);
  await ctx.route('**/api/auth-config', r => r.fulfill({ contentType: 'application/json', body: JSON.stringify({ ok: true, url: SB, key: 'pk' }) }));
  await ctx.route(SB + '/**', r => r.fulfill({ status: 200, contentType: 'application/json', body: '[]' }));
  for (const hash of ['', '#work']) {
    const p = await ctx.newPage(); await p.goto('http://127.0.0.1:5184/' + hash); await p.waitForSelector('#acctBtn:not([hidden])'); await p.waitForTimeout(300);
    const r = await p.evaluate(() => { const a = document.getElementById('acctBtn').getBoundingClientRect(), n = document.getElementById('netBadge'); return { over: document.documentElement.scrollWidth - innerWidth, btnRight: Math.round(a.right), netRight: n.hidden ? 0 : Math.round(n.getBoundingClientRect().right) }; });
    if (r.over > 0 || r.btnRight > w || r.netRight > w) console.log('넘침', login ? '로그인' : '로그아웃', w, hash || '#home', JSON.stringify(r));
    await p.close();
  }
  await ctx.close();
}
await b.close(); s.close(); console.log('재기 끝');
