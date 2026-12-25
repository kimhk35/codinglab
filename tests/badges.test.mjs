import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BADGES, BADGE_CATS, newBadges, longestStreak } from '../site/js/badges.js';
import py from '../site/js/courses/py.js';

const ctx = (st = {}, stats = {}) => ({ st: { done: {}, stars: {}, quiz: {}, cards: {}, ...st }, stats, basic: { py }, now: 0 });
const ids = c => newBadges(c).map(b => b.id);

test('배지: 36개, 분류 12·6·12·6, 이름·아이콘·조건 모두 있음, id 겹침 없음', () => {
  assert.equal(BADGES.length, 36);
  assert.deepEqual(BADGE_CATS.map(c => BADGES.filter(b => b.cat === c.id).length), [12, 6, 12, 6]);
  assert.equal(new Set(BADGES.map(b => b.id)).size, 36);
  for (const b of BADGES) { assert.ok(b.icon && b.name && b.how && typeof b.test === 'function', b.id); }
  assert.ok(BADGES.filter(b => b.secret).every(b => b.cat === 'secret'));
});
test('배지: 아무것도 안 했으면 하나도 없음', () => assert.deepEqual(ids(ctx()), []));
test('배지: 첫 완료·첫 실행·1단원·별', () => {
  const u1 = Object.fromEntries(py.lessons.filter(l => l.unit === 'u1').map(l => [l.id, 1]));
  const got = ids(ctx({ done: { py: u1 }, stars: { py: Object.fromEntries(Object.keys(u1).map(k => [k, 3])) } }, { runs: 1 }));
  for (const id of ['first', 'run1', 'unit1']) assert.ok(got.includes(id), id);
  assert.equal(got.includes('star10'), Object.keys(u1).length * 3 >= 10);
  assert.ok(!got.includes('loop') && !got.includes('grad'));
});
test('배지: 이미 받은 것은 다시 안 줌', () => assert.deepEqual(newBadges(ctx({}, { runs: 3 }), { run1: 1 }).map(b => b.id), []));
test('배지: 연속 일수는 끊기면 다시 셈, 같은 날은 한 번', () => {
  assert.equal(longestStreak(['2026-12-1', '2026-12-2', '2026-12-2', '2026-12-4', '2026-12-5', '2026-12-6']), 3);
  assert.equal(longestStreak(['2026-12-31', '2027-1-1']), 2);
  assert.equal(longestStreak([]), 0);
  assert.ok(ids(ctx({}, { days: ['2026-12-23', '2026-12-24', '2026-12-25'] })).includes('days3'));
});
test('배지: 수학·도전·퀴즈 만점·숨은 배지', () => {
  const math = Object.fromEntries(Array.from({ length: 10 }, (_, i) => ['pym-n1-' + i, 1]));
  const got = ids(ctx({ done: { py: math }, quiz: { r: { u1: { s: 3, r: 12, n: 12 } } } }, { challenge: 1, fast: 1, passDark: 1 }));
  for (const id of ['math10', 'quiz', 'ch1', 'fast', 'dark', 'langs4'].slice(0, 5)) assert.ok(got.includes(id), id);
  assert.ok(!got.includes('ch10'));
});

// ---------- 다음 배지까지(Q-3 ⑤) ----------
import { badgeProgress, nextBadge, BADGES as ALL } from '../site/js/badges.js';
test('다음 배지: 숨은 배지는 막대 없음, 시작한 것 중 가장 가까운 것', () => {
  const ctx = { st: { done: {}, stars: {} }, stats: { runs: 5, steps: 8, dict: 3 }, basic: {}, now: 0 };
  assert.equal(badgeProgress(ALL.find(b => b.id === 'run100'), ctx), null);
  assert.deepEqual(badgeProgress(ALL.find(b => b.id === 'step10'), ctx), { now: 8, need: 10 });
  const nx = nextBadge(ctx, {});
  assert.equal(nx.badge.id, 'step10');
  assert.equal(nextBadge(ctx, { step10: 1 }).badge.id, 'dict30');
  assert.equal(nextBadge({ st: { done: {} }, stats: {}, basic: {} }, {}), null);
});
