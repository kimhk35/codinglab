// 기억 그림(R-3): 호출 더미 줄 만들기
import test from 'node:test';
import assert from 'node:assert/strict';
import { pileRows } from '../site/js/viz.js';

const V = v => ({ v: String(v), t: '수' });
test('호출 더미: 위가 지금, 같은 함수 여러 번(재귀)도 쌓이고 맨 아래는 바깥', () => {
  const st = [{ func: '<module>', vars: {} }, { func: 'fact', vars: { n: V(3) } }, { func: 'fact', vars: { n: V(2) } }];
  const r = pileRows(st, null);
  assert.deepEqual(r.map(x => x.args || x.func), ['n = 2', 'n = 3', '바깥(처음 코드)']);
  assert.equal(r[0].now, true); assert.equal(r[1].now, false);
});
test('호출 더미: 값을 돌려준 순간은 맨 위에 돌려준 값, 지금 표시는 없음 · 함수가 없으면 빈 목록', () => {
  const r = pileRows([{ func: '<module>', vars: {} }, { func: 'fact', vars: { n: V(2) } }], { func: 'fact', v: '1' });
  assert.equal(r[0].back, '1'); assert(!r.some(x => x.now));
  assert.deepEqual(pileRows([{ func: '<module>', vars: { a: V(1) } }], null), []);
});
test('호출 더미: 긴 값은 줄이고 함수 값은 뺌, 셋까지만', () => {
  const r = pileRows([{ func: '<module>', vars: {} }, { func: 'f', vars: { s: { v: "'아주아주긴글자입니다요'", t: '글자' }, g: { v: 'g', t: '함수' }, a: V(1), b: V(2), c: V(3) } }], null);
  assert.equal(r[0].args, "s = '아주아주긴글자입니다…, a = 1, b = 2");
});
