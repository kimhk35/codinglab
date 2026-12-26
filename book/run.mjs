// 책 코드를 진짜로 돌린다. Python = 진짜 Python, R·C = 코딩랩 실행기(webR·picoc, 브라우저), MATLAB = GNU Octave.
// runAll(lang, jobs) → 결과 목록. job = { code, stdin: [], wantError }. 결과 = { out, err, line }.
// 틀린 코드(오류가 나야 하는데 안 나거나, 나면 안 되는데 남)는 모두 모아 한 번에 알려 주고 멈춘다.
import { writeFileSync, mkdtempSync, rmSync, existsSync, readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir, homedir } from 'node:os';
import { join, sep, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
export const python = [process.env.PYTHON, join(process.env.LOCALAPPDATA || '', 'Programs/Python/Python312/python.exe')].find(p => p && existsSync(p));
export const tmp = mkdtempSync(join(tmpdir(), 'book-'));
process.on('exit', () => rmSync(tmp, { recursive: true, force: true }));
const clean = s => String(s ?? '').replace(/\r/g, '').replace(/\s+$/, '');

// C 조각(main 이 없음)은 코딩랩 개념 카드처럼 겉봉투로 감싸 돌린다
export const C_HEAD = '#include <stdio.h>\n#include <string.h>\n#include <ctype.h>\n#include <stdlib.h>\n';
export const cWrap = code => /\bmain\s*\(/.test(code) ? code : `${C_HEAD}int main(void) {\n${code}\nreturn 0;\n}`;

function runPy(code, stdin) {
  const file = join(tmp, 'main.py'); writeFileSync(file, code);
  const r = spawnSync(python, ['-I', '-X', 'utf8', file], { input: stdin.length ? stdin.join('\n') + '\n' : '', encoding: 'utf8', timeout: 15000 });
  if (r.error) throw r.error;
  const line = [...r.stderr.matchAll(/line (\d+)/g)].at(-1)?.[1];
  return { ok: r.status === 0, out: clean(r.stdout), err: r.stderr.trim().split(/\r?\n/).at(-1) || '', line: Number(line) || 0 };
}

function findOctave() {
  if (process.env.OCTAVE_CLI) return process.env.OCTAVE_CLI;
  const base = join(homedir(), '.claude/tools/octave'), stack = [base];
  while (stack.length) {
    const d = stack.pop(); let ents = []; try { ents = readdirSync(d, { withFileTypes: true }); } catch { continue; }
    for (const e of ents) { const p = join(d, e.name); if (e.isDirectory() && d.split(sep).length - base.split(sep).length < 5) stack.push(p); else if (/^octave-cli(-[\d.]+)?\.exe$/i.test(e.name)) return p; }
  }
  throw new Error('octave-cli.exe 를 못 찾음(~/.claude/tools/octave)');
}
let octave, owork;
function runM(code, stdin) {
  if (!octave) {
    octave = findOctave(); owork = mkdtempSync(join(tmp, 'oct-'));
    // MATLAB 명령 창처럼 친 값을 따라 찍는 input
    writeFileSync(join(owork, 'zzinp.m'), "function v = zzinp(p, s)\n  if nargin < 1, p = ''; end\n  fprintf('%s', p); line = fgetl(stdin); if ~ischar(line), line = ''; end\n  fprintf('%s\\n', line);\n  if nargin > 1, v = line; else v = str2num(line); if isempty(v), v = line; end; end\nend\n");
  }
  let src = String(code).replace(/\binput\s*\(/g, 'zzinp(');
  const ls = src.split('\n'), at = ls.findIndex(l => /^\s*function\b/.test(l));
  if (at > 0) src = '1;\n' + ls.slice(at).join('\n') + '\n' + ls.slice(0, at).join('\n');
  const name = 'bk' + Math.random().toString(36).slice(2, 8), f = join(owork, name + '.m');
  writeFileSync(f, src, 'utf8');
  const r = spawnSync(octave, ['--no-gui', '--quiet', '--norc', '--no-history', '--eval', `cd('${owork.replace(/\\/g, '/')}'); try; run('${name}.m'); catch e; fprintf(2, 'ERROR: %s\\n', e.message); end`], { input: stdin.join('\n') + '\n', encoding: 'utf8', timeout: 40000 });
  const err = String(r.stderr || '').split(/\r?\n/).find(l => l.startsWith('ERROR: ') || /^error:/.test(l)) || '';
  // 오류 문장 속 임시 파일 경로(사용자 이름이 든)를 지운다
  const hide = t => t.replace(/(?:[A-Za-z]:)?[\\/][^\s'"]*?bk[a-z0-9]{6}\.m/g, '스크립트.m').replace(/(?:[A-Za-z]:)?[\\/][^\s'"]*?oct-[A-Za-z0-9]+[\\/]?/g, '');
  return { ok: !err, out: hide(clean(r.stdout)), err: hide(err.replace(/^ERROR: /, '')), line: 0 };
}

// 브라우저 안 코딩랩 실행기(R·C)
async function browserRunner(lang) {
  const { chromium } = await import('playwright-core'), { startServer } = await import(join(root, 'tools/serve.mjs').replace(/\\/g, '/').replace(/^([A-Za-z]):/, 'file:///$1:'));
  const port = 5600 + Math.floor(Math.random() * 300), server = await startServer(port), browser = await chromium.launch({ executablePath: process.env.LOCALAPPDATA + '/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-win64/chrome-headless-shell.exe' });
  const page = await browser.newPage();
  await page.goto(`http://127.0.0.1:${port}/index.html`, { waitUntil: 'load' });
  const RT = { r: ['r', 'createRRunner'], c: ['c', 'createCRunner'] }[lang];
  await page.evaluate(async RT => { window.__bk = (await import(`./js/runtime/${RT[0]}.js`))[RT[1]](); }, RT);
  return {
    run: async (code, stdin) => {
      const r = await page.evaluate(async ([code, stdin]) => { const r = await window.__bk.run(code, stdin); return { ok: !!r.ok, out: r.stdout || '', err: r.ok ? '' : String(r.error?.message || r.error || r.stderr || '오류') }; }, [code, stdin]);
      const line = Number((r.err.match(/(?:line|줄)\s*(\d+)|:(\d+):/) || []).slice(1).find(Boolean)) || 0;
      return { ok: r.ok, out: clean(r.out), err: r.err.trim().split(/\r?\n/).at(-1), line };
    },
    close: async () => { await browser.close(); server.close(); }
  };
}

export async function runAll(lang, jobs) {
  const bad = [], res = [];
  let br = null;
  if (lang === 'r' || lang === 'c') br = await browserRunner(lang);
  try {
    for (const [i, j] of jobs.entries()) {
      const code = lang === 'c' ? cWrap(j.code) : j.code, stdin = j.stdin || [];
      const r = lang === 'py' ? runPy(code, stdin) : lang === 'm' ? runM(code, stdin) : await br.run(code, stdin);
      // C 겉봉투를 씌웠으면 오류 줄 번호를 원래 코드에 맞춘다
      if (lang === 'c' && code !== j.code && r.line) r.line = Math.max(0, r.line - (C_HEAD.split('\n').length));
      if (r.ok === Boolean(j.wantError)) bad.push(`[${j.where || '#' + (i + 1)}] ${j.wantError ? '오류가 나야 하는데 끝까지 돌았어요' : '오류로 멈췄어요: ' + r.err}\n${j.code.split('\n').map((l, k) => `   ${String(k + 1).padStart(2)}| ${l}`).join('\n')}`);
      if (j.expect != null && clean(j.expect) !== r.out) bad.push(`[${j.where || '#' + (i + 1)}] 결과가 적어 둔 것과 달라요\n  적은 것: ${JSON.stringify(clean(j.expect))}\n  실제   : ${JSON.stringify(r.out)}`);
      res.push({ out: r.out, err: j.wantError ? r.err : '', line: r.line });
    }
  } finally { if (br) await br.close(); }
  if (bad.length) throw new Error(`코드 ${bad.length}곳이 틀렸어요:\n\n` + bad.join('\n\n'));
  return res;
}
