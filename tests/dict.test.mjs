import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dictProblems, findErrorEntry, findTerms } from '../site/js/dict-check.js';
import { DICT_LANGS, DICT_SIZE, loadDict } from '../site/js/dict/index.js';

const T = (o = {}) => ({ id: 't-list', cat: '모음', k: '리스트', s: '여러 값', alias: ['리스트'], easy: '여러 값을 순서대로 담아요.', like: '번호표 붙은 사물함 한 줄.', ex: 'print(1)', out: '1', langs: ['a', 'b', 'c', 'd'], see: [], ...o });
const E = (o = {}) => ({ id: 'e-index', cat: '자리', k: 'IndexError', s: 'out of range', easy: '없는 자리를 꺼냈어요.', why: '원소가 3개인데 4번 돌았어요.', bad: 'a', good: 'b', out: '', err: 'IndexError', see: [], ...o });

test('사전 형식 검사: 바른 자료는 문제 없음', () => {
  assert.deepEqual(dictProblems({ errors: [E()], odd: [], terms: [T()] }), []);
});
test('사전 형식 검사: id 머리·겹침·없는 see·bad=good 을 잡는다', () => {
  const bad = dictProblems({ errors: [E({ id: 'x-1' }), E({ bad: 'same', good: 'same' }), E({ see: ['t-없음'] })], odd: [], terms: [T({ langs: ['a'] })] });
  assert.ok(bad.some(b => b.includes('e- 로 시작')));
  assert.ok(bad.some(b => b.includes('bad 와 good 이 같음')));
  assert.ok(bad.some(b => b.includes('id 가 겹침')));
  assert.ok(bad.some(b => b.includes("'t-없음'")));
  assert.ok(bad.some(b => b.includes('langs')));
});
test('오류 원문 → 사전 칸: 더 구체적인(match 가 긴) 칸을 고른다', () => {
  const d = { errors: [E({ id: 'e-type', match: 'TypeError' }), E({ id: 'e-concat', match: 'TypeError: can only concatenate' }), E({ id: 'e-none' })] };
  assert.equal(findErrorEntry(d, 'Traceback...\nTypeError: can only concatenate str (not "int") to str').id, 'e-concat');
  assert.equal(findErrorEntry(d, 'TypeError: unsupported operand').id, 'e-type');
  assert.equal(findErrorEntry(d, 'NameError: x'), null);
});
test('안내 글 속 용어: 긴 낱말 먼저, 용어마다 한 번, 영어는 낱말 경계', () => {
  const d = { terms: [T(), T({ id: 't-list2d', alias: ['2차원 리스트'] }), T({ id: 't-int', alias: ['int'] })] };
  const hits = findTerms(d, '2차원 리스트와 리스트를 print 하고 int 로 바꿔요. 리스트 또', 4);
  assert.deepEqual(hits.map(h => h.term.id), ['t-list2d', 't-list', 't-int']);
  assert.equal(hits[0].start, 0); assert.equal(hits[1].start, 9);
  assert.equal(findTerms(d, 'print("hi")').length, 0);
});

for (const lang of DICT_LANGS) {
  test(`사전(${lang}): 칸 수(오류 ${DICT_SIZE.errors}·이상 ${DICT_SIZE.odd}·용어 ${DICT_SIZE.terms})와 형식`, async () => {
    const d = await loadDict(lang);
    assert.deepEqual(dictProblems(d, DICT_SIZE), []);
  });
  test(`사전(${lang}): 용어 밑줄 낱말이 서로 겹치지 않음`, async () => {
    const d = await loadDict(lang), seen = new Map();
    for (const t of d.terms) for (const a of t.alias) { assert.ok(!seen.has(a), `'${a}' 가 ${seen.get(a)} 와 ${t.id} 에 함께 있음`); seen.set(a, t.id); }
  });
}
