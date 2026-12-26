// 책 원고(book/src/<lang>/*.md)를 조각 목록으로 읽고, 코드는 run.mjs 로 진짜 돌려 결과를 붙인다.
//
// 원고 문법 (한 줄 = 한 조각)
//   # 5 묶음 자료(배열) | 같은 종류 값을 칸칸이 나란히      장 머리(번호 0~12, +, A~D)
//   > 이 장에서 배우는 것 한 줄                            목표 띠
//   ## 5.1 제목                                          절 제목
//   ```c  /  ```c in=3;5  /  ```err  /  ```show  /  ```ans  코드(show = 돌리지 않음, err = 오류가 나야 함, ans = 풀이 코드)
//     코드 첫머리의 「~ 」 줄은 돌리기만 하고 책에는 안 보임(앞에서 만든 변수 준비)
//   :::tip|warn|miss|cmp|math|lab|key|think|read|why|try 제목  …  :::      상자
//   ?? ★★ 물음  (아래 줄들 = 답)                           연습문제(★ 개수 = 어려움)
//   !array 90 75 *88 :: 캡션  (그림 종류는 figures.mjs)       그림
//   | 표 |, - 목록, 1. 번호 목록, 나머지는 문단
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runAll } from './run.mjs';

const here = fileURLToPath(new URL('./', import.meta.url));
const RUN_KINDS = new Set(['py', 'r', 'c', 'm', 'err', 'ans']);

function blocks(lines, jobs, lang, where) {
  const out = []; let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    if (l.startsWith('```')) {
      const [, kind, opt = ''] = l.match(/^```(\w+)\s*(.*)$/) || [];
      if (!kind) throw new Error(`[${where}] 코드 칸 머리를 못 읽음: ${l}`);
      const raw = []; i++;
      while (i < lines.length && lines[i] !== '```') raw.push(lines[i++]);
      if (i >= lines.length) throw new Error(`[${where}] 코드 칸이 닫히지 않음`);
      i++;
      const hidden = raw.filter(x => x.startsWith('~ ')).map(x => x.slice(2)), shown = raw.filter(x => !x.startsWith('~ '));
      const stdin = opt.startsWith('in=') ? opt.slice(3).split(';') : [];
      const b = { t: 'code', kind, code: shown.join('\n'), stdin, hidden: hidden.length, out: '', err: '', line: 0 };
      if (RUN_KINDS.has(kind)) jobs.push({ b, where: `${where} · ${shown[0]?.slice(0, 40) || ''}`, code: [...hidden, ...shown].join('\n'), stdin, wantError: kind === 'err' });
      out.push(b);
    } else if (l.startsWith(':::')) {
      const [, kind, title = ''] = l.match(/^:::(\w+)\s*(.*)$/), inner = []; i++;
      while (i < lines.length && lines[i] !== ':::') inner.push(lines[i++]);
      i++; out.push({ t: 'box', kind, title, body: blocks(inner, jobs, lang, where) });
    } else if (l.startsWith('?? ')) {
      const inner = []; i++;
      while (i < lines.length && !lines[i].startsWith('?? ') && !/^#{1,2} /.test(lines[i])) inner.push(lines[i++]);
      const m = l.slice(3).match(/^(★{1,3})\s*(.*)$/);
      { const all = blocks(inner, jobs, lang, where), k = all.findIndex(x => !(x.t === 'code' && x.kind === 'show')); const n = k < 0 ? all.length : k; out.push({ t: 'q', level: m ? m[1].length : 0, text: m ? m[2] : l.slice(3), ask: all.slice(0, n), answer: all.slice(n) }); }
    } else if (l.startsWith('## ')) { out.push({ t: 'h2', text: l.slice(3) }); i++; }
    else if (l.startsWith('### ')) { out.push({ t: 'h3', text: l.slice(4) }); i++; }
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
      if (!p.length) throw new Error(`[${where}] 읽지 못한 줄: ${l}`);
      out.push({ t: 'p', text: p.join(' ') });
    }
  }
  return out;
}

// 장 번호 → 코딩랩 단원(장 끝 QR) : 1~11 = u1~u11, 12 = p(프로젝트)
export const unitOf = no => /^\d+$/.test(no) && +no >= 1 && +no <= 11 ? 'u' + no : no === '12' ? 'p' : null;

export async function loadBook(lang, { run = true, files = null } = {}) {
  const dir = join(here, 'src', lang);
  const text = (files || readdirSync(dir).filter(f => f.endsWith('.md')).sort().map(f => join(dir, f))).map(f => readFileSync(f, 'utf8')).join('\n').replace(/\r/g, '');
  const jobs = [];
  const chapters = text.split(/^(?=# \S+ .*? \| )/m).filter(s => s.trim()).map(part => {
    const [first, ...rest] = part.split('\n'), m = first.match(/^# (\S+) (.*?) \| (.*)$/);
    if (!m) throw new Error('장 머리를 못 읽음: ' + first);
    const [, no, title, sub] = m;
    return { no, title, sub, id: 'ch' + (no === '+' ? 'plus' : no), unit: unitOf(no), body: blocks(rest, jobs, lang, `${no}장`) };
  });
  if (run && jobs.length) {
    const res = await runAll(lang, jobs);
    jobs.forEach((j, k) => Object.assign(j.b, res[k], { line: Math.max(0, (res[k].line || 0) - j.b.hidden) }));
  }
  return chapters;
}

// 글 속의 **굵게** 와 `코드` 를 조각으로
export const inline = s => s.split(/(\*\*.+?\*\*|`[^`]+`)/).filter(Boolean).map(x => x.startsWith('**') ? { b: x.slice(2, -2) } : x.startsWith('`') ? { c: x.slice(1, -1) } : { s: x });

// 코드 색칠: [종류, 글자] 목록 (언어마다 예약어·주석 표시가 다르다)
const KW = {
  py: 'def return if elif else for while in and or not break continue True False None del import from as pass lambda',
  r: 'function return if else for while repeat in break next TRUE FALSE NULL NA Inf NaN',
  c: 'int char float double void if else for while do return break continue struct const unsigned long short sizeof switch case default typedef',
  m: 'function end if elseif else for while break continue return switch case otherwise true false'
};
const WORDS = Object.fromEntries(Object.entries(KW).map(([k, v]) => [k, new Set(v.split(' '))]));
const COMMENT = { py: '#', r: '#', c: '//', m: '%' };
export function paint(line, lang = 'py') {
  const words = WORDS[lang] || WORDS.py, com = COMMENT[lang] || '#';
  if (lang === 'c' && /^\s*#/.test(line)) return [['kw', line]];
  const strRe = lang === 'm' ? `"[^"]*"?|(?<![\\w)\\]'])'[^']*'?` : `f?"(?:\\\\.|[^"\\\\])*"?|'(?:\\\\.|[^'\\\\])*'?`;
  const re = new RegExp(`${strRe}|${com.replace(/\//g, '\\/')}.*|\\d+(?:\\.\\d+)?|[A-Za-z_가-힣]${lang === 'r' ? '[\\w.]*' : '\\w*'}|\\s+|.`, 'gu');
  return [...line.matchAll(re)].map(([x], i, all) =>
    [/^f?["']/.test(x) && x.length > 1 ? 'str' : x.startsWith(com) ? 'com' : /^\d/.test(x) ? 'num' : words.has(x) ? 'kw' : /^[A-Za-z_]/.test(x) && all[i + 1]?.[0] === '(' ? 'fn' : '', x]);
}
