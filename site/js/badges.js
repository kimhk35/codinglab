// 업적·배지(F-2): 언어와 상관없이 모으는 36개. 화면 없는 순수 규칙.
// 받은 배지 = progress 의 badges { id: 받은 시각 }, 셈 = stats { runs, steps, fixes, ... , days: ['2026-12-25', ...] }
// test(ctx): ctx = { st: progress.load(), stats, basic: { 언어: 기본 과정 }, now }
export const BADGE_CATS = [
  { id: 'learn', name: '배움' }, { id: 'steady', name: '꾸준함' }, { id: 'content', name: '탐험' }, { id: 'secret', name: '숨은 배지' }
];
const LANGS = ['py', 'r', 'c', 'm'];
const doneIds = st => LANGS.flatMap(l => Object.keys(st.done?.[l] || {}));
const doneCount = st => doneIds(st).length;
const unitDone = (ctx, unit) => LANGS.some(l => { const c = ctx.basic?.[l]; if (!c) return false; const ls = c.lessons.filter(x => x.unit === unit); return ls.length > 0 && ls.every(x => ctx.st.done?.[l]?.[x.id]); });
const basicAll = ctx => LANGS.some(l => { const c = ctx.basic?.[l]; return c && c.lessons.length > 0 && c.lessons.every(x => ctx.st.done?.[l]?.[x.id]); });
const starSum = st => LANGS.reduce((a, l) => a + Object.values(st.stars?.[l] || {}).reduce((x, y) => x + y, 0), 0);
const threeStars = st => LANGS.reduce((a, l) => a + Object.values(st.stars?.[l] || {}).filter(v => v >= 3).length, 0);
const n = (ctx, k) => ctx.stats?.[k] || 0;
// 공부한 날 목록에서 가장 긴 연속 일수
export function longestStreak(days = []) {
  const ts = [...new Set(days)].map(d => { const [y, m, dd] = d.split('-').map(Number); return Date.UTC(y, m - 1, dd) / 864e5; }).sort((a, b) => a - b);
  let best = 0, run = 0;
  ts.forEach((t, i) => { run = i && t === ts[i - 1] + 1 ? run + 1 : 1; best = Math.max(best, run); });
  return best;
}
const isMath = id => /^(pym|rm|cm|mm)-/.test(id), isPlus = id => /^(pyp|rp|cp|mp)-/.test(id);

