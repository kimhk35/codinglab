// MATLAB 콘텐츠를 GNU Octave(무료, MATLAB 과 거의 같은 말)로 진짜 돌려 적힌 출력과 맞춰 본다.
// 사용: node tools/check-matlab-octave.mjs <결과.json> [--only 기본|수학|도전|카드|퀴즈|사전|갤러리] [--id 앞글자]
// Octave 위치: 환경 변수 OCTAVE_CLI 또는 ~/.claude/tools/octave/**/octave-cli.exe
// 비교는 빈칸·빈 줄을 하나로 줄여서 한다(MATLAB 은 "x =\n\n     5", Octave 는 "x = 5" 로 찍기 때문).
// input() 은 MATLAB 명령 창처럼 친 값을 따라 찍도록 바꿔 돌린다.
import fs from 'fs';
import os from 'os';
import path from 'path';
import { spawnSync } from 'child_process';
import { pathToFileURL, fileURLToPath } from 'url';
const HERE = path.dirname(fileURLToPath(import.meta.url)), JS = path.resolve(HERE, '../site/js');
const imp = p => import(pathToFileURL(path.join(JS, p)).href);
const args = process.argv.slice(2), outFile = args[0] || 'octave-check.json';
const only = args.includes('--only') ? args[args.indexOf('--only') + 1] : null;
const idPre = args.includes('--id') ? args[args.indexOf('--id') + 1] : null;

