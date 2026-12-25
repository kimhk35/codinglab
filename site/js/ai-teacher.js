// AI 선생님 칸: 안내 칸(힌트 아래)에 붙는다. 서버(/api/ai-teacher)가 수업 암호·횟수·금액 한도를 지킨다.
// 보내는 것: 과제, 지금 코드, 실행 결과·오류, 입력칸, 질문. 이름·진도는 보내지 않는다.
// 로그인(L-2): 로그인했으면 수업 암호 대신 로그인 표(token)를 보내고 하루 횟수는 계정마다 센다. auth = { signedIn, token, openLogin, available }
const PASS_KEY = 'coding-lab-ai-pass', ID_KEY = 'coding-lab-ai-id', API = './api/ai-teacher';
function node(tag, cls, txt) { const el = document.createElement(tag); if (cls) el.className = cls; if (txt !== undefined) el.textContent = txt; return el; }
const store = (() => { try { return window.localStorage; } catch { return null; } })();
const get = k => { try { return store?.getItem(k) || ''; } catch { return ''; } };
const set = (k, v) => { try { v ? store?.setItem(k, v) : store?.removeItem(k); } catch { /* 막힌 저장소 */ } };

function myId() {
  let id = get(ID_KEY);
  if (!/^[a-f0-9]{24}$/.test(id)) { id = [...crypto.getRandomValues(new Uint8Array(12))].map(b => b.toString(16).padStart(2, '0')).join(''); set(ID_KEY, id); }
  return id;
}

export const AI_SAY = {
  pass: '수업 암호가 맞지 않아요. 선생님께 받은 암호를 다시 넣어 주세요.',
  person: '오늘 질문을 다 썼어요. 내일 다시 만나요! 그동안은 「힌트 보기」를 써 보세요.',
  budget: '오늘은 AI 선생님이 많이 바빠서 쉬어요. 「힌트 보기」를 써 보세요.',
  off: 'AI 선생님은 아직 준비 중이에요. 「힌트 보기」를 써 보세요.',
  busy: '잠깐 연결이 안 됐어요. 조금 뒤에 다시 눌러 주세요.',
  bad: '질문을 보내지 못했어요. 질문 칸을 채웠는지 확인해 주세요.',
  offline: '인터넷이 연결되지 않아 AI 선생님은 쉬고 있어요. 「힌트 보기」로 차근차근 풀어 보세요.',
  login: '로그인이 끝났어요. 위쪽 🔑 단추로 다시 로그인해 주세요.'
};