export const BADGES = [
  // ---------- 배움 12 ----------
  { id: 'first', cat: 'learn', icon: '👣', name: '첫걸음', how: '실습 하나 완료', test: c => doneCount(c.st) >= 1 },
  { id: 'run1', cat: 'learn', icon: '▶️', name: '첫 실행', how: '코드를 처음 실행', test: c => n(c, 'runs') >= 1 },
  { id: 'unit1', cat: 'learn', icon: '🧱', name: '기초 다지기', how: '1단원(출력과 값) 모두 완료', test: c => unitDone(c, 'u1') },
  { id: 'loop', cat: 'learn', icon: '🔁', name: '반복의 달인', how: '4단원(반복) 모두 완료', test: c => unitDone(c, 'u4') },
  { id: 'func', cat: 'learn', icon: '🧩', name: '함수 장인', how: '6단원(함수) 모두 완료', test: c => unitDone(c, 'u6') },
  { id: 'grad', cat: 'learn', icon: '🎓', name: '기본 과정 졸업', how: '한 언어의 기본 과정 100개 완료', test: c => basicAll(c) },
  { id: 'star10', cat: 'learn', icon: '⭐', name: '별 10개', how: '별을 모두 10개 모으기', test: c => starSum(c.st) >= 10 },
  { id: 'star100', cat: 'learn', icon: '🌟', name: '별 100개', how: '별을 모두 100개 모으기', test: c => starSum(c.st) >= 100 },
  { id: 'clean10', cat: 'learn', icon: '🧠', name: '힌트 없이', how: '별 3개 실습 10개', test: c => threeStars(c.st) >= 10 },
  { id: 'fix20', cat: 'learn', icon: '🐞', name: '벌레 잡이', how: '틀린 뒤 고쳐서 정답 20번', test: c => n(c, 'fixes') >= 20 },
  { id: 'step10', cat: 'learn', icon: '👀', name: '한 줄씩 탐정', how: '한 줄씩 보기 10번', test: c => n(c, 'steps') >= 10 },
  { id: 'langs4', cat: 'learn', icon: '🌍', name: '네 나라 말', how: '네 언어에서 실습을 하나씩 완료', test: c => LANGS.every(l => Object.keys(c.st.done?.[l] || {}).length > 0) },
  // ---------- 꾸준함 6 ----------
  { id: 'days3', cat: 'steady', icon: '📅', name: '사흘 연속', how: '3일 연속 공부', test: c => longestStreak(c.stats?.days) >= 3 },
  { id: 'days7', cat: 'steady', icon: '🗓️', name: '일주일 연속', how: '7일 연속 공부', test: c => longestStreak(c.stats?.days) >= 7 },
  { id: 'days30', cat: 'steady', icon: '🏃', name: '한 달 꾸준히', how: '공부한 날 모두 30일', test: c => new Set(c.stats?.days || []).size >= 30 },
  { id: 'review20', cat: 'steady', icon: '🔂', name: '복습왕', how: '오늘의 복습 20개 끝내기', test: c => n(c, 'reviews') >= 20 },
  { id: 'night', cat: 'steady', icon: '🌙', name: '밤의 코더', how: '밤 9시 넘어 정답', test: c => n(c, 'night') >= 1 },
  { id: 'dawn', cat: 'steady', icon: '🌅', name: '아침형 코더', how: '아침 7시 전에 정답', test: c => n(c, 'dawn') >= 1 },
  // ---------- 탐험 12 ----------
  { id: 'quiz', cat: 'content', icon: '💯', name: '만점 퀴즈', how: '개념 퀴즈 한 단원 다 맞히기', test: c => LANGS.some(l => Object.values(c.st.quiz?.[l] || {}).some(q => q && q.r === q.n)) },
  { id: 'cards', cat: 'content', icon: '📘', name: '카드 수집가', how: '개념 카드를 12단원 넘게 보기', test: c => LANGS.reduce((a, l) => a + Object.keys(c.st.cards?.[l] || {}).length, 0) >= 12 },
  { id: 'dict30', cat: 'content', icon: '📖', name: '사전 탐험가', how: '사전 칸 30개 열어 보기', test: c => n(c, 'dict') >= 30 },
  { id: 'gallery5', cat: 'content', icon: '🖼️', name: '큐레이터', how: '갤러리 작품 5개 가져가기', test: c => n(c, 'gallery') >= 5 },
  { id: 'math10', cat: 'content', icon: '∑', name: '수학자', how: '수학 코딩 실습 10개 완료', test: c => doneIds(c.st).filter(isMath).length >= 10 },
  { id: 'ch1', cat: 'content', icon: '🔥', name: '도전 성공', how: '🔥 도전 문제 처음 풀기', test: c => n(c, 'challenge') >= 1 },
  { id: 'ch10', cat: 'content', icon: '🚀', name: '도전 완주', how: '🔥 도전 문제 10개 풀기', test: c => n(c, 'challenge') >= 10 },
  { id: 'plus25', cat: 'content', icon: '🏔️', name: '더 깊이', how: '도전 실습 25개 완료', test: c => doneIds(c.st).filter(isPlus).length >= 25 },
  { id: 'free5', cat: 'content', icon: '✍️', name: '자유 작가', how: '자유 실습장에 파일 5개 만들기', test: c => n(c, 'freeNew') >= 5 },
  { id: 'design', cat: 'content', icon: '🗺️', name: '설계자', how: '설계도로 코드 만들기', test: c => n(c, 'design') >= 1 },
  { id: 'ai', cat: 'content', icon: '🤖', name: '질문하는 학생', how: 'AI 선생님에게 첫 질문', test: c => n(c, 'ai') >= 1 },
  { id: 'export', cat: 'content', icon: '📤', name: '기록 지킴이', how: '진도 파일 내보내기', test: c => n(c, 'export') >= 1 },
  // ---------- 숨은 배지 6 (받기 전에는 ??? 로 보임) ----------
  { id: 'fast', cat: 'secret', icon: '⚡', name: '번개 손', how: '실습을 연 지 30초 안에 정답', secret: true, test: c => n(c, 'fast') >= 1 },
  { id: 'run100', cat: 'secret', icon: '💪', name: '백 번의 실행', how: '코드를 100번 실행', secret: true, test: c => n(c, 'runs') >= 100 },
  { id: 'five', cat: 'secret', icon: '🎯', name: '하루 다섯 개', how: '하루에 실습 5개 완료', secret: true, test: c => n(c, 'bestDay') >= 5 },
  { id: 'back', cat: 'secret', icon: '🌱', name: '다시 만나요', how: '7일 넘게 쉬었다가 돌아오기', secret: true, test: c => n(c, 'comeback') >= 1 },
  { id: 'room3d', cat: 'secret', icon: '🧊', name: '입체 코더', how: '3D 방에서 정답', secret: true, test: c => n(c, 'pass3d') >= 1 },
  { id: 'dark', cat: 'secret', icon: '🎨', name: '어둠 속 코딩', how: '어두운 화면으로 정답', secret: true, test: c => n(c, 'passDark') >= 1 }
];

