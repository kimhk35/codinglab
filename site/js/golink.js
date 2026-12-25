// 책의 QR·링크가 여는 주소 #go=<언어>-<단원> (예: #go=c-u5, #go=py-p). 화면 없는 순수 함수.
const GO_RE = /^#go=(py|r|c|m)-(u(?:[1-9]|1[01])|p)$/;
/** 주소의 # 부분 → { lang, unit } (아니면 null) */
export function readGoHash(hash) {
  const m = GO_RE.exec(String(hash || ''));
  return m ? { lang: m[1], unit: m[2] } : null;
}
/** 그 단원에서 열 실습 id: 아직 안 푼 첫 실습, 다 풀었으면 첫 실습(단원이 없으면 null) */
export function pickInUnit(course, unit, isDone = () => false) {
  const list = (course?.lessons || []).filter(l => l.unit === unit);
  return (list.find(l => !isDone(l.id)) || list[0])?.id ?? null;
}
