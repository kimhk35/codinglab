// 반 화면(L-3b) 요약 규칙
import test from 'node:test';
import assert from 'node:assert/strict';
import { studentSummary, classSummary, sortStudents, heatColor, ago } from '../site/js/class-view.js';
import { dayKey } from '../site/js/daily.js';

const course = { units: [{ id: 'u1', title: '출력' }, { id: 'u2', title: '변수' }], lessons: [
  { id: 'a1', unit: 'u1', title: '첫 인사' }, { id: 'a2', unit: 'u1', title: '둘째' }, { id: 'b1', unit: 'u2', title: '변수 만들기' }, { id: 'b2', unit: 'u2', title: '바꾸기' }] };
const NOW = new Date(2026, 11, 25, 15, 0).getTime();
const today = new Date(NOW).toISOString();

test('학생 한 명: 진도·지금 단원·별·퀴즈·막힘', () => {
  const s = studentSummary({ name: '7번', seen: today, done: { a1: 1, a2: 1 }, stars: { a1: 3, a2: 1 }, quiz: { u1: { s: 2, r: 9, n: 12 } }, miss: { b1: 4, a2: 5 }, daily: [dayKey(NOW)] }, course, NOW);
  assert.equal(s.doneN, 2); assert.equal(s.unit, 'u2'); assert.equal(s.stars, 4);
  assert.deepEqual(s.quiz, { r: 9, n: 12 }); assert.equal(s.streak, 1); assert.equal(s.today, true);
  assert.deepEqual(s.stuck.map(x => x.id), ['b1']); assert.deepEqual(s.hard.map(x => x.id), ['a2']);
  assert.equal(s.state, 'stuck');
  assert.deepEqual(s.perUnit.map(u => u.done + '/' + u.total), ['2/2', '0/2']);
});
test('오래 안 들어온 학생은 쉬는 중, 다 끝내면 지금 단원은 마지막 단원', () => {
  const old = new Date(NOW - 6 * 86400000).toISOString();
  assert.equal(studentSummary({ name: 'x', seen: old }, course, NOW).state, 'rest');
  assert.equal(studentSummary({ name: 'x', seen: null }, course, NOW).state, 'rest');
  assert.equal(studentSummary({ name: 'x', seen: today, done: { a1: 1, a2: 1, b1: 1, b2: 1 } }, course, NOW).unit, 'u2');
});
test('반 전체: 숫자·지도·많이 틀리는 실습', () => {
  const sum = classSummary({ students: [
    { name: '1번', seen: today, done: { a1: 1 }, miss: { a2: 3 } },
    { name: '2번', seen: today, done: { a1: 1, a2: 1 }, miss: { a2: 4 } },
    { name: '3번', seen: null, miss: { a2: 3 } }] }, course, NOW);
  assert.deepEqual(sum.cards, { n: 3, today: 2, avg: 1, stuck: 2 });
  assert.equal(sum.heat[0].cells[0].pct, 67); assert.deepEqual(sum.heat[0].cells[1].solved, ['2번']);
  assert.equal(sum.hot[0].id, 'a2'); assert.equal(sum.hot[0].missed.length, 3);
});
test('학생이 없어도 깨지지 않음', () => {
  const sum = classSummary({ students: [] }, course, NOW);
  assert.deepEqual(sum.cards, { n: 0, today: 0, avg: 0, stuck: 0 }); assert.equal(sum.hot.length, 0);
});
test('줄 세우기·색·시각', () => {
  const list = [{ name: '10번', doneN: 1, seen: 1 }, { name: '2번', doneN: 5, seen: 2 }];
  assert.deepEqual(sortStudents(list, 'name').map(s => s.name), ['2번', '10번']);
  assert.deepEqual(sortStudents(list, 'done', -1).map(s => s.name), ['2번', '10번']);
  assert.equal(heatColor(100), 'h4'); assert.equal(heatColor(0), 'h0'); assert.equal(heatColor(40), 'h2');
  assert.equal(ago(NOW - 30000, NOW), '방금'); assert.equal(ago(NOW - 86400000, NOW), '어제'); assert.equal(ago(null, NOW), '아직 없음');
});
