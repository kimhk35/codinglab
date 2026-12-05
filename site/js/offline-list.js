// 실행기 파일 목록(오프라인 받아 두기용). 서비스 워커는 vendor/ 아래를 이 이름의 저장소에 둔다.
export const RUNTIME_CACHE = 'coding-lab-runtime-v1';

// files: [경로, 대략 크기(MB)] — 크기는 진행 막대의 몫을 나누는 데만 쓴다.
const list = (name, size, files) => ({ name, size, files: files.map(f => f[0]), mb: files.map(f => f[1]) });

export const RUNTIMES = {
  py: list('Python', '약 12MB', [
    ['vendor/pyodide/pyodide.mjs', 0.02],
    ['vendor/pyodide/pyodide.asm.js', 1.1],
    ['vendor/pyodide/pyodide.asm.wasm', 8.6],
    ['vendor/pyodide/python_stdlib.zip', 2.4],
    ['vendor/pyodide/pyodide-lock.json', 0.1]
  ]),
  // R 은 시작할 때 이 파일들만 받는다(2026-12-06 브라우저에서 확인). 나머지 vfs 는 쓸 때만 읽는다.
  r: list('R', '약 22MB', [
    ['vendor/webr/webr.mjs', 0.07],
    ['vendor/webr/webr-worker.js', 0.13],
    ['vendor/webr/R.js', 0.8],
    ['vendor/webr/R.wasm', 18.7],
    ['vendor/webr/libRblas.so', 0.4],
    ['vendor/webr/libRlapack.so', 1.9],
    ['vendor/webr/vfs/usr/lib/R/library/translations/DESCRIPTION', 0.01]
  ]),
  c: list('C', '약 0.8MB', [
    ['vendor/picoc/picoc.mjs', 0.8]
  ])
};
