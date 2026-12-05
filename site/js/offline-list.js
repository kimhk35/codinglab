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
  ])
};
