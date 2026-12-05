import { test } from 'node:test';
import assert from 'node:assert/strict';
import { describeStep } from '../site/js/explain-step.js';

const st = (line, globals = {}, func = null, locals = null) => ({ line, func, globals, locals, out: '' });
const n = v => ({ v: String(v), t: '수' });
const strip = s => s.replace(/<\/?b>/g, '');

test('처음 생긴 변수', () => assert.equal(strip(describeStep(null, st(2, { total: n(0) }), 'total = 0')), 'total 상자를 만들고 0을 넣어요.'));
test('값 변경', () => assert.equal(strip(describeStep(st(3, { total: n(1) }), st(2, { total: n(3) }), 'total = total + i')), 'total에 3을 넣어요.'));
test('바뀐 이름은 굵게', () => assert.match(describeStep(st(3, { total: n(1) }), st(2, { total: n(3) }), 'total = total + i'), /<b>total<\/b>/));
test('for 줄에서 반복 변수 변경', () => assert.equal(strip(describeStep(st(3, { i: n(1) }), st(3, { i: n(2) }), 'for i in range(1, 5):')), '반복: i는 2'));
test('if 줄', () => assert.match(describeStep(st(1, { a: n(1) }), st(2, { a: n(1) }), 'if a > 0:'), /조건을 확인해요/));
test('print 줄', () => assert.match(describeStep(null, st(2), 'print(total)'), /화면에 보여 줘요/));
test('def 줄', () => assert.match(strip(describeStep(null, st(3, { add: { v: 'add', t: '함수' } }), 'def add(a, b):')), /함수 add를 만들어요/));
test('함수 진입', () => assert.match(strip(describeStep(st(3), st(2, {}, 'add', { a: n(2), b: n(3) }), 'def add(a, b):')), /함수 add 안으로 들어가요/));
test('값의 < 는 이스케이프', () => assert.match(describeStep(null, st(2, { s: { v: "'<b>'", t: '글자' } }), "s = '<b>'"), /&lt;b&gt;/));
test('아무 변화 없는 줄', () => assert.equal(typeof describeStep(st(1), st(2), 'pass'), 'string'));
const sd = (line, depth, func = null, locals = null) => ({ ...st(line, {}, func, locals), depth });
test('함수에서 돌아올 때는 돌아와요', () => {
  const s = strip(describeStep(sd(2, 2, 'f', { a: n(1) }), sd(5, 1, 'g', { x: n(2) }), 'return a + 1'));
  assert.doesNotMatch(s, /안으로 들어가요/); assert.match(s, /f.*돌아와요/);
});
test('재귀로 같은 함수를 다시 부르면 새로 들어가요', () => {
  const s = strip(describeStep(sd(4, 1, 'fact', { n: n(3) }), sd(1, 2, 'fact', { n: n(2) }), 'return n * fact(n - 1)'));
  assert.match(s, /fact 안으로 (새로 )?들어가요/);
});
test('append 는 칸이 붙었다고 말함', () => {
  const L = (v, n) => ({ v, t: '리스트', n });
  const s = strip(describeStep(st(2, { nums: L('[1]', 1) }), st(3, { nums: L('[1, 2]', 2) }), 'nums.append(2)'));
  assert.match(s, /nums 끝에 칸이 붙었어요/); assert.doesNotMatch(s, /을\(를\)/);
});
