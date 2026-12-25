import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkCourse } from '../site/js/course-check.js';
import { PLUS_LANGS } from '../site/js/courses/plus-index.js';

const base = o => ({ id: 'x-c1-01', unit: 'c1', kind: 'write', title: '제목', lead: '설명', task: '할 일', hints: ['a', 'b', 'c'], time: 5,
  starter: '', solution: 'print(1)', cases: [{ stdin: [], expected: '1' }], note: '문법', ...o });
const pc = ls => ({ lang: 'py', plus: true, units: [{ id: 'c1', title: '재귀', goal: '목표' }], lessons: ls });

test('도전 실습: 도전 문제는 검사 사례 5개 이상', () => {
  assert.equal(checkCourse(pc([base({ challenge: true })])).length, 1);
  const five = Array.from({ length: 5 }, () => ({ stdin: [], expected: '1' }));
  assert.deepEqual(checkCourse(pc([base({ challenge: true, cases: five })])), []);
});
test('도전 실습: challenge 는 도전 실습 과정 밖에서는 못 씀', () => {
  assert.equal(checkCourse({ ...pc([base({ challenge: true, cases: Array(5).fill({ stdin: [], expected: '1' }) })]), plus: false }).length, 1);
});

const PRE = { py: 'pyp-', r: 'rp-', c: 'cp-', m: 'mp-' }, NAME = { py: 'Python', r: 'R', c: 'C', m: 'MATLAB' };
for (const f of PLUS_LANGS) {
  test(NAME[f] + ' 도전 실습: 5단원 × 10개, 단원마다 도전 문제 2개, 형식 검사 통과', async () => {
    const c = (await import('../site/js/courses/' + f + '-plus.js')).default;
    assert.deepEqual(checkCourse(c), []);
    assert.equal(c.lang, f); assert.ok(c.plus);
    assert.equal(c.lessons.length, 50);
    for (const u of ['c1', 'c2', 'c3', 'c4', 'c5']) {
      const ls = c.lessons.filter(l => l.unit === u);
      assert.equal(ls.length, 10, u);
      assert.deepEqual(ls.map(l => Boolean(l.challenge)), [...Array(8).fill(false), true, true], u + ' 마지막 두 개만 도전 문제');
    }
    assert.ok(c.lessons.every(l => l.id.startsWith(PRE[f])));
  });
}
