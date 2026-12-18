// C 한 줄씩 보기용 작은 해석기. 보통 실행은 picoc 이 맡고, 이것은 줄마다 상태를 기록하는 데만 쓴다.
// 지원: int·char·double(float)·long, 배열(2차원까지), 글자 배열, 구조체, 함수, 포인터 기초(&·*·배열 넘기기),
//       if·else·for·while·do·switch·break·continue, printf·scanf·puts·putchar·getchar, string.h·ctype.h·math.h 의 자주 쓰는 함수.
// traceC(code, stdin, { limit }) → { ok, stdout, error, steps, meta, truncated, syntax? }
// 기록 한 칸 모양은 Python 일꾼과 같다: { line, func, depth, stack:[{func, vars}], globals, locals, out, cond?, back?, ret? }

const enc = new TextEncoder();
const TYPE_WORDS = new Set(['int', 'char', 'double', 'float', 'long', 'short', 'unsigned', 'signed', 'void', 'const', 'static', 'struct']);
const KEYWORDS = new Set(['if', 'else', 'while', 'for', 'do', 'return', 'break', 'continue', 'switch', 'case', 'default', 'sizeof']);
const KW_UNSUP = { goto: 'goto', union: 'union(공용체)', typedef: 'typedef(새 종류 이름 짓기)', enum: 'enum(열거형)' };
const FN_UNSUP = { malloc: 'malloc(메모리 빌리기)', calloc: 'calloc(메모리 빌리기)', realloc: 'realloc', free: 'free', rand: 'rand(무작위 수)', srand: 'srand(무작위 수)', time: 'time(시각)', fopen: '파일 열기', fgets: 'fgets', gets: 'gets', sprintf: 'sprintf', sscanf: 'sscanf', qsort: 'qsort' };
const OPS = ['...', '<<=', '>>=', '->', '++', '--', '<<', '>>', '<=', '>=', '==', '!=', '&&', '||', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=',
  '+', '-', '*', '/', '%', '<', '>', '=', '!', '&', '|', '^', '~', '?', ':', ';', ',', '.', '(', ')', '[', ']', '{', '}'];
const ASSIGN = new Set(['=', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '<<=', '>>=']);
const PREC = { '||': 1, '&&': 2, '|': 3, '^': 4, '&': 5, '==': 6, '!=': 6, '<': 7, '>': 7, '<=': 7, '>=': 7, '<<': 8, '>>': 8, '+': 9, '-': 9, '*': 10, '/': 10, '%': 10 };
const MAX_LINES = 5000;

class CErr extends Error {
  constructor(kind, msg, line = 0, col = 0) { super(msg); this.kind = kind; this.line = line; this.col = col; }
}
const SIG_LIMIT = { limit: true }, SIG_EXIT = { exit: true }, BRK = { brk: true }, CNT = { cnt: true };

const I = v => ({ t: 'i', v }), D = v => ({ t: 'd', v }), P = v => ({ t: 'p', v });
const sb = x => ((x & 255) << 24) >> 24; // 부호 있는 1바이트(char)
const short = (s, n) => (s.length <= n ? s : s.slice(0, n - 3) + '...');
const isAgg = T => T.dims.length > 0 || (!T.ptr && T.b === 'struct');
const truth = v => (v.t === 'p' ? v.v != null : v.t === 's' ? true : v.v !== 0);
const span = st => (st.k === 'block' ? (st.body.length ? [st.body[0].line, st.body[st.body.length - 1].end] : [st.line, st.end]) : [st.line, st.end]);
const utf8 = bytes => new TextDecoder().decode(Uint8Array.from(bytes));

function cstr(a, from) {
  const b = [];
  for (let i = from; i < a.length && a[i] !== 0 && a[i] !== undefined; i++) b.push(a[i] & 255);
  return utf8(b);
}
function fmtNum(v) {
  if (!Number.isFinite(v)) return String(v);
  if (Number.isInteger(v) && Math.abs(v) < 1e15) return v.toFixed(1);
  return String(Number(v.toPrecision(10)));
}
function scalarText(T, v) {
  if (T.b === 'double') return fmtNum(v);
  if (T.b === 'char') return v >= 32 && v < 127 ? `'${String.fromCharCode(v)}'` : String(v);
  return String(v);
}

// ---------- 글자 나누기 ----------
function lex(src, macros = new Map(), sub = false) {
  const toks = [];
  let i = 0, line = 1, ls = 0, lineStart = true;
  const fail = m => { throw new CErr('syntax', m, line, i - ls); };
  const readQuoted = q => {
    i++;
    const bytes = [];
    const simple = { n: 10, t: 9, r: 13, '\\': 92, "'": 39, '"': 34, a: 7, b: 8, f: 12, v: 11, '?': 63 };
    for (;;) {
      if (i >= src.length || src[i] === '\n') fail(q === '"' ? "'\"' expected" : "'\\'' expected");
      const ch = src[i];
      if (ch === q) { i++; return bytes; }
      if (ch === '\\') {
        const n = src[i + 1]; i += 2;
        if (n === 'x') { const m = /^[0-9a-fA-F]{1,2}/.exec(src.slice(i)); if (!m) fail('illegal character'); bytes.push(parseInt(m[0], 16)); i += m[0].length; }
        else if (/[0-7]/.test(n)) { const m = /^[0-7]{0,2}/.exec(src.slice(i)); bytes.push(parseInt(n + m[0], 8) & 255); i += m[0].length; }
        else if (n in simple) bytes.push(simple[n]);
        else bytes.push(n.charCodeAt(0) & 255);
      } else {
        const s = String.fromCodePoint(src.codePointAt(i));
        bytes.push(...enc.encode(s)); i += s.length;
      }
    }
  };
  while (i < src.length) {
    const c = src[i];
    if (c === '\n') { line++; i++; ls = i; lineStart = true; continue; }
    if (c === ' ' || c === '\t' || c === '\r' || c === '\f' || c === '\v') { i++; continue; }
    if (c === '/' && src[i + 1] === '/') { while (i < src.length && src[i] !== '\n') i++; continue; }
    if (c === '/' && src[i + 1] === '*') {
      const e = src.indexOf('*/', i + 2), stop = e < 0 ? src.length : e + 2;
      for (; i < stop; i++) if (src[i] === '\n') { line++; ls = i + 1; }
      continue;
    }
    if (c === '#' && lineStart && !sub) {
      let e = src.indexOf('\n', i); if (e < 0) e = src.length;
      const text = src.slice(i + 1, e).replace(/\/\/.*$/, '').trim();
      const m = /^(\w+)\s*([\s\S]*)$/.exec(text) || [];
      if (m[1] === 'define') {
        const d = /^([A-Za-z_]\w*)(\(?)\s*([\s\S]*)$/.exec(m[2]);
        if (!d) fail('#define 모양이 이상해요');
        if (d[2]) throw new CErr('unsupported', '괄호가 있는 #define(매크로 함수)', line);
        macros.set(d[1], lex(d[3], macros, true));
      } else if (m[1] !== 'include') throw new CErr('unsupported', '#' + (m[1] || ''), line);
      i = e; continue;
    }
    lineStart = false;
    const col = i - ls, pos = i;
    if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(src[i + 1] || ''))) {
      const m = /^(?:0[xX][0-9a-fA-F]+[uUlL]*|(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?[uUlLfF]*)/.exec(src.slice(i));
      const s = m[0]; i += s.length;
      let v, d = false;
      if (/^0[xX]/.test(s)) v = parseInt(s.replace(/[uUlL]+$/, ''), 16);
      else {
        const body = s.replace(/[uUlLfF]+$/, '');
        d = /[.eE]/.test(body) || /[fF]$/.test(s);
        v = d ? parseFloat(body) : body.length > 1 && body[0] === '0' ? parseInt(body, 8) : parseInt(body, 10);
      }
      toks.push({ t: 'num', v, d, line, col, pos, end: i });
      continue;
    }
    if (/[A-Za-z_]/.test(c)) {
      const m = /^\w+/.exec(src.slice(i)); i += m[0].length;
      const name = m[0];
      if (KW_UNSUP[name]) throw new CErr('unsupported', KW_UNSUP[name], line);
      if (macros.has(name)) {
        macros.get(name).forEach((t, j) => toks.push({ ...t, line, col, pos: j ? i : pos, end: i }));
        continue;
      }
      toks.push({ t: 'id', v: name, line, col, pos, end: i });
      continue;
    }
    if (c === '"') { const v = readQuoted('"'); toks.push({ t: 'str', v, line, col, pos, end: i }); continue; }
    if (c === "'") {
      const v = readQuoted("'");
      if (v.length !== 1) throw new CErr('unsupported', "작은따옴표 안에 한 글자(영문·숫자·기호)가 아닌 것", line);
      toks.push({ t: 'chr', v: sb(v[0]), line, col, pos, end: i });
      continue;
    }
    const op = OPS.find(o => src.startsWith(o, i));
    if (!op) fail('illegal character');
    i += op.length;
    toks.push({ t: 'op', v: op, line, col, pos, end: i });
  }
  if (!sub) toks.push({ t: 'eof', v: '', line, col: i - ls, pos: i, end: i });
  return toks;
}

