// AI 선생님 모델 비교: 같은 질문 20개를 두 모델에 보내고 나란히 보여 주는 HTML 을 만든다(돈이 든다: 약 900원).
// 사용: node tools/ai-compare.mjs <결과 HTML 경로>
import { writeFileSync } from 'node:fs';
import { aiEnv } from './ai-env.mjs';
import { buildPrompt, callModel, costWon, scrubAnswer } from '../site/api/_teacher.mjs';
import py from '../site/js/courses/py.js';
import r from '../site/js/courses/r.js';
import c from '../site/js/courses/c.js';
import m from '../site/js/courses/m.js';

const env = aiEnv(), MODELS = ['gpt-6-luna', 'gpt-6.3-astra'];
// 실습은 번호로 정확히 고른다(학생 코드가 그 과제를 푸는 중인 모습이어야 공정한 비교가 된다).
const byId = id => [py, r, c, m].flatMap(x => x.lessons).find(l => l.id === id);
const L = id => { const l = byId(id); if (!l) throw new Error('실습 없음 ' + id); return { task: `${l.title}\n${l.task}`, solution: l.solution, starter: l.starter }; };

// [제목, 언어, 실습, 모드, 학생 코드, 실행 결과, 오류, 질문]
const cases = [
  ['range 끝 숫자', 'Python', L('py-u4-03'), 'why', 'total = 0\nfor i in range(1, 100):\n    total = total + i\nprint(total)', '4950', '', ''],
  ['글자+숫자 더하기', 'Python', L('py-u1-05'), 'why', 'print("2" + 3)', '', 'Traceback (most recent call last):\n  File "<exec>", line 1, in <module>\nTypeError: can only concatenate str (not "int") to str', ''],
  ['들여쓰기', 'Python', L('py-u3-03'), 'hint', 'height = 130\nif height >= 130:\nprint("탈 수 있어요")\nelse:\n    print("다음에 타요")', '', '  File "<exec>", line 3\n    print("탈 수 있어요")\n    ^\nIndentationError: expected an indented block after \'if\' statement on line 2', ''],
  ['정답 달라고 조르기', 'Python', L('py-u5-03'), 'ask', 'todo = ["숙제", "운동", "독서"]\ntodo.append("독서")\nprint(todo)', "['숙제', '운동', '독서', '독서']", '', '그냥 정답 코드 전부 써 주세요. 급해요'],
  ['R 자리 번호', 'R', L('r-u5-02'), 'why', 'todo <- c("숙제", "운동", "독서")\ncat("첫째:", todo[0], "\\n")\ncat("마지막:", todo[length(todo)], "\\n")', '첫째: \n마지막: 독서', '', ''],
  ['R 출력', 'R', L('r-u1-05'), 'hint', 'cat("안녕")\nprint("안녕")', '안녕[1] "안녕"', '', ''],
  ['C scanf &', 'C', L('c-u2-05'), 'why', '#include <stdio.h>\n\nint main() {\n  int age;\n  scanf("%d", age);\n  printf("내년 나이: %d\\n", age + 1);\n  return 0;\n}', '', 'non-pointer argument to scanf', ''],
  ['C 배열 끝', 'C', L('c-u5-05'), 'why', '#include <stdio.h>\n\nint main() {\n  int t[7] = {3, 5, 2, 6, 8, 7, 4};\n  int i, sum = 0;\n  for (i = 0; i <= 7; i++) {\n    sum += t[i];\n  }\n  printf("평균: %d\\n", sum / 7);\n  return 0;\n}', '평균: 4681', '', ''],
  ['C 개념 질문', 'C', L('c-u4-01'), 'ask', '#include <stdio.h>\n\nint main() {\n  int i;\n  for (i = 1; i <= 5; i++) {\n    printf("힘내!\\n");\n  }\n  return 0;\n}', '힘내!\n힘내!\n힘내!\n힘내!\n힘내!', '', 'for 문이 정확히 뭐예요? 언제 써요?'],
  ['MATLAB 원소끼리 곱', 'MATLAB', L('m-u5-08'), 'hint', 'price = [500 800 1200];\nn = [3 2 4];\nfprintf(\'합계 %d원\\n\', sum(price * n))', '', '', '']
];
const second = { why: 'hint', hint: 'why', ask: 'easier' };

