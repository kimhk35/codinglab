// 대문: 저절로 움직이는 「한 줄씩 보기」 미리보기, 이어서 하기 카드, 과정 길 미리보기.
import { createView3d } from './world/view3d.js';
import { watchBoxes } from './stepper.js';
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
let view = null, shownStep = 0;
const stepTo3d = scene => scene.showStep(STEPS[shownStep].v, shownStep ? STEPS[shownStep - 1].v : {});
function paint(k) {
  shownStep = k; if (view?.scene) stepTo3d(view.scene);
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
    if (reduce.matches || document.hidden || document.body.classList.contains('view-work') || $('demo').dataset.paused === '1') return;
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
  return schedule;
}

// ---------- 시작 단추 · 진도 막대 ----------
const unitLabel = (course, unitId) => {
  const i = course.units.findIndex(u => u.id === unitId), u = course.units[i];
  return unitId === 'p' ? (u.title.includes('프로젝트') ? u.title : `프로젝트 ${u.title}`) : `${i + 1}단원 ${u.title}`;
};

export function mountHero({ course, progress, lang, onPick: pickNow, onTour }) {
  const schedule = startDemo();
  const onPick = i => (view ? view.enter(() => pickNow(i)) : pickNow(i)); // 3D면 모니터 속으로 들어가며 연다
  const firstOf = unitId => course.lessons.findIndex(l => l.unit === unitId);
  const lead = () => { $('heroLead').textContent = course.heroLead || `설치 없이 진짜 ${course.name}${course.josa || '을'} 실행하며 배우는 실습실이에요. ${course.units.length - 1}단원과 프로젝트, ${course.lessons.length}개 실습을 차례로 풀어요.`; };
  lead();

  const doneIn = u => { const ls = course.lessons.filter(l => l.unit === u.id); return { done: ls.filter(l => progress.isDone(lang, l.id)).length, total: ls.length }; };
  const badgesTo3d = scene => scene.setBadges?.(Object.keys(progress.load().badges || {}).length);
  const unitsTo3d = scene => scene.setUnits(course.units.map(u => { const n = doneIn(u); return { ...n, last: u.id === 'p', label: `${unitLabel(course, u.id)} · ${n.done} / ${n.total}` }; }));

  function refresh() {
    if (view?.scene) { unitsTo3d(view.scene); badgesTo3d(view.scene); }
    const done = course.lessons.filter(l => progress.isDone(lang, l.id)).length;
    const lastId = progress.getLast(lang), li = Math.max(0, course.lessons.findIndex(l => l.id === lastId));
    const start = $('startBtn');
    if (done) {
      start.textContent = '▶ 이어서 하기 · ' + unitLabel(course, course.lessons[li].unit);
      start.title = course.lessons[li].title;
      start.onclick = () => onPick(li);
    } else {
      start.textContent = '▶ 1단원부터 시작하기'; start.title = '';
      start.onclick = () => onPick(0);
    }
    $('restartLink').hidden = !done;
    $('homeCount').textContent = `${course.lessons.length}개 중 ${done}개 완료`;
    $('homeSegs').replaceChildren(...course.units.map(u => {
      const { done: n, total } = doneIn(u);
      const b = node('button', 'seg' + (n === total ? ' done' : ''));
      b.type = 'button'; b.style.setProperty('--p', Math.round(n / total * 100) + '%');
      b.setAttribute('aria-label', `${unitLabel(course, u.id)}, ${total}개 중 ${n}개 완료`);
      b.title = `${unitLabel(course, u.id)} · ${n} / ${total}`;
      b.onclick = () => onPick(firstOf(u.id));
      return b;
    }));
  }
  $('restartLink').onclick = () => onPick(0);
  $('tourLink').onclick = () => onTour();
  refresh();
  view = createView3d({
    host: $('stage3d'), slot: $('slot3d'), demo: $('demo'), next: $('demoNext'), select: $('mode3d'), frontBtn: $('frontBtn'), dialogs: { map: $('mapPanel'), check: $('checkScreen'), review: $('reviewPanel'), cards: $('conceptPanel'), quiz: $('quizPanel'), dict: $('dictPanel'), gallery: $('galleryPanel'), flow: $('flowRoomPanel') },
    onUnit: i => onPick(firstOf(course.units[i].id)), paint(scene) { stepTo3d(scene); unitsTo3d(scene); badgesTo3d(scene); }
  });
  watchBoxes(f => view.boxes(f));
  // 위쪽 메뉴에서 언어를 바꾸면 소개 문장·시작 단추·진도 막대가 그 언어를 따라간다
  return { refresh, show(on) { view.show(on ? 'home' : 'work'); schedule(); }, cheer(stars) { view.cheer(stars); },
    // 3D 방(학습 지도·확인 화면). 못 열면 false
    openRoom: (name, data) => view.open(name, data), closeRoom: () => view.close(), get room() { return view.room; }, setCourse(c, l) { course = c; lang = l; lead(); refresh(); } };
}
