// 순서도 화면(조각 8): 결과 칸의 「순서도」 탭, 한 줄씩 보기의 순서도, 크게 보기, 그림으로 저장
import { flowChart, FLOW_MERGE_AT } from './flow.js';
import { watchLine } from './stepper.js';
import { lineCounts, outputSources } from './viz.js';
import { describeStep } from './explain-step.js';

const $ = id => document.getElementById(id);

export function setupFlow({ editor, lang, fileName, trace, openRoom, designer = () => null }) {
  const con = document.querySelector('.console');
  let tab = 'out', last = '', timer = 0, poll = 0, cur = -1, stepping = false;
  let heat = null, heatKey = '', stepCounts = null;   // heat = 「지나간 길 보기」로 센 { 줄: 횟수 }

  const note = r => r.err ? (r.err.line ? `${r.err.line}번째 줄에서 그리기를 멈췄어요. ${r.err.why}.` : r.err.why)
    : r.count > FLOW_MERGE_AT ? '코드가 길어서 이어지는 계산 줄은 한 상자로 묶었어요.' : r.count ? '상자를 누르면 그 코드 줄을 짚어 줘요.' : '코드를 쓰면 여기에 순서도가 그려져요.';
  const key = () => lang() + '\n' + editor.value;
  const lineText = n => (editor.value.split('\n')[n - 1] || '').trim();
  function heatNote(r) {
    if (!r.cold.length) return '모든 상자를 한 번 이상 지나갔어요. 주황색이 진할수록 많이 지나간 길이에요.';
    const shown = r.cold.slice(0, 2).map(n => `${n}번째 줄(${lineText(n).slice(0, 24)})`).join(', ');
    return `${shown}${r.cold.length > 2 ? ` 등 ${r.cold.length}곳` : ''}은 한 번도 실행되지 않았어요. 다른 입력값으로도 시험해 보세요.`;
  }
  function draw(host, counts = null) {
    const r = flowChart(editor.value, lang(), { counts });
    host.innerHTML = r.svg;
    return counts && !r.err ? heatNote(r) : note(r);
  }
  const mainCounts = () => heat && heatKey === key() ? heat : null;
  function refresh(force) {
    const k = key();
    if (!force && k === last) return;
    last = k;
    if (heat && heatKey !== k) { heat = null; paintHeatBtn(); }   // 코드를 고치면 흔적은 지운다
    if (tab === 'flow') $('flowMsg').textContent = draw($('flowView'), mainCounts());
    if (stepping && !$('stepFlow').hidden) draw($('stepFlow'), stepCounts);
    paint();
  }
  // 지금 줄(cur)의 상자를 빛낸다. 0 = 프로그램 끝
  function paint() {
    document.querySelectorAll('.flow-svg .fn[data-lines]').forEach(g => g.classList.toggle('on', cur > 0 && g.dataset.lines.split(' ').includes(String(cur))));
    document.querySelectorAll('.flow-svg .fn[data-end="main"]').forEach(g => g.classList.toggle('on', cur === 0));
    for (const box of [$('stepFlow'), $('flowView')]) {
      const on = box.querySelector('.fn.on');
      if (!on || box.hidden || !box.clientHeight) continue;
      const r = on.getBoundingClientRect(), b = box.getBoundingClientRect(), k = box.clientHeight / (b.height || 1);
      if (r.top < b.top || r.bottom > b.bottom) box.scrollTop += (r.top - b.top - b.height / 2 + r.height / 2) * k;
    }
  }
  function setTab(t) {
    tab = t;
    con.classList.toggle('show-flow', t !== 'out');
    $('flowPane').hidden = t !== 'flow'; $('designPane').hidden = t !== 'design';
    for (const [id, v] of [['outTab', 'out'], ['flowTab', 'flow'], ['designTab', 'design']]) $(id).setAttribute('aria-selected', String(t === v));
    clearInterval(poll);
    if (t === 'flow') { paintHeatBtn(); refresh(true); poll = setInterval(refresh, 700); }   // 실습을 바꾸거나 처음 코드로 되돌려도 따라 그린다
    if (t === 'design') { designer()?.render(); poll = setInterval(() => designer()?.refresh(), 700); }
  }
  $('outTab').onclick = () => setTab('out');
  $('flowTab').onclick = () => setTab('flow');
  $('designTab').onclick = () => setTab('design');
  editor.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(refresh, 250); });
  // 편집 중에는 글쇠 자리의 줄 상자를 옅게 짚어 준다
  const caret = () => { if (tab !== 'flow' || stepping) return; cur = editor.value.slice(0, editor.selectionStart).split('\n').length; paint(); };
  editor.addEventListener('click', caret); editor.addEventListener('keyup', caret);

  // 상자 누르기 → 그 코드 줄 고르기
  function pick(e) {
    const g = e.target.closest('.fn[data-lines]');
    if (!g) return;
    const n = Number(g.dataset.lines.split(' ')[0]), lines = editor.value.split('\n');
    if (!stepping) {
      const at = lines.slice(0, n - 1).reduce((s, l) => s + l.length + 1, 0);
      editor.focus({ preventScroll: true }); editor.setSelectionRange(at, at + (lines[n - 1] || '').length);
      const lh = parseFloat(getComputedStyle(editor).lineHeight) || 20;
      editor.scrollTop = Math.max(0, (n - 3) * lh);
      cur = n; paint();
    }
    $('flowMsg').textContent = `${n}번째 줄: ${(lines[n - 1] || '').trim()}`;
    if (e.currentTarget.id === 'flowBigView') $('flowDialog').close();
  }
  for (const id of ['flowView', 'stepFlow', 'flowBigView']) $(id).addEventListener('click', pick);

  // 지나간 길 보기: 입력칸 값으로 한 번 돌려 보고 칠한다. 다시 누르면 지운다
  function paintHeatBtn() {
    const on = Boolean(mainCounts()), b = $('flowHeat');
    b.setAttribute('aria-pressed', String(on)); b.textContent = on ? '흔적 지우기' : '👣 지나간 길 보기';
    b.disabled = lang() === 'm';
    b.title = lang() === 'm' ? 'MATLAB 은 이 사이트에서 실행하지 않아서 지나간 길을 셀 수 없어요' : '입력칸의 값으로 한 번 돌려 보고, 어디를 몇 번 지나갔는지 칠해요';
  }
  $('flowHeat').onclick = async () => {
    if (mainCounts()) { heat = null; paintHeatBtn(); refresh(true); return; }
    const k = key(), b = $('flowHeat');
    b.disabled = true; b.textContent = '돌려 보는 중…';
    const t = await trace(editor.value);
    b.disabled = false;
    if (!t || t.error === 'KeyboardInterrupt' || key() !== k) { paintHeatBtn(); $('flowMsg').textContent = t ? '멈췄어요.' : '지금은 돌려 볼 수 없어요. 실행이 끝난 뒤 다시 눌러 주세요.'; return; }
    heat = lineCounts(t.steps, t.steps.length); heatKey = k;
    paintHeatBtn(); refresh(true);
    if (!t.ok) $('flowMsg').textContent = '오류가 난 곳까지 칠했어요. ' + $('flowMsg').textContent;
    if (t.truncated) $('flowMsg').textContent = '앞의 1000단계까지만 칠했어요. ' + $('flowMsg').textContent;
  };

  $('flowBig').onclick = () => { $('flowBigView').innerHTML = flowChart(editor.value, lang(), { counts: stepping ? stepCounts : mainCounts() }).svg; paint(); $('flowDialog').showModal(); };
  $('flowPng').onclick = () => {
    const r = flowChart(editor.value, lang(), { counts: mainCounts() });
    if (!r.svg) { $('flowMsg').textContent = '저장할 순서도가 없어요.'; return; }
    savePng(r, (fileName() || 'code').replace(/\.[^.]+$/, '') + '-순서도.png', t => { $('flowMsg').textContent = t; });
  };
  async function savePng(r, name, say) {
    const url = URL.createObjectURL(new Blob([r.svg], { type: 'image/svg+xml' })), img = new Image();
    try { await new Promise((ok, no) => { img.onload = ok; img.onerror = no; img.src = url; }); }
    catch { say('그림을 만들지 못했어요.'); return; }
    finally { setTimeout(() => URL.revokeObjectURL(url), 1000); }
    const k = Math.min(2, 8000 / Math.max(r.width, r.height)), c = document.createElement('canvas');
    c.width = Math.round(r.width * k); c.height = Math.round(r.height * k);
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.scale(k, k); x.drawImage(img, 0, 0);
    c.toBlob(b => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(b); a.download = name; document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      say(`「${name}」으로 저장했어요.`);
    }, 'image/png');
  }

  // 3D 순서도 길: 한 번 돌려 본 기록을 판 옆의 단추로 넘기며 공을 옮긴다(3D가 안 되면 같은 판을 창으로)
  let room = null;   // { t, code, lines, api, k }
  function roomShow(n) {
    const R = room; if (!R) return;
    const steps = R.t.steps; R.k = Math.max(0, Math.min(steps.length, n));
    const k = R.k, cur = k ? steps[k - 1] : null, state = k < steps.length ? steps[k] : steps[steps.length - 1];
    $('frSlider').max = String(steps.length); $('frSlider').value = String(k);
    $('frCount').textContent = `${k} / ${steps.length}`;
    $('frPrev').disabled = k === 0; $('frNext').disabled = k === steps.length;
    const line = cur ? cur.line : -1;
    $('frSay').innerHTML = !cur ? '「한 줄씩 ▶」을 누르면 공이 출발해요.' : line === 0 ? '프로그램이 끝났어요. 공이 「끝」에 왔어요.'
      : `<b>${line}번째 줄</b> <code></code><br>` + (state ? describeStep(cur, state, R.lines[line - 1] || '') : '');
    const code = $('frSay').querySelector('code'); if (code) code.textContent = (R.lines[line - 1] || '').trim();
    const fr = state?.stack?.at(-1)?.vars || state?.locals || state?.globals || {};
    $('frVars').replaceChildren(...Object.entries(fr).map(([name, v]) => { const d = document.createElement('span'); d.className = 'fr-var'; d.textContent = `${name} = ${v.v}`; return d; }));
    if (!$('frVars').children.length) $('frVars').textContent = '아직 만든 상자가 없어요.';
    $('frOut').textContent = k ? outputSources(steps.slice(0, Math.min(k, steps.length - 1) + 1), R.t.meta).map(o => o.text).join('\n') : '';
    const counts = lineCounts(steps, k);
    R.api?.move(line, counts, flowChart(R.code, R.lang, { counts }).paths);
  }
  $('frPrev').onclick = () => roomShow(room ? room.k - 1 : 0);
  $('frNext').onclick = () => roomShow(room ? room.k + 1 : 0);
  $('frSlider').oninput = () => roomShow(Number($('frSlider').value));
  $('flowRoom').onclick = async () => {
    if (lang() === 'm') { $('flowMsg').textContent = 'MATLAB 은 이 사이트에서 실행하지 않아서 3D 길을 따라갈 수 없어요.'; return; }
    const b = $('flowRoom'), code = editor.value, chart = flowChart(code, lang());
    if (!chart.svg) { $('flowMsg').textContent = '그릴 순서도가 없어요.'; return; }
    b.disabled = true; const label = b.textContent; b.textContent = '돌려 보는 중…';
    const t = await trace(code);
    b.disabled = false; b.textContent = label;
    if (!t || t.error === 'KeyboardInterrupt' || !t.steps.length) { $('flowMsg').textContent = '지금은 돌려 볼 수 없어요. 실행이 끝난 뒤 다시 눌러 주세요.'; return; }
    room = { t, code, lang: lang(), lines: code.split('\n'), api: null, k: 0 };
    const data = { chart, bind: api => { if (room) { room.api = api; roomShow(room.k); } } };
    if (!openRoom('flow', data)) { $('flowRoomPanel').showModal(); roomShow(0); }
  };
  $('flowRoomPanel').addEventListener('close', () => { room = null; });

  // 한 줄씩 보기: 순서도를 함께 보면 지금 줄 상자가 빛난다
  const showStepFlow = on => {
    $('stepFlow').hidden = !on; $('stepFlowBtn').setAttribute('aria-pressed', String(on));
    if (on) draw($('stepFlow'), stepCounts);
    paint();
  };
  $('stepFlowBtn').onclick = () => showStepFlow($('stepFlow').hidden);
  watchLine((line, counts) => {
    cur = line; stepCounts = counts || null;
    if (stepping && !$('stepFlow').hidden) draw($('stepFlow'), stepCounts);   // 지금까지 지나간 만큼 칠해지며 늘어난다
    paint();
  });

  return {
    showOutput: () => { if (tab !== 'out') setTab('out'); },
    leaveDesign: () => { if (tab === 'design') setTab('out'); },
    savePng,
    stepping(on) {
      stepping = on;
      if (on) showStepFlow(tab === 'flow');
      else { $('stepFlow').hidden = true; cur = -1; stepCounts = null; paint(); }
    }
  };
}
