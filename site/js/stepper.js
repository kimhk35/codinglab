// 한 줄씩 보기: 추적 기록(steps)을 앞뒤로 넘기며 지금 줄·변수 상자·출력을 보여 준다.
import { describeStep } from './explain-step.js';
import { skippedLines, condTaken, loopIndex, lineCounts, loopBacks, outputSources, series, pileRows } from './viz.js';

const $ = id => document.getElementById(id);
function node(tag, cls, txt) { const el = document.createElement(tag); if (cls) el.className = cls; if (txt !== undefined) el.textContent = txt; return el; }

// 3D 책상이 듣는다: 묶음(바깥·함수)마다 상자 목록. 닫히면 null
let onBoxes = () => {};
export const watchBoxes = fn => { onBoxes = fn; };
// 순서도가 듣는다: 지금 줄 번호(0 = 끝, -1 = 없음)
let onLine = () => {};
export const watchLine = fn => { onLine = fn; };
const boxData = (fr, prev, title, top) => ({
  title, top, vars: Object.entries(fr.vars).map(([name, v]) => {
    const at = v.items && top ? pointerAt(name, fr.func === '<module>' ? null : fr.func) : null;
    return { name, v: v.v, t: v.t, items: v.items || null, keys: v.t === '딕셔너리' ? v.keys : null, n: v.n ?? 0, at: at ? at.i : -1, before: prev?.[name]?.n ?? v.n ?? 0, changed: !prev || !(name in prev) || prev[name].v !== v.v };
  })
});

let steps = [], lines = [], k = 0, traceOk = true, meta = { conds: {}, loops: [] }, graphVar = null;

// 패널을 열고 기록을 보여 준다. trace: runner.trace 결과, code: 추적한 코드
export function openStepper(trace, code) {
  steps = trace.steps; lines = code.split('\n'); k = 0; traceOk = trace.ok; meta = trace.meta || { conds: {}, loops: [] }; graphVar = null;
  $('stepSlider').max = String(steps.length);
  $('stepNote').textContent = trace.truncated ? '앞의 1000단계만 보여 줘요. 반복이 끝나지 않는지 살펴보세요.' : trace.ok ? '' : '오류가 난 곳까지 보여 줘요.';
  $('editor').readOnly = true;
  document.querySelector('.console').hidden = true;
  $('stepPanel').hidden = false;
  show(0);
}

export function closeStepper() {
  onBoxes(null); onLine(-1);
  $('stepPanel').hidden = true; $('lineMark').hidden = true; $('codeMarks').replaceChildren(); $('condEval').hidden = true; $('linkMark').hidden = true;
  $('editor').readOnly = false;
  document.querySelector('.console').hidden = false;
}

function history(name, func, upto) {
  const vals = [];
  for (let j = 0; j <= upto; j++) {
    const s = steps[j]; const scope = func ? (s.func === func ? s.locals : null) : s.globals;
    const v = scope?.[name]?.v;
    if (v !== undefined && vals[vals.length - 1] !== v) vals.push(v);
  }
  return vals;
}

// for 반복이 이 리스트를 돌고 있으면 지금 꺼낸 자리 { i, name }
function pointerAt(listName, func) {
  const last = steps[k - 1];
  if (!last || (last.func || null) !== (func || null)) return null;
  for (const loop of meta.loops) {
    if (loop.kind !== 'for' || loop.iter !== listName || !loop.target) continue;
    const i = loopIndex(steps, meta, k, loop);
    if (i !== null) return { i, name: loop.target };
  }
  return null;
}

