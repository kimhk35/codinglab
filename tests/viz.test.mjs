import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lineCounts, loopBacks, loopIndex, outputSources, series, skippedLines, condTaken, errorLocation } from '../site/js/viz.js';

// 손으로 만든 추적: 합계 반복  total = 0 / for i in range(1, 5): / total = total + i / print(total)
const T = [0, 1, 3, 6, 10];
const sum = [];
sum.push({ line: 1, depth: 0, out: '', globals: {} });
sum.push({ line: 2, depth: 0, out: '', globals: { total: { v: '0', t: '수' } } });
for (let i = 1; i <= 4; i++) {
  sum.push({ line: 3, depth: 0, out: '', globals: { total: { v: String(T[i - 1]), t: '수' }, i: { v: String(i), t: '수' } } });
  sum.push({ line: 2, depth: 0, out: '', globals: { total: { v: String(T[i]), t: '수' }, i: { v: String(i), t: '수' } } });
}
sum.push({ line: 4, depth: 0, out: '', globals: { total: { v: '10', t: '수' }, i: { v: '4', t: '수' } } });
sum.push({ line: 0, depth: 0, out: '10\n', globals: { total: { v: '10', t: '수' }, i: { v: '4', t: '수' } } });
const sumMeta = { conds: {}, loops: [{ line: 2, end: 3, kind: 'for', target: 'i', iter: null }] };
const K = sum.length - 1; // 마지막 화면

test('실행 횟수: 끝에서 2번째 줄 ×5, 3번째 줄 ×4', () => {
  const c = lineCounts(sum, K);
  assert.equal(c[1], 1); assert.equal(c[2], 5); assert.equal(c[3], 4); assert.equal(c[4], 1); assert.equal(c[0], undefined);
});
test('실행 횟수: 처음 화면은 비어 있음', () => assert.deepEqual(lineCounts(sum, 0), {}));
test('되돌아감: 끝에서 4번', () => assert.deepEqual(loopBacks(sum, sumMeta, K), [{ from: 3, to: 2, n: 4 }]));
test('되돌아감: 첫 반복 중에는 없음', () => assert.deepEqual(loopBacks(sum, sumMeta, 3), []));
test('몇 번째 반복: 두 번째 몸통 실행 직후는 1(0부터)', () => assert.equal(loopIndex(sum, sumMeta, 5, sumMeta.loops[0]), 1));
test('몇 번째 반복: 반복 밖이면 null', () => assert.equal(loopIndex(sum, sumMeta, 1, sumMeta.loops[0]), null));
test('값 변화: total 점 5개', () => assert.deepEqual(series(sum, 'total', K).map(p => p.v), [0, 1, 3, 6, 10]));
test('값 변화: 글자 변수는 빈 목록', () => assert.deepEqual(series([{ globals: { s: { v: "'a'", t: '글자' } } }], 's', 0), []));

// 출력 잇기: for i in range(3): / print("반복", i) / print("끝")
const outSteps = [
  { line: 1, depth: 0, out: '' }, { line: 2, depth: 0, out: '' },
  { line: 1, depth: 0, out: '반복 0\n' }, { line: 2, depth: 0, out: '반복 0\n' },
  { line: 1, depth: 0, out: '반복 0\n반복 1\n' }, { line: 2, depth: 0, out: '반복 0\n반복 1\n' },
  { line: 1, depth: 0, out: '반복 0\n반복 1\n반복 2\n' }, { line: 3, depth: 0, out: '반복 0\n반복 1\n반복 2\n' },
  { line: 0, depth: 0, out: '반복 0\n반복 1\n반복 2\n끝\n' }
];
const outMeta = { conds: {}, loops: [{ line: 1, end: 2, kind: 'for', target: 'i', iter: null }] };
test('출력 잇기: 줄마다 찍은 코드 줄과 반복 번호', () => {
  assert.deepEqual(outputSources(outSteps, outMeta), [
    { text: '반복 0', line: 2, iter: 0 }, { text: '반복 1', line: 2, iter: 1 }, { text: '반복 2', line: 2, iter: 2 }, { text: '끝', line: 3, iter: null }]);
});
test('출력 잇기: 빈 줄 출력과 출력 없는 단계도 어긋나지 않음', () => {
  const st = [{ line: 1, depth: 0, out: '' }, { line: 2, depth: 0, out: '\n' }, { line: 3, depth: 0, out: '\n' }, { line: 0, depth: 0, out: '\nb\n' }];
  assert.deepEqual(outputSources(st, { conds: {}, loops: [] }), [{ text: '', line: 1, iter: null }, { text: 'b', line: 3, iter: null }]);
});

