// 편집기 도움(F-1): 색칠 · 괄호 짝 · 자동 들여쓰기 · 여러 줄 Tab · 괄호/따옴표 자동 닫기.
// 진짜 글 상자(textarea)는 그대로 두고, 그 밑에 같은 글을 색칠한 판(#codeColor)을 겹쳐 그린다(글 상자 글자는 투명).
// 그래서 오류 표시·한 줄씩 보기·3D 편집기·기호 줄은 하던 대로 움직인다.
// 설정 = localStorage 'coding-lab-editor' { color, pair, indent, close, ac } (자동 닫기만 기본 끔, ac = 자동 완성 Q-3 ②)

const KEY = 'coding-lab-editor';
export const EDITOR_DEFAULT = { color: true, pair: true, indent: true, close: false, ac: true };
export function loadEditorSet(store = localStorage) {
  try { return { ...EDITOR_DEFAULT, ...JSON.parse(store.getItem(KEY) || '{}') }; } catch { return { ...EDITOR_DEFAULT }; }
}
export function saveEditorSet(set, store = localStorage) { store.setItem(KEY, JSON.stringify(set)); }

const words = s => new Set(s.split(' '));
const LANG = {
  py: { unit: '    ', line: '#', kw: words('False None True and as assert break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield'),
    fn: words('print input len range int str float list dict set tuple sum min max abs round sorted enumerate zip type bool map filter reversed open isinstance chr ord') },
  r: { unit: '  ', line: '#', kw: words('if else repeat while function for in next break TRUE FALSE NULL Inf NaN NA return'),
    fn: words('cat print paste paste0 readline length c seq rep sum mean median nchar substr strsplit as.numeric as.integer as.character sort order which max min abs round unique table sapply lapply matrix nrow ncol list vector numeric character is.na sprintf toupper tolower rev') },
  c: { unit: '  ', line: '//', block: true, kw: words('auto break case char const continue default do double else enum extern float for goto if int long register return short signed sizeof static struct switch typedef union unsigned void volatile while'),
    fn: words('printf scanf strlen strcmp strcpy strcat malloc free rand srand getchar putchar puts abs sqrt pow toupper tolower isalpha isdigit isspace') },
  m: { unit: '    ', line: '%', kw: words('break case catch continue else elseif end for function global if otherwise persistent return switch try while true false'),
    fn: words('disp fprintf input length zeros ones mod rem sum numel size num2str str2num str2double sprintf floor ceil round abs max min sort find any all isempty strcat upper lower fliplr diag ismember unique cumsum prod mean') }
};
const OPEN = '([{', CLOSE = ')]}';
const isId = c => /[A-Za-z0-9_.]/.test(c || '');

// 글자마다 종류를 매긴다: '' 보통 · kw 예약어 · fn 자주 쓰는 함수 · st 문자열 · nu 숫자 · cm 주석 · pp C 머리줄(#include)
// 괄호 짝 찾기용으로 문자열·주석 밖의 괄호 자리도 함께 돌려준다.
export function classify(code, lang) {
  const L = LANG[lang] || LANG.py, n = code.length, cls = new Array(n).fill(''), brackets = [];
  let i = 0;
  const fill = (a, b, c) => { for (let k = a; k < b; k++) cls[k] = c; };
  while (i < n) {
    const ch = code[i];
    // 주석
    if (code.startsWith(L.line, i)) { let e = code.indexOf('\n', i); if (e < 0) e = n; fill(i, e, 'cm'); i = e; continue; }
    if (L.block && code.startsWith('/*', i)) { let e = code.indexOf('*/', i + 2); e = e < 0 ? n : e + 2; fill(i, e, 'cm'); i = e; continue; }
    // C 머리줄
    if (lang === 'c' && ch === '#' && /(^|\n)[ \t]*$/.test(code.slice(Math.max(0, i - 40), i))) { let e = code.indexOf('\n', i); if (e < 0) e = n; const c2 = code.indexOf('//', i); if (c2 >= 0 && c2 < e) e = c2; fill(i, e, 'pp'); i = e; continue; }
    // 문자열
    let q = null;
    if (ch === '"') q = '"';
    else if (ch === "'") {
      if (lang !== 'm') q = "'";
      else if (!/[A-Za-z0-9_)\]}.']/.test(code[i - 1] || '')) q = "'"; // MATLAB: 바로 앞이 값이면 ' 는 전치(행렬 뒤집기)
    }
    if (q) {
      const triple = lang === 'py' && code.startsWith(q.repeat(3), i);
      let e = i + (triple ? 3 : 1);
      while (e < n) {
        if (triple) { if (code.startsWith(q.repeat(3), e)) { e += 3; break; } e++; continue; }
        if (code[e] === '\\' && lang !== 'm') { e += 2; continue; }
        if (code[e] === '\n') break;
        if (code[e] === q) { if (lang === 'm' && code[e + 1] === q) { e += 2; continue; } e++; break; }
        e++;
      }
      fill(i, Math.min(e, n), 'st'); i = e; continue;
    }
    // 숫자
    if (/[0-9]/.test(ch) && !isId(code[i - 1])) { const m = /^(0x[0-9a-fA-F]+|\d+(\.\d*)?([eE][+-]?\d+)?)[LfFuU]?/.exec(code.slice(i, i + 40)); fill(i, i + m[0].length, 'nu'); i += m[0].length; continue; }
    // 이름
    if (/[A-Za-z_]/.test(ch)) {
      const m = /^[A-Za-z_][A-Za-z0-9_]*(\.[A-Za-z_][A-Za-z0-9_]*)*/.exec(code.slice(i, i + 80)); let w = m[0];
      if (lang !== 'r' && w.includes('.')) w = w.split('.')[0];
      fill(i, i + w.length, L.kw.has(w) ? 'kw' : L.fn.has(w) && /^\s*\(/.test(code.slice(i + w.length, i + w.length + 8)) ? 'fn' : '');
      i += w.length; continue;
    }
    if (OPEN.includes(ch) || CLOSE.includes(ch)) brackets.push(i);
    i++;
  }
  return { cls, brackets };
}

