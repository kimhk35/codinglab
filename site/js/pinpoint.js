// 오류 콕 짚기(Q-3 ①): 오류 원문 + 실제로 돌린 코드를 읽고, 무엇이 어디서 빠졌는지와 고친 줄을 찾는다(순수 함수).
// pinpoint(lang, code, raw) → null | { line, col, len, title, body, fix?: { from, to, text } }
//   line·col = 짚을 자리(줄은 1부터, 칸은 그 줄 글자에서 0부터). fix = from~to 줄(1부터, 포함)을 text 로 바꾸기(to = from-1 이면 끼워 넣기).
// 처음 배우는 사람이 자주 하는 실수만 다룬다. 못 알아보면 null → 원래 풀이(errors-ko.js)를 그대로 쓴다.

const LINE = { py: /File "<exec>", line (\d+)/g, r: /^line (\d+)/, c: /file\.c:(\d+):(\d+)/ };
const COMMENT = { py: '#', r: '#', c: '//' };
const ID = /[A-Za-z_][A-Za-z0-9_.]*/g;
const BUILTIN = {
  py: ['print', 'input', 'int', 'float', 'str', 'len', 'range', 'abs', 'round', 'max', 'min', 'sum', 'sorted', 'list', 'dict', 'append', 'True', 'False', 'None', 'while', 'for', 'if', 'else', 'elif', 'def', 'return', 'break', 'import'],
  r: ['print', 'cat', 'paste', 'paste0', 'length', 'readline', 'as.numeric', 'as.integer', 'sum', 'mean', 'max', 'min', 'round', 'sqrt', 'abs', 'seq', 'rep', 'nchar', 'substr', 'toupper', 'sort', 'rev', 'c', 'list', 'matrix', 'function', 'return', 'TRUE', 'FALSE', 'NULL', 'NA', 'names', 'sprintf', 'strsplit', 'which', 'is.na', 'floor', 'ceiling'],
  c: ['printf', 'scanf', 'strlen', 'strcpy', 'strcmp', 'strcat', 'sqrt', 'pow', 'abs', 'rand', 'srand', 'return', 'while', 'for', 'if', 'else', 'int', 'double', 'char', 'float', 'void', 'break', 'main', 'toupper', 'tolower', 'isdigit', 'isalpha']
};
const R_FUNC = { len: 'length', size: 'length', input: 'readline', str: 'as.character', int: 'as.integer', float: 'as.numeric', printf: 'cat', upper: 'toupper', lower: 'tolower', range: 'seq', append: 'c' };
const C_HEADER = { printf: 'stdio.h', scanf: 'stdio.h', strlen: 'string.h', strcpy: 'string.h', strcmp: 'string.h', strcat: 'string.h', sqrt: 'math.h', pow: 'math.h', abs: 'stdlib.h', rand: 'stdlib.h', srand: 'stdlib.h', toupper: 'ctype.h', tolower: 'ctype.h', isdigit: 'ctype.h', isalpha: 'ctype.h' };

const indentOf = s => s.length - s.trimStart().length;
const show = s => s.trim();

