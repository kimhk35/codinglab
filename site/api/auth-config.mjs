// Vercel 서버 기능: GET /api/auth-config — 로그인(어디서나 이어 하기, L-1)에 쓸 Supabase 주소와 공개 열쇠.
// 공개 열쇠는 원래 브라우저에 드러나도 되는 열쇠지만, 코드에 적지 않고 Vercel 환경 변수에서 읽는다.
export function authConfig(env) {
  const url = String(env.SUPABASE_URL || '').replace(/\/$/, ''), key = env.CODINGLAB_SUPABASE_PUBLISHABLE_KEY || '';
  if (!url || !key) return { status: 503, json: { ok: false, why: 'off' } };
  return { status: 200, json: { ok: true, url, key } };
}
export function GET() {
  const r = authConfig(process.env);
  return Response.json(r.json, { status: r.status, headers: { 'Cache-Control': 'public, max-age=300' } });
}
