// 과제(L-3c) 계산: 칸 이름·진도·반 전체·마감·띠 고르기
import test from 'node:test';
import assert from 'node:assert/strict';
import { itemKey, itemLabel, itemState, assignStatus, classAssign, dueInfo, assignProblem, pickBand, fromJson, dayStr } from '../site/js/assign.js';

const course = {
  units: [{ id: 'u1', title: '출력' }, { id: 'u2', title: '변수' }, { id: 'p', title: '프로젝트' }],
  lessons: [{ id: 'a1', unit: 'u1', title: '첫 인사' }, { id: 'a2', unit: 'u1', title: '자기소개' }, { id: 'b1', unit: 'u2', title: '상자' }, { id: 'p1', unit: 'p', title: '계산기' }]
};
const sizes = { puzzle: { u1: 4 }, bug: { u1: 3 } };
const NOW = new Date(2026, 11, 25, 15, 0).getTime();

test('칸 이름·열쇠', () => {
  assert.equal(itemLabel({ k: 'lesson', id: 'a2' }, course), '1단원 2번 「자기소개」');
  assert.equal(itemLabel({ k: 'lesson', id: 'p1' }, course), '프로젝트 1번 「계산기」');
  assert.equal(itemLabel({ k: 'puzzle', unit: 'u1' }, course), '🧩 1단원 조각 맞추기');
  assert.equal(itemLabel({ k: 'bug', unit: 'u2' }, course), '🐞 2단원 버그 잡기');
  assert.equal(itemLabel({ k: 'lesson', id: 'zz' }, course), '없는 실습');
  assert.notEqual(itemKey({ k: 'puzzle', unit: 'u1' }), itemKey({ k: 'bug', unit: 'u1' }));
});

test('칸 진도: 실습은 풀었나, 묶음은 다 풀었나', () => {
  const st = fromJson({ done: { a1: 1 }, puzzle: { u1: [0, 2] }, bugs: { u1: [0, 1, 2] } });
  assert.deepEqual(itemState({ k: 'lesson', id: 'a1' }, st, sizes), { got: 1, need: 1 });
  assert.deepEqual(itemState({ k: 'lesson', id: 'a2' }, st, sizes), { got: 0, need: 1 });
  assert.deepEqual(itemState({ k: 'puzzle', unit: 'u1' }, st, sizes), { got: 2, need: 4 });
  assert.deepEqual(itemState({ k: 'bug', unit: 'u1' }, st, sizes), { got: 3, need: 3 });
  const a = { items: [{ k: 'lesson', id: 'a1' }, { k: 'puzzle', unit: 'u1' }, { k: 'bug', unit: 'u1' }] };
  assert.deepEqual(assignStatus(a, st, sizes), { done: 2, total: 3, all: false });
});

test('반 전체: 다 함·하는 중·아직', () => {
  const a = { items: [{ k: 'lesson', id: 'a1' }, { k: 'lesson', id: 'a2' }] };
  const r = classAssign(a, [{ name: '1번', done: { a1: 1, a2: 1 } }, { name: '2번', done: { a1: 1 } }, { name: '3번' }], sizes);
  assert.deepEqual(r, { finished: ['1번'], partial: [{ name: '2번', done: 1, total: 2 }], none: ['3번'] });
});

test('마감 글', () => {
  assert.equal(dueInfo(null, NOW).text, '마감 없음');
  assert.equal(dueInfo('2026-12-25', NOW).text, '오늘 마감');
  assert.equal(dueInfo('2026-12-26', NOW).text, '내일 마감');
  assert.deepEqual([dueInfo('2026-12-28', NOW).text, dueInfo('2026-12-28', NOW).cls], ['D-3', 'soon']);
  assert.equal(dueInfo('2027-01-05', NOW).cls, 'far');
  assert.equal(dueInfo('2026-12-20', NOW).text, '마감 지남');
  assert.equal(dayStr(NOW), '2026-12-25');
});

test('낼 수 있는지', () => {
  assert.match(assignProblem({ title: ' ', items: [{ k: 'lesson', id: 'a1' }] }, NOW), /이름/);
  assert.match(assignProblem({ title: '과제', items: [] }, NOW), /하나 이상/);
  assert.match(assignProblem({ title: '과제', items: Array(31).fill({ k: 'lesson', id: 'a1' }) }, NOW), /30칸/);
  assert.match(assignProblem({ title: '과제', items: [{ k: 'lesson', id: 'a1' }], due: '2026-12-01' }, NOW), /지났/);
  assert.equal(assignProblem({ title: '과제', items: [{ k: 'lesson', id: 'a1' }], due: '2026-12-30' }, NOW), null);
});

test('띠: 다 한 과제는 빼고 마감이 가까운 것', () => {
  const st = fromJson({ done: { a1: 1 } });
  const list = [
    { id: 'x', lang: 'py', title: '먼 과제', due: '2027-01-10', items: [{ k: 'lesson', id: 'a2' }] },
    { id: 'y', lang: 'py', title: '다 함', due: '2026-12-26', items: [{ k: 'lesson', id: 'a1' }] },
    { id: 'z', lang: 'py', title: '가까운 과제', due: '2026-12-27', items: [{ k: 'lesson', id: 'b1' }] }];
  assert.equal(pickBand(list, () => st, () => sizes, NOW).a.id, 'z');
  assert.equal(pickBand([list[1]], () => st, () => sizes, NOW), null);
});
