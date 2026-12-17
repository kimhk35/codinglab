// 사용법 연습: 실습 화면의 한 곳씩 밝게 비추고, 직접 해 보면 다음으로 넘어가는 6단계 안내.
const $ = id => document.getElementById(id);
const SEEN = 'coding-lab-tour';

export const TUTORIAL = {
  id: 'tutorial', title: '코딩랩 사용법 연습',
  lead: '화면이 어떻게 생겼는지 한 번만 둘러봐요. 안내 상자가 시키는 대로 직접 눌러 보면 다음으로 넘어가요.',
  task: '첫 줄의 10을 20으로 바꿔서, 계산 결과가 30이 나오게 해 보세요.',
  hints: ['첫 줄 a = 10 에서 10을 지우고 20을 써요.', 'a 가 20이면 a + b 는 20 + 10 이에요.', '첫 줄을 a = 20 으로 바꾸면 돼요.'],
  starter: 'a = 10\nb = 10\nprint(a + b)',
  cases: [{ stdin: [], expected: '30' }]
};

// 단계: 비출 곳, 제목, 설명, 할 일, (할 일을 했는지)
const STEPS = [
  { at: () => $('guide'), h: '여기는 설명 칸이에요', p: '무엇을 배우는지, 무엇을 하면 되는지 적혀 있어요. 주황 줄이 이번에 할 일이에요.', do: '읽었으면 「다음」을 누르세요.' },
  { at: () => document.querySelector('.codewrap'), h: '코드를 고쳐 보세요', p: '검은 칸이 코드 편집기예요. 여기에 코드를 쓰고 고쳐요. 고친 코드는 저절로 저장돼요.', do: '첫 줄의 10을 20으로 바꿔 보세요.', wait: () => /^\s*a\s*=\s*20\s*$/m.test($('editor').value) },
  { at: () => (document.body.classList.contains('work-3d') ? $('runBtn') : document.querySelector('.run-row')), h: '실행해 보세요', p: '「▶ 코드 실행」을 누르면 진짜 Python이 코드를 실행해요. Ctrl + Enter를 눌러도 돼요.', do: '「▶ 코드 실행」을 누르세요.', wait: s => s.ran },
  { at: () => document.querySelector('.console'), h: '결과가 여기 나와요', p: '과제와 같은 결과가 나오면 「완료」가 돼요. 다르면 기대한 출력과 내 출력을 줄마다 나란히 보여 주고, 오류가 나면 우리말로 풀어 줘요.', do: '30이 나왔는지 보고 「다음」을 누르세요.' },
  { at: () => $('stepBtn'), h: '한 줄씩 보기', p: '코드가 한 줄씩 어떻게 움직이는지, 변수 상자에 값이 어떻게 들어가는지 보여 줘요. 막혔을 때 가장 도움이 돼요.', do: '「한 줄씩 보기」를 눌러 보세요.', wait: () => !$('stepPanel').hidden },
  { at: () => document.querySelector('#guide .hints'), h: '막히면 힌트', p: '힌트는 방향 → 거의 답 → 정답 순서로, 필요한 만큼만 열어요. 위쪽 「학습 지도」에서 다른 단원으로 가고, 「? 사용법」으로 이 연습을 다시 볼 수 있어요.', do: '「힌트 보기」를 한 번 눌러 보세요.', wait: () => Boolean($('hintList')?.children.length) }
];

const store = () => { try { return window.localStorage; } catch { return null; } };
export const tourSeen = () => { try { return store()?.getItem(SEEN) === '1'; } catch { return false; } };
const markSeen = () => { try { store()?.setItem(SEEN, '1'); } catch { /* 막힌 저장소 */ } };

