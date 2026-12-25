import { test } from 'node:test';
import assert from 'node:assert/strict';
import { galleryProblems } from '../site/js/gallery-check.js';
import { GALLERY_LANGS, loadGallery } from '../site/js/gallery/index.js';

const W = (o = {}) => ({ id: 'g-star', cat: 'art', t: '별', lv: 1, d: '별을 찍어 보아요. 반복을 써요.', code: 'print(1)', out: '1', tr: ['n 을 바꿔 봐요', '기호를 바꿔 봐요', '거꾸로 찍어 봐요'], unit: 'u4', ...o });
test('갤러리 형식 검사: 바른 작품은 문제 없음(분야 수 검사 끔)', () => {
  assert.deepEqual(galleryProblems([W()], 0), []);
});
test('갤러리 형식 검사: id·분야·난이도·도전 수·단원·빗금 분수를 잡는다', () => {
  const bad = galleryProblems([W({ id: 'x' }), W({ id: 'g-a', cat: 'zz' }), W({ id: 'g-b', lv: 4 }), W({ id: 'g-c', tr: ['하나뿐이에요'] }), W({ id: 'g-d', unit: 'u12' }), W({ id: 'g-e', d: '전체의 1/2 을 칠해요. 쉬워요.' }), W({ id: 'g-e' })], 0);
  for (const k of ['g- 로 시작', 'cat 이', 'lv 는', '도전(tr)', 'unit 은', '빗금 분수', 'id 가 겹침']) assert.ok(bad.some(b => b.includes(k)), k);
});
test('갤러리 형식 검사: 분야마다 10개', () => {
  assert.ok(galleryProblems([W()]).some(b => b.includes('글자 그림: 1개')));
});
for (const lang of GALLERY_LANGS) {
  test(`갤러리(${lang}): 분야마다 10개, 형식`, async () => {
    assert.deepEqual(galleryProblems(await loadGallery(lang)), []);
  });
}