function boxGroup(title, scope, prevScope, func, upto, pointer = true) {
  const g = node('div', 'frame');
  if (title) g.append(node('div', 'frame-title', title));
  const row = node('div', 'boxes');
  const names = Object.keys(scope);
  if (!names.length) row.append(node('span', 'empty', '아직 만든 상자가 없어요.'));
  for (const n of names) {
    const val = scope[n];
    const changed = prevScope && (!(n in prevScope) || prevScope[n].v !== val.v);
    const box = node('div', 'box' + (changed ? ' changed' : '') + (changed && prevScope && !(n in prevScope) ? ' new' : ''));
    box.dataset.name = n;
    const tag = node('span', 'tag', n); tag.title = val.t;
    const hist = history(n, func, upto).slice(0, -1).slice(-4);
    const h = node('div', 'hist');
    hist.forEach(v => { h.append(node('s', '', v), document.createTextNode(' → ')); });
    if (val.items) {
      // B. 리스트는 번호 붙은 칸으로. 새로 붙은 칸, for 가 지금 꺼낸 칸을 표시한다.
      box.classList.add('list'); if (val.t === '딕셔너리') box.classList.add('dict');
      const before = prevScope?.[n]?.n ?? val.n, at = pointer ? pointerAt(n, func) : null;
      const row2 = node('div', 'cells');
      val.items.forEach((it, i) => {
        const c = node('div', 'cell' + (i >= before ? ' new' : '') + (at && at.i === i ? ' cur' : ''));
        const base = meta.base ?? 0;
        if (val.t === '딕셔너리') { c.append(node('div', 'dk', val.keys[i]), node('div', 'cv', it)); c.title = `${val.keys[i]} 서랍`; row2.append(c); return; }
        c.append(node('div', 'ptr', at && at.i === i ? '▼ ' + at.name : ''), node('div', 'cv', it), node('div', 'ci', val.keys ? val.keys[i] : `[${i + base}]` + (base === 0 && val.t === '리스트' && i === val.n - 1 ? ' [-1]' : '')));
        row2.append(c);
      });
      if (val.n > val.items.length) row2.append(node('div', 'more', `… ${val.n - val.items.length}칸 더`));
      if (!val.n) row2.append(node('div', 'cell empty-list', val.t === '벡터' ? '빈 벡터' : val.t === '딕셔너리' ? '빈 딕셔너리' : '빈 리스트'));
      box.append(tag, row2);
    } else box.append(tag, node('div', 'val' + (val.t === '글자' || val.t === '리스트' || val.t === '벡터' || val.t === '구조체' ? ' long' : ''), val.v), node('small', 'type', val.t), h);
    row.append(box);
  }
  g.append(row);
  return g;
}

function show(n) {
  k = Math.max(0, Math.min(steps.length, n));
  $('stepSlider').value = String(k);
  $('stepCount').textContent = `${k} / ${steps.length}`;
  $('stepPrev').disabled = k === 0; $('stepNext').disabled = k === steps.length;
  const cur = k ? steps[k - 1] : null;        // 방금 실행한 줄의 "직전" 상태
  const state = k < steps.length ? steps[k] : steps[steps.length - 1]; // 방금 줄을 실행한 "뒤" 상태
  if (cur && cur.line > 0) {
    // 지금 줄이 안 보이면 그 줄로 스크롤(넘길 때만. 학생이 직접 스크롤할 때는 건드리지 않는다)
    const ed = $('editor'), lh = parseFloat(getComputedStyle(ed).lineHeight), want = (cur.line - 1) * lh;
    if (want < ed.scrollTop || want > ed.scrollTop + ed.clientHeight - lh) ed.scrollTop = Math.max(0, want - lh * 2);
  }
  placeLineMark(cur);
  onLine(cur ? cur.line : -1, lineCounts(steps, k));
  $('stepSay').innerHTML = cur && cur.line === 0 ? '프로그램이 끝났어요. 상자에 남은 값과 실행 결과를 확인해 보세요.' : cur && k === steps.length && !traceOk ? '이 줄에서 오류가 났어요. 아래 오류 풀이를 확인하세요.' : !cur ? '「한 줄씩 ▶」을 눌러 코드가 움직이는 모습을 따라가 보세요.'
    : !state ? '' : describeStep(cur, state, lines[cur.line - 1] || '');
  const boxes = $('varBoxes'), frames = []; boxes.replaceChildren();
  if (state && k > 0) {
    // C. 함수 호출 카드: 바깥(모듈) 카드 위로 부른 함수의 카드가 쌓인다. 맨 위 카드가 지금 실행 중인 함수.
    const upto = Math.min(k, steps.length - 1);
    const stack = state.stack || [{ func: '<module>', vars: state.globals }, ...(state.locals ? [{ func: state.func, vars: state.locals }] : [])];
    const prevStack = cur.stack || [];
    stack.forEach((fr, i) => {
      const isTop = i === stack.length - 1, mod = fr.func === '<module>';
      const prev = prevStack[i] && prevStack[i].func === fr.func ? prevStack[i].vars : (mod ? cur.globals : {});
      const nth = stack.slice(1, i + 1).filter(x => x.func === fr.func).length, many = stack.filter(x => x.func === fr.func).length > 1;
      const title = mod ? (stack.length > 1 ? '바깥 상자' : '') : `${fr.func} 안의 상자` + (many ? ` (${nth}번째로 부른 것)` : '');
      frames.push(boxData(fr, prev, title, isTop));
      const g = boxGroup(title, fr.vars, prev, mod ? null : fr.func, isTop || mod ? upto : -1, isTop);
      g.dataset.func = fr.func;
      if (isTop && stack.length > 1) g.classList.add('top');
      boxes.append(g);
    });
  } else boxes.append(node('span', 'empty', '아직 만든 상자가 없어요.'));
  // 상자 칸은 아래에서 위로 쌓으므로(column-reverse) 호출 더미는 마지막에 넣어야 맨 위에 보인다
  if (state && k > 0) callPile(boxes, state.stack || [], k < steps.length && state.back ? state.ret : null);
  onBoxes(frames);
  const ret = $('retArrow'), rets = k > 0 && k < steps.length && state.back ? [state.ret] : null;
  ret.replaceChildren();
  if (rets) {
    for (const r of rets) ret.append(node('div', 'ret-row', `${r.func} 함수가 돌려준 값 ${r.v} → 부른 곳으로 돌아가요`));
    ret.hidden = false;
  } else ret.hidden = true;
  renderOut();
  renderGraph(state);
  renderCond(cur);
  renderMarks();
}

