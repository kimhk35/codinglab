// 한 줄씩 보기의 말풍선 문장을 만든다 (순수 함수). 결과는 <b> 만 들어간 안전한 HTML.
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const b = s => `<b>${esc(s)}</b>`;
// 받침에 따라 을/를
const eul = v => { const c = String(v).trim().slice(-1); const code = c.charCodeAt(0);
  if (code >= 0xac00 && code <= 0xd7a3) return (code - 0xac00) % 28 ? '을' : '를';
  if (/[013678]/.test(c)) return '을'; if (/[2459]/.test(c)) return '를'; return '을(를)'; };

function changes(prev, step) {
  const scope = step.locals || step.globals, before = prev ? (prev.func === step.func ? (prev.locals || prev.globals) : (step.locals ? {} : prev.globals)) : {};
  const out = [];
  for (const [k, val] of Object.entries(scope)) {
    if (!(k in before)) out.push({ k, v: val.v, t: val.t, n: val.n, keys: val.keys, born: true });
    else if (before[k].v !== val.v || before[k].n !== val.n) out.push({ k, v: val.v, t: val.t, born: false, grew: (val.t === '리스트' || val.items != null) && before[k].n != null && val.n > before[k].n,
      // C 배열: 칸 하나만 바뀌었으면 그 칸 번호
      cell: (val.t === '배열' || val.t === '구조체') && before[k].items && val.items ? val.items.findIndex((x, i) => x !== before[k].items[i]) : -1, items: val.items, keys: val.keys });
  }
  return out;
}

export function describeStep(prev, step, lineText) {
  const t = String(lineText || '').trim();
  if (prev && prev.depth != null && step.depth != null && step.depth !== prev.depth) {
    if (step.depth > prev.depth) return `함수 ${b(step.func)} 안으로 ${prev.func === step.func ? '새로 ' : ''}들어가요. 받은 값을 이름표 상자에 넣어요.`;
    return `함수 ${b(prev.func)}에서 값을 돌려받고 ${step.func ? `함수 ${b(step.func)}` : '바깥 코드'}로 돌아와요.`;
  }
  if (prev?.depth == null && step.func && (!prev || prev.func !== step.func)) return `함수 ${b(step.func)} 안으로 들어가요. 받은 값을 이름표 상자에 넣어요.`;
  const ch = changes(prev, step);
  if (/^for\b/.test(t) && ch.length) return `반복: ${b(ch[0].k)}는 ${esc(ch[0].v)}`;
  if (/^def\b/.test(t)) { const name = (t.match(/^def\s+(\w+)/) || [])[1] || ''; return `함수 ${b(name)}를 만들어요. 아직 실행하지는 않아요.`; }
  // R: 이름 <- function(…) {
  const rf = t.match(/^([\w.]+)\s*(?:<-|=)\s*function\b/);
  if (rf) return `함수 ${b(rf[1])}를 만들어요. 아직 실행하지는 않아요.`;
  const parts = ch.map(c => c.t === '함수' ? `함수 ${b(c.k)}를 만들었어요` : c.born && c.t === '값 없음' ? `${b(c.k)} 상자를 만들어요. 아직 값을 넣지 않았어요`
    : c.born && c.t === '배열' ? `${b(c.k)} 배열(칸 ${c.n}개)을 만들어요`
    : c.born && c.t === '구조체' ? `${b(c.k)} 구조체 상자(칸: ${esc(c.keys.join(', '))})를 만들어요`
    : c.cell >= 0 && !c.born ? `${b(c.keys ? c.k + '.' + c.keys[c.cell] : c.k + '[' + c.cell + ']')}에 ${esc(c.items[c.cell])}${eul(c.items[c.cell])} 넣어요` : c.grew ? `${b(c.k)} 끝에 칸이 붙었어요` : c.born ? `${b(c.k)} 상자를 만들고 ${esc(c.v)}${eul(c.v)} 넣어요` : `${b(c.k)}에 ${esc(c.v)}${eul(c.v)} 넣어요`);
  const sentence = parts.length ? parts.join(', ') + '.' : '';
  const tail = /^(if|elif)\b/.test(t) ? '조건을 확인해요.' : /^\}?\s*else\b(?!\s*if)/.test(t) ? '조건이 맞지 않아 else 쪽으로 가요.'
    : /^\}?\s*else\s+if\b/.test(t) ? '조건을 확인해요.'
    : /^while\b/.test(t) ? '반복 조건을 확인해요.' : /^return\b/.test(t) ? '값을 돌려주고 함수를 나가요.'
    : /\b(print|cat|printf)\s*\(/.test(t) ? '화면에 보여 줘요.' : /\b(input|readline|scanf)\s*\(/.test(t) ? '입력값을 읽어요.' : '';
  if (sentence && tail) return sentence + ' ' + tail;
  return sentence || tail || '이 줄을 실행해요.';
}
