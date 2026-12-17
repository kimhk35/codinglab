// 3D 화질 자동 조절 규칙
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fpsOf, nextMode, startMode, cleanPref } from '../site/js/world/quality.js';

const frames = (ms, n = 30) => Array(n).fill(ms);
test('속도는 뒷부분 평균으로 재고 한 번의 멈칫은 넘어감', () => {
  assert.equal(Math.round(fpsOf(frames(20))), 50);
  assert.equal(Math.round(fpsOf([...frames(20), 900])), 50);
});
test('멀리서 날아올 때만 빠르고 도착한 뒤 느리면 느리다고 봄', () => {
  // 2026-12-17 그래픽 장치 없는 브라우저에서 실제로 잰 모양: 앞은 17, 도착하면 67
  const f = fpsOf([50, 33, ...frames(17, 40), 33, 33, 33, 33, 33, 100, ...frames(67, 8)]);
  assert.ok(f < 28, '1초에 ' + f);
});
test('화면을 벗어나 있던 시간은 빼고, 아주 느린 기기는 느리다고 봄', () => {
  assert.equal(Math.round(fpsOf([20, 20, 20, 5000])), 50);
  assert.equal(Math.round(fpsOf([400, 400, 400])), 3);
  assert.equal(fpsOf([]), null);
});
test('자동: 느리면 가벼운 화면, 그래도 느리면 3D 끄기', () => {
  assert.equal(nextMode('full', 60), 'full');
  assert.equal(nextMode('full', 30), 'lite');
  assert.equal(nextMode('lite', 35), 'lite');
  assert.equal(nextMode('lite', 20), 'off');
  assert.equal(nextMode('full', null), 'full');
});
test('직접 고른 값이 먼저, 자동이면 이번에 재 둔 결과를 씀', () => {
  assert.equal(startMode('lite', 'full'), 'lite');
  assert.equal(startMode('off', null), 'off');
  assert.equal(startMode('auto', 'lite'), 'lite');
  assert.equal(startMode('auto', null), 'full');
  assert.equal(cleanPref('이상한 값'), 'auto');
  assert.equal(cleanPref(null), 'auto');
});
