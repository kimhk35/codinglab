// 교사용 튜토리얼 영상 대본(약 6분). 돌리기: node guide/video.mjs teacher --port 5196 [--from N --to M]
// 설명서 교사편(guide/src/teacher.md) 장 순서를 따른다. 가짜 로그인·가짜 반(env.mjs)만 쓴다.
export const pageOpts = { teacher: true, login: '김선생' };
export const posterAt = 1.5;

const CODE = 'scores = [90, 75, 88]\ntotal = 0\nfor s in scores:\n    total = total + s\nprint("합계:", total)\nprint("평균:", total / len(scores))';
const HIDE = '#syncToast,#badgeToast{display:none!important}';
const ready = h => h.page.waitForFunction(() => document.getElementById('runBtn')?.dataset.ready === '1' || document.body.classList.contains('mode-self'), null, { timeout: 90000 });
const closeAll = h => h.page.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
const toTop = h => h.page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
const into = (h, sel, block = 'center') => h.page.evaluate(([s, b]) => document.querySelector(s)?.scrollIntoView({ block: b, behavior: 'instant' }), [sel, block]);

export const scenes = [
  // ───── 시작 ─────
  { ch: '시작', say: '안녕하세요. 코딩랩 교사용 튜토리얼이에요. 반을 만들고, 학생 진도를 보고, 과제를 내고, 수업 시간에 화면에 띄워 설명하는 방법을 차례로 보여 드릴게요.',
    act: async h => {
      await h.page.context().addInitScript(css => { const add = () => { if (!document.documentElement || document.getElementById('gdHide')) return; const s = document.createElement('style'); s.id = 'gdHide'; s.textContent = css; document.documentElement.appendChild(s); }; add(); document.addEventListener('DOMContentLoaded', add); }, HIDE);
      await h.page.addStyleTag({ content: HIDE });
      await h.card('교사용 튜토리얼', '반 만들기부터 수업에 쓰기까지'); await h.sleep(7000); await h.uncard();
    } },

  // ───── 1. 코딩랩을 수업에 ─────
  { ch: '코딩랩을 수업에', say: '코딩랩은 브라우저 하나로 코딩을 배우는 실습실이에요. 설치 없이 Python, R, C 코드가 그 자리에서 진짜로 실행돼요.',
    act: async h => { await h.card('코딩랩을 수업에', '설치 없이 브라우저에서', '1'); await h.sleep(1800); await h.uncard(); await h.point('#startBtn'); } },
  { say: '위쪽에서 언어를 고르고, 「시작하기」나 「이어서 하기」를 누르면 실습 화면이 열려요. 학생은 로그인하지 않아도 모든 실습을 쓸 수 있어요.',
    act: async h => { await h.point('#langSel'); await h.sleep(1500); await h.click('#startBtn', { after: 800 }); await ready(h); } },
  { say: '실습 화면 위쪽은 단원이 이어진 과정 길이고, 왼쪽은 안내 칸, 오른쪽은 편집기와 결과 칸이에요.',
    act: async h => { await h.point('#route'); await h.sleep(1500); await h.point('#guide'); await h.sleep(1300); await h.point('#editor'); } },
  { say: '언어마다 기본 실습 백 개와 수학과 함께 코딩 사십 개, 도전 실습 오십 개가 있고, 퀴즈와 조각 맞추기, 버그 잡기도 단원마다 들어 있어요.',
    act: async h => { await h.point('#partStop'); await h.sleep(1500); await h.point('#plusStop'); await h.sleep(1500); await h.point('#guide .meta-btns'); } },

  // ───── 2. 반 만들기 ─────
  { ch: '반 만들기', say: '이제 반을 만들어 볼게요. 먼저 오른쪽 위 「로그인」을 누르고 Google 계정으로 로그인해요.',
    act: async h => {
      await h.card('반 만들기', '로그인 → 반 만들기 → 반 코드·QR', '2'); await h.sleep(1800); await h.uncard();
      await h.click('#acctBtn', { after: 700 }); await h.wait('#loginPanel[open]');
      await h.point('#loginGoogle'); await h.sleep(500);
      await Promise.all([h.page.waitForURL(u => !String(u).includes('access_token') && !String(u).includes('fake-sb')), h.click('#loginGoogle', { after: 100 })]);
      await h.page.waitForFunction(() => document.getElementById('acctBtn')?.classList.contains('in')); await ready(h);
    } },
  { say: '로그인하면 생기는 이름 단추를 눌러 내 계정 메뉴를 열고, 「반 만들기」를 골라요.',
    act: async h => { await h.click('#acctBtn', { after: 600 }); await h.wait('#amMake'); await h.point('#amMake'); await h.sleep(800); await h.click('#amMake', { after: 600 }); await h.wait('#cmName'); } },
  { say: '반 이름과 배울 언어, 학생에게 보일 선생님 이름을 적고 「반 만들기」를 눌러요. 반은 다섯 개까지 만들 수 있어요.',
    act: async h => { await h.type('#cmName', '2학년 3반 파이썬', { delay: 70 }); await h.point('#cmLang'); await h.sleep(900); await h.point('#cmTeacher'); await h.sleep(900); await h.click('#cmYes', { after: 900 }); await h.wait('#ctCode'); } },
  { say: '반이 만들어지면 여섯 글자 반 코드와 QR이 나와요. 칠판이나 TV에 띄워 두면 학생들이 휴대폰으로 QR을 찍고 들어와요.',
    act: async h => { await h.page.evaluate(() => { const l = document.getElementById('ctLink'); if (l) l.textContent = l.textContent.replace(/^https?:\/\/[^/]+/, 'https://codinglab.mathmckay.kr'); }); await h.point('#ctCode'); await h.sleep(2000); await h.point('#ctQr'); } },
  { say: '학생은 로그인한 뒤 반에서 쓸 이름을 적고 들어와요. 「7번 김민준」처럼 번호를 붙이게 하면 반 화면에서 찾기 쉬워요.',
    act: async h => { await h.point('#ctList'); await h.sleep(2500); await h.point('#ctLink'); } },

  // ───── 3. 반 화면 ─────
  { ch: '반 화면', say: '「반 화면 열기」를 누르면 반 학생들의 진도가 한눈에 보여요. 위쪽에는 학생 수, 오늘 공부한 학생, 평균 진도, 막혀 있는 학생 수가 있어요.',
    act: async h => { await h.card('반 화면', '학생들은 지금 어디쯤?', '3'); await h.sleep(1800); await h.uncard(); await h.click('#ctView', { after: 900 }); await h.wait('#tvTable'); await h.point('#tvCards'); } },
  { say: '표의 제목을 누르면 그 기준으로 줄을 세워요. 상태 칸의 빨간 「막힘」은 한 실습에서 3번 이상 틀리고 아직 못 푼 학생이에요.',
    act: async h => { await h.click('.tv-sort[data-k="done"]', { after: 900 }); await h.click('.tv-sort[data-k="name"]', { after: 700 }); await h.point('.tv-tag.st'); } },
  { say: '「막힌 곳」 탭은 단원과 실습으로 된 지도예요. 칸의 숫자는 그 실습을 푼 학생 비율이고, 빨간 테두리는 많이 틀리는 실습이에요.',
    act: async h => { await h.click('#tvHeat', { after: 800 }); await h.wait('#tvGrid'); await h.point('#tvGrid .tv-cell.hot'); } },
  { say: '칸을 누르면 누가 풀었고 누가 막혔는지 이름이 나와요. 「이 실습 열어 보기」로 그 실습을 바로 화면에 띄울 수도 있어요.',
    act: async h => { await h.click('#tvGrid .tv-cell.hot', { after: 600 }); await h.wait('#tvCellInfo'); await into(h, '#tvCellInfo', 'end'); await h.point('#tvCellInfo'); await h.sleep(1500); await h.point('#tvOpenLesson'); } },
  { say: '학생 이름을 누르면 단원별 진도와 막힌 실습이 보여요. 학생이 쓴 코드는 보이지 않으니, 도움이 필요하면 학생에게 직접 물어보세요.',
    act: async h => { await h.click('#tvStudents', { after: 600 }); await h.click('.tv-name >> nth=1', { after: 800 }); await h.wait('#tvDetail'); await h.point('#tvDetail .tv-stuck'); } },

  // ───── 4. 과제 내기 ─────
  { ch: '과제 내기', say: '「과제」 탭에서 「과제 내기」를 누르면 과제를 만들 수 있어요.',
    act: async h => { await h.card('과제 내기', '실습 · 조각 맞추기 · 버그 잡기', '4'); await h.sleep(1800); await h.uncard(); await h.click('#tvAssign', { after: 700 }); await h.wait('#taNew'); await h.click('#taNew', { after: 600 }); await h.wait('#taUnit'); } },
  { say: '과제 이름과 마감일을 정하고, 단원을 골라 실습 하나하나나 그 단원의 조각 맞추기, 버그 잡기 묶음에 체크해요.',
    act: async h => {
      await h.type('#taTitle', '4단원 반복 연습', { delay: 70 }); await h.point('#taDue'); await h.sleep(500);
      await h.point('#taUnit'); await h.page.selectOption('#taUnit', 'u4'); await h.sleep(600);
      await h.click('.ta-pick >> nth=0', { after: 400 }); await h.click('.ta-pick >> nth=2', { after: 400 }); await h.click('.ta-pick >> nth=-1', { after: 400 });
    } },
  { say: '고른 칸은 아래에 모이고, 단원을 바꿔 가며 여러 단원에서 담을 수 있어요. 「과제 내기」를 누르면 학생 첫 화면에 과제 띠가 떠요.',
    act: async h => { await h.point('#taChosen'); await h.sleep(1800); await h.point('#taSave'); await h.sleep(1200); await h.click('#taCancel', { after: 500 }); } },
  { say: '낸 과제마다 끝낸 학생 수가 보이고, 「학생별 보기」를 누르면 다 한 학생과 하는 중인 학생, 아직인 학생이 나눠져 나와요.',
    act: async h => { await h.wait('.ta-card'); await h.point('.ta-card'); await h.sleep(800); await h.click('.ta-card .ta-who', { after: 600 }); await h.point('.ta-card .ta-who'); } },
  { say: '학생 첫 화면에는 이렇게 「선생님 과제」 띠가 떠요. 마감이 가장 가까운 과제와 몇 칸을 했는지가 보여요.',
    act: async h => { await closeAll(h); await h.goto('./'); await h.wait('#assignHome:not([hidden])'); await h.point('#assignHome'); await h.sleep(1500); await h.point('#assignOpen'); } },

  // ───── 5. 수업 중에 쓰는 도구 ─────
  { ch: '수업 중에 쓰는 도구', say: '수업 시간에 코드를 화면에 띄워 설명할 때는 편집기 위쪽의 「발표」 단추를 써요. 여기서는 채점이 없는 자유 실습장에서 보여 드릴게요.',
    act: async h => {
      await h.card('수업 중에 쓰는 도구', '발표 모드 · 한 줄씩 보기 · 책 QR · 오늘의 문제', '5'); await h.sleep(1800); await h.uncard();
      await h.goto('#free'); await h.wait('#freePanel'); await h.sleep(800);
      await h.click('.free-new', { after: 400 }); await h.type('#freeName', '수업 예시', { delay: 60 }); await h.click('.free-ask .go', { after: 500 });
      await h.page.fill('#editor', CODE); await h.page.dispatchEvent('#editor', 'input'); await ready(h); await toTop(h); await h.point('#presentBtn');
    } },
  { say: '발표 모드에서는 코드가 큰 글씨로 펼쳐져요. Enter는 실행, 오른쪽 화살표는 한 줄씩 나아가기, 왼쪽은 이전 줄, Esc는 끝내기예요. 변수 상자의 값도 함께 보여요.',
    act: async h => {
      await h.click('#presentBtn', { after: 800 }); await h.wait('#presentPanel[open] .pr-code');
      await h.key('Enter'); await h.sleep(2000);
      for (let i = 0; i < 6; i++) { await h.key('ArrowRight'); await h.sleep(500); }
      await h.key('ArrowLeft'); await h.sleep(900); await h.key('ArrowRight'); await h.sleep(900); await h.key('Escape'); await h.page.evaluate(() => document.getElementById('presentPanel')?.open && document.getElementById('presentPanel').close());
    } },
  { say: '실습 화면의 「한 줄씩 보기」와 「순서도」도 설명에 좋아요. 지금 줄이 하는 일을 쉬운 말로 알려 주고, 순서도에서 지금 상자를 칠해 줘요.',
    act: async h => {
      await h.click('#stepBtn', { after: 700 }); await h.wait('#stepPanel:not([hidden])');
      for (let i = 0; i < 4; i++) await h.click('#stepNext', { after: 350 });
      await h.click('#stepFlowBtn', { after: 600 }); await into(h, '#stepFlow');
      for (let i = 0; i < 3; i++) { await h.page.click('#stepNext'); await h.sleep(700); }
    }, cap: 'top' },
  { say: '결과 칸의 「순서도」 탭은 코드를 바로 순서도로 그려 주고, 그림으로 저장해 활동지에 붙일 수도 있어요.',
    act: async h => { await h.click('#stepExit', { after: 500 }); await h.click('#flowTab', { after: 900 }); await h.point('#flowPng'); }, cap: 'top' },
  { say: '코딩랩 교과서는 장마다 끝에 QR이 있어요. 휴대폰으로 찍으면 그 단원에서 아직 안 푼 첫 실습이 바로 열려요.',
    act: async h => {
      await h.goto('book/first-python.html'); await h.page.evaluate(() => Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; setTimeout(r, 4000); })))); await h.sleep(300);
      await h.page.evaluate(() => { const b = document.querySelectorAll('.box.lab')[3]; if (b) { b.id = 'gdLab'; b.scrollIntoView({ block: 'center', behavior: 'instant' }); } });
      await h.page.evaluate(() => document.getElementById('gdLab')?.scrollIntoView({ block: 'center', behavior: 'instant' })); await h.sleep(300); await h.point('#gdLab .qr'); await h.sleep(2500);
      await h.goto('#go=py-u4'); await ready(h); await h.point('#route');
    } },
  { say: '첫 화면의 「오늘의 문제」는 날마다 실습 하나를 골라 줘요. 수업 첫 오 분 몸풀기로 쓰기 좋아요.',
    act: async h => { await h.goto('./'); await h.wait('#dailyHome:not([hidden])'); await toTop(h); await h.point('#dailyHome'); await h.sleep(1500); await h.point('#dailyGo'); } },

  // ───── 6. AI 선생님 ─────
  { ch: 'AI 선생님', say: '안내 칸 아래의 AI 선생님은 막힌 학생에게 정답 대신 생각할 실마리를 줘요. 「왜 틀렸어요?」, 「힌트 하나만」, 「더 쉽게 말해 주세요」 단추와 질문 칸이 있어요.',
    act: async h => {
      await h.card('AI 선생님', '정답 대신 실마리를', '6'); await h.sleep(1800); await h.uncard();
      await h.goto('#work'); await ready(h); await into(h, '#aiBox'); await h.point('#aiBox .ai-btns'); await h.sleep(1200);
      await h.click('#aiBox .ai-btn[data-mode="why"]', { after: 400 }); await h.page.waitForFunction(() => !document.getElementById('aiAnswer').hidden); await h.point('#aiAnswer');
    }, cap: 'top' },
  { say: 'AI에게는 실습 내용과 지금 코드, 실행 결과, 질문만 보내고, 이름이나 이메일, 진도는 보내지 않아요.',
    act: async h => { await h.point('#aiQuestion'); }, cap: 'top' },
  { say: '한 사람은 하루 열 번까지 물을 수 있어요. 로그인한 학생은 수업 암호 없이 쓰고, 한도가 차면 「힌트 보기」를 쓰라고 안내해요.',
    act: async h => { await h.point('#aiLeft'); await h.sleep(2000); await into(h, '#guide .hints'); await h.point('#guide .hints'); }, cap: 'top' },

  // ───── 7. 기록과 평가 ─────
  { ch: '기록과 평가', say: '메뉴의 「확인 화면」에서는 단원별 진도와 배지를 볼 수 있어요.',
    act: async h => { await h.card('기록과 평가', '확인 화면 · 보고서 · 수료증', '7'); await h.sleep(1800); await h.uncard(); await toTop(h); await h.click('#checkBtn', { after: 700 }); await h.wait('#checkScreen[open]'); await h.point('#checkName'); } },
  { say: '「보고서·수료증 만들기」를 누르고 이름을 적으면 인쇄용 학습 보고서가 만들어져요. 기본 과정을 다 마친 언어는 수료증도 함께 나와요.',
    act: async h => { await h.click('#reportBtn', { after: 800 }); await h.wait('#reportPanel[open] .rp-page'); await h.type('#reportName', '7번 김민준', { delay: 70 }); await h.sleep(800); await h.point('#reportPanel .rp-page'); } },
  { say: '「인쇄 · PDF로 저장」을 누르면 보고서만 깔끔하게 인쇄돼요. 로그인하지 않는 학생은 확인 화면 아래 「진도 파일 내보내기」로 진도를 챙기게 해 주세요.',
    act: async h => {
      await h.point('#reportPrint'); await h.sleep(1800);
      await h.page.evaluate(() => document.getElementById('reportPanel')?.close());
      await into(h, '.check-files'); await h.point('#exportBtn');
    } },

  // ───── 8. 한 차시 흐름 ─────
  { ch: '한 차시 흐름과 마무리', say: '한 차시는 이렇게 꾸려 보세요. 반 코드와 QR로 입장하고, 오늘의 문제로 몸을 풀고, 발표 모드로 개념을 설명해요.',
    act: async h => { await closeAll(h); await h.card('한 차시 흐름', '입장 QR → 오늘의 문제 → 발표 모드 → 과제 → 막힌 곳 지도 → 정리', '8'); await h.sleep(8000); } },
  { say: '과제 시간에는 반 화면의 「막힌 곳」을 띄워 두고 돌아다니고, 많이 틀린 실습은 「이 실습 열어 보기」로 띄워 발표 모드로 함께 정리해요.',
    act: async h => { await h.sleep(8500); await h.uncard(); } },

  // ───── 마무리 ─────
  { say: '더 자세한 내용은 사용 설명서 교사편에 사진과 함께 정리해 두었어요. 주소 끝에 슬래시 가이드를 붙이면 열려요. 코딩랩과 함께 즐거운 수업 되세요.',
    act: async h => { await h.goto('guide/'); await h.sleep(800); await h.page.click('text=교사편').catch(() => {}); await h.sleep(1500); await h.card('코딩랩 사용 설명서', 'codinglab.mathmckay.kr/guide/'); await h.sleep(4000); } },
];