// ---------- 문장 읽기 ----------
class Parser {
  constructor(toks, src) {
    this.t = toks; this.i = 0; this.src = src; this.lines = src.split('\n');
    this.structs = new Map(); this.funcs = new Map(); this.globals = [];
    this.meta = { conds: {}, loops: [], lang: 'c' };
  }
  get p() { return this.t[this.i]; }
  get last() { return this.t[this.i - 1]; }
  peek(o = 0) { return this.t[Math.min(this.i + o, this.t.length - 1)]; }
  is(v, o = 0) { const k = this.peek(o); return (k.t === 'op' || k.t === 'id') && k.v === v; }
  next() { return this.t[this.i++]; }
  fail(m, tok = this.p) { throw new CErr('syntax', m, tok.line, tok.col); }
  expect(v) { if (!this.is(v)) this.fail(`'${v}' expected`); return this.next(); }
  isType(o = 0) { const k = this.peek(o); return k.t === 'id' && TYPE_WORDS.has(k.v); }
  ident() {
    const k = this.p;
    if (k.t !== 'id' || TYPE_WORDS.has(k.v) || KEYWORDS.has(k.v)) this.fail('identifier expected');
    this.i++; return k.v;
  }

  program() {
    while (this.p.t !== 'eof') {
      if (this.is(';')) { this.i++; continue; }
      const base = this.baseType();
      if (this.is(';')) { this.i++; continue; } // 구조체 모양만 만든 줄
      const d = this.declarator(base);
      if (this.is('(')) { this.funcDef(d); continue; }
      const items = [this.declRest(d)];
      while (this.is(',')) { this.i++; items.push(this.declRest(this.declarator(base))); }
      this.expect(';');
      this.globals.push(...items);
    }
  }

  baseType() {
    let b = null, s = null, long = 0;
    if (!this.isType()) this.fail('type expected');
    while (this.isType()) {
      const w = this.next().v;
      if (w === 'struct') {
        const k = this.p;
        let name = null;
        if (k.t === 'id' && !TYPE_WORDS.has(k.v) && !KEYWORDS.has(k.v)) { name = k.v; this.i++; }
        if (this.is('{')) this.structDef(name ||= '이름 없는 구조체 ' + this.structs.size);
        else if (!this.structs.has(name)) this.fail(`struct ${name} is undefined`);
        b = 'struct'; s = name;
      } else if (w === 'double' || w === 'float') b = 'double';
      else if (w === 'char') b = 'char';
      else if (w === 'void') b = 'void';
      else if (w === 'long') long++;
      else if (w === 'int' || w === 'short' || w === 'unsigned' || w === 'signed') { if (!b) b = 'int'; }
      // const·static 은 실행 모습을 바꾸지 않으니 넘긴다
    }
    if (!b) b = long ? 'long' : 'int';
    else if (b === 'int' && long) b = 'long';
    return { b, s, ptr: 0, dims: [] };
  }

  structDef(name) {
    this.expect('{');
    const fields = [];
    while (!this.is('}')) {
      if (this.p.t === 'eof') this.fail("'}' expected");
      const base = this.baseType();
      do { const d = this.declarator(base); fields.push({ name: d.name, T: d.T }); } while (this.is(',') && this.next());
      this.expect(';');
    }
    this.next();
    this.structs.set(name, fields);
  }

  declarator(base) {
    let ptr = 0;
    while (this.is('*')) { this.i++; ptr++; while (this.is('const')) this.i++; }
    const tok = this.p, name = this.ident(), dims = [];
    while (this.is('[')) {
      this.i++;
      if (this.is(']')) dims.push(null); else dims.push(this.constInt(this.expr()));
      this.expect(']');
    }
    return { name, tok, T: { ...base, ptr: base.ptr + ptr, dims } };
  }

  declRest(d) {
    let init = null;
    if (this.is('=')) { this.i++; init = this.initializer(); }
    return { name: d.name, T: d.T, init, line: d.tok.line };
  }
  initializer() {
    if (!this.is('{')) return this.assign();
    this.i++;
    const items = [];
    while (!this.is('}')) { items.push(this.initializer()); if (!this.is('}')) this.expect(','); }
    this.i++;
    return { k: 'list', items };
  }

  funcDef(d) {
    this.expect('(');
    const params = [];
    if (this.is('void') && this.is(')', 1)) this.i++;
    while (!this.is(')')) {
      if (this.is('...')) throw new CErr('unsupported', '개수가 정해지지 않은 매개변수(...)', this.p.line);
      const pb = this.baseType();
      const pd = this.is(',') || this.is(')') ? { name: null, T: pb } : this.declarator(pb);
      params.push({ name: pd.name, T: pd.T });
      if (!this.is(')')) this.expect(',');
    }
    this.next();
    if (this.is(';')) { this.i++; return; } // 미리 알리는 줄(원형)
    const body = this.block();
    if (this.funcs.has(d.name)) this.fail(`'${d.name}' is already defined`, d.tok);
    this.funcs.set(d.name, { name: d.name, T: d.T, params, body, line: d.tok.line });
  }

  block() {
    const open = this.expect('{'), body = [];
    while (!this.is('}')) {
      if (this.p.t === 'eof') this.fail("'}' expected");
      body.push(this.stmt());
    }
    const close = this.next();
    return { k: 'block', body, line: open.line, end: close.line };
  }

  cond() {
    const a = this.i, e = this.expr(), b = this.i;
    e.src = this.src.slice(this.t[a].pos, this.t[b - 1].end).replace(/\s+/g, ' ');
    e.toks = [a, b];
    return e;
  }

