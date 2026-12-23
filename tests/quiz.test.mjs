// 개념 퀴즈(C-2): 문제 형식, 별 규칙, 점수·틀린 문제 복습 저장
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { QUIZ_LANGS } from '../site/js/quizzes/index.js';
import { quizProblems, lineChoices, fixedCode, BLANK, UNIT_SIZE } from '../site/js/quiz-check.js';
import { createProgress } from '../site/js/progress.js';
import { reviewData } from '../site/js/review.js';

const memStore = () => { const mem = new Map(); return { getItem: k => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v), removeItem: k => mem.delete(k) }; };

for (const lang of QUIZ_LANGS) {
  test(`퀴즈 ${lang}: 과정의 모든 단원에 ${UNIT_SIZE}문제, 형식이 맞음`, async () => {
    const course = (await import(`../site/js/courses/${lang}.js`)).default, all = (await import(`../site/js/quizzes/${lang}.js`)).default;
    assert.deepEqual(Object.keys(all).sort(), course.units.map(u => u.id).sort());
    assert.deepEqual(quizProblems(all), []);
    for (const [u, list] of Object.entries(all)) {
      const kinds = list.map(q => q.k);
      assert.equal(kinds.filter(k => k === 'out').length, 9, u + ' 결과 맞히기 9개');
      assert.equal(kinds.filter(k => k === 'blank').length, 2, u + ' 빈칸 2개');
      assert.equal(kinds.filter(k => k === 'line').length, 1, u + ' 오류 줄 1개');
    }
  });
}

test('형식 검사: 잘못된 문제를 찾아낸다', () => {
  const good = { k: 'out', code: 'print(1)', ch: ['1', '2', '3', '4'], ok: 0, why: '1을 찍어요. 그래서 1이에요.' };
  const bad = quizProblems({ u1: [good, { ...good, ch: ['1', '1 ', '2', '3'] }, { k: 'blank', code: 'print(1)', ch: ['1', '2', '3', '4'], ok: 0, why: '빈칸이 없는 문제예요.' }, { k: 'line', code: 'a\nb\nc', bad: 2, fix: 'b', why: '고친 줄이 같아요.' }] });
  assert.ok(bad.some(m => m.includes('12개')));
  assert.ok(bad.some(m => m.startsWith('u1-2') && m.includes('같은 보기')));
  assert.ok(bad.some(m => m.startsWith('u1-3') && m.includes('▢')));
  assert.ok(bad.some(m => m.startsWith('u1-4') && m.includes('fix')));
});

test('오류 줄 문제: 보기는 빈 줄을 뺀 줄, 고친 코드는 그 줄만 바뀐다', () => {
  const q = { code: 'a = 1\n\nprint(a +)', bad: 3, fix: 'print(a + 1)' };
  assert.deepEqual(lineChoices(q.code).map(x => x.n), [1, 3]);
  assert.equal(fixedCode(q), 'a = 1\n\nprint(a + 1)');
  assert.equal(BLANK, '▢');
});

test('퀴즈 별: 다 맞히면 ★3, 4분의 3 이상 ★2, 그 밖 ★1 · 가장 좋은 기록만 남음', async () => {
  const { quizStars } = await import('../site/js/quiz.js').catch(() => ({}));
  if (quizStars) { assert.equal(quizStars(12, 12), 3); assert.equal(quizStars(9, 12), 2); assert.equal(quizStars(8, 12), 1); assert.equal(quizStars(3, 4), 2); }
  const p = createProgress(memStore());
  p.setQuiz('py', 'u1', 10, 12, 2);
  assert.deepEqual(p.quizOf('py', 'u1'), { s: 2, r: 10, n: 12 });
  const r = p.setQuiz('py', 'u1', 5, 12, 1);
  assert.equal(r.before.s, 2); assert.equal(p.quizOf('py', 'u1').s, 2);
  p.setQuiz('py', 'u1', 12, 12, 3); assert.equal(p.quizOf('py', 'u1').s, 3);
});

test('틀린 퀴즈 문제는 다음 날 복습에 나오고, 맞히면 빠진다', () => {
  const p = createProgress(memStore()), now = new Date(2026, 11, 24, 15).getTime(), tomorrow = new Date(2026, 11, 25, 9).getTime();
  p.quizWrong('py', 'u4', 3, now); p.quizWrong('py', 'u4', 7, now); p.quizWrong('py', 'u4', 3, now);
  assert.equal(p.quizReviewToday(now).length, 0, '오늘은 아직');
  const t = p.quizReviewToday(tomorrow);
  assert.equal(t.length, 1); assert.deepEqual(t[0].ids, [3, 7]);
  const tracks = { py: { name: 'Python', course: { units: [{ id: 'u1', title: '출력' }, { id: 'u2', title: '변수' }, { id: 'u3', title: '조건' }, { id: 'u4', title: '반복' }], lessons: [] } } };
  let opened = null;
  const d = reviewData(p, tracks, () => {}, tomorrow, q => { opened = q; });
  assert.equal(d.quiz.length, 1); assert.equal(d.quiz[0].title, '4단원 반복');
  d.quiz[0].open(); assert.deepEqual(opened.ids, [3, 7]);
  p.quizRight('py', 'u4', 3); p.quizRight('py', 'u4', 7);
  assert.equal(p.quizReviewToday(tomorrow).length, 0);
  // 진도 파일로 옮겨도 남는다
  p.quizWrong('py', 'u1', 0, now);
  const q = createProgress(memStore());
  assert.equal(q.importJSON(p.exportJSON()).ok, true);
  assert.equal(q.quizReviewToday(tomorrow).length, 1);
});
