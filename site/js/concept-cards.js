import { readButton, speakText } from './view-settings.js';
// 개념 카드 묶음(C-1) 화면: 카드 앞면(설명·예시 코드·실행 결과·이것만 기억해요), 누르면 뒤집혀 「직접 해 보기」.
// 창(#conceptPanel) 안에 그리고, 3D 화면에서는 그 내용을 3D 방(rooms.js createCardsRoom)이 빌려 쓴다.
const node = (tag, cls, txt) => { const el = document.createElement(tag); if (cls) el.className = cls; if (txt !== undefined) el.textContent = txt; return el; };
// `코드` 는 글꼴만 바꿔 보여 준다(HTML 은 넣지 않는다)
function rich(text) {
  const p = node('p', 'cc-say');
  String(text).split('`').forEach((part, i) => p.append(i % 2 ? node('code', '', part) : document.createTextNode(part)));
  return p;
}

// opts: { title, cards, start: 처음 카드 번호, onMove(at, n), onStart(), startLabel, quizLabel, onQuiz() }
export function renderDeck(body, opts) {
  const { cards } = opts; let at = Math.max(0, Math.min(cards.length - 1, opts.start || 0)), flipped = false;
  body.replaceChildren();
  const head = node('div', 'cc-head'), dots = node('div', 'cc-dots'); dots.setAttribute('aria-hidden', 'true');
  head.append(node('b', 'cc-unit', opts.title), dots);
  const stage = node('div', 'cc-stage'), nav = node('div', 'cc-nav');
  const prev = node('button', 'cc-prev', '◀ 앞 카드'), next = node('button', 'cc-next', '다음 카드 ▶'), skip = node('button', 'cc-skip', '건너뛰고 실습으로');
  prev.type = next.type = skip.type = 'button'; next.id = 'ccNext'; prev.id = 'ccPrev';
  const quiz = node('button', 'cc-quiz', opts.quizLabel || ''); quiz.type = 'button'; quiz.id = 'ccQuiz'; quiz.hidden = true; quiz.onclick = () => opts.onQuiz?.();
  nav.append(prev, skip, quiz, next);
  const live = node('p', 'sr-only'); live.setAttribute('aria-live', 'polite');
  body.append(head, stage, nav, live);

  function face(c, back) {
    const f = node('div', 'cc-face' + (back ? ' cc-back' : ''));
    const top = node('div', 'cc-top'); top.append(node('span', 'cc-tag', back ? '직접 해 보기' : c.tag), node('span', 'cc-count', `${at + 1} / ${cards.length}`));
    f.append(top);
    if (back) {
      f.append(node('h3', '', c.t), node('p', 'cc-q', c.q));
      const ans = node('details', 'cc-a'); ans.append(node('summary', '', '답 보기'), node('p', '', c.a)); f.append(ans);
    } else {
      const h3 = node('h3', '', c.t); h3.append(readButton(() => speakText([c.t, c.say, c.memo]), '카드 읽어 주기'));
      f.append(h3, rich(c.say));
      if (c.code) {
        const code = node('pre', 'cc-code', c.code); f.append(code);
        if (c.stdin?.length) f.append(node('p', 'cc-in', '입력: ' + c.stdin.join(' / ')));
        if (c.out !== undefined) { const o = node('div', 'cc-out'); o.append(node('span', '', opts.outLabel || '실행 결과'), node('pre', '', c.out)); f.append(o); }
      }
      f.append(node('p', 'cc-memo', '이것만 기억해요 · ' + c.memo));
    }
    const flip = node('button', 'cc-flip', back ? '↺ 앞면으로' : '↻ 뒤집어 직접 해 보기'); flip.type = 'button';
    flip.onclick = e => { e.stopPropagation(); turn(); };
    f.append(flip);
    return f;
  }
  function turn() {
    flipped = !flipped; card.classList.toggle('flip', flipped);
    const show = card.querySelector(flipped ? '.cc-back' : '.cc-face:not(.cc-back)'), hide = card.querySelector(flipped ? '.cc-face:not(.cc-back)' : '.cc-back');
    hide.inert = true; show.inert = false; show.querySelector('.cc-flip').focus({ preventScroll: true });
    live.textContent = flipped ? '뒷면: 직접 해 보기' : '앞면'; opts.onFlip?.(flipped);
  }
  let card = null;
  function draw(dir = 0) {
    flipped = false;
    const c = cards[at]; card = node('div', 'cc-card' + (dir ? (dir > 0 ? ' in-r' : ' in-l') : ''));
    const front = face(c, false), back = face(c, true); back.inert = true;
    card.append(front, back);
    card.addEventListener('click', e => { if (!e.target.closest('button, summary, details, pre, code')) turn(); });
    stage.replaceChildren(card);
    dots.replaceChildren(...cards.map((_, i) => node('i', i === at ? 'on' : i < at ? 'seen' : '')));
    prev.disabled = at === 0;
    const last = at === cards.length - 1;
    next.textContent = last ? (opts.startLabel || '실습 시작하기 ▶') : '다음 카드 ▶'; next.classList.toggle('go', last);
    skip.hidden = last; quiz.hidden = !(last && opts.quizLabel);
    live.textContent = `카드 ${at + 1} / ${cards.length}: ${c.t}`;
    opts.onMove?.(at, cards.length);
  }
  prev.onclick = () => { if (at > 0) { at--; draw(-1); } };
  next.onclick = () => { if (at < cards.length - 1) { at++; draw(1); } else opts.onStart?.(); };
  skip.onclick = () => opts.onStart?.();
  body.onkeydown = e => {
    if (e.target.closest('summary')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); next.click(); } else if (e.key === 'ArrowLeft') { e.preventDefault(); prev.click(); }
  };
  draw();
  return { get at() { return at; }, focus: () => next.focus({ preventScroll: true }) };
}
