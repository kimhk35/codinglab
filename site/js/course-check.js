// 과정 데이터 형식 검사. 오류 문장 목록을 돌려준다(빈 배열 = 통과).
const KINDS = ['read', 'follow', 'change', 'blank', 'write'];
const TEXT = ['title', 'lead', 'task', 'starter', 'solution', 'note'];

export function checkCourse(course) {
  const errs = [];
  const units = new Set((course.units || []).map(u => u.id));
  const seen = new Set();
  for (const l of course.lessons || []) {
    const e = msg => errs.push(`${l.id}: ${msg}`);
    if (seen.has(l.id)) e('id가 중복됨'); seen.add(l.id);
    if (!units.has(l.unit)) e(`없는 단원 ${l.unit}`);
    if (!KINDS.includes(l.kind)) e(`모르는 활동 종류 ${l.kind}`);
    for (const k of TEXT) if (typeof l[k] !== 'string' || (k !== 'starter' && !l[k].trim())) e(`${k}가 비었음`);
    if (!Array.isArray(l.hints) || l.hints.length !== 3) e('힌트는 정확히 3개');
    if (!Array.isArray(l.cases) || !l.cases.length) e('검사 사례가 없음');
    else if (l.cases.some(c => !Array.isArray(c.stdin) || typeof c.expected !== 'string')) e('검사 사례 형식 오류');
    if (l.kind === 'blank' && !String(l.starter).includes('___')) e('빈칸 실습인데 starter에 ___ 없음');
    if (!(l.time > 0)) e('time이 없음');
  }
  return errs;
}