  stmt() {
    const tok = this.p, line = tok.line;
    const fin = s => { s.line ??= line; s.end = this.last.line; return s; };
    if (tok.t === 'id') {
      switch (tok.v) {
        case 'if': {
          this.i++; this.expect('('); const cond = this.cond(); this.expect(')');
          const then = this.stmt();
          let els = null;
          if (this.is('else')) { this.i++; els = this.stmt(); }
          const s = fin({ k: 'if', cond, then, else: els });
          const head = (this.lines[line - 1] || '').trim();
          this.meta.conds[line] = { src: cond.src, kind: /^\}?\s*else\s+if\b/.test(head) ? 'elif' : 'if', body: span(then), orelse: els ? span(els) : null, pure: true };
          return s;
        }
        case 'while': {
          this.i++; this.expect('('); const cond = this.cond(); this.expect(')');
          const body = this.stmt(), s = fin({ k: 'while', cond, body }), sp = span(body);
          this.meta.conds[line] = { src: cond.src, kind: 'while', body: sp, orelse: null, pure: true };
          this.meta.loops.push({ line, end: sp[1], kind: 'while', target: null, iter: null });
          return s;
        }
        case 'do': {
          this.i++; const body = this.stmt();
          const w = this.expect('while'); this.expect('('); const cond = this.cond(); this.expect(')'); this.expect(';');
          this.meta.conds[w.line] = { src: cond.src, kind: 'while', body: span(body), orelse: null, pure: true };
          return fin({ k: 'do', body, cond, wline: w.line });
        }
        case 'for': {
          this.i++; this.expect('(');
          let init = null, cond = null, incr = null;
          if (!this.is(';')) init = this.isType() ? this.decl() : { k: 'expr', e: this.expr() };
          this.expect(';');
          if (!this.is(';')) cond = this.cond();
          this.expect(';');
          if (!this.is(')')) incr = this.expr();
          this.expect(')');
          const body = this.stmt(), s = fin({ k: 'for', init, cond, incr, body }), sp = span(body);
          if (cond) this.meta.conds[line] = { src: cond.src, kind: 'while', body: sp, orelse: null, pure: true };
          this.meta.loops.push({ line, end: sp[1], kind: 'for', target: null, iter: null });
          return s;
        }
        case 'return': { this.i++; const e = this.is(';') ? null : this.expr(); this.expect(';'); return fin({ k: 'ret', e }); }
        case 'break': this.i++; this.expect(';'); return fin({ k: 'brk' });
        case 'continue': this.i++; this.expect(';'); return fin({ k: 'cnt' });
        case 'switch': {
          this.i++; this.expect('('); const e = this.expr(); this.expect(')'); this.expect('{');
          const body = [];
          while (!this.is('}')) {
            if (this.p.t === 'eof') this.fail("'}' expected");
            if (this.is('case')) { this.i++; const v = this.constInt(this.ternary()); this.expect(':'); body.push({ k: 'case', v }); }
            else if (this.is('default')) { this.i++; this.expect(':'); body.push({ k: 'case', def: true }); }
            else body.push(this.stmt());
          }
          this.i++;
          return fin({ k: 'switch', e, body });
        }
        case 'else': this.fail("'else' without 'if'"); break;
        case 'case': case 'default': this.fail("'case' outside switch"); break;
      }
    }
    if (this.is('{')) return this.block();
    if (this.is(';')) { this.i++; return { k: 'empty', line, end: line }; }
    if (this.isType()) { const s = this.decl(); this.expect(';'); return fin(s); }
    const e = this.expr(); this.expect(';');
    return fin({ k: 'expr', e });
  }

  decl() {
    const base = this.baseType();
    if (this.is(';')) return { k: 'empty' };
    const items = [this.declRest(this.declarator(base))];
    while (this.is(',')) { this.i++; items.push(this.declRest(this.declarator(base))); }
    return { k: 'decl', items };
  }

  constInt(e) {
    const f = x => {
      switch (x.k) {
        case 'num': return x.v;
        case 'un': { const v = f(x.a); return x.op === '-' ? -v : x.op === '+' ? v : x.op === '!' ? +!v : ~v; }
        case 'cast': return Math.trunc(f(x.a));
        case 'bin': {
          const a = f(x.a), b = f(x.b);
          const r = { '+': a + b, '-': a - b, '*': a * b, '/': b ? Math.trunc(a / b) : NaN, '%': b ? a % b : NaN, '<<': a << b, '>>': a >> b }[x.op];
          if (r !== undefined && !Number.isNaN(r)) return r;
        }
      }
      throw new CErr('unsupported', '변수 길이 배열(크기를 변수로 정한 배열)', x.line);
    };
    return Math.trunc(f(e));
  }

  // ---------- 식 ----------
  expr() {
    let e = this.assign();
    while (this.is(',')) { const t = this.next(); e = { k: 'comma', a: e, b: this.assign(), line: t.line }; }
    return e;
  }
  assign() {
    const a = this.ternary(), t = this.p;
    if (t.t === 'op' && ASSIGN.has(t.v)) { this.i++; return { k: 'asg', op: t.v, a, b: this.assign(), line: t.line }; }
    return a;
  }
  ternary() {
    const c = this.binary(1);
    if (!this.is('?')) return c;
    const t = this.next(), a = this.expr(); this.expect(':');
    return { k: 'tern', c, a, b: this.ternary(), line: t.line };
  }
  binary(min) {
    let a = this.unary();
    for (;;) {
      const t = this.p, pr = t.t === 'op' ? PREC[t.v] : undefined;
      if (!pr || pr < min) return a;
      this.i++;
      a = { k: 'bin', op: t.v, a, b: this.binary(pr + 1), line: t.line };
    }
  }
  typeName() {
    const T = this.baseType();
    while (this.is('*')) { this.i++; T.ptr++; }
    while (this.is('[')) { this.i++; T.dims.push(this.is(']') ? null : this.constInt(this.expr())); this.expect(']'); }
    return T;
  }
  unary() {
    const t = this.p;
    if (t.t === 'op') {
      if (t.v === '++' || t.v === '--') { this.i++; return { k: 'pre', op: t.v, a: this.unary(), line: t.line }; }
      if (t.v === '+' || t.v === '-' || t.v === '!' || t.v === '~') { this.i++; return { k: 'un', op: t.v, a: this.unary(), line: t.line }; }
      if (t.v === '&') { this.i++; return { k: 'addr', a: this.unary(), line: t.line }; }
      if (t.v === '*') { this.i++; return { k: 'deref', a: this.unary(), line: t.line }; }
      if (t.v === '(' && this.isType(1)) { this.i++; const T = this.typeName(); this.expect(')'); return { k: 'cast', T, a: this.unary(), line: t.line }; }
    }
    if (t.t === 'id' && t.v === 'sizeof') {
      this.i++;
      if (this.is('(') && this.isType(1)) { this.i++; const T = this.typeName(); this.expect(')'); return { k: 'sizeofT', T, line: t.line }; }
      return { k: 'sizeofE', a: this.unary(), line: t.line };
    }
    return this.postfix();
  }
  postfix() {
    let e = this.primary();
    for (;;) {
      const t = this.p;
      if (this.is('[')) { this.i++; const i = this.expr(); this.expect(']'); e = { k: 'idx', a: e, i, line: t.line }; }
      else if (this.is('(')) {
        if (e.k !== 'id') throw new CErr('unsupported', '함수 포인터', t.line);
        this.i++;
        const args = [];
        while (!this.is(')')) { if (this.p.t === 'eof') this.fail("')' expected"); args.push(this.assign()); if (!this.is(')')) this.expect(','); }
        this.i++;
        e = { k: 'call', f: e.name, args, line: e.line };
      } else if (this.is('.') || this.is('->')) { this.i++; e = { k: 'mem', a: e, name: this.ident(), arrow: t.v === '->', line: t.line }; }
      else if (this.is('++') || this.is('--')) { this.i++; e = { k: 'post', op: t.v, a: e, line: t.line }; }
      else return e;
    }
  }
  primary() {
    const t = this.next();
    if (t.t === 'num') return { k: 'num', v: t.v, d: t.d, line: t.line };
    if (t.t === 'chr') return { k: 'num', v: t.v, d: false, line: t.line };
    if (t.t === 'str') { let bytes = t.v; while (this.p.t === 'str') bytes = bytes.concat(this.next().v); return { k: 'str', bytes, line: t.line }; }
    if (t.t === 'id' && !TYPE_WORDS.has(t.v) && !KEYWORDS.has(t.v)) return { k: 'id', name: t.v, line: t.line };
    if (t.t === 'op' && t.v === '(') { const e = this.expr(); this.expect(')'); return e; }
    this.i--;
    this.fail(t.t === 'eof' ? "'}' expected" : "';' expected");
  }
}

