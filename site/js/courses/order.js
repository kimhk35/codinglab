// 과정 실습을 단원 차례대로, 단원 안에서는 번호(id) 차례대로 늘어놓는다.
// 실습을 여러 파일로 나눠 써도 화면에는 한 줄로 이어져 나오게 하려고 쓴다.
export function orderLessons(units, lessons) {
  const at = new Map(units.map((u, i) => [u.id, i]));
  return [...lessons].sort((a, b) => (at.get(a.unit) - at.get(b.unit)) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}
