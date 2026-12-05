// C(picoc) 오류 풀이: 실제 picoc 오류 문장(tools/_spike-c2.mjs 로 모음)을 쉬운 한국어로
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { explainError } from '../site/js/errors-ko.js';
import { errorLocation } from '../site/js/viz.js';

const E = (code, line, col, msg) => `${code}\n${' '.repeat(col)}^\nfile.c:${line}:${col} ${msg}`;
const cases = [
  [E('  printf("%d\\n", totl);', 5, 18, "'totl' is undefined"), '5번째 줄 · 모르는 이름이에요', 'totl'],
  [E('  printf("%d\\n", x);', 5, 2, 'identifier not expected here'), '5번째 줄 · 세미콜론(;)이 빠졌어요', '윗줄'],
  [E('  return 0;', 5, 2, "';' expected"), '5번째 줄 · 세미콜론(;)이 빠졌어요', '윗줄'],
  [E('}', 7, 1, "'}' expected"), '7번째 줄 · 중괄호 짝이 안 맞아요', '{'],
  [E('  scanf("%d", x);', 5, 15, 'non-pointer argument to scanf() - argument 1 after format'), '5번째 줄 · scanf에 &가 빠졌어요', '&x'],
  [E('  printf("안녕\\n);', 4, 34, 'comma expected'), '4번째 줄 · 따옴표나 괄호가 닫히지 않았어요', '따옴표'],
  [E('  printf(“안녕”);', 4, 10, "illegal character '�'"), '4번째 줄 · 쓸 수 없는 글자가 있어요', '한글 따옴표'],
  [E('  int x = "a";', 4, 9, "can't assign int from char*"), '4번째 줄 · 상자 종류와 값이 안 맞아요', 'int'],
  [E('  printf("%d\\n", f(1));', 8, 20, "not enough arguments to 'f'"), '8번째 줄 · 함수에 넘길 값이 모자라요', 'f'],
  [E('  int a = 2;', 5, 7, "'a' is already defined"), '5번째 줄 · 이미 있는 이름이에요', 'a'],
  ['RuntimeError: divide by zero', '0으로 나눴어요', '0'],
  ['RuntimeError: remainder by zero', '0으로 나눴어요', '%'],
  ['main() is not defined', 'main이 없어요', 'int main()'],
  ['KeyboardInterrupt', '실행을 멈췄어요', '중지']
];
for (const [raw, title, word] of cases) {
  test('C 오류 풀이: ' + title, () => {
    const e = explainError('c', raw);
    assert.ok(e, '풀이 없음: ' + raw);
    assert.equal(e.title, title);
    assert.ok(e.body.includes(word), `본문에 '${word}' 없음: ${e.body}`);
  });
}
test('C 오류 위치: file.c:줄:칸 → 그 줄', () => {
  assert.deepEqual(errorLocation(E('  x = 3;', 4, 3, "'x' is undefined")), { line: 4, col: null });
});
