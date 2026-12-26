# 코딩랩 사용 설명서 쓰기 안내 (도우미용)

프로젝트 폴더: C:\codework\R01-교수(Professor)\D05-도구개발(Tool Development)\P27-코딩랩(Coding Lab)
사이트: codinglab.mathmckay.kr (원본 `site/`, 빌드 없음). 사용자 승인 설계: `확인-설명서영상-설계.html` (읽을 것).

## 무엇을 하나
진짜 사이트 화면 사진이 든 사용 설명서 한 편(학생편 또는 교사편)을 쓴다.
1. 사진 찍는 스크립트 `guide/shots-<편>.mjs` 를 쓰고 돌린다 → `site/guide/img/<접두>-이름.jpg` (학생편 접두 `s-`, 교사편 `t-`).
2. 원고 `guide/src/<student|teacher>.md` 를 쓴다(문법은 `guide/build.mjs` 맨 위 주석).
3. `node guide/build.mjs --no-pdf` 로 만들어 `site/guide/index.html` 을 열어 보고(사진 없음 경고 0), 사진을 Read 도구로 직접 보며 잘못 찍힌 것(창이 덜 열림·가려짐·번호가 엉뚱한 곳)을 고친다.

## 도구
- 공용 `guide/env.mjs`: `start(port)`·`stop()`·`newPage(base, opts)`(가짜 로그인·가짜 반 12명·가짜 과제·가짜 AI 선생님 대답 — 진짜 서버·돈 안 씀)·`signIn(page)`·`mark(page, [[선택자,'①'], …])`(주황 번호 동그라미+테두리)·`unmark`·`shot(page, 이름, {clip:'선택자,선택자', pad})`·`seedProgress({py, r})`(진도 씨앗).
  예제는 `guide/_try.mjs`. 고쳐 쓰지 말고 필요하면 내 스크립트 안에서 덧붙여 쓴다(env.mjs 를 꼭 고쳐야 하면 보고에 적기).
- 포트: 학생편 5188, 교사편 5189 (서로 겹치지 않게). 화면 크기는 기본 1280×800, 배율 1.5. 휴대폰 사진은 `{w:390,h:844}`.
- 선택자·여는 순서는 이미 있는 사진 도구에서 가져온다: `tools/shot-*.mjs` (예: shot-quiz·shot-puzzle·shot-bug·shot-cards·shot-dict·shot-gallery·shot-free·shot-design·shot-flow·shot-pinpoint·shot-review·shot-daily·shot-badges·shot-view·shot-editor·shot-report·shot-present·shot-classes·shot-login·shot-math·shot-plus·shot-3d·shot-work3d). 기능 설명은 프로젝트 `CLAUDE.md`(기능마다 한 줄씩, 화면 아이디가 적혀 있음).
- 사진은 하나에 하나만 보여 주고, 누를 곳에 번호(①②③)를 달고, 본문에서 같은 번호로 설명한다. 창 하나만 필요하면 `clip` 으로 그 부분만.

## 원고 규칙
- 한국어 해요체. 학생편은 중학생 눈높이(전문 낱말은 처음에 풀이), 교사편은 수업을 준비하는 선생님 눈높이(실제 수업 장면 중심).
- 장 6~9개, 장마다 사진 3~8장, 모두 합쳐 사진 30~45장. 상자 tip·warn·teacher·quick 를 알맞게. `:::video` 상자는 넣지 않는다(영상을 만든 뒤 내가 넣음).
- 화면 글자·단추 이름은 진짜 화면과 똑같이(사진으로 확인). 없는 기능을 지어내지 않는다 — 확실하지 않으면 사이트 코드(`site/js/…`)를 grep 해서 확인.
- 개인정보: 사진에 진짜 이름·이메일이 나오면 안 된다(가짜 자료만). 수업 암호·열쇠 값은 절대 적지 않는다.
- 다른 편 파일, `site/` 의 사이트 코드, `tests/`, `book/` 은 고치지 않는다. git commit 하지 않는다. 사이트에 올리지 않는다.
- `cat > 파일` 처럼 입력을 기다리는 명령 금지. 파일은 Write/Edit 도구로. 미리보기 서버를 따로 띄우지 말 것(env.start 가 띄우고 stop 이 끔).

## 끝나면 보고 (한국어, 짧게)
원고 파일·장 목록·사진 수, 사진을 직접 본 결과, 화면에서 이상해 보인 것(사이트 버그 후보), 설명서에 못 넣은 기능.
