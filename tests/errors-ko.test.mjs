import { test } from 'node:test';
import assert from 'node:assert/strict';
import { explainError } from '../site/js/errors-ko.js';

const tb = last => `Traceback (most recent call last):\n  File "<exec>", line 3, in <module>\n${last}`;

test('EOFError → 입력칸 안내', () => assert.match(explainError('py', 'EOFError: EOF when reading a line').body, /입력칸/));
test('IndentationError', () => assert.match(explainError('py', 'IndentationError: expected an indented block').title, /들여쓰기/));
test('NameError 에 이름을 넣어 줌', () => assert.match(explainError('py', "NameError: name 'totl' is not defined").body, /totl/));
test('SyntaxError', () => assert.match(explainError('py', 'SyntaxError: invalid syntax').title, /문법/));
test('TypeError', () => assert.ok(explainError('py', "TypeError: can only concatenate str (not \"int\") to str")));
test('ZeroDivisionError', () => assert.match(explainError('py', 'ZeroDivisionError: division by zero').body, /0/));
test('ValueError', () => assert.ok(explainError('py', "ValueError: invalid literal for int() with base 10: 'a'")));
test('IndexError', () => assert.ok(explainError('py', 'IndexError: list index out of range')));
test('KeyboardInterrupt → 중지 안내', () => assert.match(explainError('py', 'KeyboardInterrupt').title, /멈/));
test('Traceback 전체에서도 마지막 줄로 판단하고 줄 번호를 알려 줌', () => {
  const r = explainError('py', tb('ZeroDivisionError: division by zero'));
  assert.match(r.title + r.body, /3/);
  assert.equal(r.raw, tb('ZeroDivisionError: division by zero'));
});
test('모르는 오류는 null', () => assert.equal(explainError('py', 'Weird: x'), null));
