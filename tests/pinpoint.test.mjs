// 오류 콕 짚기(Q-3 ①): 진짜 실행기에서 모은 오류(tests/fixtures, tools/collect-errors.mjs)로 짚는 힘이 줄지 않는지 본다.
// 고친 코드가 진짜로 도는지는 tools/check-pinpoint.mjs(브라우저)가 본다.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'fs';
import { pinpoint, applyFix } from '../site/js/pinpoint.js';

const load = l => JSON.parse(fs.readFileSync(new URL(`./fixtures/errors-${l}.json`, import.meta.url)));
const FLOOR = { py: 22, r: 27, c: 29 };
for (const lang of ['py', 'r', 'c']) test(`${lang}: 모은 오류 가운데 ${FLOOR[lang]}개 이상을 짚고, 짚은 줄·칸이 코드 안`, () => {
  let hit = 0;
  for (const it of load(lang)) {
    const p = pinpoint(lang, it.code, it.raw); if (!p) continue; hit++;
    const lines = it.code.split('\n');
    assert(p.line >= 1 && p.line <= lines.length + 1, `${it.id} 줄 ${p.line}`);
    assert(p.col >= 0 && p.col <= (lines[p.line - 1] ?? '').length, `${it.id} 칸 ${p.col}`);
    assert(p.title && p.body, it.id);
    if (p.fix) assert.notEqual(applyFix(it.code, p.fix), it.code, it.id);
  }
  assert(hit >= FLOOR[lang], `짚은 수 ${hit}`);
});

test('보기: 따옴표·콜론·철자·C 세미콜론(윗줄)·R else', () => {
  const q = pinpoint('py', 'name = input()\nprint("안녕, + name)', 'File "<exec>", line 2\n    print("안녕, + name)\n          ^\nSyntaxError: unterminated string literal (detected at line 2)');
  assert.equal(q.line, 2); assert.equal(q.col, 6); assert.equal(q.fix.text, 'print("안녕," + name)');
  const c = pinpoint('py', 'for i in range(3)\n    print(i)', 'File "<exec>", line 1\n    for i in range(3)\n                     ^\nSyntaxError: expected \':\'');
  assert.equal(c.fix.text, 'for i in range(3):');
  const n = pinpoint('py', 'score = 90\nprint(scroe)', 'Traceback\n  File "<exec>", line 2, in <module>\nNameError: name \'scroe\' is not defined');
  assert.equal(n.fix.text, 'print(score)');
  const s = pinpoint('c', 'int main() {\n  int a = 3\n  printf("%d", a);\n  return 0;\n}', 'file.c:3:2 identifier not expected here');
  assert.equal(s.line, 2); assert.equal(s.fix.text, '  int a = 3;');
  const e = pinpoint('r', 'if (x > 1) {\n  cat(1)\n}\nelse {\n  cat(2)\n}', 'line 4 col 0: Error: unexpected \'else\'');
  assert.deepEqual([e.fix.from, e.fix.to, e.fix.text], [3, 4, '} else {']);
});
test('모르는 경우·MATLAB·멈춤은 null', () => {
  assert.equal(pinpoint('py', 'print(1/0)', 'File "<exec>", line 1\nZeroDivisionError: division by zero'), null);
  assert.equal(pinpoint('m', 'x = 1', 'anything'), null);
  assert.equal(pinpoint('py', 'while True: pass', 'KeyboardInterrupt'), null);
});
