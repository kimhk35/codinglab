// MATLAB 과정 2부(확인-100개-설계.html, 2026-12-08 승인): 기존 6단원에 2개씩 + 새 단원 5개 + 프로젝트 3개 = 61개.
// m.js 가 이 실습들을 가져와 단원 차례대로 합친다. 실행하지 않는 과정이라 cases[0].expected 는 진짜 MATLAB 출력 그대로 적는다.
// 출력 모양이 흔들리지 않게: 수는 fprintf 로 찍고, 반올림 경계값(x.x5)·disp 로 수/행렬 찍기·세미콜론 빠진 자동 표시는 쓰지 않는다.
// 구조체 이름표(필드)는 영어만 된다. 셀 배열을 직접 만들거나 { } 로 꺼내지 않고 char·구조체·행렬만 쓴다.
// 다만 fieldnames·strsplit 은 결과를 셀 배열(글자 조각을 담는 상자)로 돌려주므로, for k = 결과' 로 하나씩 돌며 char(k) 로 꺼낸다(u11-05·u11-06 에서 풀이).
const L = (...lines) => lines.join('\n');

export default [
  // ---------- 1단원 출력과 값 (+2) ----------
  {
    id: 'm-u1-07', unit: 'u1', kind: 'blank', title: '여러 값을 한 줄에 보여 주기', time: 5,
    lead: "fprintf 하나에 자리(%d)를 여러 개 두면 한 줄에 여러 값을 보여 줄 수 있어요. 글자를 넣을 자리는 %s예요. 쉼표 뒤의 값이 자리에 차례로 들어가요.",
    task: '빈칸을 채워 "사과 3개, 배 2개"가 나오게 하세요.',
    hints: ['빈칸은 배의 개수가 들어갈 자리예요.', '정수 자리는 %d예요.', "fprintf('사과 %d개, 배 %d개\\n', 3, 2)"],
    starter: "fprintf('사과 %d개, 배 ___개\\n', 3, 2)",
    solution: "fprintf('사과 %d개, 배 %d개\\n', 3, 2)",
    cases: [{ stdin: [], expected: '사과 3개, 배 2개' }],
    note: '%d 정수 자리 · %s 글자 자리 — 값은 쉼표 뒤에 차례로'
  },
  {
    id: 'm-u1-08', unit: 'u1', kind: 'write', title: '소수점 자리 맞춰 가격표 만들기', time: 7,
    lead: "나눗셈 결과는 10000 / 3 = 3333.3333…처럼 길어질 수 있어요. fprintf의 %.1f는 소수 첫째 자리까지 반올림해서 보여 줘요. %.2f면 둘째 자리까지예요.",
    task: '3개 묶음이 10000원, 7개 묶음이 25000원이에요. 한 개당 가격을 소수 첫째 자리까지 보여 주세요.\n3개 묶음 1개당 3333.3\n7개 묶음 1개당 3571.4',
    hints: ['한 개당 가격은 묶음 값 / 개수예요.', "%.1f 자리에 10000 / 3 을 넣어요.", "fprintf('3개 묶음 1개당 %.1f\\n', 10000 / 3)\nfprintf('7개 묶음 1개당 %.1f\\n', 25000 / 7)"],
    starter: L('% 한 개당 가격을 소수 첫째 자리까지 보여 주세요', ''),
    solution: L("fprintf('3개 묶음 1개당 %.1f\\n', 10000 / 3)", "fprintf('7개 묶음 1개당 %.1f\\n', 25000 / 7)"),
    cases: [{ stdin: [], expected: '3개 묶음 1개당 3333.3\n7개 묶음 1개당 3571.4' }],
    note: '%.1f — 소수 첫째 자리까지(반올림)'
  },

  // ---------- 2단원 변수와 계산 (+2) ----------
  {
    id: 'm-u2-07', unit: 'u2', kind: 'blank', title: '거스름돈을 동전으로 나누기', time: 6,
    lead: '780원을 500원짜리로 바꾸면 floor(780 / 500) = 1개, 남는 돈은 mod(780, 500) = 280원이에요. 이렇게 큰 동전부터 차례로 바꿔 나가요.',
    task: '빈칸을 채워 780원이 500원 1개, 100원 2개, 10원 8개로 나뉘게 하세요.',
    hints: ['100원짜리 개수는 남은 돈을 100으로 나눈 몫이에요.', '몫은 소수점 아래를 버리는 floor로 구해요.', 'c100 = floor(money / 100);'],
    starter: L('money = 780;', 'c500 = floor(money / 500);', 'money = mod(money, 500);', 'c100 = ___(money / 100);', 'money = mod(money, 100);', 'c10 = floor(money / 10);', "fprintf('500원 %d개\\n', c500)", "fprintf('100원 %d개\\n', c100)", "fprintf('10원 %d개\\n', c10)"),
    solution: L('money = 780;', 'c500 = floor(money / 500);', 'money = mod(money, 500);', 'c100 = floor(money / 100);', 'money = mod(money, 100);', 'c10 = floor(money / 10);', "fprintf('500원 %d개\\n', c500)", "fprintf('100원 %d개\\n', c100)", "fprintf('10원 %d개\\n', c10)"),
    cases: [{ stdin: [], expected: '500원 1개\n100원 2개\n10원 8개' }],
    note: 'floor(a / b) 몫 · mod(a, b) 나머지'
  },
  {
    id: 'm-u2-08', unit: 'u2', kind: 'write', title: '분을 시간과 분으로 바꾸기', time: 7,
    lead: '1시간은 60분이에요. 분을 60으로 나눈 몫이 시간, 나머지가 남는 분이에요.',
    task: '분을 입력받아 "2시간 5분"처럼 보여 주세요. 입력 예는 125예요.',
    hints: ["m = input('분: '); 으로 받아요.", '시간은 floor(m / 60), 남는 분은 mod(m, 60) 이에요.', "m = input('분: ');\nfprintf('%d시간 %d분\\n', floor(m / 60), mod(m, 60))"],
    starter: L('% 분을 입력받아 시간과 분으로 바꿔 보여 주세요', ''),
    solution: L("m = input('분: ');", "fprintf('%d시간 %d분\\n', floor(m / 60), mod(m, 60))"),
    cases: [{ stdin: ['125'], expected: '분: 125\n2시간 5분' }],
    note: '몫과 나머지로 단위를 바꿔요(분→시간, 초→분).'
  },

  // ---------- 3단원 조건 (+2) ----------
  {
    id: 'm-u3-07', unit: 'u3', kind: 'blank', title: '짝수 홀수 알려 주기', time: 5,
    lead: '2로 나눈 나머지가 0이면 짝수, 1이면 홀수예요. mod(n, 2)로 나머지를 구해 if로 가르면 돼요.',
    task: '빈칸을 채워 입력한 수가 짝수인지 홀수인지 알려 주세요. 입력 예는 7이에요.',
    hints: ['짝수는 2로 나눈 나머지가 몇일까요?', 'mod(n, 2) == 0 이면 짝수예요.', 'if mod(n, 2) == 0'],
    starter: L("n = input('수: ');", 'if mod(n, 2) == ___', "    disp('짝수')", 'else', "    disp('홀수')", 'end'),
    solution: L("n = input('수: ');", 'if mod(n, 2) == 0', "    disp('짝수')", 'else', "    disp('홀수')", 'end'),
    cases: [{ stdin: ['7'], expected: '수: 7\n홀수' }],
    note: 'mod(n, 2) == 0 → 짝수'
  },
  {
    id: 'm-u3-08', unit: 'u3', kind: 'write', title: '윤년 판별하기', time: 8,
    lead: '2월이 29일까지 있는 해를 윤년이라고 해요. 4로 나누어떨어지면 윤년인데, 100으로 나누어떨어지면 평년이에요. 그래도 400으로 나누어떨어지면 다시 윤년이에요. &&(그리고)와 ||(또는)로 조건을 이어요.',
    task: '연도를 입력받아 "윤년" 또는 "평년"을 보여 주세요. 입력 예는 2024예요(1900은 평년, 2000은 윤년).',
    hints: ["y = input('연도: '); 로 받아요.", '(4로 나누어떨어지고 100으로는 안 나누어떨어짐) 또는 (400으로 나누어떨어짐)', "y = input('연도: ');\nif (mod(y, 4) == 0 && mod(y, 100) ~= 0) || mod(y, 400) == 0\n    disp('윤년')\nelse\n    disp('평년')\nend"],
    starter: L('% 연도를 입력받아 윤년인지 알려 주세요', ''),
    solution: L("y = input('연도: ');", 'if (mod(y, 4) == 0 && mod(y, 100) ~= 0) || mod(y, 400) == 0', "    disp('윤년')", 'else', "    disp('평년')", 'end'),
    cases: [{ stdin: ['2024'], expected: '연도: 2024\n윤년' }],
    note: '~= 는 "같지 않다", 괄호로 먼저 따질 조건을 묶어요.'
  },

  // ---------- 4단원 반복 (+2) ----------
  {
    id: 'm-u4-07', unit: 'u4', kind: 'blank', title: '10부터 거꾸로 세기', time: 5,
    lead: '10:-1:1 처럼 가운데에 간격을 쓰면 그만큼씩 건너뛰어요. 간격이 -1이면 10, 9, …, 1로 거꾸로 세요. MATLAB은 끝 수 1도 들어가요.',
    task: '빈칸을 채워 10부터 1까지 거꾸로 센 뒤 "발사!"가 나오게 하세요.',
    hints: ['가운데 칸은 한 번에 얼마씩 움직일지예요.', '하나씩 줄어들어야 해요.', 'for i = 10:-1:1'],
    starter: L('for i = 10:___:1', "    fprintf('%d\\n', i)", 'end', "disp('발사!')"),
    solution: L('for i = 10:-1:1', "    fprintf('%d\\n', i)", 'end', "disp('발사!')"),
    cases: [{ stdin: [], expected: '10\n9\n8\n7\n6\n5\n4\n3\n2\n1\n발사!' }],
    note: '시작:간격:끝 — MATLAB은 끝 수도 들어가요.'
  },
  {
    id: 'm-u4-08', unit: 'u4', kind: 'write', title: '0을 넣을 때까지 더하기', time: 8,
    lead: '몇 개를 입력할지 모를 때는 "끝 표시"를 정해요. 여기서는 0을 넣으면 끝이에요. 먼저 하나를 받고, 0이 아닌 동안 더한 뒤 다음 수를 받아요.',
    task: '수를 하나씩 입력받다가 0이 나오면 멈추고 "합계 10"처럼 보여 주세요. 입력 예는 5, 3, 2, 0이에요.',
    hints: ["total = 0; 으로 시작하고 n = input('수: '); 로 첫 수를 받아요.", 'while n ~= 0 안에서 total에 더하고 다음 수를 다시 받아요.', "total = 0;\nn = input('수: ');\nwhile n ~= 0\n    total = total + n;\n    n = input('수: ');\nend\nfprintf('합계 %d\\n', total)"],
    starter: L('% 0이 나올 때까지 더해 보세요', ''),
    solution: L('total = 0;', "n = input('수: ');", 'while n ~= 0', '    total = total + n;', "    n = input('수: ');", 'end', "fprintf('합계 %d\\n', total)"),
    cases: [{ stdin: ['5', '3', '2', '0'], expected: '수: 5\n수: 3\n수: 2\n수: 0\n합계 10' }],
    note: '끝 표시(0)를 정해 두면 몇 개든 입력받을 수 있어요.'
  },

  // ---------- 5단원 묶음 자료 (+2) ----------
  {
    id: 'm-u5-07', unit: 'u5', kind: 'blank', title: '목록을 거꾸로 보여 주기', time: 5,
    lead: 'fliplr(묶음)은 한 줄짜리 묶음을 왼쪽과 오른쪽을 뒤집어 줘요(flip left-right). 원래 묶음은 바뀌지 않아요.',
    task: '빈칸을 채워 기온 기록을 마지막 날부터 보여 주세요.',
    hints: ['빈칸에는 "좌우로 뒤집기" 함수 이름이 들어가요.', 'flip left-right를 줄인 이름이에요.', 'r = fliplr(t);'],
    starter: L('t = [18 21 19 23];', 'r = ___(t);', "fprintf('%d ', r)", "fprintf('\\n')"),
    solution: L('t = [18 21 19 23];', 'r = fliplr(t);', "fprintf('%d ', r)", "fprintf('\\n')"),
    cases: [{ stdin: [], expected: '23 19 21 18 ' }],
    note: 'fliplr(묶음) 또는 t(end:-1:1) — 거꾸로'
  },
  {
    id: 'm-u5-08', unit: 'u5', kind: 'write', title: '두 목록 짝지어 보여 주기', time: 7,
    lead: '값 묶음과 개수 묶음처럼 같은 칸끼리 짝인 묶음이 두 개 있으면, 같은 칸 번호 i로 둘 다 꺼내면 돼요. price .* n 처럼 점을 찍은 곱하기는 같은 칸끼리 곱해 줘요.',
    task: '값 [500 800 1200]과 개수 [3 2 4]를 짝지어 "500원 x 3개 = 1500원"처럼 세 줄로 보여 주고, 마지막에 "합계 7900원"을 보여 주세요.',
    hints: ['for i = 1:length(price) 로 칸 번호를 돌아요.', "fprintf('%d원 x %d개 = %d원\\n', price(i), n(i), price(i) * n(i))", "합계는 sum(price .* n) 이에요."],
    starter: L('% 두 묶음을 짝지어 보여 주세요', ''),
    solution: L('price = [500 800 1200];', 'n = [3 2 4];', 'for i = 1:length(price)', "    fprintf('%d원 x %d개 = %d원\\n', price(i), n(i), price(i) * n(i))", 'end', "fprintf('합계 %d원\\n', sum(price .* n))"),
    cases: [{ stdin: [], expected: '500원 x 3개 = 1500원\n800원 x 2개 = 1600원\n1200원 x 4개 = 4800원\n합계 7900원' }],
    note: 'a .* b — 같은 칸끼리 곱하기'
  },

  // ---------- 6단원 함수 (+2) ----------
  {
    id: 'm-u6-07', unit: 'u6', kind: 'blank', title: '참·거짓을 돌려주는 함수', time: 6,
    lead: '함수는 참(1)이나 거짓(0)을 돌려줄 수도 있어요. MATLAB은 참을 1, 거짓을 0으로 보여 줘요. 이런 함수는 if 뒤에 바로 써서 "짝수이면"처럼 읽기 좋은 코드를 만들어요.',
    task: '빈칸을 채워 is_even(4)는 1, is_even(7)은 0이 되게 하세요.',
    hints: ['짝수는 2로 나눈 나머지가 0이에요.', '"같다"를 묻는 기호는 = 두 개예요.', 'tf = mod(n, 2) == 0;'],
    starter: L("fprintf('%d\\n', is_even(4))", "fprintf('%d\\n', is_even(7))", 'if is_even(10)', "    disp('10은 짝수')", 'end', '', 'function tf = is_even(n)', '    tf = mod(n, 2) ___ 0;', 'end'),
    solution: L("fprintf('%d\\n', is_even(4))", "fprintf('%d\\n', is_even(7))", 'if is_even(10)', "    disp('10은 짝수')", 'end', '', 'function tf = is_even(n)', '    tf = mod(n, 2) == 0;', 'end'),
    cases: [{ stdin: [], expected: '1\n0\n10은 짝수' }],
    note: '조건의 결과는 참 1, 거짓 0이에요.'
  },
  {
    id: 'm-u6-08', unit: 'u6', kind: 'write', title: '함수 안에서 함수 부르기', time: 8,
    lead: '함수 안에서 다른 함수를 부를 수 있어요. 작은 함수를 먼저 만들고, 그것을 써서 큰 함수를 만들면 코드가 읽기 쉬워져요.',
    task: '제곱을 돌려주는 square(x)를 만들고, 그것을 써서 두 수의 제곱의 합을 돌려주는 sum_squares(a, b)를 만드세요. 두 수를 입력받아 결과를 보여 주세요. 입력 예는 3과 4예요(답 25).',
    hints: ['function y = square(x) 안에서 y = x * x;', 'function s = sum_squares(a, b) 안에서 s = square(a) + square(b);', "a = input('a: ');\nb = input('b: ');\nfprintf('%d\\n', sum_squares(a, b))\n\nfunction y = square(x)\n    y = x * x;\nend\n\nfunction s = sum_squares(a, b)\n    s = square(a) + square(b);\nend"],
    starter: L('% square 와 sum_squares 함수를 만들어 보세요', '', '% 함수는 파일 맨 아래에 두세요', ''),
    solution: L("a = input('a: ');", "b = input('b: ');", "fprintf('%d\\n', sum_squares(a, b))", '', 'function y = square(x)', '    y = x * x;', 'end', '', 'function s = sum_squares(a, b)', '    s = square(a) + square(b);', 'end'),
    cases: [{ stdin: ['3', '4'], expected: 'a: 3\nb: 4\n25' }],
    note: '작은 함수를 모아 큰 함수를 만들어요.'
  },

  // ---------- 7단원 글자 다루기(문자열) ----------
  {
    id: 'm-u7-01', unit: 'u7', kind: 'read', title: '글자 수 세기', time: 4,
    lead: "MATLAB에서 작은따옴표 글자('coding')는 글자 한 개씩 칸에 담긴 한 줄짜리 묶음이에요. 그래서 length()로 글자 수를 셀 수 있어요. 빈칸도 한 글자예요.",
    task: '코드를 읽고 "hello world"가 왜 11글자인지 생각해 본 뒤 비교해 완료하세요.',
    hints: ["length('coding')은 6이에요.", '빈칸도 한 칸을 차지해요.', '그대로 비교하면 돼요.'],
    starter: L("word = 'coding';", "fprintf('%d\\n', length(word))", "s = 'hello world';", "fprintf('%d\\n', length(s))"),
    solution: L("word = 'coding';", "fprintf('%d\\n', length(word))", "s = 'hello world';", "fprintf('%d\\n', length(s))"),
    cases: [{ stdin: [], expected: '6\n11' }],
    note: 'length(글자) — 글자 수(빈칸 포함)'
  },
  {
    id: 'm-u7-02', unit: 'u7', kind: 'follow', title: '이름 붙여 인사말 만들기', time: 4,
    lead: "글자도 묶음이라서 대괄호로 이어 붙여요. ['안녕, ' name '!']은 세 조각을 한 줄로 붙여요. repmat(글자, 1, 3)은 같은 글자를 세 번 이어 붙여요.",
    task: '예제를 따라 쳐 보고 비교해 보세요. name을 내 이름으로 바꿔 봐도 좋아요.',
    hints: ['대괄호 안에 글자 조각을 띄어 쓰면 이어 붙여요.', 'repmat(name, 1, 3)은 이름을 세 번 붙여요.', '그대로 쓰면 돼요.'],
    starter: L("name = '지민';", "greeting = ['안녕, ' name '!'];", 'disp(greeting)', 'disp(repmat(name, 1, 3))'),
    solution: L("name = '지민';", "greeting = ['안녕, ' name '!'];", 'disp(greeting)', 'disp(repmat(name, 1, 3))'),
    cases: [{ stdin: [], expected: '안녕, 지민!\n지민지민지민' }],
    note: '[글자 글자] → 이어 붙이기 · repmat → 되풀이'
  },
  {
    id: 'm-u7-03', unit: 'u7', kind: 'change', title: '앞 세 글자만 꺼내기', time: 5,
    lead: 'word(1:3)은 1번부터 3번까지 글자를 꺼내요. MATLAB은 1부터 세고 끝 번호도 들어가요. word(end-2:end)는 뒤에서 세 글자예요.',
    task: '지금은 앞 두 글자 "pr"만 나와요. 한 곳을 고쳐 앞 세 글자 "pro"가 나오게 하세요.',
    hints: ['1:2는 1번, 2번 두 글자예요.', '세 글자면 1:3이에요.', 'disp(word(1:3))'],
    starter: L("word = 'programming';", 'disp(word(1:2))', 'disp(word(end-2:end))'),
    solution: L("word = 'programming';", 'disp(word(1:3))', 'disp(word(end-2:end))'),
    cases: [{ stdin: [], expected: 'pro\ning' }],
    note: 'word(시작:끝) — 끝도 들어가요.'
  },
  {
    id: 'm-u7-04', unit: 'u7', kind: 'blank', title: '글자 바꾸기', time: 5,
    lead: 'strrep(글자, 찾을 글자, 바꿀 글자)는 찾은 곳을 모두 바꾼 새 글자를 돌려줘요(string replace).',
    task: '빈칸을 채워 "나는 바나나가 좋아"가 나오게 하세요.',
    hints: ['세 번째 칸에는 바꿔 넣을 글자가 들어가요.', '작은따옴표로 감싸야 해요.', "disp(strrep(s, '사과', '바나나'))"],
    starter: L("s = '나는 사과가 좋아';", "disp(strrep(s, '사과', ___))"),
    solution: L("s = '나는 사과가 좋아';", "disp(strrep(s, '사과', '바나나'))"),
    cases: [{ stdin: [], expected: '나는 바나나가 좋아' }],
    note: 'strrep(글자, 옛것, 새것)'
  },
  {
    id: 'm-u7-05', unit: 'u7', kind: 'change', title: '대문자로 바꾸기', time: 5,
    lead: '영어 글자는 upper()로 모두 대문자, lower()로 모두 소문자로 바꿀 수 있어요.',
    task: '지금은 소문자로 나와요. 한 곳을 고쳐 "HELLO MATLAB"이 나오게 하세요.',
    hints: ['고칠 곳은 lower 부분이에요.', '대문자는 영어로 upper case예요.', 'disp(upper(word))'],
    starter: L("word = 'Hello MATLAB';", 'disp(lower(word))'),
    solution: L("word = 'Hello MATLAB';", 'disp(upper(word))'),
    cases: [{ stdin: [], expected: 'HELLO MATLAB' }],
    note: 'upper 대문자 · lower 소문자'
  },
  {
    id: 'm-u7-06', unit: 'u7', kind: 'blank', title: '한 글자씩 꺼내 보기', time: 5,
    lead: '글자 묶음도 칸 번호로 하나씩 꺼낼 수 있어요. for i = 1:length(word) 로 돌며 word(i)를 보여 주면 돼요.',
    task: '빈칸을 채워 "cat"을 한 글자씩 한 줄에 하나씩 보여 주세요.',
    hints: ['빈칸에는 글자 수를 세는 함수가 들어가요.', '앞 실습에서 쓴 함수예요.', 'for i = 1:length(word)'],
    starter: L("word = 'cat';", 'for i = 1:___(word)', '    disp(word(i))', 'end'),
    solution: L("word = 'cat';", 'for i = 1:length(word)', '    disp(word(i))', 'end'),
    cases: [{ stdin: [], expected: 'c\na\nt' }],
    note: 'word(i) — i번째 글자'
  },
  {
    id: 'm-u7-07', unit: 'u7', kind: 'write', title: '특정 글자 몇 번 나오나', time: 8,
    lead: "s == 'a' 는 글자마다 'a'와 같은지 참(1)·거짓(0)을 담은 묶음이 돼요. sum()으로 더하면 몇 번 나왔는지 바로 셀 수 있어요. 글자를 입력받을 때는 input('안내', 's')처럼 's'를 붙여요.",
    task: "문장과 찾을 글자를 입력받아 \"a 3번\"처럼 보여 주세요. 입력 예는 banana와 a예요.",
    hints: ["s = input('문장: ', 's'); ch = input('글자: ', 's');", 'count = sum(s == ch);', "s = input('문장: ', 's');\nch = input('글자: ', 's');\ncount = sum(s == ch);\nfprintf('%s %d번\\n', ch, count)"],
    starter: L('% 문장과 글자를 입력받아 몇 번 나오는지 세어 보세요', ''),
    solution: L("s = input('문장: ', 's');", "ch = input('글자: ', 's');", 'count = sum(s == ch);', "fprintf('%s %d번\\n', ch, count)"),
    cases: [{ stdin: ['banana', 'a'], expected: '문장: banana\n글자: a\na 3번' }],
    note: "input('안내', 's') — 글자로 입력받기"
  },
  {
    id: 'm-u7-08', unit: 'u7', kind: 'write', title: '거꾸로 읽어도 같은 말인가', time: 8,
    lead: 'fliplr(글자)는 글자를 거꾸로 뒤집어 줘요. 글자끼리 통째로 같은지는 == 대신 strcmp(a, b)로 물어요(string compare). 같으면 참이에요. ==는 글자를 한 칸씩 견줘요. 그래서 길이가 같으면 칸마다 1·0이 나오고, 길이가 다르면 오류가 나요.',
    task: '단어를 입력받아 뒤집은 단어를 보여 주고, 원래와 같으면 "같아요", 다르면 "달라요"를 보여 주세요. 입력 예는 level이에요.',
    hints: ["s = input('단어: ', 's'); r = fliplr(s);", 'if strcmp(s, r) 로 견줘요.', "s = input('단어: ', 's');\nr = fliplr(s);\ndisp(r)\nif strcmp(s, r)\n    disp('같아요')\nelse\n    disp('달라요')\nend"],
    starter: L('% 거꾸로 읽어도 같은지 알아보세요', ''),
    solution: L("s = input('단어: ', 's');", 'r = fliplr(s);', 'disp(r)', 'if strcmp(s, r)', "    disp('같아요')", 'else', "    disp('달라요')", 'end'),
    cases: [{ stdin: ['level'], expected: '단어: level\nlevel\n같아요' }],
    note: 'strcmp(a, b) — 글자가 같은지 묻기'
  },

  // ---------- 8단원 반복 더 깊게 ----------
  {
    id: 'm-u8-01', unit: 'u8', kind: 'read', title: '반복 안의 반복: 구구단 표', time: 5,
    lead: 'for 안에 for를 넣으면, 바깥이 한 번 돌 때마다 안쪽이 처음부터 끝까지 다 돌아요. 바깥은 단, 안쪽은 곱하는 수예요. end도 두 개 필요해요.',
    task: '코드를 읽고 줄이 모두 몇 개 나올지(2 × 3) 생각해 본 뒤 비교해 완료하세요.',
    hints: ['바깥 for는 2, 3 두 번 돌아요.', '안쪽 for는 매번 1, 2, 3 세 번 돌아요.', '그대로 비교하면 돼요.'],
    starter: L('for dan = 2:3', '    for i = 1:3', "        fprintf('%d x %d = %d\\n', dan, i, dan * i)", '    end', 'end'),
    solution: L('for dan = 2:3', '    for i = 1:3', "        fprintf('%d x %d = %d\\n', dan, i, dan * i)", '    end', 'end'),
    cases: [{ stdin: [], expected: '2 x 1 = 2\n2 x 2 = 4\n2 x 3 = 6\n3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9' }],
    note: '반복 안의 반복 — 안쪽이 먼저 다 돌아요.'
  },
  {
    id: 'm-u8-02', unit: 'u8', kind: 'follow', title: '별로 삼각형 그리기', time: 4,
    lead: "repmat('*', 1, i)는 별을 i개 이어 붙여요. i를 1부터 늘려 가면 계단 모양이 돼요.",
    task: '예제를 따라 쳐 보고 비교해 보세요.',
    hints: ['i가 1, 2, 3, 4로 바뀌어요.', "repmat('*', 1, 3)은 '***'예요.", '그대로 쓰면 돼요.'],
    starter: L('for i = 1:4', "    disp(repmat('*', 1, i))", 'end'),
    solution: L('for i = 1:4', "    disp(repmat('*', 1, i))", 'end'),
    cases: [{ stdin: [], expected: '*\n**\n***\n****' }],
    note: 'repmat 으로 모양을 그려요.'
  },
  {
    id: 'm-u8-03', unit: 'u8', kind: 'change', title: '찾으면 바로 멈추기(break)', time: 6,
    lead: 'break는 반복을 그 자리에서 끝내요. 처음 찾은 것 하나만 필요할 때 써요. 지금 코드는 break가 없어서 10보다 큰 수를 모두 보여 줘요. for n = nums 는 묶음의 값을 하나씩 꺼내요.',
    task: 'fprintf 줄 아래에 break 한 줄을 넣어 처음 찾은 12만 나오게 하세요.',
    hints: ['break는 if 안, fprintf 바로 아래에 넣어요.', 'break가 실행되면 for가 바로 끝나요.', "        fprintf('처음으로 10보다 큰 수: %d\\n', n)\n        break"],
    starter: L('nums = [3 8 12 5 20];', 'for n = nums', '    if n > 10', "        fprintf('처음으로 10보다 큰 수: %d\\n', n)", '    end', 'end'),
    solution: L('nums = [3 8 12 5 20];', 'for n = nums', '    if n > 10', "        fprintf('처음으로 10보다 큰 수: %d\\n', n)", '        break', '    end', 'end'),
    cases: [{ stdin: [], expected: '처음으로 10보다 큰 수: 12' }],
    note: 'break — 반복을 바로 끝내기'
  },
  {
    id: 'm-u8-04', unit: 'u8', kind: 'blank', title: '건너뛰기(continue)', time: 5,
    lead: 'continue는 이번 차례의 나머지를 건너뛰고 다음 차례로 넘어가요. 반복을 끝내는 break와 달라요.',
    task: '빈칸을 채워 1부터 10까지 중 3의 배수만 빼고 보여 주세요.',
    hints: ['3의 배수일 때 fprintf를 건너뛰어야 해요.', '"다음 차례로"라는 뜻의 단어예요.', 'continue'],
    starter: L('for i = 1:10', '    if mod(i, 3) == 0', '        ___', '    end', "    fprintf('%d\\n', i)", 'end'),
    solution: L('for i = 1:10', '    if mod(i, 3) == 0', '        continue', '    end', "    fprintf('%d\\n', i)", 'end'),
    cases: [{ stdin: [], expected: '1\n2\n4\n5\n7\n8\n10' }],
    note: 'continue — 이번 차례만 건너뛰기'
  },
  {
    id: 'm-u8-05', unit: 'u8', kind: 'change', title: '약수 모두 찾기', time: 6,
    lead: 'n을 d로 나눈 나머지가 0이면 d는 n의 약수예요. 1부터 n까지 하나씩 나눠 보면 약수를 모두 찾을 수 있어요. 그런데 지금 코드는 n 자신을 빼먹어요.',
    task: '한 곳을 고쳐 12의 약수 1, 2, 3, 4, 6, 12가 모두 나오게 하세요.',
    hints: ['반복 범위가 n - 1 에서 끝나요.', 'n까지 넣으려면 1:n 이에요.', 'for d = 1:n'],
    starter: L('n = 12;', 'for d = 1:n-1', '    if mod(n, d) == 0', "        fprintf('%d\\n', d)", '    end', 'end'),
    solution: L('n = 12;', 'for d = 1:n', '    if mod(n, d) == 0', "        fprintf('%d\\n', d)", '    end', 'end'),
    cases: [{ stdin: [], expected: '1\n2\n3\n4\n6\n12' }],
    note: 'mod(n, d) == 0 → d는 n의 약수'
  },
  {
    id: 'm-u8-06', unit: 'u8', kind: 'blank', title: '소수인지 알아보기', time: 7,
    lead: '약수가 1과 자기 자신, 딱 두 개뿐인 수를 소수라고 해요(2, 3, 5, 7…). 약수의 개수를 세서 2개인지 보면 돼요. 1은 약수가 하나라서 소수가 아니에요.',
    task: '빈칸을 채워 7은 "소수", 12는 "소수 아님"이 나오게 하세요. 입력 예는 7이에요.',
    hints: ['소수는 약수가 몇 개일까요?', '1과 자기 자신, 두 개예요.', 'if count == 2'],
    starter: L("n = input('수: ');", 'count = 0;', 'for d = 1:n', '    if mod(n, d) == 0', '        count = count + 1;', '    end', 'end', 'if count == ___', "    disp('소수')", 'else', "    disp('소수 아님')", 'end'),
    solution: L("n = input('수: ');", 'count = 0;', 'for d = 1:n', '    if mod(n, d) == 0', '        count = count + 1;', '    end', 'end', 'if count == 2', "    disp('소수')", 'else', "    disp('소수 아님')", 'end'),
    cases: [{ stdin: ['7'], expected: '수: 7\n소수' }],
    note: '약수가 정확히 2개 → 소수 (MATLAB에는 isprime 함수도 있어요)'
  },
  {
    id: 'm-u8-07', unit: 'u8', kind: 'write', title: '최대공약수 구하기', time: 8,
    lead: '두 수를 모두 나누어떨어지게 하는 수 가운데 가장 큰 것이 최대공약수예요. 1부터 작은 수까지 차례로 나눠 보며, 둘 다 나누어떨어질 때마다 기억해 두면 마지막에 남은 것이 가장 커요.',
    task: '두 수를 입력받아 "최대공약수 6"처럼 보여 주세요. 입력 예는 12와 18이에요. MATLAB의 gcd 함수는 쓰지 말고 직접 짜 보세요.',
    hints: ["a, b를 input으로 받고 g = 1; 로 시작해요.", 'for d = 1:min(a, b) 안에서 mod(a, d) == 0 && mod(b, d) == 0 이면 g = d;', "a = input('첫 수: ');\nb = input('둘째 수: ');\ng = 1;\nfor d = 1:min(a, b)\n    if mod(a, d) == 0 && mod(b, d) == 0\n        g = d;\n    end\nend\nfprintf('최대공약수 %d\\n', g)"],
    starter: L('% 두 수의 최대공약수를 구해 보세요', ''),
    solution: L("a = input('첫 수: ');", "b = input('둘째 수: ');", 'g = 1;', 'for d = 1:min(a, b)', '    if mod(a, d) == 0 && mod(b, d) == 0', '        g = d;', '    end', 'end', "fprintf('최대공약수 %d\\n', g)"),
    cases: [{ stdin: ['12', '18'], expected: '첫 수: 12\n둘째 수: 18\n최대공약수 6' }],
    note: 'min(a, b) — 둘 중 작은 수 · 다 짠 뒤 gcd(12, 18)과 견주어 봐도 좋아요.'
  },
  {
    id: 'm-u8-08', unit: 'u8', kind: 'write', title: '1부터 n까지 곱하기', time: 7,
    lead: '1부터 n까지 모두 곱한 값을 n의 계승이라 하고 n!로 써요. 5! = 1 × 2 × 3 × 4 × 5 = 120이에요. 곱해 나갈 때는 1에서 시작해요(0에서 시작하면 계속 0이에요).',
    task: 'n을 입력받아 "5! = 120"처럼 보여 주세요. 입력 예는 5예요.',
    hints: ['result = 1; 로 시작해요.', 'for i = 1:n 안에서 result = result * i;', "n = input('n: ');\nresult = 1;\nfor i = 1:n\n    result = result * i;\nend\nfprintf('%d! = %d\\n', n, result)"],
    starter: L('% 1부터 n까지 곱해 보세요', ''),
    solution: L("n = input('n: ');", 'result = 1;', 'for i = 1:n', '    result = result * i;', 'end', "fprintf('%d! = %d\\n', n, result)"),
    cases: [{ stdin: ['5'], expected: 'n: 5\n5! = 120' }],
    note: '곱해 나갈 때는 1에서 시작 (MATLAB에는 factorial 함수도 있어요)'
  },

  // ---------- 9단원 표 자료(2차원 행렬) ----------
  {
    id: 'm-u9-01', unit: 'u9', kind: 'read', title: '좌석표 만들기', time: 5,
    lead: '대괄호 안에서 세미콜론(;)을 쓰면 줄이 바뀌어 표(2차원 행렬)가 돼요. [1 0 1; 0 0 1]은 2줄 3칸이에요. 여기서 1은 빈 좌석, 0은 찬 좌석이에요. size(표, 1)은 줄 수, size(표, 2)는 칸 수예요.',
    task: '코드를 읽고 줄 수와 칸 수, 첫째 줄이 어떻게 나올지 맞춰 본 뒤 비교해 완료하세요.',
    hints: ['; 앞이 첫째 줄, 뒤가 둘째 줄이에요.', 'seats(1, :)은 첫째 줄 전체예요(:는 "모든 칸").', '그대로 비교하면 돼요.'],
    starter: L('seats = [1 0 1; 0 0 1];', "fprintf('%d줄 %d칸\\n', size(seats, 1), size(seats, 2))", "fprintf('%d ', seats(1, :))", "fprintf('\\n')"),
    solution: L('seats = [1 0 1; 0 0 1];', "fprintf('%d줄 %d칸\\n', size(seats, 1), size(seats, 2))", "fprintf('%d ', seats(1, :))", "fprintf('\\n')"),
    cases: [{ stdin: [], expected: '2줄 3칸\n1 0 1 ' }],
    note: '[a b; c d] — ; 로 줄 바꾸기 · 표(줄, :) 한 줄 전체'
  },
  {
    id: 'm-u9-02', unit: 'u9', kind: 'follow', title: '칸 하나 꺼내기', time: 4,
    lead: '표(줄, 칸)으로 칸 하나를 꺼내요. 줄 번호도 칸 번호도 1부터 세요.',
    task: '예제를 따라 쳐 보고, 70과 95가 어느 줄 어느 칸에 있는지 짚어 보세요.',
    hints: ['scores(2, 1)은 둘째 줄 첫째 칸이에요.', 'scores(3, 2)는 셋째 줄 둘째 칸이에요.', '그대로 쓰면 돼요.'],
    starter: L('scores = [90 80; 70 60; 85 95];', "fprintf('%d\\n', scores(2, 1))", "fprintf('%d\\n', scores(3, 2))"),
    solution: L('scores = [90 80; 70 60; 85 95];', "fprintf('%d\\n', scores(2, 1))", "fprintf('%d\\n', scores(3, 2))"),
    cases: [{ stdin: [], expected: '70\n95' }],
    note: '표(줄, 칸) — 둘 다 1부터'
  },
  {
    id: 'm-u9-03', unit: 'u9', kind: 'change', title: '줄마다 합계', time: 5,
    lead: 'table(r, :)은 r번째 줄 전체예요. 꺼낸 줄은 묶음이라서 sum, max 같은 함수를 그대로 쓸 수 있어요.',
    task: '지금은 줄마다 가장 큰 값을 보여 줘요. 한 곳을 고쳐 줄마다 합계가 나오게 하세요.',
    hints: ['고칠 곳은 fprintf 안의 함수 이름이에요.', '모두 더하는 함수는 sum이에요.', "fprintf('%d\\n', sum(table(r, :)))"],
    starter: L('table = [1 2 3; 4 5 6];', 'for r = 1:2', "    fprintf('%d\\n', max(table(r, :)))", 'end'),
    solution: L('table = [1 2 3; 4 5 6];', 'for r = 1:2', "    fprintf('%d\\n', sum(table(r, :)))", 'end'),
    cases: [{ stdin: [], expected: '6\n15' }],
    note: 'sum(표, 2) 한 줄로도 줄마다 합계를 구할 수 있어요.'
  },
  {
    id: 'm-u9-04', unit: 'u9', kind: 'blank', title: '세로 칸마다 합계', time: 6,
    lead: 'sum(표, 1)은 세로(1번 방향)로 더해 칸마다 합계를, sum(표, 2)는 가로(2번 방향)로 더해 줄마다 합계를 줘요. 반복 없이 한 번에 돼요.',
    task: '빈칸을 채워 세로 칸마다 합계 5, 7, 9가 나오게 하세요.',
    hints: ['세로로 더하는 방향 번호예요.', '1은 세로, 2는 가로예요.', 's = sum(table, 1);'],
    starter: L('table = [1 2 3; 4 5 6];', 's = sum(table, ___);', "fprintf('%d\\n', s)"),
    solution: L('table = [1 2 3; 4 5 6];', 's = sum(table, 1);', "fprintf('%d\\n', s)"),
    cases: [{ stdin: [], expected: '5\n7\n9' }],
    note: 'sum(표, 1) 세로 · sum(표, 2) 가로'
  },
  {
    id: 'm-u9-05', unit: 'u9', kind: 'change', title: '표를 보기 좋게 출력', time: 5,
    lead: "fprintf에 묶음을 주면 칸마다 같은 모양을 되풀이해요. '%d\\n'이면 한 칸에 한 줄씩, '%d '이면 한 줄에 띄어 써요. 줄 끝에서 fprintf('\\n')으로 줄을 바꿔요.",
    task: '지금은 수가 한 줄에 하나씩 나와요. 한 곳을 고쳐 "1 2 3", "4 5 6"처럼 줄마다 띄어 쓰게 하세요.',
    hints: ["고칠 곳은 첫째 fprintf의 '%d\\n'이에요.", '줄바꿈 대신 빈칸을 넣어요.', "fprintf('%d ', table(r, :))"],
    starter: L('table = [1 2 3; 4 5 6];', 'for r = 1:2', "    fprintf('%d\\n', table(r, :))", "    fprintf('\\n')", 'end'),
    solution: L('table = [1 2 3; 4 5 6];', 'for r = 1:2', "    fprintf('%d ', table(r, :))", "    fprintf('\\n')", 'end'),
    cases: [{ stdin: [], expected: '1 2 3 \n4 5 6 ' }],
    note: 'disp(표)로도 보이지만 수 앞에 빈칸이 붙어 모양이 달라요.'
  },
  {
    id: 'm-u9-06', unit: 'u9', kind: 'blank', title: '빈 좌석 세기', time: 6,
    lead: 'seats(:)는 표의 모든 칸을 한 줄로 펼쳐요. seats(:) == 1 은 칸마다 빈 좌석인지 참·거짓을 담고, sum으로 더하면 빈 좌석 수가 돼요. 1이 빈 좌석이에요.',
    task: '빈칸을 채워 "빈 좌석 5개"가 나오게 하세요.',
    hints: ['세고 싶은 것은 빈 좌석 표시예요.', '빈 좌석은 1이에요.', 'count = sum(seats(:) == 1);'],
    starter: L('seats = [1 0 1; 0 0 1; 1 1 0];', 'count = sum(seats(:) == ___);', "fprintf('빈 좌석 %d개\\n', count)"),
    solution: L('seats = [1 0 1; 0 0 1; 1 1 0];', 'count = sum(seats(:) == 1);', "fprintf('빈 좌석 %d개\\n', count)"),
    cases: [{ stdin: [], expected: '빈 좌석 5개' }],
    note: '표(:) — 모든 칸을 한 줄로'
  },
  {
    id: 'm-u9-07', unit: 'u9', kind: 'write', title: '반별 평균 점수', time: 8,
    lead: '한 줄이 한 반이고 칸이 학생이에요. mean(표, 2)는 줄마다 평균을 구해 줘요. 행렬은 줄마다 칸 수가 같아야 해서 세 반 모두 3명으로 했어요.',
    task: '점수표 [80 90 70; 60 70 92; 100 80 90]의 반별 평균을 소수 첫째 자리까지 "1반 평균 80.0"처럼 보여 주세요.',
    hints: ['m = mean(scores, 2); 로 줄마다 평균을 구해요.', 'for i = 1:3 으로 반 번호와 함께 보여 줘요.', "scores = [80 90 70; 60 70 92; 100 80 90];\nm = mean(scores, 2);\nfor i = 1:size(scores, 1)\n    fprintf('%d반 평균 %.1f\\n', i, m(i))\nend"],
    starter: L('% 반별 평균 점수를 보여 주세요', ''),
    solution: L('scores = [80 90 70; 60 70 92; 100 80 90];', 'm = mean(scores, 2);', 'for i = 1:size(scores, 1)', "    fprintf('%d반 평균 %.1f\\n', i, m(i))", 'end'),
    cases: [{ stdin: [], expected: '1반 평균 80.0\n2반 평균 74.0\n3반 평균 90.0' }],
    note: 'mean(표, 2) — 줄마다 평균'
  },
  {
    id: 'm-u9-08', unit: 'u9', kind: 'write', title: '가장 큰 값은 몇 줄 몇 칸?', time: 9,
    lead: '표 전체에서 가장 큰 값을 찾으려면 줄과 칸을 모두 돌며, 지금까지의 최고보다 크면 값과 자리를 함께 기억해 둬요.',
    task: '표 [3 8 1; 9 2 7; 4 6 5]에서 가장 큰 값과 자리를 "가장 큰 값 9: 2줄 1칸"처럼 보여 주세요.',
    hints: ['best = t(1, 1); br = 1; bc = 1; 로 시작해요.', 'for r = 1:3 안에 for c = 1:3 을 넣고, t(r, c) > best 이면 셋 다 바꿔요.', "t = [3 8 1; 9 2 7; 4 6 5];\nbest = t(1, 1);\nbr = 1;\nbc = 1;\nfor r = 1:size(t, 1)\n    for c = 1:size(t, 2)\n        if t(r, c) > best\n            best = t(r, c);\n            br = r;\n            bc = c;\n        end\n    end\nend\nfprintf('가장 큰 값 %d: %d줄 %d칸\\n', best, br, bc)"],
    starter: L('% 표에서 가장 큰 값과 그 자리를 찾아보세요', 't = [3 8 1; 9 2 7; 4 6 5];', 'best = t(1, 1);   % 지금까지 가장 큰 값', 'br = 1;           % 그 값의 줄 번호', 'bc = 1;           % 그 값의 칸 번호', '', '% 여기에 줄(r)과 칸(c)을 모두 도는 반복을 쓰세요(8단원의 반복 안의 반복)', '', "fprintf('가장 큰 값 %d: %d줄 %d칸\\n', best, br, bc)"),
    solution: L('t = [3 8 1; 9 2 7; 4 6 5];', 'best = t(1, 1);', 'br = 1;', 'bc = 1;', 'for r = 1:size(t, 1)', '    for c = 1:size(t, 2)', '        if t(r, c) > best', '            best = t(r, c);', '            br = r;', '            bc = c;', '        end', '    end', 'end', "fprintf('가장 큰 값 %d: %d줄 %d칸\\n', best, br, bc)"),
    cases: [{ stdin: [], expected: '가장 큰 값 9: 2줄 1칸' }],
    note: '값과 자리를 함께 기억해요.'
  },

  // ---------- 10단원 찾기와 줄 세우기 ----------
  {
    id: 'm-u10-01', unit: 'u10', kind: 'read', title: '목록에서 값 찾기', time: 4,
    lead: 'codes == 205 는 칸마다 205와 같은지 참·거짓을 담아요. any()는 그중 하나라도 참이면 1(참), 아니면 0(거짓)을 돌려줘요. "목록에 있나?"를 한 줄로 물을 수 있어요.',
    task: '코드를 읽고 999를 찾으면 왜 0이 나오는지 생각해 본 뒤 비교해 완료하세요.',
    hints: ['205는 둘째 칸에 있어요.', '999는 어느 칸에도 없어요.', '그대로 비교하면 돼요.'],
    starter: L('codes = [101 205 310];', "fprintf('%d\\n', any(codes == 205))", "fprintf('%d\\n', any(codes == 999))"),
    solution: L('codes = [101 205 310];', "fprintf('%d\\n', any(codes == 205))", "fprintf('%d\\n', any(codes == 999))"),
    cases: [{ stdin: [], expected: '1\n0' }],
    note: 'any(묶음 == 값) — 있으면 1'
  },
  {
    id: 'm-u10-02', unit: 'u10', kind: 'follow', title: '몇 번째에 있나', time: 4,
    lead: 'find(조건)은 조건이 참인 칸 번호를 알려 줘요. MATLAB은 1부터 세서 사람이 세는 번호와 같아요.',
    task: '예제를 따라 쳐 보고 비교해 보세요.',
    hints: ['prices == 3000 은 셋째 칸만 참이에요.', 'find가 그 칸 번호 3을 돌려줘요.', '그대로 쓰면 돼요.'],
    starter: L('prices = [1200 800 3000 450];', 'k = find(prices == 3000);', "fprintf('%d번째\\n', k)"),
    solution: L('prices = [1200 800 3000 450];', 'k = find(prices == 3000);', "fprintf('%d번째\\n', k)"),
    cases: [{ stdin: [], expected: '3번째' }],
    note: 'find(조건) — 참인 칸 번호'
  },
  {
    id: 'm-u10-03', unit: 'u10', kind: 'change', title: '조건에 맞는 것만 고르기', time: 5,
    lead: 'prices(prices < 1000)처럼 괄호 안에 조건을 넣으면 조건이 참인 칸만 골라낸 묶음이 돼요. 반복 없이 한 줄이에요.',
    task: '지금은 1000원보다 싼 것만 골라요. 한 곳을 고쳐 3000원 이하인 것을 모두 고르세요.',
    hints: ['고칠 곳은 괄호 안의 조건이에요.', '"이하"는 같은 것도 들어가요. 기호는 <= 예요.', 'cheap = prices(prices <= 3000);'],
    starter: L('prices = [1200 5000 800 3000 450];', 'cheap = prices(prices < 1000);', "fprintf('%d ', cheap)", "fprintf('\\n')"),
    solution: L('prices = [1200 5000 800 3000 450];', 'cheap = prices(prices <= 3000);', "fprintf('%d ', cheap)", "fprintf('\\n')"),
    cases: [{ stdin: [], expected: '1200 800 3000 450 ' }],
    note: '묶음(조건) — 참인 칸만 골라내기'
  },
  {
    id: 'm-u10-04', unit: 'u10', kind: 'blank', title: '가장 작은 값의 자리', time: 6,
    lead: '가장 작은 값의 자리를 찾을 때는 "지금까지 가장 작은 자리" pos를 1로 두고, 더 작은 값을 만나면 pos를 바꿔요.',
    task: '빈칸을 채워 "가장 작은 값 1, 자리 4"가 나오게 하세요.',
    hints: ['지금 칸이 지금까지의 최소보다 "작으면" 바꿔요.', '"작다"를 나타내는 기호예요.', 'if nums(i) < nums(pos)'],
    starter: L('nums = [7 3 9 1 5];', 'pos = 1;', 'for i = 1:length(nums)', '    if nums(i) ___ nums(pos)', '        pos = i;', '    end', 'end', "fprintf('가장 작은 값 %d, 자리 %d\\n', nums(pos), pos)"),
    solution: L('nums = [7 3 9 1 5];', 'pos = 1;', 'for i = 1:length(nums)', '    if nums(i) < nums(pos)', '        pos = i;', '    end', 'end', "fprintf('가장 작은 값 %d, 자리 %d\\n', nums(pos), pos)"),
    cases: [{ stdin: [], expected: '가장 작은 값 1, 자리 4' }],
    note: '[m, k] = min(nums) 한 줄로도 값과 자리를 함께 구해요.'
  },
  {
    id: 'm-u10-05', unit: 'u10', kind: 'change', title: '두 값 맞바꾸기', time: 5,
    lead: 'a = b 를 하면 a에 있던 값은 사라져요. 그래서 맞바꿀 때는 tmp라는 임시 상자에 a를 먼저 옮겨 두고, 마지막에 tmp를 b에 넣어요. 지금 코드는 마지막 줄이 틀렸어요.',
    task: '지금은 7 7이 나와요. 한 줄을 고쳐 "7 3"이 나오게 하세요.',
    hints: ['a는 이미 7로 바뀌었어요. 원래 a 값은 어디 있을까요?', 'tmp에 원래 a 값(3)이 있어요.', 'b = tmp;'],
    starter: L('a = 3;', 'b = 7;', 'tmp = a;', 'a = b;', 'b = a;', "fprintf('%d %d\\n', a, b)"),
    solution: L('a = 3;', 'b = 7;', 'tmp = a;', 'a = b;', 'b = tmp;', "fprintf('%d %d\\n', a, b)"),
    cases: [{ stdin: [], expected: '7 3' }],
    note: '임시 상자 tmp로 맞바꾸기 — 정렬할 때 많이 써요.'
  },
  {
    id: 'm-u10-06', unit: 'u10', kind: 'blank', title: '거품 정렬', time: 8,
    lead: '거품 정렬은 이웃한 두 수를 견주어 앞이 더 크면 맞바꾸는 일을 되풀이해요. 한 바퀴 돌 때마다 가장 큰 수가 거품처럼 맨 뒤로 올라가요.',
    task: '빈칸을 채워 [5 2 4 1 3]이 1 2 3 4 5로 정렬되게 하세요.',
    hints: ['맞바꾸기의 마지막 단계예요.', '임시 상자에 옮겨 둔 값을 넣어요.', 'nums(j + 1) = tmp;'],
    starter: L('nums = [5 2 4 1 3];', 'n = length(nums);', 'for i = 1:n-1', '    for j = 1:n-i', '        if nums(j) > nums(j + 1)', '            tmp = nums(j);', '            nums(j) = nums(j + 1);', '            nums(j + 1) = ___;', '        end', '    end', 'end', "fprintf('%d ', nums)", "fprintf('\\n')"),
    solution: L('nums = [5 2 4 1 3];', 'n = length(nums);', 'for i = 1:n-1', '    for j = 1:n-i', '        if nums(j) > nums(j + 1)', '            tmp = nums(j);', '            nums(j) = nums(j + 1);', '            nums(j + 1) = tmp;', '        end', '    end', 'end', "fprintf('%d ', nums)", "fprintf('\\n')"),
    cases: [{ stdin: [], expected: '1 2 3 4 5 ' }],
    note: '이웃끼리 견주어 맞바꾸기를 되풀이'
  },
  {
    id: 'm-u10-07', unit: 'u10', kind: 'write', title: '선택 정렬', time: 10,
    lead: '선택 정렬은 남은 수 가운데 가장 작은 것을 골라 맨 앞과 맞바꾸는 일을 되풀이해요. 앞에서 배운 "가장 작은 값의 자리"와 "맞바꾸기"를 합친 거예요. sort()는 쓰지 말고 직접 짜 보세요. 입력받을 자리는 zeros(1, n)으로 미리 만들어요. zeros(1, n)은 0이 n칸 든 한 줄짜리 묶음이에요.',
    task: '개수와 수들을 입력받아 작은 수부터 띄어 써서 보여 주세요. 입력 예는 5, 4, 1, 3, 9, 2예요.',
    hints: ["n = input('개수: '); nums = zeros(1, n); 를 만들고 for로 nums(k) = input('수: ');", 'for i = 1:n 마다 pos = i; 로 두고 j = i+1:n 을 돌며 더 작은 자리를 찾은 뒤 tmp로 맞바꿔요.', "n = input('개수: ');\nnums = zeros(1, n);\nfor k = 1:n\n    nums(k) = input('수: ');\nend\nfor i = 1:n\n    pos = i;\n    for j = i+1:n\n        if nums(j) < nums(pos)\n            pos = j;\n        end\n    end\n    tmp = nums(i);\n    nums(i) = nums(pos);\n    nums(pos) = tmp;\nend\nfprintf('%d ', nums)\nfprintf('\\n')"],
    starter: L('% 선택 정렬을 직접 짜 보세요', ''),
    solution: L("n = input('개수: ');", 'nums = zeros(1, n);', 'for k = 1:n', "    nums(k) = input('수: ');", 'end', 'for i = 1:n', '    pos = i;', '    for j = i+1:n', '        if nums(j) < nums(pos)', '            pos = j;', '        end', '    end', '    tmp = nums(i);', '    nums(i) = nums(pos);', '    nums(pos) = tmp;', 'end', "fprintf('%d ', nums)", "fprintf('\\n')"),
    cases: [{ stdin: ['5', '4', '1', '3', '9', '2'], expected: '개수: 5\n수: 4\n수: 1\n수: 3\n수: 9\n수: 2\n1 2 3 4 9 ' }],
    note: '가장 작은 것 고르기 + 맞바꾸기 = 선택 정렬'
  },
  {
    id: 'm-u10-08', unit: 'u10', kind: 'write', title: '점수 순위표 만들기', time: 10,
    lead: "이번에는 MATLAB에 들어 있는 정렬을 써요. [s, idx] = sort(scores, 'descend')는 큰 순서로 정렬한 값 s와, 그 값이 원래 몇 번 칸이었는지 idx를 함께 돌려줘요. idx로 몇 번 학생인지 알 수 있어요.",
    task: '점수 [82 95 77]을 높은 순서로 정렬해 "1등 2번 학생 95점"처럼 보여 주세요.',
    hints: ["[s, idx] = sort(scores, 'descend');", 'for k = 1:length(s) 로 등수 k와 함께 idx(k), s(k)를 보여 줘요.', "scores = [82 95 77];\n[s, idx] = sort(scores, 'descend');\nfor k = 1:length(s)\n    fprintf('%d등 %d번 학생 %d점\\n', k, idx(k), s(k))\nend"],
    starter: L('% 점수 순위표를 만들어 보세요', ''),
    solution: L('scores = [82 95 77];', "[s, idx] = sort(scores, 'descend');", 'for k = 1:length(s)', "    fprintf('%d등 %d번 학생 %d점\\n', k, idx(k), s(k))", 'end'),
    cases: [{ stdin: [], expected: '1등 2번 학생 95점\n2등 1번 학생 82점\n3등 3번 학생 77점' }],
    note: "sort(묶음, 'descend') — 큰 것부터, 두 번째 돌려준 값은 원래 칸 번호"
  },

  // ---------- 11단원 이름표 자료(구조체) ----------
  {
    id: 'm-u11-01', unit: 'u11', kind: 'read', title: '이름표 붙여 담기', time: 4,
    lead: '구조체는 값마다 이름표(필드)를 붙여 담아요. price.apple = 1200 은 "price 안의 apple이라는 이름표에 1200"이에요. 이름표는 영어 글자로 시작하고, 영어 글자·숫자·밑줄(_)만 쓸 수 있어요. fieldnames(구조체)는 이름표 목록을 돌려주고, numel(목록)은 그 안의 칸 개수를 세요.',
    task: '코드를 읽고 이름표가 몇 개인지 맞춰 본 뒤 비교해 완료하세요.',
    hints: ['price에는 apple, pear 두 이름표가 있어요.', 'numel은 개수를 세는 함수예요.', '그대로 비교하면 돼요.'],
    starter: L('price.apple = 1200;', 'price.pear = 3000;', "fprintf('사과 %d원\\n', price.apple)", "fprintf('이름표 %d개\\n', numel(fieldnames(price)))"),
    solution: L('price.apple = 1200;', 'price.pear = 3000;', "fprintf('사과 %d원\\n', price.apple)", "fprintf('이름표 %d개\\n', numel(fieldnames(price)))"),
    cases: [{ stdin: [], expected: '사과 1200원\n이름표 2개' }],
    note: '구조체.이름표 = 값'
  },
  {
    id: 'm-u11-02', unit: 'u11', kind: 'follow', title: '이름으로 꺼내기', time: 4,
    lead: "구조체.이름표 로 값을 꺼내요. isfield(구조체, '이름표')는 그 이름표가 있으면 1, 없으면 0이에요.",
    task: '예제를 따라 쳐 보고 비교해 보세요.',
    hints: ['age.minsu 는 17이에요.', "'seoyeon'이라는 이름표는 없어요.", '그대로 쓰면 돼요.'],
    starter: L('age.jimin = 15;', 'age.minsu = 17;', "fprintf('%d\\n', age.minsu)", "fprintf('%d\\n', isfield(age, 'seoyeon'))"),
    solution: L('age.jimin = 15;', 'age.minsu = 17;', "fprintf('%d\\n', age.minsu)", "fprintf('%d\\n', isfield(age, 'seoyeon'))"),
    cases: [{ stdin: [], expected: '17\n0' }],
    note: "isfield(구조체, '이름표') — 있으면 1"
  },
  {
    id: 'm-u11-03', unit: 'u11', kind: 'change', title: '값 고치기', time: 5,
    lead: '구조체.이름표 = 새 값 으로 값을 바꿔요. 지금 값에서 빼거나 더하려면 오른쪽에 지금 값을 써요.',
    task: '연필이 3개 팔렸는데 코드는 3개를 더하고 있어요. 한 곳을 고쳐 연필이 7개가 되게 하세요.',
    hints: ['고칠 곳은 + 3 부분이에요.', '팔렸으니 빼야 해요.', 'stock.pencil = stock.pencil - 3;'],
    starter: L('stock.pencil = 10;', 'stock.eraser = 5;', 'stock.pencil = stock.pencil + 3;', "fprintf('연필 %d개, 지우개 %d개\\n', stock.pencil, stock.eraser)"),
    solution: L('stock.pencil = 10;', 'stock.eraser = 5;', 'stock.pencil = stock.pencil - 3;', "fprintf('연필 %d개, 지우개 %d개\\n', stock.pencil, stock.eraser)"),
    cases: [{ stdin: [], expected: '연필 7개, 지우개 5개' }],
    note: '구조체.이름표 = 새 값'
  },
  {
    id: 'm-u11-04', unit: 'u11', kind: 'blank', title: '새 이름표 더하기', time: 5,
    lead: '없는 이름표에 값을 넣으면 새 이름표가 생겨요. 따로 함수를 부를 필요가 없어요.',
    task: '빈칸을 채워 메뉴에 ramen이라는 이름표로 4000원을 더하세요.',
    hints: ['빈칸에는 새 이름표가 들어가요.', '이름표는 따옴표 없이 점 뒤에 바로 써요.', 'menu.ramen = 4000;'],
    starter: L('menu.gimbap = 3000;', 'menu.___ = 4000;', "fprintf('김밥 %d원\\n', menu.gimbap)", "fprintf('라면 %d원\\n', menu.ramen)"),
    solution: L('menu.gimbap = 3000;', 'menu.ramen = 4000;', "fprintf('김밥 %d원\\n', menu.gimbap)", "fprintf('라면 %d원\\n', menu.ramen)"),
    cases: [{ stdin: [], expected: '김밥 3000원\n라면 4000원' }],
    note: '구조체.새이름표 = 값 → 더하기'
  },
  {
    id: 'm-u11-05', unit: 'u11', kind: 'change', title: '모든 이름표 훑기', time: 6,
    lead: "for k = fieldnames(scores)' 는 이름표를 하나씩 꺼내 줘요. 끝의 작은따옴표(')는 잘못 친 것이 아니에요. fieldnames는 이름표 목록을 세로로 세워 돌려주는데, for는 가로 목록을 하나씩 돌아요. 그래서 '를 붙여 목록을 가로로 눕혀요(전치). k는 이름표 하나를 담은 작은 상자라서 char(k)로 글자로 바꿔요. 그 뒤 scores.(name)처럼 괄호 속 이름으로 값을 꺼내요.",
    task: '지금은 이름표만 나와요. 한 곳을 고쳐 "kor 90"처럼 이름표와 값이 함께 나오게 하세요.',
    hints: ['고칠 곳은 fprintf 줄이에요.', '값은 scores.(name) 으로 꺼내요. 자리 %d도 하나 더 필요해요.', "fprintf('%s %d\\n', name, scores.(name))"],
    starter: L('scores.kor = 90;', 'scores.math = 85;', "for k = fieldnames(scores)'", '    name = char(k);', "    fprintf('%s\\n', name)", 'end'),
    solution: L('scores.kor = 90;', 'scores.math = 85;', "for k = fieldnames(scores)'", '    name = char(k);', "    fprintf('%s %d\\n', name, scores.(name))", 'end'),
    cases: [{ stdin: [], expected: 'kor 90\nmath 85' }],
    note: "구조체.(이름) — 이름표를 글자로 골라 꺼내기 · 목록' — 세로 목록을 가로로 눕히기(전치)"
  },
  {
    id: 'm-u11-06', unit: 'u11', kind: 'blank', title: '단어마다 몇 번 나왔나', time: 8,
    lead: "코드가 길어 보여도 앞에서 배운 것을 세 단계로 이었을 뿐이에요. 새로 나오는 것은 strsplit와 struct() 두 가지예요. ① strsplit(글자)는 빈칸을 기준으로 단어를 잘라, 글자 조각을 담는 상자(셀 배열) 목록으로 돌려줘요. 이 목록은 이미 가로라서 '를 붙이지 않아요. ② for w = words 로 조각을 하나씩 꺼내 char(w)로 글자로 바꿔요(앞 실습의 char(k)와 같아요). ③ struct()로 이름표가 하나도 없는 빈 구조체 count를 만들어 두고, 단어를 이름표로 써서 세어요. 처음 나온 단어는 isfield가 0이라 새 이름표를 만들고, 다시 나오면 1을 더해요.",
    task: '빈칸을 채워 단어마다 몇 번 나왔는지 세어 보세요. 단어가 이름표가 되므로 영어 단어로 연습해요. 빈칸은 하나뿐이니 나머지 줄은 주석(%)을 따라 읽어 보세요.',
    hints: ['처음 나온 단어는 몇 번에서 시작할까요?', '지금 막 한 번 나왔어요.', 'count.(word) = 1;'],
    starter: L("% ① 문장을 단어 조각 목록으로 자르기", "words = strsplit('apple pear apple kiwi pear apple');", '% ② 빈 구조체를 만들고 단어마다 세기', 'count = struct();', 'for w = words', '    word = char(w);', '    if isfield(count, word)', '        count.(word) = count.(word) + 1;', '    else', '        count.(word) = ___;', '    end', 'end', '% ③ 이름표마다 센 값 보여 주기(u11-05와 같아요)', "for k = fieldnames(count)'", '    name = char(k);', "    fprintf('%s %d\\n', name, count.(name))", 'end'),
    solution: L("% ① 문장을 단어 조각 목록으로 자르기", "words = strsplit('apple pear apple kiwi pear apple');", '% ② 빈 구조체를 만들고 단어마다 세기', 'count = struct();', 'for w = words', '    word = char(w);', '    if isfield(count, word)', '        count.(word) = count.(word) + 1;', '    else', '        count.(word) = 1;', '    end', 'end', '% ③ 이름표마다 센 값 보여 주기(u11-05와 같아요)', "for k = fieldnames(count)'", '    name = char(k);', "    fprintf('%s %d\\n', name, count.(name))", 'end'),
    cases: [{ stdin: [], expected: 'apple 3\npear 2\nkiwi 1' }],
    note: 'strsplit — 빈칸에서 잘라 조각 목록으로 · struct() — 빈 구조체 · 이름표는 처음 넣은 차례대로 나와요.'
  },
  {
    id: 'm-u11-07', unit: 'u11', kind: 'write', title: '학생 기록 하나 묶기', time: 7,
    lead: '한 사람의 여러 정보를 구조체 하나에 묶으면 student.name, student.age처럼 뜻이 분명한 이름으로 꺼낼 수 있어요.',
    task: '이름, 나이, 점수를 차례로 입력받아 구조체 student에 묶은 뒤 "이름: 지민"처럼 세 줄로 보여 주세요. 입력 예는 지민, 15, 90이에요.',
    hints: ["student.name = input('이름 입력: ', 's'); 처럼 세 번 받아요.", "fprintf('이름: %s\\n', student.name)", "student.name = input('이름 입력: ', 's');\nstudent.age = input('나이 입력: ');\nstudent.score = input('점수 입력: ');\nfprintf('이름: %s\\n', student.name)\nfprintf('나이: %d\\n', student.age)\nfprintf('점수: %d\\n', student.score)"],
    starter: L('% 학생 한 명의 기록을 구조체에 묶어 보세요', ''),
    solution: L("student.name = input('이름 입력: ', 's');", "student.age = input('나이 입력: ');", "student.score = input('점수 입력: ');", "fprintf('이름: %s\\n', student.name)", "fprintf('나이: %d\\n', student.age)", "fprintf('점수: %d\\n', student.score)"),
    cases: [{ stdin: ['지민', '15', '90'], expected: '이름 입력: 지민\n나이 입력: 15\n점수 입력: 90\n이름: 지민\n나이: 15\n점수: 90' }],
    note: '구조체 하나에 한 사람의 여러 정보를 묶어 둬요.'
  },
  {
    id: 'm-u11-08', unit: 'u11', kind: 'write', title: '기록 여러 개 다루기', time: 9,
    lead: 's(i).name 처럼 구조체에 칸 번호를 붙이면 구조체 묶음(구조체 배열)이 돼요. 학생 명단처럼 쓸 수 있어요.',
    task: '학생 수와 학생마다 이름·점수를 입력받아, 80점 이상인 학생 이름을 차례로 보여 주고 마지막에 "합격 2명"처럼 보여 주세요. 입력 예는 3, 지민, 90, 민수, 75, 서연, 82예요.',
    hints: ["for i = 1:n 안에서 s(i).name = input('이름: ', 's'); s(i).score = input('점수: ');", '다시 for i = 1:n 을 돌며 s(i).score >= 80 이면 disp(s(i).name) 하고 세요.', "n = input('학생 수: ');\nfor i = 1:n\n    s(i).name = input('이름: ', 's');\n    s(i).score = input('점수: ');\nend\npassed = 0;\nfor i = 1:n\n    if s(i).score >= 80\n        disp(s(i).name)\n        passed = passed + 1;\n    end\nend\nfprintf('합격 %d명\\n', passed)"],
    starter: L('% 학생 기록 여러 개를 다뤄 보세요', ''),
    solution: L("n = input('학생 수: ');", 'for i = 1:n', "    s(i).name = input('이름: ', 's');", "    s(i).score = input('점수: ');", 'end', 'passed = 0;', 'for i = 1:n', '    if s(i).score >= 80', '        disp(s(i).name)', '        passed = passed + 1;', '    end', 'end', "fprintf('합격 %d명\\n', passed)"),
    cases: [{ stdin: ['3', '지민', '90', '민수', '75', '서연', '82'], expected: '학생 수: 3\n이름: 지민\n점수: 90\n이름: 민수\n점수: 75\n이름: 서연\n점수: 82\n지민\n서연\n합격 2명' }],
    note: 's(i).이름표 — i번째 기록'
  },

  // ---------- 프로젝트 2 용돈 기록장 ----------
  {
    id: 'm-p-04', unit: 'p', kind: 'write', title: '용돈 기록장 ① 들어온 돈·나간 돈 입력받기', time: 10,
    lead: '두 번째 프로젝트는 용돈 기록장이에요. 1단계에서는 돈 기록을 입력받아요. 들어온 돈은 양수(10000), 나간 돈은 음수(-3000)로 적어요.',
    task: '기록 수와 금액들을 입력받아 들어온 돈과 나간 돈의 합을 보여 주세요. 입력 예는 4, 10000, -3000, -1500, 2000이에요.\n들어온 돈 12000원\n나간 돈 4500원',
    hints: ['income = 0; spend = 0; 으로 시작해요.', '금액이 0보다 크면 income에 더하고, 아니면 spend에서 금액을 빼요(음수를 빼면 더해져요).', "n = input('기록 수: ');\nincome = 0;\nspend = 0;\nfor i = 1:n\n    money = input('금액: ');\n    if money > 0\n        income = income + money;\n    else\n        spend = spend - money;\n    end\nend\nfprintf('들어온 돈 %d원\\n', income)\nfprintf('나간 돈 %d원\\n', spend)"],
    starter: L('% 용돈 기록장 1단계: 들어온 돈과 나간 돈을 나눠 더해 보세요', ''),
    solution: L("n = input('기록 수: ');", 'income = 0;', 'spend = 0;', 'for i = 1:n', "    money = input('금액: ');", '    if money > 0', '        income = income + money;', '    else', '        spend = spend - money;', '    end', 'end', "fprintf('들어온 돈 %d원\\n', income)", "fprintf('나간 돈 %d원\\n', spend)"),
    cases: [{ stdin: ['4', '10000', '-3000', '-1500', '2000'], expected: '기록 수: 4\n금액: 10000\n금액: -3000\n금액: -1500\n금액: 2000\n들어온 돈 12000원\n나간 돈 4500원' }],
    note: '음수를 빼면 더한 것과 같아요. 0 - (-3000) = 3000이라서 나간 돈이 양수로 쌓여요.'
  },
  {
    id: 'm-p-05', unit: 'p', kind: 'write', title: '용돈 기록장 ② 남은 돈과 가장 큰 지출', time: 10,
    lead: '2단계에서는 1단계에 이어 남은 돈과 가장 크게 쓴 금액을 더해요. 한 번도 안 썼으면 "없음"이라고 보여 줘요.',
    task: '1단계 두 줄 뒤에 "남은 돈 7500원", "가장 큰 지출 3000원"을 보여 주세요. 지출이 없으면 "가장 큰 지출 없음"이에요. 입력 예는 1단계와 같아요.',
    hints: ['남은 돈은 income - spend 예요.', 'biggest = 0; 으로 두고, 나간 돈(-money)이 biggest보다 크면 바꿔요.', "if biggest > 0\n    fprintf('가장 큰 지출 %d원\\n', biggest)\nelse\n    disp('가장 큰 지출 없음')\nend"],
    starter: L("n = input('기록 수: ');", 'income = 0;', 'spend = 0;', 'for i = 1:n', "    money = input('금액: ');", '    if money > 0', '        income = income + money;', '    else', '        spend = spend - money;', '    end', 'end', "fprintf('들어온 돈 %d원\\n', income)", "fprintf('나간 돈 %d원\\n', spend)", '', '% 2단계: 남은 돈과 가장 큰 지출을 더해 보세요', ''),
    solution: L("n = input('기록 수: ');", 'income = 0;', 'spend = 0;', 'biggest = 0;', 'for i = 1:n', "    money = input('금액: ');", '    if money > 0', '        income = income + money;', '    else', '        spend = spend - money;', '        if -money > biggest', '            biggest = -money;', '        end', '    end', 'end', "fprintf('들어온 돈 %d원\\n', income)", "fprintf('나간 돈 %d원\\n', spend)", "fprintf('남은 돈 %d원\\n', income - spend)", 'if biggest > 0', "    fprintf('가장 큰 지출 %d원\\n', biggest)", 'else', "    disp('가장 큰 지출 없음')", 'end'),
    cases: [{ stdin: ['4', '10000', '-3000', '-1500', '2000'], expected: '기록 수: 4\n금액: 10000\n금액: -3000\n금액: -1500\n금액: 2000\n들어온 돈 12000원\n나간 돈 4500원\n남은 돈 7500원\n가장 큰 지출 3000원' }],
    note: '"없을 수도 있는 값"은 따로 알려 줘요.'
  },
  {
    id: 'm-p-06', unit: 'p', kind: 'write', title: '용돈 기록장 ③ 항목별 합계 보고서', time: 12,
    lead: '마지막 3단계예요. 쓴 돈마다 항목 번호(1 간식, 2 교통, 3 책)를 함께 적어요. 항목별 합계를 칸 3개짜리 묶음 total에 모아 두면 total(항목 번호)에 더하기만 하면 돼요.',
    task: '기록 수, 그리고 기록마다 항목 번호와 금액을 입력받아 아래 모양으로 보여 주세요. 입력 예는 4 / 1, 1500 / 2, 1250 / 1, 2000 / 3, 9000이에요.\n=== 지출 보고서 ===\n간식 3500원\n교통 1250원\n책 9000원\n합계 13750원',
    hints: ['total = zeros(1, 3); 으로 칸 3개를 0으로 만들어요.', "for 안에서 k = input('항목 번호: '); money = input('금액: '); total(k) = total(k) + money;", "fprintf('간식 %d원\\n', total(1)) 처럼 세 줄, 마지막은 sum(total)"],
    starter: L('% 용돈 기록장 3단계: 항목별 합계 보고서를 만들어 보세요', '% 항목 번호: 1 간식, 2 교통, 3 책', ''),
    solution: L("n = input('기록 수: ');", 'total = zeros(1, 3);', 'for i = 1:n', "    k = input('항목 번호: ');", "    money = input('금액: ');", '    total(k) = total(k) + money;', 'end', "disp('=== 지출 보고서 ===')", "fprintf('간식 %d원\\n', total(1))", "fprintf('교통 %d원\\n', total(2))", "fprintf('책 %d원\\n', total(3))", "fprintf('합계 %d원\\n', sum(total))"),
    cases: [{ stdin: ['4', '1', '1500', '2', '1250', '1', '2000', '3', '9000'], expected: '기록 수: 4\n항목 번호: 1\n금액: 1500\n항목 번호: 2\n금액: 1250\n항목 번호: 1\n금액: 2000\n항목 번호: 3\n금액: 9000\n=== 지출 보고서 ===\n간식 3500원\n교통 1250원\n책 9000원\n합계 13750원' }],
    note: '칸 번호를 항목 번호로 쓰면 항목별로 모으기 쉬워요.'
  },

  // ---------- 프로젝트 3 단어 퀴즈 ----------
  {
    id: 'm-p-07', unit: 'p', kind: 'write', title: '단어 퀴즈 ① 단어장 만들기', time: 8,
    lead: '세 번째 프로젝트는 영어 단어 퀴즈예요. 1단계에서는 영어 단어를 이름표로, 뜻을 값으로 하는 구조체 단어장을 만들어요.',
    task: "apple-사과, book-책, cat-고양이를 구조체 words에 담고, 아래처럼 보여 주세요.\n단어 3개\napple - 사과\nbook - 책\ncat - 고양이",
    hints: ["words.apple = '사과'; 처럼 세 줄로 담아요.", "개수는 numel(fieldnames(words)), 줄마다 for k = fieldnames(words)' 와 char(k)", "words.apple = '사과';\nwords.book = '책';\nwords.cat = '고양이';\nfprintf('단어 %d개\\n', numel(fieldnames(words)))\nfor k = fieldnames(words)'\n    eng = char(k);\n    fprintf('%s - %s\\n', eng, words.(eng))\nend"],
    starter: L('% 단어 퀴즈 1단계: 단어장을 만들어 보세요', ''),
    solution: L("words.apple = '사과';", "words.book = '책';", "words.cat = '고양이';", "fprintf('단어 %d개\\n', numel(fieldnames(words)))", "for k = fieldnames(words)'", '    eng = char(k);', "    fprintf('%s - %s\\n', eng, words.(eng))", 'end'),
    cases: [{ stdin: [], expected: '단어 3개\napple - 사과\nbook - 책\ncat - 고양이' }],
    note: '이름표 = 문제, 값 = 정답'
  },
  {
    id: 'm-p-08', unit: 'p', kind: 'write', title: '단어 퀴즈 ② 문제 내고 답 입력받기', time: 10,
    lead: "2단계에서는 단어마다 \"apple의 뜻은? \"이라고 묻고 답을 입력받아요. 안내 글은 [eng '의 뜻은? ']처럼 이어 붙여 만들어요. 맞으면 \"정답!\", 틀리면 \"땡! 정답은 사과\"라고 알려 줘요.",
    task: '같은 단어장으로 퀴즈를 내세요. 입력 예는 사과, 책, 강아지예요.',
    hints: ["for k = fieldnames(words)' 안에서 eng = char(k); kor = words.(eng);", "answer = input([eng '의 뜻은? '], 's');", "if strcmp(answer, kor)\n    disp('정답!')\nelse\n    fprintf('땡! 정답은 %s\\n', kor)\nend"],
    starter: L("words.apple = '사과';", "words.book = '책';", "words.cat = '고양이';", '', '% 단어 퀴즈 2단계: 문제를 내고 답을 입력받아 보세요', ''),
    solution: L("words.apple = '사과';", "words.book = '책';", "words.cat = '고양이';", "for k = fieldnames(words)'", '    eng = char(k);', '    kor = words.(eng);', "    answer = input([eng '의 뜻은? '], 's');", '    if strcmp(answer, kor)', "        disp('정답!')", '    else', "        fprintf('땡! 정답은 %s\\n', kor)", '    end', 'end'),
    cases: [{ stdin: ['사과', '책', '강아지'], expected: 'apple의 뜻은? 사과\n정답!\nbook의 뜻은? 책\n정답!\ncat의 뜻은? 강아지\n땡! 정답은 고양이' }],
    note: 'strcmp — 글자가 같은지 묻기'
  },
  {
    id: 'm-p-09', unit: 'p', kind: 'write', title: '단어 퀴즈 ③ 점수와 틀린 단어 보여 주기', time: 12,
    lead: "마지막 3단계예요. 맞힌 개수를 세고, 틀린 단어를 글자 wrong에 이어 붙여 모아요. 처음이면 그대로 넣고, 아니면 [wrong ', ' eng]로 쉼표를 넣어 붙여요. isempty(wrong)은 아직 비었는지 물어요.",
    task: '2단계 퀴즈 뒤에 "점수 2/3"과 "틀린 단어: cat"을 보여 주세요. 모두 맞히면 "틀린 단어 없음"이에요. 입력 예는 사과, 책, 강아지예요.',
    hints: ["score = 0; wrong = ''; 으로 시작해요. 맞으면 score를 늘리고, 틀리면 wrong에 eng를 붙여요.", "끝나고 fprintf('점수 %d/%d\\n', score, numel(fieldnames(words)))", "if isempty(wrong)\n    disp('틀린 단어 없음')\nelse\n    fprintf('틀린 단어: %s\\n', wrong)\nend"],
    starter: L("words.apple = '사과';", "words.book = '책';", "words.cat = '고양이';", "for k = fieldnames(words)'", '    eng = char(k);', '    kor = words.(eng);', "    answer = input([eng '의 뜻은? '], 's');", '    if strcmp(answer, kor)', "        disp('정답!')", '    else', "        fprintf('땡! 정답은 %s\\n', kor)", '    end', 'end', '', '% 단어 퀴즈 3단계: 점수와 틀린 단어를 보여 주세요', ''),
    solution: L("words.apple = '사과';", "words.book = '책';", "words.cat = '고양이';", 'score = 0;', "wrong = '';", "for k = fieldnames(words)'", '    eng = char(k);', '    kor = words.(eng);', "    answer = input([eng '의 뜻은? '], 's');", '    if strcmp(answer, kor)', "        disp('정답!')", '        score = score + 1;', '    else', "        fprintf('땡! 정답은 %s\\n', kor)", '        if isempty(wrong)', '            wrong = eng;', '        else', "            wrong = [wrong ', ' eng];", '        end', '    end', 'end', "fprintf('점수 %d/%d\\n', score, numel(fieldnames(words)))", 'if isempty(wrong)', "    disp('틀린 단어 없음')", 'else', "    fprintf('틀린 단어: %s\\n', wrong)", 'end'),
    cases: [{ stdin: ['사과', '책', '강아지'], expected: 'apple의 뜻은? 사과\n정답!\nbook의 뜻은? 책\n정답!\ncat의 뜻은? 강아지\n땡! 정답은 고양이\n점수 2/3\n틀린 단어: cat' }],
    note: "[글자 ', ' 글자] — 쉼표로 이어 붙이기"
  },

  // ---------- 프로젝트 4 가게 재고 관리 ----------
  {
    id: 'm-p-10', unit: 'p', kind: 'write', title: '가게 재고 관리 ① 물건과 개수 담기', time: 10,
    lead: "마지막 프로젝트는 문구점 재고 관리예요. 1단계에서는 물건 이름과 개수를 입력받아 구조체에 담아요. 입력받은 이름을 이름표로 쓰려면 stock.(name) = count 처럼 괄호를 써요. 이름표라서 물건 이름은 영어로 적어요.",
    task: '물건 수와 물건마다 이름·개수를 입력받아 "pencil 10개"처럼 보여 주고 마지막에 "물건 3가지"를 보여 주세요. 입력 예는 3, pencil, 10, eraser, 5, note, 3이에요.',
    hints: ["stock = struct(); 로 시작하고 for 안에서 name = input('이름: ', 's'); stock.(name) = input('개수: ');", "for k = fieldnames(stock)' 로 줄마다 출력해요.", "fprintf('물건 %d가지\\n', numel(fieldnames(stock)))"],
    starter: L('% 가게 재고 관리 1단계: 물건과 개수를 구조체에 담아 보세요', ''),
    solution: L("n = input('물건 수: ');", 'stock = struct();', 'for i = 1:n', "    name = input('이름: ', 's');", "    stock.(name) = input('개수: ');", 'end', "for k = fieldnames(stock)'", '    name = char(k);', "    fprintf('%s %d개\\n', name, stock.(name))", 'end', "fprintf('물건 %d가지\\n', numel(fieldnames(stock)))"),
    cases: [{ stdin: ['3', 'pencil', '10', 'eraser', '5', 'note', '3'], expected: '물건 수: 3\n이름: pencil\n개수: 10\n이름: eraser\n개수: 5\n이름: note\n개수: 3\npencil 10개\neraser 5개\nnote 3개\n물건 3가지' }],
    note: '구조체.(입력받은 이름) — 입력을 이름표로'
  },
  {
    id: 'm-p-11', unit: 'p', kind: 'write', title: '가게 재고 관리 ② 팔고 채우기', time: 12,
    lead: '2단계에서는 명령을 받아 재고를 바꿔요. 명령 번호 1은 팔기, 2는 채우기예요. 가진 것보다 많이 팔 수는 없어요.',
    task: '처음 재고는 pencil 10, eraser 5, note 3이에요. 명령 수, 그리고 명령마다 번호·물건·개수를 받아 처리하고 마지막에 재고를 보여 주세요. 모자라면 "note 재고가 모자라요"를 보여 주고 그 명령은 건너뛰어요. 입력 예는 3 / 1, pencil, 3 / 1, note, 5 / 2, note, 5예요.',
    hints: ["cmd = input('명령 번호: '); name = input('물건: ', 's'); num = input('개수: ');", 'cmd == 1 이면 stock.(name) < num 인지 먼저 보고, 아니면 빼요. cmd == 2 면 더해요.', "if cmd == 1\n    if stock.(name) < num\n        fprintf('%s 재고가 모자라요\\n', name)\n    else\n        stock.(name) = stock.(name) - num;\n    end\nelseif cmd == 2\n    stock.(name) = stock.(name) + num;\nend"],
    starter: L('stock.pencil = 10;', 'stock.eraser = 5;', 'stock.note = 3;', '', '% 가게 재고 관리 2단계: 팔기(1)·채우기(2) 명령을 처리해 보세요', ''),
    solution: L('stock.pencil = 10;', 'stock.eraser = 5;', 'stock.note = 3;', "n = input('명령 수: ');", 'for i = 1:n', "    cmd = input('명령 번호: ');", "    name = input('물건: ', 's');", "    num = input('개수: ');", '    if cmd == 1', '        if stock.(name) < num', "            fprintf('%s 재고가 모자라요\\n', name)", '        else', '            stock.(name) = stock.(name) - num;', '        end', '    elseif cmd == 2', '        stock.(name) = stock.(name) + num;', '    end', 'end', "for k = fieldnames(stock)'", '    name = char(k);', "    fprintf('%s %d개\\n', name, stock.(name))", 'end'),
    cases: [{ stdin: ['3', '1', 'pencil', '3', '1', 'note', '5', '2', 'note', '5'], expected: '명령 수: 3\n명령 번호: 1\n물건: pencil\n개수: 3\n명령 번호: 1\n물건: note\n개수: 5\nnote 재고가 모자라요\n명령 번호: 2\n물건: note\n개수: 5\npencil 7개\neraser 5개\nnote 8개' }],
    note: '명령마다 조건으로 갈라 처리해요.'
  },
  {
    id: 'm-p-12', unit: 'p', kind: 'write', title: '가게 재고 관리 ③ 모자란 물건 알림 보고서', time: 12,
    lead: '마지막 단계예요. 2단계에 이어 보고서 머리줄을 붙이고, 3개보다 적게 남은 물건을 모아 "채워야 할 물건"으로 알려 줘요. 이것까지 끝내면 100개 실습을 모두 마친 거예요!',
    task: "명령을 처리한 뒤 아래 모양으로 보여 주세요(남은 게 3개보다 적으면 채워야 할 물건). 없으면 \"채워야 할 물건 없음\"이에요. 입력 예는 2 / 1, pencil, 3 / 1, eraser, 4예요.\n=== 재고 보고서 ===\npencil 7개\neraser 1개\nnote 3개\n채워야 할 물건: eraser",
    hints: ["2단계 코드 뒤에 disp('=== 재고 보고서 ===') 를 넣고 재고를 출력해요.", "low = ''; 에 개수가 3보다 적은 이름을 단어 퀴즈의 wrong처럼 이어 붙여요.", "if isempty(low)\n    disp('채워야 할 물건 없음')\nelse\n    fprintf('채워야 할 물건: %s\\n', low)\nend"],
    starter: L('stock.pencil = 10;', 'stock.eraser = 5;', 'stock.note = 3;', "n = input('명령 수: ');", 'for i = 1:n', "    cmd = input('명령 번호: ');", "    name = input('물건: ', 's');", "    num = input('개수: ');", '    if cmd == 1', '        if stock.(name) < num', "            fprintf('%s 재고가 모자라요\\n', name)", '        else', '            stock.(name) = stock.(name) - num;', '        end', '    elseif cmd == 2', '        stock.(name) = stock.(name) + num;', '    end', 'end', '', '% 가게 재고 관리 3단계: 보고서와 모자란 물건 알림을 만들어 보세요', ''),
    solution: L('stock.pencil = 10;', 'stock.eraser = 5;', 'stock.note = 3;', "n = input('명령 수: ');", 'for i = 1:n', "    cmd = input('명령 번호: ');", "    name = input('물건: ', 's');", "    num = input('개수: ');", '    if cmd == 1', '        if stock.(name) < num', "            fprintf('%s 재고가 모자라요\\n', name)", '        else', '            stock.(name) = stock.(name) - num;', '        end', '    elseif cmd == 2', '        stock.(name) = stock.(name) + num;', '    end', 'end', "disp('=== 재고 보고서 ===')", "low = '';", "for k = fieldnames(stock)'", '    name = char(k);', "    fprintf('%s %d개\\n', name, stock.(name))", '    if stock.(name) < 3', '        if isempty(low)', '            low = name;', '        else', "            low = [low ', ' name];", '        end', '    end', 'end', 'if isempty(low)', "    disp('채워야 할 물건 없음')", 'else', "    fprintf('채워야 할 물건: %s\\n', low)", 'end'),
    cases: [{ stdin: ['2', '1', 'pencil', '3', '1', 'eraser', '4'], expected: '명령 수: 2\n명령 번호: 1\n물건: pencil\n개수: 3\n명령 번호: 1\n물건: eraser\n개수: 4\n=== 재고 보고서 ===\npencil 7개\neraser 1개\nnote 3개\n채워야 할 물건: eraser' }],
    note: '축하해요! 100개 실습을 모두 마쳤어요. 학교에 MATLAB이 있다면 코드 저장으로 .m 파일을 받아 직접 돌려 보세요.'
  }
];
