// 순서도(조각 8): 코드를 읽어 상자·마름모·화살표 그림(SVG 글자)으로 바꾼다. 화면과 상관없는 순수 함수라 node 시험에서도 돈다.
// 마디 모양: do(계산·값 넣기) · io(보이기·입력) · ret/brk/cont(건너뛰기) · if(갈래) · loop(반복)
export const FLOW_MERGE_AT = 40;   // 상자가 이보다 많으면 이어지는 계산 줄을 한 상자로 묶는다
const MAX_NODES = 220, CLIP = 34;

// ---------- 공통 ----------
const ga = w => { const c = (w || '').trim().slice(-1).charCodeAt(0); return c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 ? '이' : '가'; };
const forText = (x, y) => [`${y.trim()}에서`, `꺼낼 ${x.trim()}${ga(x)} 남았나?`];
const simple = (k, line, text) => [{ k, line, lines: [line], text }];
// 짝 맞는 괄호 찾기(문자열 안은 건너뜀). s[at] 은 여는 괄호
function closeAt(s, at) {
  let d = 0, q = null;
  for (let i = at; i < s.length; i++) {
    const ch = s[i];
    if (q) { if (ch === '\\') i++; else if (ch === q) q = null; continue; }
    if (ch === '"' || ch === "'") q = ch;
    else if ('([{'.includes(ch)) d++;
    else if (')]}'.includes(ch) && --d === 0) return i;
  }
  return -1;
}
// "kw (...) 나머지" 를 { cond, rest } 로. 괄호가 없으면 null
function head(text, kw) {
  const m = text.match(new RegExp('^' + kw + '\\s*\\('));
  if (!m) return null;
  const open = m[0].length - 1, close = closeAt(text, open);
  if (close < 0) return { cond: text.slice(open + 1).trim(), rest: '', broken: true };
  return { cond: text.slice(open + 1, close).trim(), rest: text.slice(close + 1).trim() };
}
// 가장 바깥의 구분자로 나누기
function splitTop(s, sep) {
  const out = []; let d = 0, q = null, last = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (q) { if (ch === '\\') i++; else if (ch === q) q = null; continue; }
    if (ch === '"' || ch === "'") q = ch;
    else if ('([{'.includes(ch)) d++;
    else if (')]}'.includes(ch)) d--;
    else if (ch === sep && d === 0) { out.push(s.slice(last, i)); last = i + 1; }
  }
  out.push(s.slice(last));
  return out;
}

