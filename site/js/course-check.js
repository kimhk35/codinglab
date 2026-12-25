// 과정 데이터 형식 검사. 오류 문장 목록을 돌려준다(빈 배열 = 통과).
const KINDS = ['read', 'follow', 'change', 'blank', 'write'];
export const GRADES = ['중1', '중2', '중3', '고등'];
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
    if (course.plus && l.challenge && !course.selfCheck && l.cases?.length < 5) e('도전 문제는 검사 사례 5개 이상');
    if (l.challenge !== undefined && (!course.plus || l.challenge !== true)) e('challenge 는 도전 실습 과정에서 true 로만');
    if (course.math) { // 수학과 함께 코딩(C-3): 학년·수학 단원·필요한 코딩·수학 칸·수학으로 확인
      if (!GRADES.includes(l.grade)) e('grade는 중1·중2·중3·고등 중 하나');
      for (const k of ['topic', 'needs', 'math', 'check']) if (typeof l[k] !== 'string' || !l[k].trim()) e(`${k}가 비었음`);
      if (/\d\s*\/\s*\d/.test((l.math || '') + (l.check || ''))) e('수학 글에 빗금 분수(예: 3/4) — [[3|4]]로 쓰기');
    }
  }
  return errs;
}