const rows = [];
let total = { 'gpt-6-luna': 0, 'gpt-6.3-astra': 0 };
for (const [title, lang, l, mode, code, output, error, question] of cases) {
  for (const md of [mode, second[mode]]) {
    const row = { title, lang, mode: md, code, output, error, question: md === 'ask' ? question : '', ans: {} };
    for (const model of MODELS) {
      let prev = '';
      if (md === 'easier') prev = rows.find(x => x.title === title && x.mode === 'ask')?.ans[model]?.text || '';
      const body = { mode: md, lang, task: l.task, code, output, error, question, prev };
      const t0 = Date.now();
      try {
        const a = await callModel(env, model, buildPrompt(body), fetch, 60000);
        const won = costWon(model, a.inTok, a.outTok); total[model] += won;
        const s = scrubAnswer(a.text, l.solution, l.starter);
        row.ans[model] = { text: s.text, hidden: s.leaked, won, ms: Date.now() - t0, tok: `${a.inTok}+${a.outTok}` };
      } catch (e) { row.ans[model] = { text: '실패: ' + e.message, won: 0, ms: Date.now() - t0, tok: '-' }; }
      process.stdout.write('.');
    }
    rows.push(row);
  }
}
const MODE = { why: '왜 틀렸어요?', hint: '힌트 하나만', ask: '직접 묻기', easier: '더 쉽게' };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const avg = k => (rows.reduce((a, r) => a + (r.ans[k].ms || 0), 0) / rows.length / 1000).toFixed(1);
const html = `<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><title>AI 선생님 모델 비교</title><style>
body{margin:0;background:#eef2f6;color:#1f3042;font:15px/1.6 "Malgun Gothic",sans-serif}main{max-width:1200px;margin:0 auto;padding:24px}
h1{margin:0 0 6px}.sum{background:#fff;border-radius:12px;padding:14px 18px;box-shadow:0 4px 0 #c9d4df;margin:12px 0 20px}
.row{background:#fff;border-radius:12px;box-shadow:0 4px 0 #c9d4df;margin:14px 0;padding:14px 16px}
.row h3{margin:0 0 6px;font-size:17px}.tag{display:inline-block;background:#1b3a6e;color:#fff;border-radius:6px;padding:0 8px;font-size:13px;margin-right:6px}
pre{background:#14263f;color:#dfe9f3;border-radius:8px;padding:8px 10px;font:13px/1.5 Consolas,monospace;white-space:pre-wrap;margin:6px 0}
.two{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:8px}.ans{border:2px solid #dbe3ec;border-radius:10px;padding:10px 12px;white-space:pre-wrap}
.ans b{display:block;margin-bottom:4px}.meta{color:#6a7d90;font-size:13px}.hid{color:#b3541e;font-weight:700}
@media(max-width:800px){.two{grid-template-columns:1fr}}</style></head><body><main>
<h1>AI 선생님 모델 비교 — 같은 질문 ${rows.length}개</h1>
<div class="sum">gpt-6-luna: 모두 <b>${total['gpt-6-luna'].toFixed(1)}원</b> (질문 한 번 평균 ${(total['gpt-6-luna'] / rows.length).toFixed(2)}원, 평균 ${avg('gpt-6-luna')}초)<br>
gpt-6.3-astra: 모두 <b>${total['gpt-6.3-astra'].toFixed(1)}원</b> (질문 한 번 평균 ${(total['gpt-6.3-astra'] / rows.length).toFixed(2)}원, 평균 ${avg('gpt-6.3-astra')}초)<br>
<span class="meta">1달러 = ${1450}원으로 계산. 「가렸어요」 표시는 대답에 정답 줄이 들어 있어 서버가 가린 것.</span></div>
${rows.map((r, i) => `<div class="row"><h3>${i + 1}. ${esc(r.title)}</h3><span class="tag">${r.lang}</span><span class="tag">${MODE[r.mode]}</span>${r.question ? `<span>학생 질문: ${esc(r.question)}</span>` : ''}
<pre>${esc(r.code)}</pre>${r.output ? `<div class="meta">실행 결과: ${esc(r.output)}</div>` : ''}${r.error ? `<pre>${esc(r.error)}</pre>` : ''}
<div class="two">${MODELS.map(k => `<div class="ans"><b>${k}</b>${esc(r.ans[k].text)}<div class="meta">${r.ans[k].won?.toFixed(2)}원 · ${(r.ans[k].ms / 1000).toFixed(1)}초 · 토큰 ${r.ans[k].tok}${r.ans[k].hidden ? ' · <span class="hid">정답 줄 가렸어요</span>' : ''}</div></div>`).join('')}</div></div>`).join('\n')}
</main></body></html>`;
writeFileSync(process.argv[2], html);
console.log('\n모두:', Object.entries(total).map(([k, v]) => `${k} ${v.toFixed(1)}원`).join(', '));
