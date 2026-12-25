// 편집기 자동 완성(Q-3 ②): 두 글자 이상 치면 「지금까지 배운 낱말」과 「이 코드에서 만든 이름」만 작은 목록으로 띄운다.
// 배운 낱말 = 지금 실습보다 앞선 실습들의 모범 답안 + 지금 실습의 처음 코드(지금 실습의 답은 미리 안 보여 줌).
// ↑↓ 고르기 · Tab/Enter 넣기 · Esc 닫기. 설정 = 편집기 도움의 ac(기본 켬).

const STRIP = {
  py: s => s.replace(/("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')/g, ' ').replace(/#.*$/gm, ' '),
  r: s => s.replace(/("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')/g, ' ').replace(/#.*$/gm, ' '),
  c: s => s.replace(/("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')/g, ' ').replace(/\/\/.*$/gm, ' ').replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/^\s*#\s*include.*$/gm, ' '),
  m: s => s.replace(/("(?:[^"\n]|"")*")/g, ' ').replace(/(^|[\s(,=;])'[^'\n]*'/g, '$1 ').replace(/%.*$/gm, ' ')
};
const ID = { py: /[A-Za-z_]\w*/g, r: /[A-Za-z_.][\w.]*/g, c: /[A-Za-z_]\w*/g, m: /[A-Za-z_]\w*/g };

// 코드 속 낱말(글자·주석 뺀, 두 글자 이상)
export function wordsIn(code, lang) {
  const s = (STRIP[lang] || STRIP.py)(String(code || ''));
  return [...new Set((s.match(ID[lang] || ID.py) || []).filter(w => w.length >= 2 && !/^\.|\.$/.test(w)))];
}
// 그 언어의 낱말(예약어). 다른 실습의 변수 이름은 배운 낱말로 치지 않는다.
const KEYWORDS = {
  py: ['if', 'elif', 'else', 'for', 'while', 'in', 'def', 'return', 'break', 'continue', 'True', 'False', 'None', 'and', 'or', 'not', 'import', 'from', 'pass', 'try', 'except', 'lambda', 'global'],
  r: ['if', 'else', 'for', 'while', 'repeat', 'in', 'function', 'return', 'break', 'next', 'TRUE', 'FALSE', 'NULL', 'NA', 'Inf'],
  c: ['if', 'else', 'for', 'while', 'do', 'return', 'break', 'continue', 'int', 'double', 'float', 'char', 'long', 'void', 'struct', 'const', 'switch', 'case', 'default', 'sizeof', 'unsigned'],
  m: ['if', 'elseif', 'else', 'end', 'for', 'while', 'function', 'return', 'break', 'continue', 'true', 'false', 'switch', 'case', 'otherwise']
};
// 코드 속 「배울 낱말」 = 예약어 + 함수처럼 부른 이름(괄호 앞·점 뒤) − 그 코드가 직접 만든 함수
export function vocabIn(code, lang) {
  const s = (STRIP[lang] || STRIP.py)(String(code || '')), kw = new Set(KEYWORDS[lang] || []), out = new Set();
  const own = new Set([...s.matchAll(lang === 'py' ? /\bdef\s+([A-Za-z_]\w*)/g : lang === 'r' ? /([A-Za-z_.][\w.]*)\s*<-\s*function\b/g : lang === 'm' ? /\bfunction\s+(?:[^=\n]*=\s*)?([A-Za-z_]\w*)\s*\(/g : /\b(?:int|double|float|char|long|void)\s+\**([A-Za-z_]\w*)\s*\(/g)].map(m => m[1]));
  own.delete('main');
  for (const w of wordsIn(code, lang)) if (kw.has(w)) out.add(w);
  const made = madeIn(code, lang);
  for (const m of s.matchAll(lang === 'r' ? /([A-Za-z_.][\w.]*)\s*\(/g : /([A-Za-z_]\w*)\s*\(/g)) { const w = m[1]; if (w.length >= 2 && !own.has(w) && !made.has(w)) out.add(w); }
  return out;
}
// 배운 낱말: before = 앞선 실습들, now = 지금 실습(처음 코드만 씀)
export function learnedWords(lang, before = [], now = null) {
  const set = new Set();
  for (const l of before) for (const w of vocabIn(l.solution || '', lang)) set.add(w);
  if (now) for (const w of vocabIn(now.starter || '', lang)) set.add(w);
  return set;
}
// 코드에서 내가 만든 이름(담기·함수·반복 변수·C 선언)
export function madeIn(code, lang) {
  const out = new Set(), s = (STRIP[lang] || STRIP.py)(String(code || ''));
  const R = {
    py: [/^\s*([A-Za-z_]\w*)\s*(?:[+\-*/%]?=)(?!=)/gm, /\bdef\s+([A-Za-z_]\w*)/g, /\bfor\s+([A-Za-z_]\w*)/g],
    r: [/^\s*([A-Za-z_.][\w.]*)\s*(?:<-|=)(?!=)/gm, /\bfor\s*\(\s*([A-Za-z_.][\w.]*)/g],
    c: [/\b(?:int|double|float|char|long|void)\s+\**([A-Za-z_]\w*)/g, /,\s*\**([A-Za-z_]\w*)\s*(?==|,|;|\[)/g],
    m: [/^\s*([A-Za-z_]\w*)\s*=(?!=)/gm, /\bfunction\s+(?:\[?[^\]=]*\]?\s*=\s*)?([A-Za-z_]\w*)/g, /\bfor\s+([A-Za-z_]\w*)/g]
  }[lang] || [];
  for (const re of R) for (const m of s.matchAll(re)) if (m[1].length >= 2) out.add(m[1]);
  if (lang === 'm') for (const m of s.matchAll(/^\s*\[([^\]=]+)\]\s*=(?!=)/gm)) for (const w of m[1].split(/[\s,]+/)) if (/^[A-Za-z_]\w+$/.test(w)) out.add(w);
  return out;
}
// 짧은 풀이(없으면 '배운 낱말')
const DESC = {
  py: { print: '화면에 찍어요', input: '키보드로 한 줄 받아요', int: '정수로 바꿔요', float: '소수점 있는 수로 바꿔요', str: '글자로 바꿔요', len: '길이(개수)를 세요', range: '수를 차례로 만들어요', append: '리스트 끝에 넣어요', sum: '모두 더해요', max: '가장 큰 값', min: '가장 작은 값', abs: '절댓값', round: '반올림', sorted: '정렬한 새 리스트', split: '글자를 나눠 리스트로', join: '리스트를 글자로 이어요', upper: '대문자로', lower: '소문자로', while: '참인 동안 반복', for: '차례로 하나씩', if: '조건이 참이면', elif: '아니고 이 조건이면', else: '그 밖에는', def: '함수 만들기', return: '값을 돌려줘요', break: '반복을 멈춰요', True: '참', False: '거짓', keys: '이름표 목록', values: '값 목록', items: '이름표와 값 짝' },
  r: { cat: '화면에 찍어요', print: '값을 보여 줘요', readline: '키보드로 한 줄 받아요', 'as.numeric': '수로 바꿔요', 'as.integer': '정수로 바꿔요', length: '길이(개수)', paste: '빈칸 두고 이어요', paste0: '빈칸 없이 이어요', sum: '모두 더해요', mean: '평균', max: '가장 큰 값', min: '가장 작은 값', round: '반올림', seq: '수를 차례로 만들어요', rep: '되풀이해 만들어요', nchar: '글자 수', substr: '글자 일부 꺼내기', toupper: '대문자로', sort: '정렬', rev: '거꾸로', function: '함수 만들기', return: '값을 돌려줘요', TRUE: '참', FALSE: '거짓', matrix: '행렬 만들기', list: '리스트 만들기', names: '이름표', which: '참인 자리 번호', sqrt: '제곱근', abs: '절댓값' },
  c: { printf: '형식대로 찍어요', scanf: '키보드로 값 받기', int: '정수 상자', double: '실수 상자', char: '글자 상자', return: '값을 돌려줘요', while: '참인 동안 반복', for: '정해진 만큼 반복', if: '조건이 참이면', else: '그 밖에는', break: '반복을 멈춰요', strlen: '글자 수', strcpy: '글자 복사', strcmp: '글자 비교(같으면 0)', strcat: '글자 이어 붙이기', main: '프로그램 시작', void: '돌려주는 값 없음', struct: '여러 칸 묶음', sqrt: '제곱근', toupper: '대문자로' },
  m: { disp: '값을 보여 줘요', fprintf: '형식대로 찍어요', input: '키보드로 값 받기', length: '길이(개수)', numel: '모든 칸 수', sum: '모두 더해요', mean: '평균', max: '가장 큰 값', min: '가장 작은 값', round: '반올림', mod: '나머지', zeros: '0으로 채운 행렬', ones: '1로 채운 행렬', size: '크기', end: '묶음 끝', function: '함수 만들기', while: '참인 동안 반복', for: '차례로 하나씩', if: '조건이 참이면', elseif: '아니고 이 조건이면', else: '그 밖에는', num2str: '수를 글자로', strcmp: '글자가 같은가', sqrt: '제곱근', abs: '절댓값', sort: '정렬', find: '참인 자리 번호' }
};
// 고르기(순수): 만든 이름 먼저, 그다음 배운 낱말. 최대 max 개, 치는 낱말과 같으면 뺌.
export function suggest(prefix, { made = [], learned = [], lang = 'py', max = 6 } = {}) {
  if (!prefix || prefix.length < 2) return [];
  const seen = new Set(), out = [];
  const add = (w, kind) => { if (seen.has(w) || w === prefix || !w.startsWith(prefix)) return; seen.add(w); out.push({ w, kind, desc: kind === 'made' ? '내가 만든 이름' : (DESC[lang]?.[w] || '배운 낱말') }); };
  for (const w of [...made].sort()) add(w, 'made');
  const known = w => (DESC[lang]?.[w] ? 0 : 1);
  for (const w of [...learned].sort((a, b) => known(a) - known(b) || a.length - b.length || a.localeCompare(b))) add(w, 'learned');
  return out.slice(0, max);
}
// 커서 앞의 치는 중인 낱말
export function prefixAt(text, pos, lang) {
  const before = String(text).slice(0, pos), m = before.match(lang === 'r' ? /[A-Za-z_.][\w.]*$/ : /[A-Za-z_]\w*$/);
  if (!m) return '';
  // 글자(따옴표) 안이나 주석 안이면 안 띄움
  const line = before.slice(before.lastIndexOf('\n') + 1);
  let q = null;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (q) { if (ch === '\\' && lang !== 'm') { i++; continue; } if (ch === q) q = null; continue; }
    if (ch === '"' || (ch === "'" && (lang === 'py' || lang === 'r'))) { q = ch; continue; }
    if (ch === "'" && lang === 'm' && !/[\w)\]}.']/.test(line.slice(0, i).trimEnd().slice(-1))) { q = ch; continue; } // MATLAB: 이름·) 뒤의 ' 는 전치
    if ((lang === 'c' && line.startsWith('//', i)) || (lang === 'm' && ch === '%') || ((lang === 'py' || lang === 'r') && ch === '#')) return '';
  }
  return q ? '' : m[0];
}

// ---------- 화면 ----------
export function setupAutocomplete({ editor, lang, pool, isOn, put }) {
  const wrap = editor.closest('.codewrap');
  const box = document.createElement('div'); box.id = 'acBox'; box.className = 'ac-box'; box.hidden = true; box.setAttribute('role', 'listbox');
  wrap.append(box);
  let list = [], sel = 0, word = '';
  const ctx = document.createElement('canvas').getContext('2d');
  function close() { box.hidden = true; list = []; }
  function draw() {
    box.replaceChildren();
    list.forEach((x, i) => {
      const row = document.createElement('div'); row.className = 'ac-row' + (i === sel ? ' on' : '') + (x.kind === 'made' ? ' made' : ''); row.setAttribute('role', 'option');
      const b = document.createElement('b'); b.textContent = x.w; const sm = document.createElement('small'); sm.textContent = x.desc;
      row.append(b, sm); row.onmousedown = e => { e.preventDefault(); sel = i; pick(); };
      box.append(row);
    });
    const foot = document.createElement('div'); foot.className = 'ac-foot'; foot.textContent = 'Tab·Enter 넣기 · Esc 닫기 · 배운 낱말만'; box.append(foot);
  }
  function place() {
    const s = editor.selectionStart, before = editor.value.slice(0, s), lines = before.split('\n'), cs = getComputedStyle(editor);
    const lh = parseFloat(cs.lineHeight), padT = parseFloat(cs.paddingTop) || 0, padL = parseFloat(cs.paddingLeft) || 0;
    ctx.font = cs.font;
    const x = ctx.measureText(lines[lines.length - 1].replace(/\t/g, '    ').slice(0, Math.max(0, lines[lines.length - 1].length - word.length))).width;
    let left = editor.offsetLeft + padL + x - editor.scrollLeft, top = editor.offsetTop + padT + lines.length * lh - editor.scrollTop + 2;
    left = Math.max(4, Math.min(left, wrap.clientWidth - box.offsetWidth - 4));
    box.style.left = left + 'px'; box.style.top = top + 'px';
  }
  function refresh() {
    if (!isOn() || editor.readOnly || editor.selectionStart !== editor.selectionEnd) return close();
    const lg = lang(); word = prefixAt(editor.value, editor.selectionStart, lg);
    const after = editor.value[editor.selectionStart];
    if (word.length < 2 || (after && /[\w.]/.test(after))) return close();
    const p = pool();
    list = suggest(word, { made: madeIn(editor.value, lg), learned: p, lang: lg });
    if (!list.length) return close();
    sel = 0; draw(); box.hidden = false; place();
  }
  function pick() {
    const x = list[sel]; if (!x) return close();
    const s = editor.selectionStart; close();
    put(x.w.slice(word.length), s, s);
  }
  editor.addEventListener('input', e => { if (e.isComposing) return; refresh(); });
  editor.addEventListener('keydown', e => {
    if (box.hidden || e.isComposing) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { sel = (sel + (e.key === 'ArrowDown' ? 1 : list.length - 1)) % list.length; draw(); e.preventDefault(); e.stopImmediatePropagation(); }
    else if ((e.key === 'Tab' && !e.shiftKey) || e.key === 'Enter') { e.preventDefault(); e.stopImmediatePropagation(); pick(); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); close(); }
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'Home' || e.key === 'End') close();
  }, true);
  for (const ev of ['blur', 'scroll', 'mousedown']) editor.addEventListener(ev, close);
  return { close, refresh, isOpen: () => !box.hidden };
}
