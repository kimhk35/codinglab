// AI 선생님 서버 핵심: 진짜 OpenAI·Supabase 대신 가짜 응답으로 흐름을 확인한다(돈 안 듦).
import test from 'node:test';
import assert from 'node:assert/strict';
import { askTeacher, buildPrompt, scrubAnswer, costWon, accountWho } from '../site/api/_teacher.mjs';

const ENV = { OPENAI_API_KEY: 'k', SUPABASE_URL: 'https://x.supabase.co', SUPABASE_SECRET_KEY: 'sb_secret_x', CODINGLAB_CLASS_PASSWORD: '사과나무' };
const WHO = 'a1b2c3d4e5f6a1b2c3d4e5f6';
const base = { pass: '사과나무', who: WHO, mode: 'why', lang: 'Python', task: '1부터 100까지 더하기', code: 'for i in range(1, 100):', output: '4950' };

function fake({ reserve = 'ok:9', answer = 'range 의 끝 숫자는 포함되지 않아요. 끝값을 확인해 볼까요?', fail = false } = {}) {
  const calls = [];
  const f = async (url, opt) => {
    if (url.includes('/auth/v1/user')) { calls.push({ url, auth: opt.headers.Authorization }); return opt.headers.Authorization === 'Bearer a.good.t' ? new Response(JSON.stringify({ id: 'user-1' }), { status: 200 }) : new Response('{}', { status: 401 }); }
    const body = JSON.parse(opt.body);
    calls.push({ url, body });
    if (url.includes('/rpc/codinglab_ai_reserve')) return new Response(JSON.stringify(reserve), { status: 200 });
    if (url.includes('/rpc/codinglab_ai_settle')) return new Response(null, { status: 204 });
    if (url.includes('api.openai.com')) {
      if (fail) return new Response(JSON.stringify({ error: { message: 'x' } }), { status: 500 });
      return new Response(JSON.stringify({ output: [{ content: [{ type: 'output_text', text: answer }] }], usage: { input_tokens: 400, output_tokens: 100 } }), { status: 200 });
    }
    throw new Error('모르는 주소 ' + url);
  };
  return { f, calls };
}

test('로그인(L-2): 진짜 로그인 표면 수업 암호 없이 통과, 하루 횟수는 계정 번호로 셈', async () => {
  const { f, calls } = fake();
  const { pass, who, ...noPass } = base;
  const r = await askTeacher({ ...noPass, token: 'a.good.t' }, ENV, f);
  assert.equal(r.status, 200);
  const res = calls.find(c => c.url.includes('reserve')).body;
  assert.equal(res.p_who, accountWho('user-1')); assert.match(res.p_who, /^[a-f0-9]{32}$/);
  assert.equal((await askTeacher({ mode: 'check', token: 'a.good.t' }, ENV, f)).status, 200);
});
test('로그인(L-2): 가짜·끝난 로그인 표는 401 login — 돈 드는 호출 없음', async () => {
  const { f, calls } = fake();
  for (const token of ['a.bad.t', 'not-a-jwt', 'x'.repeat(5000)]) {
    const r = await askTeacher({ ...base, token }, ENV, f);
    assert.equal(r.status, 401); assert.equal(r.json.why, 'login');
  }
  assert.ok(!calls.some(c => c.url.includes('reserve') || c.url.includes('openai')));
});
test('로그인(L-2): 수업 암호를 안 정해 둔 서버도 로그인한 학생은 쓸 수 있음', async () => {
  const { f } = fake(); const { CODINGLAB_CLASS_PASSWORD, ...env } = ENV;
  assert.equal((await askTeacher({ ...base, token: 'a.good.t' }, env, f)).status, 200);
  assert.equal((await askTeacher(base, env, f)).json.why, 'off');
});

test('설정이 없으면 꺼짐(off)', async () => {
  const r = await askTeacher(base, {});
  assert.equal(r.status, 503); assert.equal(r.json.why, 'off');
});

