// 순서도(조각 8): 네 언어의 코드를 읽어 상자·갈래·반복으로 나누고, 그림의 상자가 코드 줄과 1:1로 맞는지
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseFlow, flowChart, FLOW_MERGE_AT } from '../site/js/flow.js';
import py from '../site/js/courses/py.js';
import rC from '../site/js/courses/r.js';
import cC from '../site/js/courses/c.js';
import mC from '../site/js/courses/m.js';

const kinds = list => list.map(n => n.k);
// 그림 안의 상자가 가리키는 줄 번호들
const drawnLines = svg => new Set([...svg.matchAll(/data-lines="([\d ]+)"/g)].flatMap(m => m[1].split(' ').map(Number)));

test('Python: 반복·갈래·elif·함수를 나눈다', () => {
  const code = 'def add(a, b):\n    return a + b\n\nn = int(input())\nfor x in range(n):\n    if x > 2:\n        print(x)\n    elif x == 1:\n        continue\n    else:\n        break\nprint(add(1, 2))';
  const p = parseFlow(code, 'py');
  assert.equal(p.err, null);
  assert.deepEqual(kinds(p.main), ['io', 'loop', 'io']);
  assert.deepEqual(p.main[1].text, ['range(n)에서', '꺼낼 x가 남았나?']);
  const iff = p.main[1].body[0];
  assert.equal(iff.cond, 'x > 2 ?');
  assert.equal(iff.els[0].k, 'if');                       // elif 는 아니오 쪽의 갈래
  assert.deepEqual(kinds(iff.els[0].then), ['cont']);
  assert.deepEqual(kinds(iff.els[0].els), ['brk']);
  assert.equal(p.funcs[0].name, 'add(a, b)');
  assert.deepEqual(kinds(p.funcs[0].body), ['ret']);
});

test('Python: 괄호 안 줄바꿈·한 줄 if·여러 줄 문자열도 한 상자', () => {
  const p = parseFlow('x = [1,\n     2]\nif x: print("a")\ns = """가\n나"""\nprint(s)', 'py');
  assert.equal(p.err, null);
  assert.deepEqual(p.main.map(n => n.line), [1, 3, 4, 6]);
  assert.deepEqual(kinds(p.main[1].then), ['io']);
});

test('Python: 들여쓰기가 틀리면 그 줄을 알려 준다', () => {
  const p = parseFlow('x = 1\n    y = 2\nprint(x)', 'py');
  assert.equal(p.err.line, 2);
  const q = parseFlow('if x > 1:\nprint(x)', 'py');
  assert.equal(q.err.line, 1);
  assert.match(flowChart('if x > 1:\nprint(x)', 'py').svg, /<svg/);   // 그래도 그릴 수 있는 데까지 그린다
});

test('C: main 의 몸이 본 순서도, 다른 함수는 따로, 배열 처음값은 한 문장', () => {
  const code = '#include <stdio.h>\nint sq(int n);\nint sq(int n) {\n  return n * n;\n}\nint main(void) {\n  int a[3] = {1, 2, 3};\n  for (int i = 0; i < 3; i++) {\n    if (a[i] > 1) printf("%d\\n", sq(a[i]));\n    else continue;\n  }\n  do { a[0]--; } while (a[0] > 0);\n  return 0;\n}';
  const p = parseFlow(code, 'c');
  assert.equal(p.err, null);
  assert.deepEqual(kinds(p.main), ['do', 'loop', 'loop', 'ret']);
  assert.deepEqual(p.main[1].text, ['i < 3 ?']);
  assert.match(p.main[1].note, /처음 int i = 0 · 매번 끝에 i\+\+/);
  assert.deepEqual(kinds(p.main[1].body[0].then), ['io']);
  assert.deepEqual(kinds(p.main[1].body[0].els), ['cont']);
  assert.equal(p.main[2].text[0], 'a[0] > 0 ?');
  assert.deepEqual(p.funcs.map(f => f.name), ['sq(int n)']);
});

test('R: else if 사슬·function·repeat', () => {
  const code = 'f <- function(v) {\n  v * 2\n}\nfor (x in c(1, 2)) {\n  if (x > 1) {\n    cat("큰\\n")\n  } else if (x == 1) {\n    print(f(x))\n  } else {\n    next\n  }\n}\nrepeat {\n  break\n}';
  const p = parseFlow(code, 'r');
  assert.equal(p.err, null);
  assert.deepEqual(kinds(p.main), ['loop', 'loop']);
  assert.deepEqual(p.main[0].text, ['c(1, 2)에서', '꺼낼 x가 남았나?']);
  const iff = p.main[0].body[0];
  assert.equal(iff.els[0].cond, 'x == 1 ?');
  assert.deepEqual(kinds(iff.els[0].els), ['cont']);
  assert.equal(p.funcs[0].name, 'f(v)');
});

