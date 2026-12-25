// 답 숫자 직접 쓰기 막기(Q-2): 모범 답안은 절대 안 걸리고, 결과만 찍는 코드는 걸린다.
import test from 'node:test';
import assert from 'node:assert/strict';
import { typedAnswers } from '../site/js/grade.js';

const lesson = { kind: 'write', solution: 'print("김밥", 3000)\nprint("라면", 4000)\nprint("합계", 3000 + 4000)', starter: '# 여기에 코드를 쓰세요\n',
  cases: [{ stdin: [], expected: '김밥 3000\n라면 4000\n합계 7000' }] };

test('결과 숫자를 코드에 그대로 쓰면 걸림', () => {
  assert.deepEqual(typedAnswers(lesson, 'print("김밥 3000")\nprint("라면 4000")\nprint("합계 7000")'), ['7000']);
  assert.deepEqual(typedAnswers(lesson, 'print("합계", 7000)'), ['7000']);
});
test('계산하면 안 걸림, 주석 속 숫자도 안 셈', () => {
  assert.deepEqual(typedAnswers(lesson, lesson.solution), []);
  assert.deepEqual(typedAnswers(lesson, 'a = 3000\nb = 4000  # 합계는 7000\nprint("합계", a + b)'), []);
});
test('입력으로 받는 수·한 자리 수·따라 하기는 보지 않음', () => {
  const inp = { kind: 'write', solution: 'm = int(input())\nprint(m // 60, m % 60)', cases: [{ stdin: ['125'], expected: '2 5' }] };
  assert.deepEqual(typedAnswers(inp, 'print(2, 5)'), []);
  assert.deepEqual(typedAnswers({ ...lesson, kind: 'follow' }, 'print("합계 7000")'), []);
});
test('모든 과정의 모범 답안은 하나도 안 걸림', async () => {
  for (const l of ['py', 'r', 'c', 'm']) for (const s of ['', '-math', '-plus']) {
    const c = (await import(`../site/js/courses/${l}${s}.js`)).default;
    for (const x of c.lessons) assert.deepEqual(typedAnswers(x, x.solution), [], x.id);
  }
});
