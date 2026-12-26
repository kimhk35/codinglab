# P27 코딩랩(Coding Lab) — 처음 배우는 사람의 자습·수업용 코딩 실습 웹사이트 고도화

<!-- 무중복 가드: 상위(R01·D05·루트) CLAUDE.md에 있는 규칙은 여기 다시 쓰지 않는다. 이 프로젝트 고유 사항만. -->

- 원본 zip: 바탕화면 `Coding_Lab_Source.zip` (2026-12-04 받음). 설계서: `설계서-2026-12-04.md`.
- 사이트 원본 `site/`(빌드 없음). 시험: `npm test`, `npm run smoke`(올린 주소는 `node tests/smoke.mjs --url 주소`).
- Vercel 프로젝트 `codinglab`(팀 범위 `--scope kimhk35-7930`, `site/`에서 `vercel deploy`). 첫 배포가 기본 주소
  https://codinglab-omega.vercel.app 로 감(2026-12-05). 이후 `vercel deploy`=미리보기, `--prod`=기본 주소 갱신.
  codinglab.mathmckay.kr 도 운영 주소로 열림(2026-12-25 확인). 로그인을 공개할 때 이 주소도 Supabase Redirect URLs 에 넣을 것.
  `--prod`가 가끔 "Not authorized"로 실패함 — 로그인은 멀쩡하니 같은 명령을 한 번 더 하면 됨(2026-12-05).
- 첫 화면(`#home`)과 실습 화면(`#work`)은 따로 된 화면. 사용법 연습은 `js/tour.js`(6단계, 본 적 있음 = localStorage `coding-lab-tour`).
  smoke는 기본으로 연습을 본 상태에서 `#work`를 엶(`open({home, tour})`로 바꿈).
- 언어 실행기: Python `vendor/pyodide`, R `vendor/webr`(webr.mjs 첫 6줄 고침, PATCH.txt), C `vendor/picoc/picoc.mjs`
  (npm picoc-js 1.0.12 bundle.js를 고친 사본, PATCH.txt). 반복 안의 `int a[46] = {0};` 은 돌 때마다 다시 0이 되지 않음(갤러리 로또에서 겪음 — 반복 앞에서 직접 지울 것). 새 js·css 파일은 `site/sw.js` SHELL 목록에도 넣어야 함(시험이 검사).
- C(picoc) 함정: 출력은 바이트 단위로 받고 끝에 표시 프로그램을 한 번 더 돌려 남은 출력을 밀어냄(c-worker.js),
  변수 길이 배열 못 씀, 없는 배열 칸은 오류 없이 엉뚱한 값. R은 200000을 2e+05로 찍으니 실습에서 피함.
- 첫 화면 3D(고도화 5, 가지 `plan6-3d`): `js/world/`(world=바탕, home3d=책상 장면, view3d=켜고 끄기·속도 재기, quality=규칙), 엔진은
  `js/lib/three-kit.js`(손으로 고치지 않음 — `tools/three-kit.entry.js`에 이름을 더하고 `npm run build:three`).
  고른 값 = localStorage `coding-lab-3d`(auto·full·lite·off). 3D를 끈 화면이 느린 기기용 화면이므로 둘 다 확인한다.
  smoke의 `open()`은 3D 끔, `open3d()`는 3D 켬. 사진은 `tools/shot-3d.mjs`·`tools/shot-3d-progress.mjs`.
- 실습 화면 3D(조각 2): `js/world/work3d.js`(방·조작대)·`cubes.js`(값 상자). 진짜 편집기·판·단추를 3D 물건에 옮겨 붙이고(원래 자리는 주석 표시)
  끄면 되돌린다. 창이 960×600보다 작으면 편집기는 평면이고 한 줄씩 볼 때만 값 상자가 3D. 정면에서는 글자가 1:1 크기(시험이 검사).
  함정: 3D에 붙인 판 안에 스크롤이 생기면 크롬이 다른 판을 그리지 않는다 → `opacity:.999`를 지우지 말 것. 사진은 `tools/shot-work3d.mjs`.
- 학습 지도·확인 화면 3D(조각 3): `js/world/rooms.js`. 방은 창(dialog)의 내용을 빌려 쓰고 닫을 때 돌려놓는다. 좁거나 3D가 꺼지면 원래 창으로 이어진다.
  사진은 `tools/shot-rooms.mjs`(3D를 끈 화면도 함께 찍음).
- C 한 줄씩 보기(조각 4): `js/runtime/c-trace.js` = 한 줄씩 보기 전용 작은 C 해석기(보통 실행은 그대로 picoc). 기록 모양은 Python과 같고
  meta.lang='c'. 못 읽은 코드는 일꾼이 picoc으로 진짜 문법 오류인지 확인한다. 시험 `tests/c-trace.test.mjs`가 C 실습 100개 정답을 모두 돌려 본다.
  구조체는 칸마다 이름표(keys)를 단 상자. 사진은 `tools/shot-c-step.mjs`.
- 책 『처음 만나는 파이썬』: 원고 `book/src/*.md`, 만들기 `node book/build.mjs <바탕화면/Codingbook>` → `site/book/`(HTML·PDF·DOCX)와 그 폴더.
  코드는 만들 때 진짜 Python으로 돌려 결과를 붙인다(틀리면 멈춤). PDF 마무리는 PyMuPDF, 워드 쪽 번호는 Word가 채운다.
  2026-12-18 운영 공개(/book/, 첫 화면·메뉴 단추 NEW). 3D(plan6-3d)는 공개 허락 전이라, 운영에 급히 고칠 일은 main을 따로 꺼내(git worktree) 얹어 배포한다.
  3D를 공개할 때는 main에 plan6-3d를 합치면 된다(책 변경은 이미 합쳐 둠). bash에는 vercel이 없으니 `%APPDATA%/npm/vercel` 전체 경로로 부른다.
  워드판 함정: 기본 언어(w:lang val)를 ko-KR로 두면 영문·코드가 모두 한글 글꼴로 나온다 → en-US로 둘 것.
