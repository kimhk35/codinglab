// 코드·결과 읽어 주기(Q-3 ③) 순수 함수
import test from 'node:test';
import assert from 'node:assert/strict';
import { codeToSpeech, outputToSpeech, loadView } from '../site/js/view-settings.js';

const mem = v => ({ getItem: () => v == null ? null : JSON.stringify(v), setItem() {} });
test('기호는 말로, 들여쓰기·글자·주석', () => {
  assert.equal(codeToSpeech('for i in range(3):', 'py'), 'for, i, in, range, 괄호 열고, 3, 괄호 닫고, 콜론');
  assert.equal(codeToSpeech('    print(i * 2)', 'py'), '들여쓰기 1칸, print, 괄호 열고, i, 곱하기, 2, 괄호 닫고');
  assert(codeToSpeech('if a == 3 and b >= 2:', 'py').includes('같다') && codeToSpeech('if a == 3 and b >= 2:', 'py').includes('크거나 같다'));
  assert.equal(codeToSpeech('x <- 5', 'r'), 'x, 에 담기, 5');
  assert(codeToSpeech('print("안녕")  # 인사', 'py').includes('글자 안녕') && codeToSpeech('print("안녕")  # 인사', 'py').endsWith('주석 인사'));
  assert(codeToSpeech('printf("%d\\n", a);', 'c').includes('줄바꿈'));
  assert.equal(codeToSpeech('   ', 'py'), '빈 줄');
  assert(codeToSpeech('print("안녕)', 'py').includes('닫는 따옴표 없음'));
  assert(codeToSpeech("b = a';", 'm').includes('뒤집기') && codeToSpeech("disp('hi')", 'm').includes('글자 hi'));
});
test('결과 읽기: 줄 수와 줄마다, 비면 안내, 길면 12줄까지', () => {
  assert.equal(outputToSpeech('0\n2\n4\n'), '실행 결과는 3줄이에요. 1번째 줄, 0. 2번째 줄, 2. 3번째 줄, 4.');
  assert.equal(outputToSpeech('  \n'), '출력된 값이 없어요.');
  assert(outputToSpeech(Array.from({ length: 20 }, (_, i) => i).join('\n')).endsWith('나머지 8줄은 화면에서 확인해요.'));
});
test('읽는 빠르기: 기본 보통(1), 정해진 값만', () => {
  assert.equal(loadView(mem({})).rate, 1);
  assert.equal(loadView(mem({ rate: 1.25 })).rate, 1.25);
  assert.equal(loadView(mem({ rate: 9 })).rate, 1);
});
