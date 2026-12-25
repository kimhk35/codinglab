// 학습 보고서·수료증(R-6) 자료
import test from 'node:test';
import assert from 'node:assert/strict';
import { reportData } from '../site/js/report.js';
import py from '../site/js/courses/py.js';

const fakeP = (doneIds, extra = {}) => ({
  isDone: (l, id) => doneIds.includes(id), starsOf: (l, id) => (doneIds.includes(id) ? 2 : 0), quizOf: (l, u) => (u === 'u1' ? { s: 3, r: 12, n: 12 } : null),
  puzzleOf: (l, u) => (u === 'u1' ? [0, 1] : []), bugOf: () => [], reviewOf: (l, id) => extra[id] || null, stats: () => ({ days: ['a', 'b'] })
});
test('보고서: 단원마다 실습·별·퀴즈·퍼즐 수, 합계, 다 안 했으면 수료증 없음', () => {
  const u1 = py.lessons.filter(l => l.unit === 'u1').map(l => l.id);
  const d = reportData({ course: py, lang: 'py', p: fakeP(u1, { [u1[2]]: { miss: 3 } }), extra: { puzzles: { u1: 4 }, bugs: { u1: 3 } }, badges: [{ id: 'a', icon: '⭐', name: '가' }, { id: 'b', icon: '🌙', name: '나' }], have: { a: 1 }, streakDays: 2 });
  assert.equal(d.units[0].done, u1.length); assert.equal(d.units[0].stars, u1.length * 2); assert.equal(d.units[0].quiz, '12 / 12');
  assert.equal(d.units[0].puzzle, 2); assert.equal(d.units[0].puzzleN, 4); assert.equal(d.units[1].done, 0);
  assert.equal(d.totals.done, u1.length); assert.equal(d.totals.total, py.lessons.length); assert.equal(d.totals.badges, 1); assert.equal(d.totals.days, 2); assert.equal(d.totals.streak, 2);
  assert.equal(d.complete, false); assert.equal(d.tough[0].miss, 3); assert.deepEqual(d.badgeList, ['⭐ 가']);
});
test('보고서: 기본 과정을 다 마치면 수료증', () => {
  const d = reportData({ course: py, lang: 'py', p: fakeP(py.lessons.map(l => l.id)) });
  assert.equal(d.complete, true); assert.equal(d.totals.stars, py.lessons.length * 2);
});
