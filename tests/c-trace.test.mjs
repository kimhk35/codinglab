// C 한 줄씩 보기 해석기: 실습 100개의 모범 답안이 정답 결과를 내는지, 기록 모양이 Python 과 같은지
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { traceC } from '../site/js/runtime/c-trace.js';
import { compareOutput } from '../site/js/grade.js';
import { explainError } from '../site/js/errors-ko.js';
import { describeStep } from '../site/js/explain-step.js';
import { loopBacks, skippedLines, lineCounts } from '../site/js/viz.js';
import course from '../site/js/courses/c.js';

test('C 실습 100개: 모범 답안을 모든 입력 예로 따라가면 정답 결과와 같다', () => {
  const bad = [];
  for (const l of course.lessons) for (const c of l.cases) {
    const r = traceC(l.solution, c.stdin, { limit: 1e6 });
    if (!r.ok || r.truncated || !compareOutput(c.expected, r.stdout).pass) bad.push(`${l.id} [${c.stdin.join(',')}] ${r.error || ''}\n  기대: ${JSON.stringify(c.expected)}\n  나옴: ${JSON.stringify(r.stdout)}`);
  }
  assert.equal(bad.length, 0, bad.slice(0, 8).join('\n'));
});

test('C 실습 100개: 처음 코드(빈칸 없는 것)도 오류 없이 읽힌다', () => {
  const bad = [];
  for (const l of course.lessons) {
    if (l.starter.includes('___')) continue;
    const r = traceC(l.starter, l.cases[0].stdin, { limit: 5000 });
    if (r.error && /CL_UNSUPPORTED|^file\.c:\d+:\d+ (?!RuntimeError)/.test(r.error) && !/is undefined|expected/.test(r.error)) bad.push(`${l.id}: ${r.error}`);
  }
  assert.equal(bad.length, 0, bad.join('\n'));
});

const SUM = `#include <stdio.h>

int main() {
  int total = 0;
  int i;
  for (i = 1; i <= 3; i++) {
    total = total + i;
  }
  printf("%d\\n", total);
  return 0;
}`;

test('반복: 줄 순서, 값, 조건 풀이, 되돌아감 화살표', () => {
  const r = traceC(SUM);
  assert.ok(r.ok);
  assert.deepEqual(r.steps.map(s => s.line), [4, 5, 6, 7, 6, 7, 6, 7, 6, 9, 10, 0]);
  assert.equal(r.steps[1].locals.total.v, '0');
  assert.deepEqual(r.steps[2].locals.i, { v: '?', t: '값 없음' });
  assert.deepEqual(r.steps[2].cond, { sub: '1 <= 3', val: true });
  assert.deepEqual(r.steps[8].cond, { sub: '4 <= 3', val: false });
  assert.equal(r.steps[r.steps.length - 1].out, '6\n');
  assert.equal(r.steps[0].func, 'main');
  assert.equal(r.meta.conds[6].kind, 'while');
  assert.deepEqual(loopBacks(r.steps, r.meta, r.steps.length), [{ from: 7, to: 6, n: 3 }]);
  assert.equal(lineCounts(r.steps, r.steps.length)[7], 3);
  assert.equal(describeStep(r.steps[1], r.steps[2], '  int i;'), '<b>i</b> 상자를 만들어요. 아직 값을 넣지 않았어요.');
  assert.equal(describeStep(r.steps[2], r.steps[3], '  for (i = 1; i <= 3; i++) {'), '반복: <b>i</b>는 1');
});

test('함수: 들어가고 돌아올 때 함수 카드가 쌓였다 빠지고, 돌려준 값을 기록', () => {
  const r = traceC(`#include <stdio.h>
int area(int w, int h) {
  return w * h;
}
int main() {
  int a = area(3, 4);
  printf("%d\\n", a);
  return 0;
}`);
  assert.ok(r.ok);
  const inside = r.steps.find(s => s.line === 3);
  assert.equal(inside.depth, 1);
  assert.deepEqual(inside.stack.map(f => f.func), ['main', 'area']);
  assert.equal(inside.locals.w.v, '3');
  const back = r.steps.find(s => s.back);
  assert.equal(back.line, 6);
  assert.deepEqual(back.ret, { v: '12', t: '수', func: 'area' });
  assert.ok(describeStep(r.steps[0], inside, '  return w * h;').includes('area'));
});