// 커서(pos) 바로 앞이나 뒤의 괄호와 그 짝 자리. 없으면 null
export function findPair(code, pos, brackets) {
  const set = new Set(brackets);
  for (const p of [pos - 1, pos]) {
    if (!set.has(p)) continue;
    const ch = code[p], o = OPEN.indexOf(ch), c = CLOSE.indexOf(ch), dir = o >= 0 ? 1 : -1;
    const open = o >= 0 ? ch : OPEN[c], close = o >= 0 ? CLOSE[o] : ch;
    const list = dir > 0 ? brackets.filter(b => b > p) : brackets.filter(b => b < p).reverse();
    let d = 1;
    for (const b of list) { if (code[b] === (dir > 0 ? open : close)) d++; else if (code[b] === (dir > 0 ? close : open)) { d--; if (d === 0) return [p, b]; } }
    return [p, -1]; // 짝 없음
  }
  return null;
}

const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
export function colorHtml(code, lang, pair = null) {
  const { cls } = classify(code, lang);
  if (pair) { cls[pair[0]] = (cls[pair[0]] + ' ' + (pair[1] < 0 ? 'pr-bad' : 'pr')).trim(); if (pair[1] >= 0) cls[pair[1]] = (cls[pair[1]] + ' pr').trim(); }
  let out = '', i = 0;
  while (i < code.length) {
    let e = i + 1; while (e < code.length && cls[e] === cls[i] && !cls[i].includes('pr')) e++;
    const t = esc(code.slice(i, e));
    out += cls[i] ? `<span class="${cls[i].split(' ').map(c => 'k-' + c).join(' ')}">${t}</span>` : t;
    i = e;
  }
  return out;
}