// 글자(따옴표) 밖의 글자만 차례로 돌려준다. 주석이 나오면 멈춘다.
function codeChars(line, lang) {
  const out = []; let q = null;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (q) { if (ch === '\\') { i++; continue; } if (ch === q) q = null; continue; }
    if (ch === '"' || (ch === "'" && lang !== 'c')) { q = ch; continue; }
    if (line.startsWith(COMMENT[lang], i)) break;
    out.push({ ch, i });
  }
  return out;
}
// 닫히지 않은 따옴표의 자리(없으면 -1)
function openQuote(line, lang) {
  let q = null, at = -1;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (q) { if (ch === '\\') { i++; continue; } if (ch === q) q = null; continue; }
    if (!q && line.startsWith(COMMENT[lang], i)) break;
    if (ch === '"' || (ch === "'" && lang !== 'c')) { q = ch; at = i; }
  }
  return q ? at : -1;
}
function editDistance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1] ? d[i - 2][j - 2] + 1 : Infinity);
  return d[a.length][b.length];
}
// 코드에서 만든 이름(담기·함수·for·C 선언)
function madeNames(lines, lang) {
  const set = new Set();
  for (const l of lines) {
    const t = l.trim();
    let m;
    if (lang === 'py') { if ((m = t.match(/^([A-Za-z_]\w*)\s*(?:[+\-*/]?=)(?!=)/))) set.add(m[1]); if ((m = t.match(/^(?:def|for)\s+([A-Za-z_]\w*)/))) set.add(m[1]); if ((m = t.match(/^def\s+\w+\(([^)]*)\)/))) m[1].split(',').forEach(p => p.trim() && set.add(p.trim().split('=')[0].trim())); }
    if (lang === 'r') { if ((m = t.match(/^([A-Za-z_.][\w.]*)\s*(?:<-|=)(?!=)/))) set.add(m[1]); if ((m = t.match(/^for\s*\(\s*([A-Za-z_.][\w.]*)/))) set.add(m[1]); }
    if (lang === 'c') for (const d of t.matchAll(/\b(?:int|double|float|char|long)\s+([^;(]*)/g)) for (const part of d[1].split(',')) { const nm = part.trim().match(/^\**([A-Za-z_]\w*)/); if (nm) set.add(nm[1]); }
    if (lang === 'c') { const f = t.match(/^(?:int|double|float|char|long|void)\s+\**[A-Za-z_]\w*\s*\(([^)]*)\)/); if (f) for (const p of f[1].split(',')) { const n = p.trim().match(/([A-Za-z_]\w*)\s*(\[\])?$/); if (n) set.add(n[1]); } }
  }
  return set;
}
function similar(name, pool) {
  let best = null, bd = 99;
  for (const p of pool) {
    if (p === name || Math.abs(p.length - name.length) > 2) continue;
    if (name.length <= 2) { if (p.toLowerCase() === name.toLowerCase()) return p; continue; }
    const d = editDistance(name.toLowerCase(), p.toLowerCase()), lim = name.length <= 3 ? 1 : 2;
    if (d <= lim && d < bd) { best = p; bd = d; }
  }
  return best;
}
const fixLine = (n, text) => ({ from: n, to: n, text });
const subWord = (line, i, len, rep) => line.slice(0, i) + rep + line.slice(i + len);
// 이름 자리(글자 밖, 낱말 경계)
function findWord(line, word, lang) {
  const re = new RegExp(`(^|[^A-Za-z0-9_.])(${word.replace(/[.]/g, '\\.')})(?![A-Za-z0-9_])`, 'g');
  const inCode = new Set(codeChars(line, lang).map(c => c.i));
  for (const m of line.matchAll(re)) { const i = m.index + m[1].length; if (inCode.has(i)) return i; }
  return -1;
}