// R-3 호출 더미: 함수를 부를 때마다 위로 쌓이는 상자. 위가 지금 실행 중인 함수, 돌려준 값은 맨 위에 잠깐.
function callPile(boxes, stack, ret) {
  const rows = pileRows(stack, ret); if (!rows.length) return;
  const g = node('div', 'pile'); g.id = 'callPile';
  g.append(node('div', 'pile-title', '호출 더미 · 위가 지금'));
  for (const r of rows) {
    const row = node('div', 'pile-row' + (r.now ? ' now' : '') + (r.back !== undefined ? ' back' : '') + (r.base ? ' base' : ''));
    row.append(node('b', '', r.base || r.back !== undefined ? r.func : `${r.func}(${r.args})`));
    if (r.now) row.append(node('span', 'pile-tag', '← 지금'));
    if (r.back !== undefined) row.append(node('span', 'pile-tag', `${r.back} 돌려주고 빠져요 ↓`));
    g.append(row);
  }
  boxes.append(g);
}

function placeLineMark(cur) {
  const mark = $('lineMark');
  if (cur && cur.line > 0) {
    const { top, lh } = lineTop(cur.line);
    mark.style.top = top + 'px'; mark.style.height = lh + 'px';
    mark.dataset.line = String(cur.line); mark.hidden = false;
  } else { mark.hidden = true; delete mark.dataset.line; }
}

// 편집기 줄 위치(px). 스크롤을 반영한다.
function lineTop(L) {
  const ed = $('editor'), lh = parseFloat(getComputedStyle(ed).lineHeight);
  return { top: ed.offsetTop + (L - 1) * lh - ed.scrollTop, lh };
}

