// 예제 갤러리(C-6) 검사 규칙. galleryProblems = 화면 없이 도는 형식 검사(단위 시험),
// checkGallery = 브라우저에서 진짜 실행기로 모든 작품을 돌려 out 과 맞춰 본다(연기 시험·tools/check-gallery.mjs).
import { norm, wrapCode } from './quiz-check.js';
import { GALLERY_CATS, GALLERY_SIZE } from './gallery/index.js';

const str = (v, n = 1) => typeof v === 'string' && v.trim().length >= n;
export function galleryProblems(works, size = GALLERY_SIZE) {
  const bad = [], ids = new Set();
  if (!Array.isArray(works)) return ['작품 목록 없음'];
  for (const c of GALLERY_CATS) {
    const n = works.filter(w => w.cat === c.id).length;
    if (size && n !== size) bad.push(`${c.name}: ${n}개(${size}개여야 함)`);
  }
  for (const w of works) {
    const say = m => bad.push(`${w?.id}: ${m}`);
    if (!str(w?.id) || !w.id.startsWith('g-')) { say('id 는 g- 로 시작해야 함'); continue; }
    if (ids.has(w.id)) say('id 가 겹침'); ids.add(w.id);
    if (!GALLERY_CATS.some(c => c.id === w.cat)) say('cat 이 art·life·game·sci 가 아님');
    if (!str(w.t)) say('제목 없음');
    if (![1, 2, 3].includes(w.lv)) say('lv 는 1~3');
    if (!str(w.d, 10)) say('설명(d)이 짧음');
    if (!str(w.code)) say('코드 없음');
    if (!str(w.out)) say('out 없음');
    if (!Array.isArray(w.tr) || w.tr.length !== 3 || !w.tr.every(x => str(x, 6))) say('도전(tr)은 글 3개');
    if (!/^(u([1-9]|1[01])|p)$/.test(w.unit || '')) say('unit 은 u1~u11·p');
    if (w.stdin !== undefined && !(Array.isArray(w.stdin) && w.stdin.every(x => typeof x === 'string'))) say('stdin 은 글 목록');
    if (/[0-9]\s*\/\s*[0-9]/.test((w.d || '') + w.tr.join(' '))) say('설명·도전 글에 빗금 분수');
  }
  return bad;
}

const RT = { py: ['python', 'createPythonRunner'], r: ['r', 'createRRunner'], c: ['c', 'createCRunner'] };
export async function checkGallery(lang) {
  const { loadGallery } = await import('./gallery/index.js');
  const works = await loadGallery(lang);
  if (!works) return { total: 0, ran: false, bad: ['갤러리 파일 없음'] };
  const bad = galleryProblems(works);
  if (!RT[lang]) return { total: works.length, ran: false, bad };
  const mod = await import(`./runtime/${RT[lang][0]}.js`), runner = mod[RT[lang][1]]();
  for (const w of works) {
    const r = await runner.run(wrapCode(lang, w.code), w.stdin || []);
    if (!r.ok) bad.push(`${w.id}: 실행 오류 → ${String(r.error).slice(-200)}`);
    else if (norm(r.stdout) !== norm(w.out)) bad.push(`${w.id}: 적힌 결과와 다름 → 실제 ${JSON.stringify(r.stdout)}`);
  }
  return { total: works.length, ran: true, bad };
}
