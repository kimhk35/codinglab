// Vercel 서버 기능: POST /api/ai-teacher. 열쇠·수업 암호는 Vercel 환경 변수에만 있다.
import { askTeacher } from './_teacher.mjs';

export async function POST(request) {
  const len = Number(request.headers.get('content-length') || 0);
  if (len > 40000) return Response.json({ ok: false, why: 'bad' }, { status: 413 });
  let body;
  try { body = await request.json(); } catch { return Response.json({ ok: false, why: 'bad' }, { status: 400 }); }
  const r = await askTeacher(body, process.env);
  return Response.json(r.json, { status: r.status, headers: { 'Cache-Control': 'no-store' } });
}
