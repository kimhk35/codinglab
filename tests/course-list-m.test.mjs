// 사용자가 승인한 MATLAB 과정 목록(확인-MATLAB-설계.html 「MATLAB 과정 39개」, 2026-12-08)과 m.js 가 같은지 검사
import { test } from 'node:test';
import assert from 'node:assert/strict';
import m from '../site/js/courses/m.js';
import { checkCourse } from '../site/js/course-check.js';
import { compareCode } from '../site/js/compare.js';

const LIST = [
  ['u1', '출력과 값', [['read', '첫 인사 출력하기'], ['follow', '자기소개 카드 만들기'], ['change', '용돈 계산하기'], ['blank', '사과 값 계산하기'], ['change', '세미콜론을 빼면 값이 보여요'], ['write', '분식집 영수증 만들기']]],
  ['u2', '변수와 계산', [['read', '변수에 용돈 담기'], ['follow', '장바구니 합계 구하기'], ['change', '할인가 계산하기'], ['blank', '사탕을 똑같이 나누기'], ['change', '나이를 입력받아 내년 나이 알려 주기'], ['write', '두 과목 평균 구하기']]],
  ['u3', '조건', [['read', '비 오면 우산 챙기기'], ['follow', '통과 / 재도전 알려 주기'], ['change', '놀이기구 키 제한'], ['blank', '점수로 등급 매기기'], ['change', '청소년 요금 할인'], ['write', '택배비 계산기']]],
  ['u4', '반복', [['read', '응원 문구 다섯 번'], ['follow', '구구단 한 단 출력'], ['change', '1부터 100까지 더하기'], ['blank', '목표 금액까지 저금하기'], ['change', '3의 배수만 세기'], ['write', '걷기 기록 합계와 최고 기록']]],
  ['u5', '묶음 자료(행렬)', [['read', '일주일 기온 담기'], ['follow', '첫째·마지막 날 꺼내기'], ['change', '기록 하나 더 붙이기'], ['blank', '장보기 수량 하나씩 출력'], ['change', '일주일 기온 평균'], ['write', '평균보다 높은 점수 세기']]],
  ['u6', '함수', [['read', '인사 함수 만들기'], ['follow', '몇 번째 손님인지 인사하기'], ['change', '넓이 돌려주기'], ['blank', '섭씨를 화씨로 바꾸는 함수'], ['change', '함수를 여러 번 부르기'], ['write', '점수 → 등급 함수']]],
  ['p', '성적 처리기', [['write', '학생 수와 점수 입력받기'], ['write', '평균·최고·최저 계산'], ['write', '등급표 보고서 출력']]]
];

LIST.forEach(([uid, title, items], ui) => {
  test(`MATLAB ${uid} ${title} 목록`, () => {
    assert.equal(m.units[ui]?.id, uid, '단원 순서');
    assert.equal(m.units[ui].title, title);
    const ls = m.lessons.filter(l => l.unit === uid);
    assert.deepEqual(ls.map(l => [l.kind, l.title]), items);
    ls.forEach((l, i) => assert.equal(l.id, uid === 'p' ? `m-p-0${i + 1}` : `m-${uid}-0${i + 1}`));
  });
});

test('MATLAB 단원 수·형식', () => {
  assert.equal(m.units.length, LIST.length);
  assert.deepEqual(checkCourse(m), []);
  assert.equal(m.lessons.length, 39);
  assert.equal(m.ext, 'm');
  assert.equal(m.selfCheck, true, '실행 대신 비교로 확인하는 과정');
});

test('MATLAB 실습마다 맞는 짝', () => {
  for (const l of m.lessons) {
    const c = l.cases[0], inputs = (l.solution.match(/\binput\s*\(/g) || []).length;
    // 입력을 받는 실습은 "입력 예"가 있어야 하고, 예상 결과에 그 값이 찍혀 있어야 한다
    if (inputs) {
      assert.ok(c.stdin.length >= inputs, l.id + ' 입력 예가 모자람');
      for (const v of c.stdin) assert.ok(c.expected.includes(v), `${l.id} 예상 결과에 입력 ${v} 가 없음`);
    } else assert.equal(c.stdin.length, 0, l.id + ' 입력이 없는데 입력 예가 있음');
    // 처음 코드가 그대로 정답이면 안 되는 실습(고치기·빈칸)
    if (l.kind === 'change' || l.kind === 'blank') assert.equal(compareCode(l.starter, l.solution).same, false, l.id + ' 처음 코드가 이미 정답');
    if (l.kind === 'read' || l.kind === 'follow') assert.equal(compareCode(l.starter, l.solution).same, true, l.id + ' 읽기·따라 하기는 처음 코드 = 정답');
    // 다른 언어 습관이 섞이지 않았는지
    assert.ok(!/(^|[^fs])printf\s*\(/.test(l.solution), l.id + ' printf 대신 fprintf');
    assert.ok(!/[{}]/.test(l.solution), l.id + ' MATLAB 에는 중괄호 블록이 없음');
    assert.ok(!/print\(|<-|\bdef\b/.test(l.solution), l.id + ' 다른 언어 문법');
    // 블록 열고 닫기 수가 맞는지(if·for·while·function ↔ end)
    const opens = (l.solution.match(/^\s*(if|for|while|function)\b/gm) || []).length;
    const ends = (l.solution.match(/^\s*end\s*$/gm) || []).length;
    assert.equal(opens, ends, l.id + ' end 수가 맞지 않음');
    // 내장 함수 이름을 변수로 덮어쓰지 않기
    assert.ok(!/^\s*(mean|sum|max|min|length|input|disp)\s*=/m.test(l.solution), l.id + ' 내장 함수 이름을 변수로 씀');
  }
});