/** host 에 AI 선생님 칸을 만든다. ctx() → { lang, lesson, code, output, error, stdin } */
export function mountAiTeacher(host, ctx, fetchImpl = (...a) => fetch(...a), auth = {}) {
  const signedIn = () => Boolean(auth.signedIn?.());
  const box = node('section', 'ai-box'); box.id = 'aiBox';
  const head = node('div', 'ai-head');
  const left = node('span', 'ai-left'); left.id = 'aiLeft';
  head.append(node('strong', '', 'AI 선생님'), left);
  const passRow = node('form', 'ai-pass'); passRow.id = 'aiPassRow';
  const passIn = node('input'); passIn.id = 'aiPass'; passIn.type = 'password'; passIn.placeholder = '수업 암호'; passIn.autocomplete = 'off'; passIn.maxLength = 40;
  const passBtn = node('button', '', '확인'); passBtn.type = 'submit';
  passRow.append(passIn, passBtn);
  const loginTip = node('button', 'ai-login', '🔑 로그인하면 수업 암호 없이 쓸 수 있어요'); loginTip.type = 'button'; loginTip.id = 'aiLogin'; loginTip.hidden = true;
  loginTip.onclick = () => auth.openLogin?.();
  const btns = node('div', 'ai-btns');
  const mk = (mode, label) => { const b = node('button', 'ai-btn', label); b.type = 'button'; b.dataset.mode = mode; btns.append(b); return b; };
  const why = mk('why', '왜 틀렸어요?'), hint = mk('hint', '힌트 하나만'), easier = mk('easier', '더 쉽게 말해 주세요');
  easier.disabled = true;
  const ask = node('form', 'ai-ask');
  const q = node('input'); q.id = 'aiQuestion'; q.maxLength = 300; q.placeholder = '궁금한 점을 적어 보세요 (이름·연락처는 적지 마세요)';
  const qBtn = node('button', '', '묻기'); qBtn.type = 'submit';
  ask.append(q, qBtn);
  const out = node('div', 'ai-answer'); out.id = 'aiAnswer'; out.setAttribute('aria-live', 'polite'); out.hidden = true;
  box.append(head, passRow, loginTip, btns, ask, out);
  host.append(box);

  let prev = '', busy = false;
  const all = [why, hint, easier, qBtn, q];
  function paint() {
    const online = navigator.onLine !== false, inAcct = signedIn(), has = inAcct || Boolean(get(PASS_KEY));
    passRow.hidden = has || !online;
    loginTip.hidden = inAcct || !online || !auth.available?.();
    if (inAcct && !left.textContent) left.textContent = '내 계정';
    for (const el of all) el.disabled = busy || !online || !has || (el === easier && !prev);
    if (!online) { say(AI_SAY.offline, 'note'); }
    else if (out.dataset.kind === 'note' && out.textContent === AI_SAY.offline) { out.hidden = true; }
  }
  function say(text, kind = 'answer') { out.textContent = text; out.dataset.kind = kind; out.hidden = false; }

  async function send(mode) {
    if (busy) return;
    const c = ctx(), l = c.lesson;
    const body = {
      mode, lang: c.lang, task: `${l.title}\n${l.task}`,
      code: c.code, output: c.output, error: c.error, stdin: c.stdin,
      question: mode === 'ask' ? q.value.trim() : '', prev: mode === 'easier' ? prev : '',
      solution: l.solution, starter: l.starter
    };
    if (mode === 'ask' && !body.question) { q.focus(); return; }
    busy = true; paint(); say('생각하는 중…', 'wait');
    const tok = signedIn() ? await auth.token?.() : null;
    if (tok) body.token = tok; else if (get(PASS_KEY)) { body.pass = get(PASS_KEY); body.who = myId(); }
    else { busy = false; say(signedIn() ? AI_SAY.busy : AI_SAY.pass, 'note'); paint(); return; }
    let r;
    try {
      const res = await fetchImpl(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      r = await res.json().catch(() => ({ ok: false, why: 'busy' }));
    } catch { r = { ok: false, why: navigator.onLine === false ? 'offline' : 'busy' }; }
    busy = false;
    if (r.ok) {
      prev = r.text; say(r.text);
      left.textContent = `오늘 ${r.left}번 남음` + (body.token ? ' · 내 계정' : '');
      if (mode === 'ask') q.value = '';
    } else {
      if (r.why === 'pass') { set(PASS_KEY, ''); }
      if (r.why === 'person') left.textContent = '오늘 0번 남음';
      say(AI_SAY[r.why] || AI_SAY.busy, 'note');
    }
    paint();
  }

  passRow.addEventListener('submit', async e => {
    e.preventDefault();
    const pass = passIn.value.trim(); if (!pass) return;
    passBtn.disabled = true;
    let r;
    try { r = await (await fetchImpl(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mode: 'check', pass }) })).json(); }
    catch { r = { ok: false, why: 'busy' }; }
    passBtn.disabled = false;
    if (r.ok) { set(PASS_KEY, pass); passIn.value = ''; say('반가워요! 막히면 아래 단추를 눌러 물어보세요. 정답 대신 스스로 찾을 수 있게 도와 드려요.', 'note'); }
    else say(AI_SAY[r.why] || AI_SAY.busy, 'note');
    paint();
  });
  btns.addEventListener('click', e => { const b = e.target.closest('.ai-btn'); if (b && !b.disabled) send(b.dataset.mode); });
  ask.addEventListener('submit', e => { e.preventDefault(); send('ask'); });
  // 실습을 바꾸면 칸이 새로 만들어진다 → 떨어져 나간 칸의 듣기는 스스로 걷는다.
  const onNet = () => { if (!box.isConnected) { removeEventListener('online', onNet); removeEventListener('offline', onNet); return; } paint(); };
  addEventListener('online', onNet); addEventListener('offline', onNet);
  const onAcct = () => { if (!box.isConnected) { removeEventListener('coding-lab-account', onAcct); return; } paint(); };
  addEventListener('coding-lab-account', onAcct);
  paint();
  return box;
}
