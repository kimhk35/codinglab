// R 🚀 도전 실습(C-4, 확인-실습더-시안.html 승인안): 5단원 × 10개 = 50개.
// 단원마다 follow 1 → change 2 → blank 3 → write 2 → 🔥 도전 2(challenge:true, 검사 사례 5개 이상).
// Python 판(py-plus.js)과 주제·순서가 같고, 풀이는 R 다운 방법(1부터 세기·벡터 한꺼번에 계산·행렬·rle·order·which.max·sample)으로 썼다.
// 입력은 readline() 한 줄씩. 출력은 cat 위주(100000 이상의 수는 1e+05 처럼 찍히니 피한다). 무작위 실습은 set.seed 로 고정했고 기대 출력은 webR 로 실제로 돌린 값.
// 검사: node tools/check-course.mjs r-plus
const course = {
  lang: 'r', name: 'R', josa: '을', ext: 'R', plus: true,
  units: [
    { id: 'c1', title: '재귀와 나누어 풀기', goal: '큰 문제를 같은 모양의 작은 문제로 나누어 스스로를 부르는 함수로 풀 수 있어요' },
    { id: 'c2', title: '자료 다루기', goal: '정렬·탐색·스택·큐로 여러 자료를 빠르고 정확하게 다룰 수 있어요' },
    { id: 'c3', title: '글자 다루기 더', goal: '글자를 압축하고 비교하고 세어서 문장 속 정보를 뽑아낼 수 있어요' },
    { id: 'c4', title: '작은 게임', goal: '게임의 규칙을 코드로 옮겨 판정하고 한 칸씩 움직이게 만들 수 있어요' },
    { id: 'c5', title: '시뮬레이션', goal: '시간에 따라 바뀌는 상황을 반복문으로 흉내 내어 결과를 미리 볼 수 있어요' }
  ],
  lessons: [
    // ---------- c1 재귀와 나누어 풀기 ----------
    {
      id: 'rp-c1-01', unit: 'c1', kind: 'follow', title: '팩토리얼 따라 하기', time: 4,
      lead: '함수 안에서 자기 자신을 다시 부르는 것을 재귀라고 해요. 5! (5 팩토리얼)은 5 × 4 × 3 × 2 × 1 인데, 이것은 5 × 4! 와 같아요. 이렇게 큰 문제를 "조금 작은 같은 문제"로 넘기다가, 가장 작은 경우(1! = 1)에서 멈추면 답이 나와요. 멈추는 곳을 "멈춤 조건"이라고 불러요. R 함수는 return(값)을 만나면 바로 그 값을 돌려주고, 끝까지 가면 마지막 줄의 값을 돌려줘요.',
      task: '예제를 그대로 실행해 1!부터 5!까지 나오는지 확인하세요.\n1! = 1\n2! = 2\n...\n5! = 120',
      hints: ['fact(n)은 n * fact(n - 1)을 돌려줘요.', 'n이 1이 되면 더 부르지 않고 return(1)로 끝내요. 이것이 멈춤 조건이에요.', '예제를 그대로 실행하면 완료돼요.'],
      starter: 'fact <- function(n) {\n  if (n == 1) {\n    return(1)\n  }\n  n * fact(n - 1)\n}\n\nfor (i in 1:5) {\n  cat(paste0(i, "! ="), fact(i), "\\n")\n}',
      solution: 'fact <- function(n) {\n  if (n == 1) {\n    return(1)\n  }\n  n * fact(n - 1)\n}\n\nfor (i in 1:5) {\n  cat(paste0(i, "! ="), fact(i), "\\n")\n}',
      cases: [{ stdin: [], expected: '1! = 1\n2! = 2\n3! = 6\n4! = 24\n5! = 120' }],
      note: '재귀 = 멈춤 조건 + 더 작은 문제로 자기 자신 부르기'
    },
    {
      id: 'rp-c1-02', unit: 'c1', kind: 'change', title: '카운트다운 재귀 고치기', time: 6,
      lead: '재귀 함수에서 cat()을 자기 자신을 부르기 "전"에 쓰느냐 "뒤"에 쓰느냐에 따라 순서가 달라져요. 부르기 전에 출력하면 큰 수부터, 부른 뒤에 출력하면 가장 깊이 들어갔다가 돌아오면서 출력하므로 작은 수부터 나와요.',
      task: '수를 입력받아 그 수부터 1까지 거꾸로 센 뒤 "발사!"를 보여 주세요. 3을 넣으면\n3\n2\n1\n발사!\n지금 코드는 순서가 뒤죽박죽이에요. 고쳐 보세요.',
      hints: ['지금은 countdown(n - 1)을 먼저 부르고 나서 n을 출력해요.', '출력을 먼저 하고 그다음에 자기 자신을 불러야 해요.', 'cat(n, "\\n")\ncountdown(n - 1)  ← 이 순서로 바꿔요.'],
      starter: 'countdown <- function(n) {\n  if (n == 0) {\n    cat("발사!\\n")\n  } else {\n    countdown(n - 1)\n    cat(n, "\\n")\n  }\n}\n\ncountdown(as.numeric(readline()))',
      solution: 'countdown <- function(n) {\n  if (n == 0) {\n    cat("발사!\\n")\n  } else {\n    cat(n, "\\n")\n    countdown(n - 1)\n  }\n}\n\ncountdown(as.numeric(readline()))',
      cases: [{ stdin: ['3'], expected: '3\n2\n1\n발사!' }, { stdin: ['5'], expected: '5\n4\n3\n2\n1\n발사!' }, { stdin: ['1'], expected: '1\n발사!' }],
      note: '출력을 재귀 호출 앞에 두면 내려가면서, 뒤에 두면 돌아오면서 출력돼요.'
    },
    {
      id: 'rp-c1-03', unit: 'c1', kind: 'change', title: '합 구하기 재귀의 멈춤 조건 고치기', time: 6,
      lead: '1부터 n까지의 합은 "n + (1부터 n − 1까지의 합)"이에요. 이렇게 계속 줄여 가다 n이 0이 되면 더할 것이 없으니 합은 0이에요. 멈춤 조건에서 돌려주는 값이 틀리면 모든 답이 조금씩 틀어져요.',
      task: '수 n을 입력받아 1부터 n까지의 합을 보여 주세요. 10을 넣으면 55, 1을 넣으면 1이에요. 지금 코드는 답이 1씩 커요. 멈춤 조건을 고쳐 보세요.',
      hints: ['n이 0일 때 1부터 0까지의 합은 얼마일까요? 더할 수가 하나도 없어요.', '멈춤 조건에서 돌려주는 값을 바꿔야 해요.', 'if (n == 0) {\n  return(0)\n}'],
      starter: 'total <- function(n) {\n  if (n == 0) {\n    return(1)\n  }\n  n + total(n - 1)\n}\n\ncat(total(as.numeric(readline())), "\\n")',
      solution: 'total <- function(n) {\n  if (n == 0) {\n    return(0)\n  }\n  n + total(n - 1)\n}\n\ncat(total(as.numeric(readline())), "\\n")',
      cases: [{ stdin: ['10'], expected: '55' }, { stdin: ['1'], expected: '1' }, { stdin: ['100'], expected: '5050' }],
      note: '멈춤 조건의 값이 틀리면 그 실수가 모든 답에 그대로 더해져요.'
    },
    {
      id: 'rp-c1-04', unit: 'c1', kind: 'blank', title: '피보나치 재귀 빈칸', time: 6,
      lead: '피보나치 수는 1, 1, 2, 3, 5, 8, 13, …처럼 앞의 두 수를 더해 다음 수를 만들어요. 그래서 n번째 수 = (n − 1번째 수) + (n − 2번째 수)예요. 첫째와 둘째는 1로 정해 두고 멈춰요.',
      task: '빈칸을 채워 n번째 피보나치 수를 보여 주세요. 7을 넣으면 13, 10을 넣으면 55예요.',
      hints: ['n번째 수는 바로 앞의 두 수를 더한 값이에요.', '하나는 fib(n - 1)로 이미 적혀 있어요.', 'fib(n - 1) + fib(n - 2)'],
      starter: 'fib <- function(n) {\n  if (n <= 2) {\n    return(1)\n  }\n  fib(n - 1) + ___\n}\n\ncat(fib(as.numeric(readline())), "\\n")',
      solution: 'fib <- function(n) {\n  if (n <= 2) {\n    return(1)\n  }\n  fib(n - 1) + fib(n - 2)\n}\n\ncat(fib(as.numeric(readline())), "\\n")',
      cases: [{ stdin: ['7'], expected: '13' }, { stdin: ['1'], expected: '1' }, { stdin: ['10'], expected: '55' }, { stdin: ['2'], expected: '1' }],
      note: '피보나치: fib(n) = fib(n - 1) + fib(n - 2), 처음 두 개는 1'
    },
    {
      id: 'rp-c1-05', unit: 'c1', kind: 'blank', title: '거듭제곱 재귀 빈칸', time: 6,
      lead: '2의 10제곱은 2를 10번 곱한 수예요. a의 b제곱 = a × (a의 b − 1제곱)이라고 나누어 생각하면 재귀로 쓸 수 있어요. b가 0이 되면 어떤 수든 0제곱은 1이라서 거기서 멈춰요. (R에는 2^10 처럼 거듭제곱 기호가 있지만, 여기서는 재귀로 직접 만들어 봐요.)',
      task: '빈칸을 채워 a와 b를 한 줄씩 입력받아 a의 b제곱을 보여 주세요. 2와 10을 넣으면 1024, 3과 0을 넣으면 1이에요.',
      hints: ['b가 0일 때 돌려줄 값이 빈칸이에요.', '어떤 수든 0제곱은 1이에요. 0이 아니에요!', 'return(1)'],
      starter: 'power <- function(a, b) {\n  if (b == 0) {\n    return(___)\n  }\n  a * power(a, b - 1)\n}\n\na <- as.numeric(readline())\nb <- as.numeric(readline())\ncat(power(a, b), "\\n")',
      solution: 'power <- function(a, b) {\n  if (b == 0) {\n    return(1)\n  }\n  a * power(a, b - 1)\n}\n\na <- as.numeric(readline())\nb <- as.numeric(readline())\ncat(power(a, b), "\\n")',
      cases: [{ stdin: ['2', '10'], expected: '1024' }, { stdin: ['3', '0'], expected: '1' }, { stdin: ['5', '3'], expected: '125' }],
      note: '곱하기를 쌓을 때 멈춤 값은 1, 더하기를 쌓을 때 멈춤 값은 0'
    },
    {
      id: 'rp-c1-06', unit: 'c1', kind: 'blank', title: '자릿수 합 빈칸', time: 6,
      lead: '1234의 자릿수 합은 1 + 2 + 3 + 4 = 10이에요. 맨 끝 자리는 n %% 10(10으로 나눈 나머지)으로 얻고, 그 자리를 떼어 낸 나머지 수는 n %/% 10(10으로 나눈 몫)이에요. 한 자리 수가 되면 그 수가 곧 자릿수 합이니 멈춰요.',
      task: '빈칸을 채워 수를 입력받아 자릿수 합을 보여 주세요. 1234를 넣으면 10, 9999를 넣으면 36이에요.',
      hints: ['끝 자리를 뗀 나머지 수를 다시 함수에 넘겨야 해요.', '1234에서 끝 자리 4를 떼면 123이에요. 10으로 나눈 몫이죠.', 'n %% 10 + digit_sum(n %/% 10)'],
      starter: 'digit_sum <- function(n) {\n  if (n < 10) {\n    return(n)\n  }\n  n %% 10 + digit_sum(___)\n}\n\ncat(digit_sum(as.numeric(readline())), "\\n")',
      solution: 'digit_sum <- function(n) {\n  if (n < 10) {\n    return(n)\n  }\n  n %% 10 + digit_sum(n %/% 10)\n}\n\ncat(digit_sum(as.numeric(readline())), "\\n")',
      cases: [{ stdin: ['1234'], expected: '10' }, { stdin: ['7'], expected: '7' }, { stdin: ['9999'], expected: '36' }, { stdin: ['1000'], expected: '1' }],
      note: 'n %% 10 끝 자리 · n %/% 10 끝 자리를 뗀 수'
    },
    {
      id: 'rp-c1-07', unit: 'c1', kind: 'write', title: '문자열 뒤집기 재귀 짜기', time: 8,
      lead: '"hello"를 뒤집은 것은 "ello"를 뒤집은 것 뒤에 첫 글자 "h"를 붙인 것과 같아요. R에서 substr(s, 1, 1)은 첫 글자, substr(s, 2, nchar(s))는 첫 글자를 뺀 나머지예요. nchar(s)는 글자 수예요. 글자가 하나 이하이면 뒤집어도 그대로라 거기서 멈춰요.',
      task: '단어를 입력받아 거꾸로 뒤집어 보여 주세요. 재귀 함수 flip(s)를 만들어 써 보세요. hello를 넣으면 olleh, 코딩을 넣으면 딩코예요.',
      hints: ['멈춤 조건: nchar(s) <= 1 이면 return(s)로 그대로 돌려줘요.', '나머지를 뒤집은 것 + 첫 글자 = paste0(flip(substr(s, 2, nchar(s))), substr(s, 1, 1))', 'flip <- function(s) {\n  if (nchar(s) <= 1) {\n    return(s)\n  }\n  paste0(flip(substr(s, 2, nchar(s))), substr(s, 1, 1))\n}\n\ncat(flip(readline()), "\\n")'],
      starter: '# 여기에 코드를 써 보세요\n',
      solution: 'flip <- function(s) {\n  if (nchar(s) <= 1) {\n    return(s)\n  }\n  paste0(flip(substr(s, 2, nchar(s))), substr(s, 1, 1))\n}\n\ncat(flip(readline()), "\\n")',
      cases: [{ stdin: ['hello'], expected: 'olleh' }, { stdin: ['코딩'], expected: '딩코' }, { stdin: ['a'], expected: 'a' }, { stdin: ['racecar1'], expected: '1racecar' }],
      note: '뒤집기 = (나머지를 뒤집기) + 첫 글자 — R에는 rev()가 있어 벡터는 한 번에 뒤집을 수도 있어요.'
    },
    {
      id: 'rp-c1-08', unit: 'c1', kind: 'write', title: '최대공약수(유클리드) 재귀 짜기', time: 8,
      lead: '두 수의 최대공약수는 두 수를 모두 나누어떨어지게 하는 가장 큰 수예요. 유클리드라는 옛 수학자는 "a와 b의 최대공약수 = b와 (a를 b로 나눈 나머지)의 최대공약수"라는 사실을 찾았어요. 나머지가 0이 되면 그때의 a가 답이에요.',
      task: '두 수를 한 줄씩 입력받아 최대공약수를 보여 주세요. 12와 18을 넣으면 6, 17과 5를 넣으면 1이에요.',
      hints: ['함수 gcd <- function(a, b)를 만들어요. b가 0이면 return(a)예요.', '아니면 gcd(b, a %% b)를 돌려줘요.', 'gcd <- function(a, b) {\n  if (b == 0) {\n    return(a)\n  }\n  gcd(b, a %% b)\n}\n\na <- as.numeric(readline())\nb <- as.numeric(readline())\ncat(gcd(a, b), "\\n")'],
      starter: '# 여기에 코드를 써 보세요\n',
      solution: 'gcd <- function(a, b) {\n  if (b == 0) {\n    return(a)\n  }\n  gcd(b, a %% b)\n}\n\na <- as.numeric(readline())\nb <- as.numeric(readline())\ncat(gcd(a, b), "\\n")',
      cases: [{ stdin: ['12', '18'], expected: '6' }, { stdin: ['17', '5'], expected: '1' }, { stdin: ['100', '75'], expected: '25' }, { stdin: ['7', '7'], expected: '7' }],
      note: '유클리드 호제법: gcd(a, b) = gcd(b, a %% b), b가 0이면 a'
    },
    {
      id: 'rp-c1-09', unit: 'c1', kind: 'write', title: '하노이 탑 옮기는 순서', time: 15, challenge: true,
      lead: '하노이 탑은 A 기둥에 쌓인 원판을 C 기둥으로 모두 옮기는 놀이예요. 한 번에 한 장만 옮기고, 큰 원판을 작은 원판 위에 올리면 안 돼요. 비결은 나누어 생각하기예요. n장을 옮기려면 ① 위의 n − 1장을 B로 치우고 ② 가장 큰 원판을 C로 옮기고 ③ B의 n − 1장을 C로 옮기면 돼요. ①과 ③은 같은 문제의 작은 판이라 재귀로 풀려요.',
      task: '원판 수 n을 입력받아 옮기는 순서를 한 줄에 하나씩 "A → C"처럼 보여 주고, 마지막 줄에 "모두 7번"처럼 옮긴 횟수를 보여 주세요. 2를 넣으면\nA → B\nA → C\nB → C\n모두 3번\n0을 넣으면 옮길 것이 없으니 "모두 0번"만 나와요.',
      hints: ['함수 hanoi(n, from, via, to)를 만들고, n이 0이면 return(0)으로 멈춰요. (c는 R의 c() 함수와 이름이 같아요. 쓸 수는 있지만 헷갈리니 기둥 이름으로는 피해요.)', '순서: x <- hanoi(n - 1, from, to, via) → cat(from, "→", to, "\\n") → y <- hanoi(n - 1, via, from, to)', '함수가 옮긴 횟수 x + 1 + y 를 돌려주게 하고, 바깥에서 moves <- hanoi(n, "A", "B", "C") 로 받은 뒤 cat(paste0("모두 ", moves, "번"), "\\n")'],
      starter: '# 여기에 코드를 써 보세요\n',
      solution: 'hanoi <- function(n, from, via, to) {\n  if (n == 0) {\n    return(0)\n  }\n  x <- hanoi(n - 1, from, to, via)\n  cat(from, "→", to, "\\n")\n  y <- hanoi(n - 1, via, from, to)\n  x + 1 + y\n}\n\nn <- as.numeric(readline())\nmoves <- hanoi(n, "A", "B", "C")\ncat(paste0("모두 ", moves, "번"), "\\n")',
      cases: [{ stdin: ['2'], expected: 'A → B\nA → C\nB → C\n모두 3번' }, { stdin: ['1'], expected: 'A → C\n모두 1번' }, { stdin: ['0'], expected: '모두 0번' }, { stdin: ['3'], expected: 'A → C\nA → B\nC → B\nA → C\nB → A\nB → C\nA → C\n모두 7번' }, { stdin: ['4'], expected: 'A → B\nA → C\nB → C\nA → B\nC → A\nC → B\nA → B\nA → C\nB → C\nB → A\nC → A\nB → C\nA → B\nA → C\nB → C\n모두 15번' }],
      note: 'n장 옮기기 = n − 1장 치우기 + 큰 것 하나 + n − 1장 다시 옮기기 → 모두 2의 n제곱 빼기 1번'
    },
    {
      id: 'rp-c1-10', unit: 'c1', kind: 'write', title: '1~n 으로 만드는 모든 순서(순열)', time: 15, challenge: true,
      lead: '1, 2, 3을 한 줄로 세우는 방법은 123, 132, 213, 231, 312, 321 모두 6가지예요. 이렇게 순서를 바꿔 세운 것을 순열이라고 해요. 재귀로 생각하면 쉬워요. "지금까지 세운 줄" cur를 들고 다니면서, 아직 안 쓴 수를 하나씩 붙여 보고(c(cur, i)) 다시 자기 자신을 불러요. 줄의 길이가 n이 되면 하나 완성! 함수 안에서 바깥 변수를 바꿀 때는 <- 대신 <<- 를 써요.',
      task: '수 n을 입력받아 1부터 n까지로 만드는 모든 순서를 작은 것부터 한 줄에 하나씩 빈칸으로 띄어 보여 주고, 마지막 줄에 "모두 6개"처럼 개수를 보여 주세요. 3을 넣으면\n1 2 3\n1 3 2\n2 1 3\n2 3 1\n3 1 2\n3 2 1\n모두 6개',
      hints: ['함수 make(cur)를 만들어요. cur는 지금까지 세운 수들의 벡터예요. 처음에는 make(c())로 빈 벡터를 넘겨요.', 'length(cur) == n 이면 cat(cur, "\\n")으로 출력하고 count <<- count + 1. 아니면 for (i in 1:n)에서 !(i %in% cur)일 때 make(c(cur, i))를 불러요.', '바깥에 count <- 0 을 먼저 두고, 마지막에 cat(paste0("모두 ", count, "개"), "\\n")'],
      starter: '# 여기에 코드를 써 보세요\n',
      solution: 'n <- as.numeric(readline())\ncount <- 0\n\nmake <- function(cur) {\n  if (length(cur) == n) {\n    cat(cur, "\\n")\n    count <<- count + 1\n  } else {\n    for (i in 1:n) {\n      if (!(i %in% cur)) {\n        make(c(cur, i))\n      }\n    }\n  }\n}\n\nmake(c())\ncat(paste0("모두 ", count, "개"), "\\n")',
      cases: [{ stdin: ['3'], expected: '1 2 3\n1 3 2\n2 1 3\n2 3 1\n3 1 2\n3 2 1\n모두 6개' }, { stdin: ['1'], expected: '1\n모두 1개' }, { stdin: ['2'], expected: '1 2\n2 1\n모두 2개' }, { stdin: ['4'], expected: '1 2 3 4\n1 2 4 3\n1 3 2 4\n1 3 4 2\n1 4 2 3\n1 4 3 2\n2 1 3 4\n2 1 4 3\n2 3 1 4\n2 3 4 1\n2 4 1 3\n2 4 3 1\n3 1 2 4\n3 1 4 2\n3 2 1 4\n3 2 4 1\n3 4 1 2\n3 4 2 1\n4 1 2 3\n4 1 3 2\n4 2 1 3\n4 2 3 1\n4 3 1 2\n4 3 2 1\n모두 24개' }, { stdin: ['5'], expected: '1 2 3 4 5\n1 2 3 5 4\n1 2 4 3 5\n1 2 4 5 3\n1 2 5 3 4\n1 2 5 4 3\n1 3 2 4 5\n1 3 2 5 4\n1 3 4 2 5\n1 3 4 5 2\n1 3 5 2 4\n1 3 5 4 2\n1 4 2 3 5\n1 4 2 5 3\n1 4 3 2 5\n1 4 3 5 2\n1 4 5 2 3\n1 4 5 3 2\n1 5 2 3 4\n1 5 2 4 3\n1 5 3 2 4\n1 5 3 4 2\n1 5 4 2 3\n1 5 4 3 2\n2 1 3 4 5\n2 1 3 5 4\n2 1 4 3 5\n2 1 4 5 3\n2 1 5 3 4\n2 1 5 4 3\n2 3 1 4 5\n2 3 1 5 4\n2 3 4 1 5\n2 3 4 5 1\n2 3 5 1 4\n2 3 5 4 1\n2 4 1 3 5\n2 4 1 5 3\n2 4 3 1 5\n2 4 3 5 1\n2 4 5 1 3\n2 4 5 3 1\n2 5 1 3 4\n2 5 1 4 3\n2 5 3 1 4\n2 5 3 4 1\n2 5 4 1 3\n2 5 4 3 1\n3 1 2 4 5\n3 1 2 5 4\n3 1 4 2 5\n3 1 4 5 2\n3 1 5 2 4\n3 1 5 4 2\n3 2 1 4 5\n3 2 1 5 4\n3 2 4 1 5\n3 2 4 5 1\n3 2 5 1 4\n3 2 5 4 1\n3 4 1 2 5\n3 4 1 5 2\n3 4 2 1 5\n3 4 2 5 1\n3 4 5 1 2\n3 4 5 2 1\n3 5 1 2 4\n3 5 1 4 2\n3 5 2 1 4\n3 5 2 4 1\n3 5 4 1 2\n3 5 4 2 1\n4 1 2 3 5\n4 1 2 5 3\n4 1 3 2 5\n4 1 3 5 2\n4 1 5 2 3\n4 1 5 3 2\n4 2 1 3 5\n4 2 1 5 3\n4 2 3 1 5\n4 2 3 5 1\n4 2 5 1 3\n4 2 5 3 1\n4 3 1 2 5\n4 3 1 5 2\n4 3 2 1 5\n4 3 2 5 1\n4 3 5 1 2\n4 3 5 2 1\n4 5 1 2 3\n4 5 1 3 2\n4 5 2 1 3\n4 5 2 3 1\n4 5 3 1 2\n4 5 3 2 1\n5 1 2 3 4\n5 1 2 4 3\n5 1 3 2 4\n5 1 3 4 2\n5 1 4 2 3\n5 1 4 3 2\n5 2 1 3 4\n5 2 1 4 3\n5 2 3 1 4\n5 2 3 4 1\n5 2 4 1 3\n5 2 4 3 1\n5 3 1 2 4\n5 3 1 4 2\n5 3 2 1 4\n5 3 2 4 1\n5 3 4 1 2\n5 3 4 2 1\n5 4 1 2 3\n5 4 1 3 2\n5 4 2 1 3\n5 4 2 3 1\n5 4 3 1 2\n5 4 3 2 1\n모두 120개' }],
      note: '순열 = 안 쓴 것 하나 고르기 + 나머지로 다시 순열 → n개면 n! 가지'
    },
    // ---------- c2 자료 다루기 ----------
    {
      id: 'rp-c2-01', unit: 'c2', kind: 'follow', title: '선택 정렬 따라 하기', time: 4,
      lead: '선택 정렬은 "남은 것 중 가장 작은 것을 골라 맨 앞으로 보내기"를 되풀이하는 정렬이에요. 첫 번째 칸에는 전체에서 가장 작은 값, 두 번째 칸에는 나머지에서 가장 작은 값…을 차례로 놓아요. R에서는 nums[c(i, small)] <- nums[c(small, i)] 한 줄로 두 칸을 맞바꿀 수 있어요.',
      task: '예제를 그대로 실행해, 한 바퀴 돌 때마다 앞쪽부터 작은 수가 자리 잡는 모습을 확인하세요.\n1번째: 1 2 9 5 7\n…\n5번째: 1 2 5 7 9',
      hints: ['small은 지금까지 찾은 가장 작은 값의 자리(번호)예요. R은 1번부터 세요.', '안쪽 반복이 끝나면 i번 자리와 small번 자리를 맞바꿔요.', '예제를 그대로 실행하면 완료돼요.'],
      starter: 'nums <- c(5, 2, 9, 1, 7)\nn <- length(nums)\nfor (i in 1:n) {\n  small <- i\n  for (j in i:n) {\n    if (nums[j] < nums[small]) {\n      small <- j\n    }\n  }\n  nums[c(i, small)] <- nums[c(small, i)]\n  cat(paste0(i, "번째:"), nums, "\\n")\n}',
      solution: 'nums <- c(5, 2, 9, 1, 7)\nn <- length(nums)\nfor (i in 1:n) {\n  small <- i\n  for (j in i:n) {\n    if (nums[j] < nums[small]) {\n      small <- j\n    }\n  }\n  nums[c(i, small)] <- nums[c(small, i)]\n  cat(paste0(i, "번째:"), nums, "\\n")\n}',
      cases: [{ stdin: [], expected: '1번째: 1 2 9 5 7\n2번째: 1 2 9 5 7\n3번째: 1 2 5 9 7\n4번째: 1 2 5 7 9\n5번째: 1 2 5 7 9' }],
      note: '선택 정렬: 남은 것 중 가장 작은 것을 골라 앞으로 · 맞바꾸기 v[c(i, j)] <- v[c(j, i)]'
    },
    {
      id: 'rp-c2-02', unit: 'c2', kind: 'change', title: '버블 정렬 한 줄 바꾸기', time: 6,
      lead: '버블 정렬(기본 과정의 거품 정렬)은 바로 옆 두 수를 비교해 앞이 더 크면 자리를 바꾸는 일을 되풀이해요. 큰 수가 거품처럼 뒤로 떠올라 간다고 버블 정렬이에요. 그런데 두 값을 바꿀 때 nums[j] <- nums[j + 1] 을 먼저 하면 원래 nums[j] 값이 지워져 버려요. R에서는 nums[c(j, j + 1)] <- nums[c(j + 1, j)] 한 줄로 안전하게 맞바꿀 수 있어요. seq_len(k)는 1부터 k까지(k가 0이면 아무것도 없음)예요.',
      task: '수들을 한 줄에 빈칸으로 띄어 입력받아 작은 수부터 정렬해 보여 주세요. 5 3 8 1을 넣으면 1 3 5 8이에요. 지금 코드는 바꾸는 부분이 잘못돼 같은 수가 여러 번 나와요. 두 줄을 한 줄로 고쳐 보세요.',
      hints: ['nums[j] <- nums[j + 1] 을 하는 순간 원래 nums[j] 값이 사라져요.', '두 칸을 한꺼번에 맞바꾸는 R 문법 v[c(가, 나)] <- v[c(나, 가)] 를 써요.', 'nums[c(j, j + 1)] <- nums[c(j + 1, j)]'],
      starter: 'nums <- as.numeric(strsplit(readline(), " ")[[1]])\nn <- length(nums)\nfor (i in seq_len(n - 1)) {\n  for (j in seq_len(n - i)) {\n    if (nums[j] > nums[j + 1]) {\n      nums[j] <- nums[j + 1]\n      nums[j + 1] <- nums[j]\n    }\n  }\n}\ncat(nums, "\\n")',
      solution: 'nums <- as.numeric(strsplit(readline(), " ")[[1]])\nn <- length(nums)\nfor (i in seq_len(n - 1)) {\n  for (j in seq_len(n - i)) {\n    if (nums[j] > nums[j + 1]) {\n      nums[c(j, j + 1)] <- nums[c(j + 1, j)]\n    }\n  }\n}\ncat(nums, "\\n")',
      cases: [{ stdin: ['5 3 8 1'], expected: '1 3 5 8' }, { stdin: ['9 7 5 3 1'], expected: '1 3 5 7 9' }, { stdin: ['4'], expected: '4' }],
      note: '맞바꾸기는 v[c(i, j)] <- v[c(j, i)] 한 줄로!'
    },
    {
      id: 'rp-c2-03', unit: 'c2', kind: 'change', title: '내림차순으로 바꾸기', time: 5,
      lead: '작은 수부터 늘어놓는 것을 오름차순, 큰 수부터 늘어놓는 것을 내림차순이라고 해요. 버블 정렬에서는 "언제 자리를 바꿀지" 정하는 비교 기호 하나만 바꾸면 순서가 뒤집혀요. (R에는 sort(v, decreasing = TRUE)도 있지만, 여기서는 원리를 직접 봐요.)',
      task: '점수들을 한 줄에 빈칸으로 띄어 입력받아 큰 점수부터 보여 주세요. 70 95 80을 넣으면 95 80 70이에요. 지금 코드는 작은 것부터 늘어놓아요. 비교 기호를 고쳐 보세요.',
      hints: ['지금은 앞의 수가 더 클 때 바꿔서 큰 수가 뒤로 가요.', '앞의 수가 더 작을 때 바꾸면 작은 수가 뒤로 가요.', 'if (nums[j] < nums[j + 1]) {'],
      starter: 'nums <- as.numeric(strsplit(readline(), " ")[[1]])\nn <- length(nums)\nfor (i in seq_len(n - 1)) {\n  for (j in seq_len(n - i)) {\n    if (nums[j] > nums[j + 1]) {\n      nums[c(j, j + 1)] <- nums[c(j + 1, j)]\n    }\n  }\n}\ncat(nums, "\\n")',
      solution: 'nums <- as.numeric(strsplit(readline(), " ")[[1]])\nn <- length(nums)\nfor (i in seq_len(n - 1)) {\n  for (j in seq_len(n - i)) {\n    if (nums[j] < nums[j + 1]) {\n      nums[c(j, j + 1)] <- nums[c(j + 1, j)]\n    }\n  }\n}\ncat(nums, "\\n")',
      cases: [{ stdin: ['70 95 80'], expected: '95 80 70' }, { stdin: ['1 2 3 4 5'], expected: '5 4 3 2 1' }, { stdin: ['60 60 100'], expected: '100 60 60' }],
      note: '비교 기호 > 를 < 로 바꾸면 오름차순 ↔ 내림차순'
    },
    {
      id: 'rp-c2-04', unit: 'c2', kind: 'blank', title: '삽입 정렬 빈칸', time: 7,
      lead: '삽입 정렬은 카드를 손에 쥐고 정리하는 방법과 같아요. 새 카드(key)를 하나 집어, 그보다 큰 카드들을 한 칸씩 오른쪽으로 밀고, 생긴 빈자리에 끼워 넣어요. 밀기가 끝났을 때 j는 key보다 작거나 같은 카드의 자리(또는 맨 앞을 지나 0)이므로, 그 바로 오른쪽이 빈자리예요. && 는 앞이 FALSE면 뒤를 보지 않아서 nums[0]을 건드리지 않아요.',
      task: '빈칸을 채워 수들을 작은 것부터 정렬해 보여 주세요. 5 2 4 6 1 3을 넣으면 1 2 3 4 5 6이에요.',
      hints: ['while 반복이 끝나면 j는 key를 넣을 자리의 바로 왼쪽을 가리켜요.', 'j가 0까지 내려갔다면 key는 맨 앞(1번)에 들어가야 해요.', 'nums[j + 1] <- key'],
      starter: 'nums <- as.numeric(strsplit(readline(), " ")[[1]])\nfor (i in seq_along(nums)[-1]) {\n  key <- nums[i]\n  j <- i - 1\n  while (j >= 1 && nums[j] > key) {\n    nums[j + 1] <- nums[j]\n    j <- j - 1\n  }\n  nums[___] <- key\n}\ncat(nums, "\\n")',
      solution: 'nums <- as.numeric(strsplit(readline(), " ")[[1]])\nfor (i in seq_along(nums)[-1]) {\n  key <- nums[i]\n  j <- i - 1\n  while (j >= 1 && nums[j] > key) {\n    nums[j + 1] <- nums[j]\n    j <- j - 1\n  }\n  nums[j + 1] <- key\n}\ncat(nums, "\\n")',
      cases: [{ stdin: ['5 2 4 6 1 3'], expected: '1 2 3 4 5 6' }, { stdin: ['3 2 1'], expected: '1 2 3' }, { stdin: ['1 1 2 1'], expected: '1 1 1 2' }],
      note: '삽입 정렬: 큰 것들을 밀고 빈자리에 끼워 넣기 · seq_along(v)[-1] = 2번부터 끝까지'
    },
    {
      id: 'rp-c2-05', unit: 'c2', kind: 'blank', title: '이진 탐색 빈칸', time: 7,
      lead: '정렬된 목록에서는 가운데 값과 비교해 찾는 범위를 절반씩 줄일 수 있어요. 이것을 이진 탐색이라고 해요. 찾는 값이 가운데보다 크면 오른쪽 절반만, 작으면 왼쪽 절반만 남겨요. 1000개짜리 목록도 열 번쯤이면 찾아요! R은 1번부터 세니까 찾은 자리 번호가 곧 "몇 번째"예요.',
      task: '빈칸을 채워 수를 입력받아 목록에서 몇 번째에 있는지 보여 주세요. 42를 넣으면 "6번째에 있어요", 50을 넣으면 "없어요"예요.',
      hints: ['nums[mid]가 target보다 작으면 답은 mid보다 오른쪽에 있어요.', '그러면 찾는 범위의 왼쪽 끝 lo를 mid 바로 다음 칸으로 옮겨요.', 'lo <- mid + 1'],
      starter: 'nums <- c(3, 8, 15, 21, 30, 42, 57, 66, 79, 90)\ntarget <- as.numeric(readline())\nlo <- 1\nhi <- length(nums)\nfound <- 0\nwhile (lo <= hi) {\n  mid <- (lo + hi) %/% 2\n  if (nums[mid] == target) {\n    found <- mid\n    break\n  } else if (nums[mid] < target) {\n    lo <- ___\n  } else {\n    hi <- mid - 1\n  }\n}\nif (found == 0) {\n  cat("없어요\\n")\n} else {\n  cat(paste0(found, "번째에 있어요"), "\\n")\n}',
      solution: 'nums <- c(3, 8, 15, 21, 30, 42, 57, 66, 79, 90)\ntarget <- as.numeric(readline())\nlo <- 1\nhi <- length(nums)\nfound <- 0\nwhile (lo <= hi) {\n  mid <- (lo + hi) %/% 2\n  if (nums[mid] == target) {\n    found <- mid\n    break\n  } else if (nums[mid] < target) {\n    lo <- mid + 1\n  } else {\n    hi <- mid - 1\n  }\n}\nif (found == 0) {\n  cat("없어요\\n")\n} else {\n  cat(paste0(found, "번째에 있어요"), "\\n")\n}',
      cases: [{ stdin: ['42'], expected: '6번째에 있어요' }, { stdin: ['3'], expected: '1번째에 있어요' }, { stdin: ['90'], expected: '10번째에 있어요' }, { stdin: ['50'], expected: '없어요' }],
      note: '이진 탐색: 가운데와 비교해 범위를 절반씩 줄이기(정렬된 목록에서만!)'
    },
    {
      id: 'rp-c2-06', unit: 'c2', kind: 'blank', title: '스택으로 괄호 짝 검사 빈칸', time: 7,
      lead: '스택은 접시 쌓기처럼 마지막에 넣은 것을 먼저 꺼내는 자료예요. R에서는 벡터로 만들어요. stack <- c(stack, ch)로 맨 뒤(위)에 쌓고, stack <- stack[-length(stack)]으로 맨 뒤의 것을 빼요. v[-k]는 "k번째만 뺀 나머지"라는 뜻이에요. 여는 괄호 "("를 만나면 쌓고, 닫는 괄호 ")"를 만나면 하나 빼요. 뺄 것이 없거나 끝났는데 남아 있으면 짝이 안 맞아요.',
      task: '빈칸을 채워 식을 입력받아 괄호 짝이 맞는지 보여 주세요. (()())는 "짝이 맞아요", (()는 "짝이 안 맞아요"예요.',
      hints: ['닫는 괄호를 만나면 스택에서 맨 위(맨 뒤) 것을 하나 빼야 해요.', '맨 뒤 칸의 번호는 벡터의 길이와 같아요.', 'stack <- stack[-length(stack)]'],
      starter: 'chars <- strsplit(readline(), "")[[1]]\nstack <- c()\nok <- TRUE\nfor (ch in chars) {\n  if (ch == "(") {\n    stack <- c(stack, ch)\n  } else if (ch == ")") {\n    if (length(stack) == 0) {\n      ok <- FALSE\n      break\n    }\n    stack <- stack[-___]\n  }\n}\nif (ok && length(stack) == 0) {\n  cat("짝이 맞아요\\n")\n} else {\n  cat("짝이 안 맞아요\\n")\n}',
      solution: 'chars <- strsplit(readline(), "")[[1]]\nstack <- c()\nok <- TRUE\nfor (ch in chars) {\n  if (ch == "(") {\n    stack <- c(stack, ch)\n  } else if (ch == ")") {\n    if (length(stack) == 0) {\n      ok <- FALSE\n      break\n    }\n    stack <- stack[-length(stack)]\n  }\n}\nif (ok && length(stack) == 0) {\n  cat("짝이 맞아요\\n")\n} else {\n  cat("짝이 안 맞아요\\n")\n}',
      cases: [{ stdin: ['(()())'], expected: '짝이 맞아요' }, { stdin: ['(()'], expected: '짝이 안 맞아요' }, { stdin: ['())('], expected: '짝이 안 맞아요' }, { stdin: ['(1+2)*(3-4)'], expected: '짝이 맞아요' }],
      note: '스택: 나중에 넣은 것을 먼저 꺼내요(c(v, x)로 쌓고 v[-length(v)]로 빼기).'
    },
    {
      id: 'rp-c2-07', unit: 'c2', kind: 'write', title: '큐로 줄 서기 짜기', time: 9,
      lead: '큐는 매표소 줄처럼 먼저 온 사람이 먼저 나가는 자료예요. R 벡터로 만들면 line <- c(line, 이름)으로 줄 맨 뒤에 세우고, line[1]이 맨 앞 사람, line <- line[-1]이 맨 앞 사람을 내보내는 일이에요. 스택은 맨 뒤에서 빼고, 큐는 맨 앞에서 빼는 점이 달라요.',
      task: '첫 줄에 명령 수 n, 다음 n줄에 명령을 입력받아요. "+ 이름"은 그 사람이 줄 맨 뒤에 서고, "-"는 맨 앞 사람이 입장해 "이름 입장"을 보여 줘요. 줄이 비었는데 "-"가 오면 "줄이 비었어요"를 보여 줘요. 끝나면 "남은 줄: 민지 하준"처럼 남은 사람을, 아무도 없으면 "남은 줄: 없음"을 보여 주세요.\n예) 4, + 민수, + 지아, -, + 하준 → "민수 입장", "남은 줄: 지아 하준"',
      hints: ['cmd <- strsplit(readline(), " ")[[1]] 로 나누면 cmd[1]이 "+" 또는 "-", cmd[2]가 이름이에요.', '"+"면 line <- c(line, cmd[2]), "-"면 length(line) > 0 인지 먼저 보고 cat(line[1], "입장\\n") 다음 line <- line[-1]', '마지막에 if (length(line) == 0) cat("남은 줄: 없음\\n") else cat("남은 줄:", line, "\\n")'],
      starter: '# 여기에 코드를 써 보세요\n',
      solution: 'n <- as.numeric(readline())\nline <- c()\nfor (k in 1:n) {\n  cmd <- strsplit(readline(), " ")[[1]]\n  if (cmd[1] == "+") {\n    line <- c(line, cmd[2])\n  } else if (length(line) > 0) {\n    cat(line[1], "입장\\n")\n    line <- line[-1]\n  } else {\n    cat("줄이 비었어요\\n")\n  }\n}\nif (length(line) == 0) {\n  cat("남은 줄: 없음\\n")\n} else {\n  cat("남은 줄:", line, "\\n")\n}',
      cases: [{ stdin: ['4', '+ 민수', '+ 지아', '-', '+ 하준'], expected: '민수 입장\n남은 줄: 지아 하준' }, { stdin: ['5', '-', '+ 서연', '+ 도윤', '-', '-'], expected: '줄이 비었어요\n서연 입장\n도윤 입장\n남은 줄: 없음' }, { stdin: ['3', '+ 가', '+ 나', '+ 다'], expected: '남은 줄: 가 나 다' }],
      note: '큐: 먼저 들어온 것이 먼저 나가요(c(v, x)로 서고 v[-1]로 나가기).'
    },
    {
      id: 'rp-c2-08', unit: 'c2', kind: 'write', title: '빈도 세서 많은 순 짜기', time: 9,
      lead: 'R은 벡터를 한꺼번에 다루는 데 강해요. unique(words)는 겹치는 것을 뺀 단어 목록(처음 나온 순서)이고, sapply(u, function(w) sum(words == w))는 그 단어마다 몇 번 나왔는지 한꺼번에 세어 줘요. order(-cnt)는 "횟수가 큰 것부터" 몇 번째 칸을 차례로 볼지 알려 주는데, 횟수가 같으면 원래 순서(먼저 나온 순)를 지켜 줘요.',
      task: '과일 이름들을 한 줄에 빈칸으로 띄어 입력받아, 많이 나온 것부터 "이름 횟수"를 한 줄씩 보여 주세요. 횟수가 같으면 먼저 나온 것부터예요.\n예) 사과 배 사과 귤 배 사과 → 사과 3 / 배 2 / 귤 1',
      hints: ['words <- strsplit(readline(), " ")[[1]] 다음 u <- unique(words)', 'cnt <- sapply(u, function(w) sum(words == w)) 로 세고, for (k in order(-cnt)) 로 큰 횟수부터 돌아요.', 'cat(u[k], cnt[k], "\\n")'],
      starter: '# 여기에 코드를 써 보세요\n',
      solution: 'words <- strsplit(readline(), " ")[[1]]\nu <- unique(words)\ncnt <- sapply(u, function(w) sum(words == w))\nfor (k in order(-cnt)) {\n  cat(u[k], cnt[k], "\\n")\n}',
      cases: [{ stdin: ['사과 배 사과 귤 배 사과'], expected: '사과 3\n배 2\n귤 1' }, { stdin: ['a b c'], expected: 'a 1\nb 1\nc 1' }, { stdin: ['고양이 개 개 고양이 새 새 새'], expected: '새 3\n고양이 2\n개 2' }],
      note: '빈도 = unique로 종류 뽑기 + sum(같은지)로 세기 + order(-횟수)로 정렬'
    },
    {
      id: 'rp-c2-09', unit: 'c2', kind: 'write', title: '겹치는 구간 합치기', time: 15, challenge: true,
      lead: '1~3시, 2~6시, 8~10시처럼 시간 구간이 있을 때 겹치는 것을 하나로 합치면 1~6시, 8~10시가 돼요. 비결은 먼저 시작 시각 순으로 정렬하는 것이에요. R에서는 시작들을 벡터 s, 끝들을 벡터 e에 모은 뒤 ord <- order(s, e)로 정렬 순서를 얻고 s <- s[ord], e <- e[ord]로 함께 줄 세워요. 그러면 앞에서부터 보면서 "지금 구간의 시작이 바로 앞 구간의 끝보다 작거나 같으면" 둘을 합치고(끝을 더 큰 쪽으로), 아니면 새 구간을 시작하면 돼요. 끝과 시작이 딱 맞닿아도(3~5와 5~7) 합쳐요.',
      task: '첫 줄에 구간 수 n, 다음 n줄에 "시작 끝"을 입력받아 합친 구간을 시작 순으로 한 줄에 하나씩 "1 6"처럼 보여 주세요. 입력 순서는 뒤섞여 있을 수 있어요.\n예) 3, 8 10, 1 3, 2 6 → 1 6 / 8 10',
      hints: ['입력 받기와 정렬은 처음 코드에 들어 있어요. 정렬이 끝나면 s, e 가 시작 순으로 나란히 서 있어요.', '합친 결과는 벡터 ms, me 에 둬요. ms 가 비었거나 s[k] > me[length(me)] 이면 새 구간이라 ms 와 me 에 하나씩 붙여요. 아니면 겹치니까 me[length(me)] <- max(me[length(me)], e[k]) 로 끝만 늘려요.', '마지막에 for (k in seq_along(ms)) cat(ms[k], me[k], "\\n")'],
      starter: 'n <- as.numeric(readline())\ns <- c()\ne <- c()\nfor (k in 1:n) {\n  p <- as.numeric(strsplit(readline(), " ")[[1]])\n  s <- c(s, p[1])\n  e <- c(e, p[2])\n}\nord <- order(s, e)\ns <- s[ord]\ne <- e[ord]\n# 여기까지 입력을 받아 시작 순으로 줄 세웠어요.\n# ① 합친 구간을 담을 ms, me 를 빈 벡터로 두세요\n# ② for (k in 1:n) 로 보며 새 구간이면 붙이고, 겹치면 me 의 마지막 끝만 늘려요\n# ③ ms, me 를 한 줄에 하나씩 "1 6"처럼 보여 주세요\n',
      solution: 'n <- as.numeric(readline())\ns <- c()\ne <- c()\nfor (k in 1:n) {\n  p <- as.numeric(strsplit(readline(), " ")[[1]])\n  s <- c(s, p[1])\n  e <- c(e, p[2])\n}\nord <- order(s, e)\ns <- s[ord]\ne <- e[ord]\nms <- c()\nme <- c()\nfor (k in 1:n) {\n  if (length(ms) == 0 || s[k] > me[length(me)]) {\n    ms <- c(ms, s[k])\n    me <- c(me, e[k])\n  } else {\n    me[length(me)] <- max(me[length(me)], e[k])\n  }\n}\nfor (k in seq_along(ms)) {\n  cat(ms[k], me[k], "\\n")\n}',
      cases: [{ stdin: ['3', '8 10', '1 3', '2 6'], expected: '1 6\n8 10' }, { stdin: ['1', '4 9'], expected: '4 9' }, { stdin: ['2', '3 5', '5 7'], expected: '3 7' }, { stdin: ['3', '1 10', '2 3', '4 5'], expected: '1 10' }, { stdin: ['3', '1 2', '4 5', '7 8'], expected: '1 2\n4 5\n7 8' }, { stdin: ['4', '6 8', '1 4', '2 5', '9 12'], expected: '1 5\n6 8\n9 12' }],
      note: '구간 합치기: order로 시작 순 정렬 → 앞 구간 끝과 비교해 이어 붙이기'
    },
    {
      id: 'rp-c2-10', unit: 'c2', kind: 'write', title: '두 정렬된 목록 합치기(병합)', time: 15, challenge: true,
      lead: '이미 정렬된 두 줄을 하나로 합칠 때는 처음부터 다시 정렬할 필요가 없어요. 두 줄의 맨 앞을 손가락 두 개(i, j)로 가리키고, 둘 중 작은 것을 결과에 옮긴 뒤 그 손가락만 한 칸 옮겨요. 한쪽이 다 떨어지면 남은 쪽을 그대로 뒤에 붙여요. 이것이 병합 정렬의 핵심 조각이에요. 빈 줄을 잘랐을 때 생기는 빈 조각("")은 x[x != ""]로 걸러 내요.',
      task: '작은 수부터 정렬된 두 목록을 한 줄씩 빈칸으로 띄어 입력받아, 하나로 합친 정렬된 목록을 보여 주세요. 줄이 비어 있을 수도 있어요.\n예) 1 4 7 과 2 3 9 → 1 2 3 4 7 9',
      hints: ['x <- strsplit(readline(), " ")[[1]]; a <- as.numeric(x[x != ""]) 로 받아요. b도 똑같이요.', 'i <- 1, j <- 1 로 두고 while (i <= length(a) && j <= length(b)) 로 돌아요. a[i] <= b[j]이면 a[i]를 붙이고 i <- i + 1 해요. 아니면 b[j]를 붙이고 j <- j + 1 해요.', '반복이 끝나면 if (i <= length(a)) result <- c(result, a[i:length(a)]) 처럼 남은 것을 붙이고(b도) cat(result, "\\n")'],
      starter: '# 여기에 코드를 써 보세요\n',
      solution: 'x <- strsplit(readline(), " ")[[1]]\na <- as.numeric(x[x != ""])\nx <- strsplit(readline(), " ")[[1]]\nb <- as.numeric(x[x != ""])\ni <- 1\nj <- 1\nresult <- c()\nwhile (i <= length(a) && j <= length(b)) {\n  if (a[i] <= b[j]) {\n    result <- c(result, a[i])\n    i <- i + 1\n  } else {\n    result <- c(result, b[j])\n    j <- j + 1\n  }\n}\nif (i <= length(a)) {\n  result <- c(result, a[i:length(a)])\n}\nif (j <= length(b)) {\n  result <- c(result, b[j:length(b)])\n}\ncat(result, "\\n")',
      cases: [{ stdin: ['1 4 7', '2 3 9'], expected: '1 2 3 4 7 9' }, { stdin: ['1 2 3', '4 5 6'], expected: '1 2 3 4 5 6' }, { stdin: ['', '3 8'], expected: '3 8' }, { stdin: ['5 5 6', '5 7'], expected: '5 5 5 6 7' }, { stdin: ['10', '1 2 3 4'], expected: '1 2 3 4 10' }, { stdin: ['2 4 6 8', '1 3 5 7'], expected: '1 2 3 4 5 6 7 8' }],
      note: '병합: 두 줄의 맨 앞끼리 비교해 작은 것부터 옮기기'
    },
    // ---------- c3 글자 다루기 더 ----------
    {
      id: 'rp-c3-01', unit: 'c3', kind: 'follow', title: '단어 수 세기 따라 하기', time: 3,
      lead: 'strsplit(문장, " ")[[1]]은 문장을 빈칸마다 잘라 단어 벡터를 만들어 줘요. 벡터의 길이 length()가 곧 단어 수예요. seq_along(words)는 1, 2, 3 … 처럼 칸 번호를 차례로 줘요.',
      task: '예제를 그대로 실행해 단어 수와 단어 목록을 확인하세요.\n단어 수: 5\n1 나는\n…\n5 배웠다',
      hints: ['strsplit(…, " ")은 빈칸을 기준으로 잘라요.', 'words[i]로 i번 단어를 꺼내요.', '예제를 그대로 실행하면 완료돼요.'],
      starter: 'sentence <- "나는 오늘 학교에서 코딩을 배웠다"\nwords <- strsplit(sentence, " ")[[1]]\ncat("단어 수:", length(words), "\\n")\nfor (i in seq_along(words)) {\n  cat(i, words[i], "\\n")\n}',
      solution: 'sentence <- "나는 오늘 학교에서 코딩을 배웠다"\nwords <- strsplit(sentence, " ")[[1]]\ncat("단어 수:", length(words), "\\n")\nfor (i in seq_along(words)) {\n  cat(i, words[i], "\\n")\n}',
      cases: [{ stdin: [], expected: '단어 수: 5\n1 나는\n2 오늘\n3 학교에서\n4 코딩을\n5 배웠다' }],
      note: 'strsplit(문장, " ")[[1]] → 단어 벡터, length()로 단어 수'
    },
    {
      id: 'rp-c3-02', unit: 'c3', kind: 'change', title: '대문자 첫 글자 고치기', time: 6,
      lead: 'toupper()는 모든 글자를 대문자로 바꿔요. 첫 글자만 대문자로 만들려면 toupper(substr(w, 1, 1))(첫 글자를 대문자로)와 substr(w, 2, nchar(w))(나머지 그대로)를 paste0로 이어 붙이면 돼요. R 함수들은 벡터를 통째로 받으니, 단어 벡터 전체를 한 줄로 바꿀 수 있어요.',
      task: '영어 문장을 입력받아 각 단어의 첫 글자만 대문자로 바꿔 보여 주세요. hello r world를 넣으면 Hello R World예요. 지금 코드는 전부 대문자가 돼요. 고쳐 보세요.',
      hints: ['toupper(words)는 단어 전체를 바꿔요.', '첫 글자 substr(words, 1, 1)만 대문자로, 나머지 substr(words, 2, nchar(words))는 그대로 두세요.', 'result <- paste0(toupper(substr(words, 1, 1)), substr(words, 2, nchar(words)))'],
      starter: 'words <- strsplit(readline(), " ")[[1]]\nresult <- toupper(words)\ncat(paste(result, collapse = " "), "\\n")',
      solution: 'words <- strsplit(readline(), " ")[[1]]\nresult <- paste0(toupper(substr(words, 1, 1)), substr(words, 2, nchar(words)))\ncat(paste(result, collapse = " "), "\\n")',
      cases: [{ stdin: ['hello r world'], expected: 'Hello R World' }, { stdin: ['i love coding'], expected: 'I Love Coding' }, { stdin: ['a'], expected: 'A' }],
      note: '첫 글자만 대문자: paste0(toupper(substr(w, 1, 1)), substr(w, 2, nchar(w)))'
    },
    {
      id: 'rp-c3-03', unit: 'c3', kind: 'change', title: '모음 세기 고치기', time: 6,
      lead: '영어의 모음은 a, e, i, o, u 다섯 개예요. 그런데 "A"와 "a"는 컴퓨터에게 다른 글자예요. 그래서 대문자 모음을 놓치기 쉬워요. tolower()로 먼저 소문자로 바꾼 뒤 비교하면 대문자도 함께 셀 수 있어요. chars %in% vowels 는 글자마다 "모음 목록에 있나요?"를 한꺼번에 TRUE/FALSE로 알려 주고, sum()이 TRUE의 개수를 세요.',
      task: '영어 문장을 입력받아 모음이 몇 개인지 보여 주세요. Apple Is Orange를 넣으면 "모음: 6개"예요. 지금 코드는 대문자 모음을 빼먹어요. 고쳐 보세요.',
      hints: ['A, I, O 같은 대문자 모음이 빠지고 있어요.', '비교하기 전에 글자를 소문자로 바꿔 보세요.', 'count <- sum(tolower(chars) %in% vowels)'],
      starter: 'chars <- strsplit(readline(), "")[[1]]\nvowels <- c("a", "e", "i", "o", "u")\ncount <- sum(chars %in% vowels)\ncat(paste0("모음: ", count, "개"), "\\n")',
      solution: 'chars <- strsplit(readline(), "")[[1]]\nvowels <- c("a", "e", "i", "o", "u")\ncount <- sum(tolower(chars) %in% vowels)\ncat(paste0("모음: ", count, "개"), "\\n")',
      cases: [{ stdin: ['Apple Is Orange'], expected: '모음: 6개' }, { stdin: ['rhythm'], expected: '모음: 0개' }, { stdin: ['EDUCATION'], expected: '모음: 5개' }],
      note: '대소문자 상관없이 비교하려면 tolower()로 맞춘 뒤 비교해요.'
    },
    {
      id: 'rp-c3-04', unit: 'c3', kind: 'blank', title: 'RLE 압축(aaabb→a3b2) 빈칸', time: 7,
      lead: 'RLE는 같은 글자가 이어지면 "글자 + 몇 번"으로 줄여 쓰는 압축 방법이에요. aaabb는 a가 3번, b가 2번이라 a3b2가 돼요. R에는 이 일을 해 주는 rle() 함수가 이미 있어요! rle(글자 벡터)를 하면 $values에 이어진 글자들이, $lengths에 각각 몇 번 이어졌는지가 들어 있어요. paste0(…, collapse = "")로 짝지어 한 줄로 이으면 끝이에요.',
      task: '빈칸을 채워 글자를 입력받아 RLE로 압축해 보여 주세요. aaabb를 넣으면 a3b2, abc를 넣으면 a1b1c1이에요.',
      hints: ['r$values 옆에 "몇 번 이어졌는지"를 붙여야 해요.', 'rle 결과에서 이어진 길이는 lengths 칸에 있어요.', 'paste0(r$values, r$lengths, collapse = "")'],
      starter: 'chars <- strsplit(readline(), "")[[1]]\nr <- rle(chars)\ncat(paste0(r$values, r$___, collapse = ""), "\\n")',
      solution: 'chars <- strsplit(readline(), "")[[1]]\nr <- rle(chars)\ncat(paste0(r$values, r$lengths, collapse = ""), "\\n")',
      cases: [{ stdin: ['aaabb'], expected: 'a3b2' }, { stdin: ['abc'], expected: 'a1b1c1' }, { stdin: ['zzzzzz'], expected: 'z6' }, { stdin: ['aabbbaa'], expected: 'a2b3a2' }],
      note: 'rle(v) → $values(글자) + $lengths(이어진 횟수)'
    },
    {
      id: 'rp-c3-05', unit: 'c3', kind: 'blank', title: '애너그램 판정 빈칸', time: 6,
      lead: '애너그램은 글자의 순서만 바꿔 다른 단어를 만든 것이에요. listen과 silent처럼요. 두 단어의 글자를 각각 한 글자씩 잘라 sort()로 정렬하면, 애너그램이라면 똑같은 벡터가 돼요. identical(가, 나)는 두 벡터가 완전히 같은지 TRUE/FALSE로 알려 줘요.',
      task: '빈칸을 채워 두 단어를 한 줄씩 입력받아 애너그램이면 "애너그램이에요", 아니면 "애너그램이 아니에요"를 보여 주세요.',
      hints: ['a는 이미 한 글자씩 잘라 정렬했어요.', 'b도 똑같이 잘라서 정렬해야 해요.', 'sb <- sort(strsplit(b, "")[[1]])'],
      starter: 'a <- readline()\nb <- readline()\nsa <- sort(strsplit(a, "")[[1]])\nsb <- ___\nif (identical(sa, sb)) {\n  cat("애너그램이에요\\n")\n} else {\n  cat("애너그램이 아니에요\\n")\n}',
      solution: 'a <- readline()\nb <- readline()\nsa <- sort(strsplit(a, "")[[1]])\nsb <- sort(strsplit(b, "")[[1]])\nif (identical(sa, sb)) {\n  cat("애너그램이에요\\n")\n} else {\n  cat("애너그램이 아니에요\\n")\n}',
      cases: [{ stdin: ['listen', 'silent'], expected: '애너그램이에요' }, { stdin: ['hello', 'world'], expected: '애너그램이 아니에요' }, { stdin: ['apple', 'paple'], expected: '애너그램이에요' }, { stdin: ['aab', 'abb'], expected: '애너그램이 아니에요' }],
      note: '애너그램: 글자를 정렬해 보면 같아요.'
    },
    {
      id: 'rp-c3-06', unit: 'c3', kind: 'blank', title: '문장 회문(띄어쓰기 무시) 빈칸', time: 6,
      lead: '앞에서 읽어도 뒤에서 읽어도 같은 말을 회문이라고 해요. "다시 합창 합시다"처럼 문장이면 띄어쓰기를 빼고 비교해요. gsub(" ", "", s)로 빈칸을 모두 없애고 tolower()로 대소문자를 맞춘 뒤, 한 글자씩 자른 벡터가 rev()로 뒤집은 벡터와 모든 칸에서 같은지(all) 보면 돼요.',
      task: '빈칸을 채워 문장을 입력받아 회문이면 "회문이에요", 아니면 "회문이 아니에요"를 보여 주세요. never odd or even은 회문이에요.',
      hints: ['벡터를 거꾸로 뒤집는 R 함수를 떠올려 보세요.', 'rev(벡터)는 순서를 거꾸로 바꾼 벡터를 돌려줘요.', 'if (all(chars == rev(chars))) {'],
      starter: 's <- readline()\nclean <- tolower(gsub(" ", "", s))\nchars <- strsplit(clean, "")[[1]]\nif (all(chars == ___)) {\n  cat("회문이에요\\n")\n} else {\n  cat("회문이 아니에요\\n")\n}',
      solution: 's <- readline()\nclean <- tolower(gsub(" ", "", s))\nchars <- strsplit(clean, "")[[1]]\nif (all(chars == rev(chars))) {\n  cat("회문이에요\\n")\n} else {\n  cat("회문이 아니에요\\n")\n}',
      cases: [{ stdin: ['never odd or even'], expected: '회문이에요' }, { stdin: ['다시 합창 합시다'], expected: '회문이에요' }, { stdin: ['hello world'], expected: '회문이 아니에요' }, { stdin: ['Was it a cat I saw'], expected: '회문이에요' }],
      note: '회문 검사: 빈칸 없애고, 대소문자 맞추고, rev()와 비교'
    },
    {
      id: 'rp-c3-07', unit: 'c3', kind: 'write', title: '가장 긴 단어 찾기 짜기', time: 8,
      lead: 'nchar(words)는 단어 벡터의 글자 수를 한꺼번에 구해 줘요. which.max(벡터)는 가장 큰 값이 몇 번째 칸에 있는지 알려 주는데, 가장 큰 값이 여러 개면 맨 처음 것을 골라 줘요. 그러니 words[which.max(nchar(words))]가 곧 "먼저 나온 가장 긴 단어"예요.',
      task: '문장을 입력받아 가장 긴 단어와 글자 수를 "가장 긴 단어: programming (11글자)"처럼 보여 주세요. 길이가 같은 단어가 여럿이면 먼저 나온 것을 고르세요.',
      hints: ['words <- strsplit(readline(), " ")[[1]] 로 단어를 나눠요.', 'best <- words[which.max(nchar(words))]', 'cat(paste0("가장 긴 단어: ", best, " (", nchar(best), "글자)"), "\\n")'],
      starter: '# 여기에 코드를 써 보세요\n',
      solution: 'words <- strsplit(readline(), " ")[[1]]\nbest <- words[which.max(nchar(words))]\ncat(paste0("가장 긴 단어: ", best, " (", nchar(best), "글자)"), "\\n")',
      cases: [{ stdin: ['i like programming very much'], expected: '가장 긴 단어: programming (11글자)' }, { stdin: ['cat dog pig'], expected: '가장 긴 단어: cat (3글자)' }, { stdin: ['코딩은 정말 재미있는 공부'], expected: '가장 긴 단어: 재미있는 (4글자)' }],
      note: 'which.max(v) → 가장 큰 값의 첫 자리 번호'
    },
    {
      id: 'rp-c3-08', unit: 'c3', kind: 'write', title: '간단한 계산식 "3 + 4" 읽어 계산 짜기', time: 9,
      lead: '"3 + 4"처럼 빈칸으로 띄어 쓴 식은 strsplit으로 나누면 "3", "+", "4" 세 조각이 돼요. 1번과 3번은 as.numeric()으로 수로 바꾸고, 2번 기호를 if로 보고 알맞은 계산을 하면 돼요. 계산기 프로그램이 식을 읽는 첫걸음이에요.',
      task: '식을 한 줄 입력받아 "식 = 답"을 보여 주세요. 기호는 + - * / 네 가지이고, /는 "몫 나머지"로 보여 줘요.\n3 + 4 → 3 + 4 = 7\n7 - 10 → 7 - 10 = -3\n17 / 5 → 17 / 5 = 3 나머지 2',
      hints: ['p <- strsplit(readline(), " ")[[1]] 로 세 조각을 받고 a <- as.numeric(p[1]), op <- p[2], b <- as.numeric(p[3])', 'if (op == "+") { … } else if (op == "-") { … } 로 나눠요. 몫은 a %/% b, 나머지는 a %% b 예요.', '마지막 줄 예: cat(a, op, b, "=", a %/% b, "나머지", a %% b, "\\n")'],
      starter: 'p <- strsplit(readline(), " ")[[1]]\n# p[1] 은 앞의 수, p[2] 는 기호, p[3] 은 뒤의 수예요(모두 글자).\n# ① a, b 는 as.numeric()으로 수로 바꾸고, op 에 기호를 담아요\n# ② if (op == "+") … else if … 로 기호마다 계산해 "3 + 4 = 7"처럼 보여 줘요\n# ③ / 일 때는 몫(%/%)과 나머지(%%)를 "3 나머지 2"처럼 보여 줘요\n',
      solution: 'p <- strsplit(readline(), " ")[[1]]\na <- as.numeric(p[1])\nop <- p[2]\nb <- as.numeric(p[3])\nif (op == "+") {\n  cat(a, op, b, "=", a + b, "\\n")\n} else if (op == "-") {\n  cat(a, op, b, "=", a - b, "\\n")\n} else if (op == "*") {\n  cat(a, op, b, "=", a * b, "\\n")\n} else {\n  cat(a, op, b, "=", a %/% b, "나머지", a %% b, "\\n")\n}',
      cases: [{ stdin: ['3 + 4'], expected: '3 + 4 = 7' }, { stdin: ['12 * 5'], expected: '12 * 5 = 60' }, { stdin: ['7 - 10'], expected: '7 - 10 = -3' }, { stdin: ['17 / 5'], expected: '17 / 5 = 3 나머지 2' }, { stdin: ['20 / 4'], expected: '20 / 4 = 5 나머지 0' }],
      note: '식 읽기: strsplit으로 조각내고 기호에 따라 계산'
    },
    {
      id: 'rp-c3-09', unit: 'c3', kind: 'write', title: 'RLE 압축 풀기', time: 15, challenge: true,
      lead: 'RLE 압축을 거꾸로 풀면 a3b2가 다시 aaabb가 돼요. 조심할 점은 횟수가 두 자리 이상일 수도 있다는 것이에요. a12는 a가 12번이에요! R에서는 "글자 찾기 규칙"(정규 표현식)으로 한 번에 뽑아낼 수 있어요. regmatches(s, gregexpr("[0-9]+", s))[[1]]은 이어진 숫자 덩어리들을, "[^0-9]"는 숫자가 아닌 글자 하나하나를 뽑아요. 그리고 rep(c("a", "b"), c(3, 2))는 "a" "a" "a" "b" "b"처럼 글자마다 정한 횟수만큼 되풀이해 줘요.',
      task: 'RLE로 압축된 글자를 입력받아 풀어서 보여 주세요. 글자는 숫자가 아닌 아무 글자이고, 뒤에 1 이상의 횟수가 붙어 있어요.\na3b2 → aaabb\na12b1 → aaaaaaaaaaaab\n가3나2 → 가가가나나',
      hints: ['ch <- regmatches(s, gregexpr("[^0-9]", s))[[1]] 로 글자들을 뽑아요.', 'num <- as.numeric(regmatches(s, gregexpr("[0-9]+", s))[[1]]) 로 횟수들을 뽑아요. ch와 num은 같은 순서로 짝이 맞아요.', 'cat(paste(rep(ch, num), collapse = ""), "\\n")'],
      starter: '# 여기에 코드를 써 보세요\n',
      solution: 's <- readline()\nch <- regmatches(s, gregexpr("[^0-9]", s))[[1]]\nnum <- as.numeric(regmatches(s, gregexpr("[0-9]+", s))[[1]])\ncat(paste(rep(ch, num), collapse = ""), "\\n")',
      cases: [{ stdin: ['a3b2'], expected: 'aaabb' }, { stdin: ['x1'], expected: 'x' }, { stdin: ['a12b1'], expected: 'aaaaaaaaaaaab' }, { stdin: ['a1b1c1'], expected: 'abc' }, { stdin: ['z10'], expected: 'zzzzzzzzzz' }, { stdin: ['가3나2'], expected: '가가가나나' }],
      note: '압축 풀기: 글자들과 숫자 덩어리를 따로 뽑아 rep(글자, 횟수)'
    },
    {
      id: 'rp-c3-10', unit: 'c3', kind: 'write', title: '문장 속 단어 빈도 표', time: 15, challenge: true,
      lead: '글에서 어떤 단어가 많이 나오는지 세면 글의 중심 내용을 짐작할 수 있어요. 그런데 "Cat"과 "cat", "cat."과 "cat"은 같은 단어로 봐야 해요. 그래서 먼저 tolower()로 소문자로 맞추고, gsub("[.,!?]", " ", s)로 문장 부호 . , ! ? 를 빈칸으로 바꾼 다음 잘라요. 빈칸이 겹쳐 생긴 빈 조각("")은 걸러 내요. 정렬은 order(-cnt, u)처럼 "횟수 큰 순, 같으면 가나다(abc) 순"으로 두 기준을 함께 줄 수 있어요.',
      task: '문장을 입력받아 첫 줄에 "서로 다른 단어 N개", 그 아래에 "단어 횟수"를 많이 나온 순으로 보여 주세요. 횟수가 같으면 가나다(abc) 순이에요. 대소문자는 구분하지 않고 . , ! ? 는 지워요.\n예) The cat and the dog. The END! →\n서로 다른 단어 5개\nthe 3\nand 1\ncat 1\ndog 1\nend 1',
      hints: ['s <- gsub("[.,!?]", " ", tolower(readline())) 후 words <- strsplit(s, " ")[[1]]; words <- words[words != ""]', 'u <- unique(words); cnt <- sapply(u, function(w) sum(words == w)) 로 세요. 서로 다른 단어 수는 length(u)예요.', 'for (k in order(-cnt, u)) cat(u[k], cnt[k], "\\n")'],
      starter: '# 여기에 코드를 써 보세요\n',
      solution: 's <- gsub("[.,!?]", " ", tolower(readline()))\nwords <- strsplit(s, " ")[[1]]\nwords <- words[words != ""]\nu <- unique(words)\ncnt <- sapply(u, function(w) sum(words == w))\ncat(paste0("서로 다른 단어 ", length(u), "개"), "\\n")\nfor (k in order(-cnt, u)) {\n  cat(u[k], cnt[k], "\\n")\n}',
      cases: [{ stdin: ['The cat and the dog. The END!'], expected: '서로 다른 단어 5개\nthe 3\nand 1\ncat 1\ndog 1\nend 1' }, { stdin: ['hello'], expected: '서로 다른 단어 1개\nhello 1' }, { stdin: ['Go, go, GO!'], expected: '서로 다른 단어 1개\ngo 3' }, { stdin: ['a b c b a b'], expected: '서로 다른 단어 3개\nb 3\na 2\nc 1' }, { stdin: ['나는 사과가 좋다. 너는 사과가 좋니?'], expected: '서로 다른 단어 5개\n사과가 2\n나는 1\n너는 1\n좋니 1\n좋다 1' }],
      note: '단어 빈도 표: 소문자로 맞추기 → 부호 지우기 → unique·sum으로 세기 → order(-횟수, 단어)'
    },
    // ---------- c4 작은 게임 ----------
    {
      id: 'rp-c4-01', unit: 'c4', kind: 'follow', title: '숫자 야구 판정 따라 하기', time: 4,
      lead: '숫자 야구는 숨겨진 세 자리 수를 맞히는 게임이에요. 숫자와 자리가 모두 맞으면 스트라이크, 숫자는 있는데 자리가 다르면 볼이에요. R은 벡터끼리 한꺼번에 비교할 수 있어서, sum(g == s)가 곧 "같은 자리 같은 숫자" 개수예요. sum(g %in% s)는 "어디든 들어 있는 숫자" 개수라서, 여기서 스트라이크를 빼면 볼이 돼요.',
      task: '예제를 그대로 실행해 판정 결과를 확인하세요.\n123 → 0 스트라이크 2 볼\n328 → 1 스트라이크 2 볼\n382 → 3 스트라이크 0 볼',
      hints: ['g == s 는 세 자리를 한꺼번에 비교해 TRUE/FALSE 세 개를 줘요.', 'g %in% s 는 숫자마다 비밀 수 안에 있는지 알려 줘요.', '예제를 그대로 실행하면 완료돼요.'],
      starter: 's <- strsplit("382", "")[[1]]\nguesses <- c("123", "328", "382")\nfor (guess in guesses) {\n  g <- strsplit(guess, "")[[1]]\n  strike <- sum(g == s)\n  ball <- sum(g %in% s) - strike\n  cat(guess, "→", strike, "스트라이크", ball, "볼\\n")\n}',
      solution: 's <- strsplit("382", "")[[1]]\nguesses <- c("123", "328", "382")\nfor (guess in guesses) {\n  g <- strsplit(guess, "")[[1]]\n  strike <- sum(g == s)\n  ball <- sum(g %in% s) - strike\n  cat(guess, "→", strike, "스트라이크", ball, "볼\\n")\n}',
      cases: [{ stdin: [], expected: '123 → 0 스트라이크 2 볼\n328 → 1 스트라이크 2 볼\n382 → 3 스트라이크 0 볼' }],
      note: '스트라이크 = sum(g == s), 볼 = sum(g %in% s) − 스트라이크'
    },
    {
      id: 'rp-c4-02', unit: 'c4', kind: 'change', title: '가위바위보 승패 표 고치기', time: 6,
      lead: '가위바위보 규칙을 이름표 달린 벡터로 "이기는 손 = 지는 손"처럼 표로 만들어 두면 if를 길게 쓰지 않아도 돼요. wins[["가위"]]는 "보"예요. 가위가 보를 이기니까요. 표 한 칸만 틀려도 판정이 엉망이 돼요.',
      task: '두 사람의 손을 한 줄에 빈칸으로 띄어 입력받아 "첫째가 이겨요", "둘째가 이겨요", "비겼어요" 중 하나를 보여 주세요. "보 바위"를 넣으면 첫째가 이겨요. 지금은 표에 틀린 칸이 하나 있어요. 찾아 고쳐 보세요.',
      hints: ['보는 무엇을 이길까요? 보자기로 감쌀 수 있는 것이에요.', '"보" = "가위" 칸이 틀렸어요.', 'wins <- c("가위" = "보", "바위" = "가위", "보" = "바위")'],
      starter: 'wins <- c("가위" = "보", "바위" = "가위", "보" = "가위")\nhands <- strsplit(readline(), " ")[[1]]\na <- hands[1]\nb <- hands[2]\nif (a == b) {\n  cat("비겼어요\\n")\n} else if (wins[[a]] == b) {\n  cat("첫째가 이겨요\\n")\n} else {\n  cat("둘째가 이겨요\\n")\n}',
      solution: 'wins <- c("가위" = "보", "바위" = "가위", "보" = "바위")\nhands <- strsplit(readline(), " ")[[1]]\na <- hands[1]\nb <- hands[2]\nif (a == b) {\n  cat("비겼어요\\n")\n} else if (wins[[a]] == b) {\n  cat("첫째가 이겨요\\n")\n} else {\n  cat("둘째가 이겨요\\n")\n}',
      cases: [{ stdin: ['보 바위'], expected: '첫째가 이겨요' }, { stdin: ['가위 바위'], expected: '둘째가 이겨요' }, { stdin: ['보 보'], expected: '비겼어요' }, { stdin: ['바위 보'], expected: '둘째가 이겨요' }],
      note: '규칙은 표(이름표 벡터)로 — 표가 맞으면 판정은 한 줄이에요.'
    },
    {
      id: 'rp-c4-03', unit: 'c4', kind: 'change', title: '주사위 두 개 합 고치기', time: 6,
      lead: 'sample(1:6, 1)은 1부터 6 사이의 수 하나를 무작위로 골라요. 주사위 두 개를 던지려면 sample을 두 번 따로 불러야 해요. set.seed(수)를 쓰면 같은 시작값에서는 늘 같은 "무작위" 결과가 나와서, 실험을 똑같이 다시 해 볼 수 있어요.',
      task: '시작값(seed)을 입력받아 주사위 두 개를 5번 던지고, 한 줄에 "3 + 5 = 8"처럼 보여 주세요. 지금 코드는 주사위 하나를 던지고 같은 눈을 두 번 쓰고 있어서 늘 같은 수끼리 더해요. 고쳐 보세요.',
      hints: ['b <- a 는 첫째 주사위 눈을 그대로 베껴요.', '둘째 주사위도 따로 던져야 해요.', 'b <- sample(1:6, 1)'],
      starter: 'set.seed(as.numeric(readline()))\nfor (i in 1:5) {\n  a <- sample(1:6, 1)\n  b <- a\n  cat(a, "+", b, "=", a + b, "\\n")\n}',
      solution: 'set.seed(as.numeric(readline()))\nfor (i in 1:5) {\n  a <- sample(1:6, 1)\n  b <- sample(1:6, 1)\n  cat(a, "+", b, "=", a + b, "\\n")\n}',
      cases: [{ stdin: ['1'], expected: '1 + 4 = 5\n1 + 2 = 3\n5 + 3 = 8\n6 + 2 = 8\n3 + 3 = 6' }, { stdin: ['7'], expected: '2 + 3 = 5\n4 + 2 = 6\n2 + 6 = 8\n3 + 6 = 9\n3 + 2 = 5' }, { stdin: ['42'], expected: '1 + 5 = 6\n1 + 1 = 2\n2 + 4 = 6\n2 + 2 = 4\n1 + 4 = 5' }],
      note: '주사위 n개 = sample을 n번 따로, set.seed로 결과를 고정해 다시 볼 수 있어요.'
    },
    {
      id: 'rp-c4-04', unit: 'c4', kind: 'blank', title: '틱택토 가로 판정 빈칸', time: 6,
      lead: '틱택토는 3×3 판에 O와 X를 번갈아 놓아 한 줄을 먼저 채우면 이기는 게임이에요. R에서는 판을 행렬(matrix, 가로세로로 칸이 놓인 표)로 담으면 편해요. board[r, ]는 r번째 가로줄 전체예요. 한 줄의 세 칸이 모두 같은지는 length(unique(줄)) == 1(서로 다른 글자가 한 가지뿐)로 알 수 있어요. 빈칸 "."이 셋 같은 것은 승리가 아니에요.',
      task: '빈칸을 채워 판 세 줄을 입력받아 가로 한 줄을 모두 채운 사람을 "가로 승자: O"처럼 보여 주세요. 없으면 "가로 승자: 없음"이에요.',
      hints: ['row는 r번째 가로줄 세 칸이에요. 서로 다른 글자가 몇 가지인지 세어 봐요.', '세 칸이 모두 같으면 unique(row)의 길이가 1이에요.', 'if (length(unique(row)) == 1 && row[1] != ".") {'],
      starter: 'board <- matrix("", 3, 3)\nfor (r in 1:3) {\n  board[r, ] <- strsplit(readline(), "")[[1]]\n}\nwinner <- "없음"\nfor (r in 1:3) {\n  row <- board[r, ]\n  if (length(unique(row)) == ___ && row[1] != ".") {\n    winner <- row[1]\n  }\n}\ncat("가로 승자:", winner, "\\n")',
      solution: 'board <- matrix("", 3, 3)\nfor (r in 1:3) {\n  board[r, ] <- strsplit(readline(), "")[[1]]\n}\nwinner <- "없음"\nfor (r in 1:3) {\n  row <- board[r, ]\n  if (length(unique(row)) == 1 && row[1] != ".") {\n    winner <- row[1]\n  }\n}\ncat("가로 승자:", winner, "\\n")',
      cases: [{ stdin: ['XO.', 'OOO', 'X.X'], expected: '가로 승자: O' }, { stdin: ['XOX', 'OXO', 'OXO'], expected: '가로 승자: 없음' }, { stdin: ['...', '...', 'XXX'], expected: '가로 승자: X' }, { stdin: ['...', '...', '...'], expected: '가로 승자: 없음' }],
      note: '행렬 board[r, ] = r번째 가로줄 · 모두 같은지 = length(unique(…)) == 1'
    },
    {
      id: 'rp-c4-05', unit: 'c4', kind: 'blank', title: '지뢰 주변 숫자 빈칸', time: 8,
      lead: '지뢰 찾기 게임의 숫자는 그 칸을 둘러싼 8칸에 지뢰가 몇 개 있는지 알려 줘요. R 행렬은 grid[행 범위, 열 범위]로 작은 네모를 통째로 잘라 낼 수 있어요. max(1, r - 1):min(h, r + 1)처럼 범위를 판 안으로 줄이면 판 바깥 걱정이 없어요. 가운데 칸은 지뢰가 아닌 칸만 세니까, 잘라 낸 네모 안의 지뢰를 몽땅 세면 바로 주변 지뢰 수예요.',
      task: '빈칸을 채워 첫 줄에 "높이 너비", 다음 줄들에 판(* 지뢰, . 빈칸)을 입력받아 빈칸마다 주변 지뢰 수를 적은 판을 보여 주세요.\n예) 2 3, *.., ... → *10 / 110',
      hints: ['잘라 낸 네모 box 안에서 지뢰인 칸을 세야 해요.', '지뢰는 어떤 글자로 표시했나요?', 'sum(box == "*")'],
      starter: 'hw <- as.numeric(strsplit(readline(), " ")[[1]])\nh <- hw[1]\nw <- hw[2]\ngrid <- matrix("", h, w)\nfor (r in 1:h) {\n  grid[r, ] <- strsplit(readline(), "")[[1]]\n}\nfor (r in 1:h) {\n  line <- ""\n  for (k in 1:w) {\n    if (grid[r, k] == "*") {\n      line <- paste0(line, "*")\n    } else {\n      box <- grid[max(1, r - 1):min(h, r + 1), max(1, k - 1):min(w, k + 1)]\n      line <- paste0(line, sum(box == ___))\n    }\n  }\n  cat(line, "\\n")\n}',
      solution: 'hw <- as.numeric(strsplit(readline(), " ")[[1]])\nh <- hw[1]\nw <- hw[2]\ngrid <- matrix("", h, w)\nfor (r in 1:h) {\n  grid[r, ] <- strsplit(readline(), "")[[1]]\n}\nfor (r in 1:h) {\n  line <- ""\n  for (k in 1:w) {\n    if (grid[r, k] == "*") {\n      line <- paste0(line, "*")\n    } else {\n      box <- grid[max(1, r - 1):min(h, r + 1), max(1, k - 1):min(w, k + 1)]\n      line <- paste0(line, sum(box == "*"))\n    }\n  }\n  cat(line, "\\n")\n}',
      cases: [{ stdin: ['2 3', '*..', '...'], expected: '*10\n110' }, { stdin: ['3 3', '*.*', '...', '.*.'], expected: '*2*\n232\n1*1' }, { stdin: ['1 4', '....'], expected: '0000' }],
      note: '주변 칸 = 행렬에서 작은 네모 잘라 내기(범위를 판 안으로 줄이기)'
    },
    {
      id: 'rp-c4-06', unit: 'c4', kind: 'blank', title: '빙고 줄 세기 빈칸', time: 8,
      lead: '빙고판에서 지운 칸을 O, 안 지운 칸을 .으로 나타내요. 빙고 줄은 가로, 세로, 대각선 두 개예요. m <- board == "O"는 칸마다 TRUE/FALSE인 행렬이 되고, rowSums(m)은 가로줄마다, colSums(m)은 세로줄마다 TRUE 개수를 한꺼번에 세요. diag(m)은 ↘ 대각선 칸들이에요. ↙ 대각선은 (1, n), (2, n − 1) …처럼 열이 거꾸로 줄어드는데, m[cbind(행 번호들, 열 번호들)]로 그 칸들을 한 번에 꺼낼 수 있어요.',
      task: '빈칸을 채워 첫 줄에 판 크기 n, 다음 n줄에 판을 입력받아 "빙고 2줄"처럼 완성된 줄 수를 보여 주세요.',
      hints: ['빈칸은 ↙ 대각선의 열 번호들이에요.', '행이 1, 2, …, n일 때 열은 n, n − 1, …, 1이에요.', 'm[cbind(1:n, n:1)]'],
      starter: 'n <- as.numeric(readline())\nboard <- matrix("", n, n)\nfor (r in 1:n) {\n  board[r, ] <- strsplit(readline(), "")[[1]]\n}\nm <- board == "O"\nlines <- sum(rowSums(m) == n) + sum(colSums(m) == n)\nif (all(diag(m))) {\n  lines <- lines + 1\n}\nif (all(m[cbind(1:n, ___)])) {\n  lines <- lines + 1\n}\ncat(paste0("빙고 ", lines, "줄"), "\\n")',
      solution: 'n <- as.numeric(readline())\nboard <- matrix("", n, n)\nfor (r in 1:n) {\n  board[r, ] <- strsplit(readline(), "")[[1]]\n}\nm <- board == "O"\nlines <- sum(rowSums(m) == n) + sum(colSums(m) == n)\nif (all(diag(m))) {\n  lines <- lines + 1\n}\nif (all(m[cbind(1:n, n:1)])) {\n  lines <- lines + 1\n}\ncat(paste0("빙고 ", lines, "줄"), "\\n")',
      cases: [{ stdin: ['3', 'O.O', '.O.', 'O.O'], expected: '빙고 2줄' }, { stdin: ['3', 'OOO', 'O..', 'O..'], expected: '빙고 2줄' }, { stdin: ['4', 'O...', '.O..', '..O.', '...O'], expected: '빙고 1줄' }, { stdin: ['3', '...', '...', '...'], expected: '빙고 0줄' }],
      note: '대각선: ↘ diag(m) · ↙ m[cbind(1:n, n:1)]'
    },
    {
      id: 'rp-c4-07', unit: 'c4', kind: 'write', title: '미로에서 한 칸씩 움직이기 짜기', time: 10,
      lead: '게임 캐릭터의 움직임은 "지금 위치 + 방향"으로 계산해요. 위 U는 행 −1, 아래 D는 행 +1, 왼쪽 L은 열 −1, 오른쪽 R은 열 +1이에요. 이름표 벡터 dr <- c(U = -1, D = 1, L = 0, R = 0)로 표를 만들면 dr[[m]]으로 바로 꺼내 써요. 갈 칸이 판 밖이거나 벽(#)이면 움직이지 않고 제자리에 있어요. which(maze == "S", arr.ind = TRUE)는 "S"가 있는 칸의 행과 열 번호를 알려 줘요.',
      task: '첫 줄에 "높이 너비", 다음 줄들에 미로(# 벽, . 길, S 출발), 마지막 줄에 움직임(U D L R로 된 글자)을 입력받아요. 다 움직인 뒤\n도착: 2행 3열\n부딪힘: 1번\n처럼 위치(1부터 셈)와 벽이나 판 밖에 부딪힌 횟수를 보여 주세요.',
      hints: ['미로는 matrix("", h, w)에 한 줄씩 넣어요. 출발 칸은 pos <- which(maze == "S", arr.ind = TRUE)로 찾아요. 그러면 row <- pos[1, 1], col <- pos[1, 2]예요.', 'dr <- c(U = -1, D = 1, L = 0, R = 0), dc <- c(U = 0, D = 0, L = -1, R = 1) 로 방향 표를 만들어요.', 'nr, nc를 계산해 nr >= 1 && nr <= h && nc >= 1 && nc <= w && maze[nr, nc] != "#" 이면 옮기고, 아니면 bump <- bump + 1'],
      starter: '# 여기에 코드를 써 보세요\n',
      solution: 'hw <- as.numeric(strsplit(readline(), " ")[[1]])\nh <- hw[1]\nw <- hw[2]\nmaze <- matrix("", h, w)\nfor (r in 1:h) {\n  maze[r, ] <- strsplit(readline(), "")[[1]]\n}\nmoves <- strsplit(readline(), "")[[1]]\npos <- which(maze == "S", arr.ind = TRUE)\nrow <- pos[1, 1]\ncol <- pos[1, 2]\ndr <- c(U = -1, D = 1, L = 0, R = 0)\ndc <- c(U = 0, D = 0, L = -1, R = 1)\nbump <- 0\nfor (m in moves) {\n  nr <- row + dr[[m]]\n  nc <- col + dc[[m]]\n  if (nr >= 1 && nr <= h && nc >= 1 && nc <= w && maze[nr, nc] != "#") {\n    row <- nr\n    col <- nc\n  } else {\n    bump <- bump + 1\n  }\n}\ncat(paste0("도착: ", row, "행 ", col, "열"), "\\n")\ncat(paste0("부딪힘: ", bump, "번"), "\\n")',
      cases: [{ stdin: ['3 4', 'S..#', '.#..', '....', 'RRRDD'], expected: '도착: 3행 3열\n부딪힘: 1번' }, { stdin: ['2 2', 'S.', '..', 'UL'], expected: '도착: 1행 1열\n부딪힘: 2번' }, { stdin: ['3 3', '.S.', '.#.', '...', 'DLDRR'], expected: '도착: 2행 1열\n부딪힘: 3번' }],
      note: '움직이기 = 지금 위치 + 방향, 못 가면 제자리'
    },
    {
      id: 'rp-c4-08', unit: 'c4', kind: 'write', title: '라이프 게임 한 세대 짜기', time: 10,
      lead: '라이프 게임은 칸마다 살아 있는(#) 세포와 죽은(.) 세포가 있고, 주변 8칸의 산 세포 수로 다음 모습이 정해지는 놀이예요. ① 산 세포는 이웃이 2개나 3개면 살아남고, 아니면 죽어요. ② 죽은 세포는 이웃이 정확히 3개면 태어나요. 모든 칸을 "지금 판"을 보고 한꺼번에 정해야 하니, 새 판 행렬 nxt를 따로 만들어 채워요. 이웃 수는 주변 네모를 잘라 산 칸을 센 뒤, 가운데 자기 자신이 살아 있으면 1을 빼면 돼요. 판 바깥은 죽은 칸으로 봐요.',
      task: '첫 줄에 "높이 너비", 다음 줄들에 판을 입력받아 한 세대 뒤의 판을 보여 주세요.\n예) 3 3, ..., ###, ... → .#. / .#. / .#.',
      hints: ['nxt <- grid 로 복사해 두고, 원래 grid는 바꾸지 않아요.', '둘레 3 × 3 칸은 box <- grid[max(1, r - 1):min(h, r + 1), max(1, k - 1):min(w, k + 1)] 로 꺼내요. 이웃 수는 nb <- sum(box == "#") - (grid[r, k] == "#") 예요(가운데 자기 칸은 빼요).', '산 칸이면 nb == 2 || nb == 3 일 때 "#", 죽은 칸이면 nb == 3 일 때 "#", 나머지는 ".". 줄마다 cat(paste(nxt[r, ], collapse = ""), "\\n")'],
      starter: '# 여기에 코드를 써 보세요\n',
      solution: 'hw <- as.numeric(strsplit(readline(), " ")[[1]])\nh <- hw[1]\nw <- hw[2]\ngrid <- matrix("", h, w)\nfor (r in 1:h) {\n  grid[r, ] <- strsplit(readline(), "")[[1]]\n}\nnxt <- grid\nfor (r in 1:h) {\n  for (k in 1:w) {\n    box <- grid[max(1, r - 1):min(h, r + 1), max(1, k - 1):min(w, k + 1)]\n    nb <- sum(box == "#") - (grid[r, k] == "#")\n    if (grid[r, k] == "#" && (nb == 2 || nb == 3)) {\n      nxt[r, k] <- "#"\n    } else if (grid[r, k] == "." && nb == 3) {\n      nxt[r, k] <- "#"\n    } else {\n      nxt[r, k] <- "."\n    }\n  }\n}\nfor (r in 1:h) {\n  cat(paste(nxt[r, ], collapse = ""), "\\n")\n}',
      cases: [{ stdin: ['3 3', '...', '###', '...'], expected: '.#.\n.#.\n.#.' }, { stdin: ['4 4', '....', '.##.', '.##.', '....'], expected: '....\n.##.\n.##.\n....' }, { stdin: ['4 5', '.#...', '..#..', '###..', '.....'], expected: '.....\n#.#..\n.##..\n.#...' }],
      note: '라이프 게임: 이웃 2·3이면 생존, 3이면 탄생 — 새 판에 한꺼번에 적어요.'
    },
    {
      id: 'rp-c4-09', unit: 'c4', kind: 'write', title: '2048 한 줄 밀기', time: 15, challenge: true,
      lead: '2048 게임에서 왼쪽으로 밀면 ① 빈칸(0)을 빼고 수들을 왼쪽으로 모으고 ② 앞에서부터 같은 수가 붙어 있으면 하나로 합쳐요(2와 2 → 4). 단, 한 번 합쳐진 칸은 그 판에서 다시 합쳐지지 않아요. 그래서 2 2 2 2는 8이 아니라 4 4가 돼요. ③ 남은 자리는 0으로 채워요. R에서는 row[row != 0]으로 0을 한 번에 빼고, rep(0, 개수)로 0을 여러 개 만들 수 있어요.',
      task: '한 줄의 수들을 빈칸으로 띄어 입력받아 왼쪽으로 민 결과를 보여 주세요. 줄의 길이는 그대로예요.\n2 2 2 2 → 4 4 0 0\n2 0 2 4 → 4 4 0 0\n4 4 4 0 → 8 4 0 0',
      hints: ['tiles <- row[row != 0] 로 0을 빼고 모아요.', 'i <- 1 부터 while (i <= length(tiles))로 봐요. i < length(tiles) && tiles[i] == tiles[i + 1]이면 두 배를 붙이고 i <- i + 2 해요(합친 짝은 건너뛰기). 아니면 그대로 붙이고 i <- i + 1 해요.', 'result <- c(result, rep(0, length(row) - length(result))) 로 0을 채운 뒤 cat(result, "\\n")'],
      starter: '# 여기에 코드를 써 보세요\n',
      solution: 'row <- as.numeric(strsplit(readline(), " ")[[1]])\ntiles <- row[row != 0]\nresult <- c()\ni <- 1\nwhile (i <= length(tiles)) {\n  if (i < length(tiles) && tiles[i] == tiles[i + 1]) {\n    result <- c(result, tiles[i] * 2)\n    i <- i + 2\n  } else {\n    result <- c(result, tiles[i])\n    i <- i + 1\n  }\n}\nresult <- c(result, rep(0, length(row) - length(result)))\ncat(result, "\\n")',
      cases: [{ stdin: ['2 2 2 2'], expected: '4 4 0 0' }, { stdin: ['2 0 2 4'], expected: '4 4 0 0' }, { stdin: ['4 4 4 0'], expected: '8 4 0 0' }, { stdin: ['0 0 0 2'], expected: '2 0 0 0' }, { stdin: ['2 4 8 16'], expected: '2 4 8 16' }, { stdin: ['0 0 0 0'], expected: '0 0 0 0' }, { stdin: ['8 8 16 0 2 2'], expected: '16 16 4 0 0 0' }],
      note: '2048 밀기: 0 빼기 → 앞에서부터 한 번씩만 합치기 → 0 채우기'
    },
    {
      id: 'rp-c4-10', unit: 'c4', kind: 'write', title: '미로 출구까지 최단 칸 수', time: 15, challenge: true,
      lead: '출구까지 가장 짧은 길은 "너비 우선 탐색(BFS)"으로 찾아요. 출발점에서 1칸 만에 갈 수 있는 곳, 그다음 2칸 만에 갈 수 있는 곳…처럼 물결이 퍼지듯 넓혀 가요. 줄(큐)에 갈 곳을 넣고 앞에서부터 꺼내며, 처음 도착한 칸에 거리를 적어 두면 그것이 최단 거리예요. R에서는 큐를 행 번호 벡터 qr과 열 번호 벡터 qc로 두고, 지금 꺼낼 차례를 head 번호로 가리키면 편해요. 한 번 적은 칸은 다시 넣지 않아서 끝없이 돌지 않아요.',
      task: '첫 줄에 "높이 너비", 다음 줄들에 미로(# 벽, . 길, S 출발, E 출구)를 입력받아 상하좌우로 움직여 출구까지 가장 적게 움직인 칸 수를 "최단 거리: 6칸"처럼 보여 주세요. 갈 수 없으면 "길이 없어요"를 보여 주세요.',
      hints: ['dist <- matrix(-1, h, w) 로 거리표를 만들고, which(maze == "S", arr.ind = TRUE)로 찾은 출발 칸만 0으로 적어요.', '줄 서기 목록 qr <- c(sr), qc <- c(sc) 와 head <- 1 로 시작해요. while (head <= length(qr)) 안에서 r <- qr[head], k <- qc[head] 를 꺼내고 head <- head + 1 해요. 그다음 네 방향 dr <- c(-1, 1, 0, 0), dc <- c(0, 0, -1, 1) 을 살펴요.', '판 안이고, 벽이 아니고, dist가 -1인 칸이면 dist[nr, nc] <- dist[r, k] + 1 로 적고 qr, qc 뒤에 붙여요. 끝나고 출구 칸의 dist를 보면 돼요.'],
      starter: '# 여기에 코드를 써 보세요\n',
      solution: 'hw <- as.numeric(strsplit(readline(), " ")[[1]])\nh <- hw[1]\nw <- hw[2]\nmaze <- matrix("", h, w)\nfor (r in 1:h) {\n  maze[r, ] <- strsplit(readline(), "")[[1]]\n}\nstart <- which(maze == "S", arr.ind = TRUE)\ngoal <- which(maze == "E", arr.ind = TRUE)\ndist <- matrix(-1, h, w)\ndist[start[1, 1], start[1, 2]] <- 0\nqr <- c(start[1, 1])\nqc <- c(start[1, 2])\nhead <- 1\ndr <- c(-1, 1, 0, 0)\ndc <- c(0, 0, -1, 1)\nwhile (head <= length(qr)) {\n  r <- qr[head]\n  k <- qc[head]\n  head <- head + 1\n  for (d in 1:4) {\n    nr <- r + dr[d]\n    nc <- k + dc[d]\n    if (nr >= 1 && nr <= h && nc >= 1 && nc <= w && maze[nr, nc] != "#" && dist[nr, nc] == -1) {\n      dist[nr, nc] <- dist[r, k] + 1\n      qr <- c(qr, nr)\n      qc <- c(qc, nc)\n    }\n  }\n}\nans <- dist[goal[1, 1], goal[1, 2]]\nif (ans == -1) {\n  cat("길이 없어요\\n")\n} else {\n  cat(paste0("최단 거리: ", ans, "칸"), "\\n")\n}',
      cases: [{ stdin: ['3 4', 'S..#', '.#..', '...E'], expected: '최단 거리: 5칸' }, { stdin: ['1 2', 'SE'], expected: '최단 거리: 1칸' }, { stdin: ['3 3', 'S#E', '.#.', '.#.'], expected: '길이 없어요' }, { stdin: ['5 5', 'S.#..', '.##.#', '...#.', '#.#..', '...#E'], expected: '길이 없어요' }, { stdin: ['4 5', 'S....', '####.', 'E....', '.....'], expected: '최단 거리: 10칸' }, { stdin: ['3 5', 'S...E', '.###.', '.....'], expected: '최단 거리: 4칸' }],
      note: 'BFS: 가까운 칸부터 물결처럼 넓히면 처음 닿은 거리가 최단 거리'
    },
    // ---------- c5 시뮬레이션 ----------
    {
      id: 'rp-c5-01', unit: 'c5', kind: 'follow', title: '복리 저금 따라 하기', time: 4,
      lead: '복리는 이자에도 다시 이자가 붙는 저금 방식이에요. 10만 원을 연 5%로 맡기면 1년 뒤 105000원, 2년 뒤에는 105000원의 5%가 또 붙어요. 시뮬레이션은 이렇게 "한 해(한 단계)씩 반복하며 값이 바뀌는 모습"을 컴퓨터로 흉내 내는 것이에요. 원 단위 아래는 버리려고 %/% 를 썼어요. 조심! R에서 %/% 는 곱하기보다 먼저 계산돼서, (money * rate) %/% 100 처럼 괄호를 꼭 쳐야 해요.',
      task: '예제를 그대로 실행해 5년 동안 돈이 어떻게 늘어나는지 확인하세요.\n1년 뒤: 105000원\n…\n5년 뒤: 127627원',
      hints: ['(money * rate) %/% 100 이 한 해의 이자예요.', '늘어난 money로 다음 해 이자를 계산하니 점점 더 빨리 늘어요.', '예제를 그대로 실행하면 완료돼요.'],
      starter: 'money <- 100000\nrate <- 5\nfor (year in 1:5) {\n  money <- money + (money * rate) %/% 100\n  cat(paste0(year, "년 뒤: ", money, "원"), "\\n")\n}',
      solution: 'money <- 100000\nrate <- 5\nfor (year in 1:5) {\n  money <- money + (money * rate) %/% 100\n  cat(paste0(year, "년 뒤: ", money, "원"), "\\n")\n}',
      cases: [{ stdin: [], expected: '1년 뒤: 105000원\n2년 뒤: 110250원\n3년 뒤: 115762원\n4년 뒤: 121550원\n5년 뒤: 127627원' }],
      note: '시뮬레이션 = 규칙대로 한 단계씩 값 바꾸기를 반복 · %/% 앞의 곱은 괄호로 묶기'
    },
    {
      id: 'rp-c5-02', unit: 'c5', kind: 'change', title: '인구 증가율 고치기', time: 6,
      lead: '증가율 10%는 "지금 인구의 10%만큼 늘어난다"는 뜻이에요. 그래서 다음 해 인구 = 지금 인구 + 지금 인구 × 10 ÷ 100 이에요. 늘어난 양만 계산하고 원래 인구를 더하지 않으면 인구가 확 줄어든 것처럼 나와요.',
      task: '첫 인구, 증가율(%), 햇수를 한 줄씩 입력받아 해마다 인구를 "1년 뒤: 1100명"처럼 보여 주세요(사람 수는 소수점 아래를 버려요). 1000, 10, 3을 넣으면 1100, 1210, 1331이에요. 지금 코드는 늘어난 사람 수만 보여 줘요. 고쳐 보세요.',
      hints: ['(pop * rate) %/% 100 은 늘어난 사람 수예요.', '거기에 원래 인구 pop을 더해야 해요.', 'pop <- pop + (pop * rate) %/% 100'],
      starter: 'pop <- as.numeric(readline())\nrate <- as.numeric(readline())\nyears <- as.numeric(readline())\nfor (y in 1:years) {\n  pop <- (pop * rate) %/% 100\n  cat(paste0(y, "년 뒤: ", pop, "명"), "\\n")\n}',
      solution: 'pop <- as.numeric(readline())\nrate <- as.numeric(readline())\nyears <- as.numeric(readline())\nfor (y in 1:years) {\n  pop <- pop + (pop * rate) %/% 100\n  cat(paste0(y, "년 뒤: ", pop, "명"), "\\n")\n}',
      cases: [{ stdin: ['1000', '10', '3'], expected: '1년 뒤: 1100명\n2년 뒤: 1210명\n3년 뒤: 1331명' }, { stdin: ['5000', '2', '4'], expected: '1년 뒤: 5100명\n2년 뒤: 5202명\n3년 뒤: 5306명\n4년 뒤: 5412명' }, { stdin: ['200', '50', '2'], expected: '1년 뒤: 300명\n2년 뒤: 450명' }],
      note: '늘어난 뒤 값 = 지금 값 + 늘어난 양'
    },
    {
      id: 'rp-c5-03', unit: 'c5', kind: 'change', title: '물 탱크 채우기 고치기', time: 7,
      lead: '탱크에 1분마다 물이 들어오지만 아래 작은 구멍으로 조금씩 새어 나가기도 해요. 그러면 1분 동안 실제로 늘어나는 양은 (들어온 양 − 새는 양)이에요. 탱크보다 많이 찰 수는 없으니 min(물, 탱크 크기)로 넘친 만큼은 버려요.',
      task: '탱크 크기, 1분에 들어오는 양, 1분에 새는 양을 한 줄씩 입력받아(들어오는 양이 늘 더 많아요) 분마다 "1분: 3L"처럼 물의 양을 보여 주고, 다 차면 "가득 찼어요! 4분"을 보여 주세요. 10, 4, 1을 넣으면 3L, 6L, 9L, 10L이에요. 지금 코드는 새는 물을 빼먹었어요. 고쳐 보세요.',
      hints: ['지금은 들어오는 양만 더하고 있어요.', '1분마다 새는 양 leak을 빼야 해요.', 'water <- water + inflow - leak'],
      starter: 'cap <- as.numeric(readline())\ninflow <- as.numeric(readline())\nleak <- as.numeric(readline())\nwater <- 0\nminute <- 0\nwhile (water < cap) {\n  minute <- minute + 1\n  water <- water + inflow\n  water <- min(water, cap)\n  cat(paste0(minute, "분: ", water, "L"), "\\n")\n}\ncat(paste0("가득 찼어요! ", minute, "분"), "\\n")',
      solution: 'cap <- as.numeric(readline())\ninflow <- as.numeric(readline())\nleak <- as.numeric(readline())\nwater <- 0\nminute <- 0\nwhile (water < cap) {\n  minute <- minute + 1\n  water <- water + inflow - leak\n  water <- min(water, cap)\n  cat(paste0(minute, "분: ", water, "L"), "\\n")\n}\ncat(paste0("가득 찼어요! ", minute, "분"), "\\n")',
      cases: [{ stdin: ['10', '4', '1'], expected: '1분: 3L\n2분: 6L\n3분: 9L\n4분: 10L\n가득 찼어요! 4분' }, { stdin: ['20', '5', '2'], expected: '1분: 3L\n2분: 6L\n3분: 9L\n4분: 12L\n5분: 15L\n6분: 18L\n7분: 20L\n가득 찼어요! 7분' }, { stdin: ['6', '7', '1'], expected: '1분: 6L\n가득 찼어요! 1분' }],
      note: '1분 동안 바뀌는 양 = 들어온 양 − 나간 양'
    },
    {
      id: 'rp-c5-04', unit: 'c5', kind: 'blank', title: '신호등 상태 바뀌기 빈칸', time: 7,
      lead: '신호등처럼 정해진 "상태"가 차례로 바뀌는 것을 상태 기계라고 불러요. 초록(3초) → 노랑(1초) → 빨강(2초) → 다시 초록…처럼요. 이름표 벡터 next_light에 "다음 상태"를, time_of에 "머무는 시간"을 적어 두고, 남은 시간이 0이 되면 다음 상태로 넘어가요. 이름표로 값 하나를 꺼낼 때는 next_light[[light]]처럼 대괄호 두 개를 써요.',
      task: '빈칸을 채워 초 수 t를 입력받아 1초부터 t초까지 매초 신호등 색을 "1초: 초록"처럼 보여 주세요.',
      hints: ['남은 시간이 0이 되면 다음 색으로 바꿔야 해요.', '다음 색은 next_light 표에서 지금 색 light 이름표로 꺼내요.', 'light <- next_light[[light]]'],
      starter: 'next_light <- c("초록" = "노랑", "노랑" = "빨강", "빨강" = "초록")\ntime_of <- c("초록" = 3, "노랑" = 1, "빨강" = 2)\nt <- as.numeric(readline())\nlight <- "초록"\nleft <- time_of[[light]]\nfor (sec in 1:t) {\n  cat(paste0(sec, "초: ", light), "\\n")\n  left <- left - 1\n  if (left == 0) {\n    light <- ___\n    left <- time_of[[light]]\n  }\n}',
      solution: 'next_light <- c("초록" = "노랑", "노랑" = "빨강", "빨강" = "초록")\ntime_of <- c("초록" = 3, "노랑" = 1, "빨강" = 2)\nt <- as.numeric(readline())\nlight <- "초록"\nleft <- time_of[[light]]\nfor (sec in 1:t) {\n  cat(paste0(sec, "초: ", light), "\\n")\n  left <- left - 1\n  if (left == 0) {\n    light <- next_light[[light]]\n    left <- time_of[[light]]\n  }\n}',
      cases: [{ stdin: ['7'], expected: '1초: 초록\n2초: 초록\n3초: 초록\n4초: 노랑\n5초: 빨강\n6초: 빨강\n7초: 초록' }, { stdin: ['1'], expected: '1초: 초록' }, { stdin: ['13'], expected: '1초: 초록\n2초: 초록\n3초: 초록\n4초: 노랑\n5초: 빨강\n6초: 빨강\n7초: 초록\n8초: 초록\n9초: 초록\n10초: 노랑\n11초: 빨강\n12초: 빨강\n13초: 초록' }],
      note: '상태 기계: 지금 상태 + 다음 상태 표 + 머무는 시간'
    },
    {
      id: 'rp-c5-05', unit: 'c5', kind: 'blank', title: '엘리베이터 층 이동 빈칸', time: 7,
      lead: '엘리베이터는 한 번에 한 층씩 움직여요. 목표 층보다 아래에 있으면 올라가고(+1), 위에 있으면 내려가요(−1). 목표에 닿을 때까지 while로 반복하고, 움직일 때마다 이동 수를 세요.',
      task: '빈칸을 채워 가야 할 층들을 한 줄에 빈칸으로 띄어 입력받아(1층에서 출발) 도착할 때마다 "5층 도착"을 보여 주고, 마지막에 "모두 12층 이동"처럼 움직인 층 수를 보여 주세요.',
      hints: ['now가 target보다 높으면 내려가야 해요.', '한 층 내려가려면 now에서 1을 빼요.', 'now <- now - 1'],
      starter: 'floors <- as.numeric(strsplit(readline(), " ")[[1]])\nnow <- 1\nmoves <- 0\nfor (target in floors) {\n  while (now != target) {\n    if (now < target) {\n      now <- now + 1\n    } else {\n      now <- now ___ 1\n    }\n    moves <- moves + 1\n  }\n  cat(paste0(now, "층 도착"), "\\n")\n}\ncat(paste0("모두 ", moves, "층 이동"), "\\n")',
      solution: 'floors <- as.numeric(strsplit(readline(), " ")[[1]])\nnow <- 1\nmoves <- 0\nfor (target in floors) {\n  while (now != target) {\n    if (now < target) {\n      now <- now + 1\n    } else {\n      now <- now - 1\n    }\n    moves <- moves + 1\n  }\n  cat(paste0(now, "층 도착"), "\\n")\n}\ncat(paste0("모두 ", moves, "층 이동"), "\\n")',
      cases: [{ stdin: ['5 2 8'], expected: '5층 도착\n2층 도착\n8층 도착\n모두 13층 이동' }, { stdin: ['1'], expected: '1층 도착\n모두 0층 이동' }, { stdin: ['10 1 3'], expected: '10층 도착\n1층 도착\n3층 도착\n모두 20층 이동' }],
      note: '목표까지 한 칸씩: while (지금 != 목표) → 올라가거나 내려가기'
    },
    {
      id: 'rp-c5-06', unit: 'c5', kind: 'blank', title: '줄 서기(은행 창구) 빈칸', time: 7,
      lead: '은행에 창구가 하나 있고 손님들이 문 열자마자 모두 줄을 섰어요. 앞사람 일이 끝나야 다음 사람 차례예요. 그래서 내가 기다리는 시간 = 앞사람들 일 보는 시간의 합이에요. 한 사람씩 지나갈 때마다 기다림(wait)에 그 사람의 시간을 더해 가면 돼요. sprintf("%.1f", 값)은 값을 소수 첫째 자리까지 반올림한 글자로 만들어 줘요.',
      task: '빈칸을 채워 손님마다 일 보는 데 걸리는 분을 한 줄에 빈칸으로 띄어 입력받아, "1번 손님: 0분 기다림"처럼 각자 기다린 시간과 마지막에 "평균 기다림: 3.7분"(소수 첫째 자리까지)을 보여 주세요.',
      hints: ['다음 손님은 지금 손님이 일 보는 시간만큼 더 기다려요.', 'i번 손님이 일 보는 시간은 times[i]예요.', 'wait <- wait + times[i]'],
      starter: 'times <- as.numeric(strsplit(readline(), " ")[[1]])\nwait <- 0\ntotal <- 0\nfor (i in seq_along(times)) {\n  cat(paste0(i, "번 손님: ", wait, "분 기다림"), "\\n")\n  total <- total + wait\n  wait <- wait + ___\n}\ncat(paste0("평균 기다림: ", sprintf("%.1f", total / length(times)), "분"), "\\n")',
      solution: 'times <- as.numeric(strsplit(readline(), " ")[[1]])\nwait <- 0\ntotal <- 0\nfor (i in seq_along(times)) {\n  cat(paste0(i, "번 손님: ", wait, "분 기다림"), "\\n")\n  total <- total + wait\n  wait <- wait + times[i]\n}\ncat(paste0("평균 기다림: ", sprintf("%.1f", total / length(times)), "분"), "\\n")',
      cases: [{ stdin: ['3 5 2'], expected: '1번 손님: 0분 기다림\n2번 손님: 3분 기다림\n3번 손님: 8분 기다림\n평균 기다림: 3.7분' }, { stdin: ['4'], expected: '1번 손님: 0분 기다림\n평균 기다림: 0.0분' }, { stdin: ['1 1 1 1'], expected: '1번 손님: 0분 기다림\n2번 손님: 1분 기다림\n3번 손님: 2분 기다림\n4번 손님: 3분 기다림\n평균 기다림: 1.5분' }],
      note: '기다림 = 앞사람들 시간의 누적 합(R에는 cumsum()도 있어요)'
    },
    {
      id: 'rp-c5-07', unit: 'c5', kind: 'write', title: '공 튀기기 높이 짜기', time: 9,
      lead: '공을 떨어뜨리면 바닥에 튕겨서 처음보다 조금 낮게 올라와요. 튀어 오르는 높이가 늘 "바로 전 높이의 몇 %"라고 하면, 반복문으로 높이를 계속 줄여 가며 몇 번 튀는지 볼 수 있어요. 높이는 cm 단위 정수로 쓰고 소수점 아래는 버려요. R의 repeat { … }는 break를 만날 때까지 계속 도는 반복이에요.',
      task: '처음 높이(cm)와 튀어 오르는 비율(%)을 한 줄씩 입력받아, 튀어 오른 높이를 "1번째: 50cm"처럼 한 줄씩 보여 주세요. 새 높이 = 전 높이 × 비율 ÷ 100(몫)이고, 새 높이가 0이 되면 멈춰요(0cm 줄은 안 써요). 마지막에 "모두 6번 튀었어요"를 보여 주세요.\n예) 100, 50 → 50, 25, 12, 6, 3, 1cm 그리고 모두 6번',
      hints: ['h <- as.numeric(readline()), r <- as.numeric(readline()), count <- 0 으로 시작해요.', 'repeat { } 안에서 h <- (h * r) %/% 100 을 하고, h == 0 이면 break 해요.', '0이 아니면 count <- count + 1 하고 cat(paste0(count, "번째: ", h, "cm"), "\\n"). 반복이 끝나면 cat(paste0("모두 ", count, "번 튀었어요"), "\\n")'],
      starter: '# 여기에 코드를 써 보세요\n',
      solution: 'h <- as.numeric(readline())\nr <- as.numeric(readline())\ncount <- 0\nrepeat {\n  h <- (h * r) %/% 100\n  if (h == 0) {\n    break\n  }\n  count <- count + 1\n  cat(paste0(count, "번째: ", h, "cm"), "\\n")\n}\ncat(paste0("모두 ", count, "번 튀었어요"), "\\n")',
      cases: [{ stdin: ['100', '50'], expected: '1번째: 50cm\n2번째: 25cm\n3번째: 12cm\n4번째: 6cm\n5번째: 3cm\n6번째: 1cm\n모두 6번 튀었어요' }, { stdin: ['200', '80'], expected: '1번째: 160cm\n2번째: 128cm\n3번째: 102cm\n4번째: 81cm\n5번째: 64cm\n6번째: 51cm\n7번째: 40cm\n8번째: 32cm\n9번째: 25cm\n10번째: 20cm\n11번째: 16cm\n12번째: 12cm\n13번째: 9cm\n14번째: 7cm\n15번째: 5cm\n16번째: 4cm\n17번째: 3cm\n18번째: 2cm\n19번째: 1cm\n모두 19번 튀었어요' }, { stdin: ['10', '5'], expected: '모두 0번 튀었어요' }],
      note: '줄어드는 반복: 값이 0이 되면 멈추게 해야 끝이 나요.'
    },
    {
      id: 'rp-c5-08', unit: 'c5', kind: 'write', title: '동전 던지기 실험(시작값 고정) 짜기', time: 9,
      lead: '동전을 많이 던질수록 앞면이 나오는 비율은 2분의 1(50%)에 가까워져요. 이런 실험을 컴퓨터로 해 볼 수 있어요. R에서는 sample(c("앞", "뒤"), n, replace = TRUE)로 n번 던진 결과를 한 번에 얻어요. replace = TRUE는 "뽑은 것을 다시 넣고 또 뽑기"라는 뜻이라 같은 면이 여러 번 나올 수 있어요. set.seed(시작값)으로 고정하면 누가 돌려도 같은 결과가 나와 채점할 수 있어요.',
      task: '시작값과 던질 횟수 n을 한 줄씩 입력받아, set.seed(시작값) 뒤에 sample(c("앞", "뒤"), n, replace = TRUE)로 n번 던져서\n앞: 6번\n뒤: 4번\n앞 비율: 60.0%\n처럼 보여 주세요. 비율은 앞 횟수 × 100 ÷ n 을 소수 첫째 자리까지 반올림해요.',
      hints: ['seed <- as.numeric(readline()), n <- as.numeric(readline()) 을 받은 뒤 set.seed(seed)', 'flips <- sample(c("앞", "뒤"), n, replace = TRUE) 다음 front <- sum(flips == "앞"). 뒤 횟수는 n - front예요.', 'cat(paste0("앞 비율: ", sprintf("%.1f", front * 100 / n), "%"), "\\n")'],
      starter: '# 여기에 코드를 써 보세요\n',
      solution: 'seed <- as.numeric(readline())\nn <- as.numeric(readline())\nset.seed(seed)\nflips <- sample(c("앞", "뒤"), n, replace = TRUE)\nfront <- sum(flips == "앞")\ncat(paste0("앞: ", front, "번"), "\\n")\ncat(paste0("뒤: ", n - front, "번"), "\\n")\ncat(paste0("앞 비율: ", sprintf("%.1f", front * 100 / n), "%"), "\\n")',
      cases: [{ stdin: ['1', '10'], expected: '앞: 6번\n뒤: 4번\n앞 비율: 60.0%' }, { stdin: ['42', '1000'], expected: '앞: 499번\n뒤: 501번\n앞 비율: 49.9%' }, { stdin: ['7', '1'], expected: '앞: 0번\n뒤: 1번\n앞 비율: 0.0%' }],
      note: '같은 seed → 같은 무작위 결과, 많이 던질수록 비율은 50%에 가까워져요.'
    },
    {
      id: 'rp-c5-09', unit: 'c5', kind: 'write', title: '전염병 퍼지기(SIR 모형) 단순판', time: 15, challenge: true,
      lead: 'SIR 모형은 사람들을 세 무리로 나눠 병이 퍼지는 모습을 흉내 내요. S는 아직 안 걸린 사람, I는 지금 아픈 사람, R은 나은 사람이에요. 하루마다 ① 새로 걸리는 사람 = S × I × b ÷ (100 × N)의 몫, ② 새로 낫는 사람 = I × g ÷ 100의 몫을 구해요. 그다음 S에서는 새 환자를 빼요. I에는 새 환자를 더하고 나은 사람을 빼요. R에는 나은 사람을 더해요. b는 옮기는 정도(%), g는 낫는 정도(%), N은 전체 인원이에요. ①과 ②는 모두 그날 아침의 값으로 계산해요.',
      task: '전체 N, 처음 환자 수, b, g, 날 수 D를 한 줄에 빈칸으로 띄어 입력받아요. 처음 S는 N − 처음 환자, R은 0이에요. "0일: S=990 I=10 R=0"부터 D일까지 하루 한 줄씩 보여 주세요.\n예) 1000 10 50 20 2 →\n0일: S=990 I=10 R=0\n1일: S=986 I=12 R=2\n2일: S=981 I=15 R=4',
      hints: ['v <- as.numeric(strsplit(readline(), " ")[[1]]) 로 받아 N <- v[1] … D <- v[5] 로 나눠 담아요. 처음 값은 s <- N - v[2], i <- v[2], r <- 0 이에요. 하루치 출력은 함수 show(day)로 만들어 두면 편해요.', 'for (day in seq_len(D)) 안에서 new_i <- (s * i * b) %/% (100 * N), new_r <- (i * g) %/% 100 을 먼저 둘 다 계산해요. (D가 0이면 seq_len(0)은 한 번도 안 돌아요.)', '그다음 s <- s - new_i, i <- i + new_i - new_r, r <- r + new_r 하고 cat(paste0(day, "일: S=", s, " I=", i, " R=", r), "\\n")'],
      starter: '# 여기에 코드를 써 보세요\n',
      solution: 'v <- as.numeric(strsplit(readline(), " ")[[1]])\nN <- v[1]\nb <- v[3]\ng <- v[4]\nD <- v[5]\ns <- N - v[2]\ni <- v[2]\nr <- 0\ncat(paste0("0일: S=", s, " I=", i, " R=", r), "\\n")\nfor (day in seq_len(D)) {\n  new_i <- (s * i * b) %/% (100 * N)\n  new_r <- (i * g) %/% 100\n  s <- s - new_i\n  i <- i + new_i - new_r\n  r <- r + new_r\n  cat(paste0(day, "일: S=", s, " I=", i, " R=", r), "\\n")\n}',
      cases: [{ stdin: ['1000 10 50 20 2'], expected: '0일: S=990 I=10 R=0\n1일: S=986 I=12 R=2\n2일: S=981 I=15 R=4' }, { stdin: ['1000 10 50 20 10'], expected: '0일: S=990 I=10 R=0\n1일: S=986 I=12 R=2\n2일: S=981 I=15 R=4\n3일: S=974 I=19 R=7\n4일: S=965 I=25 R=10\n5일: S=953 I=32 R=15\n6일: S=938 I=41 R=21\n7일: S=919 I=52 R=29\n8일: S=896 I=65 R=39\n9일: S=867 I=81 R=52\n10일: S=832 I=100 R=68' }, { stdin: ['500 0 80 10 3'], expected: '0일: S=500 I=0 R=0\n1일: S=500 I=0 R=0\n2일: S=500 I=0 R=0\n3일: S=500 I=0 R=0' }, { stdin: ['100 20 0 50 3'], expected: '0일: S=80 I=20 R=0\n1일: S=80 I=10 R=10\n2일: S=80 I=5 R=15\n3일: S=80 I=3 R=17' }, { stdin: ['200 50 90 100 2'], expected: '0일: S=150 I=50 R=0\n1일: S=117 I=33 R=50\n2일: S=100 I=17 R=83' }, { stdin: ['1000 1 30 10 0'], expected: '0일: S=999 I=1 R=0' }],
      note: 'SIR: 안 걸림 → 아픔 → 나음, 하루씩 옮겨 가는 사람 수를 계산해요.'
    },
    {
      id: 'rp-c5-10', unit: 'c5', kind: 'write', title: '몬테카를로로 원주율 어림', time: 15, challenge: true,
      lead: '한 변이 1인 정사각형 안에 점을 아무렇게나 많이 찍으면, 반지름 1인 원의 4분의 1 조각(x² + y² ≤ 1인 부분) 안에 드는 점의 비율은 넓이 비율인 (원주율 ÷ 4)에 가까워져요. 그래서 원주율 ≈ 4 × (안에 든 점 수) ÷ (전체 점 수)예요. 이렇게 무작위로 많이 해 봐서 답을 어림하는 방법을 몬테카를로 방법이라고 해요. R의 runif(n)은 0과 1 사이의 소수를 n개 한꺼번에 무작위로 줘요. 그래서 반복문 없이 벡터 계산 한 줄로 셀 수 있어요.',
      task: '시작값과 점의 수 n을 한 줄씩 입력받아 set.seed(시작값) 뒤에 x <- runif(n), y <- runif(n) 순서로 뽑아요. x * x + y * y <= 1 이면 안에 든 점이에요.\n안에 든 점: 8개\n원주율 어림: 3.200\n처럼 보여 주세요. 원주율 어림은 4 × 안 ÷ n 을 소수 셋째 자리까지 sprintf("%.3f", …)로 보여 줘요.',
      hints: ['seed와 n을 받고 set.seed(seed)', 'x를 먼저, y를 나중에 뽑아요(순서가 바뀌면 결과가 달라져요). inside <- sum(x * x + y * y <= 1)', 'cat(paste0("안에 든 점: ", inside, "개"), "\\n") 다음 cat(paste0("원주율 어림: ", sprintf("%.3f", 4 * inside / n)), "\\n")'],
      starter: '# 여기에 코드를 써 보세요\n',
      solution: 'seed <- as.numeric(readline())\nn <- as.numeric(readline())\nset.seed(seed)\nx <- runif(n)\ny <- runif(n)\ninside <- sum(x * x + y * y <= 1)\ncat(paste0("안에 든 점: ", inside, "개"), "\\n")\ncat(paste0("원주율 어림: ", sprintf("%.3f", 4 * inside / n)), "\\n")',
      cases: [{ stdin: ['1', '10'], expected: '안에 든 점: 7개\n원주율 어림: 2.800' }, { stdin: ['2', '100'], expected: '안에 든 점: 77개\n원주율 어림: 3.080' }, { stdin: ['42', '1000'], expected: '안에 든 점: 789개\n원주율 어림: 3.156' }, { stdin: ['7', '1'], expected: '안에 든 점: 0개\n원주율 어림: 0.000' }, { stdin: ['3', '20000'], expected: '안에 든 점: 15741개\n원주율 어림: 3.148' }],
      note: '몬테카를로: 무작위로 많이 해 보고 비율로 어림하기 — 점이 많을수록 3.14…에 가까워져요.'
    }
  ]
};
export default course;
