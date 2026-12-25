// 반(L-3a): 선생님은 반을 만들고 반 코드·QR 을 받는다. 학생은 반 코드로 들어온다.
// 누가 무엇을 볼 수 있는지는 Supabase 규칙(RLS)과 함수 codinglab_class_*·codinglab_my_classes 가 지킨다. 여기서는 화면만.
import qrcode from './lib/qrcode.js';
import { openTeacherView } from './class-view.js';
import { renderAssignTab, renderMyAssignments, pickBand, dueInfo, itemLabel, fromProgress } from './assign.js';
import { loadPuzzles } from './puzzles/index.js';
import { loadBugs } from './bugs/index.js';

export const LANG_NAMES = { py: 'Python', r: 'R', c: 'C', m: 'MATLAB' };
export const CODE_RE = /^[A-HJ-NP-Z2-9]{6}$/;
const PEND = 'coding-lab-join', CACHE = 'coding-lab-classes';

// 키보드가 한글 상태여도 같은 자판의 영어로 바꾼다(두벌식). 예: ㅏ→K, 하→GK
const KO_KEY = { ㅂ:'q',ㅈ:'w',ㄷ:'e',ㄱ:'r',ㅅ:'t',ㅛ:'y',ㅕ:'u',ㅑ:'i',ㅐ:'o',ㅔ:'p',ㅁ:'a',ㄴ:'s',ㅇ:'d',ㄹ:'f',ㅎ:'g',ㅗ:'h',ㅓ:'j',ㅏ:'k',ㅣ:'l',
  ㅋ:'z',ㅌ:'x',ㅊ:'c',ㅍ:'v',ㅠ:'b',ㅜ:'n',ㅡ:'m',ㅃ:'q',ㅉ:'w',ㄸ:'e',ㄲ:'r',ㅆ:'t',ㅒ:'o',ㅖ:'p',
  ㄳ:'rt',ㄵ:'sw',ㄶ:'sg',ㄺ:'fr',ㄻ:'fa',ㄼ:'fq',ㄽ:'ft',ㄾ:'fx',ㄿ:'fv',ㅀ:'fg',ㅄ:'qt',
  ㅘ:'hk',ㅙ:'ho',ㅚ:'hl',ㅝ:'nj',ㅞ:'np',ㅟ:'nl',ㅢ:'ml' };
const KO_L = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ', KO_V = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
const KO_T = ['', ...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];
export function koToKeys(s) {
  let out = '';
  for (const ch of String(s || '')) {
    const n = ch.charCodeAt(0) - 0xAC00;
    if (n >= 0 && n < 11172) {
      out += KO_KEY[KO_L[Math.floor(n / 588)]] + KO_KEY[KO_V[Math.floor((n % 588) / 28)]] + (n % 28 ? KO_KEY[KO_T[n % 28]] : '');
    } else out += KO_KEY[ch] || ch;
  }
  return out;
}
/** 친 글을 반 코드 모양으로: 한글 자판도 영어로, 대문자, 글자·숫자만, 6자 */
export const cleanCode = s => koToKeys(s).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
/** 주소의 #join=코드 → 코드(없으면 null) */
export function readJoinHash(hash) {
  const m = /^#join=([A-Za-z0-9]{6})$/.exec(String(hash || ''));
  return m && CODE_RE.test(m[1].toUpperCase()) ? m[1].toUpperCase() : null;
}
export const joinLink = (origin, code) => `${String(origin).replace(/\/$/, '')}/#join=${code}`;
export const SAY = {
  login: '먼저 로그인해 주세요.', many: '더 만들 수 없어요(선생님은 반 5개, 학생은 반 10개까지).', bad: '반 이름과 선생님 이름을 채워 주세요.',
  code: '그 반 코드를 찾지 못했어요. 칠판의 글자를 다시 확인해 주세요.', own: '내가 만든 반에는 학생으로 들어갈 수 없어요.',
  name: '반에서 쓸 이름을 1~20자로 적어 주세요.', full: '반이 꽉 찼어요(100명). 선생님께 말씀드려 주세요.', net: '서버에 닿지 않았어요. 잠시 뒤 다시 해 주세요.'
};