function parse(src) {
  const toks = lex(src);
  const p = new Parser(toks, src);
  p.program();
  return { structs: p.structs, funcs: p.funcs, globals: p.globals, meta: p.meta, toks, src };
}

// ---------- 실행 ----------
function clone(x) {
  if (x && x.kind === 'arr') return { kind: 'arr', et: x.et, a: x.a.map(clone) };
  if (x && x.kind === 'struct') { const f = {}; for (const k in x.f) f[k] = clone(x.f[k]); return { kind: 'struct', s: x.s, f, ft: x.ft }; }
  return x;
}
const MATH1 = { sqrt: Math.sqrt, fabs: Math.abs, floor: Math.floor, ceil: Math.ceil, exp: Math.exp, log: Math.log, log10: Math.log10, sin: Math.sin, cos: Math.cos, tan: Math.tan, round: x => Math.sign(x) * Math.round(Math.abs(x)) };
const alpha = c => (c >= 65 && c <= 90) || (c >= 97 && c <= 122), digit = c => c >= 48 && c <= 57;
const CTYPE = {
  isdigit: digit, isalpha: alpha, isalnum: c => alpha(c) || digit(c), isupper: c => c >= 65 && c <= 90, islower: c => c >= 97 && c <= 122,
  isspace: c => c === 32 || (c >= 9 && c <= 13), ispunct: c => c > 32 && c < 127 && !alpha(c) && !digit(c)
};
const isWs = b => b === 32 || (b >= 9 && b <= 13);
const latin = bytes => String.fromCharCode(...bytes);

function expo(x, p) { return x.toExponential(Math.min(p, 100)).replace(/e([+-])(\d)$/, 'e$10$2'); }
function fmtG(x, p, alt) {
  if (p === 0) p = 1;
  if (x === 0) return alt ? (0).toFixed(p - 1) : '0';
  const e = Number(x.toExponential(p - 1).split('e')[1]);
  let s = e < -4 || e >= p ? expo(x, p - 1) : x.toFixed(Math.min(100, Math.max(0, p - 1 - e)));
  if (!alt) s = s.includes('e') ? s.replace(/\.?0+e/, 'e') : s.includes('.') ? s.replace(/\.?0+$/, '') : s;
  return s;
}
function fmtNumber(conv, val, flags, prec) {
  const v = val.t === 'p' || val.t === 's' ? 0 : val.v;
  const sign = neg => (neg ? '-' : flags.includes('+') ? '+' : flags.includes(' ') ? ' ' : '');
  const lower = conv.toLowerCase();
  if (conv === 'd' || conv === 'i') {
    const n = Math.trunc(v); let s = String(Math.abs(n));
    if (prec !== null) s = prec === 0 && n === 0 ? '' : s.padStart(prec, '0');
    return sign(n < 0) + s;
  }
  if (conv === 'u' || lower === 'x' || conv === 'o') {
    let s = (Math.trunc(v) >>> 0).toString(conv === 'u' ? 10 : conv === 'o' ? 8 : 16);
    if (conv === 'X') s = s.toUpperCase();
    if (prec !== null) s = s.padStart(prec, '0');
    if (flags.includes('#') && v) s = (conv === 'o' ? '0' : conv === 'x' ? '0x' : conv === 'X' ? '0X' : '') + s;
    return s;
  }
  if (!Number.isFinite(v)) { const s = Number.isNaN(v) ? 'nan' : 'inf'; return sign(v < 0) + (conv === lower ? s : s.toUpperCase()); }
  const neg = v < 0 || Object.is(v, -0), a = Math.abs(v);
  let s;
  if (lower === 'f') s = a.toFixed(Math.min(100, prec ?? 6));
  else if (lower === 'e') s = expo(a, prec ?? 6);
  else if (lower === 'g') s = fmtG(a, prec ?? 6, flags.includes('#'));
  else if (conv === 'p') return '0x0';
  else s = '';
  if (conv !== lower) s = s.toUpperCase();
  return sign(neg) + s;
}

class Run {
  constructor(prog, stdin, limit) {
    this.prog = prog; this.limit = limit;
    this.steps = []; this.frames = []; this.globalScope = new Map(); this.lits = new Map();
    this.inp = Array.from(enc.encode(stdin.length ? stdin.join('\n') + '\n' : '')); this.ip = 0;
    this.outText = ''; this.dec = new TextDecoder(); this.outLines = 0; this.cut = false;
  }
  get top() { return this.frames[this.frames.length - 1]; }
  get curLine() { return this.top ? this.top.curLine : 0; }
  rerr(msg) { return new CErr('run', msg, this.curLine); }
  unsup(what) { return new CErr('unsupported', what, this.curLine); }

  run() {
    for (const d of this.prog.globals) this.declare(d, true, this.globalScope);
    const main = this.prog.funcs.get('main');
    if (!main) throw new CErr('run', 'main() is not defined', 0);
    this.frames.push({ func: 'main', scopes: [new Map()], curLine: main.line });
    // main 의 상자는 끝난 화면에도 남겨 두려고 블록을 직접 돈다(닫지 않는다)
    this.top.scopes.push(new Map());
    try { for (const x of main.body.body) if (this.exec(x)) break; } catch (e) { if (e !== SIG_EXIT) throw e; }
    this.steps.push(this.snap(0));
  }

  write(bytes) {
    if (this.cut) return;
    const keep = [];
    for (const b of bytes) {
      if (b === 10 && ++this.outLines >= MAX_LINES) { this.cut = true; break; }
      keep.push(b & 255);
    }
    this.outText += this.dec.decode(Uint8Array.from(keep), { stream: true });
  }

