// 코드 조각 맞추기(R-1) 규칙
import test from 'node:test';
import assert from 'node:assert/strict';
import { shuffled, judge, piece, assemble, puzzleProblems } from '../site/js/puzzle-check.js';
import { PUZZLE_LANGS } from '../site/js/puzzles/index.js';

const P = { t: '합', q: '1부터 4까지 합', lines: ['total = 0', 'for i in range(1, 5):', '    total = total + i', 'print(total)'], extra: ['print(i)'], out: '10', why: '…', tab: true };
const ans = order => order.map(i => ({ raw: i < 0 ? P.extra[0] : P.lines[i], i, lv: i < 0 ? 0 : piece(P.lines[i]).lv }));

test('섞기: 늘 같은 섞임, 바른 순서와 다름, 가짜 줄 포함', () => {
  const a = shuffled(P), b = shuffled(P);
  assert.deepEqual(a.map(x => x.raw), b.map(x => x.raw));
  assert.equal(a.length, 5);
  assert.notDeepEqual(a.filter(x => x.i >= 0).map(x => x.i), [0, 1, 2, 3]);
});
test('판정: 바른 순서·들여쓰기면 exact, 틀린 자리·가짜 줄·빠진 조각을 알려 줌', () => {
  assert.equal(judge(P, ans([0, 1, 2, 3])).exact, true);
  const w = judge(P, ans([1, 0, 2, 3])); assert.equal(w.exact, false); assert.equal(w.firstWrong, 0); assert.equal(w.sameSet, true);
  assert.equal(judge(P, ans([0, 1, 2, 3, -1])).usedExtra, true);
  assert.equal(judge(P, ans([0, 1, 3])).missing, 1);
  const flat = ans([0, 1, 2, 3]); flat[2].lv = 0; const f = judge(P, flat);
  assert.equal(f.exact, false); assert.deepEqual(f.wrong, [2]);
  assert.equal(f.code.split('\n')[2], 'total = total + i');
});
test('조립: tab 이면 단계로 들여쓰기, 아니면 줄 그대로', () => {
  assert.equal(assemble([{ text: 'a', lv: 0 }, { text: 'b', lv: 2 }], 'py', true), 'a\n        b');
  assert.equal(assemble([{ raw: '  x', text: 'x' }], 'r', false), '  x');
});
test('형식 검사가 잘못을 잡음', () => {
  const bad = puzzleProblems({ u1: [{ ...P, lines: ['a', ''] }] }, 'py', ['u1', 'u2']);
  assert(bad.some(x => x.includes('u2')) && bad.some(x => x.includes('3~10줄')) && bad.some(x => x.includes('4개')));
  // 같은 줄(}) 이 여러 번이어도 되고, 서로 바꿔 놓아도 정답
  const C = { t: 'c', q: 'q', why: 'w', out: '1', lines: ['for (i = 0; i < 1; i++) {', '  if (i == 0) {', '    printf("1");', '  }', '}'] };
  const sw = [0, 1, 2, 4, 3].map(i => ({ raw: C.lines[i], i, lv: 0 }));
  assert.equal(judge(C, sw, 'c').exact, true);
  assert(puzzleProblems({ u1: [{ ...P, tab: true }, P, P, P] }, 'r').some(x => x.includes('tab 은 Python')));
});
test('네 언어 퍼즐 파일 형식(채워진 언어는 단원마다 4개)', async () => {
  for (const l of PUZZLE_LANGS) {
    const all = (await import(`../site/js/puzzles/${l}.js`)).default;
    if (!Object.keys(all).length) continue;
    const units = (await import(`../site/js/courses/${l}.js`)).default.units.map(u => u.id);
    const bad = puzzleProblems(all, l, Object.keys(all).length === units.length ? units : null);
    assert.deepEqual(bad, [], l + ': ' + bad.join(' | '));
  }
});
