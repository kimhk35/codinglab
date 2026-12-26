# 튜토리얼 영상 만들기 안내 (도우미용)

설명서를 쓴 당신이 이어서 같은 편의 튜토리얼 영상을 만든다. 목소리는 사용자가 고른 **코랄**(OpenAI gpt-4o-mini-tts, 사용자 동의 받음).

## 도구 (읽을 것: `guide/video.mjs` 맨 위 주석과 helpers)
- 대본 = `guide/video/<student|teacher>.scenes.mjs`. 내보낼 것:
  - `scenes` 배열: `{ ch: '장 이름'(새 장 시작일 때만), say: '말할 글', act: async h => {…}, cap: 'top'(자막을 위로 — 아래쪽 결과·단추를 보여 줄 때), hold: 초 }`
  - 선택: `seed()` (진도 씨앗, 기본 seedProgress({py:24})), `pageOpts` (newPage 에 더할 것 — 교사편은 `{ teacher: true, login: '김선생' }`), `posterAt`(표지로 쓸 초).
- h(도우미): `goto(주소)` · `point(선택자)` · `click(선택자, {after})` · `type(선택자, 글, {clear, delay})` · `fill` · `key('Enter')` · `scroll(선택자|null, dy)` · `wait(선택자)` · `signIn()` · `card(제목, 부제, 번호)`/`uncard()` = 장 제목 카드 · `sleep(ms)` · `page`(Playwright 그대로).
- 장면 길이 = 목소리 길이 + 0.6초와 act 중 긴 쪽. act 는 목소리가 나오는 동안 화면을 움직인다(말과 화면이 맞게). 말이 짧은데 동작이 길면 장면이 늘어난다.
- 화살표·자막은 열린 창 안으로 옮겨 그리게 이미 고쳐 두었다.
- 돌리기: `node guide/video.mjs <편> --port <포트> [--from N --to M]` → `site/guide/coding-lab-<편>.mp4`(일부만이면 `-part.mp4`), 표지 `site/guide/video/<편>-poster.jpg`, 자막 `<편>.vtt`, 장 목록 `guide/video/<편>.chapters.json`.
  포트: 학생편 5195, 교사편 5196.
- 점검: 영상에서 장면 사진을 뽑아 Read 로 본다. ffmpeg = `%USERPROFILE%/.claude/tools/ffmpeg/ffmpeg-master-latest-win64-gpl/bin/ffmpeg.exe`
  (예: `-ss 초 -i 영상 -frames:v 1 scratchpad/x.jpg`, 여러 장은 select+tile). 화살표가 누를 곳을 가리키는지, 자막이 중요한 곳을 가리지 않는지, 창이 다 열린 뒤 설명하는지 본다.

## 대본 규칙
- 길이: 학생편 **약 5분**(4:30~6:00), 교사편 **약 6분**(5:30~7:00). 설명서 장 순서를 따라 장 7~9개, 장 시작마다 `ch` 와 짧은 제목 카드(1.5~2초).
- 말: 해요체, 한 장면 1~2문장(8~15초). 화면에 보이는 단추 이름 그대로. 첫 장면은 인사 + 영상 소개, 마지막은 설명서 안내(/guide/)와 마무리.
- 사진 찍을 때 고친 요령(창 안 번호·알림 숨기기·씨앗 파일 등)은 당신 `guide/shots-<편>.mjs` 에서 가져다 쓴다.
- 오류로 멈춘 동작은 콘솔에 「! 장면 N 동작 오류」로 나온다 — 0개가 될 때까지 고친다.
- **돈**: 목소리는 글이 바뀔 때만 새로 만든다(같은 글은 캐시). 대본 글을 먼저 확정하고 일부 장면(--from/--to)으로 동작을 맞춘 뒤 전체를 돌린다. 새로 만든 글자 수가 마지막 줄에 나온다 — 편마다 합쳐 **1만 자 이하**(약 500원)로.
- `guide/video.mjs`·`env.mjs`·`site/` 코드·다른 편 파일은 고치지 않는다(도구 문제는 보고). git commit·사이트 올리기 하지 않는다. `cat > 파일` 금지.

## 끝나면 보고 (한국어, 짧게)
영상 길이·장 목록(시각)·장면 수, 뽑아 본 장면 결과, 새로 만든 목소리 글자 수 합계, 걸리는 점.
