// 자동 완성(Q-3 ②) 순수 함수
import test from 'node:test';
import assert from 'node:assert/strict';
import { wordsIn, learnedWords, madeIn, suggest, prefixAt } from '../site/js/autocomplete.js';
import py from '../site/js/courses/py.js';

test('글자·주석 속 낱말은 배운 낱말이 아님', () => {
  assert.deepEqual(wordsIn('print("range len")  # sorted 쓰기\nx = 3', 'py').sort(), ['print']);
  assert.deepEqual(wordsIn('cat("abc") # paste0', 'r'), ['cat']);
  assert(!wordsIn('printf("%d strlen", n); // strcpy', 'c').includes('strcpy'));
});
test('지금 실습의 모범 답안 낱말은 미리 안 보여 줌', () => {
  const before = [{ solution: 'print(1)' }], now = { starter: 'x = 1\n', solution: 'print(len("abc"))' };
  const set = learnedWords('py', before, now);
  assert(set.has('print') && !set.has('len'));
});
test('기본 과정: 앞 실습에서 배운 것만 커지며 쌓임', () => {
  const a = learnedWords('py', py.lessons.slice(0, 2), py.lessons[2]), b = learnedWords('py', py.lessons.slice(0, 40), py.lessons[40]);
  assert(a.size < b.size && [...a].every(w => b.has(w)));
  assert(b.has('print') && b.has('range'));
});
test('만든 이름이 먼저, 치는 낱말과 같으면 뺌, 두 글자 미만은 안 띄움', () => {
  const r = suggest('pr', { made: madeIn('price = 3\n', 'py'), learned: new Set(['print', 'pr']), lang: 'py' });
  assert.deepEqual(r.map(x => x.w), ['price', 'print']);
  assert.equal(r[0].desc, '내가 만든 이름'); assert.equal(r[1].desc, '화면에 찍어요');
  assert.deepEqual(suggest('p', { learned: new Set(['print']) }), []);
});
test('커서 앞 낱말: 글자·주석 안이면 빈 값', () => {
  assert.equal(prefixAt('x = 1\npri', 9, 'py'), 'pri');
  assert.equal(prefixAt('print("pri', 10, 'py'), '');
  assert.equal(prefixAt('# pri', 5, 'py'), '');
  assert.equal(prefixAt('x <- as.nu', 10, 'r'), 'as.nu');
  assert.equal(prefixAt("disp('hel", 9, 'm'), '');
});
