// R: 오류 풀이·오류 위치·한 줄씩 보기 말풍선
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { explainError } from '../site/js/errors-ko.js';
import { errorLocation } from '../site/js/viz.js';
import { describeStep } from '../site/js/explain-step.js';

const ex = raw => explainError('r', raw);
test('R: 없는 이름', () => { const r = ex("line 2: Error: object 'totl' not found"); assert.match(r.body, /totl/); assert.match(r.title, /^2번째 줄 · /); });
test('R: 입력 모자람', () => assert.match(ex('line 1: Error: no more input for readline()').body, /입력칸/));
test('R: 괄호·중괄호가 덜 닫힘', () => assert.match(ex('line 3 col 0: Error: unexpected end of input').title, /닫히지/));
test('R: 문법 오류(예상 못 한 기호)', () => assert.match(ex("line 1 col 7: Error: unexpected symbol").title, /문법/));
test('R: 글자를 계산', () => assert.match(ex('line 2: Error in "3" + 1 : non-numeric argument to binary operator').title, /글자/));
test('R: 없는 함수', () => assert.match(ex('line 1: Error in prnt("a") : could not find function "prnt"').body, /prnt/));
test('R: 조건에 NA', () => assert.match(ex('line 2: Error in if (x > 3) { : missing value where TRUE/FALSE needed').body, /NA|수로 바꿀/));
test('R: 중지', () => assert.match(ex('KeyboardInterrupt').title, /멈/));
test('R: 모르는 오류는 null', () => assert.equal(ex('line 1: Error: 둘'), null));
test('Python 풀이는 R 에 쓰지 않음', () => assert.equal(explainError('r', 'NameError: name \'x\' is not defined'), null));

test('R 오류 위치: 실행 오류는 줄만', () => assert.deepEqual(errorLocation("line 4: Error: object 'y' not found"), { line: 4, col: null }));
test('R 오류 위치: 문법 오류는 칸까지', () => assert.deepEqual(errorLocation('line 2 col 5: Error: unexpected symbol'), { line: 2, col: 5 }));
test('C 오류 위치: file.c:줄:칸', () => assert.deepEqual(errorLocation("int main() { printf(y); }\n   ^\nfile.c:3:10 'y' is undefined"), { line: 3, col: null }));

const strip = s => s.replace(/<[^>]+>/g, '');
const n = v => ({ v: String(v), t: '수' });
const st = (line, globals) => ({ line, depth: 0, func: null, globals, locals: null });
test('R 말풍선: 함수 만들기', () => assert.equal(strip(describeStep(st(1, {}), st(4, { hello: { v: '함수', t: '함수' } }), 'hello <- function() {')), '함수 hello를 만들어요. 아직 실행하지는 않아요.'));
test('R 말풍선: cat 은 화면에 보여 줘요', () => assert.match(strip(describeStep(st(1, {}), st(2, {}), 'cat("안녕\\n")')), /화면에 보여 줘요/));
test('R 말풍선: readline 은 입력값', () => assert.match(strip(describeStep(st(1, {}), st(2, { name: { v: '"지민"', t: '글자' } }), 'name <- readline()')), /입력값을 읽어요/));
test('R 말풍선: } else { 는 else 쪽', () => assert.match(strip(describeStep(st(4, {}), st(5, {}), '} else {')), /else 쪽/));
test('R 말풍선: 벡터 끝에 칸이 붙음', () => {
  const a = { xs: { v: 'c(1, 2)', t: '벡터', n: 2, items: ['1', '2'] } }, b = { xs: { v: 'c(1, 2, 3)', t: '벡터', n: 3, items: ['1', '2', '3'] } };
  assert.match(strip(describeStep(st(1, a), st(2, b), 'xs <- c(xs, 3)')), /xs 끝에 칸이 붙었어요/);
});