// A. 조건식 풀이: 방금 실행한 줄이 if·elif·while 이면 칩으로 풀어 보여 준다.
function renderCond(cur) {
  const box = $('condEval'), info = cur && meta.conds[cur.line];
  box.replaceChildren();
  const val = info ? (cur.cond ? cur.cond.val : condTaken(steps, meta, k - 1)) : null;
  if (!info || val === null || val === undefined) { box.hidden = true; return; }
  const chips = node('div', 'chips');
  const arrow = () => node('span', 'arrow', '→');
  chips.append(node('code', 'chip', info.src));
  if (cur.cond && cur.cond.sub !== info.src) chips.append(arrow(), node('code', 'chip', cur.cond.sub));
  const c = meta.lang === 'c'; // C 는 참을 1, 거짓을 0 으로 센다
  chips.append(arrow(), node('span', 'chip ' + (val ? 't' : 'f'), val ? (c ? '참 (1)' : '참 (True)') : (c ? '거짓 (0)' : '거짓 (False)')));
  const say = info.kind === 'while'
    ? (val ? '참이라 반복 몸통을 실행해요.' : '거짓이라 반복을 끝내고 다음으로 가요.')
    : val ? `참이라 ${info.body[0]}번째 줄로 가요.${info.orelse ? ' 다른 쪽은 건너뛰어요.' : ''}`
      : info.orelse ? `거짓이라 몸통을 건너뛰고 ${info.orelse[0]}번째 줄 쪽으로 가요.` : '거짓이라 몸통을 건너뛰어요.';
  box.append(chips, node('p', '', (cur.cond ? '' : '미리 계산하면 실행이 달라질 수 있는 조건이라 결과만 보여 줘요. ') + say));
  box.hidden = false;
}

// 편집기 위의 표시들(건너뛴 줄 등)
function renderMarks() {
  const host = $('codeMarks'); host.replaceChildren();
  if ($('stepPanel').hidden) return;
  for (const L of skippedLines(steps, meta, k)) {
    if (!(lines[L - 1] || '').trim()) continue;
    const { top, lh } = lineTop(L);
    const m = node('div', 'skipMark', '건너뜀'); m.dataset.line = String(L);
    m.style.top = top + 'px'; m.style.height = lh + 'px';
    host.append(m);
  }
  // D. 줄마다 실행 횟수(×n)
  const counts = lineCounts(steps, k);
  for (const [L, n] of Object.entries(counts)) {
    const { top, lh } = lineTop(Number(L));
    const c = node('span', 'countMark' + (n >= 5 ? ' hot' : n >= 2 ? ' warm' : ''), '×' + n); c.dataset.line = L;
    c.style.top = top + 'px'; c.style.height = lh + 'px';
    host.append(c);
  }
  // D. 반복 몸통 끝에서 머리 줄로 되돌아간 화살표
  const backs = loopBacks(steps, meta, k);
  if (!backs.length) return;
  const NS = 'http://www.w3.org/2000/svg', W = host.clientWidth, H = host.clientHeight;
  const svg = document.createElementNS(NS, 'svg'); svg.id = 'loopArrows';
  svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.innerHTML = '<defs><marker id="loopHead" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#ffc07c"/></marker></defs>';
  backs.forEach((b, i) => {
    const a = lineTop(b.from), t = lineTop(b.to), x = W - 100 - i * 40;
    const y1 = a.top + a.lh / 2, y2 = t.top + t.lh / 2, bend = 34;
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', `M ${x - 4} ${y1} C ${x + bend} ${y1}, ${x + bend} ${y2}, ${x + 2} ${y2}`);
    p.setAttribute('fill', 'none'); p.setAttribute('stroke', '#ffc07c'); p.setAttribute('stroke-width', '2.5'); p.setAttribute('marker-end', 'url(#loopHead)');
    const label = document.createElementNS(NS, 'text');
    label.setAttribute('class', 'loopLabel'); label.setAttribute('x', x - 10); label.setAttribute('y', (y1 + y2) / 2 + 4); label.setAttribute('text-anchor', 'end');
    label.textContent = `${b.n}번 되돌아감`;
    svg.append(p, label);
  });
  host.append(svg);
}
$('editor').addEventListener('scroll', () => {
  if ($('stepPanel').hidden) return;
  placeLineMark(k ? steps[k - 1] : null); renderMarks(); $('linkMark').hidden = true;
});

$('stepNext').onclick = () => show(k + 1);
$('stepPrev').onclick = () => show(k - 1);
$('stepSlider').addEventListener('input', () => show(Number($('stepSlider').value)));

