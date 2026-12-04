import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkCourse } from '../site/js/course-check.js';

const lesson = (o = {}) => ({
  id: 'py-u1-01', unit: 'u1', kind: 'change', title: '제목', time: 3, lead: '설명', task: '할 일',
  hints: ['a', 'b', 'c'], starter: 'print(1)', solution: 'print(2)', cases: [{ stdin: [], expected: '2' }], note: '문법', ...o
});
const course = (ls = [lesson()]) => ({ lang: 'py', name: 'Python', ext: 'py', units: [{ id: 'u1', title: '출력과 값', goal: '목표' }], lessons: ls });

test('올바른 과정은 오류 없음', () => assert.deepEqual(checkCourse(course()), []));
test('힌트가 3개가 아니면 오류', () => assert.equal(checkCourse(course([lesson({ hints: ['a'] })])).length, 1));
test('id 중복이면 오류', () => assert.equal(checkCourse(course([lesson(), lesson()])).length, 1));
test('blank 인데 starter 에 ___ 없으면 오류', () => assert.equal(checkCourse(course([lesson({ kind: 'blank' })])).length, 1));
test('cases 가 비면 오류', () => assert.equal(checkCourse(course([lesson({ cases: [] })])).length, 1));
test('unit 이 units 에 없으면 오류', () => assert.equal(checkCourse(course([lesson({ unit: 'u9' })])).length, 1));
test('모르는 kind 면 오류', () => assert.equal(checkCourse(course([lesson({ kind: 'quiz' })])).length, 1));
test('오류 문장에 실습 id 가 들어감', () => assert.match(checkCourse(course([lesson({ hints: [] })]))[0], /py-u1-01/));

test('실제 Python 과정 데이터가 형식 검사를 통과', async () => {
  const py = (await import('../site/js/courses/py.js')).default;
  assert.deepEqual(checkCourse(py), []);
  assert.ok(py.lessons.filter(l => l.unit === 'u1').length >= 6, '1단원 실습 6개 이상');
  for (const k of ['read', 'follow', 'change', 'blank', 'write']) assert.ok(py.lessons.some(l => l.kind === k), k + ' 활동 없음');
});
