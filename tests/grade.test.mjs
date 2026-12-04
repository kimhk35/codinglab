import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeOutput, compareOutput, checkBlanks } from '../site/js/grade.js';

test('끝 공백·빈 줄·CRLF 무시', () => assert.equal(compareOutput('55', '55 \r\n\n').pass, true));
test('여러 줄 중 둘째 줄이 다르면 firstMismatch=1', () => {
  const r = compareOutput('a\nb', 'a\nc');
  assert.equal(r.pass, false); assert.equal(r.firstMismatch, 1);
  assert.deepEqual(r.expectedLines, ['a', 'b']); assert.deepEqual(r.actualLines, ['a', 'c']);
});
test('줄 수가 모자라면 모자란 첫 줄이 firstMismatch', () => assert.equal(compareOutput('a\nb\nc', 'a\nb').firstMismatch, 2));
test('같으면 firstMismatch=null', () => assert.equal(compareOutput('x', 'x').firstMismatch, null));
test('줄 앞 공백은 지키기', () => assert.equal(compareOutput('  a', 'a').pass, false));
test('normalizeOutput 빈 문자열은 빈 배열', () => assert.deepEqual(normalizeOutput('\n\n'), []));
test('빈칸 남음', () => assert.equal(checkBlanks('x = ___'), false));
test('빈칸 없음', () => assert.equal(checkBlanks('x = 3'), true));
