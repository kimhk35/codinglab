# P27 코딩랩(Coding Lab) — 처음 배우는 사람의 자습·수업용 코딩 실습 웹사이트 고도화

<!-- 무중복 가드: 상위(R01·D05·루트) CLAUDE.md에 있는 규칙은 여기 다시 쓰지 않는다. 이 프로젝트 고유 사항만. -->

- 원본 zip: 바탕화면 `Coding_Lab_Source.zip` (2026-12-04 받음). 설계서: `설계서-2026-12-04.md`.
- 사이트 원본 `site/`(빌드 없음). 시험: `npm test`, `npm run smoke`(올린 주소는 `node tests/smoke.mjs --url 주소`).
- Vercel 프로젝트 `codinglab`(팀 범위 `--scope kimhk35-7930`, `site/`에서 `vercel deploy`). 첫 배포가 기본 주소
  https://codinglab-omega.vercel.app 로 감(2026-12-05). 이후 `vercel deploy`=미리보기, `--prod`=기본 주소 갱신.
  codinglab.mathmckay.kr 연결(가비아 CNAME)은 아직 안 함.
