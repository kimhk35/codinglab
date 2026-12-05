// 대문: 저절로 움직이는 「한 줄씩 보기」 미리보기, 이어서 하기 카드, 과정 길 미리보기.
const $ = id => document.getElementById(id);
function node(tag, cls, txt) { const el = document.createElement(tag); if (cls) el.className = cls; if (txt !== undefined) el.textContent = txt; return el; }

// ---------- 미리보기 (실제 실행 없이 미리 적어 둔 단계) ----------
const CODE = ['total = 0', 'for i in range(1, 5):', '    total = total + i', 'print(total)'];
const STEPS = [
  { l: 0, v: { total: 0 }, s: ['total', ' 상자를 만들고 0을 넣어요.'] },
  ...[1, 2, 3, 4].flatMap(i => {
    const before = i * (i - 1) / 2, after = before + i;
    return [
      { l: 1, v: { total: before, i }, s: ['반복: ', 'i', `는 ${i}`] },
      { l: 2, v: { total: after, i }, s: ['total', `에 ${before} + ${i} = ${after}을 넣어요.`] }
    ];
  }),
  { l: 3, v: { total: 10, i: 4 }, s: ['화면에 ', '10', '을 보여 줘요.'], o: '10' }
];
// s 배열: 홀수 자리(1, 3…)는 굵게. 첫 단계처럼 이름으로 시작하면 0번이 굵게 되도록 맞춘다.
const boldFirst = s => s[0] === 'total';

function paintCode(k) {
  const counts = [0, 0, 0, 0];
  for (let j = 0; j <= k; j++) counts[STEPS[j].l]++;
  $('demoCode').replaceChildren(...CODE.map((t, i) => {
    const row = node('div', 'dl' + (i === STEPS[k].l ? ' now' : ''));
    row.append(node('b', '', String(i + 1)), node('span', 'dt', t));
    const c = node('span', 'dc', counts[i] ? '×' + counts[i] : ''); row.append(c);
    return row;
  }));
}
function paintSay(k) {
  const s = STEPS[k].s, say = $('demoSay'); say.replaceChildren();
  s.forEach((part, i) => say.append((boldFirst(s) ? i % 2 === 0 : i % 2 === 1) ? node('b', '', part) : document.createTextNode(part)));
}
function paintBoxes(k) {
  const now = STEPS[k].v, prev = k ? STEPS[k - 1].v : {};
  $('demoBoxes').replaceChildren(...Object.entries(now).map(([name, v]) => {
    const hist = [];
    for (let j = 1; j <= k; j++) { const a = STEPS[j - 1].v[name], b = STEPS[j].v[name]; if (a !== undefined && a !== b) hist.push(a); }
    const box = node('div', 'dbox' + (prev[name] !== v ? ' ch' : ''));
    box.append(node('span', 'dtag', name), node('span', 'dval', String(v)), node('span', 'dhist', hist.slice(-3).map(x => x + ' →').join(' ')));
    return box;
  }));
}
function paint(k) {
  paintCode(k); paintSay(k); paintBoxes(k);
  $('demoOut').textContent = STEPS[k].o || '';
  $('demoCount').textContent = `${k + 1} / ${STEPS.length}`;
}

function startDemo() {
  let k = 0, timer = null;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const next = () => { k = (k + 1) % STEPS.length; paint(k); };
  const schedule = () => {
    clearTimeout(timer);
    if (reduce.matches || document.hidden || $('demo').dataset.paused === '1') return;
    timer = setTimeout(() => { next(); schedule(); }, k === STEPS.length - 1 ? 2600 : 1250);
  };
  $('demoNext').onclick = () => { next(); schedule(); };
  const pause = on => { $('demo').dataset.paused = on ? '1' : '0'; schedule(); };
  $('demo').addEventListener('mouseenter', () => pause(true));
  $('demo').addEventListener('mouseleave', () => pause(false));
  $('demo').addEventListener('focusin', () => pause(true));
  $('demo').addEventListener('focusout', () => pause(false));
  document.addEventListener('visibilitychange', schedule);
  reduce.addEventListener?.('change', schedule);
  paint(0); schedule();
}

// ---------- 이어서 하기 · 과정 길 ----------
const unitLabel = (course, unitId) => {
  const i = course.units.findIndex(u => u.id === unitId), u = course.units[i];
  return unitId === 'p' ? `프로젝트 ${u.title}` : `${i + 1}단원 ${u.title}`;
};
const EXAMPLES = { u1: 'print("안녕")', u2: 'total = a + b', u3: 'if score >= 60:', u4: 'for i in range(5):', u5: 'cart.append(x)', u6: 'def area(w, h):', p: '3단계 프로젝트' };

export function mountHero({ course, progress, lang, onPick }) {
  startDemo();
  const firstOf = unitId => course.lessons.findIndex(l => l.unit === unitId);

  function refresh() {
    const done = course.lessons.filter(l => progress.isDone(lang, l.id)).length;
    const lastId = progress.getLast(lang), li = course.lessons.findIndex(l => l.id === lastId);
    const card = $('resume');
    card.hidden = done === 0;
    if (done) {
      const pct = Math.round(done / course.lessons.length * 100), L = course.lessons[li >= 0 ? li : 0];
      $('resumeRing').style.setProperty('--p', pct);
      $('resumePct').textContent = pct + '%';
      $('resumeWhere').textContent = `${unitLabel(course, L.unit)} · ${L.title}`;
      $('resumeCount').textContent = `${course.lessons.length}개 중 ${done}개 완료`;
      $('resumeBtn').onclick = () => onPick(li >= 0 ? li : 0);
    }
    $('pathPreview').replaceChildren(...course.units.map((u, i) => {
      const ls = course.lessons.filter(l => l.unit === u.id), n = ls.filter(l => progress.isDone(lang, l.id)).length;
      const b = node('button', 'st' + (u.id === 'p' ? ' proj' : '') + (n === ls.length ? ' done' : n ? ' half' : ''));
      b.type = 'button';
      b.append(node('span', 'n', u.id === 'p' ? '★' : String(i + 1)), node('strong', '', u.title), node('small', '', u.goal), node('code', '', EXAMPLES[u.id] || ''));
      if (n) b.append(node('em', '', `${n} / ${ls.length}`));
      b.setAttribute('aria-label', `${unitLabel(course, u.id)} 시작하기, ${ls.length}개 중 ${n}개 완료`);
      b.onclick = () => onPick(firstOf(u.id));
      return b;
    }));
  }
  $('startBtn').onclick = () => onPick(0);
  refresh();
  return { refresh };
}
