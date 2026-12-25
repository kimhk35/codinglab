// 책 QR 주소 #go=언어-단원 (B-5)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readGoHash, pickInUnit } from '../site/js/golink.js';

test('주소 읽기', () => {
  assert.deepEqual(readGoHash('#go=c-u5'), { lang: 'c', unit: 'u5' });
  assert.deepEqual(readGoHash('#go=py-p'), { lang: 'py', unit: 'p' });
  assert.deepEqual(readGoHash('#go=m-u11'), { lang: 'm', unit: 'u11' });
  for (const bad of ['', '#work', '#go=js-u1', '#go=c-u12', '#go=c-u0', '#go=c-u5x', 'go=c-u5', null]) assert.equal(readGoHash(bad), null, String(bad));
});
test('단원의 안 푼 첫 실습', () => {
  const course = { lessons: [{ id: 'a', unit: 'u1' }, { id: 'b', unit: 'u2' }, { id: 'c', unit: 'u2' }, { id: 'd', unit: 'u2' }] };
  assert.equal(pickInUnit(course, 'u2'), 'b');
  assert.equal(pickInUnit(course, 'u2', id => id === 'b'), 'c');
  assert.equal(pickInUnit(course, 'u2', () => true), 'b');
  assert.equal(pickInUnit(course, 'u9'), null);
  assert.equal(pickInUnit(null, 'u1'), null);
});
test('네 언어 과정에 책이 쓰는 단원이 모두 있다', async () => {
  for (const l of ['py', 'r', 'c', 'm']) {
    const { default: course } = await import(`../site/js/courses/${l}.js`);
    for (const u of ['u1', 'u2', 'u3', 'u4', 'u5', 'u6', 'u7', 'u8', 'u9', 'u10', 'u11', 'p']) assert.ok(pickInUnit(course, u), `${l} ${u}`);
  }
});
