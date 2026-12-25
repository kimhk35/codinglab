// 오늘의 문제(R-4): 날짜로 기본 과정 실습 하나를 고르고, 푼 날을 달력에 칠한다(화면 없는 순수 함수).
// 같은 날·같은 언어·같은 진도면 누구나 같은 문제. 고르는 범위 = 끝낸 실습이 있는 단원 중 가장 먼 단원까지(아무것도 없으면 1단원).
export const dayKey = t => { const d = new Date(t); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const WEEK = ['일', '월', '화', '수', '목', '금', '토'];

// 글자 → 수(작고 고른 섞기, FNV-1a)
export function hash(s) { let h = 2166136261; for (const ch of String(s)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; } return h; }

// course = { units:[{id}], lessons:[{id, unit}] } · done = Set 또는 배열(끝낸 실습 id)
export function dailyPick(course, done, key, lang) {
  const doneSet = done instanceof Set ? done : new Set(done || []);
  const order = course.units.map(u => u.id);
  let far = 0;
  for (const l of course.lessons) if (doneSet.has(l.id)) far = Math.max(far, order.indexOf(l.unit));
  const units = new Set(order.slice(0, far + 1));
  const pool = course.lessons.filter(l => units.has(l.unit));
  if (!pool.length) return null;
  const lesson = pool[hash(`${key}|${lang}|${far}`) % pool.length], ui = order.indexOf(lesson.unit);
  return { lesson, index: course.lessons.indexOf(lesson), unitIndex: ui, stars: Math.min(3, 1 + Math.floor(ui * 3 / Math.max(1, order.length))), done: doneSet.has(lesson.id) };
}

// 연속으로 푼 날: 오늘부터 거꾸로 센다(오늘 아직 안 풀었으면 어제부터 — 오늘 풀면 이어진다)
export function streak(days, now = Date.now()) {
  const set = new Set(days || []); let n = 0, t = new Date(now);
  if (!set.has(dayKey(t))) t.setDate(t.getDate() - 1);
  while (set.has(dayKey(t))) { n++; t.setDate(t.getDate() - 1); }
  return n;
}

// 지난 7일(오늘이 맨 끝) 달력 칸
export function weekCells(days, now = Date.now()) {
  const set = new Set(days || []), out = [];
  for (let i = 6; i >= 0; i--) {
    const t = new Date(now); t.setDate(t.getDate() - i);
    out.push({ key: dayKey(t), label: WEEK[t.getDay()], date: t.getDate(), done: set.has(dayKey(t)), today: i === 0 });
  }
  return out;
}
