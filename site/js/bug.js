// 버그 잡기(R-2) 화면. 창 #bugPanel 의 #bugBody 에 그린다.
// 1단계 「어느 줄이 문제일까요?」(줄 누르기) → 2단계 직접 고쳐서 실행(Python·R·C) · MATLAB 은 고친 줄과 풀이를 보여 줌.
import { judgeBug } from './bug-check.js';

const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const btn = (cls, text, title) => { const b = el('button', cls, text); b.type = 'button'; if (title) { b.title = title; b.setAttribute('aria-label', title); } return b; };
const KIND = { error: '실행하면 오류가 나요', logic: '오류는 없는데 결과가 틀려요' };

// opts: { items: [{ b, id }], solved, lang, outLabel, run(code, stdin) | null, onSolved(id), leaveLabel, onLeave }
export function renderBug(root, opts) {
  const { items } = opts, solved = new Set(opts.solved || []);
  let at = Math.max(0, items.findIndex(x => !solved.has(x.id))), st = null;
  root.replaceChildren();
  const tabs = el('div', 'bg-tabs'), body = el('div', 'bg-main');
  const head = el('div', 'bg-head'); head.append(el('p', 'bg-lead', opts.run ? '틀린 줄을 찾아 직접 고쳐요' : '틀린 줄을 찾아요 · 결과는 MATLAB에서 돌린 모양'), tabs);
  root.append(head, body);
  const paintTabs = () => tabs.replaceChildren(...items.map((x, k) => {
    const b = btn('bg-tab' + (k === at ? ' on' : '') + (solved.has(x.id) ? ' done' : ''), (solved.has(x.id) ? '✓ ' : '') + (k + 1), `${k + 1}번 ${x.b.t}`);
    b.onclick = () => { at = k; open(); }; return b;
  }));
  function open() { st = { step: 1, picks: 0, wrongPicks: [], fails: 0, code: items[at].b.code, out: null, msg: null, done: false }; paintTabs(); paint(); }
  const solve = () => { const { id } = items[at]; st.done = true; if (!solved.has(id)) { solved.add(id); opts.onSolved?.(id); } paintTabs(); };
  async function runNow(code) {
    if (!opts.run) return null;
    const r = await opts.run(code, items[at].b.stdin || []);
    st.out = r; return r;
  }
  function outBox(r) {
    const box = el('div', 'bg-outbox');
    box.append(el('small', '', opts.outLabel || '실행 결과'));
    box.append(el('pre', 'bg-out' + (r.ok ? '' : ' err'), r.ok ? (r.stdout || '(출력 없음)') : String(r.error || '').split('\n').slice(-3).join('\n')));
    return box;
  }
  function paint() {
    const { b } = items[at];
    body.replaceChildren();
    body.append(el('h3', 'bg-title', `${at + 1}. ${b.t}`), el('p', 'bg-q', b.q));
    const tag = el('p', 'bg-kind ' + b.kind, (b.kind === 'error' ? '💥 ' : '🤔 ') + KIND[b.kind]);
    tag.append(el('span', 'bg-want', ` · 바라는 결과: ${b.out.split('\n').slice(0, 3).join(' / ')}${b.out.split('\n').length > 3 ? ' …' : ''}`));
    body.append(tag);
    if (b.stdin?.length) body.append(el('p', 'bg-stdin', '입력: ' + b.stdin.join(' / ')));
    if (st.step === 1) {
      body.append(el('b', 'bg-cap', '어느 줄이 문제일까요? 줄을 눌러 보세요.'));
      const pre = el('div', 'bg-code');
      b.code.split('\n').forEach((line, i) => {
        const row = btn('bg-line' + (st.wrongPicks.includes(i + 1) ? ' no' : ''), '', `${i + 1}번째 줄`);
        row.append(el('span', 'bg-no', String(i + 1)), el('code', '', line.replace(/^ +/, s => '\u00a0'.repeat(s.length)) || ' '));
        row.onclick = () => pick(i + 1); pre.append(row);
      });
      body.append(pre);
      const row = el('div', 'bg-row');
      if (opts.run) { const r = btn('bg-reset', '▶ 지금 코드 실행해 보기'); r.onclick = async () => { r.disabled = true; await runNow(b.code); paint(); }; row.append(r); }
      const skip = btn('bg-reset', opts.run ? '바로 고칠래요' : '모르겠어요'); skip.onclick = () => { st.step = 2; st.msg = opts.run ? null : null; if (!opts.run) { st.reveal = true; } paint(); };
      row.append(skip); body.append(row);
      if (st.out) body.append(outBox(st.out));
      if (st.msg) body.append(el('p', st.msgOk ? 'bg-good' : 'bg-bad', st.msg));
      return;
    }
    // 2단계
    if (!opts.run) { // MATLAB: 고친 줄과 풀이
      body.append(diffView(b));
      const ok = el('div', 'bg-ok'); ok.append(el('b', '', st.reveal ? '이렇게 고쳐요' : '맞아요! 이렇게 고쳐요'), el('p', '', b.why), el('small', '', opts.outLabel || '실행 결과'), el('pre', 'bg-out', b.out));
      body.append(ok); body.append(navRow()); return;
    }
    body.append(el('b', 'bg-cap', st.done ? '고친 코드' : '코드를 직접 고치고 「고쳤어요」를 눌러요' + (st.found ? ` (${b.bad.join(', ')}번째 줄)` : '')));
    const ta = el('textarea', 'bg-edit'); ta.value = st.code; ta.spellcheck = false; ta.rows = Math.min(14, b.code.split('\n').length + 1); ta.readOnly = st.done;
    ta.setAttribute('aria-label', '고칠 코드'); ta.oninput = () => { st.code = ta.value; };
    ta.onkeydown = e => { if (e.key === 'Tab') { e.preventDefault(); document.execCommand('insertText', false, '    '.slice(0, opts.lang === 'py' ? 4 : 2)); } };
    body.append(ta);
    const row = el('div', 'bg-row');
    if (!st.done) {
      const go = btn('bg-go', '고쳤어요'), run = btn('bg-reset', '▶ 실행해 보기'), reset = btn('bg-reset', '처음 코드로');
      go.onclick = async () => { go.disabled = true; await check(); }; run.onclick = async () => { run.disabled = true; await runNow(st.code); st.msg = null; paint(); };
      reset.onclick = () => { st.code = b.code; st.out = null; st.msg = null; paint(); };
      row.append(go, run, reset);
      if (st.fails >= 1) { const h = btn('bg-reset', '💡 힌트'); h.onclick = () => { st.msg = '💡 ' + b.hint; st.msgOk = false; paint(); }; row.append(h); }
      if (st.fails >= 3) { const s = btn('bg-reset', '고친 코드 보기'); s.onclick = () => { st.code = b.fix; st.shown = true; st.done = true; st.msg = null; paint(); }; row.append(s); }
      body.append(row);
    } else body.append(navRow());
    if (st.done) {
      const ok = el('div', 'bg-ok'); ok.append(el('b', '', st.shown ? '이렇게 고쳐요 — 「처음부터」로 다시 풀면 ✓ 를 받아요' : '고쳤어요! 버그를 잡았어요'), el('p', '', b.why));
      body.append(diffView(b), ok);
    }
    if (st.out && !st.done) body.append(outBox(st.out));
    if (st.msg) body.append(el('p', st.msgOk ? 'bg-good' : 'bg-bad', st.msg));
  }
  function navRow() {
    const row = el('div', 'bg-row');
    const n0 = items.findIndex((x, k) => k > at && !solved.has(x.id)), n = n0 >= 0 ? n0 : items.findIndex(x => !solved.has(x.id));
    if (n >= 0) { const nb = btn('bg-go', '다음 버그 ▶'); nb.onclick = () => { at = n; open(); }; row.append(nb); }
    if (st.shown || st.reveal) { const again = btn('bg-reset', '처음부터'); again.onclick = open; row.append(again); }
    const leave = btn('bg-reset', opts.leaveLabel || '닫기'); leave.onclick = () => opts.onLeave?.(); row.append(leave);
    return row;
  }
  function diffView(b) {
    const box = el('div', 'bg-diff'), A = b.code.split('\n'), B = b.fix.split('\n');
    b.bad.forEach(n => {
      box.append(el('div', 'bg-minus', `${n} − ${A[n - 1]}`), el('div', 'bg-plus', `${n} + ${B[n - 1]}`));
    });
    return box;
  }
  function pick(n) {
    const { b } = items[at];
    st.picks++;
    if (b.bad.includes(n)) {
      st.found = true; st.step = 2; st.msg = opts.run ? `맞아요, ${n}번째 줄이에요! 이제 고쳐 봐요.` : null; st.msgOk = true;
      if (!opts.run) solve();
      paint(); return;
    }
    if (!st.wrongPicks.includes(n)) st.wrongPicks.push(n);
    st.msg = `${n}번째 줄은 괜찮아요.` + (st.wrongPicks.length >= 2 ? ' 💡 ' + b.hint : ''); st.msgOk = false; paint();
  }
  async function check() {
    const { b } = items[at];
    const r = await runNow(st.code), j = judgeBug(b, st.code, r);
    if (j.ok) { solve(); st.msg = null; paint(); return; }
    st.fails++;
    st.msg = { same: '아직 아무것도 안 바꿨어요.', error: '아직 오류가 나요. 결과 칸의 오류를 읽어 봐요.', wrong: '오류는 없지만 결과가 바라는 것과 달라요.', toomany: `결과는 맞지만 너무 많이 바꿨어요(${j.changed.length}줄). 틀린 줄만 고쳐 봐요.` }[j.why];
    st.msgOk = false; paint();
  }
  open();
  return { focus: () => body.querySelector('.bg-line')?.focus() };
}