  // ----- 기록 -----
  snap(line, extra) {
    const stack = this.frames.map(fr => ({ func: fr.func, vars: this.vars(fr.scopes) }));
    const g = this.vars([this.globalScope]), top = stack[stack.length - 1];
    return {
      line, func: top ? top.func : null, depth: Math.max(0, stack.length - 1),
      stack: Object.keys(g).length ? [{ func: '<module>', vars: g }, ...stack] : stack,
      globals: g, locals: top ? top.vars : null, out: this.outText, ...extra
    };
  }
  step(line) {
    this.top.curLine = line;
    const s = this.snap(line);
    this.steps.push(s);
    if (this.steps.length >= this.limit) throw SIG_LIMIT;
    return s;
  }
  vars(scopes) {
    const o = {};
    for (const sc of scopes) for (const [n, box] of sc) o[n] = this.show(box.T, box.v);
    return o;
  }
  show(T, x) {
    if (T.dims.length) return this.showArr(x);
    if (T.ptr) {
      if (x === undefined) return { v: '?', t: '값 없음' };
      if (x === null) return { v: 'NULL', t: '주소' };
      if (x.arr && x.i === 0) return this.showArr(x.arr);
      return { v: x.ref ? `→ ${x.ref.name || '상자'}` : `→ ${x.i}번 칸`, t: '주소' };
    }
    if (T.b === 'struct') {
      // 구조체는 칸마다 이름표(keys)를 단 상자로 보여 준다
      const keys = Object.keys(x.ft);
      return { v: short(this.text(T, x), 40), t: '구조체', n: keys.length, items: keys.map(k => short(this.text(x.ft[k], x.f[k]), 20)), keys };
    }
    if (x === undefined) return { v: '?', t: '값 없음' };
    return { v: scalarText(T, x), t: T.b === 'char' ? '글자' : '수' };
  }
  showArr(arr) {
    const et = arr.et;
    if (et.b === 'char' && !et.ptr && !et.dims.length) {
      if (arr.a[0] === undefined) return { v: '?', t: '값 없음' };
      return { v: short(`"${cstr(arr.a, 0)}"`, 40), t: '글자' };
    }
    const items = arr.a.slice(0, 20).map(e => short(this.text(et, e), 20));
    return { v: short(`{${items.join(', ')}}`, 40), t: '배열', n: arr.a.length, items };
  }
  text(T, x) {
    if (T.dims.length) return this.showArr(x).v;
    if (T.ptr) return x === undefined ? '?' : x === null ? 'NULL' : '주소';
    if (T.b === 'struct') return x ? '{' + Object.keys(x.ft).map(n => `${n}: ${this.text(x.ft[n], x.f[n])}`).join(', ') + '}' : '?';
    return x === undefined ? '?' : scalarText(T, x);
  }

  // 조건식에 지금 값을 넣은 모습(값을 바꾸는 식이면 그대로 둔다)
  condSub(e) {
    const impure = x => x && typeof x === 'object' && (x.k === 'asg' || x.k === 'pre' || Object.values(x).some(v => (Array.isArray(v) ? v.some(impure) : v && typeof v === 'object' && v.k && impure(v))));
    if (!e.toks || impure(e)) return e.src;
    const { toks, src } = this.prog, [a, b] = e.toks;
    let out = '', prevEnd = toks[a].pos;
    for (let j = a; j < b; j++) {
      const t = toks[j];
      out += src.slice(prevEnd, t.pos); prevEnd = t.end;
      let text = src.slice(t.pos, t.end);
      const nx = toks[j + 1], pv = toks[j - 1];
      if (t.t === 'id' && !(j + 1 < b && nx.t === 'op' && (nx.v === '(' || nx.v === '[')) && !(j > a && pv.t === 'op' && (pv.v === '.' || pv.v === '->' || pv.v === '&'))) {
        const box = this.find(t.v);
        if (box && !box.T.ptr && !isAgg(box.T)) text = box.v === undefined ? '?' : scalarText(box.T, box.v);
      }
      out += text;
    }
    return out.replace(/\s+/g, ' ');
  }
  test(cond, st) {
    const sub = this.condSub(cond);
    const val = truth(this.ev(cond));
    st.cond = { sub, val };
    return val;
  }

  // ----- 상자 -----
  find(name) {
    const fr = this.top;
    if (fr) for (let j = fr.scopes.length - 1; j >= 0; j--) { const b = fr.scopes[j].get(name); if (b) return b; }
    return this.globalScope.get(name);
  }
  make(T, zero) {
    if (T.dims.length) {
      const n = T.dims[0];
      if (n > 1e6) throw this.unsup('아주 큰 배열');
      const et = { ...T, dims: T.dims.slice(1) }, a = new Array(n);
      for (let i = 0; i < n; i++) a[i] = isAgg(et) ? this.make(et, zero) : zero ? (et.ptr ? null : 0) : undefined;
      return { kind: 'arr', et, a };
    }
    if (!T.ptr && T.b === 'struct') {
      const o = { kind: 'struct', s: T.s, f: {}, ft: {} };
      for (const fd of this.prog.structs.get(T.s)) { o.ft[fd.name] = fd.T; o.f[fd.name] = isAgg(fd.T) ? this.make(fd.T, zero) : zero ? (fd.T.ptr ? null : 0) : undefined; }
      return o;
    }
    return zero ? (T.ptr ? null : 0) : undefined;
  }
  declare(d, zero = false, scope = this.top.scopes[this.top.scopes.length - 1]) {
    let T = d.T;
    if (T.b === 'void' && !T.ptr) throw this.rerr(`'${d.name}': void 상자는 만들 수 없어요`);
    if (T.dims[0] === null) {
      const n = d.init?.k === 'list' ? d.init.items.length : d.init?.k === 'str' ? d.init.bytes.length + 1 : 0;
      if (!n) throw this.rerr(`array size missing for '${d.name}'`);
      T = { ...T, dims: [n, ...T.dims.slice(1)] };
    }
    if (scope.has(d.name)) throw this.rerr(`'${d.name}' is already defined`);
    const box = { T, v: this.make(T, zero) };
    scope.set(d.name, box);
    if (d.init) this.initInto({ c: box, k: 'v', T, name: d.name }, d.init);
  }
  zeroInto(c, k, T) { c[k] = isAgg(T) ? this.make(T, true) : T.ptr ? null : 0; }
  initInto(ref, init) {
    const T = ref.T, cur = ref.c[ref.k];
    if (T.dims.length) {
      const arr = cur;
      if (init.k === 'str' && T.b === 'char' && T.dims.length === 1 && !T.ptr) {
        for (let i = 0; i < arr.a.length; i++) arr.a[i] = i < init.bytes.length ? sb(init.bytes[i]) : 0;
        return;
      }
      if (init.k !== 'list') throw this.rerr(`can't assign array from value`);
      if (init.items.length > arr.a.length) throw this.rerr('too many initializers');
      for (let i = 0; i < arr.a.length; i++) {
        if (i < init.items.length) this.initInto({ c: arr.a, k: i, T: arr.et, arr }, init.items[i]);
        else this.zeroInto(arr.a, i, arr.et);
      }
      return;
    }
    if (!T.ptr && T.b === 'struct' && init.k === 'list') {
      Object.keys(cur.ft).forEach((n, i) => {
        if (i < init.items.length) this.initInto({ c: cur.f, k: n, T: cur.ft[n] }, init.items[i]);
        else this.zeroInto(cur.f, n, cur.ft[n]);
      });
      return;
    }
    if (init.k === 'list') return this.initInto(ref, init.items[0] ?? { k: 'num', v: 0 });
    this.store(ref, this.ev(init));
  }
  conv(T, val) {
    if (T.dims.length) throw this.rerr(`can't assign array`);
    if (T.ptr) {
      if (val.t === 'p') return val.v;
      if (val.t === 'i' && val.v === 0) return null;
      throw this.rerr(`can't assign pointer from number`);
    }
    if (T.b === 'struct') { if (val.t !== 's') throw this.rerr(`can't assign struct from value`); return clone(val.v); }
    if (val.t === 'p' || val.t === 's') throw this.rerr(`can't assign ${T.b} from ${val.t === 'p' ? 'pointer' : 'struct'}`);
    const n = val.v;
    if (T.b === 'double') return n;
    if (T.b === 'char') return sb(Math.trunc(n));
    if (T.b === 'long') return Math.trunc(n);
    return Math.trunc(n) | 0;
  }
  valOf(T, x) {
    if (T.dims.length) return P({ arr: x, i: 0 });
    if (T.ptr) return P(x === undefined ? null : x);
    if (T.b === 'struct') return { t: 's', v: x };
    return T.b === 'double' ? D(x ?? 0) : I(x ?? 0);
  }
  rv(r) { return this.valOf(r.T, r.c[r.k]); }
  store(r, val) { r.c[r.k] = this.conv(r.T, val); }
  size(T) {
    if (T.dims.length) return T.dims.reduce((a, n) => a * (n || 0), 1) * this.size({ ...T, dims: [] });
    if (T.ptr) return 8;
    if (T.b === 'struct') return this.prog.structs.get(T.s).reduce((a, f) => a + this.size(f.T), 0);
    return { char: 1, int: 4, long: 8, double: 8 }[T.b] || 4;
  }