// 건너뜀: x = 5 / if x > 3: / pass / elif x > 1: / pass / else: / pass / print(x)
const chainMeta = { conds: { 2: { kind: 'if', body: [3, 3], orelse: [4, 7], pure: true }, 4: { kind: 'elif', body: [5, 5], orelse: [7, 7], pure: true } }, loops: [] };
const chainTrue = [{ line: 1, depth: 0 }, { line: 2, depth: 0 }, { line: 3, depth: 0 }, { line: 8, depth: 0 }];
test('건너뜀: if 가 참이면 elif·else 쪽 줄 모두', () => assert.deepEqual([...skippedLines(chainTrue, chainMeta, 3)].sort(), [4, 5, 6, 7]));
test('건너뜀: if 줄을 지나기 전에는 없음', () => assert.equal(skippedLines(chainTrue, chainMeta, 1).size, 0));
const chainElif = [{ line: 1, depth: 0 }, { line: 2, depth: 0 }, { line: 4, depth: 0 }, { line: 5, depth: 0 }, { line: 8, depth: 0 }];
test('건너뜀: elif 가 참이면 if 몸통과 else 쪽', () => assert.deepEqual([...skippedLines(chainElif, chainMeta, 4)].sort(), [3, 6, 7]));
test('조건 결과: 다음 줄로 판단(함수 안에 들어갔다 와도 같은 깊이로)', () => {
  const st = [{ line: 1, depth: 0 }, { line: 9, depth: 1 }, { line: 4, depth: 0 }];
  assert.equal(condTaken(st, { conds: { 1: { kind: 'if', body: [2, 2], orelse: [4, 4] } }, loops: [] }, 0), false);
  assert.equal(condTaken(chainTrue, chainMeta, 1), true);
});

// 반복이 다시 돌면 지난 반복의 건너뜀은 지운다: for i in [0, 1]: / if i > 0: / print(1) / else: / print(0)
const lpMeta = { conds: { 2: { kind: 'if', body: [3, 3], orelse: [5, 5] } }, loops: [{ line: 1, end: 5, kind: 'for', target: 'i', iter: null }] };
const lp = [1, 2, 5, 1, 2, 3, 1, 0].map(line => ({ line, depth: 0, out: '' }));
test('건너뜀: 반복 머리로 돌아오면 지난 결정을 지움', () => {
  assert.deepEqual([...skippedLines(lp, lpMeta, 3)], [3]);
  assert.equal(skippedLines(lp, lpMeta, 4).size, 0);
  assert.deepEqual([...skippedLines(lp, lpMeta, 6)].sort(), [4, 5]);
});
test('돌아옴 단계는 횟수·조건 결과에서 빠짐', () => {
  // if f(1) > 0: 에서 함수에 들어갔다 돌아옴(back) 뒤 몸통으로
  const st = [{ line: 3, depth: 0 }, { line: 2, depth: 1 }, { line: 3, depth: 0, back: true }, { line: 4, depth: 0 }];
  const m = { conds: { 3: { kind: 'if', body: [4, 4], orelse: null } }, loops: [] };
  assert.equal(condTaken(st, m, 0), true);
  assert.deepEqual(lineCounts(st, 4), { 3: 1, 2: 1, 4: 1 });
});

// 오류 위치
test('오류 위치: 문법 오류 줄과 칸', () => {
  const raw = '  File "<exec>", line 2\n    if score >= 60\n                  ^\nSyntaxError: expected \':\'';
  assert.deepEqual(errorLocation(raw), { line: 2, col: 14 }); // 칸은 앞 공백을 뺀 코드 기준
});
test('오류 위치: 실행 중 오류는 마지막 <exec> 줄', () => {
  const raw = 'Traceback (most recent call last):\n  File "<exec>", line 4, in <module>\n  File "<exec>", line 2, in f\nZeroDivisionError: division by zero';
  assert.deepEqual(errorLocation(raw), { line: 2, col: null });
});
test('오류 위치: 알 수 없으면 null', () => assert.equal(errorLocation('KeyboardInterrupt'), null));
