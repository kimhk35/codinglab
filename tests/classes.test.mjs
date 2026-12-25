// 반(L-3a) 화면 없는 규칙
import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanCode, readJoinHash, joinLink, CODE_RE, qrSvg, SAY } from '../site/js/classes.js';

test('반 코드 다듬기: 소문자·빈칸·기호를 지우고 6자', () => {
  assert.equal(cleanCode(' k7q-x2m '), 'K7QX2M');
  assert.equal(cleanCode('abcdefgh'), 'ABCDEF');
  assert.equal(cleanCode(null), '');
  // 한글 자판 상태로 친 것도 영어로(K7QX2M → ㅏ7ㅂㅌ2ㅡ, 하=GK, ㅘ=HK)
  assert.equal(cleanCode('ㅏ7ㅂㅌ2ㅡ'), 'K7QX2M');
  assert.equal(cleanCode('하3ㅘ'), 'GK3HK');
  assert.equal(cleanCode('닭'), 'EKFR');
});
test('반 코드 모양: 헷갈리는 0·O·1·I 는 없음', () => {
  assert.ok(CODE_RE.test('K7QX2M'));
  for (const bad of ['K7QX2O', 'K7QX21', 'K7QXI2', 'K7QX20', 'K7QX2', 'K7QX2MM']) assert.ok(!CODE_RE.test(bad), bad);
});
test('주소 #join=코드 읽기', () => {
  assert.equal(readJoinHash('#join=k7qx2m'), 'K7QX2M');
  assert.equal(readJoinHash('#join=K7QX2O'), null);
  assert.equal(readJoinHash('#work'), null);
  assert.equal(readJoinHash('#join=K7QX2M&x=1'), null);
  assert.equal(joinLink('https://codinglab.mathmckay.kr/', 'K7QX2M'), 'https://codinglab.mathmckay.kr/#join=K7QX2M');
});
test('QR 은 svg 그림 하나', () => {
  const s = qrSvg('https://codinglab.mathmckay.kr/#join=K7QX2M');
  assert.match(s, /^<svg[\s\S]*<\/svg>$/); assert.ok(!/<script/i.test(s));
});
test('서버가 돌려줄 수 있는 까닭마다 한국어 안내가 있음', () => {
  for (const k of ['login', 'many', 'bad', 'code', 'own', 'name', 'full', 'net']) assert.ok(SAY[k] && /[가-힣]/.test(SAY[k]), k);
});