  // ----- 자리 -----
  at(p, i) {
    if (!p) throw this.rerr('RuntimeError: null pointer');
    if (p.ref) { if (i !== 0) throw this.unsup('주소 계산(포인터 연산)'); return p.ref; }
    const j = p.i + i, arr = p.arr;
    if (j < 0 || j >= arr.a.length) throw this.rerr(`RuntimeError: index ${j} out of range (size ${arr.a.length})`);
    return { c: arr.a, k: j, T: arr.et, arr };
  }
  deref(v) { if (v.t !== 'p') throw this.rerr('not a pointer'); return this.at(v.v, 0); }
  lv(e) {
    switch (e.k) {
      case 'id': {
        const box = this.find(e.name);
        if (!box) throw this.rerr(this.prog.funcs.has(e.name) ? `'${e.name}' is a function` : `'${e.name}' is undefined`);
        return { c: box, k: 'v', T: box.T, name: e.name };
      }
      case 'idx': {
        let p = this.ev(e.a), n = this.ev(e.i);
        if (p.t !== 'p' && n.t === 'p') [p, n] = [n, p];
        if (p.t !== 'p') throw this.rerr('this is not an array');
        return this.at(p.v, Math.trunc(n.v));
      }
      case 'mem': {
        const r = e.arrow ? this.deref(this.ev(e.a)) : this.lv(e.a), o = r.c[r.k];
        if (!o || o.kind !== 'struct' || !(e.name in o.ft)) throw this.rerr(`'${e.name}' is not a member`);
        return { c: o.f, k: e.name, T: o.ft[e.name], name: (r.name || '') + (e.arrow ? '->' : '.') + e.name };
      }
      case 'deref': return this.deref(this.ev(e.a));
    }
    throw this.rerr('값을 넣을 수 없는 곳에 넣으려 했어요');
  }

  // ----- 계산 -----
  ev(e) {
    switch (e.k) {
      case 'num': return e.d ? D(e.v) : I(e.v);
      case 'str': {
        let arr = this.lits.get(e);
        if (!arr) { arr = { kind: 'arr', et: { b: 'char', s: null, ptr: 0, dims: [] }, a: [...e.bytes.map(sb), 0] }; this.lits.set(e, arr); }
        return P({ arr, i: 0 });
      }
      case 'id': case 'idx': case 'mem': case 'deref': return this.rv(this.lv(e));
      case 'addr': {
        const r = this.lv(e.a);
        if (r.T.dims.length) return P({ arr: r.c[r.k], i: 0 });
        return r.arr ? P({ arr: r.arr, i: r.k }) : P({ ref: r });
      }
      case 'asg': {
        const r = this.lv(e.a);
        const v = e.op === '=' ? this.ev(e.b) : this.binop(e.op.slice(0, -1), this.rv(r), this.ev(e.b));
        this.store(r, v);
        return this.rv(r);
      }
      case 'pre': case 'post': {
        const r = this.lv(e.a), old = this.rv(r);
        this.store(r, this.binop(e.op === '++' ? '+' : '-', old, I(1)));
        return e.k === 'pre' ? this.rv(r) : old;
      }
      case 'un': {
        const v = this.ev(e.a);
        if (e.op === '!') return I(truth(v) ? 0 : 1);
        if (v.t === 'p' || v.t === 's') throw this.rerr('invalid operand');
        if (e.op === '-') return v.t === 'd' ? D(-v.v) : I((-v.v) | 0);
        if (e.op === '~') return I(~v.v);
        return v;
      }
      case 'bin':
        if (e.op === '&&') return I(truth(this.ev(e.a)) && truth(this.ev(e.b)) ? 1 : 0);
        if (e.op === '||') return I(truth(this.ev(e.a)) || truth(this.ev(e.b)) ? 1 : 0);
        return this.binop(e.op, this.ev(e.a), this.ev(e.b));
      case 'tern': return truth(this.ev(e.c)) ? this.ev(e.a) : this.ev(e.b);
      case 'comma': this.ev(e.a); return this.ev(e.b);
      case 'cast': {
        const v = this.ev(e.a);
        if (e.T.ptr || e.T.dims.length) return v;
        if (e.T.b === 'void') return I(0);
        return this.valOf(e.T, this.conv(e.T, v));
      }
      case 'sizeofT': return I(this.size(e.T));
      case 'sizeofE': {
        if (e.a.k === 'id') { const b = this.find(e.a.name); if (b) return I(this.size(b.T)); }
        if (e.a.k === 'str') return I(e.a.bytes.length + 1);
        const v = this.ev(e.a);
        return I(v.t === 'd' ? 8 : v.t === 'p' ? 8 : 4);
      }
      case 'call': {
        const fn = this.prog.funcs.get(e.f);
        if (fn) return this.callUser(fn, e.args.map(a => this.ev(a)));
        return this.builtin(e.f, e.args);
      }
    }
    throw this.rerr('알 수 없는 식이에요');
  }
  binop(op, x, y) {
    if (x.t === 's' || y.t === 's') throw this.rerr('invalid operands (struct)');
    if (x.t === 'p' || y.t === 'p') return this.pbinop(op, x, y);
    const d = x.t === 'd' || y.t === 'd', a = x.v, b = y.v;
    switch (op) {
      case '+': return d ? D(a + b) : I((a + b) | 0);
      case '-': return d ? D(a - b) : I((a - b) | 0);
      case '*': return d ? D(a * b) : I(Math.imul(a, b));
      case '/':
        if (d) return D(a / b);
        if (b === 0) throw this.rerr('RuntimeError: divide by zero');
        return I(Math.trunc(a / b) | 0);
      case '%':
        if (d) throw this.rerr('invalid operands to %');
        if (b === 0) throw this.rerr('RuntimeError: remainder by zero');
        return I(a % b);
      case '<': return I(a < b ? 1 : 0);
      case '>': return I(a > b ? 1 : 0);
      case '<=': return I(a <= b ? 1 : 0);
      case '>=': return I(a >= b ? 1 : 0);
      case '==': return I(a === b ? 1 : 0);
      case '!=': return I(a !== b ? 1 : 0);
      case '&': return I(a & b);
      case '|': return I(a | b);
      case '^': return I(a ^ b);
      case '<<': return I(a << b);
      case '>>': return I(a >> b);
    }
    throw this.rerr(`invalid operator ${op}`);
  }
  pbinop(op, x, y) {
    const ptr = x.t === 'p' ? x : y, num = x.t === 'p' ? y : x;
    if ((op === '+' || (op === '-' && x.t === 'p')) && num.t !== 'p') {
      if (!ptr.v || !ptr.v.arr) throw this.unsup('주소 계산(포인터 연산)');
      return P({ arr: ptr.v.arr, i: ptr.v.i + (op === '+' ? 1 : -1) * Math.trunc(num.v) });
    }
    const pv = v => (v.t === 'p' ? v.v : v.v === 0 ? null : undefined);
    const a = pv(x), b = pv(y);
    if (op === '==' || op === '!=') {
      const same = a === null || b === null ? a === b : a && b && (a.arr ? a.arr === b.arr && a.i === b.i : a.ref && b.ref && a.ref.c === b.ref.c && a.ref.k === b.ref.k);
      return I((op === '==') === Boolean(same) ? 1 : 0);
    }
    if (a?.arr && a.arr === b?.arr && (op === '-' || PREC[op] === 7)) return op === '-' ? I(a.i - b.i) : this.binop(op, I(a.i), I(b.i));
    throw this.unsup('주소 계산(포인터 연산)');
  }

