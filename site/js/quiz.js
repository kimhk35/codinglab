// 개념 퀴즈(C-2) 화면: 한 문제씩 풀고, 틀리면 풀이와 「한 줄씩 보기」(진짜 실행 기록), 끝나면 점수·별.
// 창(#quizPanel) 안에 그리고, 3D 화면에서는 그 내용을 3D 방(rooms.js createQuizRoom)이 빌려 쓴다.
import { BLANK, ERR_CHOICE, lineChoices } from './quiz-check.js';
import { describeStep } from './explain-step.js';

const node = (tag, cls, txt) => { const el = document.createElement(tag); if (cls) el.className = cls; if (txt !== undefined) el.textContent = txt; return el; };
const KIND = { out: '결과 맞히기', blank: '빈칸 고르기', line: '오류 나는 줄 찾기' };
const ASK = { out: '이 코드는 무엇을 찍을까요?', line: '이 코드는 실행하면 오류가 나요. 어느 줄을 고쳐야 할까요? 그 줄을 누르세요.' };
const MARK = ['①', '②', '③', '④'];
// 별: 다 맞히면 ★3, 4분의 3 이상 ★2, 그 밖 ★1
export const quizStars = (right, total) => (total && right === total ? 3 : right >= Math.ceil(total * .75) ? 2 : 1);

