// AI 선생님 서버 핵심(Vercel 함수 ai-teacher.mjs 와 로컬 미리보기 서버가 함께 쓴다). 열쇠는 env 로만 받는다.
// 흐름: 로그인 표(token) 또는 수업 암호 확인 → 오늘 사용량 자리 잡기(Supabase) → OpenAI 에 묻기 → 정답 코드 가리기 → 실제 비용으로 정산
// 로그인(L-2): token 이 오면 Supabase 에 진짜 계정인지 물어 보고, 하루 횟수는 계정마다 센다(번호 = 계정 id 의 해시, 이름·이메일은 안 남김).
import { createHash, timingSafeEqual } from 'node:crypto';

// 달러 / 100만 토큰 [보낼 때, 받을 때] (2026-12 가격, 바뀌면 여기만 고친다)
export const PRICES = { 'gpt-6-luna': [0.10, 0.50], 'gpt-6.3-astra': [8, 40] };
export const WON_PER_USD = 1450;
export const MODES = ['why', 'hint', 'easier', 'ask', 'check'];
const LIMITS = { code: 6000, output: 2500, error: 1500, question: 300, prev: 1500, task: 1200, solution: 6000, stdin: 500 };

export function costWon(model, inTok, outTok) {
  const [a, b] = PRICES[model] || PRICES['gpt-6.3-astra'];
  return ((inTok * a + outTok * b) / 1e6) * WON_PER_USD;
}

const RULES = `너는 프로그래밍을 처음 배우는 한국 학생을 돕는 다정한 코딩 선생님이야.
반드시 지킬 것:
1. 정답 코드나 고친 코드를 절대 쓰지 마. 학생 코드의 줄을 고쳐서 보여 주지도 마. 예가 꼭 필요하면 과제와 다른 이름을 쓴 한 줄짜리 예만 써.
2. 쉬운 한국어 존댓말(-요)로 3~5문장만 써. 전문용어는 처음 나올 때 쉬운 말로 풀어 줘.
3. 학생이 스스로 찾도록, 마지막은 "○○을 확인해 볼까요?" 같은 질문 하나로 끝내.
4. 과제와 상관없는 부탁(다른 숙제, 정답 통째로 요구, 다른 주제)은 정중히 거절하고 과제로 돌아오게 해.
5. 이름·학교·연락처 같은 개인정보는 묻지도 기억하지도 마.
6. 마크다운 제목·표는 쓰지 말고, 코드 이름은 \`이렇게\` 감싸.`;

const ASK = {
  why: '학생이 "왜 틀렸어요?"를 눌렀어. 실행 결과·오류·기대와 다른 점을 보고, 무엇이 문제인지 원인만 짚어 줘. 고치는 코드는 주지 마.',
  hint: '학생이 "힌트 하나만"을 눌렀어. 다음에 해 볼 일 딱 한 가지만 짧게 알려 줘.',
  easier: '학생이 "더 쉽게 말해 주세요"를 눌렀어. 아래 [앞 설명]을 더 쉬운 말과 생활 속 비유로 다시 설명해 줘.',
  ask: '학생이 직접 질문했어. [학생 질문]에 답해 줘.'
};

const cut = (s, n) => { s = String(s ?? ''); return s.length > n ? s.slice(0, n) + '\n…(뒷부분 생략)' : s; };

export function buildPrompt(b) {
  const parts = [
    `[언어] ${cut(b.lang, 20)}`,
    `[과제] ${cut(b.task, LIMITS.task)}`,
    `[학생 코드]\n${cut(b.code, LIMITS.code)}`,
    b.stdin ? `[입력칸]\n${cut(b.stdin, LIMITS.stdin)}` : '',
    `[실행 결과]\n${cut(b.output, LIMITS.output) || '(아직 실행하지 않았거나 출력 없음)'}`,
    b.error ? `[오류]\n${cut(b.error, LIMITS.error)}` : '',
    b.mode === 'easier' ? `[앞 설명]\n${cut(b.prev, LIMITS.prev)}` : '',
    b.mode === 'ask' ? `[학생 질문]\n${cut(b.question, LIMITS.question)}` : ''
  ].filter(Boolean);
  return { instructions: RULES + '\n\n' + ASK[b.mode], input: parts.join('\n\n') };
}

