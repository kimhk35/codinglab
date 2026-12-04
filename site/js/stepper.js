// 한 줄씩 보기: 추적 기록(steps)을 앞뒤로 넘기며 지금 줄·변수 상자·출력을 보여 준다.
import { describeStep } from './explain-step.js';

const $ = id => document.getElementById(id);
function node(tag, cls, txt) { const el = document.createElement(tag); if (cls) el.className = cls; if (txt !== undefined) el.textContent = txt; return el; }

let steps = [], lines = [], k = 0, traceOk = true;

// 패널을 열고 기록을 보여 준다. trace: runner.trace 결과, code: 추적한 코드
export function openStepper(trace, code) {
  steps = trace.steps; lines = code.split('\n'); k = 0; traceOk = trace.ok;
  $('stepSlider').max = String(steps.length);
  $('stepNote').textContent = trace.truncated ? '앞의 1000단계만 보여 줘요. 반복이 끝나지 않는지 살펴보세요.' : trace.ok ? '' : '오류가 난 곳까지 보여 줘요.';
  $('editor').readOnly = true;
  document.querySelector('.console').hidden = true;
  $('stepPanel').hidden = false;
  show(0);
}

export function closeStepper() {
  $('stepPanel').hidden = true; $('lineMark').hidden = true;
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

function boxGroup(title, scope, prevScope, func, upto) {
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
    box.append(tag, node('div', 'val' + (val.t === '글자' || val.t === '리스트' ? ' long' : ''), val.v), node('small', 'type', val.t), h);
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
  const mark = $('lineMark');
  if (cur && cur.line > 0) {
    const ed = $('editor'), cs = getComputedStyle(ed), lh = parseFloat(cs.lineHeight);
    const want = (cur.line - 1) * lh;
    if (want < ed.scrollTop || want > ed.scrollTop + ed.clientHeight - lh) ed.scrollTop = Math.max(0, want - lh * 2);
    mark.style.top = (ed.offsetTop + want - ed.scrollTop) + 'px'; mark.style.height = lh + 'px';
    mark.dataset.line = String(cur.line); mark.hidden = false;
  } else { mark.hidden = true; delete mark.dataset.line; }
  $('stepSay').innerHTML = cur && cur.line === 0 ? '프로그램이 끝났어요. 상자에 남은 값과 실행 결과를 확인해 보세요.' : cur && k === steps.length && !traceOk ? '이 줄에서 오류가 났어요. 아래 오류 풀이를 확인하세요.' : !cur ? '「한 줄씩 ▶」을 눌러 코드가 움직이는 모습을 따라가 보세요.'
    : !state ? '' : describeStep(cur, state, lines[cur.line - 1] || '');
  const boxes = $('varBoxes'); boxes.replaceChildren();
  if (state && k > 0) {
    boxes.append(boxGroup(state.locals ? '바깥 상자' : '', state.globals, cur.globals, null, Math.min(k, steps.length - 1)));
    if (state.locals) boxes.append(boxGroup(`${state.func} 안의 상자`, state.locals, cur.func === state.func ? cur.locals : {}, state.func, Math.min(k, steps.length - 1)));
  } else boxes.append(node('span', 'empty', '아직 만든 상자가 없어요.'));
  $('stepOut').textContent = state && k > 0 ? state.out : '';
}

$('stepNext').onclick = () => show(k + 1);
$('stepPrev').onclick = () => show(k - 1);
$('stepSlider').addEventListener('input', () => show(Number($('stepSlider').value)));
