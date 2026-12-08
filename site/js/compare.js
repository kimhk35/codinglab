// 실행하지 않는 과정(MATLAB)에서 내 코드와 모범 답안을 줄 단위로 견준다.
// 들여쓰기·빈 줄·여러 칸 띄우기·주석만 있는 줄(% …)은 따지지 않는다.
const lines = s => String(s).replace(/\r/g, '').split('\n')
  .map(l => l.trim().replace(/\s+/g, ' '))
  .filter(l => l && !l.startsWith('%'));

// 돌려주는 값: { same, diffCount, rows: [{ mine, model, diff }] } — 없는 줄은 null
export function compareCode(mine, model) {
  const a = lines(mine), b = lines(model), rows = [];
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const m = a[i] ?? null, s = b[i] ?? null;
    rows.push({ mine: m, model: s, diff: m !== s });
  }
  const diffCount = rows.filter(r => r.diff).length;
  return { same: diffCount === 0, diffCount, rows };
}

// "실행하면 이렇게 나와요"를 처음부터 보여 주는 실습 종류(나머지는 비교한 뒤에 보여 준다)
export const expectFirst = kind => kind === 'read' || kind === 'follow';
