// 버그 잡기(R-2) 규칙
import test from 'node:test';
import assert from 'node:assert/strict';
import { changedLines, judgeBug, bugProblems } from '../site/js/bug-check.js';
import { BUG_LANGS } from '../site/js/bugs/index.js';

const B = { t: 't', q: 'q', kind: 'logic', code: 'a = 1\nb = 2\nprint(a - b)', fix: 'a = 1\nb = 2\nprint(a + b)', bad: [3], out: '3', hint: 'h', why: 'w' };
test('바뀐 줄 세기', () => {
  assert.deepEqual(changedLines(B.code, B.fix), [3]);
  assert.deepEqual(changedLines('a\nb', 'a\nb\nc'), [3]);
  assert.deepEqual(changedLines('a  \nb', 'a\nb'), []);
});
test('판정: 결과가 맞고 적게 고쳐야 정답, 안 바꿈·오류·틀린 결과·너무 많이 바꿈은 알려 줌', () => {
  assert.equal(judgeBug(B, B.fix, { ok: true, stdout: '3\n' }).ok, true);
  assert.equal(judgeBug(B, B.code, { ok: true, stdout: '-1' }).why, 'same');
  assert.equal(judgeBug(B, B.fix, { ok: false, error: 'x' }).why, 'error');
  assert.equal(judgeBug(B, 'a = 1\nb = 2\nprint(a * b)', { ok: true, stdout: '2' }).why, 'wrong');
  assert.equal(judgeBug(B, 'x\ny\nz\nprint(3)\nw', { ok: true, stdout: '3' }).why, 'toomany');
});
test('형식 검사가 잘못을 잡음', () => {
  const bad = bugProblems({ u1: [{ ...B, bad: [2] }, { ...B, kind: 'x' }] }, ['u1', 'u2']);
  assert(bad.some(x => x.includes('u2')) && bad.some(x => x.includes('바뀐 줄')) && bad.some(x => x.includes('kind')) && bad.some(x => x.includes('3개')));
});
test('네 언어 버그 파일 형식(채워진 언어)', async () => {
  for (const l of BUG_LANGS) {
    const all = (await import(`../site/js/bugs/${l}.js`)).default;
    if (!Object.keys(all).length) continue;
    const units = (await import(`../site/js/courses/${l}.js`)).default.units.map(u => u.id);
    const bad = bugProblems(all, Object.keys(all).length === units.length ? units : null);
    assert.deepEqual(bad, [], l + ': ' + bad.join(' | '));
  }
});
