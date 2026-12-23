// 수학과 함께 코딩(C-3)의 수학 글: [[분자|분모]] → 위아래 분수, √{…} → 윗줄 있는 제곱근, 줄바꿈 → 줄.
// 분수는 빗금(3/4)으로 보여 주지 않는다(사용자 규칙). parseMath 는 화면 없이 도는 순수 함수(단위 시험).

// 글을 조각으로 나눈다: { t: 'text', v } · { t: 'frac', top, bot } · { t: 'sqrt', v } · { t: 'br' }
export function parseMath(src) {
  const out = [], s = String(src ?? '');
  let i = 0, text = '';
  const flush = () => { if (text) out.push({ t: 'text', v: text }); text = ''; };
  while (i < s.length) {
    if (s.startsWith('[[', i)) {
      const end = s.indexOf(']]', i + 2), bar = s.indexOf('|', i + 2);
      if (end > 0 && bar > 0 && bar < end) { flush(); out.push({ t: 'frac', top: parseMath(s.slice(i + 2, bar)), bot: parseMath(s.slice(bar + 1, end)) }); i = end + 2; continue; }
    }
    if (s.startsWith('√{', i)) {
      let depth = 1, j = i + 2;
      while (j < s.length && depth) { if (s[j] === '{') depth++; else if (s[j] === '}') depth--; j++; }
      if (!depth) { flush(); out.push({ t: 'sqrt', v: parseMath(s.slice(i + 2, j - 1)) }); i = j; continue; }
    }
    if (s[i] === '\n') { flush(); out.push({ t: 'br' }); i++; continue; }
    text += s[i++];
  }
  flush();
  return out;
}

// 화면 읽기 프로그램용 말: 분수는 「4분의 3」
export function mathSpeech(src) {
  const say = parts => parts.map(p => p.t === 'text' ? p.v : p.t === 'frac' ? ` ${say(p.bot)}분의 ${say(p.top)} ` : p.t === 'sqrt' ? ` 루트 ${say(p.v)} ` : ' ').join('');
  return say(parseMath(src)).replace(/\s+/g, ' ').trim();
}

export function mathNodes(src) {
  const frag = document.createDocumentFragment();
  const build = (parts, into) => {
    for (const p of parts) {
      if (p.t === 'text') into.append(p.v);
      else if (p.t === 'br') into.append(document.createElement('br'));
      else if (p.t === 'frac') {
        const f = document.createElement('span'), a = document.createElement('span'), b = document.createElement('span');
        f.className = 'mfrac'; build(p.top, a); build(p.bot, b); f.append(a, b); into.append(f);
      } else {
        const r = document.createElement('span'), v = document.createElement('span');
        r.className = 'msqrt'; v.className = 'msqrt-in'; build(p.v, v); r.append('√', v); into.append(r);
      }
    }
  };
  build(parseMath(src), frag);
  return frag;
}
