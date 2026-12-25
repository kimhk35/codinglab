// 코드 조각 맞추기(R-1) 규칙: 섞기·맞추기 판정(화면 없는 순수 함수) + 형식 검사 + 진짜 실행 확인(브라우저).
import { norm, wrapCode } from './quiz-check.js';
export const PUZZLE_SIZE = 4;
export const INDENT = { py: 4, r: 2, c: 2, m: 2 };

// 줄 → { text(앞 빈칸 뺀 글), lv(들여쓰기 단계) }
export const piece = (line, lang = 'py') => { const sp = line.length - line.trimStart().length; return { text: line.trim(), lv: Math.round(sp / (INDENT[lang] || 4)) }; };
// 조각들 → 코드(tab 퍼즐이면 lv 로 들여쓰기를 만들고, 아니면 줄에 든 들여쓰기를 그대로)
export function assemble(parts, lang = 'py', tab = false) {
  return parts.map(x => tab ? ' '.repeat((INDENT[lang] || 4) * (x.lv || 0)) + x.text : x.raw ?? x.text).join('\n');
}

// 정해진 씨앗으로 섞는다(같은 퍼즐은 늘 같은 섞임 — 시험·설명이 쉬움). 바른 순서와 같으면 한 칸 돌린다.
function rand(seed) { let h = 2166136261; for (const ch of String(seed)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 100000) / 100000; }; }
export function shuffled(p, seed = p.t) {
  const all = [...p.lines.map((raw, i) => ({ raw, i })), ...(p.extra || []).map(raw => ({ raw, i: -1 }))];
  const r = rand(seed);
  for (let k = all.length - 1; k > 0; k--) { const j = Math.floor(r() * (k + 1)); [all[k], all[j]] = [all[j], all[k]]; }
  const real = all.filter(x => x.i >= 0);
  if (real.every((x, k) => x.i === k)) all.push(all.shift());
  return all;
}

// 맞추기 판정(실행 없이 할 수 있는 부분).
//  answer = [{ raw, i, lv }] (i = lines 의 번호, 가짜 줄은 -1)
//  → { exact, sameSet, usedExtra, missing, firstWrong(0부터, 없으면 -1), wrong: [틀린 자리 번호], code }
export function judge(p, answer, lang = 'py') {
  const tab = Boolean(p.tab), want = p.lines.map(l => piece(l, lang));
  const code = assemble(answer.map(a => ({ raw: a.raw, text: a.raw.trim(), lv: a.lv })), lang, tab);
  const usedExtra = answer.some(a => a.i < 0);
  const ids = answer.filter(a => a.i >= 0).map(a => a.i);
  const missing = p.lines.length - new Set(ids).size;
  const sameSet = !usedExtra && missing === 0 && ids.length === p.lines.length;
  const wrong = [];
  answer.forEach((a, k) => {
    const w = want[k];
    if (!w || a.i < 0 || a.raw.trim() !== w.text || (tab && (a.lv || 0) !== w.lv)) wrong.push(k);
  });
  const exact = sameSet && wrong.length === 0 && answer.length === p.lines.length;
  return { exact, sameSet, usedExtra, missing, firstWrong: wrong.length ? wrong[0] : -1, wrong, code };
}

// 형식 검사: all = { 단원: [퍼즐] }, units = 기본 과정 단원 id 목록(없으면 단원 검사 안 함)
export function puzzleProblems(all, lang = 'py', units = null) {
  const bad = [];
  if (units) for (const u of units) if (!all[u]) bad.push(`${u}: 단원 퍼즐 없음`);
  for (const [u, list] of Object.entries(all || {})) {
    if (units && !units.includes(u)) bad.push(`${u}: 기본 과정에 없는 단원`);
    if (!Array.isArray(list) || list.length !== PUZZLE_SIZE) bad.push(`${u}: 퍼즐 ${PUZZLE_SIZE}개여야 함(지금 ${list?.length})`);
    (list || []).forEach((p, k) => {
      const at = `${u}-${k + 1}`;
      for (const f of ['t', 'q', 'why']) if (typeof p[f] !== 'string' || !p[f].trim()) bad.push(`${at}: ${f} 없음`);
      if (typeof p.out !== 'string') bad.push(`${at}: out 없음`);
      if (!Array.isArray(p.lines) || p.lines.length < 3 || p.lines.length > 10) { bad.push(`${at}: lines 3~10줄이어야 함`); return; }
      if (p.lines.some(l => typeof l !== 'string' || !l.trim())) bad.push(`${at}: 빈 줄이 있음`);
      const t = p.lines.map(l => l.trim()); // 같은 줄(예: } · end)은 여러 번 나와도 된다 — 서로 바꿔 놓아도 정답
      if (p.tab && lang !== 'py') bad.push(`${at}: tab 은 Python 만`);
      if (p.tab && !p.lines.some(l => /^\s/.test(l))) bad.push(`${at}: tab 퍼즐인데 들여쓴 줄이 없음`);
      for (const x of p.extra || []) if (t.includes(String(x).trim())) bad.push(`${at}: 가짜 줄이 진짜 줄과 같음`);
      if ((p.extra || []).length > 1) bad.push(`${at}: 가짜 줄은 1개까지`);
      if (p.stdin && !Array.isArray(p.stdin)) bad.push(`${at}: stdin 은 줄 목록`);
      if (/[0-9]+\s*\/\s*[0-9]+/.test(p.q) && !/\[\[/.test(p.q)) bad.push(`${at}: 문제 글에 빗금 분수(위아래 분수로)`);
    });
  }
  return bad;
}

const RT = { py: ['python', 'createPythonRunner'], r: ['r', 'createRRunner'], c: ['c', 'createCRunner'] };
export const puzzleRunnable = lang => Boolean(RT[lang]);
// 진짜 실행 확인(브라우저): 정답 코드 → out, 가짜 줄을 끼워 넣은 코드가 같은 결과면 경고
export async function checkPuzzles(lang) {
  const { loadPuzzles } = await import('./puzzles/index.js');
  const all = await loadPuzzles(lang);
  if (!all) return { total: 0, ran: false, bad: ['퍼즐 파일 없음'] };
  const course = (await import(`./courses/${lang}.js`)).default;
  const bad = puzzleProblems(all, lang, course.units.map(u => u.id));
  const total = Object.values(all).reduce((s, l) => s + (l?.length || 0), 0);
  if (!RT[lang]) return { total, ran: false, bad };
  const mod = await import(`./runtime/${RT[lang][0]}.js`), runner = mod[RT[lang][1]]();
  const run = (code, stdin) => runner.run(wrapCode(lang, code), stdin || []);
  for (const [u, list] of Object.entries(all)) for (const [k, p] of (list || []).entries()) {
    const at = `${u}-${k + 1}`, r = await run(p.lines.join('\n'), p.stdin);
    if (!r.ok) { bad.push(`${at}: 정답 코드 오류 ${String(r.error).slice(0, 140)}`); continue; }
    if (norm(r.stdout) !== norm(p.out)) bad.push(`${at}: out ${JSON.stringify(p.out)} ≠ 실제 ${JSON.stringify(r.stdout)}`);
    if (!norm(r.stdout)) bad.push(`${at}: 출력이 없음(맞췄는지 알 수 없음)`);
  }
  return { total, ran: true, bad };
}