// opts: { title, items: [{ q, id }], outLabel, trace(code, stdin) | null, onAnswer(id, right), onDone({ right, total, wrong: [id] }),
//         onMove({ at, n, res }), leaveLabel, onLeave(), review: 틀린 문제 다시 풀기인지 }
export function renderQuiz(body, opts) {
  let items = opts.items, at = 0, res = [], picked = [];
  body.replaceChildren();
  const head = node('div', 'qz-head'), dots = node('div', 'qz-dots'), score = node('b', 'qz-score');
  dots.setAttribute('aria-hidden', 'true');
  head.append(node('b', 'qz-unit', opts.title), dots, score);
  const stage = node('div', 'qz-stage'), nav = node('div', 'qz-nav');
  const prev = node('button', 'qz-prev', '◀ 앞 문제'), next = node('button', 'qz-next', '다음 문제 ▶');
  prev.type = next.type = 'button'; next.id = 'qzNext'; prev.id = 'qzPrev';
  nav.append(prev, next);
  const live = node('p', 'sr-only'); live.setAttribute('aria-live', 'polite');
  body.append(head, stage, nav, live);
  const moved = () => opts.onMove?.({ at, n: items.length, res: [...res] });

  function paintHead() {
    dots.replaceChildren(...items.map((_, i) => node('i', res[i] === true ? 'ok' : res[i] === false ? 'no' : i === at ? 'now' : '')));
    score.textContent = `맞힘 ${res.filter(x => x).length} / ${items.length}`;
  }
  function codeBlock(q) {
    const pre = node('pre', 'qz-code');
    if (q.k === 'blank') { const [a, b] = q.code.split(BLANK); pre.append(a, node('span', 'qz-blank', '▢'), b); }
    else pre.textContent = q.code;
    return pre;
  }
  function draw() {
    const q = items[at].q, done = res[at] !== undefined;
    const card = node('div', 'qz-card'); card.dataset.kind = q.k;
    const top = node('div', 'qz-top'); top.append(node('span', 'qz-kind', KIND[q.k]), node('span', 'qz-count', `${at + 1} / ${items.length}`));
    card.append(top, node('p', 'qz-q', q.q || ASK[q.k]));
    if (q.k !== 'line') card.append(codeBlock(q));
    if (q.stdin?.length) card.append(node('p', 'qz-in', '입력: ' + q.stdin.join(' / ')));
    const ch = node('div', 'qz-ch' + (q.k === 'line' ? ' lines' : '')); ch.setAttribute('role', 'group'); ch.setAttribute('aria-label', '보기');
    const choices = q.k === 'line' ? lineChoices(q.code).map(x => ({ v: x.n, label: x.text, mark: x.n + '' })) : q.ch.map((c, i) => ({ v: i, label: c, mark: MARK[i] }));
    const right = q.k === 'line' ? q.bad : q.ok;
    for (const c of choices) {
      const b = node('button', 'qz-pick'); b.type = 'button'; b.dataset.v = String(c.v);
      b.append(node('span', 'qz-mark', c.mark), node('pre', '', c.label === ERR_CHOICE ? '⚠ ' + c.label : c.label));
      if (done) { b.disabled = true; if (c.v === right) b.classList.add('ok'); else if (c.v === picked[at]) b.classList.add('no'); }
      else b.onclick = () => pick(c.v, right);
      ch.append(b);
    }
    card.append(ch);
    if (done) card.append(explain(q, res[at]));
    stage.replaceChildren(card);
    prev.disabled = at === 0;
    next.disabled = !done;
    next.textContent = at === items.length - 1 ? '결과 보기 ▶' : '다음 문제 ▶'; next.classList.toggle('go', done);
    paintHead();
    if (!done) live.textContent = `문제 ${at + 1} / ${items.length}: ${KIND[q.k]}`;
  }
  function pick(v, right) {
    const ok = v === right; res[at] = ok; picked[at] = v;
    opts.onAnswer?.(items[at].id, ok, Boolean(opts.review));
    live.textContent = ok ? '맞았어요!' : '아쉬워요. 풀이를 확인하세요.';
    draw(); moved();
    next.focus({ preventScroll: true });
  }
  function explain(q, ok) {
    const box = node('div', 'qz-why ' + (ok ? 'ok' : 'no'));
    const p = node('p'); p.append(node('b', '', ok ? '맞았어요! ' : '아쉬워요. '), q.why); box.append(p);
    if (q.k === 'blank') { const w = node('div', 'qz-want'); w.append(node('span', '', '바라는 결과'), node('pre', '', q.want)); box.append(w); }
    if (q.k === 'line') {
      const f = node('div', 'qz-fix'); f.append(node('span', '', `${q.bad}번째 줄 고치면`), node('pre', '', q.fix.trim())); box.append(f);
    }
    const acts = node('div', 'qz-acts');
    if (!ok && !opts.review) acts.append(node('span', 'qz-saved', '🔁 내일 「오늘의 복습」에서 다시 만나요'));
    if (opts.trace && q.k !== 'line') {
      const b = node('button', 'qz-step-btn' + (ok ? '' : ' main'), '▶ 한 줄씩 보기'); b.type = 'button';
      b.onclick = () => openSteps(box, q, b);
      acts.prepend(b);
    }
    if (acts.childNodes.length) box.append(acts);
    return box;
  }
  // 작은 「한 줄씩 보기」: 진짜 실행 기록을 받아 지금 줄·말풍선·상자·출력을 보여 준다(내 실습 코드는 건드리지 않음)
  async function openSteps(box, q, btn) {
    const code = q.k === 'blank' ? q.code.replace(BLANK, q.ch[q.ok]) : q.code;
    btn.disabled = true; btn.textContent = '기록하는 중…';
    let t; try { t = await opts.trace(code, q.stdin || []); } catch { t = null; }
    btn.remove();
    const panel = node('div', 'qz-steps'); box.append(panel);
    if (!t?.steps?.length) { panel.append(node('p', 'qz-step-say', '이 코드는 한 줄씩 보기를 만들지 못했어요.')); return; }
    const steps = t.steps, lines = code.split('\n'); let k = 1;
    const pre = node('pre', 'qz-step-code'), say = node('p', 'qz-step-say'), vars = node('div', 'qz-step-vars'), out = node('div', 'qz-step-out');
    const bar = node('div', 'qz-step-bar'), sp = node('button', '', '◀'), cnt = node('span', 'qz-step-n'), sn = node('button', 'main', '다음 줄 ▶');
    sp.type = sn.type = 'button'; sp.setAttribute('aria-label', '앞 줄'); bar.append(sp, cnt, sn);
    panel.append(node('b', 'qz-step-title', '한 줄씩 보기'), pre, say, vars, out, bar);
    if (t.truncated) panel.append(node('p', 'qz-step-n', '앞의 1000단계만 보여 줘요.'));
    function show() {
      const cur = steps[k - 1], state = k < steps.length ? steps[k] : steps[steps.length - 1], L = cur?.line || 0;
      pre.replaceChildren(...lines.map((s, i) => node('span', i + 1 === L ? 'hl' : '', s)));
      say.innerHTML = L === 0 ? '프로그램이 끝났어요.' : k === steps.length && !t.ok ? '이 줄에서 오류가 났어요.' : describeStep(cur, state, lines[L - 1] || '');
      const scope = { ...(state?.globals || {}), ...(state?.locals || {}) };
      vars.replaceChildren(...Object.entries(scope).filter(([, v]) => v.t !== '함수').map(([n, v]) => { const c = node('span', 'qz-var'); c.append(node('b', '', n), node('span', '', String(v.v))); return c; }));
      if (!vars.childNodes.length) vars.append(node('small', '', '아직 만든 상자가 없어요.'));
      const o = state?.out || ''; out.replaceChildren(node('span', '', opts.outLabel || '실행 결과'), node('pre', '', o.replace(/\n$/, '') || ' '));
      cnt.textContent = `${k} / ${steps.length}`; sp.disabled = k <= 1; sn.disabled = k >= steps.length;
    }
    sp.onclick = () => { k = Math.max(1, k - 1); show(); };
    sn.onclick = () => { k = Math.min(steps.length, k + 1); show(); };
    show(); sn.focus({ preventScroll: true });
  }
  function finish() {
    const right = res.filter(x => x).length, total = items.length, wrong = items.filter((_, i) => res[i] === false).map(x => x.id);
    const r = opts.onDone?.({ right, total, wrong, review: Boolean(opts.review) }) || {};
    stage.replaceChildren(); nav.replaceChildren();
    const card = node('div', 'qz-card qz-end');
    const stars = r.stars ?? quizStars(right, total);
    card.append(node('p', 'qz-end-score', `${total}문제 중 ${right}문제 맞혔어요`));
    if (!opts.review) { const s = node('p', 'qz-end-stars', '★'.repeat(stars) + '☆'.repeat(3 - stars)); s.setAttribute('aria-label', `별 ${stars}개`); card.append(s); }
    card.append(node('p', 'qz-end-say', right === total ? (opts.review ? '틀렸던 문제를 모두 맞혔어요! 복습 상자에서 빠져요.' : '모두 맞혔어요! 이 단원 개념을 잘 알고 있어요.')
      : opts.review ? '아직 헷갈리는 문제는 내일 다시 만나요.' : '틀린 문제는 내일 「오늘의 복습」에 다시 나와요. 지금 바로 다시 풀어 봐도 좋아요.'));
    if (r.note) card.append(node('p', 'qz-end-note', r.note));
    const acts = node('div', 'qz-nav');
    if (wrong.length) { const b = node('button', 'qz-again', `틀린 ${wrong.length}문제 다시 풀기`); b.type = 'button'; b.id = 'qzAgain'; b.onclick = () => restart(items.filter(x => wrong.includes(x.id))); acts.append(b); }
    const lv = node('button', 'go', opts.leaveLabel || '닫기'); lv.type = 'button'; lv.id = 'qzLeave'; lv.onclick = () => opts.onLeave?.(); acts.append(lv);
    stage.append(card); nav.append(acts); paintHead();
    live.textContent = `${total}문제 중 ${right}문제 맞혔어요.`;
    opts.onMove?.({ at: total, n: total, res: [...res], end: true, stars: opts.review ? 0 : stars });
    (acts.querySelector('.qz-again') || lv).focus({ preventScroll: true });
  }
  function restart(list) {
    items = list; at = 0; res = []; picked = []; opts = { ...opts, review: true };
    nav.replaceChildren(prev, next); draw(); moved();
  }
  prev.onclick = () => { if (at > 0) { at--; draw(); moved(); } };
  next.onclick = () => { if (res[at] === undefined) return; if (at < items.length - 1) { at++; draw(); moved(); } else finish(); };
  body.onkeydown = e => {
    if (e.target.closest('.qz-steps')) return;
    const n = Number(e.key);
    if (n >= 1 && n <= 4 && res[at] === undefined && items[at]?.q.k !== 'line') { e.preventDefault(); stage.querySelectorAll('.qz-pick')[n - 1]?.click(); }
    else if (e.key === 'ArrowRight' && !next.disabled && nav.contains(next)) { e.preventDefault(); next.click(); }
    else if (e.key === 'ArrowLeft' && !prev.disabled && nav.contains(prev)) { e.preventDefault(); prev.click(); }
  };
  draw(); moved();
  return { focus: () => (stage.querySelector('.qz-pick:not(:disabled)') || next).focus({ preventScroll: true }) };
}
