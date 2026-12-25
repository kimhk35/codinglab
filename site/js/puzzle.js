// 코드 조각 맞추기(R-1) 화면. 창 #puzzlePanel 의 #puzzleBody 에 그린다.
// 조각 누르기 = 내 코드 끝에 붙이기 · 내 코드 줄의 ▲▼ = 자리 바꾸기 · ◀▶ = 들여쓰기(tab 퍼즐) · ✕ = 조각으로 되돌리기 · 끌어서 옮기기(마우스)
import { shuffled, judge, piece } from './puzzle-check.js';
import { norm } from './quiz-check.js';

const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const btn = (cls, text, title) => { const b = el('button', cls, text); b.type = 'button'; if (title) { b.title = title; b.setAttribute('aria-label', title); } return b; };

// opts: { items: [{ p, id }], solved: Set(id), lang, title, outLabel, run(code, stdin) → {ok, stdout, error} | null, onSolved(id), leaveLabel, onLeave }
export function renderPuzzle(root, opts) {
  const { items, lang } = opts, solved = new Set(opts.solved || []);
  let at = Math.max(0, items.findIndex(x => !solved.has(x.id))), state = null;
  root.replaceChildren();
  const head = el('div', 'pz-head'), tabs = el('div', 'pz-tabs'), body = el('div', 'pz-main');
  head.append(el('p', 'pz-lead', opts.title || '섞인 줄을 바른 순서로 놓아요'), tabs);
  root.append(head, body);

  function paintTabs() {
    tabs.replaceChildren(...items.map((x, k) => {
      const b = btn('pz-tab' + (k === at ? ' on' : '') + (solved.has(x.id) ? ' done' : ''), (solved.has(x.id) ? '✓ ' : '') + (k + 1), `${k + 1}번 퍼즐 ${x.p.t}${solved.has(x.id) ? ' (풀었음)' : ''}`);
      b.onclick = () => { at = k; open(); }; return b;
    }));
  }
  function open() {
    const { p } = items[at];
    state = { pool: shuffled(p).map((x, n) => ({ ...x, key: n, lv: 0 })), ans: [], tries: 0, done: false };
    if (!p.tab) state.pool.forEach(x => { x.lv = piece(x.raw, lang).lv; });
    paintTabs(); paint();
  }
  const move = (x, to) => {
    state.pool = state.pool.filter(y => y !== x); state.ans = state.ans.filter(y => y !== x);
    (to === 'ans' ? state.ans : state.pool).push(x); clearMarks(); paint();
  };
  const clearMarks = () => { body.querySelector('.pz-msg')?.replaceChildren(); };
  let drag = null;
  function lineEl(x, where, k) {
    const { p } = items[at], row = el('div', 'pz-line' + (x.mark ? ' ' + x.mark : ''));
    row.dataset.key = x.key; row.draggable = !state.done;
    const shown = p.tab ? x.raw.trim() : x.raw.replace(/^\s+/, s => s.replace(/ /g, '\u00a0'));
    const code = el('code', 'pz-code', shown);
    if (p.tab && where === 'ans') code.style.paddingLeft = (0.6 + 1.6 * (x.lv || 0)) + 'em';
    if (where === 'ans') row.append(el('span', 'pz-no', String(k + 1)));
    row.append(code);
    if (where === 'pool') { row.title = '눌러서 내 코드에 붙이기'; row.tabIndex = 0; row.setAttribute('role', 'button'); row.onclick = () => !state.done && move(x, 'ans');
      row.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); row.click(); body.querySelector('.pz-pool .pz-line')?.focus(); } }; }
    else if (!state.done) {
      const tools = el('span', 'pz-tools');
      if (p.tab) {
        const l = btn('pz-t', '◀', '들여쓰기 줄이기'), r = btn('pz-t', '▶', '들여쓰기 늘리기');
        l.disabled = !(x.lv > 0); r.disabled = x.lv >= 3;
        l.onclick = () => { x.lv--; clearMarks(); paint(); }; r.onclick = () => { x.lv++; clearMarks(); paint(); };
        tools.append(l, r);
      }
      const up = btn('pz-t', '▲', '위로'), dn = btn('pz-t', '▼', '아래로'), out = btn('pz-t pz-x', '✕', '조각으로 되돌리기');
      up.disabled = k === 0; dn.disabled = k === state.ans.length - 1;
      up.onclick = () => { [state.ans[k - 1], state.ans[k]] = [state.ans[k], state.ans[k - 1]]; clearMarks(); paint(); };
      dn.onclick = () => { [state.ans[k + 1], state.ans[k]] = [state.ans[k], state.ans[k + 1]]; clearMarks(); paint(); };
      out.onclick = () => move(x, 'pool');
      tools.append(up, dn, out); row.append(tools);
    }
    row.ondragstart = e => { drag = x; e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', String(x.key)); } catch { /* 무시 */ } };
    row.ondragover = e => { if (drag && where === 'ans') { e.preventDefault(); row.classList.add('over'); } };
    row.ondragleave = () => row.classList.remove('over');
    row.ondrop = e => {
      if (!drag || where !== 'ans') return; e.preventDefault(); e.stopPropagation();
      const x0 = drag; drag = null; state.pool = state.pool.filter(y => y !== x0); state.ans = state.ans.filter(y => y !== x0);
      const k2 = state.ans.indexOf(x); state.ans.splice(k2 < 0 ? state.ans.length : k2, 0, x0); clearMarks(); paint();
    };
    return row;
  }
  function zone(where) {
    const z = el('div', 'pz-zone pz-' + where);
    z.ondragover = e => { if (drag) e.preventDefault(); };
    z.ondrop = e => { if (!drag) return; e.preventDefault(); const x = drag; drag = null; move(x, where); };
    return z;
  }
  function paint() {
    const { p } = items[at];
    body.replaceChildren();
    body.append(el('h3', 'pz-title', `${at + 1}. ${p.t}`), el('p', 'pz-q', p.q));
    if (p.stdin?.length) body.append(el('p', 'pz-stdin', '입력: ' + p.stdin.join(' / ')));
    const cols = el('div', 'pz-cols');
    const left = el('div', 'pz-col'), right = el('div', 'pz-col');
    left.append(el('b', 'pz-cap', state.done ? '남은 조각' : `조각 ${state.pool.length}개 — 눌러서 붙여요`));
    const zp = zone('pool'); state.pool.forEach(x => zp.append(lineEl(x, 'pool')));
    if (!state.pool.length) zp.append(el('p', 'pz-empty', state.done ? '' : '조각을 다 썼어요'));
    left.append(zp);
    right.append(el('b', 'pz-cap', '내 코드' + (p.tab ? ' — ◀ ▶ 로 들여쓰기도 맞춰요' : '')));
    const za = zone('ans'); state.ans.forEach((x, k) => za.append(lineEl(x, 'ans', k)));
    if (!state.ans.length) za.append(el('p', 'pz-empty', '여기에 차례대로 쌓여요'));
    right.append(za);
    cols.append(left, right); body.append(cols);
    const row = el('div', 'pz-row'), msg = el('div', 'pz-msg');
    if (!state.done) {
      const go = btn('pz-go', '맞춰 보기'), reset = btn('pz-reset', '처음부터');
      go.disabled = !state.ans.length; go.onclick = check; reset.onclick = open;
      row.append(go, reset);
      if (state.tries >= 3) { const show = btn('pz-reset', '정답 보기'); show.onclick = reveal; row.append(show); }
    } else {
      const next = items.findIndex((x, k) => k > at && !solved.has(x.id)), any = items.findIndex(x => !solved.has(x.id));
      const n = next >= 0 ? next : any;
      if (n >= 0) { const b = btn('pz-go', '다음 퍼즐 ▶'); b.onclick = () => { at = n; open(); }; row.append(b); }
      const leave = btn('pz-reset', opts.leaveLabel || '닫기'); leave.onclick = () => opts.onLeave?.(); row.append(leave);
    }
    body.append(row, msg);
    if (state.result) msg.append(...state.result());
  }
  async function check() {
    const { p, id } = items[at], j = judge(p, state.ans, lang);
    state.tries++;
    let ok = j.exact, other = false, out = null;
    if (!ok && j.sameSet && opts.run && (!p.tab || j.wrong.length)) {
      // 순서가 달라도 같은 결과면 정답(예: 서로 상관없는 두 줄의 순서)
      const r = await opts.run(j.code, p.stdin || []);
      if (r?.ok && norm(r.stdout) === norm(p.out)) { ok = true; other = true; out = r.stdout; }
    }
    if (ok) {
      state.done = true; state.ans.forEach(x => { x.mark = 'ok'; });
      const first = !solved.has(id); solved.add(id); if (first) opts.onSolved?.(id);
      state.result = () => {
        const box = el('div', 'pz-ok');
        box.append(el('b', '', other ? '정답! 다른 순서지만 결과가 같아요.' : '정답!'), el('p', '', p.why));
        box.append(el('small', '', opts.outLabel || '실행 결과'), el('pre', 'pz-out', out ?? p.out));
        return [box];
      };
      paintTabs(); paint(); return;
    }
    // 틀림: 처음엔 첫 틀린 줄만, 두 번째부터 틀린 줄 모두 표시
    state.ans.forEach(x => { x.mark = ''; });
    const marks = state.tries >= 2 ? j.wrong : (j.firstWrong >= 0 ? [j.firstWrong] : []);
    marks.forEach(k => { if (state.ans[k]) state.ans[k].mark = 'bad'; });
    let say;
    if (j.usedExtra) say = '가짜 조각이 하나 섞여 있어요. 이 문제에 필요 없는 줄을 빼 보세요.';
    else if (j.missing > 0) say = `아직 안 쓴 조각이 ${j.missing}개 있어요.`;
    else if (p.tab && j.wrong.length && j.wrong.every(k => state.ans[k] && state.ans[k].raw.trim() === piece(p.lines[k], lang).text)) say = '줄 순서는 맞아요. 들여쓰기(◀ ▶)를 다시 봐요.';
    else say = state.tries >= 2 ? '빨간 줄들의 자리를 다시 생각해 봐요.' : `${(j.firstWrong >= 0 ? j.firstWrong : state.ans.length) + 1}번째 줄부터 다시 생각해 봐요.`;
    state.result = () => [el('p', 'pz-bad', say + (state.tries >= 3 ? ' 막히면 「정답 보기」를 눌러도 돼요.' : ''))];
    paint();
  }
  function reveal() {
    const { p } = items[at];
    const all = [...state.ans, ...state.pool];
    const used = new Set();
    state.ans = p.lines.map((l, k) => { const x = all.find(y => y.i === k && !used.has(y)) || all.find(y => y.i >= 0 && y.raw === l && !used.has(y)) || { raw: l, i: k, key: Math.random() }; used.add(x); x.lv = piece(l, lang).lv; x.mark = 'shown'; return x; });
    state.pool = all.filter(x => !used.has(x));
    state.done = true;
    state.result = () => [el('p', 'pz-bad', '이게 바른 순서예요. 「처음부터」로 다시 풀면 ✓ 를 받을 수 있어요.'), el('p', '', p.why)];
    paint();
    const again = btn('pz-reset', '처음부터 다시'); again.onclick = open; body.querySelector('.pz-row')?.prepend(again);
  }
  open();
  return { focus: () => body.querySelector('.pz-pool .pz-line')?.focus?.() };
}
