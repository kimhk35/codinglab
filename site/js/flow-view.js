// 순서도 화면(조각 8): 결과 칸의 「순서도」 탭, 한 줄씩 보기의 순서도, 크게 보기, 그림으로 저장
import { flowChart, FLOW_MERGE_AT } from './flow.js';
import { watchLine } from './stepper.js';

const $ = id => document.getElementById(id);

export function setupFlow({ editor, lang, fileName }) {
  const con = document.querySelector('.console');
  let tab = 'out', last = '', timer = 0, poll = 0, cur = -1, stepping = false;

  const note = r => r.err ? (r.err.line ? `${r.err.line}번째 줄에서 그리기를 멈췄어요. ${r.err.why}.` : r.err.why)
    : r.count > FLOW_MERGE_AT ? '코드가 길어서 이어지는 계산 줄은 한 상자로 묶었어요.' : r.count ? '상자를 누르면 그 코드 줄을 짚어 줘요.' : '코드를 쓰면 여기에 순서도가 그려져요.';
  function draw(host) {
    const r = flowChart(editor.value, lang());
    host.innerHTML = r.svg;
    return note(r);
  }
  function refresh(force) {
    const key = lang() + '\n' + editor.value;
    if (!force && key === last) return;
    last = key;
    if (tab === 'flow') $('flowMsg').textContent = draw($('flowView'));
    if (stepping && !$('stepFlow').hidden) draw($('stepFlow'));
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
    con.classList.toggle('show-flow', t === 'flow');
    $('flowPane').hidden = t !== 'flow';
    $('outTab').setAttribute('aria-selected', String(t === 'out'));
    $('flowTab').setAttribute('aria-selected', String(t === 'flow'));
    clearInterval(poll);
    if (t === 'flow') { refresh(true); poll = setInterval(refresh, 700); }   // 실습을 바꾸거나 처음 코드로 되돌려도 따라 그린다
  }
  $('outTab').onclick = () => setTab('out');
  $('flowTab').onclick = () => setTab('flow');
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

  $('flowBig').onclick = () => { $('flowBigView').innerHTML = flowChart(editor.value, lang()).svg; paint(); $('flowDialog').showModal(); };
  $('flowPng').onclick = async () => {
    const r = flowChart(editor.value, lang());
    if (!r.svg) { $('flowMsg').textContent = '저장할 순서도가 없어요.'; return; }
    const url = URL.createObjectURL(new Blob([r.svg], { type: 'image/svg+xml' })), img = new Image();
    try { await new Promise((ok, no) => { img.onload = ok; img.onerror = no; img.src = url; }); }
    catch { $('flowMsg').textContent = '그림을 만들지 못했어요.'; return; }
    finally { setTimeout(() => URL.revokeObjectURL(url), 1000); }
    const k = Math.min(2, 8000 / Math.max(r.width, r.height)), c = document.createElement('canvas');
    c.width = Math.round(r.width * k); c.height = Math.round(r.height * k);
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.scale(k, k); x.drawImage(img, 0, 0);
    c.toBlob(b => {
      const a = document.createElement('a'), name = (fileName() || 'code').replace(/\.[^.]+$/, '') + '-순서도.png';
      a.href = URL.createObjectURL(b); a.download = name; document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      $('flowMsg').textContent = `「${name}」으로 저장했어요.`;
    }, 'image/png');
  };

  // 한 줄씩 보기: 순서도를 함께 보면 지금 줄 상자가 빛난다
  const showStepFlow = on => {
    $('stepFlow').hidden = !on; $('stepFlowBtn').setAttribute('aria-pressed', String(on));
    if (on) draw($('stepFlow'));
    paint();
  };
  $('stepFlowBtn').onclick = () => showStepFlow($('stepFlow').hidden);
  watchLine(line => { cur = line; paint(); });

  return {
    showOutput: () => { if (tab !== 'out') setTab('out'); },
    stepping(on) {
      stepping = on;
      if (on) showStepFlow(tab === 'flow');
      else { $('stepFlow').hidden = true; cur = -1; paint(); }
    }
  };
}
