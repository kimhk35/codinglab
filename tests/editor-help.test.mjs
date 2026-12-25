import { test } from 'node:test';
import assert from 'node:assert/strict';
import { classify, colorHtml, findPair, enterText, loadEditorSet } from '../site/js/editor-help.js';

const plain = h => h.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const kinds = (code, lang) => { const { cls } = classify(code, lang); return w => cls[code.indexOf(w)]; };

test('색칠: Python 예약어·함수·문자열·숫자·주석', () => {
  const k = kinds('for i in range(3):  # 세 번\n    print("hi", 2.5)', 'py');
  assert.equal(k('for'), 'kw'); assert.equal(k('range'), 'fn'); assert.equal(k('"hi"'), 'st'); assert.equal(k('2.5'), 'nu'); assert.equal(k('# 세'), 'cm'); assert.equal(k('i in'), '');
});
test('색칠: 문자열 안의 # 은 주석이 아님, 괄호 짝 찾기에서도 빠짐', () => {
  const code = 'print("(#)")', { cls, brackets } = classify(code, 'py');
  assert.equal(cls[code.indexOf('#')], 'st');
  assert.deepEqual(brackets, [5, 11]);
});
test('색칠: C 머리줄·블록 주석, R 의 이름 속 점, MATLAB 의 전치(\')와 문자열', () => {
  let k = kinds('#include <stdio.h>\n/* 설명 */ int x = 10;', 'c');
  assert.equal(k('#include'), 'pp'); assert.equal(k('/*'), 'cm'); assert.equal(k('int'), 'kw'); assert.equal(k('10'), 'nu');
  k = kinds('x <- as.numeric(readline())', 'r'); assert.equal(k('as.numeric'), 'fn');
  const m = "b = a';\ndisp('hi')", c = classify(m, 'm').cls;
  assert.equal(c[m.indexOf("'")], ''); assert.equal(c[m.indexOf("'hi'")], 'st');
});
test('괄호 짝: 커서 앞뒤 괄호의 짝, 짝이 없으면 -1', () => {
  const code = 'f(a[1], (b))';
  const br = classify(code, 'py').brackets;
  assert.deepEqual(findPair(code, 2, br), [1, 11]);
  assert.deepEqual(findPair(code, 11, br), [10, 8]);
  assert.deepEqual(findPair(code, 5, br), [5, 3]);
  assert.equal(findPair(code, 7, br), null);
  assert.deepEqual(findPair('f((x)', 2, classify('f((x)', 'py').brackets), [1, -1]);
});
test('자동 들여쓰기: 윗줄을 이어 가고, 블록을 여는 줄 뒤면 한 칸 더', () => {
  assert.equal(enterText('    for x in a:', '', 'py').text, '\n        ');
  assert.equal(enterText('    total += x', '', 'py').text, '\n    ');
  assert.equal(enterText('        return total', '', 'py').text, '\n    ');
  assert.equal(enterText('for (i = 0; i < 3; i++) {', '', 'c').text, '\n  ');
  assert.deepEqual(enterText('if (x > 1) {', '}', 'r'), { text: '\n  \n', caret: 3 });
  assert.equal(enterText('for i = 1:3', '', 'm').text, '\n    ');
  assert.equal(enterText('if x > 1, disp(x), end', '', 'm').text, '\n');
});
test('설정: 기본은 색칠·괄호 짝·자동 들여쓰기 켬, 자동 닫기 끔', () => {
  const mem = { getItem: () => null };
  assert.deepEqual(loadEditorSet(mem), { color: true, pair: true, indent: true, close: false, ac: true });
  assert.equal(loadEditorSet({ getItem: () => '{"close":true}' }).close, true);
});

const LANGS = [['py', 'py'], ['r', 'r'], ['c', 'c'], ['m', 'm']];
for (const [f, lang] of LANGS) {
  test(`색칠: ${lang} 의 기본·수학·도전 과정 모범 답안을 모두 칠해도 글자가 그대로`, async () => {
    const files = [f, f + '-math', f + '-plus'];
    let n = 0;
    for (const file of files) {
      const c = (await import(`../site/js/courses/${file}.js`)).default;
      for (const l of c.lessons) for (const code of [l.solution, l.starter]) { assert.equal(plain(colorHtml(code, lang, null)), code, `${l.id}`); n++; }
    }
    assert.ok(n >= 380, '확인한 코드 수 ' + n);
  });
}