- AI 선생님(조각 5): 화면 `js/ai-teacher.js`(안내 칸의 힌트 아래), 서버 `site/api/ai-teacher.mjs`(Vercel 함수) + `site/api/_teacher.mjs`(핵심, 미리보기 서버도 같이 씀).
  모델 gpt-6-luna(2026-12-22 사용자 확정, 비교 `확인-AI선생님-모델비교-2차.html`). 한도 = 한 사람 하루 10번·전체 하루 3,000원, 사용량은 Supabase `mathmckay`
  프로젝트의 표 `codinglab_ai_usage` + 함수 `codinglab_ai_reserve`·`codinglab_ai_settle`(service_role만 부를 수 있음). Vercel 환경 변수에 넣을 것:
  OPENAI_API_KEY·SUPABASE_URL·SUPABASE_SECRET_KEY·CODINGLAB_CLASS_PASSWORD(바꿀 땐 CODINGLAB_AI_MODEL·_PER_PERSON·_DAILY_WON). 값은 열쇠 보관소에서.
  `npm run serve` 미리보기에서 누르면 진짜로 돈이 든다(한 번 약 0.1~0.3원). smoke는 가짜 응답(page.route)으로 본다. 모델 비교 다시 하기: `node tools/ai-compare.mjs 결과.html`(약 200원).
- 오늘의 복습(조각 6): 규칙은 `js/progress.js`(review·rdrafts·rday, REVIEW 값), 목록·말은 `js/review.js`, 3D 방은 `rooms.js`의 createReviewRoom(책상 카드 + 7일 블록).
  복습으로 연 실습(`select(i, { review: true })`)은 처음 코드로 시작하고 코드를 rdrafts 에 따로 둔다. 틀림 = 실행 오류·틀린 결과·MATLAB 비교 다름(빈칸은 안 셈), 이미 푼 실습은 복습 중일 때만 셈.
  메뉴가 꽉 차 있어 좁은 폭에서는 글자를 줄인다(.nav-long, .rv-long) — 메뉴 단추를 더하면 폭 시험(360~1024)을 꼭 돌릴 것. 사진은 `tools/shot-review.mjs`.
- 자유 실습장(조각 7): 주소 `#free`, 파일 규칙은 `js/progress.js`(free·FREE·HELLO, 언어마다 30개·5만 자), 판은 `js/free.js`(창 대신 판 안에서 묻기),
  app.js 의 `freeLang`이 켜져 있으면 lesson()=FREE_LESSON, 채점 없이 실행. `select()`는 늘 자유 실습장에서 나온다(leaveFree). 실습의 「자유 실습장으로 ↗」은 이름의 못 쓰는 글자를 뺀다.
  메뉴 폭: 1440 이하 NEW 숨김, 1200 이하 「복습」「자유」와 실습 화면의 짧은 이름, 480 이하 「지도」「확인」「?」. 사진은 `tools/shot-free.mjs`.
- 순서도(조각 8): 그리기는 `js/flow.js`(parseFlow·flowChart, 화면 없는 순수 함수, 네 언어), 화면은 `js/flow-view.js`(결과 칸 「순서도」 탭·한 줄씩 보기의 `#stepFlow`·크게 보기 `#flowDialog`·PNG 저장).
  한 줄 = 한 상자, 40상자 넘으면 계산 줄 묶기, 220 넘으면 안 그림. 지금 줄은 stepper.js 의 `watchLine` 으로 받는다. 실행·비교를 누르면 결과 탭으로 돌아간다.
  시험 `tests/flow.test.mjs`가 네 언어 실습 모범 답안을 모두 그려 본다. 사진은 `tools/shot-flow.mjs`.
  8-1 흔적: `flowChart(code, lang, { counts })`(viz.js lineCounts)로 칠함. 반복 머리 줄은 돌 때마다 세므로 들어온 횟수 = 머리 − 몸통 첫 줄. 「지나간 길 보기」는 app.js traceForFlow 로 한 번 더 돌린다.
  8-2 3D 길: `js/world/flow-room.js`(방 이름 flow, 판은 `#flowRoomPanel` 창을 빌림, geo·paths 로 판·길을 깔고 공은 튀어 옮김). 3D 아니면 단추 숨김, 좁으면 창으로.
  방 카메라 up(위아래 각도 제한)을 seat 높이에 맞출 것 — 안 맞으면 판이 화면 밖으로 간다. 사진 `tools/shot-flow-room.mjs`.
  8-3 설계도: 자유 실습장만 「설계도」 탭. 규칙 `js/design.js`(마디 주소 m.2b.0t, 코드 뼈대 py·r·c, 쉬운 말=주석·Python은 pass), 화면 `js/design-view.js`, 파일마다 progress `freeDesign/freeSetDesign`.
  ⊕는 flow.js chart 의 plus 모드(designSvg). 화살표 선은 pointer-events:none(⊕를 가림). 사진 `tools/shot-design.mjs`.
- 화면 밝기(G-1): 고른 값 localStorage `coding-lab-theme`(없으면 자동), 머리에서 바로 읽는 `js/theme.js` → html[data-theme]. 색은 `node tools/theme-css.mjs`가 style.css 의 밝은 바탕·진한 글자를
  이름표(var)로 바꾸고 어두운 짝을 끝에 자동으로 적는다(손으로 고치지 말 것 — 새 색을 넣었으면 다시 돌리기). 자동으로 안 되는 곳은 그 위 「어두운 화면 손질」 묶음.
  3D 흰 물체 위 글자(.k3d·.stair)와 순서도 칸은 늘 밝은 화면 색. smoke 의 lowContrast 가 어두운 화면 글자 대비를 잰다. 사진 `tools/shot-theme.mjs 폴더 dark [3d]`.
