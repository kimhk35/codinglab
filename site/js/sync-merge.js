// 어디서나 이어 하기(L-1): 이 컴퓨터 진도와 계정 진도를 합치는 규칙. 화면 없는 순수 함수.
// 세 갈래 합치기: base = 마지막으로 서버와 맞춘 진도(처음 로그인이면 null → 둘 다 남기는 합치기).
//   한쪽만 바뀐 곳은 바뀐 쪽, 둘 다 바뀐 곳은 아래 규칙(합집합·더 좋은 쪽·더 나중 것).
// conflicts: 둘 다 고친 쓰던 코드·자유 실습 파일 가운데 진 쪽 — 화면이 자유 실습장에 「(다른 컴퓨터)」로 남긴다.

const isObj = v => v !== null && typeof v === 'object' && !Array.isArray(v);
export function same(a, b) {
  if (a === b) return true;
  if (typeof a !== typeof b || a === null || b === null || typeof a !== 'object') return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a)) return a.length === b.length && a.every((x, i) => same(x, b[i]));
  const ka = Object.keys(a).filter(k => a[k] !== undefined), kb = Object.keys(b).filter(k => b[k] !== undefined);
  return ka.length === kb.length && ka.every(k => same(a[k], b[k]));
}
const clone = v => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));
// 'Y-M-D'(0 채움 없음) 날짜 글자를 날짜 차례로
const dayNum = s => { const [y, m, d] = String(s).split('-').map(Number); return (y || 0) * 10000 + (m || 0) * 100 + (d || 0); };
const union = (a, b, sortBy) => { const out = [...new Set([...(a || []), ...(b || [])])]; return sortBy ? out.sort(sortBy) : out; };
const byDay = (x, y) => dayNum(x) - dayNum(y);

// 컴퓨터마다 따로 두는 값(지금 언어·과정·마지막 실습 등): 둘 다 바뀌었으면 이 컴퓨터 것
const LOCAL_FIRST = new Set(['lang', 'last', 'part', 'mlast', 'plast', 'rday', 'name']);

export function merge3(base, local, remote) {
  const conflicts = [];
  const L = local || {}, R = remote || {};
  const B = base || null;
  const data = walk(B, L, R, [], { L, R, conflicts, first: !B });
  if (isObj(data)) { data.app = 'coding-lab'; data.v = Math.max(L.v || 2, R.v || 2); }
  return { data, conflicts };
}

function walk(b, l, r, path, ctx) {
  if (same(l, r)) return clone(l);
  if (!ctx.first) {
    if (same(l, b)) return clone(r);
    if (same(r, b)) return clone(l);
  }
  return both(b, l, r, path, ctx);
}

// 둘 다 바뀐 곳
function both(b, l, r, path, ctx) {
  const [top, lang, , ] = path;
  if (l === undefined) return clone(r);
  if (r === undefined) return clone(l);
  // 자리마다 정한 규칙
  if (path.length === 1 && LOCAL_FIRST.has(top)) return clone(l);
  if (path.length === 2 && ['last', 'part', 'mlast', 'plast'].includes(top)) return clone(l);
  if (top === 'drafts' && path.length === 3) return pickDraft(l, r, path, ctx);
  if (top === 'free' && path.length === 4 && path[2] === 'files') return pickFile(l, r, path, ctx);
  if (top === 'free' && path.length === 3 && path[2] === 'cur') return clone(l);
  if (top === 'free' && path.length === 3 && path[2] === 'init') return Boolean(l || r);
  if (top === 'quiz' && path.length === 3) return betterQuiz(l, r);
  if (top === 'review' && path.length === 3) return pickReview(l, r);
  if (top === 'daily' || (top === 'stats' && lang === 'days')) return union(l, r, byDay).slice(-400);
  if (top === 'stats' && (lang === 'todayKey' || lang === 'today')) return pickToday(ctx, lang);
  // 모양별 기본 규칙
  if (Array.isArray(l) && Array.isArray(r)) return union(l, r, (x, y) => (typeof x === 'number' && typeof y === 'number' ? x - y : 0));
  if (isObj(l) && isObj(r)) {
    const out = {};
    for (const k of new Set([...Object.keys(l), ...Object.keys(r)])) {
      const v = walk(isObj(b) ? b[k] : undefined, l[k], r[k], [...path, k], ctx);
      if (v !== undefined) out[k] = v;
    }
    return out;
  }
  if (typeof l === 'number' && typeof r === 'number') return Math.max(l, r);
  if (typeof l === 'boolean' && typeof r === 'boolean') return l || r;
  return clone(l);
}

