// 채점: 출력 비교와 빈칸 검사 (순수 함수)
export function normalizeOutput(s) {
  const lines = String(s ?? '').replace(/\r\n?/g, '\n').split('\n').map(l => l.replace(/\s+$/, ''));
  while (lines.length && lines[lines.length - 1] === '') lines.pop();
  return lines;
}

export function compareOutput(expected, actual) {
  const expectedLines = normalizeOutput(expected), actualLines = normalizeOutput(actual);
  let firstMismatch = null;
  const n = Math.max(expectedLines.length, actualLines.length);
  for (let i = 0; i < n; i++) if (expectedLines[i] !== actualLines[i]) { firstMismatch = i; break; }
  return { pass: firstMismatch === null, firstMismatch, expectedLines, actualLines };
}

export const checkBlanks = code => !String(code).includes('___');

// 답 숫자 직접 쓰기 막기(Q-2): 결과에 나와야 하는 숫자(두 자리 이상·소수)를 계산하지 않고 코드에 그대로 적었는지.
// 후보 = 기대 출력의 숫자 가운데 모범 답안·처음 코드·입력에 없는 것(= 코드가 계산해서 만들어야 하는 수).
// 학생 코드(주석 뺀)에 그 수가 낱말로 들어 있으면 돌려준다. 따라 하기·선택 비교(MATLAB) 실습은 보지 않는다.
const NUM = /(?<![\w.])\d+(?:\.\d+)?(?![\w.])/g;
const nums = s => new Set(String(s ?? '').match(NUM) || []);
const stripComments = code => String(code).split('\n').map(l => l.replace(/(^|\s)(#|%|\/\/).*$/, '$1')).join('\n');
export function typedAnswers(lesson, code) {
  if (!lesson?.cases?.length || lesson.kind === 'follow' || !lesson.solution) return [];
  const known = new Set([...nums(lesson.solution), ...nums(lesson.starter),
    ...lesson.cases.flatMap(c => [...nums((c.stdin || []).join('\n'))])]);
  const want = new Set(lesson.cases.flatMap(c => [...nums(c.expected)]).filter(n => (n.length >= 2 || n.includes('.')) && !known.has(n)));
  if (!want.size) return [];
  const mine = nums(stripComments(code));
  return [...want].filter(n => mine.has(n));
}
