// 어디서나 이어 하기(L-1): 진도 합치기 규칙
import test from 'node:test';
import assert from 'node:assert/strict';
import { merge3, summarize, isBlank } from '../site/js/sync-merge.js';
import { createProgress } from '../site/js/progress.js';

const P = o => ({ app: 'coding-lab', v: 2, name: '', done: {}, drafts: {}, last: {}, review: {}, rdrafts: {}, rday: { day: '', n: 0 }, free: {}, ...o });

test('처음 로그인(base 없음): 끝낸 실습·배지·푼 날은 둘 다 남기고 별·퀴즈는 더 좋은 쪽', () => {
  const local = P({ done: { py: { a: 1, b: 2 } }, stars: { py: { a: 3, b: 1 } }, badges: { x: 5 }, daily: ['2026-12-3', '2026-12-25'], quiz: { py: { u1: { s: 2, r: 9, n: 12 } } } });
  const remote = P({ done: { py: { b: 9, c: 4 }, r: { z: 1 } }, stars: { py: { b: 2 } }, badges: { y: 6 }, daily: ['2026-12-10'], quiz: { py: { u1: { s: 3, r: 12, n: 12 } } } });
  const { data } = merge3(null, local, remote);
  assert.deepEqual(Object.keys(data.done.py).sort(), ['a', 'b', 'c']); assert.ok(data.done.r.z);
  assert.equal(data.stars.py.a, 3); assert.equal(data.stars.py.b, 2);
  assert.deepEqual(Object.keys(data.badges).sort(), ['x', 'y']);
  assert.deepEqual(data.daily, ['2026-12-3', '2026-12-10', '2026-12-25']);
  assert.equal(data.quiz.py.u1.s, 3);
  assert.equal(summarize(data).total, 4);
});

test('쓰던 코드: 더 나중에 고친 쪽, 진 쪽은 conflicts 로(잃지 않음)', () => {
  const local = P({ drafts: { py: { a: 'print(1)', b: 'x=1' } }, dtime: { py: { a: 100, b: 300 } } });
  const remote = P({ drafts: { py: { a: 'print(2)', b: 'x=2' } }, dtime: { py: { a: 200, b: 50 } } });
  const { data, conflicts } = merge3(null, local, remote);
  assert.equal(data.drafts.py.a, 'print(2)'); assert.equal(data.drafts.py.b, 'x=1');
  assert.equal(conflicts.length, 2);
  assert.deepEqual(conflicts.map(c => c.code).sort(), ['print(1)', 'x=2']);
});

test('세 갈래: 한쪽만 바뀐 곳은 그쪽 — 이 컴퓨터에서 지운 것(끝낸 복습·지운 파일)은 되살아나지 않음', () => {
  const base = P({ review: { py: { a: { miss: 0, saw: false, stage: 2, due: 10 } } }, free: { py: { files: { f1: { name: 'x', code: 'a', t: 1 }, f2: { name: 'y', code: 'b', t: 1 } }, cur: 'f1', init: true } }, done: { py: { a: 1 } } });
  const local = P({ review: { py: {} }, free: { py: { files: { f2: { name: 'y', code: 'b', t: 1 } }, cur: 'f2', init: true } }, done: { py: { a: 1 } } });
  const remote = P({ ...JSON.parse(JSON.stringify(base)), done: { py: { a: 1, b: 2 } } });
  const { data, conflicts } = merge3(base, local, remote);
  assert.equal(data.review.py.a, undefined, '끝낸 복습이 되살아남');
  assert.equal(data.free.py.files.f1, undefined, '지운 파일이 되살아남');
  assert.ok(data.done.py.b, '다른 컴퓨터에서 끝낸 실습이 빠짐');
  assert.equal(conflicts.length, 0);
});

test('자유 실습 파일: 둘 다 고쳤으면 더 나중 것, 다른 쪽 코드는 conflicts 로', () => {
  const base = P({ free: { py: { files: { f1: { name: 'x', code: 'a', t: 1 } }, cur: 'f1', init: true } } });
  const local = P({ free: { py: { files: { f1: { name: 'x', code: 'local', t: 5 } }, cur: 'f1', init: true } } });
  const remote = P({ free: { py: { files: { f1: { name: 'x', code: 'remote', t: 9 } }, cur: 'f1', init: true } } });
  const { data, conflicts } = merge3(base, local, remote);
  assert.equal(data.free.py.files.f1.code, 'remote');
  assert.deepEqual(conflicts.map(c => [c.kind, c.code]), [['free', 'local']]);
});

test('컴퓨터마다 따로: 지금 언어·마지막 실습은 이 컴퓨터 것, 셈은 큰 쪽, 공부한 날은 합침', () => {
  const local = P({ lang: 'py', last: { py: 'a' }, stats: { run: 5, days: ['2026-12-1'], todayKey: '2026-12-25', today: 2 } });
  const remote = P({ lang: 'r', last: { py: 'b' }, stats: { run: 9, days: ['2026-11-30'], todayKey: '2026-12-24', today: 7 } });
  const { data } = merge3(null, local, remote);
  assert.equal(data.lang, 'py'); assert.equal(data.last.py, 'a');
  assert.equal(data.stats.run, 9); assert.deepEqual(data.stats.days, ['2026-11-30', '2026-12-1']);
  assert.equal(data.stats.todayKey, '2026-12-25'); assert.equal(data.stats.today, 2);
});

test('빈 진도 알아보기 + progress 의 통째 바꾸기·알림·고친 시각', () => {
  assert.equal(isBlank(P({ free: { py: { files: { f0py: { name: 'hello', code: 'print', t: 0 } } } } })), true);
  assert.equal(isBlank(P({ done: { py: { a: 1 } } })), false);
  const mem = new Map(); const st = { getItem: k => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v) };
  const p = createProgress(st); let n = 0; p.onChange(() => n++);
  p.setDraft('py', 'a', 'x', 1234); assert.equal(p.snapshot().dtime.py.a, 1234); assert.equal(n, 1);
  assert.equal(p.replaceAll({ app: 'coding-lab', done: { r: { z: 1 } } }), true); assert.ok(p.isDone('r', 'z')); assert.equal(n, 2);
  assert.equal(p.replaceAll({ app: 'other' }), false);
});
