// 어디서나 이어 하기(L-1): Google 로그인(골라서) + 진도 자동 저장·합치기. 라이브러리 없이 Supabase 주소로 직접 부른다.
// 로그인 안 해도 모든 기능이 그대로다. 설정(글자 크기·밝기·3D)은 컴퓨터마다 따로라 올리지 않는다(다른 localStorage 칸).
import { merge3, summarize, isBlank, same } from './sync-merge.js';

const K = { auth: 'coding-lab-auth', cfg: 'coding-lab-auth-cfg', base: 'coding-lab-sync-base', meta: 'coding-lab-sync', nudge: 'coding-lab-login-nudge', back: 'coding-lab-login-back' };
const TABLE = 'codinglab_progress';
const WAIT = 4000, MAX_WAIT = 20000, PULL_GAP = 60000;
const ls = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } },
  del(k) { try { localStorage.removeItem(k); } catch { /* 무시 */ } }
};

// JWT 가운데 토막 읽기(한글 이름이 깨지지 않게 바이트로)
export function readJwt(t) {
  try {
    const p = String(t).split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const bin = atob(p + '='.repeat((4 - p.length % 4) % 4));
    return JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0))));
  } catch { return null; }
}
// 로그인에서 돌아온 주소(#access_token=…)를 세션으로. 오류면 { error }
export function parseCallback(hash, now = Date.now()) {
  const h = new URLSearchParams(String(hash || '').replace(/^#/, ''));
  if (h.get('error')) return { error: h.get('error_description') || h.get('error') };
  const access = h.get('access_token'), refresh = h.get('refresh_token');
  if (!access || !refresh) return null;
  return sessionFrom({ access_token: access, refresh_token: refresh, expires_in: Number(h.get('expires_in') || 3600) }, now);
}
function sessionFrom(t, now = Date.now()) {
  const c = readJwt(t.access_token) || {}, m = c.user_metadata || {};
  if (!c.sub) return null;
  return { access: t.access_token, refresh: t.refresh_token, exp: now + (Number(t.expires_in) || 3600) * 1000,
    user: { id: c.sub, email: c.email || m.email || '', name: String(m.full_name || m.name || (c.email || '').split('@')[0] || '학생').slice(0, 40) } };
}

// 모듈을 읽자마자(app.js 가 주소를 보기 전에) 로그인에서 돌아온 주소를 치운다
let arrived = null;
if (typeof location !== 'undefined' && /(access_token|error)=/.test(location.hash)) {
  arrived = parseCallback(location.hash);
  let back = ''; try { back = sessionStorage.getItem(K.back) || ''; sessionStorage.removeItem(K.back); } catch { /* 무시 */ }
  history.replaceState(null, '', location.pathname + location.search + (/^#(work|free)$/.test(back) ? back : ''));
  if (arrived && !arrived.error) ls.set(K.auth, arrived);
}

export function setupAccount({ progress, $ = id => document.getElementById(id), toastHost = document.body, onBump = () => {} }) {
  const btn = $('acctBtn'), menu = $('acctMenu'), loginDlg = $('loginPanel'), syncDlg = $('syncPanel'), toastEl = $('syncToast');
  let cfg = ls.get(K.cfg), session = ls.get(K.auth);
  let meta = ls.get(K.meta) || {}; // { uid, rev, pending, at }
  let state = 'idle', timer = 0, firstAt = 0, applying = false, busy = null, lastPull = 0;
  const saveMeta = () => ls.set(K.meta, meta);

  // ---------- 화면 ----------
  function paint() {
    window.dispatchEvent(new CustomEvent('coding-lab-account')); // AI 선생님 칸 등이 로그인 상태를 다시 본다(L-2)
    if (!btn) return;
    btn.hidden = !cfg;
    btn.classList.toggle('in', Boolean(session));
    btn.replaceChildren();
    if (!session) {
      btn.append('🔑', Object.assign(document.createElement('span'), { className: 'ac-long', textContent: ' 로그인' }), Object.assign(document.createElement('b'), { className: 'new', textContent: 'NEW' }));
      btn.title = '로그인하면 다른 컴퓨터에서도 이어서 할 수 있어요'; btn.setAttribute('aria-label', '로그인');
      return;
    }
    const n = session.user.name || '학생';
    const dot = Object.assign(document.createElement('i'), { className: 'ac-dot ' + state });
    btn.append(Object.assign(document.createElement('b'), { className: 'ac-face', textContent: n.slice(0, 1) }), Object.assign(document.createElement('span'), { className: 'ac-long', textContent: ' ' + n.slice(0, 8) }), dot);
    const words = { idle: '저장됨', saving: '저장하는 중', pending: '저장 기다리는 중', offline: '인터넷이 끊겨 이 컴퓨터에 두었어요', error: '저장하지 못했어요' };
    btn.title = `${n} · ${words[state] || ''}`; btn.setAttribute('aria-label', `내 계정: ${n}, ${words[state] || ''}`);
  }
  function setState(s) { state = s; paint(); paintMenu(); }
  let toastTimer = 0;
  function toast(text, { link, close, ms = 3500, tone = 'ok' } = {}) {
    if (!toastEl) return;
    toastEl.className = 'sync-toast ' + tone; toastEl.replaceChildren(text);
    if (link) { const a = document.createElement('button'); a.type = 'button'; a.className = 'st-link'; a.textContent = link.text; a.onclick = () => { hideToast(); link.go(); }; toastEl.append(' ', a); }
    if (close) { const x = document.createElement('button'); x.type = 'button'; x.className = 'st-x'; x.textContent = '✕'; x.setAttribute('aria-label', '닫기'); x.onclick = () => { hideToast(); close(); }; toastEl.append(x); }
    toastEl.hidden = false; clearTimeout(toastTimer); if (ms) toastTimer = setTimeout(hideToast, ms);
  }
  const hideToast = () => { if (toastEl) toastEl.hidden = true; };
  function ago(t) { if (!t) return '아직 없음'; const s = Math.round((Date.now() - t) / 1000); return s < 60 ? '방금' : s < 3600 ? `${Math.round(s / 60)}분 전` : new Date(t).toLocaleString('ko-KR', { month: 'numeric', day: 'numeric', hour: 'numeric', minute: '2-digit' }); }
  const menuParts = []; // 다른 기능(반 L-3a 등)이 메뉴 칸을 더한다
  function paintMenu() {
    if (!menu || menu.hidden || !session) return;
    menu.replaceChildren();
    const head = document.createElement('div'); head.className = 'am-head';
    head.append(Object.assign(document.createElement('b'), { textContent: session.user.name }), Object.assign(document.createElement('small'), { textContent: `${session.user.email} · 마지막 저장 ${ago(meta.at)}` }));
    menu.append(head);
    const item = (id, text, fn, cls = '') => { const b = document.createElement('button'); b.type = 'button'; b.id = id; b.className = 'am-item ' + cls; b.textContent = text; b.onclick = () => { closeMenu(); fn(); }; menu.append(b); };
    item('amSave', state === 'offline' ? '📴 인터넷이 끊겼어요 — 다시 해 보기' : '☁️ 지금 저장하기', () => syncNow(true));
    for (const f of menuParts) { try { f(item, menu); } catch { /* 메뉴 한 칸이 깨져도 나머지는 그린다 */ } }
    menu.append(Object.assign(document.createElement('div'), { className: 'am-sep' }));
    item('amOut', '🚪 로그아웃', askLogout);
    item('amWipe', '🗑️ 서버에 저장한 코딩랩 진도 지우기', askWipe, 'danger');
  }
  function openMenu() { if (!menu) return; hideToast(); menu.hidden = false; paintMenu(); btn.setAttribute('aria-expanded', 'true'); menu.querySelector('button')?.focus(); }
  function closeMenu() { if (!menu || menu.hidden) return; menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); }
  btn?.addEventListener('click', e => { e.stopPropagation(); if (!session) openLogin(); else if (menu.hidden) openMenu(); else closeMenu(); });
  document.addEventListener('click', e => { if (menu && !menu.hidden && !menu.contains(e.target)) closeMenu(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu && !menu.hidden) { closeMenu(); btn.focus(); } });

  function openLogin() { if (loginDlg && !loginDlg.open) loginDlg.showModal(); }
  $('loginGoogle')?.addEventListener('click', () => login());
  // 창 하나에 그때그때 내용을 그린다(합치기·로그아웃·지우기 확인)
  function ask({ title, body, buttons }) {
    return new Promise(done => {
      if (!syncDlg) { done(null); return; }
      const box = $('syncBody'); box.replaceChildren();
      box.append(Object.assign(document.createElement('h2'), { id: 'syncTitle', textContent: title }));
      for (const p of body) box.append(p instanceof Node ? p : Object.assign(document.createElement('p'), { textContent: p }));
      const row = document.createElement('div'); row.className = 'sy-row';
      for (const b of buttons) { const el = document.createElement('button'); el.type = 'button'; el.id = b.id; el.className = 'sy-btn ' + (b.cls || ''); el.textContent = b.text; el.onclick = () => { syncDlg.close(); done(b.value); }; row.append(el); }
      box.append(row);
      syncDlg.onclose = () => done(null);
      if (!syncDlg.open) syncDlg.showModal();
      row.querySelector('button')?.focus();
    });
  }
  const line = (label, z) => { const d = document.createElement('div'); d.className = 'sy-cmp'; d.append(Object.assign(document.createElement('b'), { textContent: label }), countText(z)); return d; };
  const NAMES = { py: 'Python', r: 'R', c: 'C', m: 'MATLAB' };
  const countText = z => [Object.entries(z.done).map(([l, n]) => `${NAMES[l] || l} ${n}개`).join(' · ') || '끝낸 실습 없음', `배지 ${z.badges}`, z.files ? `자유 실습 파일 ${z.files}` : ''].filter(Boolean).join(' · ');

  // 다른 표·함수 부르기(반 L-3a): path 는 /rest/v1/ 다음 부분
  async function call(method, path, body, prefer) {
    if (!session || !cfg) throw new Error('out');
    const h = { apikey: cfg.key, Authorization: 'Bearer ' + await token(), 'Content-Type': 'application/json' };
    if (prefer) h.Prefer = prefer;
    const r = await fetch(`${cfg.url}/rest/v1/${path}`, { method, headers: h, body: body === undefined ? undefined : JSON.stringify(body) });
    if (r.status === 401) { session.exp = 0; throw new Error('net'); }
    if (!r.ok) throw Object.assign(new Error('http'), { status: r.status });
    return r.status === 204 ? null : { status: r.status, rows: await r.json().catch(() => null) };
  }

  // ---------- 서버 ----------
  async function config() {
    try {
      const r = await fetch('/api/auth-config', { cache: 'no-store' });
      const j = await r.json();
      if (j?.ok) { cfg = { url: j.url, key: j.key }; ls.set(K.cfg, cfg); } else if (!session) { cfg = null; ls.del(K.cfg); }
    } catch { /* 인터넷이 없으면 전에 받은 값 */ }
    paint();
  }
  async function token() {
    if (!session) throw new Error('out');
    if (session.exp - 60000 > Date.now()) return session.access;
    const r = await fetch(`${cfg.url}/auth/v1/token?grant_type=refresh_token`, { method: 'POST', headers: { apikey: cfg.key, 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: session.refresh }) });
    if (r.status === 400 || r.status === 401 || r.status === 403) { dropSession(); toast('로그인이 끝났어요. 다시 로그인해 주세요.', { tone: 'warn', link: { text: '로그인', go: openLogin } }); throw new Error('out'); }
    if (!r.ok) throw new Error('net');
    const s = sessionFrom(await r.json()); if (!s) throw new Error('net');
    session = s; ls.set(K.auth, s); return s.access;
  }
  async function rest(method, query, body, prefer) {
    const h = { apikey: cfg.key, Authorization: 'Bearer ' + await token(), 'Content-Type': 'application/json' };
    if (prefer) h.Prefer = prefer;
    const text = body === undefined ? undefined : JSON.stringify(body);
    const r = await fetch(`${cfg.url}/rest/v1/${TABLE}${query}`, { method, headers: h, body: text, keepalive: Boolean(text && text.length < 60000 && document.visibilityState === 'hidden') });
    if (r.status === 401) { session.exp = 0; throw new Error('net'); }
    if (!r.ok && r.status !== 409) throw Object.assign(new Error('http'), { status: r.status });
    return r.status === 204 ? null : { status: r.status, rows: await r.json().catch(() => null) };
  }
  const uid = () => session.user.id;
  async function pull() { const r = await rest('GET', `?select=data,rev&user_id=eq.${uid()}`); lastPull = Date.now(); return r?.rows?.[0] || null; }
  async function insert(data) { const r = await rest('POST', '', { user_id: uid(), data, rev: 1 }, 'return=representation'); return r.status === 409 ? null : r.rows?.[0] || null; }
  async function update(data, rev) { const r = await rest('PATCH', `?user_id=eq.${uid()}&rev=eq.${rev}`, { data, rev: rev + 1 }, 'return=representation'); return r.rows?.[0] || null; }

  function remember(rev, data) { meta = { uid: uid(), rev, pending: false, at: Date.now() }; saveMeta(); if (!ls.set(K.base, data)) ls.del(K.base); }
  function apply(data) { applying = true; try { progress.replaceAll(data); } finally { applying = false; } window.dispatchEvent(new CustomEvent('coding-lab-synced')); }
  // 진 쪽 코드는 자유 실습장에 「(다른 컴퓨터)」로 남긴다(Python·R·C). MATLAB 은 둘 곳이 없어 이긴 쪽만
  function keepConflicts(list) {
    let kept = 0;
    for (const c of list) {
      if (!['py', 'r', 'c'].includes(c.lang)) continue;
      const name = (c.kind === 'free' ? c.name : c.id) + ' (다른 컴퓨터)';
      if (progress.freeNew(c.lang, name, c.code, { auto: true }).ok) kept++;
    }
    return kept;
  }
  // 서버와 맞추기: 받아서 → 세 갈래로 합치고 → 다르면 올린다(그 사이 다른 컴퓨터가 올렸으면 처음부터)
  async function syncOnce() {
    for (let i = 0; i < 4; i++) {
      const local = progress.snapshot();
      if (meta.uid === uid() && meta.rev && !meta.dirty) {
        const row = await update(local, meta.rev);
        if (row) { remember(row.rev, local); return; }
      }
      const row = await pull();
      if (!row) { const made = await insert(local); if (made) { remember(made.rev, local); return; } continue; }
      const base = meta.uid === uid() ? ls.get(K.base) : null;
      const { data, conflicts } = merge3(base, local, row.data);
      if (!same(data, local)) apply(data);
      const kept = conflicts.length ? keepConflicts(conflicts) : 0;
      const now = kept ? progress.snapshot() : data;
      if (same(now, row.data)) { remember(row.rev, now); return; }
      const up = await update(now, row.rev);
      if (up) { remember(up.rev, now); if (kept) toast(`✏️ 두 컴퓨터에서 다르게 고친 코드 ${kept}개를 자유 실습장에 「(다른 컴퓨터)」로 남겼어요.`, { ms: 6000 }); return; }
      meta.dirty = false;
    }
    throw new Error('busy');
  }
  async function syncNow(manual = false) {
    if (!session || !cfg) return;
    if (busy) { meta.pending = true; return busy; }
    clearTimeout(timer); firstAt = 0;
    setState('saving');
    busy = syncOnce().then(() => { setState('idle'); if (manual) toast('☁️ 저장했어요'); }, e => {
      if (e.message === 'out') { setState('idle'); return; }
      meta.pending = true; saveMeta();
      const off = !navigator.onLine || e.message === 'net' || e instanceof TypeError;
      setState(off ? 'offline' : 'error');
      if (manual || state === 'error') toast(off ? '📴 인터넷이 끊겼어요. 이 컴퓨터에 두었다가 이어지면 보낼게요.' : '저장하지 못했어요. 잠시 뒤 다시 해 볼게요.', { tone: 'warn', ms: 5000 });
    }).finally(() => { busy = null; if (meta.pending && state === 'idle') { meta.pending = false; schedule(); } });
    return busy;
  }
  function schedule() {
    if (!session || !cfg) return;
    meta.pending = true; saveMeta();
    if (state === 'idle') setState('pending');
    const now = Date.now(); if (!firstAt) firstAt = now;
    clearTimeout(timer); timer = setTimeout(() => syncNow(), Math.max(0, Math.min(WAIT, firstAt + MAX_WAIT - now)));
  }
  progress.onChange(() => { if (!applying && session) schedule(); });
  window.addEventListener('online', () => { if (session && (meta.pending || state === 'offline')) syncNow(); });
  document.addEventListener('visibilitychange', () => {
    if (!session) return;
    if (document.visibilityState === 'hidden' && meta.pending) syncNow();
    else if (document.visibilityState === 'visible' && Date.now() - lastPull > PULL_GAP) { meta.dirty = true; syncNow(); }
  });

  // ---------- 로그인·로그아웃 ----------
  function login() {
    if (!cfg) return;
    try { sessionStorage.setItem(K.back, location.hash); } catch { /* 무시 */ }
    const back = location.origin + location.pathname;
    location.assign(`${cfg.url}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(back)}`);
  }
  function dropSession() { session = null; ls.del(K.auth); ls.del(K.base); meta = {}; ls.del(K.meta); clearTimeout(timer); setState('idle'); }
  // 처음 로그인했을 때: 서버에 없으면 올리고, 이 컴퓨터가 비었으면 받고, 둘 다 있으면 물어보고 합친다
  async function firstLogin() {
    setState('saving');
    try {
      const row = await pull(), local = progress.snapshot();
      if (!row) { const made = await insert(local); if (made) remember(made.rev, local); setState('idle'); if (!isBlank(local)) toast('☁️ 이 컴퓨터의 진도를 계정에 저장했어요. 이제 다른 컴퓨터에서도 이어져요.', { ms: 5000 }); return; }
      if (isBlank(local) || same(local, row.data)) { apply(row.data); remember(row.rev, row.data); setState('idle'); if (!isBlank(row.data)) toast('☁️ 계정에 있던 진도를 불러왔어요.', { ms: 4500 }); return; }
      if (isBlank(row.data)) { const up = await update(local, row.rev); if (up) remember(up.rev, local); setState('idle'); return; }
      const merged = merge3(null, local, row.data);
      setState('pending');
      const pick = await ask({
        title: '🔄 이 컴퓨터와 계정에 진도가 둘 다 있어요',
        body: ['둘 다 남기고 합치면 잃는 것이 없어요. 겹치는 실습은 한 번만 세고, 별은 더 좋은 쪽을 남겨요.',
          line('이 컴퓨터', summarize(local)), line('계정(다른 컴퓨터)', summarize(row.data)), line('합치면', summarize(merged.data)),
          Object.assign(document.createElement('p'), { className: 'sy-note', textContent: '학교 공용 컴퓨터처럼 이 컴퓨터 진도가 내 것이 아니면 「계정 진도만 쓰기」를 고르세요.' })],
        buttons: [{ id: 'syMerge', text: '합치기 (추천)', value: 'merge', cls: 'pri' }, { id: 'syRemote', text: '계정 진도만 쓰기', value: 'remote' }]
      });
      if (pick === 'remote') { apply(row.data); remember(row.rev, row.data); setState('idle'); toast('☁️ 계정 진도로 바꿨어요.'); return; }
      apply(merged.data);
      const kept = keepConflicts(merged.conflicts);
      const now = progress.snapshot(), up = await update(now, row.rev);
      if (up) remember(up.rev, now); else { meta = { uid: uid(), rev: row.rev, dirty: true }; saveMeta(); await syncNow(); }
      setState('idle');
      toast(`☁️ 합쳤어요: ${countText(summarize(now))}` + (kept ? ` · 다르게 고친 코드 ${kept}개는 「(다른 컴퓨터)」로 남김` : ''), { ms: 6000 });
    } catch (e) {
      meta.pending = true; saveMeta(); setState(e.message === 'out' ? 'idle' : 'offline');
      if (e.message !== 'out') toast('로그인은 됐지만 진도를 맞추지 못했어요. 인터넷이 이어지면 다시 해 볼게요.', { tone: 'warn', ms: 6000 });
    }
  }
  async function askLogout() {
    const pick = await ask({ title: '🚪 로그아웃', body: ['진도는 계정에 저장돼 있어요. 이 컴퓨터에 남은 진도는 어떻게 할까요?', Object.assign(document.createElement('p'), { className: 'sy-note', textContent: '학교 공용 컴퓨터라면 「이 컴퓨터에서도 지우기」를 고르세요. 다음 사람이 내 진도를 못 봐요.' })],
      buttons: [{ id: 'syOutKeep', text: '이 컴퓨터엔 남기기', value: 'keep', cls: 'pri' }, { id: 'syOutWipe', text: '이 컴퓨터에서도 지우기', value: 'wipe' }, { id: 'syOutNo', text: '그만두기', value: null }] });
    if (!pick) return;
    if (meta.pending) { try { await syncNow(); } catch { /* 아래에서 막음 */ } }
    if (meta.pending && pick === 'wipe') { toast('아직 계정에 저장하지 못한 진도가 있어서 지우지 않았어요. 인터넷을 확인한 뒤 다시 해 주세요.', { tone: 'warn', ms: 6000 }); return; }
    const was = session;
    try { await fetch(`${cfg.url}/auth/v1/logout`, { method: 'POST', headers: { apikey: cfg.key, Authorization: 'Bearer ' + was.access } }); } catch { /* 서버가 안 받아도 이 컴퓨터에서는 로그아웃 */ }
    dropSession();
    if (pick === 'wipe') { progress.replaceAll({ app: 'coding-lab' }); toast('로그아웃하고 이 컴퓨터의 진도를 지웠어요.'); setTimeout(() => location.reload(), 900); }
    else toast('로그아웃했어요. 진도는 이 컴퓨터에도 남아 있어요.');
  }
  async function askWipe() {
    const pick = await ask({ title: '🗑️ 서버에 저장한 코딩랩 진도 지우기', body: ['계정에 저장한 코딩랩 진도를 서버에서 모두 지우고 로그아웃해요. 이 컴퓨터의 진도는 그대로 남아요.', Object.assign(document.createElement('p'), { className: 'sy-note', textContent: '다른 컴퓨터에 남은 진도는 그 컴퓨터에서 다시 로그인하면 또 올라가요. Google 계정 자체는 지우지 않아요.' })],
      buttons: [{ id: 'syWipeYes', text: '서버 진도 지우기', value: 'yes', cls: 'danger' }, { id: 'syWipeNo', text: '그만두기', value: null }] });
    if (pick !== 'yes') return;
    try { await rest('DELETE', `?user_id=eq.${uid()}`); } catch { toast('지우지 못했어요. 인터넷을 확인한 뒤 다시 해 주세요.', { tone: 'warn' }); return; }
    try { await fetch(`${cfg.url}/auth/v1/logout`, { method: 'POST', headers: { apikey: cfg.key, Authorization: 'Bearer ' + session.access } }); } catch { /* 무시 */ }
    dropSession(); toast('서버에 저장한 코딩랩 진도를 지우고 로그아웃했어요.', { ms: 5000 });
  }

  // 첫 실습을 끝낸 뒤 한 번만: 로그인 권유(✕ 누르면 다시 안 뜸)
  function nudge() {
    if (session || !cfg || ls.get(K.nudge)) return;
    ls.set(K.nudge, 1);
    toast('☁️ 로그인하면 다른 컴퓨터에서도 이어서 할 수 있어요.', { link: { text: '로그인', go: openLogin }, close: () => {}, ms: 9000, tone: 'info' });
  }

  // ---------- 시작 ----------
  paint();
  const start = config().then(async () => {
    if (arrived?.error) toast('로그인하지 못했어요: ' + arrived.error, { tone: 'warn', ms: 6000 });
    if (!session || !cfg) return;
    if (arrived && !arrived.error) { arrived = null; onBump('login'); await firstLogin(); return; }
    if (meta.uid !== uid()) { await firstLogin(); return; }
    meta.dirty = true; await syncNow();
  });
  // AI 선생님(L-2)이 쓸 로그인 표: 끝났으면 새로 받아 준다. 못 받으면 null
  const accessToken = async () => { if (!session || !cfg) return null; try { return await token(); } catch { return null; } };
  return { nudge, open: openLogin, ready: start, get session() { return session; }, get state() { return state; }, syncNow, accessToken, available: () => Boolean(cfg), call, addMenu: f => menuParts.push(f), toast };
}
