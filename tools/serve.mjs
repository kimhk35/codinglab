// 로컬 미리보기용 작은 정적 서버 (의존성 없음). 사용: node tools/serve.mjs [포트=5173]
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { askTeacher } from '../site/api/_teacher.mjs';
import { aiEnv } from './ai-env.mjs';
import { authConfig } from '../site/api/auth-config.mjs';

const root = resolve(fileURLToPath(new URL('../site/', import.meta.url)));
const port = Number(process.argv[2]) || 5173;
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.wasm': 'application/wasm', '.zip': 'application/zip',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.txt': 'text/plain; charset=utf-8', '': 'text/plain; charset=utf-8'
};

// AI 선생님: 로컬에서는 열쇠 보관소의 값으로 Vercel 함수와 같은 코드를 돌린다(진짜 요금이 든다).
async function aiRoute(req, res) {
  let raw = '';
  for await (const ch of req) { raw += ch; if (raw.length > 40000) { res.writeHead(413).end(); return; } }
  let body; try { body = JSON.parse(raw); } catch { body = null; }
  let env = {}; try { env = aiEnv(); } catch { /* 보관소 없음 → 꺼진 상태로 답함 */ }
  const r = await askTeacher(body, env);
  res.writeHead(r.status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }).end(JSON.stringify(r.json));
}

export function startServer(p = port) {
  const server = createServer(async (req, res) => {
    if (req.method === 'POST' && req.url.split('?')[0] === '/api/ai-teacher') { await aiRoute(req, res); return; }
    if (req.method === 'GET' && req.url.split('?')[0] === '/api/auth-config') { let env = {}; try { env = aiEnv(); } catch { /* 보관소 없음 */ } const r = authConfig(env); res.writeHead(r.status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }).end(JSON.stringify(r.json)); return; }
    try {
      let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      let file = normalize(join(root, path));
      if (!file.startsWith(root)) { res.writeHead(403).end(); return; }
      if ((await stat(file).catch(() => null))?.isDirectory()) file = join(file, 'index.html');
      const body = await readFile(file);
      res.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      res.end(body);
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('없는 파일');
    }
  });
  return new Promise(ok => server.listen(p, '127.0.0.1', () => ok(server)));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  startServer().then(() => console.log(`미리보기: http://127.0.0.1:${port}/`));
}