// 주소에 #join=코드 가 있으면 바로 치우고 기억해 둔다(로그인하러 다녀와도 남게)
try {
  const c = readJoinHash(location.hash);
  if (c) { sessionStorage.setItem(PEND, c); history.replaceState(null, '', location.pathname + location.search); }
} catch { /* 무시 */ }

function el(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) { if (k === 'cls') e.className = v; else if (k in e) e[k] = v; else e.setAttribute(k, v); }
  for (const k of kids) if (k != null) e.append(k);
  return e;
}

/** QR 그림(svg 문자열은 qrcode 라이브러리가 만든 것만 넣는다) */
export function qrSvg(text, cell = 4) {
  const q = qrcode(0, 'M'); q.addData(text); q.make();
  return q.createSvgTag({ cellSize: cell, margin: 2, scalable: true });
}

export function setupClasses({ account, lang = () => 'py', courseOf = () => null, onLesson = () => {}, progress = null, openItem = () => {}, $ = id => document.getElementById(id), origin = () => location.origin }) {
  const dlg = $('classPanel'), body = $('classBody');
  let mine = read(), lastUid = null;
  function read() { try { return JSON.parse(localStorage.getItem(CACHE) || 'null') || { teach: [], learn: [] }; } catch { return { teach: [], learn: [] }; } }
  function save() { try { localStorage.setItem(CACHE, JSON.stringify(mine)); } catch { /* 무시 */ } }

  const rpc = async (fn, args = {}) => (await account.call('POST', 'rpc/' + fn, args))?.rows;
  async function refresh() {
    if (!account.session) return;
    try { const r = await rpc('codinglab_my_classes'); if (r) { mine = { uid: account.session.user.id, teach: r.teach || [], learn: r.learn || [] }; save(); } }
    catch { /* 인터넷이 없으면 전에 받은 목록 */ }
    window.dispatchEvent(new CustomEvent('coding-lab-classes', { detail: mine }));
    refreshAssigns();
  }

  // ---------- 창 ----------
  function sheet(title, nodes, focus) {
    body.replaceChildren(el('h2', { id: 'classTitle' }, title), ...nodes);
    if (!dlg.open) dlg.showModal();
    (focus || body.querySelector('input,button'))?.focus();
  }
  const close = () => dlg.open && dlg.close();
  const btn = (id, text, fn, cls = '') => el('button', { type: 'button', id, cls: 'cl-btn ' + cls, textContent: text, onclick: fn });
  const row = (...b) => el('div', { cls: 'cl-row' }, ...b);
  const msg = id => el('p', { id, cls: 'cl-msg', role: 'status' });
  const privacy = () => el('p', { cls: 'cl-note' }, '선생님은 ', el('b', {}, '진도·별·퀴즈 점수·마지막 활동'), '만 봐요. 내가 쓴 코드와 AI 질문은 안 봐요. 반은 내 계정 메뉴에서 언제든 나갈 수 있어요. 만 14세 미만이면 보호자께 먼저 여쭤 보세요.');

  function needLogin(code) {
    if (account.session) return false;
    if (code) try { sessionStorage.setItem(PEND, code); } catch { /* 무시 */ }
    account.open(); return true;
  }

  function openJoin(code = '') {
    if (needLogin(code)) return;
    const codeIn = el('input', { id: 'cjCode', cls: 'cl-in cl-mono', maxLength: 8, autocomplete: 'off', value: code, placeholder: '예: K7QX2M', 'aria-label': '반 코드' });
    const peek = el('div', { id: 'cjPeek', cls: 'cl-peek', hidden: true });
    const nameIn = el('input', { id: 'cjName', cls: 'cl-in', maxLength: 20, autocomplete: 'off', placeholder: '예: 7번 김민준', 'aria-label': '반에서 쓸 이름' });
    const out = msg('cjMsg');
    let found = null, t = 0, ask = 0;
    const yes = btn('cjYes', '들어가기', go, 'pri'); yes.disabled = true;
    const paint = () => { yes.disabled = !found || !nameIn.value.trim(); };
    async function look() {
      const c = cleanCode(codeIn.value); found = null; paint();
      if (c.length < 6) { peek.hidden = true; return; }
      const my = ++ask;
      try {
        const r = await rpc('codinglab_class_peek', { p_code: c });
        if (my !== ask) return;
        found = r && r.name ? r : null;
        peek.hidden = false; peek.className = 'cl-peek ' + (found ? 'ok' : 'no');
        peek.textContent = found ? `✅ ${found.name} · ${found.teacher} 선생님 반이에요 (${LANG_NAMES[found.lang] || found.lang}, 학생 ${found.n}명)` : '❓ ' + SAY.code;
      } catch { if (my === ask) { peek.hidden = false; peek.className = 'cl-peek no'; peek.textContent = SAY.net; } }
      paint();
    }
    // 한글 조합 중에 칸을 바꾸면 글자가 겹칠 수 있어, 조합이 끝날 때(compositionend)도 한 번 더 바꾼다
    const fixCode = () => { const c = cleanCode(codeIn.value); if (codeIn.value !== c) codeIn.value = c; clearTimeout(t); t = setTimeout(look, 250); };
    codeIn.addEventListener('input', e => { if (!e.isComposing) fixCode(); });
    codeIn.addEventListener('compositionend', () => setTimeout(fixCode, 0));
    nameIn.addEventListener('input', paint);
    async function go() {
      yes.disabled = true; out.textContent = '';
      try {
        const r = await rpc('codinglab_class_join', { p_code: cleanCode(codeIn.value), p_name: nameIn.value.trim() });
        if (!r?.ok) { out.textContent = SAY[r?.why] || SAY.net; paint(); return; }
        await refresh(); close();
        account.toast(r.again ? `「${found?.name}」 반 이름을 바꿨어요.` : `「${found?.name}」 반에 들어왔어요! 🎉`);
      } catch { out.textContent = SAY.net; paint(); }
    }
    sheet('🏫 반 들어가기', [
      el('label', { cls: 'cl-lab', htmlFor: 'cjCode' }, '반 코드 (선생님께 받은 6글자)'), codeIn, peek,
      el('label', { cls: 'cl-lab', htmlFor: 'cjName' }, '반에서 쓸 이름 (번호와 이름을 권해요)'), nameIn,
      privacy(), out, row(btn('cjNo', '닫기', close), yes)
    ], code ? nameIn : codeIn);
    if (code) look();
  }

  function openMake() {
    if (needLogin()) return;
    const nameIn = el('input', { id: 'cmName', cls: 'cl-in', maxLength: 40, placeholder: '예: 2학년 3반 파이썬' });
    const langSel = el('select', { id: 'cmLang', cls: 'cl-in' }, ...Object.entries(LANG_NAMES).map(([k, v]) => el('option', { value: k, textContent: v })));
    langSel.value = LANG_NAMES[lang()] ? lang() : 'py';
    const teacherIn = el('input', { id: 'cmTeacher', cls: 'cl-in', maxLength: 30, value: String(account.session?.user?.name || '').slice(0, 30) });
    const out = msg('cmMsg');
    const yes = btn('cmYes', '반 만들기', async () => {
      yes.disabled = true; out.textContent = '';
      try {
        const r = await rpc('codinglab_class_create', { p_name: nameIn.value.trim(), p_lang: langSel.value, p_teacher: teacherIn.value.trim() });
        if (!r?.ok) { out.textContent = SAY[r?.why] || SAY.net; yes.disabled = false; return; }
        await refresh();
        const c = mine.teach.find(x => x.id === r.id) || { id: r.id, code: r.code, name: nameIn.value.trim(), lang: langSel.value, teacher: teacherIn.value.trim(), n: 0 };
        showTeach(c, true);
      } catch { out.textContent = SAY.net; yes.disabled = false; }
    }, 'pri');
    sheet('➕ 반 만들기', [
      el('p', { cls: 'cl-sub' }, '반 이름과 언어만 정하면 돼요. 반은 5개까지 만들 수 있어요.'),
      el('label', { cls: 'cl-lab', htmlFor: 'cmName' }, '반 이름'), nameIn,
      el('label', { cls: 'cl-lab', htmlFor: 'cmLang' }, '배울 언어'), langSel,
      el('label', { cls: 'cl-lab', htmlFor: 'cmTeacher' }, '학생에게 보일 선생님 이름'), teacherIn,
      el('p', { cls: 'cl-note' }, '학생들은 반 코드로 들어와요. 선생님은 학생들의 ', el('b', {}, '진도·별·퀴즈 점수·마지막 활동'), '만 봐요. 코드와 AI 질문은 안 봐요.'),
      out, row(btn('cmNo', '닫기', close), yes)
    ], nameIn);
  }

  // 반 화면(L-3b): 학생 표·막힌 곳 지도·한 명 자세히
  async function openView(c) {
    const course = courseOf(c.lang); if (!course) return;
    if (dlg.open) dlg.close();
    const sizes = await sizesFor(c.lang);
    const api = {
      list: async () => { const r = await account.call('GET', `codinglab_assignments?class_id=eq.${c.id}&select=id,title,items,due,created_at&order=created_at.desc`); return Array.isArray(r?.rows) ? r.rows : []; },
      add: async a => { await account.call('POST', 'codinglab_assignments', { class_id: c.id, ...a }, 'return=minimal'); return { ok: true }; },
      del: id => account.call('DELETE', `codinglab_assignments?id=eq.${id}`)
    };
    openTeacherView({ dlg: $('teachPanel'), body: $('teachBody'), cls: c, course, langName: LANG_NAMES[c.lang] || c.lang,
      load: () => rpc('codinglab_class_progress', { p_class: c.id }), onCode: () => showTeach(c), onLesson: id => onLesson(c.lang, id),
      assign: { render: o => renderAssignTab({ ...o, sizes, api }) } });
  }

  // 과제(L-3c): 단원마다 조각 맞추기·버그 잡기 개수
  const sizeCache = {};
  async function sizesFor(l) {
    if (sizeCache[l]) return sizeCache[l];
    const [p, b] = await Promise.all([loadPuzzles(l).catch(() => null), loadBugs(l).catch(() => null)]);
    const count = o => Object.fromEntries(Object.entries(o || {}).map(([u, xs]) => [u, Array.isArray(xs) ? xs.length : 0]));
    return (sizeCache[l] = { puzzle: count(p), bug: count(b) });
  }
  let assigns = [];
  const stOf = l => fromProgress(progress, l), sizesOf = l => sizeCache[l] || {};
  async function refreshAssigns() {
    if (!account.session || !mine.learn.length) { assigns = []; paintBand(); return; }
    try { const r = await rpc('codinglab_my_assignments'); assigns = Array.isArray(r) ? r : []; } catch { /* 그대로 */ }
    await Promise.all([...new Set(assigns.map(a => a.lang))].map(sizesFor));
    paintBand();
  }
  function paintBand() {
    const band = $('assignHome'); if (!band) return;
    const pick = progress && pickBand(assigns.filter(a => courseOf(a.lang)), stOf, sizesOf);
    if (!pick) { band.hidden = true; band.replaceChildren(); return; }
    const d = dueInfo(pick.a.due), more = assigns.length > 1 ? ` 외 ${assigns.length - 1}개` : '';
    band.replaceChildren(el('span', { cls: 'ah-pin', 'aria-hidden': 'true' }, '📌'),
      el('span', { cls: 'ah-text' }, el('b', {}, '선생님 과제 '), `${pick.a.title} · ${pick.s.done}/${pick.s.total}칸${more}`),
      el('span', { cls: 'ta-due ' + d.cls }, d.text),
      el('button', { type: 'button', id: 'assignOpen', cls: 'ah-btn', textContent: '과제 보기', onclick: openMine }));
    band.hidden = false;
  }
  function openMine() {
    renderMyAssignments(body, { list: assigns.filter(a => courseOf(a.lang)), courseOf, stOf, sizesOf, openItem, close });
    if (!dlg.open) dlg.showModal();
  }
  progress?.onChange?.(() => { if (assigns.length) paintBand(); });

  async function members(c) {
    try { return (await account.call('GET', `codinglab_members?select=display_name,joined_at&class_id=eq.${c.id}&order=display_name`))?.rows || []; }
    catch { return null; }
  }

  function showTeach(c, fresh = false) {
    const link = joinLink(origin(), c.code);
    const qr = el('div', { id: 'ctQr', cls: 'cl-qr', role: 'img', 'aria-label': '반 주소 QR' }); qr.innerHTML = qrSvg(link);
    const codeBox = el('div', { id: 'ctCode', cls: 'cl-code' }, c.code);
    const linkBox = el('code', { id: 'ctLink', cls: 'cl-link' }, link);
    const list = el('div', { id: 'ctList', cls: 'cl-list' }, '학생 목록을 받는 중…');
    const out = msg('ctMsg');
    members(c).then(ms => {
      if (ms === null) { list.textContent = SAY.net; return; }
      list.replaceChildren(ms.length ? el('ol', {}, ...ms.map(m => el('li', {}, m.display_name))) : el('span', { cls: 'cl-sub' }, '아직 들어온 학생이 없어요. 반 코드나 QR 을 알려 주세요.'));
    });
    const copy = btn('ctCopy', '주소 복사', async () => { try { await navigator.clipboard.writeText(link); out.textContent = '주소를 복사했어요.'; } catch { out.textContent = '복사하지 못했어요. 주소를 직접 골라 복사해 주세요.'; } });
    const newCode = btn('ctNew', '반 코드 새로 만들기', async () => {
      const ok = await confirmIn(`「${c.name}」 반 코드를 바꿀까요? 이미 들어온 학생은 그대로 있고, 옛 코드로는 더 못 들어와요.`, '바꾸기');
      if (!ok) { showTeach(c); return; }
      try { const r = await rpc('codinglab_class_newcode', { p_class: c.id }); if (r?.ok) { c.code = r.code; await refresh(); } showTeach(c); }
      catch { showTeach(c); out.textContent = SAY.net; }
    });
    const del = btn('ctDel', '반 없애기', async () => {
      const ok = await confirmIn(`「${c.name}」 반을 없앨까요? 학생들은 반에서 빠지지만, 학생들의 진도는 그대로 남아요. 되돌릴 수 없어요.`, '없애기', 'danger');
      if (!ok) { showTeach(c); return; }
      try { await account.call('DELETE', `codinglab_classes?id=eq.${c.id}`); await refresh(); close(); account.toast(`「${c.name}」 반을 없앴어요.`); }
      catch { showTeach(c); out.textContent = SAY.net; }
    }, 'danger');
    sheet(`🧑‍🏫 ${c.name}`, [
      el('p', { cls: 'cl-sub' }, fresh ? '반이 만들어졌어요! 칠판이나 화면에 띄워 학생들에게 알려 주세요.' : `${LANG_NAMES[c.lang] || c.lang} · ${c.teacher} 선생님`),
      el('div', { cls: 'cl-share' }, el('div', {}, el('div', { cls: 'cl-lab' }, '반 코드'), codeBox), el('div', {}, el('div', { cls: 'cl-lab' }, '휴대폰으로 찍기'), qr)),
      el('div', { cls: 'cl-linkrow' }, linkBox, copy),
      el('div', { cls: 'cl-lab' }, '들어온 학생'), list,
      out, row(newCode, del, btn('ctNo', '닫기', close)), row(btn('ctView', '📊 반 화면 열기', () => openView(c), 'pri'))
    ], body.querySelector('#ctNo'));
  }

  function showLearn(c) {
    const nameIn = el('input', { id: 'clName', cls: 'cl-in', maxLength: 20, value: c.display || '' });
    const out = msg('clMsg');
    const saveBtn = btn('clSave', '이름 바꾸기', async () => {
      const v = nameIn.value.trim(); if (!v) { out.textContent = SAY.name; return; }
      try { await account.call('PATCH', `codinglab_members?class_id=eq.${c.id}&user_id=eq.${account.session.user.id}`, { display_name: v }); c.display = v; await refresh(); out.textContent = '반에서 쓰는 이름을 바꿨어요.'; }
      catch { out.textContent = SAY.net; }
    });
    const leave = btn('clLeave', '반 나가기', async () => {
      const ok = await confirmIn(`「${c.name}」 반에서 나갈까요? 선생님 화면에서 바로 사라져요. 내 진도는 그대로 남아요.`, '나가기', 'danger');
      if (!ok) { showLearn(c); return; }
      try { await account.call('DELETE', `codinglab_members?class_id=eq.${c.id}&user_id=eq.${account.session.user.id}`); await refresh(); close(); account.toast(`「${c.name}」 반에서 나왔어요.`); }
      catch { showLearn(c); out.textContent = SAY.net; }
    }, 'danger');
    sheet(`📚 ${c.name}`, [
      el('p', { cls: 'cl-sub' }, `${c.teacher} 선생님 · ${LANG_NAMES[c.lang] || c.lang}`),
      el('label', { cls: 'cl-lab', htmlFor: 'clName' }, '반에서 쓰는 이름'), el('div', { cls: 'cl-linkrow' }, nameIn, saveBtn),
      privacy(), out, row(leave, btn('clNo', '닫기', close, 'pri'))
    ], nameIn);
  }

  // 같은 창 안에서 묻기(창을 겹치지 않음)
  function confirmIn(text, yesText, cls = 'pri') {
    return new Promise(done => {
      const keep = dlg.onclose; dlg.onclose = () => { dlg.onclose = keep; done(false); };
      sheet('확인', [el('p', {}, text), row(btn('cfNo', '그만두기', () => { dlg.onclose = keep; done(false); }), btn('cfYes', yesText, () => { dlg.onclose = keep; done(true); }, cls))], body.querySelector('#cfNo'));
    });
  }

  // ---------- 내 계정 메뉴 ----------
  account.addMenu((item, menu) => {
    menu.append(el('div', { cls: 'am-sec' }, '🏫 반'));
    mine.teach.forEach((c, i) => item('amTeach' + i, `🧑‍🏫 ${c.name} · 학생 ${c.n}명`, () => openView(c)));
    mine.learn.forEach((c, i) => item('amLearn' + i, `📚 ${c.name}`, () => showLearn(c)));
    if (mine.learn.length) item('amAssign', `📌 선생님 과제${assigns.length ? ' ' + assigns.length + '개' : ''}`, openMine);
    const isNew = () => menu.lastChild?.append(' ', el('b', { cls: 'new', textContent: 'NEW' }));
    item('amJoin', '🏫 반 들어가기', () => openJoin()); isNew();
    item('amMake', '➕ 반 만들기 (선생님)', () => openMake()); isNew();
  });

  // 로그인 상태가 바뀌면 목록을 새로 받고, 기다리던 반 코드가 있으면 들어가기 창을 연다
  function onAccount() {
    const uid = account.session?.user?.id || null;
    if (uid === lastUid) return;
    lastUid = uid;
    if (!uid) { mine = { teach: [], learn: [] }; try { localStorage.removeItem(CACHE); } catch { /* 무시 */ } assigns = []; paintBand(); return; }
    if (mine.uid && mine.uid !== uid) mine = { teach: [], learn: [] };
    refresh();
    let pend = null; try { pend = sessionStorage.getItem(PEND); sessionStorage.removeItem(PEND); } catch { /* 무시 */ }
    if (pend) setTimeout(() => openJoin(pend), 400);
  }
  window.addEventListener('coding-lab-account', onAccount);
  // 로그인하지 않은 채 반 주소로 왔으면 로그인부터
  // 로그인 설정(/api/auth-config)을 받을 때까지 기다린다(최대 15초)
  let tries = 0;
  (function wait() {
    if (!account.available() && ++tries < 50) { setTimeout(wait, 300); return; }
    let pend = null; try { pend = sessionStorage.getItem(PEND); } catch { /* 무시 */ }
    if (pend && !account.session && account.available()) account.open();
    onAccount();
  })();

  return { openJoin, openMake, openView, openMine, refresh, refreshAssigns, get mine() { return mine; }, get assigns() { return assigns; } };
}