// ---------- Python ----------
// 논리 줄로 자르기: 주석·빈 줄을 빼고, 괄호 안 줄바꿈·역슬래시 이음은 한 줄로, ; 는 따로 나눈다
function pyLines(code) {
  const out = []; let i = 0, line = 1, cur = '', start = 1, depth = 0, q = null, triple = false, atStart = true, indent = 0;
  const push = () => { const t = cur.trim(); if (t) out.push({ line: start, indent, text: t.replace(/\s+/g, ' ') }); cur = ''; };
  while (i < code.length) {
    const ch = code[i];
    if (q) {
      if (ch === '\\') { cur += ch + (code[i + 1] ?? ''); if (code[i + 1] === '\n') line++; i += 2; continue; }
      if (triple ? code.startsWith(q.repeat(3), i) : ch === q) { cur += triple ? q.repeat(3) : ch; i += triple ? 3 : 1; q = null; continue; }
      if (ch === '\n') { line++; i++; if (triple) { cur += ' '; continue; } q = null; push(); atStart = true; continue; }
      cur += ch; i++; continue;
    }
    if (atStart) {
      let j = i, n = 0;
      while (code[j] === ' ' || code[j] === '\t') { n += code[j] === '\t' ? 4 : 1; j++; }
      if (j >= code.length) break;
      if (code[j] === '\n' || code[j] === '\r') { i = j + 1; if (code[j] === '\n') line++; continue; }
      if (code[j] === '#') { while (j < code.length && code[j] !== '\n') j++; i = j; continue; }
      indent = n; start = line; atStart = false; i = j; continue;
    }
    if (ch === '#') { while (i < code.length && code[i] !== '\n') i++; continue; }
    if (ch === '"' || ch === "'") { triple = code.startsWith(ch.repeat(3), i); q = ch; cur += triple ? ch.repeat(3) : ch; i += triple ? 3 : 1; continue; }
    if ('([{'.includes(ch)) depth++; else if (')]}'.includes(ch)) depth = Math.max(0, depth - 1);
    if (ch === '\\' && code[i + 1] === '\n') { cur += ' '; i += 2; line++; continue; }
    if (ch === '\r') { i++; continue; }
    if (ch === '\n') { line++; i++; if (depth > 0) { cur += ' '; continue; } push(); atStart = true; continue; }
    if (ch === ';' && depth === 0) { push(); start = line; i++; continue; }
    cur += ch; i++;
  }
  push();
  return out;
}
// 머리줄의 첫 바깥 ':' 로 나누기 → [머리, 같은 줄 나머지] (없으면 null)
function pyColon(t) {
  let d = 0, q = null;
  for (let i = 0; i < t.length; i++) {
    const ch = t[i];
    if (q) { if (ch === '\\') i++; else if (ch === q) q = null; continue; }
    if (ch === '"' || ch === "'") q = ch;
    else if ('([{'.includes(ch)) d++;
    else if (')]}'.includes(ch)) d--;
    else if (ch === ':' && d === 0 && t[i + 1] !== '=') return [t.slice(0, i).trim(), t.slice(i + 1).trim()];
  }
  return null;
}
function pySimple(t, line) {
  if (/^return\b/.test(t)) return simple('ret', line, t);
  if (/^break$/.test(t)) return simple('brk', line, t);
  if (/^continue$/.test(t)) return simple('cont', line, t);
  if (/\b(print|input)\s*\(/.test(t)) return simple('io', line, t);
  return simple('do', line, t);
}
function parsePy(code) {
  const L = pyLines(code), funcs = [];
  let i = 0, err = null;
  const body = (s, ind, rest) => {
    if (rest) return pyStmt({ line: s.line, text: rest }, ind);
    if (i < L.length && L[i].indent > ind) return block(L[i].indent);
    err ??= { line: s.line, why: '이 줄 아래에 들여 쓴 줄이 있어야 해요' };
    return [];
  };
  function block(ind) {
    const out = [];
    while (i < L.length && !err) {
      const s = L[i];
      if (s.indent < ind) break;
      if (s.indent > ind) { err = { line: s.line, why: '들여쓰기가 맞지 않아요' }; break; }
      i++; out.push(...pyStmt(s, ind));
    }
    return out;
  }
  function pyStmt(s, ind) {
    const t = s.text, kw = (t.match(/^(if|elif|else|for|while|def|async\s+def|class|try|except|finally|with|match|case)\b/) || [])[1];
    const cut = kw && pyColon(t);
    if (!cut) return pySimple(t, s.line);
    const [h, rest] = cut;
    if (kw === 'if') {
      const node = { k: 'if', line: s.line, cond: h.slice(2).trim() + ' ?', then: body(s, ind, rest), els: [] };
      let tail = node;
      while (i < L.length && L[i].indent === ind && /^(elif|else)\b/.test(L[i].text) && !err) {
        const e = L[i]; i++;
        const c2 = pyColon(e.text) || [e.text, ''];
        if (/^elif\b/.test(e.text)) { const n = { k: 'if', line: e.line, cond: c2[0].slice(4).trim() + ' ?', then: body(e, ind, c2[1]), els: [] }; tail.els = [n]; tail = n; }
        else { tail.els = body(e, ind, c2[1]); break; }
      }
      return [node];
    }
    if (kw === 'for' || kw === 'while') {
      const m = kw === 'for' && h.match(/^for\s+(.+?)\s+in\s+(.+)$/);
      const n = { k: 'loop', line: s.line, text: m ? forText(m[1], m[2]) : [h.replace(/^while\s*/, '') + ' ?'], out: m ? '다 꺼냈으면' : '아니오', body: body(s, ind, rest) };
      if (i < L.length && L[i].indent === ind && /^else\s*:/.test(L[i].text)) { const e = L[i++]; n.after = body(e, ind, pyColon(e.text)[1]); }
      return [n, ...(n.after || [])];
    }
    if (/def$/.test(kw)) { const b = body(s, ind, rest); funcs.push({ name: h.replace(/^(async\s+)?def\s+/, ''), line: s.line, body: b }); return []; }
    if (kw === 'class') { body(s, ind, rest); return simple('do', s.line, h); }
    if (kw === 'try' || kw === 'finally' || kw === 'else') return body(s, ind, rest);
    if (kw === 'except') return [{ k: 'if', line: s.line, cond: '오류가 났나? (' + h + ')', then: body(s, ind, rest), els: [] }];
    return [...simple('do', s.line, h), ...body(s, ind, rest)];   // with·match 등
  }
  const main = block(0);
  if (!err && i < L.length) err = { line: L[i].line, why: '들여쓰기가 맞지 않아요' };
  return { main, funcs, err };
}

// ---------- C · R (중괄호 언어) ----------
// 토막: { } 와 문장. C 는 ; 로, R 은 줄바꿈(괄호 밖, 이어지는 연산자 없을 때)이나 ; 로 문장이 끝난다
function braceTokens(code, lang) {
  const toks = []; let cur = '', start = 1, line = 1, depth = 0, i = 0;
  const push = () => { const t = cur.replace(/\s+/g, ' ').trim(); if (t) toks.push({ t: 's', text: t, line: start }); cur = ''; };
  const blank = () => !cur.trim();
  while (i < code.length) {
    const ch = code[i];
    if (lang === 'c' && ch === '/' && code[i + 1] === '/') { while (i < code.length && code[i] !== '\n') i++; continue; }
    if (lang === 'c' && ch === '/' && code[i + 1] === '*') { i += 2; while (i < code.length && !(code[i] === '*' && code[i + 1] === '/')) { if (code[i] === '\n') line++; i++; } i += 2; continue; }
    if (lang === 'r' && ch === '#') { while (i < code.length && code[i] !== '\n') i++; continue; }
    if (lang === 'c' && ch === '#' && blank()) { while (i < code.length && code[i] !== '\n') { if (code[i] === '\\' && code[i + 1] === '\n') { line++; i++; } i++; } continue; }
    if (ch === '"' || ch === "'" || (lang === 'r' && ch === '`')) {
      if (blank()) start = line;
      let j = i + 1;
      while (j < code.length && code[j] !== ch) { if (code[j] === '\\') j++; if (code[j] === '\n') line++; j++; }
      cur += code.slice(i, j + 1); i = j + 1; continue;
    }
    if (blank() && !/\s/.test(ch)) start = line;
    if (ch === '(' || ch === '[') depth++;
    else if (ch === ')' || ch === ']') depth = Math.max(0, depth - 1);
    else if (ch === '{' && (depth > 0 || /(=|,|return)\s*$/.test(cur))) depth++;      // 배열 처음값 {1, 2}
    else if (ch === '}' && depth > 0) depth--;
    else if (depth === 0 && (ch === '{' || ch === '}')) { push(); toks.push({ t: ch, line }); i++; continue; }
    if (depth === 0 && ch === ';') { push(); i++; continue; }
    if (ch === '\r') { i++; continue; }
    if (ch === '\n') {
      line++; i++;
      if (lang === 'r' && depth === 0 && !/([-+*/^&|,=<>~!]|%[^%\s]*%|<-|else)\s*$/.test(cur.trim())) push(); else cur += ' ';
      continue;
    }
    cur += ch; i++;
  }
  push();
  return toks;
}
const C_IO = /\b(printf|puts|putchar|scanf|getchar|fgets|gets)\s*\(/, R_IO = /\b(print|cat|message|readline|readLines|scan|writeLines)\s*\(/;
const C_KW = /^(if|for|while|switch|return|do|else|sizeof)\b/;
function parseBrace(code, lang) {
  const toks = braceTokens(code, lang), funcs = [];
  let i = 0, err = null, cMain = null;
  const IO = lang === 'c' ? C_IO : R_IO;
  function block() {
    const out = [];
    while (i < toks.length) {
      if (toks[i].t === '}') { i++; return out; }
      out.push(...stmt());
    }
    err ??= { line: toks.at(-1)?.line || 1, why: '닫는 } 가 모자라요' };
    return out;
  }
  function stmt() {
    const t = toks[i++];
    if (!t) return [];
    if (t.t === '{') return block();
    if (t.t === '}') { err ??= { line: t.line, why: '여는 { 없이 } 가 나왔어요' }; return []; }
    return from(t.text, t.line);
  }
  const from = (text, line) => text ? one(text, line) : stmt();
  function one(text, line) {
    let h, m;
    if ((h = head(text, 'if'))) {
      const n = { k: 'if', line, cond: h.cond + ' ?', then: from(h.rest, line), els: [] };
      const nx = toks[i];
      if (nx && nx.t === 's' && /^else\b/.test(nx.text)) { i++; n.els = from(nx.text.slice(4).trim(), nx.line); }
      return [n];
    }
    if ((h = head(text, 'for'))) {
      if (lang === 'r') { m = h.cond.match(/^(.+?)\s+in\s+(.+)$/); return [{ k: 'loop', line, text: m ? forText(m[1], m[2]) : [h.cond + ' ?'], out: m ? '다 꺼냈으면' : '아니오', body: from(h.rest, line) }]; }
      const [init = '', cond = '', step = ''] = splitTop(h.cond, ';').map(s => s.trim());
      const note = [init && '처음 ' + init, step && '매번 끝에 ' + step].filter(Boolean).join(' · ');
      return [{ k: 'loop', line, text: [(cond || '계속') + ' ?'], note, out: '아니오', body: from(h.rest, line) }];
    }
    if ((h = head(text, 'while'))) return [{ k: 'loop', line, text: [h.cond + ' ?'], out: '아니오', body: from(h.rest, line) }];
    if (/^do\b/.test(text) && lang === 'c') {
      const body = from(text.slice(2).trim(), line), nx = toks[i];
      let cond = '계속';
      if (nx && nx.t === 's' && (h = head(nx.text, 'while'))) { i++; cond = h.cond; }
      return [{ k: 'loop', line, text: [cond + ' ?'], note: '먼저 한 번 하고 물어요', out: '아니오', body }];
    }
    if (/^repeat\b/.test(text) && lang === 'r') return [{ k: 'loop', line, text: ['계속 반복'], out: 'break 로 나가면', body: from(text.slice(6).trim(), line) }];
    if ((h = head(text, 'switch'))) { from(h.rest, line); return simple('do', line, `switch (${h.cond}) — 값에 따라 갈래`); }
    if (/^return\b/.test(text) || (lang === 'r' && /^return\s*\(/.test(text))) return simple('ret', line, text);
    if (/^break$/.test(text)) return simple('brk', line, text);
    if (/^(continue|next)$/.test(text)) return simple('cont', line, text);
    if (lang === 'r' && (m = text.match(/^([\w.]+)\s*(?:<-|=)\s*function\s*\(/))) {
      const open = text.indexOf('(', text.indexOf('function')), close = closeAt(text, open);
      const body = from(text.slice(close + 1).trim(), line);
      funcs.push({ name: `${m[1]}(${text.slice(open + 1, close)})`, line, body });
      return [];
    }
    return simple(IO.test(text) ? 'io' : 'do', line, text);
  }
  // C: 맨 바깥은 함수 정의·전역 선언이 줄지어 있다. main 의 몸이 본 순서도
  if (lang === 'c') {
    const top = [];
    while (i < toks.length && !err) {
      const t = toks[i];
      if (t.t === 's' && toks[i + 1]?.t === '{') {
        const m = t.text.match(/^[A-Za-z_][\w\s*]*?\b([A-Za-z_]\w*)\s*\(([^)]*)\)$/);
        if (m && !C_KW.test(t.text)) { i += 2; const body = block(); if (m[1] === 'main') cMain = { line: t.line, body }; else funcs.push({ name: `${m[1]}(${m[2].trim()})`, line: t.line, body }); continue; }
        if (/^(struct|union|enum|typedef)\b/.test(t.text)) { i += 2; block(); continue; }
      }
      if (t.t === 's' && /\)\s*$/.test(t.text) && /^[A-Za-z_][\w\s*]*\b[A-Za-z_]\w*\s*\(/.test(t.text) && !C_KW.test(t.text) && !/=/.test(t.text)) { i++; continue; } // 함수 원형
      top.push(...stmt());
    }
    return { main: cMain ? cMain.body : top, globals: cMain ? top : [], funcs, err };
  }
  const main = [];
  while (i < toks.length && !err) main.push(...stmt());
  return { main, funcs, err };
}

// ---------- MATLAB ----------
function matLines(code) {
  const out = [];
  code.split('\n').forEach((raw, n) => {
    let s = '', q = false;
    for (let i = 0; i < raw.length; i++) {
      const ch = raw[i];
      if (q) { s += ch; if (ch === q) q = false; continue; }
      if (ch === '%') break;
      if (ch === '"' || (ch === "'" && !/[\w)\].']$/.test(s))) q = ch;
      s += ch;
    }
    for (const part of splitTop(s, ';')) { const t = part.replace(/\s+/g, ' ').trim(); if (t) out.push({ line: n + 1, text: t.replace(/,\s*$/, '') }); }
  });
  return out;
}
function parseMat(code) {
  const L = matLines(code), funcs = [];
  let i = 0, err = null;
  const IO = /\b(disp|fprintf|printf|input|display)\s*\(/;
  function block(stop) {
    const out = [];
    while (i < L.length) { if (stop.test(L[i].text)) return out; out.push(...stmt(L[i++])); }
    return out;
  }
  const end = s => { if (i < L.length && /^end\b/.test(L[i].text)) i++; else err ??= { line: s.line, why: '짝이 되는 end 가 없어요' }; };
  function stmt(s) {
    const t = s.text; let m;
    if ((m = t.match(/^if\s*(.+)$/))) {
      const node = { k: 'if', line: s.line, cond: m[1].replace(/,$/, '') + ' ?', then: block(/^(elseif|else|end)\b/), els: [] };
      let tail = node;
      while (i < L.length && /^elseif\b/.test(L[i].text)) { const e = L[i++]; const n = { k: 'if', line: e.line, cond: e.text.slice(6).trim() + ' ?', then: block(/^(elseif|else|end)\b/), els: [] }; tail.els = [n]; tail = n; }
      if (i < L.length && /^else\b/.test(L[i].text)) { i++; tail.els = block(/^end\b/); }
      end(s); return [node];
    }
    if ((m = t.match(/^for\s*\(\s*(\w+)\s*=\s*(.+)\)$/) || t.match(/^for\s+(\w+)\s*=\s*(.+)$/))) { const n = { k: 'loop', line: s.line, text: forText(m[1], m[2]), out: '다 꺼냈으면', body: block(/^end\b/) }; end(s); return [n]; }
    if ((m = t.match(/^while\s*(.+)$/))) { const n = { k: 'loop', line: s.line, text: [m[1] + ' ?'], out: '아니오', body: block(/^end\b/) }; end(s); return [n]; }
    if ((m = t.match(/^function\s+(?:\[?[\w,\s]*\]?\s*=\s*)?(\w+\s*(\([^)]*\))?)/))) {
      const body = block(/^(end|function)\b/); if (i < L.length && /^end\b/.test(L[i].text)) i++;
      funcs.push({ name: m[1], line: s.line, body }); return [];
    }
    if (/^switch\b/.test(t)) { block(/^end\b/); end(s); return simple('do', s.line, t + ' — 값에 따라 갈래'); }
    if (/^try\b/.test(t)) { const b = block(/^(catch|end)\b/); if (i < L.length && /^catch\b/.test(L[i].text)) { i++; block(/^end\b/); } end(s); return b; }
    if (/^end\b/.test(t)) { err ??= { line: s.line, why: '짝 없는 end 예요' }; return []; }
    if (/^return\b/.test(t)) return simple('ret', s.line, t);
    if (/^break\b/.test(t)) return simple('brk', s.line, t);
    if (/^continue\b/.test(t)) return simple('cont', s.line, t);
    return simple(IO.test(t) ? 'io' : 'do', s.line, t);
  }
  const main = [];
  while (i < L.length) main.push(...stmt(L[i++]));
  return { main, funcs, err };
}

const PARSERS = { py: parsePy, r: c => parseBrace(c, 'r'), c: c => parseBrace(c, 'c'), m: parseMat };
export function parseFlow(code, lang) {
  try { return (PARSERS[lang] || parsePy)(code || ''); }
  catch { return { main: [], funcs: [], err: { line: 1, why: '이 코드는 아직 그릴 수 없어요' } }; }
}

// 이어지는 계산 상자를 하나로 묶기(긴 코드만)
function countNodes(list) { return list.reduce((s, n) => s + 1 + countNodes(n.then || []) + countNodes(n.els || []) + countNodes(n.body || []), 0); }
function merge(list) {
  const out = [];
  for (const n of list) {
    if (n.then) { n.then = merge(n.then); n.els = merge(n.els); }
    if (n.body) n.body = merge(n.body);
    const prev = out.at(-1);
    if (n.k === 'do' && prev?.k === 'do') { prev.lines.push(...n.lines); prev.more = (prev.more || 0) + 1; }
    else out.push(n.k === 'do' ? { ...n, lines: [...n.lines] } : n);
  }
  return out;
}

// ---------- 그리기 ----------
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const clip = s => s.length > CLIP ? s.slice(0, CLIP - 1) + '…' : s;
const tw = (s, px = 13) => [...s].reduce((w, ch) => w + (ch.charCodeAt(0) > 0x2e80 ? px : px * 0.6), 0);
const GAP = 24, BH = 32;
const JUMP = { ret: '⇒ 끝으로', brk: '⇒ 반복 밖으로', cont: '⇒ 반복 처음으로' };

// 지나간 횟수(흔적). S.h = { 줄: 횟수 } 이면 흔적을 칠한다
const cnt = (S, L) => S.h?.[L] || 0;
const first = n => n.lines ? n.lines[0] : n.line;
// 이 마디에 "위에서 들어온" 횟수. 반복 머리 줄은 돌 때마다 다시 세므로 몸통 횟수를 뺀다
function entry(S, n) {
  if (!n) return 0;
  const c = cnt(S, first(n));
  if (n.k !== 'loop') return c;
  return Math.max(c - iters(S, n), c > 0 ? 1 : 0);
}
const iters = (S, n) => n.body.length ? entry(S, n.body[0]) : Math.max(0, cnt(S, n.line) - 1);
const heat = (S, n) => !S.h || n === undefined ? '' : n === 0 ? ' cold' : n >= 2 ? ' hot' : ' warm';
function badge(S, x, y, n) {
  if (!S.h || n === undefined) return;
  const t = '×' + n, w = Math.max(24, tw(t, 11) + 10);
  S.push(`<g class="cnt${n ? '' : ' zero'}"><rect x="${x - w / 2}" y="${y - 8}" width="${w}" height="16" rx="8"/><text x="${x}" y="${y}">${t}</text></g>`);
}

const plusAt = (S, x, y, list, j) => S.push(`<g class="plus" data-slot="${list.$id}:${j}"><title>여기에 상자 넣기</title><circle cx="${x}" cy="${y}" r="8"/><text x="${x}" y="${y}">+</text></g>`);
function layout(list, S) {
  if (S.plus && !list.length) return { L: 14, R: 14, H: 24, empty: false, dead: false, draw(cx, y) { S.line(`M${cx} ${y}V${y + 24}`); plusAt(S, cx, y + 12, list, 0); } };
  const parts = list.map(n => n.k === 'if' ? ifLay(n, S) : n.k === 'loop' ? loopLay(n, S) : boxLay(n, S));
  let L = 0, R = 0, H = 0;
  parts.forEach((p, j) => { L = Math.max(L, p.L); R = Math.max(R, p.R); H += p.H + (j ? GAP : 0); });
  return {
    L, R, H, empty: !parts.length, dead: parts.length ? parts.at(-1).dead : false,
    draw(cx, y) {
      let yy = y;
      parts.forEach((p, j) => {
        if (j) { if (!parts[j - 1].dead) S.arrow(cx, yy, cx, yy + GAP, entry(S, list[j])); yy += GAP; }
        p.draw(cx, yy); yy += p.H;
      });
      if (S.plus) { plusAt(S, cx, y - 12, list, 0); for (let j = 1; j < parts.length; j++) plusAt(S, cx, y + parts.slice(0, j).reduce((h, p) => h + p.H + GAP, 0) - GAP / 2, list, j); plusAt(S, cx, y + this.H + 12, list, parts.length); }
    }
  };
}
function boxLay(n, S) {
  const jump = JUMP[n.k] && !n.last ? JUMP[n.k] : '';
  const text = clip(n.text) + (n.more ? `  (+${n.more}줄)` : ''), w = Math.max(96, tw(text) + 30 + (jump ? tw(jump, 12) + 10 : 0));
  const cls = n.k === 'io' ? 'io' : JUMP[n.k] ? 'jump' : 'do';
  return {
    L: w / 2, R: w / 2, H: BH, dead: Boolean(jump),
    draw(cx, y) {
      const c = cnt(S, first(n));
      if (S.h && !c) S.cold.push(first(n));
      S.geo.push({ lines: n.lines, kind: cls, x: cx, y: y + BH / 2, w, h: BH, text });
      S.push(`<g class="fn ${cls}${S.h && !c ? ' cold' : ''}" data-lines="${n.lines.join(' ')}"><title>${n.lines.length > 1 ? n.lines[0] + '~' + n.lines.at(-1) : n.line}번째 줄</title><rect x="${cx - w / 2}" y="${y}" width="${w}" height="${BH}" rx="${cls === 'jump' ? 16 : 6}"/>`
        + (jump ? `<text x="${cx - w / 2 + 15}" y="${y + BH / 2}" class="l">${esc(text)}</text><text x="${cx + w / 2 - 12}" y="${y + BH / 2}" class="j">${jump}</text>` : `<text x="${cx}" y="${y + BH / 2}">${esc(text)}</text>`) + '</g>');
      badge(S, cx + w / 2 - 6, y, S.h ? c : undefined);
    }
  };
}
function diamond(lines, note) {
  const ws = lines.map(s => tw(clip(s))), nw = note ? tw(clip(note), 11) : 0;
  const w = Math.max(130, Math.max(...ws, nw) * 1.25 + 56), h = lines.length > 1 || note ? 66 : 52;
  return { w, h, lines: lines.map(clip), note: note && clip(note) };
}
function drawDiamond(S, n, d, cx, y) {
  const mid = y + d.h / 2, rows = [...d.lines.map(s => [s, '']), ...(d.note ? [[d.note, 's']] : [])], top = mid - (rows.length - 1) * 8;
  const c = cnt(S, n.line);
  if (S.h && !c) S.cold.push(n.line);
  S.geo.push({ lines: [n.line], kind: n.k === 'loop' ? 'loop' : 'ask', x: cx, y: mid, w: d.w, h: d.h, text: d.lines.join(' ') });
  S.push(`<g class="fn ask${S.h && !c ? ' cold' : ''}" data-lines="${n.line}"><title>${n.line}번째 줄</title><polygon points="${cx},${y} ${cx + d.w / 2},${mid} ${cx},${y + d.h} ${cx - d.w / 2},${mid}"/>`
    + rows.map(([s, k], j) => `<text x="${cx}" y="${top + j * 16}"${k ? ` class="${k}"` : ''}>${esc(s)}</text>`).join('') + '</g>');
}
function ifLay(n, S) {
  const d = diamond([n.cond]), T = layout(n.then, S), E = layout(n.els, S), hasE = !E.empty;
  const tOff = -Math.max(d.w / 2, T.R + 16), eOff = hasE ? Math.max(d.w / 2, E.L + 16) : d.w / 2 + 18;
  const pg = S.plus ? 6 : 0, bh = Math.max(T.H, E.H), H = d.h + 20 + bh + 20 + pg, lw = S.h ? 36 : 0;
  return {
    L: Math.max(d.w / 2 + 24 + lw, -tOff + T.L), R: Math.max(d.w / 2 + 40 + lw, eOff + (hasE ? E.R : 6)), H, dead: T.dead && hasE && E.dead,
    draw(cx, y) {
      const mid = y + d.h / 2, yb = y + d.h + 20, my = yb + bh + 20 + pg, tx = cx + tOff, ex = cx + eOff;
      const all = cnt(S, n.line), yes = S.h ? Math.min(all, n.then.length ? entry(S, n.then[0]) : all - (n.els.length ? entry(S, n.els[0]) : 0)) : undefined, no = S.h ? Math.max(0, all - yes) : undefined;
      drawDiamond(S, n, d, cx, y);
      S.label(cx - d.w / 2 - 4, mid - 7, S.h ? `예 ${yes}번` : '예', 'end');
      S.label(cx + d.w / 2 + 4, mid - 7, S.h ? `아니오 ${no}번` : '아니오', 'start');
      if (T.empty) S.line(`M${cx - d.w / 2} ${mid}H${tx}V${my}H${cx}`, yes);
      else { S.arrowPath(`M${cx - d.w / 2} ${mid}H${tx}V${yb}`, '', yes); T.draw(tx, yb); if (!T.dead) S.line(`M${tx} ${yb + T.H}V${my}H${cx}`, yes); }
      if (!hasE) S.line(`M${cx + d.w / 2} ${mid}H${ex}V${my}H${cx}`, no);
      else { S.arrowPath(`M${cx + d.w / 2} ${mid}H${ex}V${yb}`, '', no); E.draw(ex, yb); if (!E.dead) S.line(`M${ex} ${yb + E.H}V${my}H${cx}`, no); }
      badge(S, cx + d.w / 4 + 6, y + 6, S.h ? all : undefined);
    }
  };
}
function loopLay(n, S) {
  const d = diamond(n.text, n.note), B = layout(n.body, S);
  const inL = Math.max(d.w / 2, B.L) + 26, inR = Math.max(d.w / 2, B.R) + 26;
  const pg = S.plus ? 10 : 0, H = d.h + 20 + pg + B.H + 16 + pg + 16;
  return {
    L: inL + 20, R: Math.max(inR + 6, d.w / 2 + tw(n.out, 12) + 10), H, dead: false,
    draw(cx, y) {
      const mid = y + d.h / 2, yb = y + d.h + 20 + pg, by = yb + B.H + 16 + pg, ey = by + 16;
      const it = S.h ? iters(S, n) : undefined, out = S.h ? entry(S, n) : undefined;
      drawDiamond(S, n, d, cx, y);
      if (B.empty) S.arrowPath(`M${cx} ${y + d.h}V${by}H${cx - inL}V${mid}H${cx - d.w / 2}`, 'back', it);
      else {
        S.arrow(cx, y + d.h, cx, yb, it); S.label(cx + 6, y + d.h + 11, '예', 'start'); B.draw(cx, yb);
        if (!B.dead) S.arrowPath(`M${cx} ${yb + B.H}V${by}H${cx - inL}V${mid}H${cx - d.w / 2}`, 'back', it);
      }
      const say = S.h ? `↺ ${it}번 돌았어요` : '↺ 다시 위로';
      S.label(cx - inL - 11, (mid + by) / 2, say, 'middle', `rotate(-90 ${cx - inL - 11} ${(mid + by) / 2})`, 'loop');
      S.line(`M${cx + d.w / 2} ${mid}H${cx + inR}V${ey}H${cx}`, out);
      S.label(cx + d.w / 2 + 4, mid - 7, n.out, 'start');
    }
  };
}
function oval(S, cx, y, text, cls, data) {
  const w = Math.max(84, tw(text) + 36);
  S.geo.push({ lines: [], kind: cls === 'stop' ? 'stop' : 'start', x: cx, y: y + 17, w, h: 34, text });
  S.push(`<g class="fn end ${cls}" ${data}><ellipse cx="${cx}" cy="${y + 17}" rx="${w / 2}" ry="17"/><text x="${cx}" y="${y + 17}">${esc(text)}</text></g>`);
  return w;
}
function chart(list, title, startText, endText, key, h, plus = false) {
  const S = [], st = (...a) => S.push(...a);
  const api = {
    h, plus, cold: [], geo: [], paths: [], push: st,
    line: (d, n) => { api.paths.push({ d, n }); st(`<path class="ln${heat(api, n)}" d="${d}"/>`); },
    arrowPath: (d, c = '', n) => { api.paths.push({ d, n, back: c === 'back' }); st(`<path class="ln ${c}${heat(api, n)}" marker-end="url(#fa)" d="${d}"/>`); },
    arrow: (x1, y1, x2, y2, n) => api.arrowPath(`M${x1} ${y1}V${y2}`, '', n),
    label: (x, y, t, anchor, tr = '', c = '') => st(`<text class="lb ${c}" x="${x}" y="${y}" text-anchor="${anchor}"${tr ? ` transform="${tr}"` : ''}>${esc(t)}</text>`)
  };
  if (list.length && JUMP[list.at(-1).k] === JUMP.ret) list.at(-1).last = true;   // 마지막 return 은 그냥 끝으로 이어진다
  const B = layout(list, api), ow = Math.max(tw(startText), tw(endText)) / 2 + 30;
  const L = Math.max(B.L, ow) + 18, R = Math.max(B.R, ow) + 18, top = title ? 30 : 6;
  const W = L + R, cx = L;
  const startN = h ? (list.length ? entry(api, list[0]) : 1) : undefined;
  const endN = h ? (!list.length ? startN : list.at(-1).k === 'loop' || list.at(-1).k === 'if' ? entry(api, list.at(-1)) : cnt(api, first(list.at(-1)))) : undefined;
  if (title) st(`<text class="tt" x="${cx}" y="14">${esc(title)}</text>`);
  oval(api, cx, top, startText, 'start', '');
  let y = top + 34;
  if (plus) { api.arrow(cx, y, cx, y + GAP + 8, startN); y += 8; }
  else api.arrow(cx, y, cx, y + GAP, startN);
  y += GAP;
  if (!B.empty) { B.draw(cx, y); y += B.H; if (!B.dead) api.arrow(cx, y, cx, y + GAP, endN); y += GAP; }
  oval(api, cx, y, endText, 'stop', `data-end="${key}"`);
  return { W, H: y + 34 + 8, body: S.join(''), cold: api.cold, geo: api.geo, paths: api.paths };
}

export const FLOW_STYLE = `
.flow-svg .fn rect,.flow-svg .fn polygon,.flow-svg .fn ellipse{fill:#f4f7fa;stroke:#2f6db5;stroke-width:2}
.flow-svg .fn.io rect{fill:#e9f7ef;stroke:#2f8a5f}
.flow-svg .fn.ask polygon{fill:#fff6e6;stroke:#c27a2c}
.flow-svg .fn.jump rect{fill:#fdf0f0;stroke:#b5473b;stroke-dasharray:5 3}
.flow-svg .fn.end ellipse{fill:#1b3a6e;stroke:#1b3a6e}
.flow-svg .fn text{font:13px Consolas,'Malgun Gothic',monospace;fill:#1d3046;text-anchor:middle;dominant-baseline:central}
.flow-svg .fn text.l{text-anchor:start}.flow-svg .fn text.j{text-anchor:end;font-size:12px;fill:#b5473b;font-weight:700}
.flow-svg .fn text.s{font-size:11px;fill:#6a7d90}
.flow-svg .fn.end text{fill:#fff;font-weight:700}
.flow-svg .fn.cold rect,.flow-svg .fn.cold polygon{fill:#eef0f2;stroke:#b8c2cc;stroke-dasharray:4 3}.flow-svg .fn.cold text{fill:#9aa6b2}
.flow-svg .fn.on rect,.flow-svg .fn.on polygon,.flow-svg .fn.on ellipse{fill:#ffd59c;stroke:#e07b00;stroke-width:4;stroke-dasharray:none}
.flow-svg .ln{fill:none;stroke:#7d93ab;stroke-width:2}.flow-svg .ln.back{stroke:#5d8fd0}
.flow-svg .ln.warm{stroke:#e9a54a;stroke-width:3.5}.flow-svg .ln.hot{stroke:#e07b00;stroke-width:5}.flow-svg .ln.cold{stroke:#c9d2db;stroke-dasharray:4 4}
.flow-svg .cnt rect{fill:#e07b00}.flow-svg .cnt.zero rect{fill:#9aa6b2}.flow-svg .cnt text{font:800 11px 'Malgun Gothic',sans-serif;fill:#fff;text-anchor:middle;dominant-baseline:central}
.flow-svg .lb{font:700 12px 'Malgun Gothic',sans-serif;fill:#c27a2c;dominant-baseline:central}.flow-svg .lb.loop{fill:#2f6db5}
.flow-svg .tt{font:800 14px 'Malgun Gothic',sans-serif;fill:#142e59;text-anchor:middle}
.flow-svg .fn[data-lines]{cursor:pointer}
.flow-svg .ln{pointer-events:none}.flow-svg .plus{cursor:pointer}.flow-svg .plus circle{fill:#fff;stroke:#3f8a6e;stroke-width:2}.flow-svg .plus text{fill:#3f8a6e;font:800 14px sans-serif;text-anchor:middle;dominant-baseline:central}
.flow-svg .plus:hover circle,.flow-svg .plus.sel circle{fill:#3f8a6e}.flow-svg .plus:hover text,.flow-svg .plus.sel text{fill:#fff}
.flow-svg .fn.sel rect,.flow-svg .fn.sel polygon{stroke:#e07b00;stroke-width:4}`;

// 코드 → { svg, width, height, err, count, cold, geo }. 함수가 있으면 함수마다 작은 순서도를 옆에 놓는다.
// counts = { 줄: 지나간 횟수 } 를 주면 흔적을 칠하고, cold 에 한 번도 안 지나간 줄을 담는다.
// geo = 상자 자리(3D 길용) [{ lines, kind, x, y, w, h, text, chart }], paths = 화살표 [{ d, n, back, dx, dy }]
export function flowChart(code, lang, { mergeAt = FLOW_MERGE_AT, counts = null } = {}) {
  const p = parseFlow(code, lang);
  const lists = [p.main, ...p.funcs.map(f => f.body)];
  const count = lists.reduce((s, l) => s + countNodes(l), 0);
  if (count > MAX_NODES) return { svg: '', width: 0, height: 0, err: { line: 0, why: `상자가 ${count}개나 돼서 그리지 않았어요. 코드를 함수로 나누어 보세요.` }, count, cold: [], geo: [], paths: [] };
  if (count > mergeAt) { p.main = merge(p.main); p.funcs.forEach(f => { f.body = merge(f.body); }); }
  const many = p.funcs.length > 0;
  const charts = [chart(p.main, many ? '프로그램' : '', '시작', '끝', 'main', counts), ...p.funcs.map((f, j) => chart(f.body, `함수 ${f.name}`, `${f.name.replace(/\(.*$/, '')} 시작`, '돌아가기', 'f' + j, counts))];
  let x = 10; const W = charts.reduce((s, c) => s + c.W, 0) + 40 * (charts.length - 1) + 20, H = Math.max(...charts.map(c => c.H)) + 10;
  const geo = [], paths = [];
  const body = charts.map((c, j) => {
    c.geo.forEach(g => geo.push({ ...g, x: g.x + x, y: g.y + 6, chart: j }));
    c.paths.forEach(q => paths.push({ ...q, dx: x, dy: 6, chart: j }));
    const g = `<g transform="translate(${x} 6)">${c.body}</g>`; x += c.W + 40; return g;
  }).join('');
  const svg = `<svg class="flow-svg${counts ? ' heat' : ''}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Math.ceil(W)} ${Math.ceil(H)}" width="${Math.ceil(W)}" height="${Math.ceil(H)}" role="img" aria-label="순서도"><style>${FLOW_STYLE}</style>`
    + `<defs><marker id="fa" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M0 0L10 5L0 10z" fill="#7d93ab"/></marker></defs>${body}</svg>`;
  const cold = [...new Set(charts.flatMap(c => c.cold))].sort((a, b) => a - b);
  return { svg, width: Math.ceil(W), height: Math.ceil(H), err: p.err, count, cold, geo, paths };
}

// 설계도(순서도 8-3): 이미 만든 마디 목록(design.js 의 designToFlow)을 그린다. plus = ⊕ 넣을 자리도 그리기
export function designSvg(list, { plus = true } = {}) {
  const c = chart(list, '', '시작', '끝', 'main', null, plus), W = Math.ceil(c.W + 20), H = Math.ceil(c.H + 10);
  const svg = `<svg class="flow-svg design" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="설계도"><style>${FLOW_STYLE}</style>`
    + `<defs><marker id="fa" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M0 0L10 5L0 10z" fill="#7d93ab"/></marker></defs><g transform="translate(10 6)">${c.body}</g></svg>`;
  return { svg, width: W, height: H };
}
