// 학생용 튜토리얼 영상 대본(약 5분): node guide/video.mjs student --port 5195
// 설명서 학생편(guide/src/student.md) 장 순서를 따른다. 가짜 진도·가짜 로그인·가짜 AI 대답만 씀.
import { seedProgress } from '../env.mjs';

const day = n => { const d = new Date(Date.now() + n * 864e5); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };

// 진도 씨앗: 파이썬 24개 푼 학생 + 복습 거리 + 오늘의 문제 3일 + 자유 실습장 파일 두 개
export function seed() {
  const s = seedProgress({ py: 24 }), t = Date.now(), d = 864e5, h = 36e5;
  s.badges = { first: t, run1: t, unit1: t, star10: t, step10: t, days3: t }; s.stats.runs = 60;
  s.review = { py: { 'py-u2-03': { miss: 3, saw: false, stage: 1, due: t - d, why: 'miss' }, 'py-u2-07': { miss: 0, saw: true, stage: 1, due: t - 2 * d, why: 'saw' } } };
  s.daily = [day(-3), day(-2), day(-1)];
  s.free = { py: { init: true, cur: '2', files: {
    '1': { name: '성적표', code: 'scores = [90, 75, 88]\ntotal = 0\nfor s in scores:\n    total = total + s\nprint("평균:", total / len(scores))\n', t: t - 30 * h },
    '2': { name: '별찍기', code: 'n = int(input())\nfor i in range(n):\n    print("*" * (i + 1))\n', t: t - 3 * h } } } };
  return s;
}
export const posterAt = 1.5;

// ── 작은 도우미 ──
const HIDE = '#badgeToast,#syncToast{display:none!important}';
const ready = h => h.page.waitForFunction(() => document.getElementById('runBtn')?.dataset.ready === '1' || document.body.classList.contains('mode-self'), null, { timeout: 90000 });
const setCode = (h, code, stdin = '') => h.page.evaluate(([c, s]) => { const e = document.getElementById('editor'); e.value = c; e.dispatchEvent(new Event('input')); const i = document.getElementById('stdin'); if (i) { i.value = s; i.dispatchEvent(new Event('input')); } }, [code, stdin]);
const runWait = async h => { await h.click('#runBtn', { after: 100 }); await h.page.waitForFunction(() => /오류|완료|정답|다르/.test(document.getElementById('runState').textContent), null, { timeout: 60000 }); await h.sleep(500); };
const closeAll = h => h.page.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close())).then(() => h.sleep(250));
const work = async (h, hash = '#work') => { await h.goto(hash); await ready(h); await h.sleep(400); };
const chapter = (ch, title, sub, n) => ({ ch, act: async h => { await h.card(title, sub, n); await h.sleep(1800); await h.uncard(); } });