  callUser(fn, args) {
    if (args.length < fn.params.length) throw this.rerr(`not enough arguments to '${fn.name}'`);
    if (args.length > fn.params.length) throw this.rerr(`too many arguments to '${fn.name}'`);
    if (this.frames.length >= 200) throw this.rerr('RuntimeError: stack overflow');
    const scope = new Map();
    fn.params.forEach((p, i) => {
      const T = p.T.dims.length ? { ...p.T, ptr: p.T.ptr + 1, dims: [] } : p.T;
      if (p.name) scope.set(p.name, { T, v: this.conv(T, args[i]) });
    });
    const caller = this.top;
    this.frames.push({ func: fn.name, scopes: [scope], curLine: fn.line });
    const r = this.exec(fn.body);
    const T = fn.T, isVoid = T.b === 'void' && !T.ptr;
    let raw, val = I(0);
    if (!isVoid && r && r.ret) { raw = this.conv(T, r.ret); val = this.valOf(T, raw); }
    this.frames.pop();
    if (caller) {
      const ret = isVoid ? { v: '없음', t: '없음' } : this.show(T, raw);
      this.steps.push(this.snap(caller.curLine, { back: true, ret: { ...ret, func: fn.name } }));
      if (this.steps.length >= this.limit) throw SIG_LIMIT;
    }
    return val;
  }

  exec(s) {
    switch (s.k) {
      case 'block':
        this.top.scopes.push(new Map());
        try {
          for (const x of s.body) { const r = this.exec(x); if (r) return r; }
        } finally { this.top.scopes.pop(); }
        return;
      case 'empty': case 'case': return;
      case 'decl': this.step(s.line); for (const d of s.items) this.declare(d); return;
      case 'expr': this.step(s.line); this.ev(s.e); return;
      case 'if': {
        const st = this.step(s.line);
        if (this.test(s.cond, st)) return this.exec(s.then);
        return s.else ? this.exec(s.else) : undefined;
      }
      case 'while':
        for (;;) {
          const st = this.step(s.line);
          if (!this.test(s.cond, st)) return;
          const r = this.exec(s.body);
          if (r === BRK) return;
          if (r && r !== CNT) return r;
        }
      case 'do':
        for (;;) {
          const r = this.exec(s.body);
          if (r === BRK) return;
          if (r && r !== CNT) return r;
          const st = this.step(s.wline);
          if (!this.test(s.cond, st)) return;
        }
      case 'for':
        this.top.scopes.push(new Map());
        try {
          let st = this.step(s.line);
          if (s.init) { if (s.init.k === 'decl') s.init.items.forEach(d => this.declare(d)); else if (s.init.k === 'expr') this.ev(s.init.e); }
          for (;;) {
            if (s.cond && !this.test(s.cond, st)) return;
            const r = this.exec(s.body);
            if (r === BRK) return;
            if (r && r !== CNT) return r;
            st = this.step(s.line);
            if (s.incr) this.ev(s.incr);
          }
        } finally { this.top.scopes.pop(); }
      case 'ret': this.step(s.line); return { ret: s.e ? this.ev(s.e) : null };
      case 'brk': this.step(s.line); return BRK;
      case 'cnt': this.step(s.line); return CNT;
      case 'switch': {
        this.step(s.line);
        const v = this.ev(s.e).v, body = s.body;
        let start = body.findIndex(x => x.k === 'case' && !x.def && x.v === v);
        if (start < 0) start = body.findIndex(x => x.k === 'case' && x.def);
        if (start < 0) return;
        this.top.scopes.push(new Map());
        try {
          for (let i = start; i < body.length; i++) {
            const r = this.exec(body[i]);
            if (r === BRK) return;
            if (r) return r;
          }
        } finally { this.top.scopes.pop(); }
        return;
      }
    }
  }

  // ----- 라이브러리 -----
  bytes(val) {
    if (val.t !== 'p' || !val.v) throw this.rerr('RuntimeError: null pointer');
    if (val.v.ref) { const x = val.v.ref.c[val.v.ref.k]; return x ? [x & 255] : []; }
    const { arr, i } = val.v, out = [];
    for (let j = i; j < arr.a.length && arr.a[j] !== 0 && arr.a[j] !== undefined; j++) out.push(arr.a[j] & 255);
    return out;
  }
  putBytes(val, at, bytes) {
    if (val.t !== 'p' || !val.v || !val.v.arr) throw this.rerr(val.t === 'p' ? 'RuntimeError: null pointer' : 'non-pointer argument');
    const { arr, i } = val.v;
    bytes.forEach((b, j) => {
      const k = i + at + j;
      if (k >= arr.a.length) throw this.rerr(`RuntimeError: index ${k} out of range (size ${arr.a.length})`);
      arr.a[k] = sb(b);
    });
  }
  builtin(name, A) {
    const ev = i => (i < A.length ? this.ev(A[i]) : I(0));
    const num = v => (v.t === 'p' || v.t === 's' ? 0 : v.v);
    switch (name) {
      case 'printf': return this.printf(A);
      case 'scanf': return this.scanf(A);
      case 'puts': { this.write([...this.bytes(ev(0)), 10]); return I(1); }
      case 'putchar': { const c = num(ev(0)); this.write([c & 255]); return I(c); }
      case 'getchar': return I(this.ip < this.inp.length ? this.inp[this.ip++] : -1);
      case 'strlen': return I(this.bytes(ev(0)).length);
      case 'strcmp': case 'strncmp': {
        const a = this.bytes(ev(0)), b = this.bytes(ev(1)), n = name === 'strncmp' ? num(ev(2)) : Infinity;
        for (let i = 0; i < n; i++) {
          const x = a[i] ?? 0, y = b[i] ?? 0;
          if (x !== y) return I(x - y);
          if (!x) break;
        }
        return I(0);
      }
      case 'strcpy': case 'strcat': case 'strncpy': case 'strncat': {
        const d = ev(0), s = this.bytes(ev(1));
        const n = name.startsWith('strn') ? num(ev(2)) : Infinity;
        const part = s.slice(0, n), at = name.endsWith('cat') ? this.bytes(d).length : 0;
        this.putBytes(d, at, name === 'strncpy' && s.length >= n ? part : [...part, 0]);
        return d;
      }
      case 'toupper': { const c = num(ev(0)); return I(c >= 97 && c <= 122 ? c - 32 : c); }
      case 'tolower': { const c = num(ev(0)); return I(c >= 65 && c <= 90 ? c + 32 : c); }
      case 'abs': case 'labs': return I(Math.abs(num(ev(0))) | 0);
      case 'pow': return D(Math.pow(num(ev(0)), num(ev(1))));
      case 'fmod': return D(num(ev(0)) % num(ev(1)));
      case 'exit': throw SIG_EXIT;
      case 'fflush': return I(0);
    }
    if (name in MATH1) return D(MATH1[name](num(ev(0))));
    if (name in CTYPE) return I(CTYPE[name](num(ev(0))) ? 1 : 0);
    if (name in FN_UNSUP) throw this.unsup(FN_UNSUP[name]);
    throw this.rerr(`'${name}' is undefined`);
  }

