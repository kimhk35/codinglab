// 자유 실습장(조각 7) 파일 규칙: 언어마다 30개, 한 파일 5만 자, 이름 규칙, 진도 파일에 함께.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createProgress, FREE, HELLO } from '../site/js/progress.js';

const mem = () => { const m = new Map(); return { getItem: k => m.has(k) ? m.get(k) : null, setItem: (k, v) => m.set(k, String(v)), m }; };

test('처음 열면 언어마다 hello 파일 하나', () => {
  const p = createProgress(null);
  for (const l of FREE.langs) { const list = p.freeList(l); assert.equal(list.length, 1); assert.equal(list[0].name, 'hello'); assert.equal(list[0].code, HELLO[l]); assert.equal(p.freeCur(l), list[0].id); }
});

test('다 지운 뒤에는 hello 를 다시 만들지 않음', () => {
  const s = mem(), p = createProgress(s);
  const id = p.freeList('py')[0].id; p.freeDelete('py', id);
  assert.equal(createProgress(s).freeList('py').length, 0);
  assert.equal(createProgress(s).freeCur('py'), null);
});

test('새 파일: 확장자는 떼고, 같은 이름·나쁜 글자·빈 이름·긴 이름은 거절', () => {
  const p = createProgress(null);
  const a = p.freeNew('py', '별찍기.py', 'print("*")', { now: 5 });
  assert.equal(a.ok, true); assert.equal(a.name, '별찍기'); assert.equal(p.freeCur('py'), a.id);
  assert.match(p.freeNew('py', '별찍기').message, /같은 이름/);
  assert.match(p.freeNew('py', 'HELLO').message, /같은 이름/); // 크고 작은 글자는 같은 이름
  assert.match(p.freeNew('py', 'a/b').message, /쓸 수 없어요/);
  assert.match(p.freeNew('py', '  ').message, /이름을 써/);
  assert.match(p.freeNew('py', 'x'.repeat(31)).message, /30자/);
  assert.equal(p.freeNew('r', '분석.R').name, '분석');
});

test('언어마다 30개까지', () => {
  const p = createProgress(null);
  for (let i = 1; i < FREE.max; i++) assert.equal(p.freeNew('c', '파일' + i).ok, true);
  const r = p.freeNew('c', '하나 더'); assert.equal(r.ok, false); assert.match(r.message, /30개/);
  assert.equal(p.freeNew('py', '다른 언어는 따로').ok, true);
});

test('저장은 5만 자까지, 저장하면 맨 위로', () => {
  const p = createProgress(null);
  const a = p.freeNew('py', 'a', '', { now: 10 }).id, b = p.freeNew('py', 'b', '', { now: 20 }).id;
  assert.equal(p.freeList('py')[0].id, b);
  assert.equal(p.freeSave('py', a, 'print(1)', 30).ok, true);
  assert.equal(p.freeList('py')[0].id, a); assert.equal(p.freeGet('py', a).code, 'print(1)');
  const big = p.freeSave('py', a, 'x'.repeat(FREE.chars + 1));
  assert.equal(big.ok, false); assert.match(big.message, /50,000자/);
  assert.equal(p.freeGet('py', a).code, 'print(1)');
});

test('이름 바꾸기·복사(자동 번호)·지우기', () => {
  const p = createProgress(null);
  const a = p.freeNew('py', '연습').id;
  assert.equal(p.freeRename('py', a, '연습').ok, true); // 같은 이름 그대로는 괜찮음
  assert.match(p.freeRename('py', a, 'hello').message, /같은 이름/);
  assert.equal(p.freeRename('py', a, '연습2.py').name, '연습2');
  const c1 = p.freeCopy('py', a), c2 = p.freeCopy('py', a);
  assert.equal(c1.name, '연습2 복사본'); assert.equal(c2.name, '연습2 복사본 (2)');
  assert.equal(p.freeGet('py', c1.id).code, p.freeGet('py', a).code);
  p.freeDelete('py', c2.id); assert.equal(p.freeGet('py', c2.id), null);
  assert.equal(p.freeCur('py') !== c2.id, true);
});

test('가져오기(auto)는 같은 이름이면 번호를 붙임', () => {
  const p = createProgress(null);
  assert.equal(p.freeNew('py', 'hello', 'x', { auto: true }).name, 'hello (2)');
  assert.equal(p.freeNew('py', '글자 "2"와 수 2는 달라요', 'x', { auto: true }).name, '글자 2와 수 2는 달라요'); // 못 쓰는 글자는 뺀다
  assert.equal(p.freeNew('py', 'x'.repeat(40), 'x', { auto: true }).name.length, 30);
});

test('진도 파일에 함께 담기고, 옛 진도 파일도 그대로 열림', () => {
  const a = createProgress(mem()); a.freeNew('py', '내 코드', 'print(7)');
  const b = createProgress(mem());
  assert.equal(b.importJSON(a.exportJSON()).ok, true);
  assert.equal(b.freeList('py').find(f => f.name === '내 코드').code, 'print(7)');
  const old = createProgress(null);
  assert.equal(old.importJSON('{"app":"coding-lab","v":2,"done":{},"drafts":{},"last":{}}').ok, true);
  assert.equal(old.freeList('py')[0].name, 'hello');
  assert.equal(old.importJSON('{"app":"coding-lab","done":{},"free":"x"}').ok, false);
});