- 단원 그림(G-2): `js/unit-art.js`(u1~u11·p, 남색은 var(--art-ink)). 학습 지도 제목·확인 화면 줄·3D 지도 계단 앞면. 사진 `tools/shot-art.mjs`.
- 정답 효과(G-3): `js/cheer.js`(별 규칙 starsFor·색종이·정답 소리, 소리 기본 끔 = localStorage `coding-lab-sound`). 별은 progress `stars`(가장 좋았던 것만), app.js 의 `attempt`(실습 열 때마다 새로)가
  틀림·힌트·정답 보기를 센다. 단원을 막 끝내면 트로피(award). 첫 화면 평면 진도 = 입체 블록(#home .seg, 끝낸 단원 위 🏆). 사진 `tools/shot-cheer.mjs`.
- 교육 콘텐츠(설계서 9절): C-1 개념 카드 → C-2 퀴즈 → C-3 수학과 함께 코딩 → C-5 사전(언어마다 200칸, 2026-12-25 승인·더 늘림) → C-6 갤러리(언어마다 40개, 2026-12-25 승인) → C-4 실습 더. C-7 책은 보류.
- 3D 방 작은 변화(G-4): 저녁 빛은 world.js `evening()`(18~6시, 사진·시험용 localStorage `coding-lab-night` '1'/'0'), 가볍게(lite)면 끔 — 장면은 `w.onQuality`로 듣는다.
  스탠드·머그컵·트로피는 home3d.js, 별은 work3d.js `popStars`. 함정: 3D 방의 판(DOM)은 WebGL 그림보다 늘 위에 그려지므로 3D 효과는 판이 없는 책상 띠에 둔다. 사진 `tools/shot-g4.mjs`.
- 개념 카드(C-1): 카드 자료 `js/concepts/<언어>.js`(단원마다 4~5장, 필드 t·tag·say·code·stdin·out·memo·q·a), 언어 목록 `js/concepts/index.js` CONCEPT_LANGS 에 더해야 켜진다.
  화면 `js/concept-cards.js`(창 #conceptPanel), 연결은 app.js cardsFor·openConcepts(단원 첫 실습을 처음 열 때 한 번 = progress `cards`), 3D 방 rooms.js createCardsRoom(방 이름 cards).
  3D 판 위에서는 CSS 뒤집기가 거울처럼 보여 앞뒤를 바꿔 보이기만 함. 시험용 localStorage `coding-lab-cards-auto`='0'(smoke 기본, 카드 시험은 open({cards:true})).
  smoke 가 카드 코드를 진짜 실행기로 돌려 out 과 맞춰 본다(Python·R·C, 줄 끝 빈칸 무시). 사진 `tools/shot-cards.mjs 폴더 단원 언어`.
  네 언어 192장 완성(2026-12-23). C 카드는 main( 이 없으면 시험이 겉봉투(stdio·string·ctype)로 감싼다. picoc 은 구조체 배열 {{…}} 초기화를 못 함.
  MATLAB 은 실행기가 없어 out 을 진짜 MATLAB 모양대로 손으로 적고(input 은 물음+친 값), 결과 칸 이름은 「MATLAB에서 돌리면」(opts.outLabel).
- 개념 퀴즈(C-2): 문제 `js/quizzes/<언어>.js`(단원마다 12문제 = out 9·blank 2·line 1, 모양은 quizzes/index.js 주석, 언어 목록 QUIZ_LANGS), 검사 규칙 `js/quiz-check.js`
  (out=정답 보기만 실제 출력과 같음·'오류가 나요', blank=정답만 want, line=원래 오류·bad 줄을 fix 로 바꾸면 정상). 확인 `node tools/check-quiz.mjs <언어> [--port]`(smoke 도 같은 규칙).
  화면 `js/quiz.js`(틀리면 풀이 + 진짜 실행 기록으로 작은 「한 줄씩 보기」, C 는 겉봉투 5줄을 빼서 줄 번호 맞춤), 연결 app.js quizFor·openQuiz(안내 칸 .meta-btns·카드 마지막 장 #ccQuiz·학습 지도 .qz-map·오늘의 복습 .rv-quiz).
  저장 progress `quiz`(가장 좋은 {s,r,n}) · `qreview`(틀린 번호, 다음 날 복습, 맞히면 빠짐). 별 = 다 맞힘 ★3, 3/4 이상 ★2. 3D 방 rooms.js createQuizRoom(방 이름 quiz).
  함정: 창 안 단추는 `dialog button:not(#tourNo)` 규칙(아이디 들어가 강함)이 덮으니 퀴즈 단추 규칙은 `#quizBody button.…` 로 쓴다. 사진 `tools/shot-quiz.mjs 폴더 단원 언어`.
- 수학과 함께 코딩(C-3): 과정 `js/courses/<언어>-math.js`(math:true, 단원 n1~n4 × 10, id `pym-n1-01`, 필드 grade·topic·needs·math·check), 언어 목록 `js/courses/math-index.js` MATH_LANGS.
  수학 글은 `js/math-text.js`(`[[분자|분모]]`=위아래 분수, `√{…}`=제곱근, 빗금 분수는 course-check 가 막음 — 코드·출력은 컴퓨터 표기 그대로). 길 막대 끝 「∑ 수학 코딩」 칸(#partStop)·학습 지도 탭(#mapTabs)으로 바꾼다.
  app.js `part`('basic'|'math')·usePart·setPart, 진도 progress `part`·`mlast`(과정마다 마지막 실습). 기본 과정 진도·확인 화면·첫 화면은 기본 100개만 센다. 확인 `node tools/check-course.mjs py-math`(r-math·c-math·m-math 도), 사진 `tools/shot-math.mjs 폴더 [실습 id]`(id 머리 pym-·rm-·cm-·mm- 로 언어를 고름).
  네 언어 160개 완성(2026-12-24, id 머리 pym·rm·cm·mm). MATLAB 은 주제 4개를 행렬로 바꿈(n2-04 A\b·n3-04 닮음 변환·n3-09 행렬식 넓이·n3-10 회전). C n4-10 은 rand 라 c-trace(한 줄씩 보기)는 못 함.
- 오류·용어 사전(C-5): 자료 `js/dict/<언어>-err.js`(errors 40·odd 20)·`<언어>-terms.js`(terms 140), 모양은 dict/index.js 주석, 언어 목록 DICT_LANGS.
  규칙 `js/dict-check.js`(형식 dictProblems · 오류 원문→칸 findErrorEntry = match 가 가장 긴 칸 · 안내 글 밑줄 findTerms = 긴 낱말 먼저·용어마다 한 번·최대 4개),
  확인 `node tools/check-dict.mjs <언어>`(틀린 코드는 err 가 든 오류, 고친 코드·이상한 결과·용어 예시는 적힌 출력). 화면 `js/dictionary.js`(창 #dictPanel, 말풍선 #dictTip),
  연결 app.js dictFor·openDict(메뉴 #dictBtn — 네 언어 모두, 사전 없는 언어면 숨김 · 오류 칸 #dictJump · 안내 글 .dc-term). 3D 방 rooms.js createDictRoom(방 이름 dict, 펼친 책, 넓은 판).
  alias 는 흔한 말(나머지·실수·빈칸)에 엉뚱하게 걸리기 쉬우니 좁게. 창 안 단추 규칙은 `#dictBody#dictBody button.…`(기본 단추 규칙보다 세게). 사진 `tools/shot-dict.mjs 폴더`.
- 예제 갤러리(C-6): 작품 `js/gallery/<언어>.js`(works, 분야 art·life·game·sci × 10, 필드 id g-…·cat·t·lv·d·code·stdin·out·tr 3개·unit), 언어 목록 gallery/index.js GALLERY_LANGS.
  규칙 `js/gallery-check.js`(형식 galleryProblems · 진짜 실행 checkGallery), 확인 `node tools/check-gallery.mjs <언어>`. 화면 `js/gallery.js`(창 #galleryPanel), 연결 app.js galleryFor·openGallery
  (첫 화면 #galleryHome — 갤러리 없는 언어면 숨김 · 자유 실습장 #freeGallery). 가져가기 = progress.freeNew 로 새 파일 + stdin 채움, MATLAB 은 「코드 복사」. 3D 방 rooms.js createGalleryRoom(방 이름 gallery, 전시판 4줄×10 액자). 사진 `tools/shot-gallery.mjs 폴더 [언어]`.
- 도전 실습(C-4): 과정 `js/courses/<언어>-plus.js`(plus:true, 단원 c1~c5 × 10, id pyp-·rp-·cp-·mp-, 단원마다 마지막 2개 challenge:true = 검사 사례 5개 이상), 언어 목록 `courses/plus-index.js` PLUS_LANGS.
  app.js PARTS(math·plus)·part 세 값('basic'|'math'|'plus'), 진도 progress `plast`. 길 막대 끝 칸은 여러 개(renderRoute extra 목록, 🚀 칸 #plusStop, 돌아가기는 #partStop).
  도전 문제 잠금 = lesson.js gate(힌트 2번·정답 보기 3번, attempt.tries = 실행·비교 횟수, #chLock), 지도 .ch-row·「🔥 도전 성공」. 도전 표시(.ch-badge)는 활동 이름 뒤에(맨 앞이면 활동 이름 모양이 깨짐).
  길 막대가 14칸이라 .many 최소 폭 80px(넓히면 1366에서 잘림). 확인 `node tools/check-course.mjs py-plus`, 사진 `tools/shot-plus.mjs 폴더 [언어]`.
- 편집기 도움(F-1): `js/editor-help.js`(classify·findPair·colorHtml·enterText = 화면 없는 순수 함수, setupEditorHelp = 화면). 글 상자(#editor)는 그대로 두고 밑에 색칠 판 #codeColor 를 겹쳐 그림(.codewrap.hl-on 이면 글 상자 글자 투명).
  app.js numbers() 가 edHelp.paint() 를 부름 — editor.value 를 직접 바꾸면 numbers() 나 input 이벤트를 꼭 거칠 것(안 그러면 색칠 판이 옛 글). 글 넣기는 execCommand('insertText')(Ctrl+Z 되돌리기 유지).
  설정 localStorage `coding-lab-editor`(자동 닫기만 기본 끔), 단추 #edSetBtn·창 #edSetBox(Esc·바깥 클릭으로 닫힘). Esc 다음 Tab 은 편집기 밖으로. 사진 `tools/shot-editor.mjs 폴더`.
- 업적·배지(F-2): 규칙 `js/badges.js`(BADGES 36 = 배움 12·꾸준함 6·탐험 12·숨은 6, test(ctx) 순수 함수, newBadges), 화면 `js/badge-wall.js`(배지 벽 #badgePanel·알림 #badgeToast — 클릭 통과).
  셈은 progress `stats`(bump·noteDay — days 목록·bestDay·comeback)·받은 배지 `badges`. app.js bump(k)=셈+checkBadges(). 셈 자리: 실행·한 줄씩 보기·afterPass(틀린 뒤 정답·도전·복습·밤/아침·30초·3D·어두운 화면)·
  갤러리 가져가기·설계도·내보내기·사전 칸 열기·AI 질문(aiFetch, 암호 확인은 안 셈)·자유 실습장 새 파일(progress.freeNew 안). 확인 화면 #badgeBtn. 3D 책상 오른쪽 배지 선반(home3d setBadges, hero badgesTo3d).
  사진 `tools/shot-badges.mjs 폴더`.
- 글자 크기·읽기 도움(F-3): `js/view-settings.js`(localStorage `coding-lab-view` {ui,code 0~3, wide, read}, 읽어 주기 = 브라우저 speechSynthesis 무료, readButton). theme.js 가 그리기 전에 html data-ui·data-code·data-wide 를 붙임.
  화면 글자 = #guide·#out·#feedback·창 내용에 CSS zoom(쪽 전체는 안 함 — 3D 판 위치가 틀어짐), 코드 글자 = .codewrap pre·textarea 글자 크기(색칠 판도 같은 규칙이라 겹침 유지). 단추 #viewSetBtn·창 #viewSetBox(보기 도구 줄, 위로 열림).
  🔊 = 안내 제목(app.js addGuideRead)·카드 앞면·사전 칸. 3D 실습 화면에서는 보기 도구 줄이 숨어 있어 첫 화면에서 바꾼다. 사진·폭 재기 `tools/shot-view.mjs 폴더`.
- 제대로 다듬기(Q-1~Q-4, 2026-12-25): 점검 도구 `tools/audit-content.mjs`(글 자동 점검)·`tools/check-matlab-octave.mjs`(MATLAB 을 GNU Octave 로 진짜 실행 — Octave 는 `~/.claude/tools/octave/`,
  Octave·MATLAB 차이는 내용 오류 아님: 한 줄 표시·소수 자리·오류 문장·너그러운 문법·한글 바이트·strlength/round(x,n) 없음)·`tools/walk-personas.mjs`(학생 네 명 사진).
  답 숫자 직접 쓰기 막기 = grade.js `typedAnswers`(기대 출력의 두 자리 이상 수 가운데 모범 답안·처음 코드·입력에 없는 수를 학생이 코드에 적으면 gradeLesson 이 'typed'). 실습을 고치면 tests/typed.test.mjs 가 모범 답안이 안 걸리는지 본다.
  줄 찾기 퀴즈 물음은 「어느 줄을 고쳐야 할까요?」(오류가 드러나는 줄과 고칠 줄이 다를 수 있음).
- 오류 콕 짚기(Q-3 ①): `js/pinpoint.js`(pinpoint(lang, code, raw) → 줄·칸·제목·풀이·fix{from,to,text}, applyFix — 순수 함수, Python·R·C, MATLAB 은 null).
  app.js showError 가 실행한 코드 = 편집기 글일 때만 부르고, 결과 칸에 짚은 줄 + ^ 와 「이렇게 고치면 돼요」(보여만 줌)를 그린다. 못 알아보면 errors-ko.js 풀이 그대로.
  시험 자료 = 사전 오류 칸·줄 찾기 퀴즈를 진짜 실행기로 돌린 오류 `tests/fixtures/errors-<언어>.json`(다시 모으기 `node tools/collect-errors.mjs`), 적중 보고 `node tools/pinpoint-report.mjs --all`,
  고친 코드가 진짜로 도는지 `node tools/check-pinpoint.mjs`. 규칙을 더하면 tests/pinpoint.test.mjs 의 FLOOR 를 올린다. 한 글자 이름은 대소문자만 다를 때만 철자 권유. 사진 `tools/shot-pinpoint.mjs 폴더`.
- 자동 완성(Q-3 ②): `js/autocomplete.js`(vocabIn·learnedWords·madeIn·suggest·prefixAt 순수 함수 + setupAutocomplete 화면 #acBox). 배운 낱말 = 앞선 실습 모범 답안의 예약어·부른 함수 + 지금 실습 처음 코드
  (지금 실습 답은 안 보여 줌, 다른 실습의 변수 이름도 안 넣음), 수학·도전·자유 실습장은 기본 과정 전체. 설정 = 편집기 도움 ac(기본 켬, #edSetBox). 키는 capture 로 편집기 도움보다 먼저 받는다. 사진 `tools/shot-autocomplete.mjs 폴더`.
- 코드·결과 읽어 주기(Q-3 ③): view-settings.js codeToSpeech(한 줄 → 기호를 말로)·outputToSpeech(결과 줄마다), 빠르기 rate(0.8·1·1.25, #viewRate). 단추 #readLineBtn(편집기 머리 「🔊 줄」=커서 줄)·#readOutBtn(결과 칸 「🔊 결과」, 오류면 풀이).
- 3D 「가」(Q-3 ④): 조작대 자판 #viewSet3dBtn(work3d.js KEYS). 누르면 #viewSetBox 를 body 로 옮겨 단추 위에 띄우고(.vs-float) 닫으면 보기 도구 줄로 되돌린다. 사진 `tools/shot-view3d.mjs 폴더`.
- 다음 배지까지(Q-3 ⑤): badges.js badgeProgress(숨은 배지·셀 수 없는 것은 null)·nextBadge(시작했고 목표 2 이상 중 가장 가까운 것). 정답 칸 #nextBadge(정답 칸은 늘 어두운 초록이라 글자색 고정), 배지 벽 .bw-prog. 사진 `tools/shot-nextbadge.mjs 폴더`.
- 화면·3D 완성도(Q-4): 길 막대 칸(.stop) 전체가 단추를 누름(lesson.js renderRoute). 환영 창을 건너뛰면 close 이벤트로 지금 단원 카드를 연다(app.js, 연습을 하면 끝난 뒤 select 가 연다).
  휴대폰(560 이하)은 편집기 위 줄·결과 탭 nowrap, 긴 단추 글은 .ph-long 으로 숨김(「자유 ↗」「처음 코드」), 누름 칸 최소 34px. 「움직임 줄이기」 = style.css 전체 안전 규칙(animation 만 — transition-duration 을 덮으면 3D 판 재기가 틀어짐) + world.js tween(calm).
  🖼🗺🗓🏔 는 글자 모양이 기본이라 뒤에 U+FE0F 를 붙여야 그림으로 나온다. 사진 `tools/shot-phone.mjs 폴더 [dark]`, 창 순서 기록 `tools/probe-first.mjs`.
- 고도화 6차(2026-12-25 승인, 시안 `확인-고도화6-시안.html`): R-1 조각 맞추기 → R-2 버그 잡기 → R-3 기억 그림 → R-4 오늘의 문제 → R-5 발표 모드 → R-6 보고서·수료증. 공개는 사용자가 보류.
- 코드 조각 맞추기(R-1): 자료 `js/puzzles/<언어>.js`(기본 과정 단원마다 4개, 모양은 puzzles/index.js 주석), 규칙 `js/puzzle-check.js`(shuffled 씨앗 섞기·judge·puzzleProblems·checkPuzzles),
  화면 `js/puzzle.js`(창 #puzzlePanel, 누르기·▲▼·◀▶(tab 퍼즐, Python)·끌기), 연결 app.js puzzleFor·openPuzzle(안내 칸 .meta-btns 의 #puzzleBtn). 진도 progress `puzzle`[언어][단원]=[번호].
  순서가 달라도 같은 결과면 정답(진짜 실행, MATLAB 은 정확한 순서만). 같은 줄(} · end)은 여러 번 나와도 되고 서로 바꿔도 정답. 창 안 단추 규칙은 `#puzzleBody#puzzleBody button.…`.
  확인 `node tools/check-puzzle.mjs <언어> [--port]`, 사진 `tools/shot-puzzle.mjs 폴더 [언어] [단원]`.
- 버그 잡기(R-2): 자료 `js/bugs/<언어>.js`(단원마다 3개, kind error·logic, code·fix 는 bad 줄만 다름 — 모양은 bugs/index.js), 규칙 `js/bug-check.js`(changedLines·judgeBug — 결과가 맞고 바꾼 줄이 bad+2 이하여야 정답),
  화면 `js/bug.js`(창 #bugPanel, 1단계 줄 고르기 → 2단계 직접 고쳐 실행 · MATLAB 은 줄 고르기만), 연결 app.js bugFor·openBug(#bugBtn), 진도 progress `bugs`. 확인 `node tools/check-bug.mjs <언어>`, 사진 `tools/shot-bug.mjs 폴더 [언어]`.
- 기억 그림(R-3): Python 기록에 딕셔너리(t '딕셔너리', keys·items — python-worker _val)를 담고 stepper.js 가 이름표 서랍(.box.dict)으로 그린다. 호출 더미 #callPile = viz.js pileRows(위가 지금·돌려준 값·맨 아래 바깥),
  #varBoxes 는 column-reverse 라 마지막에 넣어야 맨 위. 같은 함수를 여러 번 부르면 상자 제목에 「n번째로 부른 것」. 3D 값 상자도 딕셔너리는 「이름표:값」(cubes.js, boxData keys). 사진 `tools/shot-memory.mjs 폴더 [off|full]`.
- 오늘의 문제(R-4): 규칙 `js/daily.js`(dailyPick = 날짜·언어·도달 단원으로 기본 과정 실습 하나, streak·weekCells), 진도 progress `daily`(푼 날 목록, 언어 상관없음).
  첫 화면 카드 #dailyHome(app.js paintDaily, 달력·단추는 한 줄 .dly-row — 첫 화면 높이 900 시험 때문). 「풀기」= select(i, { daily: true }) → 띠 #dailyBar, 전에 푼 실습이면 dailyFresh 로 처음 코드·rdrafts(복습과 같은 칸).
  afterPass 에서 오늘이면 dailyDone·bump('daily')·.daily-note. 이름 함정: .dl-row 는 내려받기 목록이 이미 씀. 사진 `tools/shot-daily.mjs 폴더`.
- 수업 발표 모드(R-5): `js/present.js`(presentAction 키 규칙 + setupPresent). 실습 화면은 그대로 두고 덮는 창 #presentPanel 에 편집기 코드(줄마다 colorHtml)·지금 줄(#lineMark)·#stepSay·#varBoxes 복사·결과를
  MutationObserver 로 따라 그린다. → 한 줄씩(처음이면 시작) ← 이전 Enter 실행 PageUp/Down 실습 Esc 끝. 단추 #presentBtn(편집기 머리, 760 이하 숨김). 사진 `tools/shot-present.mjs 폴더 [off|full]`.
- 학습 보고서·수료증(R-6): `js/report.js`(reportData 순수 함수 + renderReport), 확인 화면 #reportBtn → 창 #reportPanel. 이름 #reportName 은 저장하지 않음. 기본 과정을 다 마친 언어만 #reportCert.
  인쇄 = body.printing + @media print(보고서만, 색은 늘 밝게 고정). 사진·PDF `tools/shot-report.mjs 폴더 [light|dark]`.
- 안내 칸 단추(카드·퀴즈·퍼즐·버그)는 mbLabel(그림 + .mb-w 낱말) — 3D 실습 판에서는 낱말을 숨긴다(줄이 꺾이면 AI 선생님 칸이 판 밖으로 밀려 시험이 걸림).
- 어디서나 이어 하기(L-1, 2026-12-25 승인, 시안 `확인-로그인-시안.html`): Google 로그인은 골라서. Supabase mathmckay(이미 Google 켜짐, 다른 사이트와 같은 계정 — 계정 자체를 지우면 안 됨)
  표 `codinglab_progress`(user_id·data jsonb·rev, RLS 자기 줄만, 8MB 제한). 라이브러리 없이 `js/account.js`가 /auth/v1/authorize(암시적 흐름, 돌아온 #access_token 은 모듈을 읽자마자 치움)·/rest/v1 를 직접 부른다.
  설정은 `site/api/auth-config.mjs`(SUPABASE_URL·CODINGLAB_SUPABASE_PUBLISHABLE_KEY — 공개 열쇠도 코드에 안 적음, 미리보기는 serve.mjs 가 열쇠 보관소에서). 설정이 없으면 단추 #acctBtn 숨김.
  합치기 `js/sync-merge.js` merge3(base, local, remote) = 세 갈래(base = localStorage coding-lab-sync-base, 처음엔 null → 합집합). 쓰던 코드는 progress dtime(고친 시각)으로 더 나중 것, 진 쪽은 자유 실습장 「(다른 컴퓨터)」.
  올리기 = 고친 뒤 4초(최대 20초) 모아 PATCH rev=eq.N(다른 컴퓨터가 먼저 올렸으면 받아서 합치고 다시). 설정(글자·밝기·3D)은 안 올림. 받은 진도를 넣으면 'coding-lab-synced' 이벤트로 app.js 가 다시 그림.
  메뉴 줄이 꽉 차서 1500 이하는 이름·NEW·연결 표시 글자(.nb-t)를 숨기고, 900 이하 로고 글자, 560 이하 로고·연결 표시를 숨긴다 — 폭 재기 `tools/probe-acct-width.mjs`. 시험은 가짜 Supabase(fakeCloud), 사진 `tools/shot-login.mjs 폴더 [dark]`.
  공개 때 할 일: Vercel 환경 변수 CODINGLAB_SUPABASE_PUBLISHABLE_KEY·SUPABASE_URL, Supabase 「Redirect URLs」에 공개 주소/** 추가(안 하면 다른 사이트로 돌아감).
  2026-12-26 운영 공개: plan6-3d 를 main 에 합쳐(8389962) `vercel deploy --prod`, 운영 smoke 162 통과. Vercel 운영 환경 변수는 위 두 개만 넣음 —
  같은 날 사용자 허락으로 AI 선생님 열쇠 세 개(OPENAI_API_KEY·SUPABASE_SECRET_KEY·CODINGLAB_CLASS_PASSWORD, --sensitive)도 넣어 운영 AI 선생님 켬. GitHub main 은 2026-12-26 책 공개 뒤 올림(60a3dd6).
- AI 선생님을 계정으로(L-2): 로그인했으면 수업 암호 대신 로그인 표(token)를 보내고(ai-teacher.js auth = app.js aiAuth), 서버 _teacher.mjs userFromToken 이 /auth/v1/user 로 확인,
  하루 횟수 칸 번호 = accountWho(계정 id 해시 32자리 — 이메일·이름 안 남김). 수업 암호를 안 정한 서버도 로그인한 학생은 씀. 로그인 상태가 바뀌면 account.js 가 'coding-lab-account' 이벤트.
- 한글 조합 커서: 브라우저가 조합 중 글자 뒤에 넓은 네모를 칠함 → 조합하는 동안 글 상자를 투명하게(.composing) 하고 색칠 판에 얇은 커서(.ime-caret)를 그림(editor-help.js putCaret). 사진 `tools/shot-ime.mjs 폴더 이름`.
- 메뉴 「사용법」 단추는 글자로(「?」 아님, 2026-12-25 사용자 요청). 좁은 폭은 간격을 줄여 맞춤 — 메뉴를 바꾸면 `tools/probe-acct-width.mjs`·`tools/shot-nav.mjs`.
- 반·선생님 화면(L-3, 2026-12-25 승인, 시안 `확인-반화면-시안.html`): 표 `codinglab_classes`(반 코드 6자, 선생님 반 5개)·`codinglab_members`(학생 반 10개, 반 100명)·`codinglab_assignments`,
  함수 codinglab_class_create·peek·join·newcode·my_classes·class_progress(반 선생님만, 진도·별·퀴즈·틀린 횟수·퍼즐·버그만 — 코드는 안 줌)·my_assignments. 규칙 시험은 가짜 auth.users 를 넣고 rollback 하는 SQL 로 했다.
  L-3a 화면 `js/classes.js`(내 계정 메뉴 「🏫 반」, 창 #classPanel, 반 주소 #join=코드 는 sessionStorage 에 두고 로그인 뒤 연다, QR 은 `js/lib/qrcode.js` — vendor 에 두면 오프라인이 깨짐).
  L-3b `js/class-view.js`(classSummary 등 순수 함수 + openTeacherView, 창 #teachPanel, 30초마다 새로, 막힘 = 한 실습 3번 이상 틀리고 못 풂). 지도 칸 색·글자는 밝기와 상관없이 고정(rgb 로 적어 theme-css 가 안 바꾸게).
  L-3c `js/assign.js`(과제 칸 = 실습 하나 · 단원 조각 맞추기 묶음 · 단원 버그 잡기 묶음, 반 화면 「📌 과제」 탭, 학생 첫 화면 띠 #assignHome, 칸 열기 = app.js openAssignItem).
  account.js 는 call(method, path, body, prefer)·addMenu 를 내준다. 시험은 fakeCloud 의 fakeClassApi, 사진 `tools/shot-classes.mjs 폴더 [dark|phone]`.
- picoc 함정 더(책 C 원고에서 확인 2026-12-26): 함수가 `int a[]` 로 받은 배열은 복사라 안에서 바꿔도 밖이 안 바뀜(`int *a`·전역은 바뀜, 큰 배열은 CopySize 오류로 멈춤), `long long` 못 씀, strcmp 는 글자 차이를 돌려줌, 반복 밖 break 가 오류 없이 돎, `&&`·`||` 단락 평가 안 함(n != 0 && 100/n 이 0 나누기로 멈춤), main 안 구조체 틀 정의는 already defined 오류, 포인터 뺄셈은 바이트 수, 배열 이름에 수 더하기(`t + 3`)는 invalid operation(포인터 변수는 됨). 구조체 안 `int x, y;` 한 줄 선언 못 함, `struct P p = {3, 4};` 처음 채우기 못 함, int main 에 return 없으면 오류, main( 이 있으면 겉봉투가 없으니 #include 를 직접.
- 스타일 함정: theme-css.mjs 는 style.css 의 「테마 색(자동…)」 표시부터 끝까지를 매번 새로 쓴다 → 새 규칙은 파일 끝에 덧붙이지 말고 「어두운 화면 손질(G-1)」 묶음 위에 넣는다(Q-3 ① 규칙이 한 번 지워졌음).
- 시험 고치는 node 스크립트 함정: `s.replace(a, b)` 의 b 안 `$$`·`$&` 는 특수 문자로 바뀐다(`$$eval`→`$eval`) → `s.replace(a, () => b)` 로 쓴다.
- 글꼴 함정: 맑은 고딕은 역슬래시를 ₩ 로 그린다 → style.css 맨 위 @font-face 'BackslashFix'(U+005C 한 글자만 Segoe UI)를 본문 글꼴 맨 앞에 둠. 지우지 말 것.
- 「코딩랩 교과서」 네 권(C-7, 2026-12-26 승인, 시안 `확인-책-시안.html`): 설정 `book/books.mjs`, 원고 `book/src/<언어>/00~12.md`(+ 덤 장, 부록 A~C 는 `node book/appendix.mjs <언어>` 가 사전 자료로 만듦 — 손으로 고치지 말 것),
  만들기 `node book/build.mjs <py|r|c|m> [바탕화면 폴더] [--no-docx]`, 장 하나 검사 `node book/check-chapter.mjs <언어> 원고.md`(코드 진짜 실행·예제 8+·그림 4+·연습 4/4/2·상자 수).
  차례 쪽 = 한 번에 찍고 장 머리 숨은 표시 @@장id@@ 를 find-marks.py 로 찾음(장마다 따로 찍으면 장마다 한 쪽씩 어긋남). 찾아보기 = 굵은 낱말 중 사전 용어이거나 뒤에 (영어)·라고·라는 이 붙은 것만.
  장은 `# 번호 제목 | 부제` 줄에서만 나뉨. GPT 삽화 원본 `book/art/*.png`(59장 $2.48, 저장소에 안 넣음 — 이 PC에만). 책 QR = `#go=언어-단원`(app.js openGoLink).
  옛 파이썬 원고는 `book/src-old/py`. B-1 파이썬 277쪽 완성(36b7acb, 책 파일은 B-5 에 저장). B-2 R 287쪽(덤 장 그래프, b80c17f). 2026-12-26 사용자 요청으로 「자세하게」(상자 think·read·why·try + 바퀴마다 표, check-chapter DETAIL 목록, 안내서 `book/agent-brief-detail.md`, 견본 `확인-책-자세히-견본.html`) → 파이썬 366·R 375·C 338쪽(B-3, 덤 장 포인터). B-4 MATLAB 311쪽(덤 장 그래프, Octave 로 실행 — run.mjs 가 오류 속 임시 경로·사용자 이름을 지움, 한글 length 는 바이트라 문자열 예제는 영어, 안내서 `book/agent-brief-m.md`). 네 권 원고 완성(2026-12-26). B-5 미리보기 준비 끝(49bc7bf: 서가 네 권·NEW — shelf.mjs, 책 파일 저장소에 넣음, smoke 에 서가·#go 시험) — 이제 build.mjs 뒤 서가를 되돌리지 말고 함께 저장. 2026-12-26 사용자 허락으로 운영 공개(vercel --prod, 운영 smoke 163 통과, /book/ 네 권·#go 열림). 완성본은 바탕화면 `코딩랩 교과서\N권 책이름` 폴더에 `node book/build.mjs <언어> "C:/Users/김홍겸/Desktop/코딩랩 교과서/N권 처음 만나는 …"` 로 넣음(art 폴더 함께 — 손으로 복사 금지). 책 실행기는 Playwright 크롬(Edge 아님). 도우미 안내서 `book/agent-brief-r.md`(언어만 바꿔 재사용).
- 사용 설명서·튜토리얼 영상(2026-12-26 공개): 원고 `guide/src/student.md`·`teacher.md` → `node guide/build.mjs [--no-pdf]` → `site/guide/`(웹·PDF). 사진 `node guide/shots-student.mjs`·`shots-teacher.mjs [이름 일부]`(공용 `guide/env.mjs` = 가짜 로그인·반·AI, 번호 동그라미 — 모달 창 위 번호는 창 안으로 옮겨야 보임). 영상 `node guide/video.mjs <student|teacher> --port 5195|5196`(대본 `guide/video/<편>.scenes.mjs`, CDP 화면 받기 1080p + 코랄 목소리 gpt-4o-mini-tts, 목소리 캐시 `guide/video/tts-cache`=이 PC에만 — 같은 글은 돈 안 듦, 교사편은 처음부터 돌려야 함). 안내서 `guide/agent-brief.md`·`agent-brief-video.md`.