/** enter(): 연습 코드를 연다(못 열면 false) · leave(finished): 원래 실습으로 돌아간다 */
export function createTour({ enter, leave }) {
  const state = { on: false, t: 0, ran: false, timer: 0 };
  const coach = $('coach'), spot = $('tourSpot');

  function place(scroll) {
    const s = STEPS[state.t], el = s.at();
    if (!el) return;
    if (scroll) el.scrollIntoView({ block: document.body.classList.contains('work-3d') ? 'nearest' : 'center', behavior: 'instant' });
    const r = el.getBoundingClientRect(), vw = document.documentElement.clientWidth, vh = innerHeight;
    Object.assign(spot.style, { left: r.left - 6 + 'px', top: r.top - 6 + 'px', width: r.width + 12 + 'px', height: r.height + 12 + 'px' });
    const cw = Math.min(340, vw - 20); coach.style.width = cw + 'px';
    const ch = coach.offsetHeight;
    let x, y;
    if (vw - r.right >= cw + 36) { x = r.right + 18; y = r.top; }
    else if (r.left >= cw + 36) { x = r.left - cw - 18; y = r.top; }
    else {
      x = (vw - cw) / 2;
      y = vh - r.bottom >= ch + 24 ? r.bottom + 14 : r.top >= ch + 24 ? r.top - ch - 14 : vh - ch - 10;
    }
    coach.style.left = Math.max(10, Math.min(vw - cw - 10, x)) + 'px';
    coach.style.top = Math.max(10, Math.min(vh - ch - 10, y)) + 'px';
  }
  function paint(scroll) {
    const s = STEPS[state.t], ok = !s.wait || s.wait(state), last = state.t === STEPS.length - 1;
    $('coachN').textContent = `${state.t + 1} / ${STEPS.length}`;
    $('coachH').textContent = s.h; $('coachP').textContent = s.p;
    $('coachDo').textContent = (s.wait && ok ? '✓ 잘했어요! ' : '') + s.do;
    $('coachDo').classList.toggle('done', Boolean(s.wait && ok));
    const next = $('coachNext');
    next.disabled = !ok; next.textContent = last ? '끝내기 ✓' : '다음 ▶';
    $('coachPrev').disabled = state.t === 0;
    $('coachBar').replaceChildren(...STEPS.map((_, i) => { const b = document.createElement('span'); if (i <= state.t) b.className = 'on'; return b; }));
    place(scroll);
  }
  function go(t) { state.t = t; paint(true); }
  function start() {
    if (state.on) { go(0); return; }
    markSeen(); // enter() 가 실습 화면으로 바꾸면서 다시 묻지 않게 먼저 적는다
    if (!enter()) return;
    Object.assign(state, { on: true, t: 0, ran: false });
    coach.hidden = false; spot.hidden = false;
    paint(true); $('coachNext').focus({ preventScroll: true });
    state.timer = setInterval(() => paint(false), 300);
  }
  // finished: 끝까지 했는지. silent: 다른 실습을 골라서 저절로 닫힘(돌아가기 없음)
  function stop(finished, silent) {
    if (!state.on) return;
    state.on = false; clearInterval(state.timer);
    coach.hidden = true; spot.hidden = true;
    if (!silent) leave(finished);
  }
  $('coachNext').onclick = () => { if (state.t === STEPS.length - 1) stop(true); else go(state.t + 1); };
  $('coachPrev').onclick = () => go(Math.max(0, state.t - 1));
  $('coachSkip').onclick = () => stop(false);
  coach.addEventListener('keydown', e => { if (e.key === 'Escape') stop(false); });
  addEventListener('resize', () => { if (state.on) place(false); });
  addEventListener('scroll', () => { if (state.on) place(false); }, { passive: true });

  const welcome = $('tourWelcome');
  $('tourYes').onclick = () => { welcome.close(); start(); };
  $('tourNo').onclick = () => { markSeen(); welcome.close(); };
  welcome.addEventListener('cancel', markSeen);
  return {
    start, stop,
    get on() { return state.on; },
    ran() { state.ran = true; },
    ask() { if (!state.on && !tourSeen() && !welcome.open) welcome.showModal(); }
  };
}
