// 오늘의 복습(조각 6): 보여 줄 자료 만들기와 창(3D를 끈 화면)의 목록. 규칙은 progress.js 에 있다.
import { REVIEW } from './progress.js';

const node = (tag, cls, txt) => { const el = document.createElement(tag); if (cls) el.className = cls; if (txt !== undefined) el.textContent = txt; return el; };
export const WHY = { miss: '여러 번 틀렸던 실습', saw: '정답을 보고 푼 실습' };
const STAGE = { 1: `첫 복습`, 2: '마지막 복습' };
const DOW = '일월화수목금토';
const dateText = t => { const d = new Date(t); return `${d.getMonth() + 1}월 ${d.getDate()}일(${DOW[d.getDay()]})`; };
const short = (t, k) => { if (!k) return '오늘'; const d = new Date(t); return `${d.getDate()}일 ${DOW[d.getDay()]}`; };

/** tracks: { 언어: { name, course } } · open(item): 그 실습을 복습으로 연다 · openQuiz(q): 그 단원의 틀린 퀴즈를 다시 푼다 */
export function reviewData(progress, tracks, open, now = Date.now(), openQuiz = null) {
  const today = progress.reviewToday(now);
  const items = today.items.flatMap(r => {
    const t = tracks[r.lang], l = t?.course?.lessons.find(x => x.id === r.id);
    if (!l) return [];
    const it = { lang: r.lang, id: r.id, title: l.title, langName: t.name, whyText: WHY[r.why] || WHY.miss, stageText: STAGE[r.stage] || STAGE[1] };
    it.open = () => open(it); return [it];
  });
  const plan = progress.reviewPlan(now, 7).map((p, k) => ({ ...p, label: short(p.day, k) }));
  const later = plan.slice(1).find(p => p.n);
  const quiz = (progress.quizReviewToday?.(now) || []).flatMap(r => {
    const t = tracks[r.lang], ui = t?.course?.units.findIndex(u => u.id === r.unit) ?? -1, u = t?.course?.units[ui];
    if (!u) return [];
    const q = { lang: r.lang, unit: r.unit, ids: r.ids, langName: t.name, title: r.unit === 'p' ? u.title : `${ui + 1}단원 ${u.title}` };
    q.open = () => openQuiz?.(q); return [q];
  });
  return { items, quiz, plan, used: today.used, waiting: today.waiting, next: later ? `${dateText(later.day)} ${later.n}개` : '' };
}

export function renderReviewList(box, d) {
  box.replaceChildren();
  if (d.items.length) {
    box.append(node('p', 'rv-lead', `어렵게 풀었던 실습을 다시 만나요. 처음 코드로 풀어 보세요. (하루 ${REVIEW.perDay}개까지)`));
    for (const it of d.items) {
      const row = node('div', 'rv-row'), txt = node('span');
      txt.append(node('b', 'rv-lang', it.langName), node('span', '', ' ' + it.title), node('small', '', `${it.whyText} · ${it.stageText}`));
      const go = node('button', 'rv-go', '다시 풀기'); go.type = 'button'; go.dataset.lang = it.lang; go.dataset.id = it.id; go.onclick = () => it.open();
      row.append(txt, go); box.append(row);
    }
  } else if (!d.quiz?.length) {
    const msg = d.used ? '오늘 복습을 모두 마쳤어요. 잘했어요!' : '오늘 복습할 실습이 없어요.';
    box.append(node('p', 'rv-empty', msg));
    if (!d.next) box.append(node('p', 'rv-lead', `실습을 ${REVIEW.misses}번 넘게 틀렸거나 정답을 보고 풀면, ${REVIEW.first}일 뒤 여기에 다시 나와요.`));
  }
  if (d.quiz?.length) {
    box.append(node('h3', 'rv-quiz-h', '📝 퀴즈 다시 풀기'));
    for (const q of d.quiz) {
      const row = node('div', 'rv-row rv-quiz'), txt = node('span');
      txt.append(node('b', 'rv-lang', q.langName), node('span', '', ' ' + q.title), node('small', '', `어제 틀린 개념 퀴즈 ${q.ids.length}문제`));
      const go = node('button', 'rv-go', '퀴즈 풀기'); go.type = 'button'; go.dataset.lang = q.lang; go.dataset.unit = q.unit; go.onclick = () => q.open();
      row.append(txt, go); box.append(row);
    }
  }
  if (d.next) box.append(node('p', 'rv-next', '다음 복습: ' + d.next));
  const strip = node('div', 'rv-plan'); strip.setAttribute('aria-label', '앞으로 7일 동안 꺼낼 복습 수');
  for (const p of d.plan) { const c = node('span', p.n ? 'on' : ''); c.append(node('b', '', String(p.n)), node('small', '', p.label)); strip.append(c); }
  box.append(strip);
}

// 맞혔을 때 맞힘 카드에 덧붙이는 말
export function passNote(res) {
  if (!res) return '';
  if (res.kind === 'scheduled') return `🔁 어렵게 풀었네요. ${dateText(res.due)}에 「오늘의 복습」에서 다시 만나요.`;
  if (res.kind === 'next') return `🔁 복습 완료! ${dateText(res.due)}에 한 번 더 만나요.`;
  if (res.kind === 'again') return `🔁 아직 헷갈리나 봐요. ${dateText(res.due)}에 다시 만나요.`;
  return '🏅 완전히 익혔어요! 이 실습은 복습 상자에서 빠져요.';
}