// E. 실행 결과를 줄마다 나눠, 누르면 그 줄을 찍은 코드 줄을 짚어 준다.
function renderOut() {
  const out = $('stepOut'); out.replaceChildren(); $('linkMark').hidden = true;
  if (k === 0 || !steps.length) return;
  const idx = Math.min(k, steps.length - 1);
  outputSources(steps.slice(0, idx + 1), meta).forEach(src => {
    const d = node('div', 'outLine', src.text); d.tabIndex = 0;
    const go = () => linkTo(src, d);
    d.addEventListener('click', go); d.addEventListener('mouseenter', go); d.addEventListener('focus', go);
    out.append(d);
  });
}
function linkTo(src, el) {
  document.querySelectorAll('#stepOut .outLine.on').forEach(x => x.classList.remove('on'));
  el.classList.add('on');
  const m = $('linkMark'), { top, lh } = lineTop(src.line);
  m.style.top = top + 'px'; m.style.height = lh + 'px'; m.dataset.line = String(src.line); m.hidden = false;
  const say = $('stepSay'); say.replaceChildren();
  say.append('결과의 「', node('b', '', src.text || '빈 줄'), `」 줄은 ${src.line}번째 줄이 찍었어요${src.iter !== null && src.iter !== undefined ? ` (${src.iter + 1}번째 반복)` : ''}.`);
}

// F. 숫자 변수의 값 변화 꺾은선. 기본은 가장 많이 바뀐 변수, 상자 이름표를 누르면 그 변수.
function renderGraph(state) {
  const wrap = $('graphWrap'), svg = $('valueGraph');
  if (k === 0 || !state) { wrap.hidden = true; return; }
  const idx = Math.min(k, steps.length - 1);
  const names = [...new Set([...Object.keys(state.globals || {}), ...Object.keys(state.locals || {})])];
  const all = names.map(n => ({ n, pts: series(steps, n, idx) }));
  const chosen = all.find(x => x.n === graphVar && x.pts.length >= 2) || all.filter(x => x.pts.length >= 3).sort((a, b) => b.pts.length - a.pts.length)[0];
  if (!chosen) { wrap.hidden = true; return; }
  const pts = chosen.pts.slice(-30), vs = pts.map(p => p.v);
  const lo = Math.min(...vs), hi = Math.max(...vs), span = hi - lo || 1;
  const X = i => 30 + (pts.length === 1 ? 0 : i * (430 / (pts.length - 1))), Y = v => 120 - ((v - lo) / span) * 95;
  const NS = 'http://www.w3.org/2000/svg', mk = (tag, attrs, text) => { const e = document.createElementNS(NS, tag); for (const [a, v] of Object.entries(attrs)) e.setAttribute(a, v); if (text !== undefined) e.textContent = text; return e; };
  svg.replaceChildren(mk('line', { x1: 20, y1: 132, x2: 470, y2: 132, stroke: '#4a6177' }),
    mk('polyline', { points: pts.map((p, i) => X(i) + ',' + Y(p.v)).join(' '), fill: 'none', stroke: '#8fd3b0', 'stroke-width': 3 }));
  pts.forEach((p, i) => {
    const c = mk('circle', { cx: X(i), cy: Y(p.v), r: 5, fill: i === pts.length - 1 ? '#ffc07c' : '#8fd3b0', class: 'pt' }); c.dataset.v = String(p.v);
    svg.append(c);
    if (pts.length <= 12 || i === pts.length - 1 || i === 0) svg.append(mk('text', { x: X(i), y: Y(p.v) - 10, 'text-anchor': 'middle', class: 'gv' }, String(p.v)));
  });
  svg.setAttribute('aria-label', `${chosen.n}의 값 변화: ${vs.join(', ')}`);
  $('graphName').textContent = `— ${chosen.n}${chosen.pts.length > 30 ? ' (최근 30번)' : ''}`;
  wrap.hidden = false;
}
$('varBoxes').addEventListener('click', e => {
  const tag = e.target.closest('.tag'); if (!tag) return;
  graphVar = tag.closest('.box').dataset.name; show(k);
});
