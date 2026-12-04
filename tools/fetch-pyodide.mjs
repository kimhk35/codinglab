// Pyodide 핵심 파일을 site/vendor/pyodide/ 에 받아 둔다. 사용: node tools/fetch-pyodide.mjs [판번호]
import { mkdir, writeFile } from 'node:fs/promises';

const version = process.argv[2] || '0.29.5';
const files = ['pyodide.mjs', 'pyodide.js', 'pyodide.asm.js', 'pyodide.asm.wasm', 'python_stdlib.zip', 'pyodide-lock.json'];
const dir = new URL('../site/vendor/pyodide/', import.meta.url);
await mkdir(dir, { recursive: true });
for (const f of files) {
  const res = await fetch(`https://cdn.jsdelivr.net/pyodide/v${version}/full/${f}`);
  if (!res.ok) throw new Error(`${f} 받기 실패: ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(new URL(f, dir), buf);
  console.log(f, (buf.length / 1048576).toFixed(2) + 'MB');
}
await writeFile(new URL('VERSION', dir), version + '\n');
console.log('완료:', version);
