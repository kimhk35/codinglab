// 오늘의 문제(R-4) 규칙
import test from 'node:test';
import assert from 'node:assert/strict';
import { dailyPick, streak, weekCells, dayKey } from '../site/js/daily.js';
import py from '../site/js/courses/py.js';

test('같은 날·같은 진도면 같은 문제, 날이 바뀌면 대체로 다른 문제', () => {
  const a = dailyPick(py, [], '2026-12-26', 'py'), b = dailyPick(py, [], '2026-12-26', 'py');
  assert.equal(a.lesson.id, b.lesson.id);
  const ids = new Set(Array.from({ length: 20 }, (_, i) => dailyPick(py, [], `2026-12-${i + 1}`, 'py').lesson.id));
  assert(ids.size > 3, '20일 동안 문제 종류: ' + ids.size);
});
test('배운 단원 안에서만 고름: 아무것도 안 했으면 1단원, 3단원 실습을 끝냈으면 3단원까지', () => {
  for (let i = 1; i <= 30; i++) assert.equal(dailyPick(py, [], `2026-1-${i}`, 'py').lesson.unit, py.units[0].id);
  const u3 = py.lessons.find(l => l.unit === py.units[2].id);
  const ok = new Set(py.units.slice(0, 3).map(u => u.id));
  for (let i = 1; i <= 30; i++) { const p = dailyPick(py, [u3.id], `2026-1-${i}`, 'py'); assert(ok.has(p.lesson.unit)); assert.equal(py.lessons[p.index], p.lesson); assert(p.stars >= 1 && p.stars <= 3); }
});
test('연속: 오늘 안 풀었으면 어제부터 셈, 하루 빠지면 끊김', () => {
  const now = new Date(2026, 11, 26, 10).getTime(), k = n => dayKey(now - n * 864e5);
  assert.equal(streak([k(1), k(2), k(3)], now), 3);
  assert.equal(streak([k(0), k(1), k(2)], now), 3);
  assert.equal(streak([k(0), k(2)], now), 1);
  assert.equal(streak([], now), 0);
});
test('달력: 지난 7일, 오늘이 맨 끝, 요일 글자', () => {
  const now = new Date(2026, 11, 26, 10).getTime(), w = weekCells([dayKey(now)], now);
  assert.equal(w.length, 7); assert(w[6].today && w[6].done); assert.equal(w[6].label, '토'); assert.equal(w[0].date, 20);
});
