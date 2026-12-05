// 사용자가 승인한 C 과정 목록(확인-R과C-오프라인-설계.html 「C 과정 39개」, 2026-12-06)과 c.js 가 같은지 검사
import { test } from 'node:test';
import assert from 'node:assert/strict';
import c from '../site/js/courses/c.js';
import { checkCourse } from '../site/js/course-check.js';

const LIST = [
  ['u1', '출력과 값', [['read', '첫 인사 출력하기'], ['follow', '자기소개 카드 만들기'], ['change', '용돈 계산하기'], ['blank', '사과 값 계산하기'], ['change', '7 / 2는 3이에요'], ['write', '분식집 영수증 만들기']]],
  ['u2', '변수와 계산', [['read', '변수에 용돈 담기'], ['follow', '장바구니 합계 구하기'], ['change', '할인가 계산하기'], ['blank', '사탕을 똑같이 나누기'], ['change', '나이를 입력받아 내년 나이 알려 주기'], ['write', '두 과목 평균 구하기']]],
  ['u3', '조건', [['read', '비 오면 우산 챙기기'], ['follow', '통과 / 재도전 알려 주기'], ['change', '놀이기구 키 제한'], ['blank', '점수로 등급 매기기'], ['change', '청소년 요금 할인'], ['write', '택배비 계산기']]],
  ['u4', '반복', [['read', '응원 문구 다섯 번'], ['follow', '구구단 한 단 출력'], ['change', '1부터 100까지 더하기'], ['blank', '목표 금액까지 저금하기'], ['change', '3의 배수만 세기'], ['write', '걷기 기록 합계와 최고 기록']]],
  ['u5', '묶음 자료(배열)', [['read', '일주일 기온 담기'], ['follow', '첫째·마지막 날 꺼내기'], ['change', '틀린 기록 고치기'], ['blank', '장보기 수량 하나씩 출력'], ['change', '일주일 기온 평균'], ['write', '평균보다 높은 점수 세기']]],
  ['u6', '함수', [['read', '인사 함수 만들기'], ['follow', '몇 번째 손님인지 인사하기'], ['change', '넓이 돌려주기'], ['blank', '섭씨를 화씨로 바꾸는 함수'], ['change', '함수를 여러 번 부르기'], ['write', '점수 → 등급 함수']]],
  ['p', '성적 처리기', [['write', '학생 수와 점수 입력받기'], ['write', '평균·최고·최저 계산'], ['write', '등급표 보고서 출력']]]
];

LIST.forEach(([uid, title, items], ui) => {
  test(`C ${uid} ${title} 목록`, () => {
    assert.equal(c.units[ui]?.id, uid, '단원 순서');
    assert.equal(c.units[ui].title, title);
    const ls = c.lessons.filter(l => l.unit === uid);
    assert.deepEqual(ls.map(l => [l.kind, l.title]), items);
    ls.forEach((l, i) => assert.equal(l.id, uid === 'p' ? `c-p-0${i + 1}` : `c-${uid}-0${i + 1}`));
    for (const l of ls) {
      if (/\bscanf\s*\(/.test(l.solution) && (l.kind === 'write' || l.kind === 'blank')) assert.ok(l.cases.length >= 2, l.id + ' 입력 실습은 검사 사례 2개 이상');
      if (uid === 'u6' && l.kind === 'write') assert.ok(l.cases.length >= 2, l.id + ' 함수 짜기는 사례 2개 이상');
      assert.ok(/int main\s*\(/.test(l.solution), l.id + ' 정답에 main 이 없음');
      // picoc 은 길이를 변수로 정하는 배열(VLA)을 못 쓰므로 배열 크기는 수로만 쓴다
      assert.ok(!/\w+\s+\w+\[[a-z_]\w*\]\s*;/.test(l.solution), l.id + ' 에 변수 길이 배열이 있음');
    }
  });
});
test('C 단원 수·형식', () => {
  assert.equal(c.units.length, LIST.length);
  assert.deepEqual(checkCourse(c), []);
  assert.equal(c.lessons.length, 39);
  assert.equal(c.ext, 'c');
});
