// 오류·용어 사전(C-5) 검사 규칙과 찾기 도구.
// dictProblems 는 화면 없이 도는 형식 검사(단위 시험), checkDict 는 브라우저에서 진짜 실행기로 모든 코드를 돌려 본다
// (연기 시험·tools/check-dict.mjs). findErrorEntry 는 실행 오류 원문 → 오류 칸, findTerms 는 안내 글 속 용어 자리.
import { norm, wrapCode } from './quiz-check.js';
export { norm };

const KINDS = ['errors', 'odd', 'terms'];
const PREFIX = { errors: 'e-', odd: 'o-', terms: 't-' };
const str = (v, n = 1) => typeof v === 'string' && v.trim().length >= n;

export function dictProblems(d, size) {
  const bad = [], ids = new Map();
  if (!d) return ['사전 자료 없음'];
  for (const kind of KINDS) {
    const list = d[kind];
    if (!Array.isArray(list)) { bad.push(`${kind}: 목록이 없음`); continue; }
    if (size && list.length !== size[kind]) bad.push(`${kind}: ${list.length}칸(${size[kind]}칸이어야 함)`);
    for (const e of list) {
      const at = `${kind}/${e?.id}`, say = m => bad.push(`${at}: ${m}`);
      if (!str(e?.id) || !e.id.startsWith(PREFIX[kind])) { say(`id 는 ${PREFIX[kind]} 로 시작해야 함`); continue; }
      if (ids.has(e.id)) say('id 가 겹침'); ids.set(e.id, kind);
      for (const f of ['cat', 'k', 's']) if (!str(e[f])) say(`${f} 없음`);
      if (!str(e.easy, 10)) say('easy(쉬운 뜻)가 짧음');
      if (!Array.isArray(e.see)) say('see 목록 없음');
      if (e.stdin !== undefined && !(Array.isArray(e.stdin) && e.stdin.every(x => typeof x === 'string'))) say('stdin 은 글 목록');
      if (e.unit !== undefined && !/^(u([1-9]|1[01])|p)$/.test(e.unit)) say('unit 은 u1~u11·p');
      if (kind === 'terms') {
        if (!str(e.like, 6)) say('like(비유)가 짧음');
        if (!str(e.ex)) say('ex(예시 코드) 없음');
        if (typeof e.out !== 'string') say('out 없음');
        if (!Array.isArray(e.langs) || e.langs.length !== 4 || !e.langs.every(x => str(x))) say('langs 는 네 언어 글 4개');
        if (!Array.isArray(e.alias)) say('alias 목록 없음');
      } else {
        if (!str(e.why, 10)) say('why 가 짧음');
        if (!str(e.bad) || !str(e.good)) say('bad·good 코드 없음');
        if (norm(e.bad) === norm(e.good)) say('bad 와 good 이 같음');
        if (typeof e.out !== 'string') say('out 없음');
        if (kind === 'errors') {
          if (!str(e.err)) say('err(오류 원문 글) 없음');
          if (e.match !== undefined) { try { new RegExp(e.match); } catch { say('match 정규식이 틀림'); } }
        } else if (typeof e.badOut !== 'string') say('badOut 없음');
      }
    }
  }
  for (const kind of KINDS) for (const e of d[kind] || []) for (const s of e.see || []) if (!ids.has(s)) bad.push(`${kind}/${e.id}: see 의 '${s}' 칸이 없음`);
  const norun = (d.errors || []).filter(e => e.norun).length;
  if (norun > 2) bad.push(`norun 칸이 ${norun}개(2개까지)`);
  return bad;
}

// 실행 오류 원문 → 가장 잘 맞는 오류 칸(match 글이 긴 것 = 더 구체적인 것 먼저)
export function findErrorEntry(d, raw) {
  if (!d || !raw) return null;
  const text = String(raw);
  let best = null;
  for (const e of d.errors || []) {
    if (!e.match) continue;
    let ok = false; try { ok = new RegExp(e.match).test(text); } catch { /* 무시 */ }
    if (ok && (!best || e.match.length > best.match.length)) best = e;
  }
  return best;
}

