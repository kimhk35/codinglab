// 부록 A(오류 말 풀이)·B(낱말 풀이)·C(네 언어 한눈 비교)를 코딩랩 사전 자료로 만든다. 사용: node book/appendix.mjs <py|r|c|m>
// 결과: book/src/<lang>/A.md·B.md·C.md (손으로 고치지 말고 사전 자료를 고친 뒤 다시 만든다). 부록 D(풀이)·찾아보기는 build.mjs 가 만든다.
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { BOOKS } from './books.mjs';

const lang = process.argv[2], B = BOOKS[lang];
if (!B) throw new Error('언어를 주세요: py r c m');
const root = fileURLToPath(new URL('../', import.meta.url)), out = join(root, 'book/src', lang);
mkdirSync(out, { recursive: true });
const load = f => import(pathToFileURL(join(root, 'site/js/dict', f)).href);
const { errors, odd } = await load(`${lang}-err.js`), { terms } = await load(`${lang}-terms.js`);

const ch = u => u === 'p' ? '12장' : u ? u.slice(1) + '장' : '';
const cell = s => String(s || '').replace(/\|/g, '｜').replace(/\s*\n\s*/g, ' ').replace(/\*\*/g, '').trim();
const para = s => String(s || '').replace(/\s*\n\s*/g, ' ').replace(/\*\*/g, '').trim();
const fence = code => ['```show', ...String(code).replace(/\r/g, '').split('\n'), '```'].join('\n');
const groups = list => list.reduce((m, x) => ((m[x.cat] ||= []).push(x), m), {});

// ── A 오류 말 풀이 ──
const A = [`# A 오류 말 풀이 | 빨간 글자가 나왔을 때 펴 보는 쪽`, '',
  `프로그램이 멈추며 영어로 된 오류 말이 나오면 겁먹지 말고 이 부록을 펴세요. 오류 말 한 줄만 보고도 무엇이 잘못됐는지 알 수 있게, 코딩랩 사전에 모은 ${B.langName}의 흔한 오류 ${errors.length}가지와 오류는 없는데 결과가 이상한 경우 ${odd.length}가지를 모았어요. 칸마다 쉬운 뜻, 생기는 까닭, 틀린 코드와 고친 코드를 나란히 실었어요.`, '',
  ':::tip 오류 말을 읽는 순서', '- 맨 아래 줄부터 읽어요. 오류의 이름과 까닭이 거기 있어요.', '- 줄 번호를 찾아 그 줄과 바로 윗줄을 함께 봐요.', '- 코딩랩 실습 화면에서는 오류 칸의 「사전에서 보기」를 누르면 이 내용이 바로 열려요.', ':::', ''];
for (const [cat, list] of Object.entries(groups(errors))) {
  A.push(`## ${cat} 오류`, '');
  for (const e of list) {
    A.push(`### ${cell(e.k)}`, '', `${para(e.easy)} ${para(e.why)}${e.unit ? ` (관련: ${ch(e.unit)})` : ''}`, '', '틀린 코드:', '', fence(e.bad), '', '고친 코드:', '', fence(e.good), '');
  }
}
A.push('## 결과가 이상할 때', '', '오류 말은 없는데 생각한 결과와 다르게 나오는 경우예요. 컴퓨터는 시킨 대로 했을 뿐이라 더 찾기 어려워요.', '');
for (const o of odd) {
  A.push(`### ${cell(o.k)}`, '', `${para(o.easy)} ${para(o.why)}${o.unit ? ` (관련: ${ch(o.unit)})` : ''}`, '', '이상한 결과가 나오는 코드:', '', fence(o.bad), '', '고친 코드:', '', fence(o.good), '');
}

// ── B 낱말 풀이 ──
const Bm = [`# B 낱말 풀이 | 책에 나온 낱말을 한곳에`, '',
  `책과 코딩랩에 나오는 낱말 ${terms.length}개를 갈래별로 모았어요. 「장」 칸은 그 낱말을 처음 자세히 다루는 장이에요. 다른 언어에서 부르는 이름은 부록 C에서 볼 수 있어요.`, ''];
for (const [cat, list] of Object.entries(groups(terms))) {
  Bm.push(`## ${cat}`, '', '| 낱말 | 풀이 | 장 |', '|---|---|---|');
  for (const t of list) Bm.push(`| ${cell(t.k)} | ${cell(t.easy)} | ${ch(t.unit)} |`);
  Bm.push('');
}

