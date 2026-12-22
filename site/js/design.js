// 설계도(순서도 8-3): 코드를 쓰기 전에 상자를 놓아 흐름을 짜고, 그 흐름에서 코드 뼈대를 만든다. 화면과 상관없는 순수 함수.
// 설계도 = { main: [마디] }, 마디 = { k: 'do'|'io'|'if'|'loop', text, then?, els?, body? }
// 목록 주소: 'm'(맨 바깥) · 'm.2t'(main[2]의 예 쪽) · 'm.2e'(아니오 쪽) · 'm.2b'(반복 몸통). 마디 주소 = 목록 주소 + '.' + 번호
export const DESIGN_MAX = 120;
export const KINDS = { do: '할 일·계산', io: '보이기·입력', if: '만약(조건)', loop: '반복' };
const SUB = { t: 'then', e: 'els', b: 'body' };

export const emptyDesign = () => ({ main: [] });
export function cleanDesign(d) {
  const ok = n => n && typeof n === 'object' && KINDS[n.k] && typeof n.text === 'string';
  const fix = list => (Array.isArray(list) ? list : []).filter(ok).map(n => ({
    k: n.k, text: n.text.slice(0, 80),
    ...(n.k === 'if' ? { then: fix(n.then), els: fix(n.els) } : n.k === 'loop' ? { body: fix(n.body) } : {})
  }));
  return { main: fix(d?.main) };
}
export const countDesign = list => list.reduce((s, n) => s + 1 + countDesign(n.then || []) + countDesign(n.els || []) + countDesign(n.body || []), 0);

export function listAt(d, path) {
  let list = d.main;
  for (const m of String(path).slice(1).matchAll(/\.(\d+)([teb])/g)) { list = list?.[+m[1]]?.[SUB[m[2]]]; if (!list) return null; }
  return path === 'm' || /^m(\.\d+[teb])+$/.test(path) ? list : null;
}
const split = nodePath => { const i = nodePath.lastIndexOf('.'); return [nodePath.slice(0, i), Number(nodePath.slice(i + 1))]; };
export function nodeAt(d, nodePath) { const [lp, i] = split(nodePath); return listAt(d, lp)?.[i] || null; }

// 넣기·고치기·지우기: 새 설계도를 돌려준다(원래 것은 그대로)
export function insertNode(d, slot, k, text) {
  const nd = structuredClone(d), [lp, i] = slot.split(':'), list = listAt(nd, lp);
  if (!list || !KINDS[k] || countDesign(nd.main) >= DESIGN_MAX) return null;
  const n = { k, text: String(text || '').trim().slice(0, 80) || KINDS[k], ...(k === 'if' ? { then: [], els: [] } : k === 'loop' ? { body: [] } : {}) };
  list.splice(Math.max(0, Math.min(list.length, Number(i))), 0, n);
  return nd;
}
export function editNode(d, nodePath, text) {
  const nd = structuredClone(d), n = nodeAt(nd, nodePath);
  if (!n) return null;
  n.text = String(text || '').trim().slice(0, 80) || n.text; return nd;
}
export function removeNode(d, nodePath) {
  const nd = structuredClone(d), [lp, i] = split(nodePath), list = listAt(nd, lp);
  if (!list?.[i]) return null;
  list.splice(i, 1); return nd;
}
export const inside = n => n ? countDesign(n.then || []) + countDesign(n.els || []) + countDesign(n.body || []) : 0;

// 순서도 그리기용 마디로: 마디마다 번호(줄 자리)를 붙이고, 번호 → 마디 주소 표를 함께 돌려준다
export function designToFlow(d) {
  const paths = {}; let id = 0;
  const conv = (list, lp) => {
    const out = list.map((n, i) => {
      const np = `${lp}.${i}`, line = ++id; paths[line] = np;
      if (n.k === 'if') return { k: 'if', line, cond: /\?$/.test(n.text) ? n.text : n.text + ' ?', then: conv(n.then, np + 't'), els: conv(n.els, np + 'e') };
      if (n.k === 'loop') return { k: 'loop', line, text: [n.text], out: '끝나면', body: conv(n.body, np + 'b') };
      return { k: n.k, line, lines: [line], text: n.text };
    });
    out.$id = lp; return out;
  };
  return { list: conv(d.main, 'm'), paths };
}

