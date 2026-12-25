// MATLAB 오류·용어 사전(C-5) — 오류 40칸(errors)과 「결과가 이상해요」 20칸(odd).
// 모양은 ./index.js 맨 위 주석, 검사 규칙은 ../dict-check.js. 확인: node tools/check-dict.mjs m (형식만)
// 이 사이트에는 MATLAB 실행기가 없어서 err·out·badOut 은 최근 MATLAB(R2023 이후)이 보여 주는 모양 그대로 손으로 적었다.
// 수를 보여 줄 때는 칸 맞춤 공백이 애매한 자동 표시·disp 대신 되도록 fprintf 를 쓴다.
// match 는 오류 원문을 알아보는 정규식 글이다(여러 칸이 맞으면 match 가 가장 긴 칸). 원문으로 구별이 안 되는 칸은 비워 둔다.
export const errors = [
  // ── 이름 ──
  {
    id: 'e-name-typo', cat: '이름', k: '변수 이름의 철자가 틀렸어요', s: "Unrecognized function or variable '…'.",
    match: "Unrecognized function or variable '",
    easy: 'MATLAB이 모르는 이름을 썼어요. 대부분 철자를 틀렸거나 대문자·소문자가 달라요.',
    why: 'total 을 totl 로, score 를 Score 로 쓰는 것처럼 한 글자만 달라도 MATLAB에게는 전혀 다른 이름이에요. 오류에 나온 이름을 위에서 만든 이름과 한 글자씩 비교해 보세요.',
    bad: "total = 10;\nfprintf('%d\\n', totl)",
    err: "Unrecognized function or variable 'totl'.",
    good: "total = 10;\nfprintf('%d\\n', total)",
    out: '10', see: ['t-variable', 't-case', 't-runtimeerr', 'e-name-quote'], unit: 'u2'
  },
  {
    id: 'e-name-quote', cat: '이름', k: '글자에 따옴표가 빠졌어요', s: "Unrecognized function or variable 'hello'.",
    easy: '글자로 보여 주려던 낱말에 따옴표를 안 붙여서, MATLAB이 그 낱말을 변수나 함수 이름으로 알았어요.',
    why: '따옴표가 없으면 MATLAB은 그 낱말을 「상자 이름」이나 「함수 이름」으로 보고 찾아요. 그런 것이 없으니 오류가 나요. 화면에 그대로 보여 줄 글자는 작은따옴표로 감싸세요.',
    bad: 'disp(hello)',
    err: "Unrecognized function or variable 'hello'.",
    good: "disp('hello')",
    out: 'hello', see: ['t-str', 't-variable', 'e-name-typo'], unit: 'u1'
  },
  {
    id: 'e-name-before', cat: '이름', k: '변수를 만들기 전에 썼어요', s: "Unrecognized function or variable 'price'.",
    easy: '변수를 만드는 줄보다 그 변수를 쓰는 줄이 먼저 나왔어요.',
    why: 'MATLAB은 위에서 아래로 한 줄씩 실행해요. 아래쪽에서 만들 상자를 위쪽에서 먼저 쓰면 그때는 아직 상자가 없어요. 만드는 줄을 위로 올리세요.',
    bad: "fprintf('%d\\n', price * 2)\nprice = 500;",
    err: "Unrecognized function or variable 'price'.",
    good: "price = 500;\nfprintf('%d\\n', price * 2)",
    out: '1000', see: ['t-variable', 't-assign', 't-run'], unit: 'u2'
  },
  {
    id: 'e-other-lang', cat: '이름', k: '다른 언어의 함수 이름을 썼어요', s: "Unrecognized function or variable 'len'.",
    match: "Unrecognized function or variable '(len|printf|println|puts|elif)'",
    easy: 'Python·C 같은 다른 언어에서 쓰던 함수 이름을 MATLAB에 그대로 썼어요.',
    why: '언어마다 같은 일을 하는 함수의 이름이 달라요. 개수는 Python의 len 대신 length(또는 numel), 출력은 printf 대신 fprintf 예요. 오류에 나온 이름이 MATLAB에도 있는 이름인지 확인하세요.',
    bad: "t = [3 5 8];\nfprintf('%d\\n', len(t))",
    err: "Unrecognized function or variable 'len'.",
    good: "t = [3 5 8];\nfprintf('%d\\n', length(t))",
    out: '3', see: ['t-function', 't-runtimeerr', 'e-name-typo'], unit: 'u5'
  },
  {
    id: 'e-scope', cat: '이름', k: '함수 안에서 바깥 변수를 썼어요', s: "Unrecognized function or variable 'rate'.",
    easy: '함수 바깥(스크립트)에서 만든 변수를 함수 안에서 바로 쓰려 했어요.',
    why: 'MATLAB 함수는 자기만의 방을 따로 가져요. 바깥에서 만든 rate 는 함수 방 안에서는 보이지 않아요. 함수가 써야 할 값은 매개변수로 넣어 주세요.',
    bad: "rate = 0.1;\nfprintf('%g\\n', price(1000))\n\nfunction p = price(x)\n    p = x * (1 - rate);\nend",
    err: "Unrecognized function or variable 'rate'.",
    good: "rate = 0.1;\nfprintf('%g\\n', price(1000, rate))\n\nfunction p = price(x, rate)\n    p = x * (1 - rate);\nend",
    out: '900', see: ['t-local', 't-param', 't-function'], unit: 'u6'
  },

  // ── 칸 번호 ──
  {
    id: 'e-index-over', cat: '칸 번호', k: '묶음에 없는 칸을 꺼냈어요', s: 'Index exceeds the number of array elements.',
    match: 'Index exceeds the number of array elements',
    easy: '묶음(행렬)에 들어 있는 칸 수보다 큰 번호의 칸을 꺼내려 했어요.',
    why: 'MATLAB의 칸 번호는 1부터 세서, 값이 3개면 번호는 1, 2, 3 뿐이에요. 반복을 칸 수보다 크게 돌리면 자주 생겨요. 반복 끝을 length(묶음) 으로 쓰면 안전해요.',
    bad: "t = [3 5 8];\nfor i = 1:4\n    fprintf('%d\\n', t(i))\nend",
    err: 'Index exceeds the number of array elements. Index must not exceed 3.',
    good: "t = [3 5 8];\nfor i = 1:length(t)\n    fprintf('%d\\n', t(i))\nend",
    out: '3\n5\n8', see: ['t-index', 't-boundary', 't-for'], unit: 'u5'
  },
  {
    id: 'e-index-zero', cat: '칸 번호', k: '0번 칸을 꺼냈어요', s: 'Array indices must be positive integers or logical values.',
    match: 'Array indices must be positive integers or logical values',
    easy: '칸 번호에 0을 넣었어요. MATLAB의 칸 번호는 1부터 시작해요.',
    why: 'Python·C는 첫 칸이 0번이지만 MATLAB은 첫 칸이 1번이에요. 그래서 t(0) 은 없는 칸이에요. 첫 칸은 t(1), 마지막 칸은 t(end) 로 꺼내세요.',
    bad: "t = [3 5 8];\nfprintf('%d\\n', t(0))",
    err: 'Array indices must be positive integers or logical values.',
    good: "t = [3 5 8];\nfprintf('%d\\n', t(1))",
    out: '3', see: ['t-index', 't-boundary', 'o-index-one'], unit: 'u5'
  },
  {
    id: 'e-index-frac', cat: '칸 번호', k: '칸 번호가 소수가 됐어요', s: 'Array indices must be positive integers or logical values.',
    easy: '계산해서 만든 칸 번호가 2.5 처럼 소수가 되었어요. 칸 번호는 1, 2, 3 같은 자연수여야 해요.',
    why: '가운데 칸을 꺼내려고 t(n / 2) 처럼 쓰면, n 이 홀수일 때 번호가 소수가 돼요. round·floor·ceil 로 번호를 자연수로 만든 뒤 꺼내세요.',
    bad: "t = [4 7 9 2 6];\nn = length(t);\nfprintf('%d\\n', t(n / 2))",
    err: 'Array indices must be positive integers or logical values.',
    good: "t = [4 7 9 2 6];\nn = length(t);\nfprintf('%d\\n', t(ceil(n / 2)))",
    out: '9', see: ['t-index', 't-arith', 'e-index-zero'], unit: 'u5'
  },
  {
    id: 'e-index-2d', cat: '칸 번호', k: '표에 없는 줄을 꺼냈어요', s: 'Index in position 1 exceeds array bounds. Index must not exceed 2.',
    match: 'Index in position \\d+ exceeds array bounds',
    easy: '표(2차원 행렬)에 없는 줄 번호나 칸 번호를 썼어요.',
    why: 'A(줄, 칸) 에서 앞 번호는 줄, 뒤 번호는 칸이에요. 「position 1」은 앞 번호(줄)가, 「position 2」는 뒤 번호(칸)가 너무 크다는 뜻이에요. 뒷문장 「Index must not exceed 2」는 「번호는 2를 넘을 수 없어요」라는 뜻이에요. size(A) 로 표의 크기를 먼저 확인하세요.',
    bad: "A = [1 2; 3 4];\nfprintf('%d\\n', A(3, 1))",
    err: 'Index in position 1 exceeds array bounds. Index must not exceed 2.',
    good: "A = [1 2; 3 4];\nfprintf('%d\\n', A(2, 1))",
    out: '3', see: ['t-index', 't-boundary', 'e-index-over'], unit: 'u9'
  },
  {
    id: 'e-string-index', cat: '칸 번호', k: '큰따옴표 글자에서 한 글자를 꺼냈어요', s: 'Index must not exceed 1.',
    easy: '큰따옴표(" ")로 만든 글자에서 둘째 글자를 꺼내려 했는데, 칸이 하나뿐이라고 나와요.',
    why: '큰따옴표 글자(string)는 문장 전체가 한 칸에 통째로 들어가요. 그래서 s(2) 는 없는 칸이에요. 글자 하나하나를 꺼내려면 작은따옴표 글자(char)를 쓰거나 char(s) 로 바꾸세요.',
    bad: "s = \"hello\";\ndisp(s(2))",
    err: 'Index exceeds the number of array elements. Index must not exceed 1.',
    good: "s = 'hello';\ndisp(s(2))",
    out: 'e', see: ['t-str', 't-index', 'o-dq-length'], unit: 'u7'
  },
  {
    id: 'e-shadow', cat: '칸 번호', k: '함수 이름을 변수 이름으로 썼어요', s: 'Index exceeds the number of array elements. Index must not exceed 1.',
    match: 'appears to be both a function and a variable',
    easy: 'sum 이라는 변수를 만든 뒤 sum() 함수를 부르니, MATLAB이 함수 대신 변수의 칸을 꺼내려 했어요.',
    why: "sum = 0 처럼 함수 이름(sum·max·length·disp 등)을 변수 이름으로 쓰면, 그 뒤로 sum(…) 은 「sum 변수의 칸 꺼내기」가 돼요. MATLAB은 오류 아래에 「'sum' appears to be both a function and a variable」(sum 이 함수이기도 하고 변수이기도 해요)라는 안내를 함께 보여 주기도 해요. 변수 이름을 total 처럼 바꾸고, 이미 만들었다면 clear sum 으로 지우세요.",
    bad: "sum = 0;\nt = [1 2 3];\nfprintf('%d\\n', sum(t))",
    err: 'Index exceeds the number of array elements. Index must not exceed 1.',
    good: "total = 0;\nt = [1 2 3];\nfprintf('%d\\n', sum(t))",
    out: '6', see: ['t-variable', 't-function', 't-index'], unit: 'u5'
  },

  // ── 크기 맞추기 ──
  {
    id: 'e-sizes', cat: '크기 맞추기', k: '길이가 다른 묶음끼리 계산했어요', s: 'Arrays have incompatible sizes for this operation.',
    match: 'Arrays have incompatible sizes for this operation',
    easy: '칸 수가 서로 다른 두 묶음을 더하거나 비교했어요.',
    why: '묶음끼리 + - .* 를 하면 같은 자리의 칸끼리 짝지어 계산해요. 한쪽이 3칸, 다른 쪽이 2칸이면 짝이 맞지 않아요. 두 묶음의 length 가 같은지 확인하세요.',
    bad: "a = [1 2 3];\nb = [10 20];\nfprintf('%d %d %d\\n', a + b)",
    err: 'Arrays have incompatible sizes for this operation.',
    good: "a = [1 2 3];\nb = [10 20 30];\nfprintf('%d %d %d\\n', a + b)",
    out: '11 22 33', see: ['t-arith', 't-runtimeerr', 'e-mtimes'], unit: 'u5'
  },
  {
    id: 'e-strcmp-eq', cat: '크기 맞추기', k: '글자를 == 로 비교했어요', s: 'Arrays have incompatible sizes for this operation.',
    easy: '두 글자가 같은지 == 로 물어봤더니, 글자 수가 달라서 오류가 났어요.',
    why: '작은따옴표 글자는 글자 하나하나가 칸에 든 묶음이에요. == 는 칸끼리 짝지어 비교해서, 글자 수가 다르면 짝이 맞지 않아요. 글자가 같은지는 strcmp(가, 나) 로 물어보세요.',
    bad: "name = '민수';\nif name == '지은이'\n    disp('같아요')\nelse\n    disp('달라요')\nend",
    err: 'Arrays have incompatible sizes for this operation.',
    good: "name = '민수';\nif strcmp(name, '지은이')\n    disp('같아요')\nelse\n    disp('달라요')\nend",
    out: '달라요', see: ['t-str', 't-compare', 't-if'], unit: 'u7'
  },
  {
    id: 'e-mtimes', cat: '크기 맞추기', k: '칸끼리 곱하려면 .* 예요', s: 'Incorrect dimensions for matrix multiplication.',
    match: 'Incorrect dimensions for matrix multiplication',
    easy: '두 묶음을 칸끼리 곱하려 했는데 * 를 써서, MATLAB이 행렬 곱셈으로 알아들었어요.',
    why: 'MATLAB의 * 는 수학의 「행렬 곱셈」이에요. 같은 자리 칸끼리 곱하려면 점을 붙인 .* 를 써야 해요. 값이 하나인 수끼리는 * 를 써도 괜찮아요.',
    bad: "price = [1000 2000 3000];\nqty = [2 1 3];\ntotal = sum(price * qty);\nfprintf('%d\\n', total)",
    err: 'Incorrect dimensions for matrix multiplication.',
    good: "price = [1000 2000 3000];\nqty = [2 1 3];\ntotal = sum(price .* qty);\nfprintf('%d\\n', total)",
    out: '13000', see: ['t-arith', 'e-mpower', 'o-mtimes'], unit: 'u5'
  },
  {
    id: 'e-mpower', cat: '크기 맞추기', k: '칸마다 제곱하려면 .^ 예요', s: 'Incorrect dimensions for raising a matrix to a power.',
    match: 'Incorrect dimensions for raising a matrix to a power',
    easy: '묶음의 칸마다 제곱하려 했는데 ^ 를 써서, MATLAB이 행렬 거듭제곱으로 알아들었어요.',
    why: 'x^2 는 「x * x 행렬 곱셈」이라서 한 줄짜리 묶음에는 할 수 없어요. 칸마다 제곱하려면 점을 붙인 .^ 를 쓰세요. 나누기도 칸끼리는 ./ 예요.',
    bad: "x = [1 2 3];\ny = x^2;\nfprintf('%d %d %d\\n', y)",
    err: 'Incorrect dimensions for raising a matrix to a power.',
    good: "x = [1 2 3];\ny = x.^2;\nfprintf('%d %d %d\\n', y)",
    out: '1 4 9', see: ['t-arith', 'e-mtimes', 'o-power'], unit: 'u5'
  },
  {
    id: 'e-concat', cat: '크기 맞추기', k: '줄마다 칸 수가 달라요', s: 'Dimensions of arrays being concatenated are not consistent.',
    match: 'Dimensions of arrays being concatenated are not consistent',
    easy: '표를 만들 때 어떤 줄은 2칸, 어떤 줄은 1칸처럼 줄마다 칸 수가 달라요.',
    why: '대괄호 안의 세미콜론(;)은 「다음 줄」이에요. 표는 모든 줄의 칸 수가 같아야 네모 모양이 돼요. 빠진 값을 채우거나 0을 넣어 칸 수를 맞추세요.',
    bad: "A = [1 2; 3];\ndisp(size(A))",
    err: 'Dimensions of arrays being concatenated are not consistent.',
    good: "A = [1 2; 3 4];\nfprintf('%d %d\\n', size(A))",
    out: '2 2', see: ['t-syntaxerr', 't-index', 'e-charrows'], unit: 'u9'
  },
  {
    id: 'e-charrows', cat: '크기 맞추기', k: '길이가 다른 이름을 세로로 쌓았어요', s: 'Dimensions of arrays being concatenated are not consistent.',
    easy: "['민수'; '지은이'] 처럼 글자 수가 다른 이름들을 한 표에 줄줄이 넣으려 했어요.",
    why: '작은따옴표 글자는 글자 수만큼 칸이 있는 묶음이라, 세로로 쌓으면 줄마다 칸 수가 달라져요. 길이가 다른 이름 여러 개는 셀 묶음 {\'민수\', \'지은이\'} 에 담고 names{2} 처럼 꺼내세요.',
    bad: "names = ['민수'; '지은이'];\ndisp(names(2, :))",
    err: 'Dimensions of arrays being concatenated are not consistent.',
    good: "names = {'민수', '지은이'};\ndisp(names{2})",
    out: '지은이', see: ['t-str', 't-index', 'e-concat', 'e-cell-plus'], unit: 'u7'
  },
  {
    id: 'e-assign-count', cat: '크기 맞추기', k: '한 칸에 값 여러 개를 넣었어요', s: 'Unable to perform assignment because the left and right sides have a different number of elements.',
    match: 'left and right sides have a different number of elements',
    easy: '묶음의 칸 하나에 값 두 개짜리 묶음을 통째로 넣으려 했어요.',
    why: 't(1) 은 칸 하나라서 값도 하나만 들어가요. 값 여러 개를 넣으려면 t(1:2) 처럼 칸도 같은 수만큼 골라야 해요. 글자를 숫자 묶음 칸에 넣으려 할 때도 같은 오류가 나요.',
    bad: "t = zeros(1, 3);\nt(1) = [80 90];\nfprintf('%d ', t)",
    err: 'Unable to perform assignment because the left and right sides have a different number of elements.',
    good: "t = zeros(1, 3);\nt(1:2) = [80 90];\nfprintf('%d ', t)",
    out: '80 90 0', see: ['t-assign', 't-index', 'e-assign-size'], unit: 'u5'
  },
  {
    id: 'e-assign-size', cat: '크기 맞추기', k: '표의 한 줄에 칸 수가 다른 값을 넣었어요', s: 'Unable to perform assignment because the size of the left side is 1-by-2 and the size of the right side is 1-by-3.',
    match: 'Unable to perform assignment because the size of the left side is',
    easy: '2칸짜리 줄에 3칸짜리 값을 넣으려 했어요.',
    why: 'A(1, :) 은 「1번 줄 전체」예요. 표가 2칸이면 넣는 값도 2칸이어야 해요. 오류 속 1-by-2 는 「1줄 2칸」, 1-by-3 은 「1줄 3칸」이라는 뜻이니 두 크기를 맞추세요.',
    bad: "A = zeros(2, 2);\nA(1, :) = [1 2 3];\ndisp(A(1, 1))",
    err: 'Unable to perform assignment because the size of the left side is 1-by-2 and the size of the right side is 1-by-3.',
    good: "A = zeros(2, 3);\nA(1, :) = [1 2 3];\nfprintf('%d\\n', A(1, 3))",
    out: '3', see: ['t-assign', 't-index', 'e-assign-count'], unit: 'u9'
  },

  // ── 함수 ──
  {
    id: 'e-not-enough', cat: '함수', k: '함수에 줄 값이 모자라요', s: 'Not enough input arguments.',
    match: 'Not enough input arguments',
    easy: '함수가 받기로 한 값(매개변수)보다 적은 수의 값을 넣고 불렀어요.',
    why: 'function a = area(w, h) 처럼 두 값을 받기로 했으면 area(3, 4) 처럼 두 값을 모두 넣어야 해요. 값이 빠진 h 를 함수 안에서 쓰는 순간 오류가 나요.',
    bad: "fprintf('%d\\n', area(3))\n\nfunction a = area(w, h)\n    a = w * h;\nend",
    err: 'Not enough input arguments.',
    good: "fprintf('%d\\n', area(3, 4))\n\nfunction a = area(w, h)\n    a = w * h;\nend",
    out: '12', see: ['t-param', 't-arg', 't-function'], unit: 'u6'
  },
  {
    id: 'e-too-many', cat: '함수', k: '함수에 값을 너무 많이 줬어요', s: 'Too many input arguments.',
    match: 'Too many input arguments',
    easy: '함수가 받기로 한 값(매개변수)보다 많은 값을 넣고 불렀어요.',
    why: '함수를 부를 때 넣는 값의 수는 function 줄 괄호 안의 이름 수보다 많으면 안 돼요. 함수를 고쳐 매개변수를 줄였는데 부르는 곳은 그대로 두었을 때 자주 생겨요.',
    bad: "fprintf('%d\\n', area(3, 4, 5))\n\nfunction a = area(w, h)\n    a = w * h;\nend",
    err: 'Too many input arguments.',
    good: "fprintf('%d\\n', area(3, 4))\n\nfunction a = area(w, h)\n    a = w * h;\nend",
    out: '12', see: ['t-param', 't-arg', 't-function', 'e-disp-two'], unit: 'u6'
  },
  {
    id: 'e-disp-two', cat: '함수', k: 'disp 에 값을 두 개 넣었어요', s: 'Too many input arguments.',
    easy: "disp('나이:', age) 처럼 disp 괄호 안에 쉼표로 값 두 개를 넣었어요.",
    why: 'Python의 print 와 달리 disp 는 값을 하나만 받아요. 글자와 수를 함께 보이려면 [\'나이: \', num2str(age)] 처럼 하나로 이어 붙이거나, fprintf(\'나이: %d\\n\', age) 를 쓰세요.',
    bad: "age = 15;\ndisp('나이:', age)",
    err: 'Too many input arguments.',
    good: "age = 15;\ndisp(['나이: ', num2str(age)])",
    out: '나이: 15', see: ['t-output', 't-arg', 'o-char-num'], unit: 'u1'
  },
  {
    id: 'e-too-many-out', cat: '함수', k: '돌려주는 값이 없는 함수에서 값을 받았어요', s: 'Too many output arguments.',
    match: 'Too many output arguments',
    easy: '아무 값도 돌려주지 않는 함수의 결과를 변수에 담으려 했어요.',
    why: 'function hello() 처럼 = 앞에 돌려줄 변수가 없는 함수는 결과가 없어요. 그런데 x = hello() 처럼 받으려 하면 오류가 나요. 값이 필요하면 function g = hello() 처럼 돌려줄 변수를 적으세요.',
    bad: "x = hello();\n\nfunction hello()\n    disp('안녕')\nend",
    err: 'Too many output arguments.',
    good: "hello();\n\nfunction hello()\n    disp('안녕')\nend",
    out: '안녕', see: ['t-return', 't-function', 'e-out-not-set'], unit: 'u6'
  },
  {
    id: 'e-out-not-set', cat: '함수', k: '돌려줄 변수에 값을 안 넣었어요', s: 'Output argument "a" (and possibly others) not assigned a value …',
    match: 'Output argument ".+" \\(and possibly others\\) not assigned a value',
    easy: 'function a = area(w, h) 로 a 를 돌려준다고 해 놓고, 함수 안에서 a 에 값을 넣지 않았어요.',
    why: 'MATLAB 함수는 맨 앞에 적은 변수(여기서는 a)에 담긴 값을 돌려줘요. 다른 이름(b)에 넣거나 철자를 틀리면 돌려줄 값이 없어요. 함수 안에서 그 이름에 꼭 값을 넣으세요.',
    bad: "fprintf('%d\\n', area(3, 4))\n\nfunction a = area(w, h)\n    b = w * h;\nend",
    err: 'Output argument "a" (and possibly others) not assigned a value',
    good: "fprintf('%d\\n', area(3, 4))\n\nfunction a = area(w, h)\n    a = w * h;\nend",
    out: '12', see: ['t-return', 't-function', 't-variable'], unit: 'u6'
  },
  {
    id: 'e-func-place', cat: '함수', k: '함수를 스크립트 중간에 만들었어요', s: 'Function definitions in a script must appear at the end of the file.',
    match: 'Function definitions in a script must appear at the end of the file',
    easy: '스크립트 파일에서 function … end 묶음 아래에 다시 실행할 줄을 썼어요.',
    why: 'MATLAB 스크립트에서는 함수를 파일 맨 아래에 모아 둬야 해요. 실행할 줄은 모두 위쪽에, 함수는 모두 아래쪽에 두세요. 함수를 먼저 만들고 아래에서 부르는 Python 습관 때문에 자주 생겨요.',
    bad: "disp('넓이 계산')\n\nfunction a = area(w, h)\n    a = w * h;\nend\n\nfprintf('%d\\n', area(3, 4))",
    err: 'Function definitions in a script must appear at the end of the file.',
    good: "disp('넓이 계산')\nfprintf('%d\\n', area(3, 4))\n\nfunction a = area(w, h)\n    a = w * h;\nend",
    out: '넓이 계산\n12', see: ['t-function', 't-program', 't-syntaxerr'], unit: 'u6'
  },
  {
    id: 'e-recursion', cat: '함수', k: '재귀가 끝나지 않아요', s: 'Maximum recursion limit of 500 reached.',
    match: 'Maximum recursion limit of \\d+ reached',
    easy: '함수가 자기 자신을 끝없이 부르다가, MATLAB이 정한 깊이(500번)를 넘었어요.',
    why: '재귀 함수에는 「여기서 멈춰」 하는 끝 조건(if n <= 1 이면 1 돌려주기 같은 것)이 꼭 있어야 해요. 끝 조건이 없거나, n 이 끝 조건 쪽으로 줄지 않으면 생겨요.',
    bad: "fprintf('%d\\n', fact(5))\n\nfunction r = fact(n)\n    r = n * fact(n - 1);\nend",
    err: 'Maximum recursion limit of 500 reached.',
    good: "fprintf('%d\\n', fact(5))\n\nfunction r = fact(n)\n    if n <= 1\n        r = 1;\n    else\n        r = n * fact(n - 1);\n    end\nend",
    out: '120', see: ['t-recursion', 't-function', 't-return'], unit: 'u6'
  },

  // ── 구조체·셀 ──
  {
    id: 'e-field', cat: '구조체·셀', k: '구조체에 없는 이름표를 꺼냈어요', s: 'Unrecognized field name "Age".',
    match: 'Unrecognized field name "',
    easy: '구조체(이름표 자료)에 없는 이름표(필드)로 값을 꺼내려 했어요.',
    why: '구조체에는 넣어 둔 이름표로만 값을 꺼낼 수 있어요. age 와 Age 처럼 대문자·소문자가 달라도 다른 이름표예요. 있는지 모르겠으면 isfield(s, \'age\') 로 먼저 확인하세요.',
    bad: "s.name = '민수';\ns.age = 15;\nfprintf('%d\\n', s.Age)",
    err: 'Unrecognized field name "Age".',
    good: "s.name = '민수';\ns.age = 15;\nfprintf('%d\\n', s.age)",
    out: '15', see: ['t-case', 't-variable', 'e-dot-nonstruct'], unit: 'u11'
  },
  {
    id: 'e-dot-nonstruct', cat: '구조체·셀', k: '구조체가 아닌 값에 점(.)을 붙였어요', s: 'Dot indexing is not supported for variables of this type.',
    match: 'Dot indexing is not supported for variables of this type',
    easy: '보통 수가 든 변수 뒤에 점과 이름표(.math)를 붙여 값을 꺼내려 했어요.',
    why: '점(.) 뒤에 이름표를 붙이는 것은 구조체에만 돼요. 같은 이름의 변수에 먼저 수를 넣어 두면 그 변수는 구조체가 아니에요. 변수 이름을 바꾸거나 처음부터 score.math = 90 처럼 만드세요.',
    bad: "score = 90;\nfprintf('%d\\n', score.math)",
    err: 'Dot indexing is not supported for variables of this type.',
    good: "score.math = 90;\nfprintf('%d\\n', score.math)",
    out: '90', see: ['t-type', 't-variable', 'e-field'], unit: 'u11'
  },
  {
    id: 'e-cell-plus', cat: '구조체·셀', k: '셀을 ( ) 로 꺼내서 더했어요', s: "Operator '+' is not supported for operands of type 'cell'.",
    match: "Operator '.+' is not supported for operands of type 'cell'",
    easy: '셀 묶음 { } 에서 값을 ( ) 로 꺼냈더니, 수가 아니라 작은 셀 상자가 나와서 더할 수 없어요.',
    why: '셀 c 에서 c(1) 은 「값이 든 상자째」, c{1} 은 「상자 안의 값」이에요. 계산하려면 중괄호 { } 로 안의 값을 꺼내세요.',
    bad: "c = {80, 90};\ntotal = c(1) + c(2);\nfprintf('%d\\n', total)",
    err: "Operator '+' is not supported for operands of type 'cell'.",
    good: "c = {80, 90};\ntotal = c{1} + c{2};\nfprintf('%d\\n', total)",
    out: '170', see: ['t-index', 't-type', 'e-brace-nocell', 'e-cell-assign'], unit: 'u7'
  },
  {
    id: 'e-brace-nocell', cat: '구조체·셀', k: '보통 묶음에 { } 를 썼어요', s: 'Brace indexing is not supported for variables of this type.',
    match: 'Brace indexing is not supported for variables of this type',
    easy: '수가 든 보통 묶음 [ ] 에서 값을 중괄호 { } 로 꺼내려 했어요.',
    why: '중괄호로 꺼내기는 셀 { } 에만 돼요. 대괄호 [ ] 로 만든 보통 묶음은 둥근 괄호로 t(2) 처럼 꺼내세요.',
    bad: "t = [3 5 8];\nfprintf('%d\\n', t{2})",
    err: 'Brace indexing is not supported for variables of this type.',
    good: "t = [3 5 8];\nfprintf('%d\\n', t(2))",
    out: '5', see: ['t-index', 't-type', 'e-cell-plus'], unit: 'u5'
  },
  {
    id: 'e-cell-assign', cat: '구조체·셀', k: '셀 상자째 수 묶음에 넣었어요', s: "Unable to perform assignment because value of type 'cell' is not convertible to 'double'.",
    match: "Conversion to double from cell is not possible|value of type 'cell' is not convertible to 'double'",
    easy: '수 묶음의 칸에 셀에서 ( ) 로 꺼낸 「상자째」를 넣으려 했어요.',
    why: 'zeros 로 만든 묶음에는 수만 들어가요. data(1) 은 셀 상자라서 수 칸에 넣을 수 없어요. data{1} 처럼 중괄호로 안의 수를 꺼내 넣으세요. 옛 MATLAB 판에서는 같은 잘못을 「Conversion to double from cell is not possible.」로 보여 줘요.',
    bad: "data = {80, 90, 70};\nscores = zeros(1, 3);\nscores(1) = data(1);\nfprintf('%d\\n', scores(1))",
    err: "Unable to perform assignment because value of type 'cell' is not convertible to 'double'.",
    good: "data = {80, 90, 70};\nscores = zeros(1, 3);\nscores(1) = data{1};\nfprintf('%d\\n', scores(1))",
    out: '80', see: ['t-type', 't-assign', 'e-cell-plus'], unit: 'u7'
  },

  // ── 문법 ──
  {
    id: 'e-bracket-index', cat: '문법', k: '칸을 [ ] 로 꺼냈어요', s: 'Invalid expression. When calling a function or indexing a variable, use parentheses. …',
    match: 'When calling a function or indexing a variable, use parentheses',
    easy: 'Python·C처럼 t[2] 로 칸을 꺼내려 했어요. MATLAB은 칸을 둥근 괄호로 꺼내요.',
    why: 'MATLAB에서 대괄호 [ ] 는 묶음을 「만들 때」만 써요. 칸을 꺼내거나 함수를 부를 때는 둥근 괄호 t(2) 예요. 괄호 짝이 안 맞을 때도 같은 오류가 나요.',
    bad: "t = [3 5 8];\nfprintf('%d\\n', t[2])",
    err: 'When calling a function or indexing a variable, use parentheses.',
    good: "t = [3 5 8];\nfprintf('%d\\n', t(2))",
    out: '5', see: ['t-index', 't-syntaxerr', 'e-brace-nocell'], unit: 'u5'
  },
  {
    id: 'e-quote', cat: '문법', k: '작은따옴표를 안 닫았어요', s: 'Character vector is not terminated properly.',
    match: 'Character vector is not terminated properly',
    easy: '글자를 여는 작은따옴표는 있는데 닫는 작은따옴표가 없어요.',
    why: "작은따옴표 글자는 ' 로 열고 ' 로 닫아야 해요. 끝 따옴표를 빼먹으면 MATLAB은 글자가 어디서 끝나는지 몰라요. 글자 안에 ' 자체를 넣고 싶으면 '' 처럼 두 번 쓰세요.",
    bad: "disp('안녕하세요)",
    err: 'Character vector is not terminated properly.',
    good: "disp('안녕하세요')",
    out: '안녕하세요', see: ['t-str', 't-syntaxerr', 'e-dquote'], unit: 'u1'
  },
  {
    id: 'e-dquote', cat: '문법', k: '큰따옴표를 안 닫았어요', s: 'String is not terminated properly.',
    match: 'String is not terminated properly',
    easy: '글자를 여는 큰따옴표는 있는데 닫는 큰따옴표가 없어요.',
    why: '큰따옴표 글자(string)도 " 로 열고 " 로 닫아야 해요. 여는 쪽은 " 닫는 쪽은 \' 처럼 서로 다른 따옴표를 써도 이 오류가 나요.',
    bad: "disp(\"안녕하세요')",
    err: 'String is not terminated properly.',
    good: "disp(\"안녕하세요\")",
    out: '안녕하세요', see: ['t-str', 't-syntaxerr', 'e-quote'], unit: 'u1'
  },
  {
    id: 'e-kquote', cat: '문법', k: '둥근 따옴표(‘ ’)를 썼어요', s: 'Invalid text character.',
    match: 'Invalid text character',
    easy: "코드에는 곧은 따옴표 ' 를 써야 하는데, 둥근 따옴표 ‘ ’ 가 들어갔어요.",
    why: '한글 워드나 메신저, 인터넷 글에서 코드를 복사해 오면 따옴표가 둥근 모양으로 바뀌어 있을 때가 많아요. 눈으로는 비슷해 보여도 MATLAB에게는 모르는 글자예요. 따옴표를 키보드로 다시 치세요.',
    bad: 'disp(‘안녕’)',
    err: 'Invalid text character.',
    good: "disp('안녕')",
    out: '안녕', see: ['t-str', 't-syntaxerr', 'e-quote'], unit: 'u1'
  },
  {
    id: 'e-implicit-mul', cat: '문법', k: '곱하기 기호 * 를 빼먹었어요', s: 'Invalid expression. Check for missing multiplication operator …',
    match: 'Check for missing multiplication operator',
    easy: '수학 시간처럼 2x 라고 썼어요. MATLAB에서는 2 * x 처럼 곱하기 기호를 꼭 써야 해요.',
    why: '수학에서는 2x, 3(x+1) 처럼 곱하기를 생략하지만 MATLAB은 * 가 없으면 무슨 뜻인지 몰라요. 수와 변수, 수와 괄호 사이에 * 를 넣으세요.',
    bad: "x = 3;\ny = 2x + 1;\nfprintf('%d\\n', y)",
    err: 'Check for missing multiplication operator',
    good: "x = 3;\ny = 2 * x + 1;\nfprintf('%d\\n', y)",
    out: '7', see: ['t-arith', 't-syntaxerr', 'e-mtimes'], unit: 'u2'
  },
  {
    id: 'e-eq', cat: '문법', k: '= 와 == 를 헷갈렸어요', s: "Incorrect use of '=' operator.",
    match: "Incorrect use of '=' operator",
    easy: '같은지 물어볼 때는 == (두 개)를 써야 하는데 = (한 개)를 썼어요.',
    why: '= 하나는 「상자에 값을 넣어라」(대입), == 두 개는 「둘이 같니?」(비교)예요. 수학 시간 습관대로 if 안에 = 하나만 쓰기 쉬워요.',
    bad: "answer = 7;\nif answer = 7\n    disp('정답!')\nend",
    err: "Incorrect use of '=' operator.",
    good: "answer = 7;\nif answer == 7\n    disp('정답!')\nend",
    out: '정답!', see: ['t-assign', 't-compare', 't-if'], unit: 'u3'
  },
  {
    id: 'e-end-missing', cat: '문법', k: 'end 가 빠졌어요', s: 'At least one END is missing …',
    match: 'At least one END is missing',
    easy: 'if·for·while·function 묶음을 닫는 end 가 빠졌어요.',
    why: 'MATLAB은 들여쓰기가 아니라 end 로 묶음의 끝을 알아요. if 안에 for 를 넣는 것처럼 묶음이 겹치면 end 도 그 수만큼 필요해요. 들여쓰기를 맞춰 두면 빠진 end 를 찾기 쉬워요.',
    bad: "for i = 1:3\n    if mod(i, 2) == 1\n        fprintf('%d\\n', i)\n    end",
    err: 'At least one END is missing',
    good: "for i = 1:3\n    if mod(i, 2) == 1\n        fprintf('%d\\n', i)\n    end\nend",
    out: '1\n3', see: ['t-block', 't-nested', 't-syntaxerr'], unit: 'u4'
  },

  // ── 조건 ──
  {
    id: 'e-andand', cat: '조건', k: '묶음에 && 를 썼어요', s: 'Operands to the logical AND (&&) and OR (||) operators must be convertible to logical scalar values.',
    match: 'must be convertible to logical scalar values',
    easy: '&& 나 || 양쪽에 참·거짓 하나가 아니라 묶음(여러 칸)이 들어갔어요.',
    why: '&& 와 || 는 참·거짓 하나끼리만 이어요. t > 2 는 칸마다 참·거짓이 든 묶음이라 쓸 수 없어요. 칸끼리 이으려면 & 와 | 를 쓰고, 「모두」면 all(…), 「하나라도」면 any(…) 로 하나로 줄이세요.',
    bad: "t = [3 5 8];\nif t > 2 && t < 10\n    disp('모두 범위 안')\nend",
    err: 'must be convertible to logical scalar values',
    good: "t = [3 5 8];\nif all(t > 2 & t < 10)\n    disp('모두 범위 안')\nend",
    out: '모두 범위 안', see: ['t-logic', 't-if', 't-compare', 'o-if-vector'], unit: 'u5'
  },

  // ── 실행 ──
  {
    id: 'e-infinite', cat: '실행', k: '실행을 멈췄어요: 반복이 끝나지 않아요', s: 'Operation terminated by user …',
    match: 'Operation terminated by user',
    norun: '끝없이 도는 코드라 진짜로 돌리면 끝나지 않아요. MATLAB에서는 Ctrl+C 를 눌러야 멈춰요.',
    easy: 'while 반복이 끝나지 않아서 Ctrl+C 로 멈췄어요.',
    why: 'while 조건이 언젠가 거짓이 되어야 반복이 끝나요. 반복 안에서 n = n + 1 처럼 값을 바꾸는 줄을 빼먹으면 조건이 영원히 참이라 끝없이 돌아요.',
    bad: "n = 1;\nwhile n <= 3\n    fprintf('%d\\n', n)\nend",
    err: 'Operation terminated by user',
    good: "n = 1;\nwhile n <= 3\n    fprintf('%d\\n', n)\n    n = n + 1;\nend",
    out: '1\n2\n3', see: ['t-while', 't-infinite', 't-loop'], unit: 'u4'
  }
];