export const scenes = [
  // ── 1장 ──
  { ch: '코딩랩은 이런 곳', say: '안녕하세요! 코딩랩 학생용 사용법 영상이에요. 실습 하나를 함께 풀어 보고, 막혔을 때 쓰는 도구와 내 기록 보는 법까지 차례로 둘러볼게요.',
    act: async h => {
      await h.page.context().addInitScript(css => addEventListener('DOMContentLoaded', () => { const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st); }), HIDE);
      await h.page.addStyleTag({ content: HIDE });
      await h.card('코딩랩 사용법', '학생편 · 약 5분'); await h.sleep(3200); await h.uncard();
      await h.point('#startBtn');
    } },
  { say: '코딩랩은 브라우저에서 바로 코딩을 연습하는 곳이에요. 맨 위 언어 칸에서 파이썬, R, C, MATLAB 가운데 배울 언어를 골라요.',
    act: async h => { await h.point('#langSel'); await h.sleep(1500); await h.point('#bookHome'); await h.sleep(1200); await h.point('#galleryHome'); } },
  { say: '위쪽 메뉴에는 학습 지도, 오늘의 복습, 자유 실습, 확인 화면, 사전, 책, 사용법이 있어요. 처음이면 「1단원부터 시작하기」, 하던 중이면 「이어서 하기」를 눌러요.',
    act: async h => { for (const s of ['#mapBtn', '#reviewBtn', '#freeBtn', '#checkBtn', '#dictBtn', '#bookLink', '#helpBtn']) { await h.point(s); await h.sleep(250); } await h.point('#startBtn'); } },

  // ── 2장 ──
  chapter('첫 실습 해 보기', '첫 실습 해 보기', '쓰고 · 실행하고 · 맞히기', '2'),
  { say: '「이어서 하기」를 누르면 실습 화면이 열려요. 왼쪽 안내 칸에서 할 일을 읽고, 가운데 편집기에 코드를 써요.',
    act: async h => { await h.click('#startBtn', { after: 300 }); await ready(h); await h.sleep(300); await h.point('#guide'); await h.sleep(1800); await h.point('.codewrap'); } },
  { say: '다 썼으면 「코드 실행」을 눌러요. 결과 칸에 실행 결과가 나오고, 정답과 다르면 어느 줄이 다른지 보여 줘요.', cap: 'top',
    act: async h => { await setCode(h, 'for i in range(3):\n    print("할 수 있어!")'); await h.point('.codewrap'); await runWait(h); await h.point('#diff'); } },
  { say: '고쳐서 다시 실행해 맞히면 별과 함께 정답 칸이 나와요. 「다음 실습」을 누르면 다음 문제로 넘어가요.', cap: 'top',
    act: async h => {
      const id = await h.page.evaluate(() => document.getElementById('guide').dataset.lesson);
      const l = await h.page.evaluate(async id => { const k = (await import('./js/courses/py.js')).default; const x = k.lessons.find(y => y.id === id); return { code: x.solution, stdin: [].concat(x.cases?.[0]?.stdin || x.tests?.[0]?.stdin || []).join('\n') }; }, id);
      await setCode(h, l.code, l.stdin); await runWait(h); await h.wait('#passNext', { timeout: 30000 }); await h.sleep(1200); await h.point('#passNext');
    } },
  { say: 'MATLAB은 브라우저에서 실행할 수 없어서, 「모범 답안과 비교」로 내 코드와 모범 답안을 나란히 견줘 본 뒤 「맞게 썼어요」를 눌러요.', cap: 'top',
    act: async h => {
      await h.point('#langSel'); await h.page.selectOption('#langSel', 'm');
      await h.page.waitForFunction(() => document.getElementById('guide').dataset.lesson?.startsWith('m-')); await ready(h); await h.sleep(400);
      await h.click('#cmpBtn', { after: 600 }); await h.wait('#selfDone'); await h.point('#selfDone');
    } },

  // ── 3장 ──
  chapter('막혔을 때', '막혔을 때', '힌트 · 오류 풀이 · 사전 · 한 줄씩 · AI 선생님', '3'),
  { say: '막혔을 때는 먼저 안내 칸의 「힌트 보기」를 눌러요. 누를 때마다 힌트가 하나씩 더 나와요.',
    act: async h => {
      await h.page.selectOption('#langSel', 'py'); await h.page.waitForFunction(() => document.getElementById('guide').dataset.lesson?.startsWith('py-')); await ready(h); await h.sleep(300);
      await h.click('#hintNext', { after: 900 }); await h.click('#hintNext', { after: 600 });
    } },
  { say: '실행하다 오류가 나면, 틀린 줄을 콕 짚고 어떻게 고치면 되는지 쉬운 말로 알려 줘요.', cap: 'top',
    act: async h => { await setCode(h, 'score = 90\nif score >= 60\n    print("통과")'); await h.point('.codewrap'); await runWait(h); await h.point('#errBox'); } },
  { say: '오류 칸의 「사전에서 자세히」를 누르면 오류·용어 사전이 열려서, 왜 생기는지와 고치는 법을 더 자세히 볼 수 있어요.', cap: 'top',
    act: async h => {
      await setCode(h, 'nums = [3, 5, 8]\nfor i in range(4):\n    print(nums[i])'); await runWait(h);
      await h.wait('#dictJump', { timeout: 30000 }); await h.click('#dictJump', { after: 300 }); await h.wait('#dictPanel[open]'); await h.sleep(800); await h.point('#dictPanel .dc-card, #dictBody');
    } },
  { say: '「한 줄씩 보기」를 누르면 코드가 한 줄씩 움직이고, 변수 상자에 값이 어떻게 바뀌는지 눈으로 볼 수 있어요.',
    act: async h => {
      await closeAll(h); await setCode(h, 'total = 0\nfor i in range(1, 5):\n    total = total + i\nprint(total)');
      await h.click('#stepBtn', { after: 300 }); await h.wait('#stepPanel:not([hidden])', { timeout: 60000 });
      for (let i = 0; i < 6; i++) await h.click('#stepNext', { after: 700 });
      await h.point('#varBoxes');
    } },
  { say: '「순서도」 탭을 누르면 내 코드가 그림으로 바뀌어서, 흐름이 어디로 가는지 한눈에 보여요.',
    act: async h => { await h.click('#stepExit', { after: 400 }); await h.click('#flowTab', { after: 900 }); await h.click('#flowBig', { after: 300 }); await h.wait('#flowDialog[open]'); await h.sleep(400); await h.point('#flowBigView'); } },
  { say: '그래도 모르겠으면 AI 선생님에게 물어봐요. 로그인한 뒤 AI 선생님 칸의 단추를 누르면, 내 코드를 보고 답 대신 생각할 거리를 알려 줘요.',
    act: async h => {
      await closeAll(h); await h.signIn(); await work(h); await h.page.addStyleTag({ content: HIDE });
      await setCode(h, 'total = 0\nfor i in range(1, 5):\n    total = total + i\nprint(total)');
      await h.click('#aiBox .ai-btn[data-mode="why"]', { after: 300 }); await h.wait('#aiAnswer:not([hidden])'); await h.sleep(400); await h.point('#aiAnswer');
    } },

  // ── 4장 ──
  chapter('더 공부하기', '더 공부하기', '카드 · 퀴즈 · 조각 맞추기 · 버그 잡기 · 복습', '4'),
  { say: '안내 칸 위 단추로 더 공부할 수 있어요. 개념 카드로 배울 내용을 미리 보고, 퀴즈로 잘 알았는지 확인해요.',
    act: async h => {
      await h.page.evaluate(() => scrollTo(0, 0)); await h.click('#cardsBtn', { after: 300 }); await h.wait('#conceptPanel[open]'); await h.sleep(300); await h.point('#conceptPanel h2, #conceptPanel'); await h.sleep(2000);
      await closeAll(h); await h.click('#quizBtn', { after: 300 }); await h.wait('#quizPanel[open] .qz-pick'); await h.sleep(300); await h.point('#quizPanel .qz-pick');
    } },
  { say: '조각 맞추기는 섞인 코드 줄을 바른 순서로 놓는 놀이예요. 버그 잡기는 틀린 줄을 찾아 직접 고치는 연습이에요.',
    act: async h => {
      await closeAll(h); await h.click('#puzzleBtn', { after: 300 }); await h.wait('#puzzlePanel[open] .pz-line'); await h.sleep(500);
      for (let i = 0; i < 2; i++) await h.click('#puzzleBody .pz-pool .pz-line', { after: 500 });
      await h.sleep(800); await closeAll(h);
      await h.click('#bugBtn', { after: 300 }); await h.wait('#bugPanel[open] .bg-line'); await h.sleep(600);
      const unit = await h.page.evaluate(() => document.getElementById('guide').dataset.lesson.split('-')[1]);
      const bad = await h.page.evaluate(async u => (await import('./js/bugs/index.js')).loadBugs('py').then(a => a[u][0].bad[0]), unit);
      await h.click(h.page.locator('#bugBody .bg-line').nth(bad - 1), { after: 400 });
    } },
  { say: '첫 화면에는 틀렸던 문제를 다시 푸는 「오늘의 복습」과, 날마다 하나씩 나오는 「오늘의 문제」가 있어요.',
    act: async h => { await closeAll(h); await h.goto('./'); await h.sleep(500); await h.point('#reviewHome'); await h.sleep(1500); await h.point('#dailyHome'); } },
  { say: '실습 화면 위 길 막대 끝의 「수학 코딩」과 「도전 실습」으로 가면, 기본 과정을 마친 뒤 더 깊이 공부할 수 있어요.',
    act: async h => { await work(h); await h.page.evaluate(() => scrollTo(0, 0)); await h.point('#route'); await h.sleep(800); await h.point('#partStop'); await h.sleep(1200); await h.point('#plusStop'); } },

  // ── 5장 ──
  chapter('자유 실습장', '자유 실습장', '채점 없이 마음껏', '5'),
  { say: '메뉴의 「자유 실습」을 누르면 채점 없이 마음대로 코드를 써 보는 자유 실습장이 열려요. 「새 파일」로 내 파일을 여러 개 만들 수 있어요.',
    act: async h => {
      await h.click('#freeBtn', { after: 300 }); await h.wait('#freePanel'); await ready(h); await h.sleep(300);
      await h.point('#freePanel .free-new'); await h.sleep(800);
      await h.click('#freePanel .free-file:has-text("별찍기")', { after: 400 }); await h.fill('#stdin', '4'); await runWait(h);
    } },
  { say: '첫 화면의 「예제 갤러리」에서 마음에 드는 작품을 골라 「자유 실습장으로 가져가기」를 누르면, 내 파일로 옮겨져요.',
    act: async h => {
      await h.goto('./'); await h.sleep(400); await h.click('#galleryHome', { after: 300 }); await h.wait('#galleryPanel[open]'); await h.sleep(500);
      await h.click('#galleryPanel .gl-tab[data-cat="game"]', { after: 400 }); await h.click(h.page.locator('#galleryPanel .gl-item').nth(0), { after: 600 }); await h.point('#galleryTake');
    } },
  { say: '「설계도」 탭에서는 코드를 쓰기 전에 할 일을 상자로 먼저 그려 보고, 그 뼈대를 코드로 바꿀 수 있어요.', cap: 'top',
    act: async h => {
      await closeAll(h); await h.goto('#free'); await h.wait('#freePanel'); await h.click('#designTab', { after: 400 });
      const put = async (slot, kind, text) => { await h.click(`#designView .plus[data-slot="${slot}"]`, { after: 250 }); await h.page.click(`.design-kinds [data-kind="${kind}"]`); await h.page.fill('#designText', text); await h.page.click('#designEdit .go'); await h.sleep(400); };
      await put('m:0', 'io', '점수 받기'); await put('m:1', 'if', '80점 이상인가?'); await put('m:2', 'io', '결과 보이기');
      await h.point('#designCode');
    } },

  // ── 6장 ──
  chapter('내 기록', '내 기록', '지도 · 확인 화면 · 배지 · 보고서', '6'),
  { say: '「학습 지도」에서는 단원마다 어디까지 풀었는지 한눈에 보이고, 실습을 누르면 거기로 바로 가요.',
    act: async h => { await h.click('#mapBtn', { after: 300 }); await h.wait('#mapPanel[open]'); await h.sleep(300); await h.point('#unitMap'); await h.scroll('#unitMap', 260); } },
  { say: '「확인 화면」에는 내 진도와 별이 모여 있어요. 「업적·배지」를 누르면 지금까지 모은 배지와 다음 배지까지 남은 것이 보여요.',
    act: async h => {
      await closeAll(h); await h.click('#checkBtn', { after: 300 }); await h.wait('#checkScreen[open]'); await h.sleep(300); await h.point('#badgeBtn'); await h.sleep(600);
      await h.click('#badgeBtn', { after: 300 }); await h.wait('#badgePanel[open] .bw-card'); await h.sleep(300); await h.point('#badgePanel .bw-card');
    } },
  { say: '「보고서·수료증 만들기」로 배운 내용을 한 장으로 뽑을 수 있어요. 「진도 파일 내보내기」로 저장해 두면 다른 컴퓨터에서 불러올 수 있어요.',
    act: async h => {
      await closeAll(h); await h.click('#checkBtn', { after: 300 }); await h.wait('#checkScreen[open]'); await h.sleep(300);
      await h.click('#reportBtn', { after: 300 }); await h.wait('#reportPanel[open] .rp-page'); await h.sleep(300); await h.point('#reportPanel .rp-page'); await h.sleep(1800);
      await h.page.evaluate(() => document.getElementById('reportPanel')?.close()); await h.sleep(300);
      if (!(await h.page.evaluate(() => document.getElementById('checkScreen').open))) { await h.click('#checkBtn', { after: 300 }); await h.wait('#checkScreen[open]'); }
      await h.point('#exportBtn');
    } },

  // ── 7장 ──
  chapter('로그인과 반', '로그인과 반', '어디서나 이어 하기', '7'),
  { say: '오른쪽 위 로그인 단추로 Google 로그인을 해 두면, 학교에서 풀던 실습을 집에서도 그대로 이어서 할 수 있어요.',
    act: async h => { await closeAll(h); await h.goto('./'); await h.sleep(400); await h.click('#acctBtn', { after: 400 }); await h.wait('#acctMenu:not([hidden])'); await h.point('#acctMenu'); } },
  { say: '선생님이 알려 준 반 주소나 QR 코드로 들어오면 반 이름이 보여요. 반에서 쓸 이름을 적고 들어가면 돼요.',
    act: async h => {
      await h.goto('./#join=K7QX2M'); await h.page.reload({ waitUntil: 'load' }); await h.wait('#cjPeek.ok', { timeout: 20000 }); await h.sleep(500);
      await h.type('#cjName', '7번 김민준', { delay: 90 }); await h.point('#cjPeek');
    } },
  { say: '반에 들어가면 첫 화면에 선생님이 낸 과제 띠가 생겨요. 「과제 보기」를 누르면 해야 할 실습이 차례로 나와요.',
    act: async h => { await closeAll(h); await h.goto('./'); await h.wait('#assignHome:not([hidden])'); await h.sleep(500); await h.point('#assignHome'); await h.click('#assignOpen', { after: 500 }); await h.point('.ta-card.my'); } },

  // ── 8장 ──
  chapter('내게 맞게 바꾸기와 책', '내게 맞게 바꾸기와 책', '밝기 · 글자 · 3D · 책', '8'),
  { say: '첫 화면 아래 보기 도구에서 화면 밝기를 「어둡게」로 바꾸거나, 「가 글자·읽기」로 글자를 키우고 읽어 주기를 켤 수 있어요.',
    act: async h => {
      await closeAll(h); await h.goto('./'); await h.sleep(300); await h.point('#themeSel'); await h.page.selectOption('#themeSel', 'dark'); await h.sleep(1800);
      await h.click('#viewSetBtn', { after: 400 }); await h.point('#viewSetBox');
    } },
  { say: '3D 화면이 느리면 「끄기」를 고르고, 정답 소리도 켜고 끌 수 있어요. 바꾼 것은 다음에 와도 그대로 남아요.',
    act: async h => { await h.click('#viewSetBtn', { after: 300 }); await h.point('#mode3d'); await h.sleep(1500); await h.point('#soundBtn'); await h.sleep(1000); await h.page.selectOption('#themeSel', 'light'); } },
  { say: '메뉴의 「책」을 누르면 코딩랩 교과서 네 권을 읽을 수 있어요. 책 속 QR 코드를 찍으면 그 단원 실습이 바로 열려요.',
    act: async h => { await h.click('#bookHome', { after: 300 }); await h.page.waitForLoadState('load'); await h.sleep(1500); await h.scroll(null, 200); } },
  { say: '더 자세한 내용은 첫 화면의 「사용 설명서·영상」에 있어요. 그럼 코딩랩에서 즐겁게 코딩해 봐요!',
    act: async h => {
      await h.goto('./'); await h.sleep(400); await h.click('#guideHome', { after: 300 }); await h.page.waitForLoadState('load'); await h.sleep(600); await h.scroll(null, 250); await h.sleep(3000);
      await h.card('즐겁게 코딩해 봐요!', '사용 설명서 · codinglab.mathmckay.kr/guide/'); await h.sleep(2500);
    } },
];
