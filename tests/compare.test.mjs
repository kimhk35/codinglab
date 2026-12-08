// MATLAB 처럼 실행하지 않는 과정: 내 코드와 모범 답안을 줄 단위로 견주기
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compareCode, expectFirst } from '../site/js/compare.js';

const MODEL = 'total = 0;\nfor i = 1:100\n    total = total + i;\nend\ndisp(total)';

test('똑같으면 same, 다른 줄 0개', () => {
  const r = compareCode(MODEL, MODEL);
  assert.equal(r.same, true);
  assert.equal(r.diffCount, 0);
  assert.equal(r.rows.length, 5);
});

test('들여쓰기·빈 줄·줄 끝 공백·주석만 있는 줄은 따지지 않음', () => {
  const mine = '% 합계\ntotal = 0;\n\nfor i = 1:100   \ntotal  =  total + i;\nend\r\ndisp(total)\n';
  assert.equal(compareCode(mine, MODEL).same, true);
});

test('다른 줄을 짚고, 줄 수가 달라도 짝을 맞춤', () => {
  const mine = 'total = 0;\nfor i = 1:10\n    total = total + i;\nend\ndisp(total)';
  const r = compareCode(mine, MODEL);
  assert.equal(r.same, false);
  assert.equal(r.diffCount, 1);
  assert.deepEqual(r.rows[1], { mine: 'for i = 1:10', model: 'for i = 1:100', diff: true });
  assert.equal(r.rows[0].diff, false);

  const short = compareCode('total = 0;', MODEL);
  assert.equal(short.rows.length, 5);
  assert.equal(short.diffCount, 4);
  assert.equal(short.rows[4].mine, null);
});

test('예상 결과를 처음부터 보여 주는 실습은 읽기·따라 하기뿐', () => {
  assert.equal(expectFirst('read'), true);
  assert.equal(expectFirst('follow'), true);
  for (const k of ['change', 'blank', 'write']) assert.equal(expectFirst(k), false);
});
