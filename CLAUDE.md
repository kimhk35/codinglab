# P27 코딩랩(Coding Lab) — 처음 배우는 사람의 자습·수업용 코딩 실습 웹사이트 고도화

<!-- 무중복 가드: 상위(R01·D05·루트) CLAUDE.md에 있는 규칙은 여기 다시 쓰지 않는다. 이 프로젝트 고유 사항만. -->

- 원본 zip: 바탕화면 `Coding_Lab_Source.zip` (2026-12-04 받음). 설계서: `설계서-2026-12-04.md`.
- 사이트 원본 `site/`(빌드 없음). 시험: `npm test`, `npm run smoke`(올린 주소는 `node tests/smoke.mjs --url 주소`).
- Vercel 프로젝트 `codinglab`(팀 범위 `--scope kimhk35-7930`, `site/`에서 `vercel deploy`). 첫 배포가 기본 주소
  https://codinglab-omega.vercel.app 로 감(2026-12-05). 이후 `vercel deploy`=미리보기, `--prod`=기본 주소 갱신.
  codinglab.mathmckay.kr 연결(가비아 CNAME)은 아직 안 함.
  `--prod`가 가끔 "Not authorized"로 실패함 — 로그인은 멀쩡하니 같은 명령을 한 번 더 하면 됨(2026-12-05).
- 첫 화면(`#home`)과 실습 화면(`#work`)은 따로 된 화면. 사용법 연습은 `js/tour.js`(6단계, 본 적 있음 = localStorage `coding-lab-tour`).
  smoke는 기본으로 연습을 본 상태에서 `#work`를 엶(`open({home, tour})`로 바꿈).
- 언어 실행기: Python `vendor/pyodide`, R `vendor/webr`(webr.mjs 첫 6줄 고침, PATCH.txt), C `vendor/picoc/picoc.mjs`
  (npm picoc-js 1.0.12 bundle.js를 고친 사본, PATCH.txt). 새 js·css 파일은 `site/sw.js` SHELL 목록에도 넣어야 함(시험이 검사).
- C(picoc) 함정: 출력은 바이트 단위로 받고 끝에 표시 프로그램을 한 번 더 돌려 남은 출력을 밀어냄(c-worker.js),
  변수 길이 배열 못 씀, 없는 배열 칸은 오류 없이 엉뚱한 값. R은 200000을 2e+05로 찍으니 실습에서 피함.
- 첫 화면 3D(고도화 5, 가지 `plan6-3d`): `js/world/`(world=바탕, home3d=책상 장면, view3d=켜고 끄기·속도 재기, quality=규칙), 엔진은
  `js/lib/three-kit.js`(손으로 고치지 않음 — `tools/three-kit.entry.js`에 이름을 더하고 `npm run build:three`).
  고른 값 = localStorage `coding-lab-3d`(auto·full·lite·off). 3D를 끈 화면이 느린 기기용 화면이므로 둘 다 확인한다.
  smoke의 `open()`은 3D 끔, `open3d()`는 3D 켬. 사진은 `tools/shot-3d.mjs`·`tools/shot-3d-progress.mjs`.
