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
