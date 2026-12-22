// 오늘의 복습(조각 6) 규칙: 3번 이상 틀림·정답 보기 → 3일 뒤 → 7일 뒤 → 끝, 하루 3개.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createProgress, dayStart, REVIEW } from '../site/js/progress.js';

const mem = () => { const m = new Map(); return { getItem: k => m.has(k) ? m.get(k) : null, setItem: (k, v) => m.set(k, String(v)), m }; };
const T0 = new Date(2026, 11, 22, 15, 30).getTime(); // 12월 22일 오후
const at = (days, h = 9) => { const d = new Date(T0); d.setDate(d.getDate() + days); d.setHours(h, 0, 0, 0); return d.getTime(); };
const miss = (p, lang, id, n) => { for (let i = 0; i < n; i++) p.noteMiss(lang, id); };

test('한두 번 틀리고 맞힌 실습은 복습에 안 들어감', () => {
  const p = createProgress(null);
  miss(p, 'py', 'a', 2);
  assert.equal(p.notePass('py', 'a', { now: T0 }), null);
  assert.equal(p.reviewOf('py', 'a'), null);
});

test('3번 틀리면 3일 뒤 0시부터 복습에 나옴', () => {
  const p = createProgress(null);
  miss(p, 'py', 'a', 3);
  const r = p.notePass('py', 'a', { now: T0 });
  assert.equal(r.kind, 'scheduled');
  assert.equal(r.due, dayStart(at(3)));
  assert.equal(p.reviewToday(at(2, 23)).items.length, 0);
  assert.deepEqual(p.reviewToday(at(3, 0)).items.map(x => x.id), ['a']);
  assert.equal(p.reviewToday(at(3)).items[0].why, 'miss');
});

test('정답을 보고 풀어도 복습에 들어감(이유 saw)', () => {
  const p = createProgress(null);
  p.noteSaw('r', 'b');
  assert.equal(p.notePass('r', 'b', { now: T0 }).kind, 'scheduled');
  assert.equal(p.reviewToday(at(3)).items[0].why, 'saw');
});

test('이미 완료한 실습을 다시 풀 때는 복습에 넣지 않음', () => {
  const p = createProgress(null);
  miss(p, 'py', 'a', 5);
  assert.equal(p.notePass('py', 'a', { now: T0, wasDone: true }), null);
  assert.equal(p.reviewOf('py', 'a'), null);
});

test('복습에서 맞히면 7일 뒤, 그것도 맞히면 끝', () => {
  const p = createProgress(null);
  miss(p, 'c', 'x', 3); p.notePass('c', 'x', { now: T0 });
  const r1 = p.notePass('c', 'x', { review: true, now: at(3) });
  assert.equal(r1.kind, 'next'); assert.equal(r1.due, dayStart(at(10)));
  assert.equal(p.reviewOf('c', 'x').why, 'miss'); // 처음 이유를 기억
  assert.equal(p.reviewToday(at(9)).items.length, 0);
  assert.equal(p.notePass('c', 'x', { review: true, now: at(10) }).kind, 'mastered');
  assert.equal(p.reviewOf('c', 'x'), null);
});

test('복습하다 또 3번 틀리거나 정답을 보면 다시 3일 뒤', () => {
  const p = createProgress(null);
  p.noteSaw('py', 'a'); p.notePass('py', 'a', { now: T0 });
  p.notePass('py', 'a', { review: true, now: at(3) }); // 7일 뒤로
  miss(p, 'py', 'a', 3);
  const r = p.notePass('py', 'a', { review: true, now: at(10) });
  assert.equal(r.kind, 'again'); assert.equal(r.due, dayStart(at(13)));
  assert.equal(p.reviewOf('py', 'a').stage, 1);
});

test('복습 날짜 전에 그냥 다시 풀면 날짜는 그대로', () => {
  const p = createProgress(null);
  miss(p, 'py', 'a', 3); p.notePass('py', 'a', { now: T0 });
  assert.equal(p.notePass('py', 'a', { now: at(1), wasDone: true }), null);
  assert.equal(p.reviewOf('py', 'a').due, dayStart(at(3)));
});

test('하루 3개까지, 오래 기다린 것부터. 끝낸 만큼 오늘 몫이 줄고 넘친 것은 다음 날로', () => {
  const p = createProgress(null);
  ['a', 'b', 'c', 'd', 'e'].forEach((id, i) => { miss(p, 'py', id, 3); p.notePass('py', id, { now: at(-i) }); });
  const today = p.reviewToday(at(3));
  assert.equal(REVIEW.perDay, 3);
  assert.deepEqual(today.items.map(x => x.id), ['e', 'd', 'c']); assert.equal(today.waiting, 5);
  p.notePass('py', 'e', { review: true, now: at(3) });
  assert.deepEqual(p.reviewToday(at(3)).items.map(x => x.id), ['d', 'c']);
  const plan = p.reviewPlan(at(3), 7);
  assert.equal(plan.length, 7);
  assert.deepEqual(plan.map(d => d.n), [2, 2, 0, 0, 0, 0, 0]);
  assert.equal(p.reviewToday(at(4)).items.length, 3); // 다음 날은 다시 3개
});

test('여러 언어를 함께 꺼냄', () => {
  const p = createProgress(null);
  miss(p, 'py', 'a', 3); p.notePass('py', 'a', { now: T0 });
  p.noteSaw('m', 'k'); p.notePass('m', 'k', { now: T0 });
  assert.deepEqual(p.reviewToday(at(3)).items.map(x => x.lang).sort(), ['m', 'py']);
});

test('복습 코드는 맞힌 코드와 따로 저장되고, 복습을 맞히면 지워짐', () => {
  const s = mem(), p = createProgress(s);
  p.setDraft('py', 'a', '맞힌 코드'); p.setRDraft('py', 'a', '복습 중 코드');
  miss(p, 'py', 'a', 3); p.notePass('py', 'a', { now: T0 });
  const q = createProgress(s);
  assert.equal(q.getDraft('py', 'a'), '맞힌 코드'); assert.equal(q.getRDraft('py', 'a'), '복습 중 코드');
  q.notePass('py', 'a', { review: true, now: at(3) });
  assert.equal(q.getRDraft('py', 'a'), undefined); assert.equal(q.getDraft('py', 'a'), '맞힌 코드');
});

test('옛 진도 파일(복습 칸 없음)도 불러와지고, 복습 기록은 내보내기·불러오기로 이어짐', () => {
  const old = createProgress(null);
  assert.equal(old.importJSON('{"app":"coding-lab","v":2,"done":{"py":{"a":1}},"drafts":{},"last":{}}').ok, true);
  assert.equal(old.reviewToday(T0).items.length, 0);
  old.noteMiss('py', 'b'); // 복습 칸이 없던 상태에서도 기록됨
  const a = createProgress(null); miss(a, 'py', 'z', 3); a.notePass('py', 'z', { now: T0 });
  const b = createProgress(null);
  assert.equal(b.importJSON(a.exportJSON()).ok, true);
  assert.equal(b.reviewToday(at(3)).items[0].id, 'z');
  assert.equal(b.importJSON('{"app":"coding-lab","done":{},"review":[1]}').ok, false);
});