// 대답에 모범 답안의 줄이 그대로 들어 있으면 가린다(처음 코드에 이미 있던 줄은 괜찮다).
export function scrubAnswer(text, solution = '', starter = '') {
  const norm = s => String(s).replace(/`/g, '').replace(/\s+/g, '');
  const given = new Set(String(starter).split('\n').map(norm));
  const keys = String(solution).split('\n').map(norm).filter(l => l.length >= 6 && !given.has(l) && !/^[{}()[\];]*$/.test(l) && !/^(#include|importmath|library\()/.test(l));
  let leaked = false;
  const lines = String(text).split('\n').map(line => {
    const n = norm(line);
    if (n.length >= 6 && keys.some(k => n === k || (k.length >= 12 && n.includes(k)))) { leaked = true; return '(정답 줄이라 가렸어요. 이 부분은 직접 써 보세요!)'; }
    return line;
  });
  let out = lines.join('\n');
  if (leaked) out = out.replace(/```[^\n]*\n(?:\(정답 줄이라 가렸어요\. 이 부분은 직접 써 보세요!\)\n?)+```/g, '(정답 줄이라 가렸어요. 이 부분은 직접 써 보세요!)');
  return { text: out, leaked };
}

function samePass(a, b) {
  const h = s => createHash('sha256').update(String(s ?? '')).digest();
  return Boolean(b) && timingSafeEqual(h(String(a ?? '').trim()), h(String(b).trim()));
}

async function rpc(env, fn, args, fetchImpl) {
  const key = env.SUPABASE_SECRET_KEY;
  const headers = { apikey: key, 'Content-Type': 'application/json' };
  if (key.startsWith('eyJ')) headers.Authorization = 'Bearer ' + key;
  const r = await fetchImpl(env.SUPABASE_URL.replace(/\/$/, '') + '/rest/v1/rpc/' + fn, { method: 'POST', headers, body: JSON.stringify(args) });
  if (!r.ok) throw new Error('usage store ' + r.status);
  return r.status === 204 ? null : r.json();
}

function answerText(data) {
  const parts = [];
  for (const o of data.output || []) for (const c of o.content || []) if (c.type === 'output_text' && c.text) parts.push(c.text);
  return (parts.join('') || data.output_text || '').trim();
}

/** OpenAI 에 한 번 묻는다 → { text, inTok, outTok } */
export async function callModel(env, model, prompt, fetchImpl = fetch, timeoutMs = 30000) {
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), timeoutMs);
  try {
    const r = await fetchImpl('https://api.openai.com/v1/responses', {
      method: 'POST', signal: ac.signal,
      headers: { Authorization: 'Bearer ' + env.OPENAI_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, instructions: prompt.instructions, input: prompt.input, max_output_tokens: 900, store: false })
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error('openai ' + r.status + ' ' + (data.error?.message || '').slice(0, 200));
    const text = answerText(data);
    if (!text) throw new Error('openai empty');
    return { text, inTok: data.usage?.input_tokens || 0, outTok: data.usage?.output_tokens || 0 };
  } finally { clearTimeout(t); }
}

const json = (status, body) => ({ status, json: body });

/** 로그인 표가 진짜인지 Supabase 에 묻는다 → 계정 id 또는 null */
export async function userFromToken(env, token, fetchImpl = fetch) {
  if (!/^[\w-]+\.[\w-]+\.[\w-]+$/.test(String(token || '')) || String(token).length > 4000) return null;
  try {
    const r = await fetchImpl(env.SUPABASE_URL.replace(/\/$/, '') + '/auth/v1/user', { headers: { apikey: env.CODINGLAB_SUPABASE_PUBLISHABLE_KEY || env.SUPABASE_SECRET_KEY, Authorization: 'Bearer ' + token } });
    if (!r.ok) return null;
    const u = await r.json().catch(() => null);
    return typeof u?.id === 'string' && u.id ? u.id : null;
  } catch { return null; }
}
// 계정 id → 사용량 칸 번호(16진수 32자리, 익명 번호와 같은 모양)
export const accountWho = id => createHash('sha256').update('codinglab-account:' + id).digest('hex').slice(0, 32);

/** 요청 하나를 처리한다. body: { pass, who, mode, lang, task, code, output, error, stdin, question, prev, solution, starter } */
export async function askTeacher(body, env, fetchImpl = fetch) {
  if (!env.OPENAI_API_KEY || !env.SUPABASE_URL || !env.SUPABASE_SECRET_KEY) return json(503, { ok: false, why: 'off' });
  if (!body || typeof body !== 'object' || !MODES.includes(body.mode)) return json(400, { ok: false, why: 'bad' });
  let who;
  if (body.token) {
    const id = await userFromToken(env, body.token, fetchImpl);
    if (!id) return json(401, { ok: false, why: 'login' });
    who = accountWho(id);
  } else {
    if (!env.CODINGLAB_CLASS_PASSWORD) return json(503, { ok: false, why: 'off' });
    if (!samePass(body.pass, env.CODINGLAB_CLASS_PASSWORD)) return json(401, { ok: false, why: 'pass' });
    who = String(body.who || '');
  }
  if (body.mode === 'check') return json(200, { ok: true });
  if (!/^[a-f0-9]{16,40}$/.test(who)) return json(400, { ok: false, why: 'bad' });
  if (body.mode === 'ask' && !String(body.question || '').trim()) return json(400, { ok: false, why: 'bad' });
  if (body.mode === 'easier' && !String(body.prev || '').trim()) return json(400, { ok: false, why: 'bad' });

  const model = env.CODINGLAB_AI_MODEL || 'gpt-6-luna';
  const perPerson = Number(env.CODINGLAB_AI_PER_PERSON || 10), budget = Number(env.CODINGLAB_AI_DAILY_WON || 3000);
  const prompt = buildPrompt(body);
  const est = costWon(model, Math.ceil((prompt.instructions.length + prompt.input.length) / 1.5), 900);
  let got;
  try { got = await rpc(env, 'codinglab_ai_reserve', { p_who: who, p_max: perPerson, p_budget: budget, p_est: Number(est.toFixed(2)) }, fetchImpl); }
  catch { return json(503, { ok: false, why: 'busy' }); }
  if (got === 'person') return json(429, { ok: false, why: 'person', limit: perPerson });
  if (got === 'budget') return json(429, { ok: false, why: 'budget' });
  const left = Number(String(got).split(':')[1] ?? 0);

  let ans;
  try { ans = await callModel(env, model, prompt, fetchImpl); }
  catch {
    await rpc(env, 'codinglab_ai_settle', { p_who: who, p_delta: -Number(est.toFixed(2)), p_undo: true }, fetchImpl).catch(() => {});
    return json(502, { ok: false, why: 'busy' });
  }
  const real = costWon(model, ans.inTok, ans.outTok);
  await rpc(env, 'codinglab_ai_settle', { p_who: who, p_delta: Number((real - est).toFixed(2)), p_undo: false }, fetchImpl).catch(() => {});
  const clean = scrubAnswer(ans.text, String(body.solution || '').slice(0, LIMITS.solution), String(body.starter || '').slice(0, LIMITS.solution));
  return json(200, { ok: true, text: clean.text, left, hidden: clean.leaked });
}
