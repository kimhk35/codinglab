// 개념 퀴즈(C-2) 보기 순서 고르기: 화면은 보기를 섞지 않으므로, 정답 자리가 ①②③④에 고르게 돌도록 파일을 다시 적는다.
// 사용: node tools/shuffle-quiz.mjs <언어 py·r·c·m>  (파일 머리 주석은 그대로 두고, 문제는 한 문제 한 덩이로 다시 쓴다)
import { readFileSync, writeFileSync } from 'node:fs';

const lang = process.argv[2]; if (!lang) throw new Error('언어를 주세요');
const file = new URL(`../site/js/quizzes/${lang}.js`, import.meta.url);
const text = readFileSync(file, 'utf8'), head = text.slice(0, text.indexOf('export default'));
const all = (await import(file.href + '?t=' + Date.now())).default;

// 같은 정답 자리가 이어지지 않게 돌리는 차례(4개마다 ①②③④ 를 한 번씩)
const ORDERS = [[2, 0, 3, 1], [1, 3, 0, 2], [3, 1, 2, 0], [0, 2, 1, 3]];
let k = 0;
for (const list of Object.values(all)) for (const q of list) {
  if (q.k === 'line') continue;
  const want = ORDERS[Math.floor(k / 4) % 4][k % 4]; k++;
  const right = q.ch[q.ok], rest = q.ch.filter((_, i) => i !== q.ok);
  q.ch = [...rest.slice(0, want), right, ...rest.slice(want)]; q.ok = want;
}
const s = v => "'" + String(v).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n') + "'";
const val = v => Array.isArray(v) ? '[' + v.map(val).join(', ') + ']' : typeof v === 'string' ? s(v) : String(v);
const ORDER = ['k', 'q', 'code', 'stdin', 'want', 'ch', 'ok', 'bad', 'fix', 'why'];
const one = q => {
  const keys = [...ORDER.filter(x => x in q), ...Object.keys(q).filter(x => !ORDER.includes(x))];
  const body = keys.filter(x => x !== 'why').map(x => `${x}: ${val(q[x])}`).join(', ');
  return `    { ${body},\n      why: ${s(q.why)} }`;
};
const out = head + 'export default {\n' + Object.entries(all).map(([u, list]) => `  ${u}: [\n${list.map(one).join(',\n')}\n  ]`).join(',\n') + '\n};\n';
writeFileSync(file, out);
const count = [0, 0, 0, 0]; for (const l of Object.values(all)) for (const q of l) if (q.k !== 'line') count[q.ok]++;
console.log(`${lang}: 정답 자리 ①${count[0]} ②${count[1]} ③${count[2]} ④${count[3]}`);