// 안내 글 속 용어 자리 [{ start, end, term }] — 긴 낱말 먼저, 겹치지 않게, 용어마다 처음 한 번, 최대 max 개
export function findTerms(d, text, max = 4) {
  if (!d || !text) return [];
  const words = [];
  for (const t of d.terms || []) for (const a of t.alias || []) if (a && a.length >= 2) words.push({ a, t });
  words.sort((x, y) => y.a.length - x.a.length);
  const taken = [], used = new Set();
  for (const { a, t } of words) {
    if (used.has(t.id)) continue;
    let from = 0;
    for (;;) {
      const i = text.indexOf(a, from); if (i < 0) break;
      const j = i + a.length;
      // 영어 낱말은 앞뒤가 다른 영어 글자로 이어지면 건너뛴다(print 안의 int 같은 것)
      const ascii = /^[A-Za-z_]/.test(a), before = text[i - 1] || '', after = text[j] || '';
      if (!(ascii && (/[A-Za-z_]/.test(before) || /[A-Za-z_]/.test(after))) && !taken.some(x => i < x.end && j > x.start)) {
        taken.push({ start: i, end: j, term: t }); used.add(t.id); break;
      }
      from = i + 1;
    }
  }
  return taken.sort((x, y) => x.start - y.start).slice(0, max);
}

const RT = { py: ['python', 'createPythonRunner'], r: ['r', 'createRRunner'], c: ['c', 'createCRunner'] };
export async function checkDict(lang) {
  const { loadDict, DICT_SIZE } = await import('./dict/index.js');
  const d = await loadDict(lang);
  if (!d) return { total: 0, ran: false, bad: ['사전 파일 없음'] };
  const bad = dictProblems(d, DICT_SIZE), total = d.errors.length + d.odd.length + d.terms.length;
  if (!RT[lang]) return { total, ran: false, bad };
  const mod = await import(`./runtime/${RT[lang][0]}.js`), runner = mod[RT[lang][1]]();
  const run = (code, stdin) => runner.run(wrapCode(lang, code), stdin || []);
  const show = r => JSON.stringify(r.ok ? r.stdout : 'ERR ' + String(r.error).slice(-200));
  const same = (r, want) => r.ok && norm(r.stdout) === norm(want);
  for (const e of d.errors) {
    if (!e.norun) {
      const r = await run(e.bad, e.stdin);
      if (r.ok) bad.push(`errors/${e.id}: 틀린 코드인데 오류가 안 남 → ${show(r)}`);
      else if (!norm(r.error).includes(norm(e.err))) bad.push(`errors/${e.id}: 오류 원문에 ${JSON.stringify(e.err)} 이 없음 → ${show(r)}`);
      else if (e.match && !findErrorEntry({ errors: [e] }, r.error)) bad.push(`errors/${e.id}: match 가 진짜 오류 원문을 못 알아봄`);
    }
    const g = await run(e.good, e.stdin);
    if (!same(g, e.out)) bad.push(`errors/${e.id}: 고친 코드 출력 ${JSON.stringify(e.out)} ≠ 실제 ${show(g)}`);
  }
  for (const e of d.odd) {
    const b = await run(e.bad, e.stdin), g = await run(e.good, e.stdin);
    if (!same(b, e.badOut)) bad.push(`odd/${e.id}: 틀린 코드 출력 ${JSON.stringify(e.badOut)} ≠ 실제 ${show(b)}`);
    if (!same(g, e.out)) bad.push(`odd/${e.id}: 고친 코드 출력 ${JSON.stringify(e.out)} ≠ 실제 ${show(g)}`);
  }
  for (const t of d.terms) {
    const r = await run(t.ex, t.stdin);
    if (!same(r, t.out)) bad.push(`terms/${t.id}: 예시 출력 ${JSON.stringify(t.out)} ≠ 실제 ${show(r)}`);
  }
  return { total, ran: true, bad };
}