test('수업 암호가 틀리면 401, 맞으면 check 통과 — 돈 드는 호출 없음', async () => {
  const { f, calls } = fake();
  assert.equal((await askTeacher({ ...base, pass: '틀림' }, ENV, f)).status, 401);
  const ok = await askTeacher({ mode: 'check', pass: ' 사과나무 ' }, ENV, f);
  assert.equal(ok.status, 200); assert.equal(ok.json.ok, true);
  assert.equal(calls.length, 0);
});

test('익명 번호·모드가 이상하면 거절', async () => {
  const { f } = fake();
  assert.equal((await askTeacher({ ...base, who: '홍길동' }, ENV, f)).status, 400);
  assert.equal((await askTeacher({ ...base, mode: 'hack' }, ENV, f)).status, 400);
  assert.equal((await askTeacher({ ...base, mode: 'ask', question: '  ' }, ENV, f)).status, 400);
});

test('한 사람 한도·전체 금액 한도에 걸리면 OpenAI 를 부르지 않음', async () => {
  for (const [reserve, why] of [['person', 'person'], ['budget', 'budget']]) {
    const { f, calls } = fake({ reserve });
    const r = await askTeacher(base, ENV, f);
    assert.equal(r.status, 429); assert.equal(r.json.why, why);
    assert.ok(!calls.some(c => c.url.includes('openai')));
  }
});

test('기본 한도 값(하루 10번·3,000원)과 기본 모델 luna 를 서버가 정한다', async () => {
  const { f, calls } = fake();
  await askTeacher(base, ENV, f);
  const res = calls.find(c => c.url.includes('reserve')).body;
  assert.equal(res.p_max, 10); assert.equal(res.p_budget, 3000); assert.equal(res.p_who, WHO);
  assert.equal(calls.find(c => c.url.includes('openai')).body.model, 'gpt-6-luna');
  assert.equal(calls.find(c => c.url.includes('openai')).body.store, false);
});

test('대답 성공: 남은 횟수와 함께 돌려주고 실제 비용으로 정산', async () => {
  const { f, calls } = fake();
  const r = await askTeacher(base, ENV, f);
  assert.equal(r.status, 200); assert.equal(r.json.left, 9); assert.match(r.json.text, /끝 숫자/);
  const settle = calls.find(c => c.url.includes('settle')).body;
  assert.equal(settle.p_undo, false);
  const est = calls.find(c => c.url.includes('reserve')).body.p_est;
  assert.ok(Math.abs(est + settle.p_delta - costWon('gpt-6-luna', 400, 100)) < 0.02);
});

test('OpenAI 가 실패하면 잡아 둔 자리를 되돌림', async () => {
  const { f, calls } = fake({ fail: true });
  const r = await askTeacher(base, ENV, f);
  assert.equal(r.status, 502);
  const settle = calls.find(c => c.url.includes('settle')).body;
  assert.equal(settle.p_undo, true); assert.ok(settle.p_delta < 0);
});

test('대답에 정답 줄이 있으면 가림(처음 코드에 있던 줄은 그대로)', async () => {
  const solution = 'total = 0\nfor i in range(1, 101):\n    total = total + i\nprint(total)';
  const starter = 'total = 0\nfor i in range(1, 100):\n    total = total + i\nprint(total)';
  const s = scrubAnswer('이렇게 하면 돼요.\n```python\nfor i in range(1, 101):\n```\n`total = total + i` 는 그대로예요.', solution, starter);
  assert.equal(s.leaked, true);
  assert.doesNotMatch(s.text, /range\(1, 101\)/);
  assert.match(s.text, /total = total \+ i/);
  const { f } = fake({ answer: 'for i in range(1, 101):' });
  const r = await askTeacher({ ...base, solution, starter }, ENV, f);
  assert.equal(r.json.hidden, true); assert.doesNotMatch(r.json.text, /101/);
});

test('보내는 글에는 정답·이름이 들어가지 않고, 긴 코드는 잘림', () => {
  const p = buildPrompt({ ...base, solution: 'SECRET_SOLUTION', name: '김학생', code: 'x'.repeat(9000) });
  assert.doesNotMatch(p.input, /SECRET_SOLUTION|김학생/);
  assert.match(p.input, /뒷부분 생략/);
  assert.match(p.instructions, /정답 코드나 고친 코드를 절대 쓰지 마/);
});
