// 책 원고(book/src/*.md)를 조각 목록으로 읽고, 코드는 진짜 Python 으로 돌려 결과를 붙인다.
import { readFileSync, writeFileSync, mkdtempSync, rmSync, readdirSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('./', import.meta.url));
export const python = [process.env.PYTHON, join(process.env.LOCALAPPDATA || '', 'Programs/Python/Python312/python.exe')].find(p => p && existsSync(p));
export const tmp = mkdtempSync(join(tmpdir(), 'book-'));
process.on('exit', () => rmSync(tmp, { recursive: true, force: true }));

function run(code, stdin, wantError) {
  const file = join(tmp, 'main.py'); writeFileSync(file, code);
  const r = spawnSync(python, ['-I', '-X', 'utf8', file], { input: stdin.length ? stdin.join('\n') + '\n' : '', encoding: 'utf8', timeout: 10000 });
  if (r.error) throw r.error;
  if ((r.status !== 0) !== Boolean(wantError)) throw new Error(`코드가 ${wantError ? '오류 없이 끝남' : '오류로 멈춤'}:\n${code}\n${r.stderr}`);
  const err = r.stderr.trim().split(/\r?\n/), line = [...r.stderr.matchAll(/line (\d+)/g)][0]?.[1];
  return { out: r.stdout.replace(/\r/g, '').replace(/\s+$/, ''), err: wantError ? err.at(-1) : '', line: Number(line) || 0 };
}

function blocks(lines) {
  const out = []; let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    if (l.startsWith('```')) {
      const [, kind, opt = ''] = l.match(/^```(\w+)\s*(.*)$/), code = []; i++;
      while (lines[i] !== '```') code.push(lines[i++]);
      i++;
      const stdin = opt.startsWith('in=') ? opt.slice(3).split(';') : [];
      out.push({ t: 'code', kind, code: code.join('\n'), stdin, ...run(code.join('\n'), stdin, kind === 'err') });
    } else if (l.startsWith(':::')) {
      const [, kind, title] = l.match(/^:::(\w+)\s*(.*)$/), inner = []; i++;
      while (lines[i] !== ':::') inner.push(lines[i++]);
      i++; out.push({ t: 'box', kind, title, body: blocks(inner) });
    } else if (l.startsWith('?? ')) {
      const inner = []; i++;
      while (i < lines.length && !lines[i].startsWith('?? ') && !lines[i].startsWith('# ')) inner.push(lines[i++]);
      out.push({ t: 'q', text: l.slice(3), answer: blocks(inner) });
    } else if (l.startsWith('## ')) { out.push({ t: 'h2', text: l.slice(3) }); i++; }
    else if (l.startsWith('> ')) { out.push({ t: 'goal', text: l.slice(2) }); i++; }
    else if (/^!\w/.test(l)) {
      const [, kind, body, cap = ''] = l.match(/^!(\w+)\s+(.*?)\s*(?:::\s*(.*))?$/); out.push({ t: 'fig', kind, body, cap }); i++;
    } else if (l.startsWith('|')) {
      const rows = [];
      while (lines[i]?.startsWith('|')) rows.push(lines[i++].replace(/^\||\|\s*$/g, '').split('|').map(c => c.trim()));
      out.push({ t: 'table', head: rows[0], rows: rows.slice(2) });
    } else if (/^(- |\d+\. )/.test(l)) {
      const items = [], ol = /^\d/.test(l);
      while (/^(- |\d+\. )/.test(lines[i] || '')) items.push(lines[i++].replace(/^(- |\d+\. )/, ''));
      out.push({ t: ol ? 'ol' : 'ul', items });
    } else {
      const p = [];
      while (i < lines.length && lines[i].trim() && !/^(```|:::|\?\? |#+ |> |!\w|\||- |\d+\. )/.test(lines[i])) p.push(lines[i++]);
      if (!p.length) throw new Error('읽지 못한 줄: ' + l);
      out.push({ t: 'p', text: p.join(' ') });
    }
  }
  return out;
}

export function loadBook() {
  const text = readdirSync(join(here, 'src')).filter(f => f.endsWith('.md')).sort().map(f => readFileSync(join(here, 'src', f), 'utf8')).join('\n').replace(/\r/g, '');
  return text.split(/^(?=# )/m).filter(s => s.trim()).map(part => {
    const [first, ...rest] = part.split('\n'), [, no, title, sub] = first.match(/^# (\S+) (.*?) \| (.*)$/);
    return { no, title, sub, id: 'ch' + no, body: blocks(rest) };
  });
}
// 글 속의 **굵게** 와 `코드` 를 조각으로
export const inline = s => s.split(/(\*\*.+?\*\*|`[^`]+`)/).filter(Boolean).map(x => x.startsWith('**') ? { b: x.slice(2, -2) } : x.startsWith('`') ? { c: x.slice(1, -1) } : { s: x });

// 코드 색칠: [종류, 글자] 목록
const WORDS = new Set('def return if elif else for while in and or not break continue True False del'.split(' '));
export function paint(line) {
  return [...line.matchAll(/f?"[^"]*"?|#.*|\d+(?:\.\d+)?|[A-Za-z_가-힣]\w*|\s+|./gu)].map(([x], i, all) =>
    [/^f?"/.test(x) ? 'str' : x[0] === '#' ? 'com' : /^\d/.test(x) ? 'num' : WORDS.has(x) ? 'kw' : /^[A-Za-z_]/.test(x) && all[i + 1]?.[0] === '(' ? 'fn' : '', x]);
}
