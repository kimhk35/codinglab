// 버그 잡기(R-2) 규칙: 고친 줄 세기·판정(화면 없는 순수 함수) + 형식 검사 + 진짜 실행 확인(브라우저).
import { norm, wrapCode } from './quiz-check.js';
export const BUG_SIZE = 3;

// 두 코드에서 바뀐 줄 번호(1부터). 줄 수가 달라지면 끝까지의 차이도 센다.
export function changedLines(a, b) {
  const x = String(a).replace(/\r/g, '').split('\n'), y = String(b).replace(/\r/g, '').split('\n'), out = [];
  for (let i = 0; i < Math.max(x.length, y.length); i++) if ((x[i] ?? '').replace(/\s+$/, '') !== (y[i] ?? '').replace(/\s+$/, '')) out.push(i + 1);
  return out;
}
// 학생 코드 판정(실행 결과 r 는 밖에서 받음): 결과가 맞고, 고친 줄이 너무 많지 않아야 한다(통째로 다시 쓰거나 답을 바로 찍는 것 막기)
//  → { ok, why: 'error'|'wrong'|'toomany'|'same'|null, changed }
export function judgeBug(b, code, r) {
  const changed = changedLines(b.code, code);
  if (!changed.length) return { ok: false, why: 'same', changed };
  if (!r?.ok) return { ok: false, why: 'error', changed };
  if (norm(r.stdout) !== norm(b.out)) return { ok: false, why: 'wrong', changed };
  if (changed.length > b.bad.length + 2) return { ok: false, why: 'toomany', changed };
  return { ok: true, why: null, changed };
}

export function bugProblems(all, units = null) {
  const bad = [];
  if (units) for (const u of units) if (!all[u]) bad.push(`${u}: 단원 버그 없음`);
  for (const [u, list] of Object.entries(all || {})) {
    if (units && !units.includes(u)) bad.push(`${u}: 기본 과정에 없는 단원`);
    if (!Array.isArray(list) || list.length !== BUG_SIZE) bad.push(`${u}: 버그 ${BUG_SIZE}개여야 함(지금 ${list?.length})`);
    (list || []).forEach((b, k) => {
      const at = `${u}-${k + 1}`;
      for (const f of ['t', 'q', 'code', 'fix', 'hint', 'why']) if (typeof b[f] !== 'string' || !b[f].trim()) bad.push(`${at}: ${f} 없음`);
      if (typeof b.out !== 'string') bad.push(`${at}: out 없음`);
      if (!['error', 'logic'].includes(b.kind)) bad.push(`${at}: kind 는 error·logic`);
      if (!Array.isArray(b.bad) || !b.bad.length) { bad.push(`${at}: bad 줄 번호 없음`); return; }
      if (typeof b.code === 'string' && typeof b.fix === 'string') {
        const ch = changedLines(b.code, b.fix);
        if (b.code.split('\n').length !== b.fix.split('\n').length) bad.push(`${at}: code 와 fix 의 줄 수가 다름`);
        if (ch.join() !== [...b.bad].sort((p, q) => p - q).join()) bad.push(`${at}: 바뀐 줄 ${ch.join(',')} ≠ bad ${b.bad.join(',')}`);
        if (b.code.split('\n').length < 3 || b.code.split('\n').length > 14) bad.push(`${at}: 코드는 3~14줄`);
      }
      if (/[0-9]+\s*\/\s*[0-9]+/.test(b.q + b.why + b.hint)) bad.push(`${at}: 글에 빗금 분수(위아래 분수로)`);
    });
  }
  return bad;
}

const RT = { py: ['python', 'createPythonRunner'], r: ['r', 'createRRunner'], c: ['c', 'createCRunner'] };
export const bugRunnable = lang => Boolean(RT[lang]);
// 진짜 실행 확인: 버그 코드는 kind 대로(error 면 오류, logic 이면 오류 없이 다른 결과), 고친 코드는 out
export async function checkBugs(lang) {
  const { loadBugs } = await import('./bugs/index.js');
  const all = await loadBugs(lang);
  if (!all) return { total: 0, ran: false, bad: ['버그 파일 없음'] };
  const course = (await import(`./courses/${lang}.js`)).default;
  const bad = bugProblems(all, course.units.map(u => u.id));
  const total = Object.values(all).reduce((s, l) => s + (l?.length || 0), 0);
  if (!RT[lang]) return { total, ran: false, bad };
  const mod = await import(`./runtime/${RT[lang][0]}.js`), runner = mod[RT[lang][1]]();
  const run = (code, stdin) => runner.run(wrapCode(lang, code), stdin || []);
  for (const [u, list] of Object.entries(all)) for (const [k, b] of (list || []).entries()) {
    const at = `${u}-${k + 1}`;
    const f = await run(b.fix, b.stdin);
    if (!f.ok) bad.push(`${at}: 고친 코드가 오류 ${String(f.error).slice(0, 140)}`);
    else if (norm(f.stdout) !== norm(b.out)) bad.push(`${at}: out ${JSON.stringify(b.out)} ≠ 실제 ${JSON.stringify(f.stdout)}`);
    const r = await run(b.code, b.stdin);
    if (b.kind === 'error' && r.ok) bad.push(`${at}: error 버그인데 오류 없이 돎 ${JSON.stringify(r.stdout)}`);
    if (b.kind === 'logic' && !r.ok) bad.push(`${at}: logic 버그인데 오류 ${String(r.error).slice(0, 100)}`);
    if (b.kind === 'logic' && r.ok && norm(r.stdout) === norm(b.out)) bad.push(`${at}: logic 버그인데 결과가 이미 맞음`);
  }
  return { total, ran: true, bad };
}