// ---------- 여러 언어에 같은 규칙 ----------
const CURLY = { '“': '"', '”': '"', '‘': "'", '’': "'", '（': '(', '）': ')', '；': ';', '：': ':', '，': ',', '＝': '=' };
function curly(lines, n) {
  const line = lines[n - 1]; if (line == null) return null;
  const i = [...line].findIndex(ch => CURLY[ch]); if (i < 0) return null;
  const at = line.search(/[“”‘’（）；：，＝]/);
  const fixed = line.replace(/[“”‘’（）；：，＝]/g, ch => CURLY[ch]);
  const kind = /[“”‘’]/.test(line) ? '둥근 따옴표(“ ” ‘ ’)' : '전각 기호(（ ）； 같은 넓은 글자)';
  return { line: n, col: at, len: 1, title: `${kind}를 썼어요`, body: `한글 자판에서 나오는 ${kind}는 컴퓨터가 코드로 못 읽어요. 키보드의 곧은 기호(" ' ( ) ; :)로 바꿔요.`, fix: fixLine(n, fixed) };
}
function quote(lines, n, lang) {
  const line = lines[n - 1]; if (line == null) return null;
  const at = openQuote(line, lang); if (at < 0) return null;
  const q = line[at], rest = line.slice(at + 1);
  // "안녕, + name)" 처럼 뒤에 + 이름·, 이름 이 오면 그 앞에서 닫는다. 아니면 닫는 괄호·; 앞, 그것도 없으면 줄 끝.
  let cut = rest.search(/\s*[+,]\s*[A-Za-z_][\w.]*\s*\)*\s*[;:{]?\s*$/);
  if (cut < 0) { const m = rest.match(/\)*\s*[;:{]?\s*$/); cut = m ? m.index : rest.length; if (lang === 'c' && /\\n$/.test(rest.slice(0, cut))) cut = cut; }
  const fixed = line.slice(0, at + 1) + rest.slice(0, cut) + q + rest.slice(cut);
  return { line: n, col: at, len: 1, title: '따옴표가 하나만 있어요', body: `${q} 로 글자를 열었는데 닫는 ${q} 가 없어요. 그래서 그 뒤의 코드까지 모두 글자로 읽혔어요. 글자가 끝나는 곳에 ${q} 를 넣어요.`, fix: fixLine(n, fixed) };
}
// 한 줄 안에서 괄호 ( 가 ) 보다 많을 때
function paren(lines, n, lang) {
  const line = lines[n - 1]; if (line == null) return null;
  let open = 0, firstOpen = -1; const stack = [];
  for (const { ch, i } of codeChars(line, lang)) { if (ch === '(') stack.push(i); else if (ch === ')') stack.pop(); }
  open = stack.length; if (!open) return null; firstOpen = stack[0];
  // 닫는 자리: 줄 끝의 : { ; 앞(C 의 if·for 는 { 앞), 그것도 없으면 줄 끝
  const m = line.match(/\s*[:{;]?\s*$/); let cut = m ? m.index : line.length;
  if (lang === 'c' && /^\s*(if|for|while)\b/.test(line)) { const b = line.lastIndexOf('{'); if (b > 0) cut = line.slice(0, b).trimEnd().length; }
  const fixed = line.slice(0, cut) + ')'.repeat(open) + line.slice(cut);
  return { line: n, col: firstOpen, len: 1, title: open > 1 ? `닫는 괄호 ) 가 ${open}개 모자라요` : '닫는 괄호 ) 가 빠졌어요', body: `여기서 연 괄호 ( 를 닫지 않았어요. 여는 ( 와 닫는 ) 의 수가 같아야 해요.`, fix: fixLine(n, fixed) };
}
// 조건 안의 = 하나(담기)를 == 로
function condEq(lines, n, lang) {
  const line = lines[n - 1]; if (line == null) return null;
  const head = lang === 'py' ? /^\s*(if|elif|while)\b/ : /^\s*(}\s*else\s+)?(if|while)\s*\(/;
  if (!head.test(line)) return null;
  for (const { ch, i } of codeChars(line, lang)) {
    if (ch !== '=') continue;
    const prev = line[i - 1], next = line[i + 1];
    if (next === '=' || '=!<>+-*/'.includes(prev || ' ')) continue;
    return { line: n, col: i, len: 1, title: '같은지 물을 때는 == 예요', body: '= 하나는 「상자에 담기」, == 두 개는 「같은가?」를 묻는 말이에요. 조건에는 묻는 말인 == 를 써요.', fix: fixLine(n, line.slice(0, i) + '==' + line.slice(i + 1)) };
  }
  return null;
}
// 모르는 이름: 철자 실수 · 만들기 전에 씀 · 따옴표 빠진 글자
function unknownName(lines, n, name, lang) {
  const at = n && lines[n - 1] != null ? findWord(lines[n - 1], name, lang) : -1;
  if (!n || at < 0) {
    // 줄을 모르면 처음 나오는 줄에서 찾는다
    for (let k = 1; k <= lines.length; k++) { const i = findWord(lines[k - 1], name, lang); if (i >= 0) { n = k; break; } }
    if (!n) return null;
    return unknownName(lines, n, name, lang);
  }
  const line = lines[n - 1], made = madeNames(lines, lang);
  // 뒤에서 만들었는데 앞에서 먼저 씀
  const later = lines.findIndex((l, k) => k >= n && madeNames([l], lang).has(name));
  if (later >= 0 && indentOf(lines[later]) === indentOf(line)) {
    const moved = [lines[later], ...lines.slice(n - 1, later)].join('\n');
    return { line: n, col: at, len: name.length, title: `${name} 를 만들기 전에 썼어요`, body: `${name} 는 ${later + 1}번째 줄에서 만들어요. 코드는 위에서 아래로 차례로 실행되니, 만드는 줄을 쓰는 줄보다 위로 올려요.`, fix: { from: n, to: later + 1, text: moved } };
  }
  if (made.has(name)) return null;
  const called = line.slice(at + name.length).trimStart().startsWith('(');
  if (lang === 'r' && !called && (name === 'continue' || name === 'break')) {
    const rep = name === 'continue' ? 'next' : 'break';
    if (name === 'continue') return { line: n, col: at, len: name.length, title: 'R 에서는 continue 대신 next 예요', body: '반복의 이번 차례를 건너뛰는 말이 R 에서는 next 예요. continue 는 Python·C 낱말이에요.', fix: fixLine(n, subWord(line, at, name.length, rep)) };
  }
  if (lang === 'r' && called && R_FUNC[name]) {
    return { line: n, col: at, len: name.length, title: `R 에는 ${name} 함수가 없어요`, body: `다른 언어의 ${name}() 는 R 에서 ${R_FUNC[name]}() 예요.`, fix: fixLine(n, subWord(line, at, name.length, R_FUNC[name])) };
  }
  const pool = called ? [...made, ...BUILTIN[lang]] : [...made];
  const near = similar(name, pool);
  if (near) return { line: n, col: at, len: name.length, title: `혹시 ${near} 아닌가요?`, body: `${name} 라는 이름은 없어요. ${called ? '함수' : '위에서 만든 이름'} ${near} 와 철자가 거의 같아요. 대소문자와 글자 순서를 확인해요.`, fix: fixLine(n, subWord(line, at, name.length, near)) };
  if (lang === 'c' && !called) return { line: n, col: at, len: name.length, title: `${name} 상자를 만들지 않았어요`, body: `C 는 상자를 쓰기 전에 「종류 이름;」으로 먼저 만들어야 해요. 예: int ${name} = 0; 철자가 다르게 만든 상자는 없는지도 확인해요.` };
  const lone = new RegExp(`\\b(print|cat)\\(\\s*${name}\\s*[,)]`).test(line);
  if (!called && lone && !/[.]/.test(name)) {
    const q = '"';
    return { line: n, col: at, len: name.length, title: `${name} 는 만든 적 없는 이름이에요`, body: `따옴표 없이 쓴 낱말은 「상자 이름」으로 읽혀요. ${name} 라는 글자를 그대로 찍으려던 거라면 따옴표로 감싸요. 상자를 쓰려던 거라면 먼저 값을 담아 만들어요.`, fix: fixLine(n, subWord(line, at, name.length, q + name + q)) };
  }
  return null;
}

// ---------- Python ----------
function py(lines, raw) {
  const nums = [...String(raw).matchAll(LINE.py)]; const n = nums.length ? Number(nums[nums.length - 1][1]) : 0;
  const last = String(raw).trim().split('\n').pop().trim(), line = lines[n - 1];
  if (/invalid character/.test(last)) return curly(lines, n);
  if (/unterminated string/.test(last)) return quote(lines, n, 'py');
  if (/was never closed/.test(last)) { const m = last.match(/'(\(|\[|\{)'/); return m && m[1] === '(' ? paren(lines, n, 'py') : null; }
  if (/Maybe you meant '=='/.test(last) || (/^SyntaxError: invalid syntax/.test(last) && condEq(lines, n, 'py'))) return condEq(lines, n, 'py');
  if (/expected ':'/.test(last) || (/^SyntaxError/.test(last) && line && /^\s*(if|elif|else|for|while|def)\b/.test(line) && !/:\s*(#.*)?$/.test(line))) {
    if (!line) return null; const cut = line.replace(/\s*#.*$/, '').trimEnd().length;
    return { line: n, col: cut, len: 1, title: '줄 끝에 콜론(:)이 빠졌어요', body: 'if·for·while·def·else 줄은 콜론(:)으로 끝나요. 콜론이 있어야 다음 줄이 그 안에 들어가요.', fix: fixLine(n, line.slice(0, cut) + ':' + line.slice(cut)) };
  }
  if (/expected an indented block/.test(last) && line != null) {
    const head = Number((last.match(/on line (\d+)/) || [])[1]) || n - 1, want = indentOf(lines[head - 1] || '') + 4;
    return { line: n, col: 0, len: Math.max(1, line.trim().length), title: '이 줄을 안으로 들여 써야 해요', body: `${head}번째 줄이 콜론(:)으로 끝났으니, 그 아래 줄은 빈칸 4개만큼 안으로 들여 써야 그 안에 들어가요.`, fix: fixLine(n, ' '.repeat(want) + line.trim()) };
  }
  if (/unexpected indent/.test(last) && line != null) {
    const prev = lines.slice(0, n - 1).reverse().find(l => l.trim()) || '';
    const want = /:\s*$/.test(prev) ? indentOf(prev) + 4 : indentOf(prev);
    return { line: n, col: 0, len: indentOf(line) || 1, title: '이 줄만 안으로 더 들어가 있어요', body: '같은 묶음의 줄은 왼쪽 시작이 똑같아야 해요. 앞쪽 빈칸을 윗줄과 맞춰요.', fix: fixLine(n, ' '.repeat(want) + line.trim()) };
  }
  if (/unindent does not match/.test(last) && line != null) {
    const cur = indentOf(line), levels = lines.slice(0, n - 1).filter(l => l.trim()).map(indentOf).filter(k => k < cur);
    const want = levels.length ? Math.max(...levels) : 0;
    return { line: n, col: 0, len: cur || 1, title: '들여쓰기 칸 수가 어느 묶음과도 안 맞아요', body: `이 줄은 빈칸 ${cur}개로 시작해요. 바깥 묶음이면 위의 줄처럼 ${want}칸, 안쪽 묶음이면 안쪽 줄과 같은 칸 수로 맞춰요.`, fix: fixLine(n, ' '.repeat(want) + line.trim()) };
  }
  if (/^TabError/.test(last) && line != null) return { line: n, col: 0, len: indentOf(line) || 1, title: '탭과 빈칸을 섞어 썼어요', body: '들여쓰기에 탭 키와 빈칸을 섞으면 Python 이 칸 수를 헷갈려요. 빈칸 4개로 맞춰요.', fix: fixLine(n, ' '.repeat((() => { const prev = lines.slice(0, n - 1).reverse().find(l => l.trim()) || ''; const p = prev.replace(/^[ \t]+/, w => ' '.repeat(w.replace(/\t/g, '    ').length)); return /:\s*$/.test(prev) ? indentOf(p) + 4 : indentOf(p); })()) + line.trim()) };
  let m;
  if ((m = last.match(/^NameError: name '([^']+)'/))) return unknownName(lines, n, m[1], 'py');
  if (/can only concatenate str \(not "(int|float)"\)/.test(last) && line != null) {
    const types = pyTypes(lines.slice(0, n - 1));
    for (const { ch, i } of codeChars(line, 'py')) {
      if (ch !== '+') continue;
      const left = line.slice(0, i).match(/([A-Za-z_]\w*)\s*$/), right = line.slice(i + 1).match(/^\s*([A-Za-z_]\w*)\b(?!\s*\()/);
      const sides = [left && { name: left[1], pos: left.index }, right && { name: right[1], pos: i + 1 + right[0].indexOf(right[1]) }];
      for (const s of sides) {
        if (!s || types[s.name] !== 'num') continue;
        const side = [null, s.name], pos = s.pos;
        return { line: n, col: pos, len: side[1].length, title: `${side[1]} 는 수라서 글자에 바로 못 붙여요`, body: `글자 + 수는 안 돼요. str(${side[1]}) 로 수를 글자로 바꿔 붙이거나, print 안이라면 쉼표(,)로 나눠 써요.`, fix: fixLine(n, subWord(line, pos, side[1].length, `str(${side[1]})`)) };
      }
    }
    return inputToNumber(lines, n, 'py');
  }
  if (/unsupported operand type\(s\) for [^:]+: 'str' and '(int|float)'|not supported between instances of 'str' and '(int|float)'/.test(last) && line != null) return inputToNumber(lines, n, 'py');
  return null;
}
function pyTypes(lines) {
  const t = {};
  for (const l of lines) {
    const m = l.trim().match(/^([A-Za-z_]\w*)\s*=(?!=)\s*(.+)$/); if (!m) continue;
    const v = m[2];
    if (/^(int|float|len|round|abs|sum|max|min)\(|^-?\d/.test(v)) t[m[1]] = 'num';
    else if (/^(input|str)\(|^["']/.test(v)) t[m[1]] = 'str';
  }
  return t;
}
// input()·readline() 으로 받은 글자를 계산에 썼을 때: 받는 줄에서 수로 바꾼다
function inputToNumber(lines, n, lang) {
  const line = lines[n - 1], re = lang === 'py' ? /^(\s*)([A-Za-z_]\w*)\s*=\s*(input\([^)]*\))\s*$/ : /^(\s*)([A-Za-z_.][\w.]*)\s*<-\s*(readline\([^)]*\))\s*$/;
  for (let k = n - 1; k >= 1; k--) {
    const m = lines[k - 1].match(re);
    if (!m || findWord(line, m[2], lang) < 0) continue;
    const wrap = lang === 'py' ? `int(${m[3]})` : `as.numeric(${m[3]})`, at = lines[k - 1].indexOf(m[3]);
    return { line: k, col: at, len: m[3].length, title: `${m[2]} 는 글자로 받았어요`, body: `${lang === 'py' ? 'input()' : 'readline()'} 으로 받은 값은 「글자」예요. ${n}번째 줄에서 계산하려면 받을 때 ${lang === 'py' ? 'int()' : 'as.numeric()'} 로 수로 바꿔요.`, fix: fixLine(k, lines[k - 1].replace(m[3], wrap)) };
  }
  return null;
}

// ---------- R ----------
function rr(lines, raw) {
  const text = String(raw).trim(), h = text.match(/^line (\d+)(?: col (\d+))?: /);
  let n = h ? Number(h[1]) : 0; const line = lines[n - 1];
  let m;
  if (/unexpected input/.test(text)) return curly(lines, n);
  if (/INCOMPLETE_STRING/.test(text)) { for (let k = n; k >= 1; k--) { const q = quote(lines, k, 'r'); if (q) return q; } return null; }
  if (/unexpected end of input/.test(text)) {
    for (let k = lines.length; k >= 1; k--) { if (!lines[k - 1].trim()) continue; const p = paren(lines, k, 'r'); if (p) return p; break; }
    const opens = lines.join('\n').split('{').length - 1, closes = lines.join('\n').split('}').length - 1;
    if (opens > closes) { const last = lines.length - (lines[lines.length - 1].trim() ? 0 : 1); return { line: last, col: 0, len: 1, title: `닫는 중괄호 } 가 ${opens - closes}개 모자라요`, body: '{ 로 연 묶음을 } 로 닫지 않았어요. 묶음이 끝나는 곳에 } 를 넣어요.', fix: { from: last + 1, to: last, text: '}'.repeat(1) } }; }
    return null;
  }
  if (/unexpected 'else'/.test(text) && line != null) {
    const p = lines.slice(0, n - 1).map((l, i) => ({ l, i })).reverse().find(x => x.l.trim());
    if (p && /}\s*$/.test(p.l)) return { line: n, col: indentOf(line), len: 4, title: 'else 는 } 와 같은 줄에 써요', body: 'R 은 } 에서 줄이 끝나면 if 가 다 끝난 줄 알아요. 그래서 다음 줄의 else 를 못 알아봐요. } else { 처럼 한 줄에 붙여 써요.', fix: { from: p.i + 1, to: n, text: p.l.replace(/\s*$/, '') + ' ' + line.trim() } };
    return null;
  }
  if (/unexpected '}'/.test(text) && line != null && line.trim() === '}') {
    const all = lines.join('\n'), opens = all.split('{').length - 1, closes = all.split('}').length - 1;
    if (closes > opens) return { line: n, col: indentOf(line), len: 1, title: '닫는 중괄호 } 가 하나 더 있어요', body: `여는 { 는 ${opens}개인데 닫는 } 는 ${closes}개예요. 짝이 없는 } 를 지워요.`, fix: { from: n, to: n, text: null } };
    return null;
  }
  if (/unexpected '='/.test(text)) return condEq(lines, n, 'r');
  if (/unexpected (symbol|string constant|numeric constant)/.test(text) && line != null) {
    const prevK = lines.slice(0, n - 1).map((l, i) => ({ l, i })).reverse().find(x => x.l.trim());
    if (prevK && (!h || h[2] == null || Number(h[2]) === 0)) { const p = paren(lines, prevK.i + 1, 'r'); if (p) return p; }
    if ((m = line.match(/^(\s*)(for|if|while)\s+(?!\()(.+?)\s*\{\s*$/))) {
      return { line: n, col: indentOf(line), len: m[2].length, title: `R 의 ${m[2]} 는 조건을 괄호로 감싸요`, body: `${m[2]} 다음에는 ( ) 안에 조건(반복할 범위)을 써요. 예: ${m[2]} (${m[3]}) {`, fix: fixLine(n, `${m[1]}${m[2]} (${m[3]}) {`) };
    }
    // 칸 번호(앞 공백 뺀 기준) 앞에 쉼표가 빠진 경우
    const col = h && h[2] != null ? Number(h[2]) + indentOf(line) : -1;
    if (col > 0) {
      const before = line.slice(0, col).trimEnd(), inParen = codeChars(line.slice(0, col), 'r').filter(c => c.ch === '(').length > codeChars(line.slice(0, col), 'r').filter(c => c.ch === ')').length;
      if (inParen && /["'\w)\]]$/.test(before)) {
        const st = []; for (const c of codeChars(line, 'r')) { if (c.ch === '(') st.push(c.i); else if (c.ch === ')') { if (st.length && st[st.length - 1] < col && c.i >= col) { st.push(-c.i); break; } st.pop(); } }
        const o = st.filter(x => x >= 0 && x < col).pop(), cEnd = st.find(x => x < 0); const close = cEnd ? -cEnd : line.length;
        const seg = line.slice(o + 1, close).replace(/(["'\w)\]])[ \t]+(?=["'\w(])/g, (m0, a, off, all) => /\b(in|function|if|else)$/.test(all.slice(0, off + 1)) ? m0 : a + ', ');
        const fixed = line.slice(0, o + 1) + seg + line.slice(close);
        return { line: n, col: before.length, len: 1, title: '값 사이에 쉼표(,)가 빠졌어요', body: '괄호 안에 값을 여러 개 넘길 때는 값과 값 사이를 쉼표(,)로 나눠요.', fix: fixLine(n, fixed) };
      }
    }
    return null;
  }
  if ((m = text.match(/object '([^']+)' not found/))) return unknownName(lines, n, m[1], 'r');
  if ((m = text.match(/could not find function "([^"]+)"/))) return unknownName(lines, n, m[1], 'r');
  if (/non-numeric argument to binary operator/.test(text) && line != null) {
    // 따옴표 글자 바로 옆의 + 만 본다(age + 1 같은 수 더하기는 그대로)
    const strPlus = codeChars(line, 'r').filter(c => c.ch === '+' && (/["']\s*$/.test(line.slice(0, c.i)) || /^\s*["']/.test(line.slice(c.i + 1))));
    const plus = strPlus[0];
    if (plus && /^\s*cat\(/.test(line)) {
      let fixed = line; for (const c of [...strPlus].reverse()) { const L = fixed.slice(0, c.i).replace(/\s*$/, ''), R = fixed.slice(c.i + 1).replace(/^\s*/, ''); fixed = L + ', ' + R; }
      return { line: n, col: plus.i, len: 1, title: 'cat 안에서는 + 대신 쉼표(,)로 이어요', body: 'R 의 + 는 수끼리만 더해요. cat 은 쉼표로 나눈 값을 빈칸을 두고 차례로 찍어 줘요.', fix: fixLine(n, fixed) };
    }
    if (plus) {
      const mm = line.match(/^(.*?<-\s*)(.+)$/); if (mm && !/[-*/]/.test(mm[2].replace(/"[^"]*"/g, ''))) {
        const parts = mm[2].split(/\s*\+\s*/);
        return { line: n, col: plus.i, len: 1, title: 'R 은 + 로 글자를 붙이지 않아요', body: '+ 는 수끼리 더할 때만 써요. 글자를 이어 붙일 때는 paste0(글자1, 글자2) 를 써요(사이에 빈칸이 필요하면 paste).', fix: fixLine(n, `${mm[1]}paste0(${parts.join(', ')})`) };
      }
      return null;
    }
    return inputToNumber(lines, n, 'r');
  }
  return null;
}

// ---------- C (picoc) ----------
const C_HEAD = /^\s*(#|if\b|for\b|while\b|else\b|do\b|switch\b|case\b|default\b|\/\/)/;
function cc(lines, raw) {
  const text = String(raw).trim(), h = text.match(LINE.c);
  const n = h ? Number(h[1]) : 0, col = h ? Number(h[2]) : 0, line = lines[n - 1];
  let m;
  if (/illegal character/.test(text)) {
    for (let k = n; k >= Math.max(1, n - 1); k--) { const c = curly(lines, k); if (c) return c; }
    for (let k = n; k >= 1; k--) { const q = quote(lines, k, 'c'); if (q) return q; }
    return null;
  }
  if (/expected "'"/.test(text) && line != null && /'[^']{2,}'/.test(line)) {
    const at = line.search(/'[^']{2,}'/);
    return { line: n, col: at, len: 1, title: "글자 여러 개는 큰따옴표 \" 로 감싸요", body: "C 에서 작은따옴표 ' ' 는 글자 딱 하나('A')에만 써요. 여러 글자(문자열)는 큰따옴표 \" \" 로 감싸요.", fix: fixLine(n, line.replace(/'([^']{2,})'/, '"$1"')) };
  }
  if (/identifier not expected here/.test(text) && line != null && /\b(and|or)\b/.test(line) && /^\s*(if|while|for)\b/.test(line)) {
    const at = line.search(/\b(and|or)\b/), w = line.slice(at).match(/^(and|or)/)[1];
    return { line: n, col: at, len: w.length, title: `C 에서는 ${w} 대신 ${w === 'and' ? '&&' : '||'} 를 써요`, body: '「그리고」는 &&, 「또는」은 || 로 써요. and·or 는 Python 낱말이에요.', fix: fixLine(n, line.replace(/\band\b/g, '&&').replace(/\bor\b/g, '||')) };
  }
  if (/';' expected|identifier not expected here/.test(text)) {
    if (line && (m = line.match(/^(\s*for\s*\()([^;]*?),([^;]*?),([^;]*)(\).*)$/))) {
      return { line: n, col: m[1].length + m[2].length, len: 1, title: 'for 의 세 칸은 세미콜론(;)으로 나눠요', body: 'for ( 처음 ; 조건 ; 바꾸기 ) 처럼 세 칸 사이에는 쉼표가 아니라 세미콜론(;)을 써요.', fix: fixLine(n, `${m[1]}${m[2]};${m[3]};${m[4]}${m[5]}`) };
    }
    // 이 줄이나 그 위의 가장 가까운 문장 줄 끝에 ; 가 빠졌는지
    for (let k = Math.min(n, lines.length); k >= Math.max(1, n - 2); k--) {
      const l = lines[k - 1], t = l.replace(/\/\/.*$/, '').trimEnd();
      if (/^\s*}\s*$/.test(t) && k < n) { // 구조체 끝 } 에는 ; 가 붙는다
        let depth = 0, opener = null; for (let j = k - 1; j >= 1; j--) { const u = lines[j - 1]; depth += (u.split('}').length - 1) - (u.split('{').length - 1); if (depth < 0) { opener = u; break; } }
        if (opener && /^\s*(typedef\s+)?struct\b/.test(opener)) return { line: k, col: t.length, len: 1, title: '구조체를 닫는 } 뒤에 ; 가 빠졌어요', body: 'struct 이름 { … } 의 끝에는 세미콜론(;)을 꼭 찍어요. 함수나 if 의 } 와 다른 점이에요.', fix: fixLine(k, t + ';' + l.slice(t.length)) };
        continue;
      }
      const oneLine = /^\s*(for|while|if)\s*\(/.test(l) && (() => { let d = 0; for (const c of codeChars(l, 'c')) { if (c.ch === '(') d++; else if (c.ch === ')' && --d === 0) return l.slice(c.i + 1).trim(); } return ''; })();
      const init = /=\s*\{.*\}$/.test(t);
      if (!t.trim() || (C_HEAD.test(l) && !oneLine) || (/[;{},(]$/.test(t) && !init) || /^\s*[{}]/.test(t) || /\)\s*$/.test(t) && /^\s*(int|double|void|char|float)\s+\w+\s*\(/.test(t)) continue;
      if (k === n && col === 0 && n > 1 && k === n) continue; // picoc 은 다음 줄 맨 앞을 가리킨다 → 윗줄부터 본다
      return { line: k, col: t.length, len: 1, title: '문장 끝에 세미콜론(;)이 빠졌어요', body: `C 는 한 문장이 끝날 때마다 ; 를 찍어요. ${k < n ? `오류는 ${n}번째 줄에서 났지만, 빠진 곳은 바로 위 ${k}번째 줄 끝이에요.` : '이 줄 끝에 ; 를 넣어요.'}`, fix: fixLine(k, t + ';' + l.slice(t.length)) };
    }
    return null;
  }
  if (/'\)' expected|comma expected/.test(text)) return paren(lines, n, 'c');
  if (/'\(' expected/.test(text) && line != null && (m = line.match(/^(\s*)(if|while)\s+(?!\()(.+?)\s*(\{?)\s*$/))) {
    return { line: n, col: indentOf(line) + m[2].length + 1, len: 1, title: `${m[2]} 의 조건은 괄호로 감싸요`, body: `C 의 ${m[2]} 는 조건을 꼭 ( ) 안에 써요. 예: ${m[2]} (${m[3]})`, fix: fixLine(n, `${m[1]}${m[2]} (${m[3]})${m[4] ? ' {' : ''}`) };
  }
  if (/'\}' expected/.test(text)) {
    const all = lines.join('\n'), opens = all.split('{').length - 1, closes = all.split('}').length - 1;
    if (opens > closes) return { line: n, col: 0, len: 1, title: `닫는 중괄호 } 가 ${opens - closes}개 모자라요`, body: `여는 { 는 ${opens}개인데 닫는 } 는 ${closes}개예요. if·for·함수마다 { 를 열었으면 묶음이 끝나는 곳에 } 로 닫아요.` };
    return null;
  }
  if ((m = text.match(/'([^']+)' is already defined/)) && line != null && (m = line.match(new RegExp(`^(\\s*)(?:int|double|float|char|long)\\s+(${m[1]}\\s*=.*)$`)))) {
    return { line: n, col: indentOf(line), len: line.trim().length - m[2].length, title: `${m[2].split(/\s*=/)[0]} 는 이미 만든 상자예요`, body: '상자는 한 번만 만들어요. 값을 바꿀 때는 앞의 종류(int 등) 없이 「이름 = 새 값;」으로 써요.', fix: fixLine(n, m[1] + m[2]) };
  }
  if ((m = text.match(/'([^']+)' is undefined/))) {
    const name = m[1], header = C_HEADER[name];
    if (header && !lines.some(l => l.includes(`<${header}>`))) {
      return { line: 1, col: 0, len: 1, title: `맨 위에 #include <${header}> 가 없어요`, body: `${name}() 는 ${header} 에 들어 있는 함수예요. 쓰기 전에 맨 위에 #include <${header}> 를 넣어 불러와요.`, fix: { from: 1, to: 0, text: `#include <${header}>` } };
    }
    return unknownName(lines, n, name, 'c');
  }
  if (/non-pointer argument to scanf/.test(text) && line != null && (m = line.match(/scanf\s*\(\s*("[^"]*")\s*,(.*)\)/))) {
    const arrays = new Set([...lines.join('\n').matchAll(/\bchar\s+([A-Za-z_]\w*)\s*\[/g)].map(x => x[1]));
    const args = m[2].split(','), fixedArgs = args.map(a => { const t = a.trim(); return /^[A-Za-z_]\w*$/.test(t) && !arrays.has(t) ? a.replace(t, '&' + t) : a; });
    const at = line.indexOf(m[2]);
    return { line: n, col: at + m[2].search(/\S/), len: m[2].trim().length, title: 'scanf 의 상자 이름 앞에 & 가 빠졌어요', body: 'scanf 는 값을 넣을 상자의 「자리」를 알아야 해요. 상자 이름 앞에 & 를 붙여요(글자 배열 이름에는 안 붙여요).', fix: fixLine(n, line.replace(m[2], fixedArgs.join(','))) };
  }
  return null;
}

export function pinpoint(lang, code, raw) {
  if (!raw || raw === 'KeyboardInterrupt' || !code) return null;
  const lines = String(code).split('\n');
  try {
    const r = lang === 'py' ? py(lines, raw) : lang === 'r' ? rr(lines, raw) : lang === 'c' ? cc(lines, raw) : null;
    if (!r || !(r.line >= 1)) return null;
    if (r.fix && applyFix(code, r.fix) === code) delete r.fix;
    return r;
  } catch { return null; }
}

// 고침을 코드에 적용(시험·「고쳐 보기」 미리보기용)
export function applyFix(code, fix) {
  const lines = String(code).split('\n');
  lines.splice(fix.from - 1, fix.to - fix.from + 1, ...(fix.text == null ? [] : String(fix.text).split('\n')));
  return lines.join('\n');
}
export { show as trimLine };
