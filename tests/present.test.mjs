// 수업 발표 모드(R-5) 키
import test from 'node:test';
import assert from 'node:assert/strict';
import { presentAction } from '../site/js/present.js';

test('키: → 는 한 줄씩(처음이면 시작), ← 는 보고 있을 때만 이전, Enter 실행, PageUp/Down 실습', () => {
  assert.equal(presentAction('ArrowRight', false), 'stepStart');
  assert.equal(presentAction('ArrowRight', true), 'stepNext');
  assert.equal(presentAction(' ', true), 'stepNext');
  assert.equal(presentAction('ArrowLeft', false), null);
  assert.equal(presentAction('ArrowLeft', true), 'stepPrev');
  assert.equal(presentAction('Enter', true), 'run');
  assert.equal(presentAction('PageDown', false), 'nextLesson');
  assert.equal(presentAction('PageUp', false), 'prevLesson');
  assert.equal(presentAction('a', false), null);
});