// Enter 를 눌렀을 때 넣을 글: 윗줄 들여쓰기를 이어 가고, 블록을 여는 줄 뒤면 한 칸 더
export function enterText(before, after, lang) {
  const L = LANG[lang] || LANG.py, line = before.slice(before.lastIndexOf('\n') + 1), ind = line.match(/^[ \t]*/)[0], body = line.replace(/\s+$/, '');
  let open = false;
  if (lang === 'py') open = /:\s*(#.*)?$/.test(line);
  else if (lang === 'm') open = /^\s*(for|while|if|elseif|else|function|switch|case|otherwise|try|catch)\b/.test(line) && !/\bend\s*;?\s*$/.test(body);
  else open = /[{(\[]\s*$/.test(body.replace(/\/\/.*$|#.*$/, ''));
  if (lang === 'py' && /^\s*(return|break|continue|pass|raise)\b/.test(line)) return { text: '\n' + ind.slice(0, Math.max(0, ind.length - L.unit.length)), caret: null };
  const pairClose = /[{(\[]\s*$/.test(body) && /^\s*[}\])]/.test(after);
  if (pairClose) { const a = '\n' + ind + L.unit; return { text: a + '\n' + ind, caret: a.length }; }
  return { text: '\n' + ind + (open ? L.unit : ''), caret: null };
}

export function setupEditorHelp({ editor, lang, store = localStorage }) {
  let set = loadEditorSet(store), trapOff = false, painted = '';
  const wrap = editor.closest('.codewrap');
  const layer = document.createElement('pre'); layer.id = 'codeColor'; layer.setAttribute('aria-hidden', 'true');
  const inner = document.createElement('code'); layer.append(inner);
  wrap.insertBefore(layer, editor);
  const unit = () => (LANG[lang()] || LANG.py).unit;

  function place() {
    layer.style.left = editor.offsetLeft + 'px'; layer.style.top = editor.offsetTop + 'px';
    layer.style.width = editor.clientWidth + 'px'; layer.style.height = editor.clientHeight + 'px';
    inner.style.transform = `translate(${-editor.scrollLeft}px, ${-editor.scrollTop}px)`;
  }
  function paint() {
    wrap.classList.toggle('hl-on', set.color);
    if (!set.color) { layer.hidden = true; return; }
    layer.hidden = false;
    const code = editor.value, s = editor.selectionStart;
    const pair = set.pair && document.activeElement === editor && s === editor.selectionEnd && !editor.readOnly ? findPair(code, s, classify(code, lang()).brackets) : null;
    const ime = editor.classList.contains('composing') ? editor.selectionEnd : -1;
    const key = code + '|' + lang() + '|' + (pair || '') + '|' + ime;
    if (key !== painted) { inner.innerHTML = colorHtml(code, lang(), pair) + '\n'; if (ime >= 0) putCaret(inner, ime); painted = key; }
    place();
  }
  // 한글 조합 중: 브라우저가 조합 글자 뒤에 넓은 네모를 칠한다 → 글 상자를 잠시 투명하게 하고 색칠 판에 얇은 커서 한 칸을 그린다(2026-12-25 사용자 요청)
  function putCaret(root, at) {
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n, left = at;
    while ((n = walk.nextNode())) { if (left <= n.length) break; left -= n.length; }
    const mark = document.createElement('span'); mark.className = 'ime-caret';
    if (!n) { root.append(mark); return; }
    const rest = n.splitText(left); rest.parentNode.insertBefore(mark, rest);
  }
  const imeOn = () => { if (!set.color) return; editor.classList.add('composing'); paint(); };
  const imeOff = () => { if (!editor.classList.contains('composing')) return; editor.classList.remove('composing'); paint(); };
  editor.addEventListener('compositionstart', imeOn);
  editor.addEventListener('compositionupdate', () => requestAnimationFrame(paint));
  editor.addEventListener('compositionend', imeOff);
  editor.addEventListener('blur', imeOff);
  // 글 넣기: execCommand 를 쓰면 Ctrl+Z(되돌리기)가 그대로 된다. 안 되면 setRangeText.
  function put(text, a, b, caret = null) {
    editor.setSelectionRange(a, b);
    if (!document.execCommand?.('insertText', false, text)) { editor.setRangeText(text, a, b, 'end'); editor.dispatchEvent(new Event('input')); }
    if (caret !== null) editor.setSelectionRange(a + caret, a + caret);
  }
  editor.addEventListener('keydown', e => {
    if (editor.readOnly || e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return;
    const v = editor.value, s = editor.selectionStart, en = editor.selectionEnd;
    if (e.key === 'Escape') { trapOff = true; return; } // Esc 다음 Tab 은 편집기 밖으로(키보드만 쓰는 사람)
    if (e.key === 'Tab') {
      if (trapOff) { trapOff = false; return; }
      e.preventDefault();
      const ls = v.lastIndexOf('\n', s - 1) + 1;
      if (s === en && !e.shiftKey) { put(unit(), s, en); return; }
      const le = en > s && v[en - 1] === '\n' ? en - 1 : en, lines = v.slice(ls, le).split('\n'), u = unit();
      const out = lines.map(l => e.shiftKey ? l.replace(new RegExp('^ {1,' + u.length + '}|^\\t'), '') : u + l).join('\n');
      put(out, ls, le); editor.setSelectionRange(s === en && e.shiftKey ? Math.max(ls, s - (v.slice(ls, le).length - out.length)) : ls, ls + out.length);
      return;
    }
    trapOff = false;
    if (e.key === 'Enter' && set.indent && s === en) {
      e.preventDefault(); const r = enterText(v.slice(0, s), v.slice(en), lang()); put(r.text, s, en, r.caret); return;
    }
    if (set.indent && e.key === '}' && (lang() === 'c' || lang() === 'r') && s === en) { // 빈 줄에서 } 를 치면 한 칸 내어 쓴다
      const ls = v.lastIndexOf('\n', s - 1) + 1, before = v.slice(ls, s);
      if (/^[ \t]+$/.test(before)) { e.preventDefault(); put(before.slice(0, Math.max(0, before.length - unit().length)) + '}', ls, s); return; }
    }
    if (set.close) {
      const PAIR = { '(': ')', '[': ']', '{': '}', '"': '"', "'": "'" };
      if (CLOSE.includes(e.key) || e.key === '"' || e.key === "'") { if (s === en && v[s] === e.key && (CLOSE.includes(e.key) || PAIR[e.key] === e.key)) { e.preventDefault(); editor.setSelectionRange(s + 1, s + 1); paint(); return; } }
      if (PAIR[e.key] && !(e.key === "'" && (lang() === 'm' || isId(v[s - 1])))) {
        if ((e.key === '"' || e.key === "'") && isId(v[s - 1])) return;
        e.preventDefault(); put(e.key + v.slice(s, en) + PAIR[e.key], s, en, en - s + 1); return;
      }
      if (e.key === 'Backspace' && s === en && s > 0 && PAIR[v[s - 1]] === v[s]) { e.preventDefault(); put('', s - 1, s + 1); return; }
    }
  });
  for (const ev of ['input', 'scroll', 'keyup', 'click', 'focus', 'blur']) editor.addEventListener(ev, paint);
  document.addEventListener('selectionchange', () => { if (document.activeElement === editor) paint(); });
  new ResizeObserver(place).observe(editor);
  paint();
  return {
    paint,
    get: () => ({ ...set }),
    set(k, val) { set = { ...set, [k]: Boolean(val) }; saveEditorSet(set, store); painted = ''; paint(); }
  };
}
