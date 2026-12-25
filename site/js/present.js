// 수업 발표 모드(R-5): 교실 프로젝터용 큰 화면. 실습 화면(평면·3D)은 그대로 두고, 그 위에 덮는 창 #presentPanel 에
// 지금 코드·지금 줄·설명·변수 상자·실행 결과를 크게 비춘다. 선생님은 키보드로 넘긴다.
//  → 한 줄씩 다음(처음이면 한 줄씩 보기 시작) · ← 이전 줄 · Enter 실행 · PageDown/PageUp 다음·이전 실습 · Esc 끝내기
import { colorHtml } from './editor-help.js';

const $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

// 키 → 할 일(화면 없는 순수 함수, 시험용)
export function presentAction(key, stepping) {
  if (key === 'ArrowRight' || key === ' ') return stepping ? 'stepNext' : 'stepStart';
  if (key === 'ArrowLeft') return stepping ? 'stepPrev' : null;
  if (key === 'Enter') return 'run';
  if (key === 'PageDown') return 'nextLesson';
  if (key === 'PageUp') return 'prevLesson';
  return null;
}

// opts: { info() → { head, lang }, nextLesson(), prevLesson() }
export function setupPresent(opts) {
  const dlg = $('presentPanel'), body = $('presentBody');
  let raf = 0, obs = null;
  const stepping = () => !$('stepPanel').hidden;
  const press = id => { const b = $(id); if (b && !b.disabled) b.click(); };
  function act(a) {
    if (a === 'stepStart') press('stepBtn');
    else if (a === 'stepNext') press('stepNext');
    else if (a === 'stepPrev') press('stepPrev');
    else if (a === 'run') { if (stepping()) press('stepExit'); press('runBtn'); }
    else if (a === 'nextLesson') { if (stepping()) press('stepExit'); opts.nextLesson(); }
    else if (a === 'prevLesson') { if (stepping()) press('stepExit'); opts.prevLesson(); }
    later();
  }
  const later = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => setTimeout(paint, 30)); };
  function paint() {
    if (!dlg.open) return;
    const { head, lang } = opts.info(), on = stepping();
    const mark = $('lineMark'), cur = on && !mark.hidden ? Number(mark.dataset.line) : 0;
    const lines = $('editor').value.split('\n').map(t => colorHtml(t, lang)); // 줄마다 칠함(여러 줄 span 이 잘리지 않게)
    const top = el('div', 'pr-top');
    top.append(el('b', 'pr-head', '📽️ 발표 모드 · ' + head), el('span', 'pr-count', on ? '한 줄씩 ' + $('stepCount').textContent : ''));
    const pre = el('div', 'pr-code');
    lines.forEach((h, i) => { const row = el('div', 'pr-line' + (i + 1 === cur ? ' cur' : '')); const no = el('span', 'pr-no', String(i + 1)), c = el('code'); c.innerHTML = h || ' '; row.append(no, c); pre.append(row); });
    const side = el('div', 'pr-side');
    if (on) {
      const say = el('p', 'pr-say'); say.innerHTML = $('stepSay').innerHTML; side.append(say);
      const mem = el('div', 'pr-vars step-mem'); mem.innerHTML = $('varBoxes').innerHTML; side.append(el('h4', '', '변수 상자'), mem);
      side.append(el('h4', '', '실행 결과'), el('pre', 'pr-out', $('stepOut').textContent || ' '));
    } else {
      side.append(el('h4', '', '실행 결과'), el('pre', 'pr-out', $('out').textContent || '(아직 실행하지 않았어요)'));
      const fb = $('feedback').textContent.trim(); if (fb) side.append(el('p', 'pr-fb', fb));
    }
    const keys = el('div', 'pr-keys');
    const k = (label, a, title) => { const b = el('button', 'pr-key', label); b.type = 'button'; b.title = title; b.onclick = () => act(a); return b; };
    keys.append(k('◀ 이전 줄', 'stepPrev', '← 키'), k(on ? '다음 줄 ▶' : '한 줄씩 보기 ▶', on ? 'stepNext' : 'stepStart', '→ 키'), k('▶ 실행', 'run', 'Enter 키'),
      k('이전 실습', 'prevLesson', 'PageUp 키'), k('다음 실습', 'nextLesson', 'PageDown 키'), el('span', 'pr-hint', '← → 줄 · Enter 실행 · PageUp/Down 실습 · Esc 끝내기'));
    keys.firstChild.disabled = !on;
    body.replaceChildren(top, el('div', 'pr-main'), keys);
    body.querySelector('.pr-main').append(pre, side);
    pre.querySelector('.cur')?.scrollIntoView({ block: 'center' });
  }
  dlg.addEventListener('keydown', e => {
    if (e.target.closest?.('input,textarea,select')) return;
    const a = presentAction(e.key, stepping());
    if (a) { e.preventDefault(); act(a); }
  });
  dlg.addEventListener('close', () => { obs?.disconnect(); obs = null; document.body.classList.remove('presenting'); });
  return {
    open() {
      if (!dlg.open) dlg.showModal();
      document.body.classList.add('presenting');
      obs = new MutationObserver(later);
      for (const id of ['stepSay', 'out', 'varBoxes', 'lineMark', 'guide', 'feedback', 'stepOut']) { const n = $(id); if (n) obs.observe(n, { childList: true, subtree: true, characterData: true, attributes: id === 'lineMark' }); }
      paint(); dlg.focus();
    },
    paint
  };
}
