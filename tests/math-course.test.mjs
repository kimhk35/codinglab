import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseMath, mathSpeech } from '../site/js/math-text.js';
import { checkCourse } from '../site/js/course-check.js';
import { existsSync } from 'node:fs';

test('수학 글: [[분자|분모]]는 분수, √{…}는 제곱근, 줄바꿈은 줄', () => {
  const p = parseMath('넓이 = [[a × b|2]]\n빗변 = √{a² + b²}');
  assert.deepEqual(p.map(x => x.t), ['text', 'frac', 'br', 'text', 'sqrt']);
  assert.equal(p[1].top[0].v, 'a × b'); assert.equal(p[1].bot[0].v, '2');
  assert.equal(p[4].v[0].v, 'a² + b²');
});
test('수학 글: 분수 안의 제곱근, 짝이 안 맞는 괄호는 글자 그대로', () => {
  const p = parseMath('[[√{2}|2]] 와 [[닫힘 없음');
  assert.equal(p[0].t, 'frac'); assert.equal(p[0].top[0].t, 'sqrt');
  assert.equal(p.at(-1).v, ' 와 [[닫힘 없음');
});
test('수학 글: 읽어 주는 말은 「4분의 3」', () => assert.equal(mathSpeech('확률 [[3|4]]'), '확률 4분의 3'));

const ml = (o = {}) => ({ id: 'pym-n1-01', unit: 'n1', kind: 'write', title: '제목', time: 5, lead: '설명', task: '할 일', hints: ['a', 'b', 'c'],
  starter: '', solution: 'print(1)', cases: [{ stdin: [], expected: '1' }], note: '문법', grade: '중1', topic: '소인수분해', needs: '반복', math: '공식', check: '확인', ...o });
const mc = ls => ({ lang: 'py', math: true, units: [{ id: 'n1', title: '수와 연산', goal: '목표' }], lessons: ls });
test('수학 과정 검사: 올바르면 통과', () => assert.deepEqual(checkCourse(mc([ml()])), []));
test('수학 과정 검사: 학년·수학 칸이 없거나 빗금 분수면 오류', () => {
  assert.equal(checkCourse(mc([ml({ grade: '초6' })])).length, 1);
  assert.equal(checkCourse(mc([ml({ math: '' })])).length, 1);
  assert.match(checkCourse(mc([ml({ check: '확률은 1/6 이에요' })]))[0], /빗금/);
});

for (const [f, name, pre] of [['py', 'Python', 'pym-'], ['r', 'R', 'rm-'], ['c', 'C', 'cm-'], ['m', 'MATLAB', 'mm-']]) {
  test(name + ' 수학 과정: 4단원 × 10개, 형식 검사 통과', { skip: !existsSync(new URL('../site/js/courses/' + f + '-math.js', import.meta.url)) }, async () => {
    const c = (await import('../site/js/courses/' + f + '-math.js')).default;
    assert.deepEqual(checkCourse(c), []);
    assert.equal(c.lessons.length, 40);
    assert.equal(c.lang, f);
    for (const u of ['n1', 'n2', 'n3', 'n4']) assert.equal(c.lessons.filter(l => l.unit === u).length, 10, u);
    assert.ok(c.lessons.every(l => l.id.startsWith(pre)));
  });
}