  printf(A) {
    const fmt = this.bytes(this.ev(A[0]));
    let ai = 1;
    const next = () => (ai < A.length ? this.ev(A[ai++]) : I(0));
    const out = [];
    for (let i = 0; i < fmt.length; i++) {
      const c = fmt[i];
      if (c !== 37) { out.push(c); continue; }
      let j = i + 1, flags = '', width = null, prec = null;
      while (j < fmt.length && '-+ 0#'.includes(String.fromCharCode(fmt[j]))) flags += String.fromCharCode(fmt[j++]);
      if (fmt[j] === 42) { width = next().v; j++; if (width < 0) { flags += '-'; width = -width; } }
      else { let w = ''; while (digit(fmt[j])) w += String.fromCharCode(fmt[j++]); if (w) width = +w; }
      if (fmt[j] === 46) {
        j++;
        if (fmt[j] === 42) { prec = next().v; j++; }
        else { let p = ''; while (digit(fmt[j])) p += String.fromCharCode(fmt[j++]); prec = p ? +p : 0; }
      }
      while (j < fmt.length && 'hlLqjzt'.includes(String.fromCharCode(fmt[j]))) j++;
      i = j;
      if (j >= fmt.length) break;
      const conv = String.fromCharCode(fmt[j]);
      if (conv === '%') { out.push(37); continue; }
      let body;
      if (conv === 's') { body = this.bytes(next()); if (prec !== null) body = body.slice(0, prec); }
      else if (conv === 'c') body = [next().v & 255];
      else if ('diuxXofFeEgGp'.includes(conv)) body = Array.from(enc.encode(fmtNumber(conv, next(), flags, prec)));
      else throw this.unsup(`printf 의 %${conv}`);
      if (width !== null && body.length < width) {
        const pad = width - body.length;
        if (flags.includes('-')) body = [...body, ...Array(pad).fill(32)];
        else if (flags.includes('0') && 'diuxXofFeEgG'.includes(conv) && !(prec !== null && 'diuxXo'.includes(conv))) {
          const lead = body[0] === 45 || body[0] === 43 || body[0] === 32 ? 1 : 0;
          body = [...body.slice(0, lead), ...Array(pad).fill(48), ...body.slice(lead)];
        } else body = [...Array(pad).fill(32), ...body];
      }
      out.push(...body);
    }
    this.write(out);
    return I(out.length);
  }

  scanf(A) {
    const fmt = this.bytes(this.ev(A[0])), inp = this.inp;
    let ai = 1, n = 0;
    const arg = () => {
      if (ai >= A.length) throw this.rerr('not enough arguments to scanf');
      const v = this.ev(A[ai++]);
      if (v.t !== 'p') throw this.rerr('non-pointer argument to scanf');
      return v;
    };
    const skip = () => { while (this.ip < inp.length && isWs(inp[this.ip])) this.ip++; };
    for (let i = 0; i < fmt.length; i++) {
      const c = fmt[i];
      if (isWs(c)) { skip(); continue; }
      if (c !== 37 || fmt[i + 1] === 37) {
        if (c === 37) { i++; skip(); }
        if (this.ip >= inp.length) return I(n === 0 ? -1 : n);
        if (inp[this.ip] === c) { this.ip++; continue; }
        break;
      }
      let j = i + 1, suppress = false, width = Infinity;
      if (fmt[j] === 42) { suppress = true; j++; }
      let w = ''; while (digit(fmt[j])) w += String.fromCharCode(fmt[j++]); if (w) width = +w;
      while (j < fmt.length && 'hlLqjzt'.includes(String.fromCharCode(fmt[j]))) j++;
      i = j;
      if (j >= fmt.length) break;
      const conv = String.fromCharCode(fmt[j]);
      if (conv !== 'c') skip();
      if (this.ip >= inp.length) return I(n === 0 ? -1 : n);
      const rest = () => latin(inp.slice(this.ip, this.ip + Math.min(width, 400)));
      if ('diu'.includes(conv)) {
        const m = /^[+-]?\d+/.exec(rest()); if (!m) break;
        this.ip += m[0].length;
        if (!suppress) { this.store(this.deref(arg()), I(parseInt(m[0], 10))); n++; }
      } else if ('feEgG'.includes(conv)) {
        const m = /^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?/.exec(rest()); if (!m) break;
        this.ip += m[0].length;
        if (!suppress) { this.store(this.deref(arg()), D(parseFloat(m[0]))); n++; }
      } else if (conv === 's') {
        const b = [];
        while (this.ip < inp.length && !isWs(inp[this.ip]) && b.length < width) b.push(inp[this.ip++]);
        if (!suppress) { this.putBytes(arg(), 0, [...b, 0]); n++; }
      } else if (conv === 'c') {
        const cnt = width === Infinity ? 1 : width, b = inp.slice(this.ip, this.ip + cnt);
        this.ip += b.length;
        if (!suppress) { const p = arg(); if (cnt === 1) this.store(this.deref(p), I(sb(b[0]))); else this.putBytes(p, 0, b); n++; }
      } else throw this.unsup(`scanf 의 %${conv}`);
    }
    return I(n);
  }
}

const unsupportedText = e => `CL_UNSUPPORTED: ${e.line ? e.line + '번째 줄의 ' : ''}${e.message}`;

/** C 코드를 실행하며 줄마다 상태를 기록한다. syntax: true 면 이 해석기가 읽지 못한 것(진짜 문법 오류인지는 picoc 으로 확인) */
export function traceC(code, stdin = [], { limit = 1000 } = {}) {
  const empty = { conds: {}, loops: [] };
  let prog;
  try { prog = parse(code); }
  catch (e) {
    if (!(e instanceof CErr)) throw e;
    const syntax = e.kind === 'syntax';
    return { ok: false, stdout: '', steps: [], meta: empty, truncated: false, syntax, error: syntax ? `file.c:${e.line}:${e.col} ${e.message}` : unsupportedText(e) };
  }
  const run = new Run(prog, stdin, limit);
  let error = null, truncated = false;
  try { run.run(); }
  catch (e) {
    if (e === SIG_LIMIT) truncated = true;
    else if (e instanceof CErr) error = e.kind === 'unsupported' ? unsupportedText(e) : e.line ? `file.c:${e.line}:0 ${e.message}` : e.message;
    else if (e instanceof RangeError) error = `file.c:${run.curLine}:0 RuntimeError: stack overflow`;
    else error = `CL_UNSUPPORTED: ${run.curLine ? run.curLine + '번째 줄에서 ' : ''}한 줄씩 보기가 이 코드를 따라가지 못했어요 (${e.message})`;
  }
  let stdout = run.outText + run.dec.decode();
  if (run.cut) stdout += '… (출력이 너무 많아 앞의 ' + MAX_LINES + '줄만 보여 줘요)\n';
  return { ok: !error, stdout, error, steps: run.steps, meta: prog.meta, truncated };
}