// 아직 안 받은 배지 가운데 이제 조건을 채운 것
export function newBadges(ctx, have = {}) { return BADGES.filter(b => !have[b.id] && b.test(ctx)); }
export const badgeById = id => BADGES.find(b => b.id === id);

// ---------- 다음 배지까지(Q-3 ⑤) ----------
// 배지마다 [지금, 목표]. 숨은 배지와 셀 수 없는 것은 없음(null).
const unitCount = (ctx, unit) => Math.max(0, ...LANGS.map(l => { const c = ctx.basic?.[l]; return c ? c.lessons.filter(x => x.unit === unit && ctx.st.done?.[l]?.[x.id]).length : 0; }));
const unitSize = (ctx, unit) => Math.max(1, ...LANGS.map(l => ctx.basic?.[l]?.lessons.filter(x => x.unit === unit).length || 0));
const basicBest = ctx => Math.max(0, ...LANGS.map(l => { const c = ctx.basic?.[l]; return c ? c.lessons.filter(x => ctx.st.done?.[l]?.[x.id]).length : 0; }));
const basicSize = ctx => Math.max(1, ...LANGS.map(l => ctx.basic?.[l]?.lessons.length || 0));
const PROG = {
  first: c => [doneCount(c.st), 1], run1: c => [n(c, 'runs'), 1],
  unit1: c => [unitCount(c, 'u1'), unitSize(c, 'u1')], loop: c => [unitCount(c, 'u4'), unitSize(c, 'u4')], func: c => [unitCount(c, 'u6'), unitSize(c, 'u6')],
  grad: c => [basicBest(c), basicSize(c)], star10: c => [starSum(c.st), 10], star100: c => [starSum(c.st), 100], clean10: c => [threeStars(c.st), 10],
  fix20: c => [n(c, 'fixes'), 20], step10: c => [n(c, 'steps'), 10], langs4: c => [LANGS.filter(l => Object.keys(c.st.done?.[l] || {}).length > 0).length, 4],
  days3: c => [longestStreak(c.stats?.days), 3], days7: c => [longestStreak(c.stats?.days), 7], days30: c => [new Set(c.stats?.days || []).size, 30],
  review20: c => [n(c, 'reviews'), 20],
  cards: c => [LANGS.reduce((a, l) => a + Object.keys(c.st.cards?.[l] || {}).length, 0), 12], dict30: c => [n(c, 'dict'), 30], gallery5: c => [n(c, 'gallery'), 5],
  math10: c => [doneIds(c.st).filter(isMath).length, 10], ch1: c => [n(c, 'challenge'), 1], ch10: c => [n(c, 'challenge'), 10],
  plus25: c => [doneIds(c.st).filter(isPlus).length, 25], free5: c => [n(c, 'freeNew'), 5]
};
export function badgeProgress(b, ctx) {
  const f = !b.secret && PROG[b.id]; if (!f) return null;
  const [now, need] = f(ctx); return { now: Math.min(now, need), need };
}
// 가장 가까운 배지: 목표가 2 이상이고 시작한 것(지금 > 0) 가운데 남은 비율이 가장 작은 것. 없으면 null.
export function nextBadge(ctx, have = {}) {
  let best = null;
  for (const b of BADGES) {
    if (have[b.id]) continue;
    const p = badgeProgress(b, ctx); if (!p || p.need < 2 || p.now <= 0 || p.now >= p.need) continue;
    const r = p.now / p.need;
    if (!best || r > best.r || (r === best.r && p.need - p.now < best.p.need - best.p.now)) best = { b, p, r };
  }
  return best && { badge: best.b, ...best.p };
}
