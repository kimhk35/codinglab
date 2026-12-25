// 시각화용 순수 계산. 화면 k 에서 "이미 실행한 단계"는 steps[0..k-1], 지금 상태는 steps[k] 이다.

const inRange = (r, L) => Boolean(r) && L >= r[0] && L <= r[1];

/** k 화면까지 줄마다 실행된 횟수 { 줄: 횟수 } */
export function lineCounts(steps, k) {
  const c = {};
  for (let j = 0; j < Math.min(k, steps.length); j++) { const L = steps[j].line; if (L > 0 && !steps[j].back) c[L] = (c[L] || 0) + 1; }
  return c;
}

// 반복 머리 줄을 몸통에서 되돌아와 다시 실행한 단계인가
function isBack(steps, j, loop) {
  const s = steps[j];
  if (s.back || s.line !== loop.line) return false;
  let i = j - 1; while (i >= 0 && (steps[i].back || steps[i].depth > s.depth)) i--;
  const p = steps[i];
  return Boolean(p) && p.depth === s.depth && p.line > loop.line && p.line <= loop.end;
}

/** 반복마다 되돌아간 횟수 [{ from: 몸통 끝 줄, to: 머리 줄, n }] (0번은 뺌) */
export function loopBacks(steps, meta, k) {
  const out = [];
  for (const loop of meta?.loops || []) {
    let n = 0;
    for (let j = 1; j < Math.min(k, steps.length); j++) if (isBack(steps, j, loop)) n++;
    if (n) out.push({ from: loop.end, to: loop.line, n });
  }
  return out;
}

/** 방금 실행한 단계가 이 반복 안이면 몇 번째 반복인지(0부터), 밖이면 null */
export function loopIndex(steps, meta, k, loop) {
  const last = k - 1;
  if (last < 0 || !steps[last] || !inRange([loop.line, loop.end], steps[last].line)) return null;
  const depth = steps[last].depth;
  let heads = 0;
  for (let j = last; j >= 0; j--) {
    const s = steps[j];
    if (s.depth > depth || s.back) continue; // 반복 안에서 부른 함수 속, 돌아옴 단계
    if (s.depth < depth || !inRange([loop.line, loop.end], s.line)) break;
    if (s.line === loop.line) heads++;
  }
  return Math.max(0, heads - 1);
}

const innermostLoop = (meta, L) => (meta?.loops || []).filter(l => inRange([l.line, l.end], L)).sort((a, b) => b.line - a.line)[0] || null;

/** 출력 줄마다 찍은 코드 줄과 몇 번째 반복인지 [{ text, line, iter }] */
export function outputSources(steps, meta) {
  const chars = []; // [글자, 찍은 단계]
  for (let j = 1; j < steps.length; j++) {
    const prev = steps[j - 1].out || '', cur = steps[j].out || '';
    for (const ch of cur.slice(prev.length)) chars.push([ch, j - 1]);
  }
  const lines = []; let text = '', src = null;
  const close = endSrc => {
    const j = src ?? endSrc, L = steps[j].line, loop = innermostLoop(meta, L);
    lines.push({ text, line: L, iter: loop ? loopIndex(steps, meta, j + 1, loop) : null });
    text = ''; src = null;
  };
  for (const [ch, j] of chars) { if (ch === '\n') close(j); else { if (src === null) src = j; text += ch; } }
  if (text) close(src);
  return lines;
}

/** 숫자 변수의 값이 바뀐 지점들 [{ step, v }] (0..k 화면 상태 기준) */
export function series(steps, name, k) {
  const pts = [];
  for (let j = 0; j <= Math.min(k, steps.length - 1); j++) {
    const s = steps[j], val = (s.locals && s.locals[name]) || s.globals?.[name];
    if (!val || val.t !== '수') continue;
    const v = Number(val.v);
    if (Number.isNaN(v)) continue;
    if (!pts.length || pts[pts.length - 1].v !== v) pts.push({ step: j, v });
  }
  return pts;
}

