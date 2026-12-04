import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createProgress } from '../site/js/progress.js';

const mem = () => { const m = new Map(); return { getItem: k => m.has(k) ? m.get(k) : null, setItem: (k, v) => m.set(k, String(v)), m }; };

test('저장소가 예외를 던져도 동작', () => {
  const p = createProgress({ getItem() { throw 1; }, setItem() { throw 1; } });
  p.markDone('py', 'py-u1-01');
  assert.equal(p.isDone('py', 'py-u1-01'), true);
});
test('null 저장소도 동작', () => { const p = createProgress(null); p.setDraft('py', 'a', 'x'); assert.equal(p.getDraft('py', 'a'), 'x'); });
test('키 coding-lab-v2 로 저장되고 다시 읽힘', () => {
  const s = mem(); const a = createProgress(s);
  a.markDone('py', 'py-u1-01'); a.setDraft('py', 'py-u1-02', 'print(1)'); a.setLast('py', 'py-u1-02');
  assert.ok(s.m.has('coding-lab-v2'));
  const b = createProgress(s);
  assert.equal(b.isDone('py', 'py-u1-01'), true);
  assert.equal(b.getDraft('py', 'py-u1-02'), 'print(1)');
  assert.equal(b.getLast('py'), 'py-u1-02');
});
test('완료 시각이 기록됨', () => { const p = createProgress(null); p.markDone('py', 'x'); assert.equal(typeof p.load().done.py.x, 'number'); });
test('내보내기→불러오기 왕복', () => {
  const a = createProgress(mem()); a.markDone('py', 'py-u1-01'); a.setName('김학생');
  const b = createProgress(mem());
  assert.equal(b.importJSON(a.exportJSON()).ok, true);
  assert.equal(b.isDone('py', 'py-u1-01'), true);
  assert.equal(b.load().name, '김학생');
});
test('엉터리 파일 불러오기는 ok:false 와 한국어 메시지', () => {
  const r = createProgress(null).importJSON('{');
  assert.equal(r.ok, false); assert.match(r.message, /[가-힣]/);
});
test('다른 앱의 JSON 은 거절', () => assert.equal(createProgress(null).importJSON('{"a":1}').ok, false));
test('done 이 객체가 아닌 진도 파일은 거절', () => {
  const p = createProgress(null);
  assert.equal(p.importJSON('{"app":"coding-lab","done":null}').ok, false);
  assert.equal(p.importJSON('{"app":"coding-lab","done":{},"drafts":"x"}').ok, false);
  assert.equal(p.importJSON('{"app":"coding-lab","done":{"py":{"a":1}},"drafts":{}}').ok, true);
});