export const odd = [
  {
    id: 'o-semicolon', cat: '출력', k: '안 보여 주려던 값이 튀어나와요', s: '줄 끝에 ; 가 빠지면 a = 3 이 보여요',
    easy: '마지막 결과만 보여 주려 했는데, 중간에 만든 변수 a 의 값까지 「a =」 와 함께 보여요.',
    why: 'MATLAB은 줄 끝에 세미콜론(;)이 없으면 그 줄의 결과를 화면에 보여 줘요. 계산만 하고 보이지 않게 하려면 줄 끝에 ; 를 붙이세요. 거꾸로 중간값을 확인할 때는 일부러 빼도 좋아요.',
    bad: "a = 3\nb = a * 2;\nfprintf('%d\\n', b)",
    badOut: 'a =\n\n     3\n\n6',
    good: "a = 3;\nb = a * 2;\nfprintf('%d\\n', b)",
    out: '6', see: ['t-output', 't-assign', 't-debug'], unit: 'u1'
  },
  {
    id: 'o-index-one', cat: '묶음', k: '두 번째 값을 꺼냈는데 첫 번째 값이 나와요', s: 't(1) 은 첫째 칸',
    easy: '두 번째 값 20 을 꺼내려고 t(1) 을 썼더니 10 이 나와요.',
    why: 'Python·C는 0번부터 세지만 MATLAB은 1번부터 세요. 그래서 t(1) 이 첫째, t(2) 가 둘째 칸이에요. 「몇 번째」를 그대로 번호로 쓰면 돼요.',
    bad: "t = [10 20 30];\nfprintf('%d\\n', t(1))",
    badOut: '10',
    good: "t = [10 20 30];\nfprintf('%d\\n', t(2))",
    out: '20', see: ['t-index', 't-boundary', 'e-index-zero'], unit: 'u5'
  },
  {
    id: 'o-column', cat: '묶음', k: '가로로 보여 주려 했는데 세로로 나와요', s: '[1; 2; 3] 은 세로 묶음이에요',
    easy: '1 2 3 을 한 줄에 보여 주려 했는데 한 줄에 하나씩 세로로 나와요.',
    why: '대괄호 안에서 띄어쓰기(또는 쉼표)는 「옆 칸」, 세미콜론은 「다음 줄」이에요. [1; 2; 3] 은 세로 묶음이에요. 가로로 만들려면 [1 2 3] 으로 쓰거나, 작은따옴표 \' 를 붙여 v\' 처럼 가로세로를 뒤집으세요(전치).',
    bad: 'v = [1; 2; 3];\ndisp(v)',
    badOut: '     1\n     2\n     3',
    good: "v = [1; 2; 3];\ndisp(v')",
    out: '     1     2     3', see: ['t-index', 't-output'], unit: 'u5'
  },
  {
    id: 'o-mtimes', cat: '계산', k: '칸끼리 곱했는데 엉뚱한 수가 나와요(* 와 .*)', s: 'A * B 는 행렬 곱셈',
    easy: '두 표의 같은 자리 수끼리 곱하려 했는데, 5 12 21 32 가 아니라 19 22 43 50 이 나와요.',
    why: '* 는 수학의 행렬 곱셈이라 「줄 × 칸」을 곱해 더해요(1×5 + 2×7 = 19). 두 표가 둘 다 2×2 라서 오류 없이 계산되니 더 헷갈려요. 같은 자리끼리 곱하려면 .* 를 쓰세요.',
    bad: 'A = [1 2; 3 4];\nB = [5 6; 7 8];\ndisp(A * B)',
    badOut: '    19    22\n    43    50',
    good: 'A = [1 2; 3 4];\nB = [5 6; 7 8];\ndisp(A .* B)',
    out: '     5    12\n    21    32', see: ['t-arith', 'e-mtimes', 't-logicerr'], unit: 'u9'
  },
  {
    id: 'o-power', cat: '계산', k: '칸마다 제곱했는데 엉뚱한 수가 나와요(^ 와 .^)', s: 'A^2 = A * A',
    easy: '표의 칸마다 제곱하려 했는데 4 1 1 4 가 아니라 5 4 4 5 가 나와요.',
    why: 'A^2 는 A * A 행렬 곱셈이에요. 네모난 표(줄 수 = 칸 수)는 오류 없이 계산되니 결과를 보고서야 알아요. 칸마다 제곱하려면 .^ 를 쓰세요.',
    bad: 'A = [2 1; 1 2];\ndisp(A^2)',
    badOut: '     5     4\n     4     5',
    good: 'A = [2 1; 1 2];\ndisp(A.^2)',
    out: '     4     1\n     1     4', see: ['t-arith', 'e-mpower', 'o-mtimes'], unit: 'u9'
  },
  {
    id: 'o-char-num', cat: '글자', k: '점수 65 가 A 로 나와요', s: "['점수: ' 65] → 점수: A",
    easy: '글자와 점수를 대괄호로 이어 붙였더니 65 대신 A 가 나와요.',
    why: '작은따옴표 글자와 수를 [ ] 로 이으면, MATLAB은 수를 글자 번호(문자 코드)로 보고 그 번호의 글자로 바꿔요. 65번 글자가 A 예요. 수는 num2str(수) 로 글자로 바꾼 뒤 이으세요.',
    bad: "score = 65;\ndisp(['점수: ' score])",
    badOut: '점수: A',
    good: "score = 65;\ndisp(['점수: ' num2str(score)])",
    out: '점수: 65', see: ['t-str', 't-type', 'e-disp-two'], unit: 'u7'
  },
  {
    id: 'o-char-plus', cat: '글자', k: "'3' + 1 이 52 예요", s: "'3' + 1 → 52",
    easy: "글자 '3' 에 1을 더했는데 4 가 아니라 52 가 나와요.",
    why: "작은따옴표 글자 '3' 은 수 3 이 아니라 글자 번호 51 로 계산돼요. 그래서 51 + 1 = 52 예요. input(…, 's') 로 받은 글자도 마찬가지예요. str2double 로 수로 바꾼 뒤 계산하세요.",
    bad: "x = '3';\nfprintf('%d\\n', x + 1)",
    badOut: '52',
    good: "x = '3';\nfprintf('%d\\n', str2double(x) + 1)",
    out: '4', see: ['t-str', 't-type', 't-input'], unit: 'u7'
  },
  {
    id: 'o-dq-length', cat: '글자', k: '"hello" 의 길이가 1 이에요', s: 'length("hello") → 1',
    easy: '"hello" 가 몇 글자인지 length 로 셌는데 5 가 아니라 1 이 나와요.',
    why: '큰따옴표 글자(string)는 문장 전체가 한 칸에 들어가서 length 는 「칸 1개」라고 해요. 글자 수는 strlength("hello") 로 세거나, 작은따옴표 글자 \'hello\' 에 length 를 쓰세요.',
    bad: "fprintf('%d\\n', length(\"hello\"))",
    badOut: '1',
    good: "fprintf('%d\\n', strlength(\"hello\"))",
    out: '5', see: ['t-str', 't-type', 'e-string-index'], unit: 'u7'
  },
  {
    id: 'o-strcat-space', cat: '글자', k: 'strcat 으로 이었더니 띄어쓰기가 사라져요', s: "strcat('안녕 ', '친구') → 안녕친구",
    easy: "'안녕 ' 뒤에 빈칸을 넣고 이었는데 「안녕친구」로 붙어 나와요.",
    why: 'strcat 은 작은따옴표 글자 끝의 빈칸을 지우고 이어요. 빈칸을 살리려면 대괄호로 [\'안녕 \', \'친구\'] 처럼 이으세요.',
    bad: "disp(strcat('안녕 ', '친구'))",
    badOut: '안녕친구',
    good: "disp(['안녕 ', '친구'])",
    out: '안녕 친구', see: ['t-str', 't-output'], unit: 'u7'
  },
  {
    id: 'o-float', cat: '수', k: '0.1 + 0.2 가 0.3 과 같지 않대요', s: '0.1 + 0.2 == 0.3 → 0(거짓)',
    easy: '0.1 + 0.2 == 0.3 을 물어봤는데 거짓(0)이 나와요.',
    why: '컴퓨터는 수를 0과 1(이진법)로 저장해서 0.1 같은 소수를 정확히 담지 못하고 아주 작은 오차가 생겨요. 소수끼리는 == 대신 「차이가 아주 작은지」 abs(가 - 나) < 1e-10 으로 비교하세요.',
    bad: "fprintf('%d\\n', 0.1 + 0.2 == 0.3)",
    badOut: '0',
    good: "fprintf('%d\\n', abs(0.1 + 0.2 - 0.3) < 1e-10)",
    out: '1', see: ['t-compare', 't-logicerr', 't-type'], unit: 'u3'
  },
  {
    id: 'o-round', cat: '수', k: '소수 둘째 자리까지 남기려 했는데 정수가 돼요', s: 'round(2.567) → 3',
    easy: '2.567 을 2.57 로 반올림하려 했는데 3 이 나와요.',
    why: 'round(x) 는 정수 자리에서 반올림해요. 소수 둘째 자리까지 남기려면 round(x, 2) 처럼 자릿수를 함께 넣으세요. 보여 줄 때만 줄이려면 fprintf(\'%.2f\', x) 도 돼요.',
    bad: "x = 2.567;\nfprintf('%g\\n', round(x))",
    badOut: '3',
    good: "x = 2.567;\nfprintf('%g\\n', round(x, 2))",
    out: '2.57', see: ['t-arith', 't-output'], unit: 'u2'
  },
  {
    id: 'o-int8', cat: '수', k: '100 × 2 가 127 이에요(int8)', s: 'int8(100) * 2 → 127',
    easy: 'int8 로 만든 100 에 2를 곱했는데 200 이 아니라 127 이 나와요.',
    why: 'int8 은 -128부터 127까지만 담는 작은 정수 상자예요. 넘치는 값은 오류 없이 가장 큰 값 127 에 멈춰요(포화). 큰 값이 필요하면 int8 을 쓰지 말고 보통 수(double)를 쓰세요.',
    bad: "x = int8(100);\ny = x * 2;\nfprintf('%d\\n', y)",
    badOut: '127',
    good: "x = 100;\ny = x * 2;\nfprintf('%d\\n', y)",
    out: '200', see: ['t-type', 't-boundary', 't-logicerr'], unit: 'u2'
  },
  {
    id: 'o-mod-neg', cat: '수', k: '-3 이 짝수라고 나와요(rem 과 mod)', s: 'rem(-3, 2) → -1',
    easy: '-3 이 홀수인지 rem(n, 2) == 1 로 따졌는데 「짝수」가 나와요.',
    why: 'rem 은 나누는 수가 음수면 나머지도 음수로 줘요(rem(-3, 2) = -1). mod 는 나누는 수가 양수면 늘 0 이상을 줘요(mod(-3, 2) = 1). 홀짝은 mod 로 따지세요.',
    bad: "n = -3;\nif rem(n, 2) == 1\n    disp('홀수')\nelse\n    disp('짝수')\nend",
    badOut: '짝수',
    good: "n = -3;\nif mod(n, 2) == 1\n    disp('홀수')\nelse\n    disp('짝수')\nend",
    out: '홀수', see: ['t-mod', 't-if', 't-logicerr'], unit: 'u4'
  },
  {
    id: 'o-fprintf-newline', cat: '출력', k: '두 줄로 보여 주려 했는데 한 줄에 붙어요', s: 'fprintf 는 저절로 줄을 안 바꿔요',
    easy: 'fprintf 를 두 번 썼는데 「안녕친구」처럼 한 줄에 붙어 나와요.',
    why: 'disp 는 다 쓰고 나면 저절로 줄을 바꾸지만 fprintf 는 그렇지 않아요. 줄을 바꾸려면 글자 끝에 \\n 을 꼭 넣으세요.',
    bad: "fprintf('안녕')\nfprintf('친구')",
    badOut: '안녕친구',
    good: "fprintf('안녕\\n')\nfprintf('친구\\n')",
    out: '안녕\n친구', see: ['t-newline', 't-output'], unit: 'u1'
  },
  {
    id: 'o-for-i-change', cat: '반복', k: '반복 안에서 i 를 바꿨는데 그대로 돌아요', s: 'for 의 i 는 다음 바퀴에 다시 정해져요',
    easy: 'i 가 2일 때 i = 5 로 바꿔 반복을 끝내려 했는데, 1부터 5까지 다 나와요.',
    why: 'MATLAB의 for 는 처음에 정한 1:5 를 차례로 i 에 넣어요. 반복 안에서 i 를 바꿔도 다음 바퀴에 다시 다음 값이 들어가요. 반복을 중간에 끝내려면 break 를 쓰세요.',
    bad: "for i = 1:5\n    fprintf('%d\\n', i)\n    if i == 2\n        i = 5;\n    end\nend",
    badOut: '1\n2\n3\n4\n5',
    good: "for i = 1:5\n    fprintf('%d\\n', i)\n    if i == 2\n        break\n    end\nend",
    out: '1\n2', see: ['t-for', 't-break', 't-loop'], unit: 'u8'
  },
  {
    id: 'o-range-down', cat: '반복', k: '거꾸로 세는 반복이 한 번도 안 돌아요', s: '3:1 은 빈 묶음이에요',
    easy: '3, 2, 1 을 세고 발사하려 했는데 「발사!」 만 나와요.',
    why: '3:1 은 「3부터 1씩 커지며 1까지」라서 하나도 없는 빈 묶음이에요. 거꾸로 세려면 가운데에 간격 -1 을 넣어 3:-1:1 로 쓰세요.',
    bad: "for i = 3:1\n    fprintf('%d\\n', i)\nend\nfprintf('발사!\\n')",
    badOut: '발사!',
    good: "for i = 3:-1:1\n    fprintf('%d\\n', i)\nend\nfprintf('발사!\\n')",
    out: '3\n2\n1\n발사!', see: ['t-for', 't-loop', 't-boundary'], unit: 'u4'
  },
  {
    id: 'o-end-last', cat: '묶음', k: '마지막 값을 꺼냈는데 새로 붙인 값이 안 나와요', s: 't(3) 대신 t(end)',
    easy: '값을 하나 더 붙인 뒤 마지막 값을 t(3) 으로 꺼냈더니, 새로 붙인 12 가 아니라 9 가 나와요.',
    why: '묶음 길이가 바뀌면 마지막 칸 번호도 바뀌어요. 번호를 숫자로 박아 두지 말고 t(end) 를 쓰면 언제나 마지막 칸을 꺼내요.',
    bad: "t = [4 7 9];\nt(end + 1) = 12;\nfprintf('%d\\n', t(3))",
    badOut: '9',
    good: "t = [4 7 9];\nt(end + 1) = 12;\nfprintf('%d\\n', t(end))",
    out: '12', see: ['t-index', 't-boundary'], unit: 'u5'
  },
  {
    id: 'o-length-matrix', cat: '묶음', k: '표의 칸 수를 셌는데 10 이 아니라 5 예요', s: 'length 는 가장 긴 쪽 길이',
    easy: '2줄 5칸 표의 칸 수를 length 로 셌는데 10 이 아니라 5 가 나와요.',
    why: 'length 는 줄 수와 칸 수 가운데 큰 쪽 하나만 알려 줘요. 표 전체의 칸 수는 numel, 줄·칸 수는 size 로 구하세요.',
    bad: "A = zeros(2, 5);\nfprintf('%d\\n', length(A))",
    badOut: '5',
    good: "A = zeros(2, 5);\nfprintf('%d\\n', numel(A))",
    out: '10', see: ['t-function', 't-index'], unit: 'u9'
  },
  {
    id: 'o-sum-matrix', cat: '묶음', k: '표 전체 합을 구했는데 두 개가 나와요', s: 'sum(A) 는 칸(열)마다 합',
    easy: '2×2 표의 모든 수를 더하려 했는데 10 하나가 아니라 4 와 6 두 개가 나와요.',
    why: '표에 sum 을 쓰면 세로 칸(열)마다 따로 더해 줘요(1+3 = 4, 2+4 = 6). 표 전체를 더하려면 sum(A, \'all\') 을 쓰거나 sum(sum(A)) 처럼 두 번 더하세요.',
    bad: "A = [1 2; 3 4];\nfprintf('%d\\n', sum(A))",
    badOut: '4\n6',
    good: "A = [1 2; 3 4];\nfprintf('%d\\n', sum(A, 'all'))",
    out: '10', see: ['t-accum', 't-function'], unit: 'u9'
  },
  {
    id: 'o-if-vector', cat: '조건', k: '80점 넘는 사람이 있는데 「없음」이 나와요', s: 'if 묶음 → 모든 칸이 참일 때만',
    easy: '90점과 85점이 있는데 「80점 넘는 사람 없음」이 나와요.',
    why: 'if 에 묶음 조건(t > 80 → [1 0 1])을 주면 모든 칸이 참일 때만 참으로 쳐요. 「하나라도」를 물으려면 any(t > 80), 「모두」를 물으려면 all(t > 80) 으로 분명히 쓰세요.',
    bad: "t = [90 70 85];\nif t > 80\n    disp('80점 넘는 사람 있음')\nelse\n    disp('80점 넘는 사람 없음')\nend",
    badOut: '80점 넘는 사람 없음',
    good: "t = [90 70 85];\nif any(t > 80)\n    disp('80점 넘는 사람 있음')\nelse\n    disp('80점 넘는 사람 없음')\nend",
    out: '80점 넘는 사람 있음', see: ['t-if', 't-logic', 't-compare', 'e-andand'], unit: 'u5'
  }
];