test('MATLAB: for·if/elseif/else·end, end 가 모자라면 알려 준다', () => {
  const p = parseFlow('x = [3 8 1];\nfor k = 1:numel(x)\n  if x(k) > 5\n    disp(k)\n  elseif x(k) > 2\n    y = 1; z = 2;\n  else\n    continue\n  end\nend', 'm');
  assert.equal(p.err, null);
  assert.deepEqual(p.main[1].text, ['1:numel(x)에서', '꺼낼 k가 남았나?']);
  assert.deepEqual(kinds(p.main[1].body[0].els[0].then), ['do', 'do']);
  assert.equal(parseFlow('if x > 1\n  disp(x)', 'm').err.line, 1);
});

test('그림: 코드의 문장 줄마다 상자가 하나씩 있다(한 줄 = 한 상자)', () => {
  const code = 'scores = [90, 75, 88]\ntotal = 0\nfor s in scores:\n    if s >= 80:\n        print(s, "합격")\n    else:\n        print(s, "다시")\n    total = total + s\nprint("평균:", total / len(scores))';
  const r = flowChart(code, 'py');
  assert.deepEqual([...drawnLines(r.svg)].sort((a, b) => a - b), [1, 2, 3, 4, 5, 7, 8, 9]);   // 6번 줄 else: 는 상자가 아니다
  assert.match(r.svg, /다 꺼냈으면/); assert.match(r.svg, /다시 위로/); assert.match(r.svg, /data-end="main"/);
  assert.doesNotMatch(r.svg, /NaN|undefined/);
});

test(`그림: 상자가 ${FLOW_MERGE_AT}개를 넘으면 이어지는 계산 줄을 묶는다`, () => {
  const code = Array.from({ length: 50 }, (_, i) => `x${i} = ${i}`).join('\n') + '\nprint(x1)';
  const r = flowChart(code, 'py');
  assert.ok(r.count > FLOW_MERGE_AT);
  assert.match(r.svg, /data-lines="1 2 3[ \d]*50"/);
  assert.match(r.svg, /\(\+49줄\)/);
});

test('글자는 그림 안에서 안전하게 바뀐다(<, &, ")', () => {
  const r = flowChart('if a < b and c > "<x>":\n    print("&")', 'py');
  assert.doesNotMatch(r.svg.replace(/<style>[\s\S]*?<\/style>/, ''), /"<x>"/);
  assert.match(r.svg, /&lt;x&gt;/);
});

test('네 언어 실습의 모범 답안을 모두 오류 없이 그린다', () => {
  const bad = [];
  for (const [lang, course] of [['py', py], ['r', rC], ['c', cC], ['m', mC]]) {
    for (const l of course.lessons) {
      if (!l.solution) continue;
      const r = flowChart(l.solution, lang);
      if (r.err || !r.svg || /NaN|undefined/.test(r.svg)) { bad.push(`${l.id}: ${r.err ? r.err.line + ' ' + r.err.why : '그림 이상'}`); continue; }
      // 문장 줄(빈 줄·주석·닫는 줄 빼고)은 모두 어딘가의 상자에 들어 있어야 한다
      if (lang === 'py') {
        let depth = 0;   // 괄호 안에서 이어지는 줄은 앞 줄의 상자에 들어간다
        const want = l.solution.split('\n').map((s, i) => { const r = [s.trim(), i + 1, depth > 0]; depth += (s.match(/[([{]/g) || []).length - (s.match(/[)\]}]/g) || []).length; return r; })
          .filter(([s, , cont]) => s && !cont && !s.startsWith('#') && !/^(else|try|finally)\s*:/.test(s) && !/^(def|class)\b/.test(s)).map(([, n]) => n);
        const got = drawnLines(r.svg), miss = want.filter(n => !got.has(n));
        if (miss.length && r.count <= FLOW_MERGE_AT) bad.push(`${l.id}: 상자 없는 줄 ${miss.join(',')}`);
      }
    }
  }
  assert.deepEqual(bad, []);
});

test('흔적: C 코드를 실제로 따라간 횟수로 예·아니오·반복 수를 세고 안 지나간 줄을 찾는다', async () => {
  const { traceC } = await import('../site/js/runtime/c-trace.js');
  const { lineCounts } = await import('../site/js/viz.js');
  const code = '#include <stdio.h>\nint main(void) {\n    int a[3] = {90, 85, 88};\n    int total = 0;\n    for (int i = 0; i < 3; i++) {\n        if (a[i] >= 80) {\n            printf("%d ok\\n", a[i]);\n        } else {\n            printf("%d no\\n", a[i]);\n        }\n        total += a[i];\n    }\n    printf("%d\\n", total);\n    return 0;\n}';
  const t = traceC(code, [], { limit: 1e5 });
  const r = flowChart(code, 'c', { counts: lineCounts(t.steps, t.steps.length) });
  assert.deepEqual(r.cold, [9]);
  for (const s of ['예 3번', '아니오 0번', '↺ 3번 돌았어요']) assert.ok(r.svg.includes(s), s);
  assert.match(r.svg, /class="fn io cold" data-lines="9"/);
  assert.match(r.svg, /class="ln hot"/);
  assert.equal(flowChart(code, 'c').svg.includes('class="cnt'), false);   // 흔적 없이 그리면 딱지도 없다
  assert.ok(r.geo.some(g => g.kind === 'loop' && g.lines[0] === 5) && r.paths.length > 5);
});
