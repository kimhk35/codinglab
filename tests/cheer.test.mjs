// 정답 효과(G-3): 별 규칙과 가장 좋았던 별만 남기기
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { starsFor, starText, starWhy, STAR_MISSES } from '../site/js/cheer.js';
import { createProgress } from '../site/js/progress.js';

test('별: 한 번에 ★3, 힌트·많이 틀림 ★2, 정답 보기 ★1', () => {
  assert.equal(starsFor({}), 3);
  assert.equal(starsFor({ miss: STAR_MISSES - 1 }), 3);
  assert.equal(starsFor({ miss: STAR_MISSES }), 2);
  assert.equal(starsFor({ hint: true }), 2);
  assert.equal(starsFor({ hint: true, saw: true }), 1);
  assert.equal(starText(2), '★★☆');
  assert.match(starWhy({ saw: true }), /별 1개/);
});

test('별은 가장 좋았던 기록만 남는다', () => {
  const mem = new Map();
  const storage = { getItem: k => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v), removeItem: k => mem.delete(k) };
  const p = createProgress(storage);
  assert.equal(p.starsOf('py', 'a'), 0);
  p.setStars('py', 'a', 2);
  const r = p.setStars('py', 'a', 1);
  assert.equal(r.before, 2);
  assert.equal(p.starsOf('py', 'a'), 2);
  p.setStars('py', 'a', 3);
  assert.equal(p.starsOf('py', 'a'), 3);
  assert.equal(createProgress(storage).starsOf('py', 'a'), 3);
});