// ---------- 코드 뼈대 ----------
// 코드처럼 쓴 글(영문·기호만)은 코드로, 쉬운 말은 설명 줄(주석)로
// 따옴표 안의 글(한글 등)은 빼고 본다: print("끝", total) 은 코드
export const looksCode = t => { const u = t.replace(/"[^"]*"|'[^']*'/g, '""'); return /^[\x20-\x7e]+$/.test(u) && /[=()<>[\]+\-*/%]|^\w+$/.test(u.trim()); };
const cond = t => t.replace(/\s*\?\s*$/, '').trim();
const q = t => t.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
const LANG = {
  py: {
    note: '#', ind: '    ', start: [], end: [],
    do: t => looksCode(t) ? [t] : [`# ${t}`],
    io: t => looksCode(t) ? [t] : [`print("${q(t)}")  # 고쳐 쓰세요`],
    if: t => looksCode(cond(t)) ? `if ${cond(t)}:` : `if True:  # ${cond(t)} — 조건을 고쳐 쓰세요`,
    elseHead: 'else:', close: null, empty: 'pass',
    loop: t => /^(for|while)\b/.test(t) ? t.replace(/:?\s*$/, ':') : looksCode(cond(t)) ? `while ${cond(t)}:` : `for i in range(3):  # ${cond(t)} — 반복을 고쳐 쓰세요`
  },
  r: {
    note: '#', ind: '  ', start: [], end: [],
    do: t => looksCode(t) ? [t] : [`# ${t}`],
    io: t => looksCode(t) ? [t] : [`cat("${q(t)}\\n")  # 고쳐 쓰세요`],
    if: t => looksCode(cond(t)) ? `if (${cond(t)}) {` : `if (TRUE) {  # ${cond(t)} — 조건을 고쳐 쓰세요`,
    elseHead: '} else {', close: '}', empty: null,
    loop: t => /^(for|while)\s*\(/.test(t) ? t.replace(/\s*\{?\s*$/, ' {') : looksCode(cond(t)) ? `while (${cond(t)}) {` : `for (i in 1:3) {  # ${cond(t)} — 반복을 고쳐 쓰세요`
  },
  c: {
    note: '//', ind: '    ', start: ['#include <stdio.h>', '', 'int main(void) {'], end: ['    return 0;', '}'],
    do: t => looksCode(t) ? [t.replace(/;?\s*$/, ';')] : [`// ${t}`],
    io: t => looksCode(t) ? [t.replace(/;?\s*$/, ';')] : [`printf("${q(t)}\\n");  // 고쳐 쓰세요`],
    if: t => looksCode(cond(t)) ? `if (${cond(t)}) {` : `if (1) {  // ${cond(t)} — 조건을 고쳐 쓰세요`,
    elseHead: '} else {', close: '}', empty: null,
    loop: t => /^(for|while)\s*\(/.test(t) ? t.replace(/\s*\{?\s*$/, ' {') : looksCode(cond(t)) ? `while (${cond(t)}) {` : `for (int i = 0; i < 3; i++) {  // ${cond(t)} — 반복을 고쳐 쓰세요`
  }
};
export function designToCode(d, lang) {
  const L = LANG[lang] || LANG.py, out = [...L.start], base = lang === 'c' ? 1 : 0;
  const pad = n => L.ind.repeat(n);
  const block = (list, depth) => {
    const from = out.length;
    for (const n of list) {
      if (n.k === 'if') {
        out.push(pad(depth) + L.if(n.text)); block(n.then, depth + 1);
        if (n.els.length) { out.push(pad(depth) + L.elseHead); block(n.els, depth + 1); }
        if (L.close) out.push(pad(depth) + L.close);
      } else if (n.k === 'loop') {
        out.push(pad(depth) + L.loop(n.text)); block(n.body, depth + 1);
        if (L.close) out.push(pad(depth) + L.close);
      } else for (const s of L[n.k](n.text)) out.push(pad(depth) + s);
    }
    // Python 은 설명 줄(주석)만 있는 칸이 오류라 자리 지킴 줄을 둔다
    if (L.empty && out.slice(from).every(x => x.trim().startsWith(L.note))) out.push(pad(depth) + L.empty);
  };
  if (!d.main.length) out.push(pad(base) + `${L.note} 설계도가 비어 있어요`);
  block(d.main, base);
  out.push(...L.end);
  return out.join('\n') + '\n';
}