// ── C 네 언어 한눈 비교 (네 권 모두 같음) ──
const ROWS = [
  ['화면에 출력', 'print("안녕")', 'print("안녕") 또는 cat("안녕\\n")', 'printf("안녕\\n");', 'disp(\'안녕\')'],
  ['수 입력받기', 'n = int(input())', 'n <- as.integer(readline())', 'scanf("%d", &n);', 'n = input(\'\')'],
  ['변수 만들기', 'x = 5', 'x <- 5', 'int x = 5;', 'x = 5;'],
  ['나눗셈 7 ÷ 2', '7 / 2 → 3.5', '7 / 2 → 3.5', '7 / 2 → 3 (정수끼리)', '7 / 2 → 3.5'],
  ['몫과 나머지', '7 // 2, 7 % 2', '7 %/% 2, 7 %% 2', '7 / 2, 7 % 2', 'floor(7/2), mod(7, 2)'],
  ['거듭제곱', '2 ** 10', '2 ^ 10', 'pow(2, 10)', '2 ^ 10'],
  ['같지 않다', 'a != b', 'a != b', 'a != b', 'a ~= b'],
  ['그리고 · 또는', 'and · or', '& · 세로 막대', '&& · 세로 막대 두 개', '&& · 세로 막대 두 개'],
  ['조건', 'if x > 0:', 'if (x > 0) { }', 'if (x > 0) { }', 'if x > 0 … end'],
  ['정해진 횟수 반복', 'for i in range(5):', 'for (i in 1:5) { }', 'for (i = 0; i < 5; i++) { }', 'for i = 1:5 … end'],
  ['조건 반복', 'while x > 0:', 'while (x > 0) { }', 'while (x > 0) { }', 'while x > 0 … end'],
  ['묶음 만들기', 'a = [3, 5, 7]', 'a <- c(3, 5, 7)', 'int a[3] = {3, 5, 7};', 'a = [3 5 7];'],
  ['첫 칸', 'a[0]', 'a[1]', 'a[0]', 'a(1)'],
  ['칸 개수', 'len(a)', 'length(a)', '정해 둔 크기(직접 셈)', 'length(a) 또는 numel(a)'],
  ['합계', 'sum(a)', 'sum(a)', '반복으로 더함', 'sum(a)'],
  ['글자 길이', 'len(s)', 'nchar(s)', 'strlen(s)', 'length(s)'],
  ['함수 만들기', 'def f(x): return x * 2', 'f <- function(x) x * 2', 'int f(int x) { return x * 2; }', 'function y = f(x) y = x * 2; end'],
  ['표(2차원)', '[[1, 2], [3, 4]]', 'matrix(1:4, nrow = 2)', 'int t[2][2]', '[1 2; 3 4]'],
  ['이름표 자료', '{"사과": 3}', 'list(사과 = 3)', '구조체(struct)', 'struct 또는 containers.Map'],
  ['주석', '# 메모', '# 메모', '// 메모', '% 메모'],
  ['참과 거짓', 'True, False', 'TRUE, FALSE', '1, 0', 'true, false (1, 0)']
];
const C = [`# C 네 언어 한눈 비교 | Python · R · C · MATLAB`, '',
  `「코딩랩 교과서」 네 권은 같은 차례로 같은 생각을 다뤄요. 한 언어를 익혔다면 이 표로 다른 언어의 같은 자리를 찾아 보세요. 칸 번호가 0부터인지 1부터인지, 묶음을 어떻게 닫는지가 가장 큰 차이예요.`, '',
  '| 하는 일 | Python | R | C | MATLAB |', '|---|---|---|---|---|',
  ...ROWS.map(r => '| ' + r.map((x, i) => i ? '`' + x + '`' : x).join(' | ') + ' |'), '',
  ':::tip 묶음을 닫는 법', '- Python은 들여쓰기로, R과 C는 중괄호로, MATLAB은 end로 묶음을 닫아요.', '- 그래서 Python에서는 줄 앞 빈칸이 뜻을 가져요. 빈칸 네 칸이 한 단계예요.', ':::', '',
  ':::tip 칸 번호', '- Python과 C는 0부터, R과 MATLAB은 1부터 세요.', '- 다섯 칸짜리 묶음의 마지막 칸은 Python·C에서 4번, R·MATLAB에서 5번이에요.', ':::', ''];

writeFileSync(join(out, 'A.md'), A.join('\n'));
writeFileSync(join(out, 'B.md'), Bm.join('\n'));
writeFileSync(join(out, 'C.md'), C.join('\n'));
console.log(`부록 A 오류 ${errors.length}+${odd.length}, B 낱말 ${terms.length}, C 비교 ${ROWS.length}줄 → book/src/${lang}/`);