// 쓰던 코드: 더 나중에 고친 쪽(dtime), 시각을 모르면 이 컴퓨터 것 — 진 쪽은 conflicts 로
function pickDraft(l, r, path, ctx) {
  const [, lang, id] = path;
  const tl = ctx.L.dtime?.[lang]?.[id] || 0, tr = ctx.R.dtime?.[lang]?.[id] || 0;
  const remoteWins = tr > tl;
  const lose = remoteWins ? l : r;
  if (String(lose).trim()) ctx.conflicts.push({ kind: 'draft', lang, id, code: String(lose), from: remoteWins ? 'local' : 'remote' });
  return clone(remoteWins ? r : l);
}
// 자유 실습 파일: 더 나중에 저장한 쪽(t). 코드가 다르면 진 쪽은 conflicts 로
function pickFile(l, r, path, ctx) {
  const [, lang, , id] = path;
  if (!isObj(l) || !isObj(r)) return clone(isObj(l) ? l : r);
  const remoteWins = (r.t || 0) > (l.t || 0);
  const win = remoteWins ? r : l, lose = remoteWins ? l : r;
  if (lose.code !== win.code && String(lose.code || '').trim()) ctx.conflicts.push({ kind: 'free', lang, id, name: lose.name, code: String(lose.code), from: remoteWins ? 'local' : 'remote' });
  return { ...clone(lose), ...clone(win) };
}
function betterQuiz(l, r) {
  if (!isObj(l) || !isObj(r)) return clone(isObj(l) ? l : r);
  return clone((r.s > l.s || (r.s === l.s && r.r > l.r)) ? r : l);
}
// 복습: 더 나아간 단계, 같으면 더 가까운 날짜. 틀린 횟수는 큰 쪽, 정답 보기는 어느 한쪽이라도
function pickReview(l, r) {
  if (!isObj(l) || !isObj(r)) return clone(isObj(l) ? l : r);
  const w = (r.stage || 0) > (l.stage || 0) || ((r.stage || 0) === (l.stage || 0) && (r.due || 0) && (r.due || 0) < (l.due || Infinity)) ? r : l;
  return { ...clone(w), miss: Math.max(l.miss || 0, r.miss || 0), saw: Boolean(l.saw || r.saw) };
}
// 오늘 끝낸 수: 더 늦은 날의 값, 같은 날이면 큰 쪽
function pickToday(ctx, key) {
  const a = ctx.L.stats || {}, b = ctx.R.stats || {};
  const da = dayNum(a.todayKey || ''), db = dayNum(b.todayKey || '');
  const src = db > da ? b : da > db ? a : null;
  if (src) return src[key];
  return key === 'today' ? Math.max(a.today || 0, b.today || 0) : a.todayKey;
}

// 합치기 창에 보여 줄 수: 언어별 끝낸 기본·수학·도전 실습 수와 배지 수
export function summarize(s) {
  const done = {}; let total = 0;
  for (const [lang, m] of Object.entries(s?.done || {})) { const n = Object.keys(m || {}).length; if (n) { done[lang] = n; total += n; } }
  const files = Object.values(s?.free || {}).reduce((n, b) => n + Object.keys(b?.files || {}).length, 0);
  return { done, total, badges: Object.keys(s?.badges || {}).length, files, days: (s?.daily || []).length };
}
// 비어 있는 진도인지(처음 온 컴퓨터) — 인사 파일만 있는 자유 실습장은 빈 것으로 본다
export function isBlank(s) {
  const z = summarize(s);
  return !z.total && !z.badges && !z.days && !Object.keys(s?.drafts || {}).some(l => Object.keys(s.drafts[l] || {}).length)
    && Object.values(s?.free || {}).every(b => Object.values(b?.files || {}).every(f => !f.t));
}
