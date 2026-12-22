// 설계도(순서도 8-3): 넣기·고치기·지우기, 그림, 코드 뼈대(세 언어 모두 진짜 문법으로 읽히는지는 순서도 해석기로 확인)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { emptyDesign, insertNode, editNode, removeNode, listAt, nodeAt, designToFlow, designToCode, cleanDesign, countDesign, looksCode, DESIGN_MAX } from '../site/js/design.js';
import { designSvg, parseFlow } from '../site/js/flow.js';
import { traceC } from '../site/js/runtime/c-trace.js';

function sample() {
  let d = emptyDesign();
  d = insertNode(d, 'm:0', 'io', '설문 자료 불러오기');
  d = insertNode(d, 'm:1', 'do', 'total = 0');
  d = insertNode(d, 'm:2', 'loop', '학생이 남았나?');
  d = insertNode(d, 'm.2b:0', 'if', 'score >= 80');
  d = insertNode(d, 'm.2b.0t:0', 'io', '합격 알리기');
  d = insertNode(d, 'm.2b:1', 'do', '반 평균에 더하기');
  d = insertNode(d, 'm:3', 'io', 'print(total)');
  return d;
}

test('넣기·고치기·지우기는 새 설계도를 돌려주고 원래 것은 그대로', () => {
  const d = sample();
  assert.equal(countDesign(d.main), 7);
  assert.equal(nodeAt(d, 'm.2.b'.replace('.b', '')).k, 'loop');
  assert.deepEqual(listAt(d, 'm.2b').map(n => n.k), ['if', 'do']);
  assert.equal(listAt(d, 'm.2b.0t')[0].text, '합격 알리기');
  const e = editNode(d, 'm.1', 'total = 100');
  assert.equal(nodeAt(e, 'm.1').text, 'total = 100'); assert.equal(nodeAt(d, 'm.1').text, 'total = 0');
  const r = removeNode(d, 'm.2');
  assert.equal(countDesign(r.main), 3);   // 반복과 안의 상자 3개가 함께 빠진다
  assert.equal(listAt(d, 'm.9b'), null);
  assert.equal(insertNode(d, 'm.0b:0', 'do', 'x'), null);   // 몸통 없는 상자 안에는 못 넣는다
});

test(`상자는 ${DESIGN_MAX}개까지, 이상한 저장값은 걸러 낸다`, () => {
  let d = emptyDesign();
  for (let i = 0; i < DESIGN_MAX; i++) d = insertNode(d, 'm:0', 'do', 'x' + i);
  assert.equal(insertNode(d, 'm:0', 'do', 'over'), null);
  assert.deepEqual(cleanDesign({ main: [{ k: 'hack', text: 1 }, { k: 'if', text: 'a', then: 'x' }] }), { main: [{ k: 'if', text: 'a', then: [], els: [] }] });
  assert.deepEqual(cleanDesign(null), { main: [] });
});

test('그림: 상자마다 번호가 붙고 ⊕ 넣을 자리가 목록마다 있다(저장용 그림에는 ⊕ 없음)', () => {
  const { list, paths } = designToFlow(sample());
  assert.equal(Object.keys(paths).length, 7);
  assert.equal(paths[3], 'm.2');
  const g = designSvg(list).svg;
  for (const slot of ['m:0', 'm:4', 'm.2b:0', 'm.2b:2', 'm.2b.0t:1', 'm.2b.0e:0']) assert.ok(g.includes(`data-slot="${slot}"`), slot);
  assert.doesNotMatch(g, /NaN|undefined/);
  assert.doesNotMatch(designSvg(list, { plus: false }).svg, /data-slot/);
  assert.match(designSvg(designToFlow(emptyDesign()).list).svg, /data-slot="m:0"/);
});

test('코드 뼈대: 코드처럼 쓴 글은 코드로, 쉬운 말은 설명 줄로', () => {
  assert.ok(looksCode('total = 0') && looksCode('print(total)') && looksCode('print("끝", total)') && !looksCode('"합격" 알리기') && !looksCode('반 평균에 더하기') && !looksCode('read data'));
  const py = designToCode(sample(), 'py');
  assert.match(py, /^print\("설문 자료 불러오기"\)  # 고쳐 쓰세요$/m);
  assert.match(py, /^total = 0$/m);
  assert.match(py, /^for i in range\(3\):  # 학생이 남았나 — 반복을 고쳐 쓰세요$/m);
  assert.match(py, /^ {4}if score >= 80:$/m);
  assert.match(py, /^ {4}# 반 평균에 더하기$/m);
  assert.match(py, /^ {8}print\("합격 알리기"\)/m);
  assert.match(designToCode(insertNode(insertNode(emptyDesign(), 'm:0', 'if', '비가 오나?'), 'm.0t:0', 'do', '우산 챙기기'), 'py'), /# 우산 챙기기\n {4}pass\n/);
  // 세 언어 모두 순서도 해석기로 다시 읽어도 같은 모양(반복 안에 갈래)
  for (const lang of ['py', 'r', 'c']) {
    const p = parseFlow(designToCode(sample(), lang), lang);
    assert.equal(p.err, null, lang + ' ' + JSON.stringify(p.err));
    const loop = p.main.find(n => n.k === 'loop');
    assert.ok(loop && loop.body[0].k === 'if', lang);
  }
});

test('코드 뼈대(C): 그대로 돌려도 문법 오류 없이 끝까지 돈다', () => {
  let d = emptyDesign();
  d = insertNode(d, 'm:0', 'do', 'int total = 0');
  d = insertNode(d, 'm:1', 'loop', '세 번 더하기');
  d = insertNode(d, 'm.1b:0', 'do', 'total = total + 2');
  d = insertNode(d, 'm:2', 'io', 'printf("%d\\n", total)');
  const t = traceC(designToCode(d, 'c'), [], { limit: 1e5 });
  assert.equal(t.ok, true, JSON.stringify(t.error));
  assert.equal(t.steps.at(-1).out, '6\n');
});