test('if·else if: 조건 풀이와 건너뛴 줄', () => {
  const r = traceC(`#include <stdio.h>
int main() {
  int s = 75;
  if (s >= 90) {
    printf("A\\n");
  } else if (s >= 70) {
    printf("B\\n");
  } else {
    printf("C\\n");
  }
  return 0;
}`);
  assert.equal(r.stdout, 'B\n');
  assert.equal(r.meta.conds[6].kind, 'elif');
  assert.deepEqual(r.steps.find(s => s.line === 4).cond, { sub: '75 >= 90', val: false });
  assert.deepEqual(r.steps.find(s => s.line === 6).cond, { sub: '75 >= 70', val: true });
  const skip = skippedLines(r.steps, r.meta, r.steps.length);
  assert.ok(skip.has(5) && skip.has(9) && !skip.has(7));
});

test('배열·글자 배열·구조체·scanf 를 상자로 보여 준다', () => {
  const r = traceC(`#include <stdio.h>
#include <string.h>
struct Item { char name[20]; int count; };
int main() {
  int a[3] = {5, 6};
  char w[10];
  struct Item it;
  scanf("%s %d", w, &a[2]);
  strcpy(it.name, w);
  it.count = a[2];
  printf("%s %d %.1f\\n", it.name, it.count, a[0] / 2.0);
  return 0;
}`, ['펜', '7']);
  assert.equal(r.stdout, '펜 7 2.5\n');
  const end = r.steps[r.steps.length - 1].locals;
  assert.deepEqual(end.a, { v: '{5, 6, 7}', t: '배열', n: 3, items: ['5', '6', '7'] });
  assert.deepEqual(end.w, { v: '"펜"', t: '글자' });
  assert.deepEqual(end.it, { v: '{name: "펜", count: 7}', t: '구조체', n: 2, items: ['"펜"', '7'], keys: ['name', 'count'] });
  const k = r.steps.findIndex(s => s.line === 10);
  assert.equal(describeStep(r.steps[k], r.steps[k + 1], '  it.count = a[2];'), '<b>it.count</b>에 7을 넣어요.');
  assert.equal(r.meta.lang, 'c');
  assert.ok(describeStep(r.steps[0], r.steps[1], '  int a[3] = {5, 6};').includes('칸 3개'));
});

test('오류: 0으로 나누기·없는 칸은 그 줄에서 멈추고 쉬운 풀이가 있다', () => {
  const z = traceC('int main() {\n  int a = 0;\n  int b = 3 / a;\n  return 0;\n}');
  assert.equal(z.ok, false);
  assert.equal(z.steps[z.steps.length - 1].line, 3);
  assert.match(explainError('c', z.error).title, /^3번째 줄 · 0으로 나눴어요/);
  const o = traceC('int main() {\n  int a[3];\n  a[3] = 1;\n  return 0;\n}');
  assert.match(explainError('c', o.error).title, /^3번째 줄 · 없는 칸/);
  assert.match(explainError('c', o.error).body, /0부터 2까지/);
});

test('끝나지 않는 반복은 1000단계에서 끊는다', () => {
  const r = traceC('int main() {\n  int i = 0;\n  while (i < 5) {\n    i = 0;\n  }\n  return 0;\n}');
  assert.equal(r.truncated, true);
  assert.equal(r.steps.length, 1000);
});

test('모르는 문법은 까닭을 한국어로 알린다', () => {
  const r = traceC('#include <stdlib.h>\nint main() {\n  int *p = malloc(4);\n  return 0;\n}');
  assert.match(r.error, /^CL_UNSUPPORTED: 3번째 줄의 malloc/);
  const ex = explainError('c', r.error);
  assert.match(ex.title, /한 줄씩 보기/);
  assert.match(ex.body, /malloc/);
  const s = traceC('int main() {\n  int x = 1\n  return 0;\n}');
  assert.equal(s.syntax, true);
});