function findCli() {
  if (process.env.OCTAVE_CLI) return process.env.OCTAVE_CLI;
  const root = path.join(os.homedir(), '.claude/tools/octave');
  const stack = [root];
  while (stack.length) { const d = stack.pop(); let ents = []; try { ents = fs.readdirSync(d, { withFileTypes: true }); } catch { continue; }
    for (const e of ents) { const p = path.join(d, e.name); if (e.isDirectory() && d.split(path.sep).length - root.split(path.sep).length < 5) stack.push(p); else if (/^octave-cli(-[\d.]+)?\.exe$/i.test(e.name)) return p; } }
  throw new Error('octave-cli.exe 를 못 찾음');
}
const CLI = findCli();
const WORK = fs.mkdtempSync(path.join(os.tmpdir(), 'oct-'));
// 친 값을 따라 찍는 input
fs.writeFileSync(path.join(WORK, 'zzinp.m'), `function v = zzinp(p, s)
  if nargin < 1, p = ''; end
  fprintf('%s', p); line = fgetl(stdin); if ~ischar(line), line = ''; end
  fprintf('%s\\n', line);
  if nargin > 1, v = line; else v = str2num(line); if isempty(v), v = line; end; end
end
`);
const norm = s => String(s ?? '').replace(/\r/g, '').replace(/[ \t]+/g, ' ').replace(/\s*\n\s*/g, '\n').replace(/\n+/g, '\n').replace(/ ?= ?\n/g, ' = ').trim();
const loose = s => norm(s).replace(/\s+/g, ' ');
function run(code, stdin = []) {
  let src = String(code).replace(/\binput\s*\(/g, 'zzinp(');
  // MATLAB 스크립트 끝의 함수(로컬 함수)는 Octave 에서 앞으로 옮기고 1; 을 붙여야 돈다
  { const ls = src.split('\n'), at = ls.findIndex(l => /^\s*function\b/.test(l)); if (at > 0) src = '1;\n' + ls.slice(at).join('\n') + '\n' + ls.slice(0, at).join('\n'); }
  const f = path.join(WORK, 'main_' + Math.random().toString(36).slice(2, 8) + '.m');
  fs.writeFileSync(f, src, 'utf8');
  try {
    const r = spawnSync(CLI, ['--no-gui', '--quiet', '--norc', '--no-history', '--eval', `cd('${WORK.replace(/\\/g, '/')}'); try; run('${path.basename(f)}'); catch e; fprintf(2, 'ERROR: %s\\n', e.message); end`], { input: stdin.join('\n') + '\n', encoding: 'utf8', timeout: 30000 });
    return { out: r.stdout || '', err: String(r.stderr || '').slice(0, 400) };
  }
  finally { try { fs.unlinkSync(f); } catch { } }
}
const items = [];
const want = n => !only || only === n;
for (const [suffix, label] of [['', '기본'], ['-math', '수학'], ['-plus', '도전']]) if (want(label)) {
  const c = (await imp(`courses/m${suffix}.js`)).default;
  for (const l of c.lessons) (l.cases || []).forEach((cs, i) => items.push({ area: label, id: l.id + (i ? '#' + (i + 1) : ''), code: l.solution, stdin: cs.stdin || [], expect: cs.expected }));
}
if (want('카드')) { const cd = (await imp('concepts/m.js')).default; for (const [u, list] of Object.entries(cd.units || cd)) (list || []).forEach((x, i) => { if (x.code && x.out != null) items.push({ area: '카드', id: `card ${u}#${i + 1}`, code: x.code, stdin: x.stdin || [], expect: x.out }); }); }
if (want('퀴즈')) { const q = (await imp('quizzes/m.js')).default; for (const [u, list] of Object.entries(q)) (list || []).forEach((x, i) => {
  if (x.k === 'out') items.push({ area: '퀴즈', id: `quiz ${u}#${i + 1}`, code: x.code, stdin: x.stdin || [], expect: x.ch[x.ok], errOk: x.ch[x.ok] === '오류가 나요' });
  if (x.k === 'blank') { const fill = x.ch[x.ok]; items.push({ area: '퀴즈', id: `quiz ${u}#${i + 1}`, code: x.code.replace('▢', fill), stdin: x.stdin || [], expect: x.want }); }
  if (x.k === 'line') { const ls = x.code.split('\n'); items.push({ area: '퀴즈', id: `quiz ${u}#${i + 1} (원래)`, code: x.code, stdin: x.stdin || [], expect: '', errOk: true }); ls[x.bad - 1] = x.fix; items.push({ area: '퀴즈', id: `quiz ${u}#${i + 1} (고침)`, code: ls.join('\n'), stdin: x.stdin || [], expect: null }); }
}); }
if (want('사전')) { const d = await (await imp('dict/index.js')).loadDict('m');
  for (const x of d.errors) { if (!x.norun) items.push({ area: '사전', id: x.id + ' 틀린', code: x.bad, stdin: x.stdin || [], expect: '', errHas: x.err }); items.push({ area: '사전', id: x.id + ' 고친', code: x.good, stdin: x.stdin || [], expect: x.out }); }
  for (const x of d.odd) { items.push({ area: '사전', id: x.id + ' 이상', code: x.bad, stdin: x.stdin || [], expect: x.badOut }); items.push({ area: '사전', id: x.id + ' 고친', code: x.good, stdin: x.stdin || [], expect: x.out }); }
  for (const x of d.terms) if (x.ex) items.push({ area: '사전', id: x.id + ' 예시', code: x.ex, stdin: x.stdin || [], expect: x.out }); }
if (want('갤러리')) { const g = await imp('gallery/m.js'); for (const w of (g.works || g.default?.works || g.default)) items.push({ area: '갤러리', id: w.id, code: w.code, stdin: w.stdin || [], expect: w.out }); }

const redo = args.includes('--redo') ? new Set(JSON.parse(fs.readFileSync(args[args.indexOf('--redo') + 1], 'utf8')).diff.concat(JSON.parse(fs.readFileSync(args[args.indexOf('--redo') + 1], 'utf8')).errs).map(d => d.id)) : null;
const list = (idPre ? items.filter(x => x.id.startsWith(idPre)) : items).filter(x => !redo || redo.has(x.id));
const res = { cli: CLI, total: list.length, same: 0, loose: 0, diff: [], errs: [] };
let k = 0;
for (const it of list) {
  const r = run(it.code, it.stdin); k++;
  if (k % 50 === 0) console.error(k + ' / ' + list.length);
  if (it.errOk || it.errHas) { const errd = /ERROR:|error:/.test(r.err + r.out); if (!errd) res.diff.push({ ...it, got: r.out, note: '오류가 나야 하는데 안 남' }); else if (it.errHas && !(r.err + r.out).includes(it.errHas)) res.diff.push({ ...it, got: r.err, note: '오류 문장 다름(Octave·MATLAB 문장 차이일 수 있음)' }); else res.same++; continue; }
  if (/ERROR:|error:/.test(r.err)) { res.errs.push({ ...it, got: r.err }); continue; }
  if (it.expect === null) { res.same++; continue; }
  if (norm(r.out) === norm(it.expect)) res.same++;
  else if (loose(r.out) === loose(it.expect)) res.loose++;
  else res.diff.push({ ...it, got: r.out });
}
fs.writeFileSync(outFile, JSON.stringify(res, null, 1));
console.log(`모두 ${res.total} · 같음 ${res.same} · 빈칸만 다름 ${res.loose} · 다름 ${res.diff.length} · 오류 ${res.errs.length}`);
fs.rmSync(WORK, { recursive: true, force: true });