/** 조건 줄(steps[j])의 결과: 몸통으로 갔으면 true, 아니면 false, 알 수 없으면 null */
export function condTaken(steps, meta, j) {
  const s = steps[j], info = meta?.conds?.[s?.line];
  if (!info) return null;
  for (let i = j + 1; i < steps.length; i++) {
    const t = steps[i];
    if (t.depth > s.depth || t.back) continue;
    if (t.depth < s.depth) return false;
    return inRange(info.body, t.line);
  }
  return null;
}

/** k 화면까지 조건 때문에 건너뛴 줄(각 조건의 가장 최근 결과 기준) */
export function skippedLines(steps, meta, k) {
  const latest = new Map();
  const forget = (a, b) => { for (const L of [...latest.keys()]) if (L >= a && L <= b) latest.delete(L); };
  for (let j = 0; j < Math.min(k, steps.length); j++) {
    if (steps[j].back) continue;
    const L0 = steps[j].line;
    // 반복 머리나 바깥 조건을 다시 지나면, 그 안쪽 조건의 지난 결정은 지운다
    for (const loop of meta?.loops || []) if (loop.line === L0) forget(loop.line + 1, loop.end);
    const info = meta?.conds?.[L0];
    if (info) { if (info.body) forget(info.body[0], info.body[1]); if (info.orelse) forget(info.orelse[0], info.orelse[1]); }
    if (!info || info.kind === 'while') continue;
    const v = condTaken(steps, meta, j);
    if (v !== null) latest.set(steps[j].line, v);
  }
  const out = new Set();
  const add = (a, b) => { for (let L = a; L <= b; L++) out.add(L); };
  for (const [line, taken] of latest) {
    const info = meta.conds[line];
    if (taken) {
      if (info.orelse) add(info.body[1] + 1, info.orelse[1]); // else:/elif 머리 줄 + 그쪽 몸통
    } else add(info.body[0], info.body[1]);
  }
  return out;
}

/** 오류 메시지에서 학생 코드의 줄(1부터)과, 문법 오류면 칸(앞 공백을 뺀 코드 기준, 0부터) */
export function errorLocation(raw) {
  const text = String(raw || '');
  // R: "line 3: …" / "line 2 col 5: …" (칸은 앞 공백을 뺀 기준으로 실행기가 계산해 둔다)
  const rm = text.match(/^line (\d+)(?: col (\d+))?: /);
  if (rm) return { line: Number(rm[1]), col: rm[2] == null ? null : Number(rm[2]) };
  // C(picoc): "file.c:3:10 메시지"
  const cm = text.match(/file\.c:(\d+):\d+/);
  if (cm) return { line: Number(cm[1]), col: null };
  const re = /File "<exec>", line (\d+)/g;
  let m, line = null, at = -1;
  while ((m = re.exec(text))) { line = Number(m[1]); at = m.index; }
  if (line === null) return null;
  let col = null;
  if (/^(SyntaxError|IndentationError|TabError)\b/m.test(text)) {
    const after = text.slice(at).split('\n');
    const caret = after.findIndex((l, i) => i > 0 && /^\s*\^+\s*$/.test(l));
    if (caret > 1) col = after[caret].indexOf('^') - (after[caret - 1].length - after[caret - 1].trimStart().length);
  }
  return { line, col };
}

// R-3 호출 더미 줄: 위가 지금 실행 중인 함수, 돌려준 값은 맨 위에 잠깐, 맨 아래는 바깥
export function pileRows(stack, ret) {
  const fs = stack.filter(f => f.func !== '<module>');
  if (!fs.length && !ret) return [];
  const short = vars => Object.entries(vars).filter(([, v]) => v.t !== '함수').slice(0, 3).map(([n, v]) => `${n} = ${String(v.v).length > 12 ? String(v.v).slice(0, 11) + '…' : v.v}`).join(', ');
  const rows = fs.map((f, i) => ({ func: f.func, args: short(f.vars), now: i === fs.length - 1 && !ret })).reverse();
  if (ret) rows.unshift({ func: ret.func, args: '', back: ret.v });
  rows.push({ func: '바깥(처음 코드)', args: '', base: true });
  return rows;
}
