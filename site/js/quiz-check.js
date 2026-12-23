// 개념 퀴즈(C-2) 문제 검사 규칙. 형식 검사(quizProblems)는 화면 없이도 돌고(단위 시험),
// checkQuizzes 는 브라우저에서 진짜 실행기로 모든 문제를 돌려 본다(연기 시험·tools/check-quiz.mjs).
export const BLANK = '▢';
export const ERR_CHOICE = '오류가 나요';
export const norm = t => String(t ?? '').replace(/\r/g, '').split('\n').map(x => x.replace(/\s+$/, '')).join('\n').replace(/\s+$/, '');
// C 문제는 main( 이 없으면 겉봉투로 감싼다(개념 카드와 같은 규칙)
export const wrapCode = (lang, c) => lang === 'c' && !/\bmain\s*\(/.test(c)
  ? '#include <stdio.h>\n#include <string.h>\n#include <ctype.h>\n\nint main() {\n' + c + '\n  return 0;\n}' : c;
// 'line' 문제의 보기 = 빈 줄을 뺀 코드 줄 { n: 줄 번호(1부터), text }
export const lineChoices = code => code.split('\n').map((text, i) => ({ n: i + 1, text })).filter(x => x.text.trim());
export const fixedCode = q => q.code.split('\n').map((t, i) => i === q.bad - 1 ? q.fix : t).join('\n');
export const UNIT_SIZE = 12;

export function quizProblems(all) {
  const bad = [];
  for (const [u, list] of Object.entries(all || {})) {
    if (!Array.isArray(list) || list.length !== UNIT_SIZE) bad.push(`${u}: 문제가 ${list?.length}개(${UNIT_SIZE}개여야 함)`);
    (list || []).forEach((q, i) => {
      const at = `${u}-${i + 1}`, say = m => bad.push(`${at}: ${m}`);
      if (!['out', 'blank', 'line'].includes(q.k)) return say('k 가 out·blank·line 이 아님');
      if (typeof q.code !== 'string' || !q.code.trim()) say('code 없음');
      if (typeof q.why !== 'string' || q.why.length < 8) say('why(풀이)가 짧음');
      if (q.k === 'line') {
        const n = q.code.split('\n').length;
        if (!Number.isInteger(q.bad) || q.bad < 1 || q.bad > n || !q.code.split('\n')[q.bad - 1].trim()) say('bad 줄 번호가 이상함');
        if (typeof q.fix !== 'string' || q.fix === q.code.split('\n')[q.bad - 1]) say('fix(고친 줄)가 없거나 같음');
        if (lineChoices(q.code).length < 3) say('줄이 3개보다 적음');
        return;
      }
      if (!Array.isArray(q.ch) || q.ch.length !== 4) say('보기가 4개가 아님');
      else if (new Set(q.ch.map(norm)).size !== 4) say('같은 보기가 있음');
      if (!Number.isInteger(q.ok) || q.ok < 0 || q.ok > 3) say('ok 번호가 이상함');
      if (q.k === 'blank') {
        if (q.code.split(BLANK).length !== 2) say('빈칸 ▢ 이 한 개가 아님');
        if (typeof q.want !== 'string') say('want(바라는 출력) 없음');
        if (!q.q) say('q(물음) 없음');
      }
    });
  }
  return bad;
}

const RT = { py: ['python', 'createPythonRunner'], r: ['r', 'createRRunner'], c: ['c', 'createCRunner'] };
export async function checkQuizzes(lang) {
  const { loadQuizzes } = await import('./quizzes/index.js');
  const all = await loadQuizzes(lang);
  if (!all) return { total: 0, units: 0, ran: false, bad: ['퀴즈 파일 없음'] };
  const bad = quizProblems(all), total = Object.values(all).reduce((s, l) => s + l.length, 0);
  if (!RT[lang]) return { total, units: Object.keys(all).length, ran: false, bad };
  const mod = await import(`./runtime/${RT[lang][0]}.js`), runner = mod[RT[lang][1]]();
  const run = (code, stdin) => runner.run(wrapCode(lang, code), stdin || []);
  const show = r => JSON.stringify(r.ok ? r.stdout : 'ERR ' + String(r.error).slice(0, 160));
  for (const [u, list] of Object.entries(all)) for (const [i, q] of list.entries()) {
    const at = `${u}-${i + 1}`;
    if (q.k === 'out') {
      const r = await run(q.code, q.stdin), right = q.ch[q.ok];
      if (right === ERR_CHOICE) { if (r.ok) bad.push(`${at}: 오류여야 하는데 ${show(r)}`); continue; }
      if (!r.ok || norm(r.stdout) !== norm(right)) { bad.push(`${at}: 정답 보기 ${JSON.stringify(right)} ≠ 실제 ${show(r)}`); continue; }
      q.ch.forEach((c, j) => { if (j !== q.ok && norm(c) === norm(r.stdout)) bad.push(`${at}: 오답 보기 ${j + 1}이 실제 결과와 같음`); });
    } else if (q.k === 'blank') {
      for (const [j, c] of q.ch.entries()) {
        const r = await run(q.code.replace(BLANK, c), q.stdin), same = r.ok && norm(r.stdout) === norm(q.want);
        if (j === q.ok && !same) bad.push(`${at}: 정답 ${JSON.stringify(c)}을 넣으면 ${show(r)} (바라는 것 ${JSON.stringify(q.want)})`);
        if (j !== q.ok && same) bad.push(`${at}: 오답 ${JSON.stringify(c)}을 넣어도 바라는 결과가 나옴`);
      }
    } else {
      const r = await run(q.code, q.stdin), f = await run(fixedCode(q), q.stdin);
      if (r.ok) bad.push(`${at}: 오류가 나야 하는데 ${show(r)}`);
      if (!f.ok) bad.push(`${at}: 고친 코드도 오류 ${show(f)}`);
    }
  }
  return { total, units: Object.keys(all).length, ran: true, bad };
}
