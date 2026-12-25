// Python 🚀 도전 실습(C-4, 확인-실습더-시안.html 승인안): 5단원 × 10개 = 50개.
// 단원마다 follow 1 → change 2 → blank 3 → write 2 → 🔥 도전 2(challenge:true, 검사 사례 5개 이상).
// 검사: node tools/check-course.mjs py-plus
const course = {
  lang: 'py', name: 'Python', josa: '을', ext: 'py', plus: true,
  units: [
    { id: 'c1', title: "재귀와 나누어 풀기", goal: "큰 문제를 같은 모양의 작은 문제로 나누어 스스로를 부르는 함수로 풀 수 있어요" },
    { id: 'c2', title: "자료 다루기", goal: "정렬·탐색·스택·큐로 여러 자료를 빠르고 정확하게 다룰 수 있어요" },
    { id: 'c3', title: "글자 다루기 더", goal: "글자를 압축하고 비교하고 세어서 문장 속 정보를 뽑아낼 수 있어요" },
    { id: 'c4', title: "작은 게임", goal: "게임의 규칙을 코드로 옮겨 판정하고 한 칸씩 움직이게 만들 수 있어요" },
    { id: 'c5', title: "시뮬레이션", goal: "시간에 따라 바뀌는 상황을 반복문으로 흉내 내어 결과를 미리 볼 수 있어요" }
  ],
  lessons: [
    // ---------- c1 재귀와 나누어 풀기 ----------
    {
      id: 'pyp-c1-01', unit: 'c1', kind: 'follow', title: "팩토리얼 따라 하기", time: 4,
      lead: "함수 안에서 자기 자신을 다시 부르는 것을 재귀라고 해요. 5! (5 팩토리얼)은 5 × 4 × 3 × 2 × 1 인데, 이것은 5 × 4! 와 같아요. 이렇게 큰 문제를 \"조금 작은 같은 문제\"로 넘기다가, 가장 작은 경우(1! = 1)에서 멈추면 답이 나와요. 멈추는 곳을 \"멈춤 조건\"이라고 불러요.",
      task: "예제를 그대로 실행해 1!부터 5!까지 나오는지 확인하세요.\n1! = 1\n2! = 2\n...\n5! = 120",
      hints: ["fact(n)은 n * fact(n - 1)을 돌려줘요.", "n이 1이 되면 더 부르지 않고 1을 돌려줘요. 이것이 멈춤 조건이에요.", "예제를 그대로 실행하면 완료돼요."],
      starter: "def fact(n):\n    if n == 1:\n        return 1\n    return n * fact(n - 1)\n\nfor i in range(1, 6):\n    print(str(i) + \"! =\", fact(i))",
      solution: "def fact(n):\n    if n == 1:\n        return 1\n    return n * fact(n - 1)\n\nfor i in range(1, 6):\n    print(str(i) + \"! =\", fact(i))",
      cases: [{ stdin: [], expected: "1! = 1\n2! = 2\n3! = 6\n4! = 24\n5! = 120" }],
      note: "재귀 = 멈춤 조건 + 더 작은 문제로 자기 자신 부르기"
    },
    {
      id: 'pyp-c1-02', unit: 'c1', kind: 'change', title: "카운트다운 재귀 고치기", time: 6,
      lead: "재귀 함수에서 print()를 자기 자신을 부르기 \"전\"에 쓰느냐 \"뒤\"에 쓰느냐에 따라 순서가 달라져요. 부르기 전에 출력하면 큰 수부터, 부른 뒤에 출력하면 가장 깊이 들어갔다가 돌아오면서 출력하므로 작은 수부터 나와요.",
      task: "수를 입력받아 그 수부터 1까지 거꾸로 센 뒤 \"발사!\"를 보여 주세요. 3을 넣으면\n3\n2\n1\n발사!\n지금 코드는 발사!부터 나오고 1, 2, 3 순서로 거꾸로 나와요. 고쳐 보세요.",
      hints: ["지금은 countdown(n - 1)을 먼저 부르고 나서 n을 출력해요.", "출력을 먼저 하고 그다음에 자기 자신을 불러야 해요.", "print(n)\ncountdown(n - 1)  ← 이 순서로 바꿔요."],
      starter: "def countdown(n):\n    if n == 0:\n        print(\"발사!\")\n        return\n    countdown(n - 1)\n    print(n)\n\ncountdown(int(input()))",
      solution: "def countdown(n):\n    if n == 0:\n        print(\"발사!\")\n        return\n    print(n)\n    countdown(n - 1)\n\ncountdown(int(input()))",
      cases: [{ stdin: ["3"], expected: "3\n2\n1\n발사!" }, { stdin: ["5"], expected: "5\n4\n3\n2\n1\n발사!" }, { stdin: ["1"], expected: "1\n발사!" }],
      note: "출력을 재귀 호출 앞에 두면 내려가면서, 뒤에 두면 돌아오면서 출력돼요."
    },
    {
      id: 'pyp-c1-03', unit: 'c1', kind: 'change', title: "합 구하기 재귀의 멈춤 조건 고치기", time: 6,
      lead: "1부터 n까지의 합은 \"n + (1부터 n-1까지의 합)\"이에요. 이렇게 계속 줄여 가다 n이 0이 되면 더할 것이 없으니 합은 0이에요. 멈춤 조건에서 돌려주는 값이 틀리면 모든 답이 조금씩 틀어져요.",
      task: "수 n을 입력받아 1부터 n까지의 합을 보여 주세요. 10을 넣으면 55, 1을 넣으면 1이에요. 지금 코드는 답이 1씩 커요. 멈춤 조건을 고쳐 보세요.",
      hints: ["n이 0일 때 1부터 0까지의 합은 얼마일까요? 더할 수가 하나도 없어요.", "멈춤 조건에서 돌려주는 값을 바꿔야 해요.", "if n == 0:\n    return 0"],
      starter: "def total(n):\n    if n == 0:\n        return 1\n    return n + total(n - 1)\n\nprint(total(int(input())))",
      solution: "def total(n):\n    if n == 0:\n        return 0\n    return n + total(n - 1)\n\nprint(total(int(input())))",
      cases: [{ stdin: ["10"], expected: "55" }, { stdin: ["1"], expected: "1" }, { stdin: ["100"], expected: "5050" }],
      note: "멈춤 조건의 값이 틀리면 그 실수가 모든 답에 그대로 더해져요."
    },
    {
      id: 'pyp-c1-04', unit: 'c1', kind: 'blank', title: "피보나치 재귀 빈칸", time: 6,
      lead: "피보나치 수는 1, 1, 2, 3, 5, 8, 13, …처럼 앞의 두 수를 더해 다음 수를 만들어요. 그래서 n번째 수 = (n-1번째 수) + (n-2번째 수)예요. 첫째와 둘째는 1로 정해 두고 멈춰요.",
      task: "빈칸을 채워 n번째 피보나치 수를 보여 주세요. 7을 넣으면 13, 10을 넣으면 55예요.",
      hints: ["n번째 수는 바로 앞의 두 수를 더한 값이에요.", "하나는 fib(n - 1)로 이미 적혀 있어요.", "return fib(n - 1) + fib(n - 2)"],
      starter: "def fib(n):\n    if n <= 2:\n        return 1\n    return fib(n - 1) + ___\n\nprint(fib(int(input())))",
      solution: "def fib(n):\n    if n <= 2:\n        return 1\n    return fib(n - 1) + fib(n - 2)\n\nprint(fib(int(input())))",
      cases: [{ stdin: ["7"], expected: "13" }, { stdin: ["1"], expected: "1" }, { stdin: ["10"], expected: "55" }, { stdin: ["2"], expected: "1" }],
      note: "피보나치: fib(n) = fib(n-1) + fib(n-2), 처음 두 개는 1"
    },
    {
      id: 'pyp-c1-05', unit: 'c1', kind: 'blank', title: "거듭제곱 재귀 빈칸", time: 6,
      lead: "2의 10제곱은 2를 10번 곱한 수예요. a의 b제곱 = a × (a의 b-1제곱)이라고 나누어 생각하면 재귀로 쓸 수 있어요. b가 0이 되면 어떤 수든 0제곱은 1이라서 거기서 멈춰요.",
      task: "빈칸을 채워 a와 b를 한 줄씩 입력받아 a의 b제곱을 보여 주세요. 2와 10을 넣으면 1024, 3과 0을 넣으면 1이에요.",
      hints: ["b가 0일 때 돌려줄 값이 빈칸이에요.", "어떤 수든 0제곱은 1이에요. 0이 아니에요!", "return 1"],
      starter: "def power(a, b):\n    if b == 0:\n        return ___\n    return a * power(a, b - 1)\n\na = int(input())\nb = int(input())\nprint(power(a, b))",
      solution: "def power(a, b):\n    if b == 0:\n        return 1\n    return a * power(a, b - 1)\n\na = int(input())\nb = int(input())\nprint(power(a, b))",
      cases: [{ stdin: ["2", "10"], expected: "1024" }, { stdin: ["3", "0"], expected: "1" }, { stdin: ["5", "3"], expected: "125" }],
      note: "곱하기를 쌓을 때 멈춤 값은 1, 더하기를 쌓을 때 멈춤 값은 0"
    },
    {
      id: 'pyp-c1-06', unit: 'c1', kind: 'blank', title: "자릿수 합 빈칸", time: 6,
      lead: "1234의 자릿수 합은 1 + 2 + 3 + 4 = 10이에요. 맨 끝 자리는 n % 10(10으로 나눈 나머지)으로 얻고, 그 자리를 떼어 낸 나머지 수는 n // 10(10으로 나눈 몫)이에요. 한 자리 수가 되면 그 수가 곧 자릿수 합이니 멈춰요.",
      task: "빈칸을 채워 수를 입력받아 자릿수 합을 보여 주세요. 1234를 넣으면 10, 9999를 넣으면 36이에요.",
      hints: ["끝 자리를 뗀 나머지 수를 다시 함수에 넘겨야 해요.", "1234에서 끝 자리 4를 떼면 123이에요. 10으로 나눈 몫이죠.", "return n % 10 + digit_sum(n // 10)"],
      starter: "def digit_sum(n):\n    if n < 10:\n        return n\n    return n % 10 + digit_sum(___)\n\nprint(digit_sum(int(input())))",
      solution: "def digit_sum(n):\n    if n < 10:\n        return n\n    return n % 10 + digit_sum(n // 10)\n\nprint(digit_sum(int(input())))",
      cases: [{ stdin: ["1234"], expected: "10" }, { stdin: ["7"], expected: "7" }, { stdin: ["9999"], expected: "36" }, { stdin: ["1000"], expected: "1" }],
      note: "n % 10 끝 자리 · n // 10 끝 자리를 뗀 수"
    },
    {
      id: 'pyp-c1-07', unit: 'c1', kind: 'write', title: "문자열 뒤집기 재귀 짜기", time: 8,
      lead: "\"hello\"를 뒤집은 것은 \"ello\"를 뒤집은 것 뒤에 첫 글자 \"h\"를 붙인 것과 같아요. s[1:]은 첫 글자를 뺀 나머지, s[0]은 첫 글자예요. 글자가 하나 이하이면 뒤집어도 그대로라 거기서 멈춰요.",
      task: "단어를 입력받아 거꾸로 뒤집어 보여 주세요. 재귀 함수 rev(s)를 만들어 써 보세요. hello를 넣으면 olleh, 코딩을 넣으면 딩코예요.",
      hints: ["멈춤 조건: len(s) <= 1 이면 s를 그대로 돌려줘요.", "나머지를 뒤집은 것 + 첫 글자 = rev(s[1:]) + s[0]", "def rev(s):\n    if len(s) <= 1:\n        return s\n    return rev(s[1:]) + s[0]\n\nprint(rev(input()))"],
      starter: "# 여기에 코드를 써 보세요",
      solution: "def rev(s):\n    if len(s) <= 1:\n        return s\n    return rev(s[1:]) + s[0]\n\nprint(rev(input()))",
      cases: [{ stdin: ["hello"], expected: "olleh" }, { stdin: ["코딩"], expected: "딩코" }, { stdin: ["a"], expected: "a" }, { stdin: ["racecar1"], expected: "1racecar" }],
      note: "뒤집기 = (나머지를 뒤집기) + 첫 글자"
    },
    {
      id: 'pyp-c1-08', unit: 'c1', kind: 'write', title: "최대공약수(유클리드) 재귀 짜기", time: 8,
      lead: "두 수의 최대공약수는 두 수를 모두 나누어떨어지게 하는 가장 큰 수예요. 유클리드라는 옛 수학자는 \"a와 b의 최대공약수 = b와 (a를 b로 나눈 나머지)의 최대공약수\"라는 사실을 찾았어요. 나머지가 0이 되면 그때의 b가 답이에요.",
      task: "두 수를 한 줄씩 입력받아 최대공약수를 보여 주세요. 12와 18을 넣으면 6, 17과 5를 넣으면 1이에요.",
      hints: ["함수 gcd(a, b)를 만들어요. b가 0이면 a를 돌려줘요.", "아니면 gcd(b, a % b)를 돌려줘요.", "def gcd(a, b):\n    if b == 0:\n        return a\n    return gcd(b, a % b)\n\na = int(input())\nb = int(input())\nprint(gcd(a, b))"],
      starter: "# 여기에 코드를 써 보세요",
      solution: "def gcd(a, b):\n    if b == 0:\n        return a\n    return gcd(b, a % b)\n\na = int(input())\nb = int(input())\nprint(gcd(a, b))",
      cases: [{ stdin: ["12", "18"], expected: "6" }, { stdin: ["17", "5"], expected: "1" }, { stdin: ["100", "75"], expected: "25" }, { stdin: ["7", "7"], expected: "7" }],
      note: "유클리드 호제법: gcd(a, b) = gcd(b, a % b), b가 0이면 a"
    },
    {
      id: 'pyp-c1-09', unit: 'c1', kind: 'write', title: "하노이 탑 옮기는 순서", time: 15, challenge: true,
      lead: "하노이 탑은 A 기둥에 쌓인 원판을 C 기둥으로 모두 옮기는 놀이예요. 한 번에 한 장만 옮기고, 큰 원판을 작은 원판 위에 올리면 안 돼요. 비결은 나누어 생각하기예요. n장을 옮기려면 ① 위의 n-1장을 B로 치우고 ② 가장 큰 원판을 C로 옮기고 ③ B의 n-1장을 C로 옮기면 돼요. ①과 ③은 같은 문제의 작은 판이라 재귀로 풀려요.",
      task: "원판 수 n을 입력받아 옮기는 순서를 한 줄에 하나씩 \"A -> C\"처럼 보여 주고(화살표는 빼기 - 와 > 를 이어 써요), 마지막 줄에 \"모두 7번\"처럼 옮긴 횟수를 보여 주세요. 2를 넣으면\nA -> B\nA -> C\nB -> C\n모두 3번\n0을 넣으면 옮길 것이 없으니 \"모두 0번\"만 나와요.",
      hints: ["함수 hanoi(n, 출발, 거쳐 감, 도착)을 만들고, n이 0이면 아무것도 안 하고 멈춰요.", "순서: hanoi(n-1, 출발, 도착, 거쳐 감) → print(출발, \"->\", 도착) → hanoi(n-1, 거쳐 감, 출발, 도착)", "옮긴 횟수는 함수가 돌려주게 하면 편해요.\ndef hanoi(n, a, b, c):\n    if n == 0:\n        return 0\n    x = hanoi(n - 1, a, c, b)\n    print(a, \"->\", c)\n    y = hanoi(n - 1, b, a, c)\n    return x + 1 + y"],
      starter: "# 여기에 코드를 써 보세요",
      solution: "def hanoi(n, a, b, c):\n    if n == 0:\n        return 0\n    x = hanoi(n - 1, a, c, b)\n    print(a, \"->\", c)\n    y = hanoi(n - 1, b, a, c)\n    return x + 1 + y\n\nn = int(input())\nprint(\"모두\", str(hanoi(n, \"A\", \"B\", \"C\")) + \"번\")",
      cases: [{ stdin: ["2"], expected: "A -> B\nA -> C\nB -> C\n모두 3번" }, { stdin: ["1"], expected: "A -> C\n모두 1번" }, { stdin: ["0"], expected: "모두 0번" }, { stdin: ["3"], expected: "A -> C\nA -> B\nC -> B\nA -> C\nB -> A\nB -> C\nA -> C\n모두 7번" }, { stdin: ["4"], expected: "A -> B\nA -> C\nB -> C\nA -> B\nC -> A\nC -> B\nA -> B\nA -> C\nB -> C\nB -> A\nC -> A\nB -> C\nA -> B\nA -> C\nB -> C\n모두 15번" }],
      note: "n장 옮기기 = n-1장 치우기 + 큰 것 하나 + n-1장 다시 옮기기 → 모두 2의 n제곱 빼기 1번"
    },
    {
      id: 'pyp-c1-10', unit: 'c1', kind: 'write', title: "1~n 으로 만드는 모든 순서(순열)", time: 15, challenge: true,
      lead: "1, 2, 3을 한 줄로 세우는 방법은 123, 132, 213, 231, 312, 321 모두 6가지예요. 이렇게 순서를 바꿔 세운 것을 순열이라고 해요. 재귀로 생각하면 쉬워요. \"지금까지 세운 줄\"을 들고 다니면서, 아직 안 쓴 수를 하나씩 붙여 보고 다시 자기 자신을 불러요. 줄의 길이가 n이 되면 하나 완성!",
      task: "수 n을 입력받아 1부터 n까지로 만드는 모든 순서를 작은 것부터 한 줄에 하나씩 빈칸으로 띄어 보여 주고, 마지막 줄에 \"모두 6개\"처럼 개수를 보여 주세요. 3을 넣으면\n1 2 3\n1 3 2\n2 1 3\n2 3 1\n3 1 2\n3 2 1\n모두 6개",
      hints: ["함수 make(cur)를 만들어요. cur는 지금까지 세운 수들의 리스트예요.", "len(cur) == n 이면 출력하고 멈춰요. 아니면 for i in range(1, n + 1): 에서 i가 cur에 없을 때 make(cur + [i])를 불러요.", "print(*cur)는 리스트를 빈칸으로 띄어 출력해요. 개수는 바깥 리스트에 완성된 것을 모아 len()으로 세도 돼요."],
      starter: "# 여기에 코드를 써 보세요",
      solution: "n = int(input())\ndone = []\n\ndef make(cur):\n    if len(cur) == n:\n        done.append(cur)\n        print(*cur)\n        return\n    for i in range(1, n + 1):\n        if i not in cur:\n            make(cur + [i])\n\nmake([])\nprint(\"모두\", str(len(done)) + \"개\")",
      cases: [{ stdin: ["3"], expected: "1 2 3\n1 3 2\n2 1 3\n2 3 1\n3 1 2\n3 2 1\n모두 6개" }, { stdin: ["1"], expected: "1\n모두 1개" }, { stdin: ["2"], expected: "1 2\n2 1\n모두 2개" }, { stdin: ["4"], expected: "1 2 3 4\n1 2 4 3\n1 3 2 4\n1 3 4 2\n1 4 2 3\n1 4 3 2\n2 1 3 4\n2 1 4 3\n2 3 1 4\n2 3 4 1\n2 4 1 3\n2 4 3 1\n3 1 2 4\n3 1 4 2\n3 2 1 4\n3 2 4 1\n3 4 1 2\n3 4 2 1\n4 1 2 3\n4 1 3 2\n4 2 1 3\n4 2 3 1\n4 3 1 2\n4 3 2 1\n모두 24개" }, { stdin: ["5"], expected: "1 2 3 4 5\n1 2 3 5 4\n1 2 4 3 5\n1 2 4 5 3\n1 2 5 3 4\n1 2 5 4 3\n1 3 2 4 5\n1 3 2 5 4\n1 3 4 2 5\n1 3 4 5 2\n1 3 5 2 4\n1 3 5 4 2\n1 4 2 3 5\n1 4 2 5 3\n1 4 3 2 5\n1 4 3 5 2\n1 4 5 2 3\n1 4 5 3 2\n1 5 2 3 4\n1 5 2 4 3\n1 5 3 2 4\n1 5 3 4 2\n1 5 4 2 3\n1 5 4 3 2\n2 1 3 4 5\n2 1 3 5 4\n2 1 4 3 5\n2 1 4 5 3\n2 1 5 3 4\n2 1 5 4 3\n2 3 1 4 5\n2 3 1 5 4\n2 3 4 1 5\n2 3 4 5 1\n2 3 5 1 4\n2 3 5 4 1\n2 4 1 3 5\n2 4 1 5 3\n2 4 3 1 5\n2 4 3 5 1\n2 4 5 1 3\n2 4 5 3 1\n2 5 1 3 4\n2 5 1 4 3\n2 5 3 1 4\n2 5 3 4 1\n2 5 4 1 3\n2 5 4 3 1\n3 1 2 4 5\n3 1 2 5 4\n3 1 4 2 5\n3 1 4 5 2\n3 1 5 2 4\n3 1 5 4 2\n3 2 1 4 5\n3 2 1 5 4\n3 2 4 1 5\n3 2 4 5 1\n3 2 5 1 4\n3 2 5 4 1\n3 4 1 2 5\n3 4 1 5 2\n3 4 2 1 5\n3 4 2 5 1\n3 4 5 1 2\n3 4 5 2 1\n3 5 1 2 4\n3 5 1 4 2\n3 5 2 1 4\n3 5 2 4 1\n3 5 4 1 2\n3 5 4 2 1\n4 1 2 3 5\n4 1 2 5 3\n4 1 3 2 5\n4 1 3 5 2\n4 1 5 2 3\n4 1 5 3 2\n4 2 1 3 5\n4 2 1 5 3\n4 2 3 1 5\n4 2 3 5 1\n4 2 5 1 3\n4 2 5 3 1\n4 3 1 2 5\n4 3 1 5 2\n4 3 2 1 5\n4 3 2 5 1\n4 3 5 1 2\n4 3 5 2 1\n4 5 1 2 3\n4 5 1 3 2\n4 5 2 1 3\n4 5 2 3 1\n4 5 3 1 2\n4 5 3 2 1\n5 1 2 3 4\n5 1 2 4 3\n5 1 3 2 4\n5 1 3 4 2\n5 1 4 2 3\n5 1 4 3 2\n5 2 1 3 4\n5 2 1 4 3\n5 2 3 1 4\n5 2 3 4 1\n5 2 4 1 3\n5 2 4 3 1\n5 3 1 2 4\n5 3 1 4 2\n5 3 2 1 4\n5 3 2 4 1\n5 3 4 1 2\n5 3 4 2 1\n5 4 1 2 3\n5 4 1 3 2\n5 4 2 1 3\n5 4 2 3 1\n5 4 3 1 2\n5 4 3 2 1\n모두 120개" }],
      note: "순열 = 안 쓴 것 하나 고르기 + 나머지로 다시 순열 → n개면 n! 가지"
    },
    // ---------- c2 자료 다루기 ----------
    {
      id: 'pyp-c2-01', unit: 'c2', kind: 'follow', title: "선택 정렬 따라 하기", time: 4,
      lead: "선택 정렬은 \"남은 것 중 가장 작은 것을 골라 맨 앞으로 보내기\"를 되풀이하는 정렬이에요. 첫 번째 칸에는 전체에서 가장 작은 값, 두 번째 칸에는 나머지에서 가장 작은 값…을 차례로 놓아요. a, b = b, a 는 두 값을 맞바꾸는 Python의 편한 문법이에요.",
      task: "예제를 그대로 실행해, 한 바퀴 돌 때마다 앞쪽부터 작은 수가 자리 잡는 모습을 확인하세요.\n1번째: [1, 2, 9, 5, 7]\n…\n5번째: [1, 2, 5, 7, 9]",
      hints: ["small은 지금까지 찾은 가장 작은 값의 자리(번호)예요.", "안쪽 반복이 끝나면 i번 자리와 small번 자리를 맞바꿔요.", "예제를 그대로 실행하면 완료돼요."],
      starter: "nums = [5, 2, 9, 1, 7]\nn = len(nums)\nfor i in range(n):\n    small = i\n    for j in range(i + 1, n):\n        if nums[j] < nums[small]:\n            small = j\n    nums[i], nums[small] = nums[small], nums[i]\n    print(str(i + 1) + \"번째:\", nums)",
      solution: "nums = [5, 2, 9, 1, 7]\nn = len(nums)\nfor i in range(n):\n    small = i\n    for j in range(i + 1, n):\n        if nums[j] < nums[small]:\n            small = j\n    nums[i], nums[small] = nums[small], nums[i]\n    print(str(i + 1) + \"번째:\", nums)",
      cases: [{ stdin: [], expected: "1번째: [1, 2, 9, 5, 7]\n2번째: [1, 2, 9, 5, 7]\n3번째: [1, 2, 5, 9, 7]\n4번째: [1, 2, 5, 7, 9]\n5번째: [1, 2, 5, 7, 9]" }],
      note: "선택 정렬: 남은 것 중 가장 작은 것을 골라 앞으로"
    },
    {
      id: 'pyp-c2-02', unit: 'c2', kind: 'change', title: "버블 정렬 한 줄 바꾸기", time: 6,
      lead: "버블 정렬은 바로 옆 두 수를 비교해 앞이 더 크면 자리를 바꾸는 일을 되풀이해요. 큰 수가 거품처럼 뒤로 떠올라 간다고 버블 정렬이에요. 그런데 두 값을 바꿀 때 nums[j] = nums[j + 1] 을 먼저 하면 원래 nums[j] 값이 지워져 버려요. Python에서는 a, b = b, a 한 줄로 안전하게 맞바꿀 수 있어요. print(*nums)는 리스트 값을 빈칸으로 띄어 한 줄에 보여 줘요. 첫 줄의 [int(x) for x in input().split()]는 빈칸으로 나눈 조각을 하나씩 int로 바꿔 리스트로 모아요.",
      task: "수들을 한 줄에 빈칸으로 띄어 입력받아 작은 수부터 정렬해 보여 주세요. 5 3 8 1을 넣으면 1 3 5 8이에요. 지금 코드는 바꾸는 부분이 잘못돼 같은 수가 여러 번 나와요. 두 줄을 한 줄로 고쳐 보세요.",
      hints: ["nums[j] = nums[j + 1] 을 하는 순간 원래 nums[j] 값이 사라져요.", "두 값을 동시에 맞바꾸는 문법 a, b = b, a 를 써요.", "nums[j], nums[j + 1] = nums[j + 1], nums[j]"],
      starter: "nums = [int(x) for x in input().split()]\nfor i in range(len(nums) - 1):\n    for j in range(len(nums) - 1 - i):\n        if nums[j] > nums[j + 1]:\n            nums[j] = nums[j + 1]\n            nums[j + 1] = nums[j]\nprint(*nums)",
      solution: "nums = [int(x) for x in input().split()]\nfor i in range(len(nums) - 1):\n    for j in range(len(nums) - 1 - i):\n        if nums[j] > nums[j + 1]:\n            nums[j], nums[j + 1] = nums[j + 1], nums[j]\nprint(*nums)",
      cases: [{ stdin: ["5 3 8 1"], expected: "1 3 5 8" }, { stdin: ["9 7 5 3 1"], expected: "1 3 5 7 9" }, { stdin: ["4"], expected: "4" }],
      note: "맞바꾸기는 a, b = b, a 한 줄로!"
    },
    {
      id: 'pyp-c2-03', unit: 'c2', kind: 'change', title: "내림차순으로 바꾸기", time: 5,
      lead: "작은 수부터 늘어놓는 것을 오름차순, 큰 수부터 늘어놓는 것을 내림차순이라고 해요. 버블 정렬에서는 \"언제 자리를 바꿀지\" 정하는 비교 기호 하나만 바꾸면 순서가 뒤집혀요.",
      task: "점수들을 한 줄에 빈칸으로 띄어 입력받아 큰 점수부터 보여 주세요. 70 95 80을 넣으면 95 80 70이에요. 지금 코드는 작은 것부터 늘어놓아요. 비교 기호를 고쳐 보세요.",
      hints: ["지금은 앞의 수가 더 클 때 바꿔서 큰 수가 뒤로 가요.", "앞의 수가 더 작을 때 바꾸면 작은 수가 뒤로 가요.", "if nums[j] < nums[j + 1]:"],
      starter: "nums = [int(x) for x in input().split()]\nfor i in range(len(nums) - 1):\n    for j in range(len(nums) - 1 - i):\n        if nums[j] > nums[j + 1]:\n            nums[j], nums[j + 1] = nums[j + 1], nums[j]\nprint(*nums)",
      solution: "nums = [int(x) for x in input().split()]\nfor i in range(len(nums) - 1):\n    for j in range(len(nums) - 1 - i):\n        if nums[j] < nums[j + 1]:\n            nums[j], nums[j + 1] = nums[j + 1], nums[j]\nprint(*nums)",
      cases: [{ stdin: ["70 95 80"], expected: "95 80 70" }, { stdin: ["1 2 3 4 5"], expected: "5 4 3 2 1" }, { stdin: ["60 60 100"], expected: "100 60 60" }],
      note: "비교 기호 > 를 < 로 바꾸면 오름차순 ↔ 내림차순"
    },
    {
      id: 'pyp-c2-04', unit: 'c2', kind: 'blank', title: "삽입 정렬 빈칸", time: 7,
      lead: "삽입 정렬은 카드를 손에 쥐고 정리하는 방법과 같아요. 새 카드(key)를 하나 집어, 그보다 큰 카드들을 한 칸씩 오른쪽으로 밀고, 생긴 빈자리에 끼워 넣어요. 밀기가 끝났을 때 j는 key보다 작거나 같은 카드의 자리이므로, 그 바로 오른쪽이 빈자리예요.",
      task: "빈칸을 채워 수들을 작은 것부터 정렬해 보여 주세요. 5 2 4 6 1 3을 넣으면 1 2 3 4 5 6이에요.",
      hints: ["while 반복이 끝나면 j는 key를 넣을 자리의 바로 왼쪽을 가리켜요.", "j가 -1까지 내려갔다면 key는 맨 앞(0번)에 들어가야 해요.", "nums[j + 1] = key"],
      starter: "nums = [int(x) for x in input().split()]\nfor i in range(1, len(nums)):\n    key = nums[i]\n    j = i - 1\n    while j >= 0 and nums[j] > key:\n        nums[j + 1] = nums[j]\n        j -= 1\n    nums[___] = key\nprint(*nums)",
      solution: "nums = [int(x) for x in input().split()]\nfor i in range(1, len(nums)):\n    key = nums[i]\n    j = i - 1\n    while j >= 0 and nums[j] > key:\n        nums[j + 1] = nums[j]\n        j -= 1\n    nums[j + 1] = key\nprint(*nums)",
      cases: [{ stdin: ["5 2 4 6 1 3"], expected: "1 2 3 4 5 6" }, { stdin: ["3 2 1"], expected: "1 2 3" }, { stdin: ["1 1 2 1"], expected: "1 1 1 2" }],
      note: "삽입 정렬: 큰 것들을 밀고 빈자리에 끼워 넣기"
    },
    {
      id: 'pyp-c2-05', unit: 'c2', kind: 'blank', title: "이진 탐색 빈칸", time: 7,
      lead: "정렬된 목록에서는 가운데 값과 비교해 찾는 범위를 절반씩 줄일 수 있어요. 이것을 이진 탐색이라고 해요. 찾는 값이 가운데보다 크면 오른쪽 절반만, 작으면 왼쪽 절반만 남겨요. 1000개짜리 목록도 열 번쯤이면 찾아요!",
      task: "빈칸을 채워 수를 입력받아 목록에서 몇 번째에 있는지 보여 주세요. 42를 넣으면 \"6번째에 있어요\", 50을 넣으면 \"없어요\"예요.",
      hints: ["nums[mid]가 target보다 작으면 답은 mid보다 오른쪽에 있어요.", "그러면 찾는 범위의 왼쪽 끝 lo를 mid 바로 다음 칸으로 옮겨요.", "lo = mid + 1"],
      starter: "nums = [3, 8, 15, 21, 30, 42, 57, 66, 79, 90]\ntarget = int(input())\nlo = 0\nhi = len(nums) - 1\nfound = -1\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    if nums[mid] == target:\n        found = mid\n        break\n    elif nums[mid] < target:\n        lo = ___\n    else:\n        hi = mid - 1\nif found == -1:\n    print(\"없어요\")\nelse:\n    print(str(found + 1) + \"번째에 있어요\")",
      solution: "nums = [3, 8, 15, 21, 30, 42, 57, 66, 79, 90]\ntarget = int(input())\nlo = 0\nhi = len(nums) - 1\nfound = -1\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    if nums[mid] == target:\n        found = mid\n        break\n    elif nums[mid] < target:\n        lo = mid + 1\n    else:\n        hi = mid - 1\nif found == -1:\n    print(\"없어요\")\nelse:\n    print(str(found + 1) + \"번째에 있어요\")",
      cases: [{ stdin: ["42"], expected: "6번째에 있어요" }, { stdin: ["3"], expected: "1번째에 있어요" }, { stdin: ["90"], expected: "10번째에 있어요" }, { stdin: ["50"], expected: "없어요" }],
      note: "이진 탐색: 가운데와 비교해 범위를 절반씩 줄이기(정렬된 목록에서만!)"
    },
    {
      id: 'pyp-c2-06', unit: 'c2', kind: 'blank', title: "스택으로 괄호 짝 검사 빈칸", time: 7,
      lead: "스택은 접시 쌓기처럼 마지막에 넣은 것을 먼저 꺼내는 자료예요. 리스트의 append()로 위에 쌓고 pop()으로 맨 위의 것을 꺼내요. 여는 괄호 \"(\"를 만나면 쌓고, 닫는 괄호 \")\"를 만나면 하나 꺼내요. 꺼낼 것이 없거나 끝났는데 남아 있으면 짝이 안 맞아요.",
      task: "빈칸을 채워 식을 입력받아 괄호 짝이 맞는지 보여 주세요. (()())는 \"짝이 맞아요\", (()는 \"짝이 안 맞아요\"예요.",
      hints: ["닫는 괄호를 만나면 스택에서 여는 괄호 하나를 꺼내야 해요.", "리스트에서 맨 뒤 것을 꺼내는 함수는 무엇일까요?", "stack.pop()"],
      starter: "s = input()\nstack = []\nok = True\nfor ch in s:\n    if ch == \"(\":\n        stack.append(ch)\n    elif ch == \")\":\n        if len(stack) == 0:\n            ok = False\n            break\n        stack.___()\nif ok and len(stack) == 0:\n    print(\"짝이 맞아요\")\nelse:\n    print(\"짝이 안 맞아요\")",
      solution: "s = input()\nstack = []\nok = True\nfor ch in s:\n    if ch == \"(\":\n        stack.append(ch)\n    elif ch == \")\":\n        if len(stack) == 0:\n            ok = False\n            break\n        stack.pop()\nif ok and len(stack) == 0:\n    print(\"짝이 맞아요\")\nelse:\n    print(\"짝이 안 맞아요\")",
      cases: [{ stdin: ["(()())"], expected: "짝이 맞아요" }, { stdin: ["(()"], expected: "짝이 안 맞아요" }, { stdin: ["())("], expected: "짝이 안 맞아요" }, { stdin: ["(1+2)*(3-4)"], expected: "짝이 맞아요" }],
      note: "스택: 나중에 넣은 것을 먼저 꺼내요(append / pop)."
    },
    {
      id: 'pyp-c2-07', unit: 'c2', kind: 'write', title: "큐로 줄 서기 짜기", time: 9,
      lead: "큐는 매표소 줄처럼 먼저 온 사람이 먼저 나가는 자료예요. 리스트의 append()로 줄 맨 뒤에 세우고, pop(0)으로 맨 앞 사람을 꺼내요. 스택의 pop()은 맨 뒤, 큐의 pop(0)은 맨 앞이라는 점이 달라요.",
      task: "첫 줄에 명령 수 n, 다음 n줄에 명령을 입력받아요. \"+ 이름\"은 그 사람이 줄 맨 뒤에 서고, \"-\"는 맨 앞 사람이 입장해 \"이름 입장\"을 보여 줘요. 줄이 비었는데 \"-\"가 오면 \"줄이 비었어요\"를 보여 줘요. 끝나면 \"남은 줄: 민지 하준\"처럼 남은 사람을, 아무도 없으면 \"남은 줄: 없음\"을 보여 주세요.\n예) 4, + 민수, + 지아, -, + 하준 → \"민수 입장\", \"남은 줄: 지아 하준\"",
      hints: ["cmd = input().split() 으로 나누면 cmd[0]이 \"+\" 또는 \"-\", cmd[1]이 이름이에요.", "\"+\"면 line.append(cmd[1]), \"-\"면 line이 비었는지 먼저 확인하고 print(line.pop(0), \"입장\")", "마지막에 if len(line) == 0: print(\"남은 줄: 없음\") else: print(\"남은 줄:\", \" \".join(line))"],
      starter: "# 여기에 코드를 써 보세요",
      solution: "n = int(input())\nline = []\nfor _ in range(n):\n    cmd = input().split()\n    if cmd[0] == \"+\":\n        line.append(cmd[1])\n    elif len(line) > 0:\n        print(line.pop(0), \"입장\")\n    else:\n        print(\"줄이 비었어요\")\nif len(line) == 0:\n    print(\"남은 줄: 없음\")\nelse:\n    print(\"남은 줄:\", \" \".join(line))",
      cases: [{ stdin: ["4", "+ 민수", "+ 지아", "-", "+ 하준"], expected: "민수 입장\n남은 줄: 지아 하준" }, { stdin: ["5", "-", "+ 서연", "+ 도윤", "-", "-"], expected: "줄이 비었어요\n서연 입장\n도윤 입장\n남은 줄: 없음" }, { stdin: ["3", "+ 가", "+ 나", "+ 다"], expected: "남은 줄: 가 나 다" }],
      note: "큐: 먼저 들어온 것이 먼저 나가요(append / pop(0)). for _ in range(n): 의 _ 는 쓰지 않는 반복 변수 이름이에요."
    },
    {
      id: 'pyp-c2-08', unit: 'c2', kind: 'write', title: "빈도 세서 많은 순 짜기", time: 9,
      lead: "사전(dict)에 \"단어: 나온 횟수\"를 모으면 빈도를 셀 수 있어요. count.get(w, 0) + 1 은 처음 나온 단어면 0에서, 아니면 지금까지 센 수에서 1을 더해요. sorted(count, key=lambda w: -count[w])는 \"횟수가 큰 것부터\" 줄 세워요. lambda는 이름 없는 작은 함수예요. sorted는 순위가 같으면 원래 순서(먼저 나온 순)를 지켜 줘요.",
      task: "과일 이름들을 한 줄에 빈칸으로 띄어 입력받아, 많이 나온 것부터 \"이름 횟수\"를 한 줄씩 보여 주세요. 횟수가 같으면 먼저 나온 것부터예요. 사과 배 사과 귤 배 사과 를 넣으면 이렇게 나와요.\n사과 3\n배 2\n귤 1",
      hints: ["count = {} 를 만들고 for w in input().split(): count[w] = count.get(w, 0) + 1", "for w in sorted(count, key=lambda w: -count[w]): 로 큰 횟수부터 돌아요.", "print(w, count[w])"],
      starter: "# 여기에 코드를 써 보세요",
      solution: "count = {}\nfor w in input().split():\n    count[w] = count.get(w, 0) + 1\nfor w in sorted(count, key=lambda w: -count[w]):\n    print(w, count[w])",
      cases: [{ stdin: ["사과 배 사과 귤 배 사과"], expected: "사과 3\n배 2\n귤 1" }, { stdin: ["a b c"], expected: "a 1\nb 1\nc 1" }, { stdin: ["고양이 개 개 고양이 새 새 새"], expected: "새 3\n고양이 2\n개 2" }],
      note: "빈도 = 사전으로 세기 + 횟수로 정렬"
    },
    {
      id: 'pyp-c2-09', unit: 'c2', kind: 'write', title: "겹치는 구간 합치기", time: 15, challenge: true,
      lead: "1~3시, 2~6시, 8~10시처럼 시간 구간이 있을 때 겹치는 것을 하나로 합치면 1~6시, 8~10시가 돼요. 비결은 먼저 시작 시각 순으로 정렬하는 것이에요. 그러면 앞에서부터 보면서 \"지금 구간의 시작이 바로 앞 구간의 끝보다 작거나 같으면\" 둘을 합치고(끝을 더 큰 쪽으로), 아니면 새 구간을 시작하면 돼요. 끝과 시작이 딱 맞닿아도(3~5와 5~7) 합쳐요.",
      task: "첫 줄에 구간 수 n, 다음 n줄에 \"시작 끝\"을 입력받아 합친 구간을 시작 순으로 한 줄에 하나씩 \"1 6\"처럼 보여 주세요. 입력 순서는 뒤섞여 있을 수 있어요.\n예) 3, 8 10, 1 3, 2 6 을 넣으면\n1 6\n8 10",
      hints: ["처음 코드가 구간을 [시작, 끝] 리스트로 모아 sort()까지 해 두었어요. 이제 for a, b in parts: 로 시작 순서대로 하나씩 봐요.", "merged가 비었거나 a > merged[-1][1] 이면 merged.append([a, b]) 로 새 구간을 시작해요. 아니면 merged[-1][1] = max(merged[-1][1], b) 로 앞 구간의 끝을 늘려요.", "마지막에 for a, b in merged: print(a, b)"],
      starter: "n = int(input())\nparts = []\nfor _ in range(n):\n    a, b = map(int, input().split())  # 두 조각을 모두 수로 바꿔 a, b 에 나눠 담아요\n    parts.append([a, b])\nparts.sort()\nmerged = []\n# ① 정렬된 구간을 하나씩 보며 merged 에 새로 붙이거나 앞 구간의 끝을 늘려요\n\n# ② merged 의 구간을 한 줄에 하나씩 \"1 6\"처럼 출력해요\n",
      solution: "n = int(input())\nparts = []\nfor _ in range(n):\n    a, b = map(int, input().split())\n    parts.append([a, b])\nparts.sort()\nmerged = []\nfor a, b in parts:\n    if len(merged) == 0 or a > merged[-1][1]:\n        merged.append([a, b])\n    else:\n        merged[-1][1] = max(merged[-1][1], b)\nfor a, b in merged:\n    print(a, b)",
      cases: [{ stdin: ["3", "8 10", "1 3", "2 6"], expected: "1 6\n8 10" }, { stdin: ["1", "4 9"], expected: "4 9" }, { stdin: ["2", "3 5", "5 7"], expected: "3 7" }, { stdin: ["3", "1 10", "2 3", "4 5"], expected: "1 10" }, { stdin: ["3", "1 2", "4 5", "7 8"], expected: "1 2\n4 5\n7 8" }, { stdin: ["4", "6 8", "1 4", "2 5", "9 12"], expected: "1 5\n6 8\n9 12" }],
      note: "구간 합치기: 시작 순 정렬 → 앞 구간 끝과 비교해 이어 붙이기"
    },
    {
      id: 'pyp-c2-10', unit: 'c2', kind: 'write', title: "두 정렬된 목록 합치기(병합)", time: 15, challenge: true,
      lead: "이미 정렬된 두 줄을 하나로 합칠 때는 처음부터 다시 정렬할 필요가 없어요. 두 줄의 맨 앞을 손가락 두 개(i, j)로 가리키고, 둘 중 작은 것을 결과에 옮긴 뒤 그 손가락만 한 칸 옮겨요. 한쪽이 다 떨어지면 남은 쪽을 그대로 뒤에 붙여요. 이것이 병합 정렬의 핵심 조각이에요. 코드의 i += 1 은 i = i + 1 을 줄여 쓴 거예요.",
      task: "작은 수부터 정렬된 두 목록을 한 줄씩 빈칸으로 띄어 입력받아, 하나로 합친 정렬된 목록을 보여 주세요.\n예) 1 4 7 과 2 3 9 → 1 2 3 4 7 9",
      hints: ["a = [int(x) for x in input().split()] 로 두 줄을 받아요.", "i = j = 0 으로 두고 while i < len(a) and j < len(b): 에서 a[i] <= b[j]이면 a[i]를 붙이고 i += 1, 아니면 b[j]를 붙이고 j += 1", "반복이 끝나면 result += a[i:] + b[j:] 로 남은 것을 붙이고 print(*result)"],
      starter: "# 여기에 코드를 써 보세요",
      solution: "a = [int(x) for x in input().split()]\nb = [int(x) for x in input().split()]\ni = 0\nj = 0\nresult = []\nwhile i < len(a) and j < len(b):\n    if a[i] <= b[j]:\n        result.append(a[i])\n        i += 1\n    else:\n        result.append(b[j])\n        j += 1\nresult += a[i:] + b[j:]\nprint(*result)",
      cases: [{ stdin: ["1 4 7", "2 3 9"], expected: "1 2 3 4 7 9" }, { stdin: ["1 2 3", "4 5 6"], expected: "1 2 3 4 5 6" }, { stdin: ["7", "3 8"], expected: "3 7 8" }, { stdin: ["5 5 6", "5 7"], expected: "5 5 5 6 7" }, { stdin: ["10", "1 2 3 4"], expected: "1 2 3 4 10" }, { stdin: ["2 4 6 8", "1 3 5 7"], expected: "1 2 3 4 5 6 7 8" }],
      note: "병합: 두 줄의 맨 앞끼리 비교해 작은 것부터 옮기기"
    },
    // ---------- c3 글자 다루기 더 ----------
    {
      id: 'pyp-c3-01', unit: 'c3', kind: 'follow', title: "단어 수 세기 따라 하기", time: 3,
      lead: "split()은 문장을 빈칸마다 잘라 단어 리스트를 만들어 줘요. 빈칸이 여러 개 붙어 있어도 알아서 하나로 봐요. 리스트의 길이 len()이 곧 단어 수예요.",
      task: "예제를 그대로 실행해 단어 수와 단어 목록을 확인하세요.\n단어 수: 5\n1 나는\n…\n5 배웠다",
      hints: ["split()은 빈칸을 기준으로 잘라요.", "words[i]로 i번 단어를 꺼내요.", "예제를 그대로 실행하면 완료돼요."],
      starter: "sentence = \"나는 오늘 학교에서 코딩을 배웠다\"\nwords = sentence.split()\nprint(\"단어 수:\", len(words))\nfor i in range(len(words)):\n    print(i + 1, words[i])",
      solution: "sentence = \"나는 오늘 학교에서 코딩을 배웠다\"\nwords = sentence.split()\nprint(\"단어 수:\", len(words))\nfor i in range(len(words)):\n    print(i + 1, words[i])",
      cases: [{ stdin: [], expected: "단어 수: 5\n1 나는\n2 오늘\n3 학교에서\n4 코딩을\n5 배웠다" }],
      note: "문장.split() → 단어 리스트, len()으로 단어 수"
    },
    {
      id: 'pyp-c3-02', unit: 'c3', kind: 'change', title: "대문자 첫 글자 고치기", time: 6,
      lead: "영어 문자열의 upper()는 모든 글자를 대문자로 바꿔요. 첫 글자만 대문자로 만들려면 w[0].upper()(첫 글자를 대문자로)와 w[1:](나머지 그대로)을 이어 붙이면 돼요.",
      task: "영어 문장을 입력받아 각 단어의 첫 글자만 대문자로 바꿔 보여 주세요. hello python world를 넣으면 Hello Python World예요. 지금 코드는 전부 대문자가 돼요. 고쳐 보세요.",
      hints: ["w.upper()는 단어 전체를 바꿔요.", "첫 글자 w[0]만 대문자로, 나머지 w[1:]은 그대로 두세요.", "result.append(w[0].upper() + w[1:])"],
      starter: "words = input().split()\nresult = []\nfor w in words:\n    result.append(w.upper())\nprint(\" \".join(result))",
      solution: "words = input().split()\nresult = []\nfor w in words:\n    result.append(w[0].upper() + w[1:])\nprint(\" \".join(result))",
      cases: [{ stdin: ["hello python world"], expected: "Hello Python World" }, { stdin: ["i love coding"], expected: "I Love Coding" }, { stdin: ["a"], expected: "A" }],
      note: "첫 글자만 대문자: w[0].upper() + w[1:]"
    },
    {
      id: 'pyp-c3-03', unit: 'c3', kind: 'change', title: "모음 세기 고치기", time: 6,
      lead: "영어의 모음은 a, e, i, o, u 다섯 개예요. 그런데 \"A\"와 \"a\"는 컴퓨터에게 다른 글자예요. 그래서 대문자 모음을 놓치기 쉬워요. ch.lower()로 먼저 소문자로 바꾼 뒤 비교하면 대문자도 함께 셀 수 있어요.",
      task: "영어 문장을 입력받아 모음이 몇 개인지 보여 주세요. Apple Is Orange를 넣으면 \"모음: 6개\"예요. 지금 코드는 대문자 모음을 빼먹어요. 고쳐 보세요.",
      hints: ["A, I, O 같은 대문자 모음이 빠지고 있어요.", "비교하기 전에 글자를 소문자로 바꿔 보세요.", "if ch.lower() in \"aeiou\":"],
      starter: "s = input()\ncount = 0\nfor ch in s:\n    if ch in \"aeiou\":\n        count += 1\nprint(\"모음:\", str(count) + \"개\")",
      solution: "s = input()\ncount = 0\nfor ch in s:\n    if ch.lower() in \"aeiou\":\n        count += 1\nprint(\"모음:\", str(count) + \"개\")",
      cases: [{ stdin: ["Apple Is Orange"], expected: "모음: 6개" }, { stdin: ["rhythm"], expected: "모음: 0개" }, { stdin: ["EDUCATION"], expected: "모음: 5개" }],
      note: "대소문자 상관없이 비교하려면 lower()로 맞춘 뒤 비교해요."
    },
    {
      id: 'pyp-c3-04', unit: 'c3', kind: 'blank', title: "RLE 압축(aaabb→a3b2) 빈칸", time: 7,
      lead: "RLE는 같은 글자가 이어지면 \"글자 + 몇 번\"으로 줄여 쓰는 압축 방법이에요. aaabb는 a가 3번, b가 2번이라 a3b2가 돼요. 앞 글자와 같으면 count를 1 늘리고, 달라지면 지금까지의 글자와 count를 적은 뒤 새 글자를 세기 시작해요.",
      task: "빈칸을 채워 글자를 입력받아 RLE로 압축해 보여 주세요. aaabb를 넣으면 a3b2, abc를 넣으면 a1b1c1이에요.",
      hints: ["글자가 바뀌면 새 글자를 세기 시작해야 해요.", "새 글자는 지금 막 한 번 나왔어요. 0이 아니에요!", "count = 1"],
      starter: "s = input()\nresult = \"\"\ncount = 1\nfor i in range(1, len(s)):\n    if s[i] == s[i - 1]:\n        count += 1\n    else:\n        result += s[i - 1] + str(count)\n        count = ___\nresult += s[-1] + str(count)\nprint(result)",
      solution: "s = input()\nresult = \"\"\ncount = 1\nfor i in range(1, len(s)):\n    if s[i] == s[i - 1]:\n        count += 1\n    else:\n        result += s[i - 1] + str(count)\n        count = 1\nresult += s[-1] + str(count)\nprint(result)",
      cases: [{ stdin: ["aaabb"], expected: "a3b2" }, { stdin: ["abc"], expected: "a1b1c1" }, { stdin: ["zzzzzz"], expected: "z6" }, { stdin: ["aabbbaa"], expected: "a2b3a2" }],
      note: "RLE: 같은 글자가 이어진 만큼 \"글자+횟수\"로 적기"
    },
    {
      id: 'pyp-c3-05', unit: 'c3', kind: 'blank', title: "애너그램 판정 빈칸", time: 6,
      lead: "애너그램은 글자의 순서만 바꿔 다른 단어를 만든 것이에요. listen과 silent처럼요. 두 단어의 글자를 각각 정렬하면, 애너그램이라면 똑같은 모양이 돼요. sorted(\"listen\")은 글자를 가나다(abc) 순으로 늘어놓은 리스트를 돌려줘요.",
      task: "빈칸을 채워 두 단어를 한 줄씩 입력받아 애너그램이면 \"애너그램이에요\", 아니면 \"애너그램이 아니에요\"를 보여 주세요.",
      hints: ["a는 이미 sorted(a)로 정렬했어요.", "b도 똑같이 정렬해서 비교해야 해요.", "if sorted(a) == sorted(b):"],
      starter: "a = input()\nb = input()\nif sorted(a) == ___:\n    print(\"애너그램이에요\")\nelse:\n    print(\"애너그램이 아니에요\")",
      solution: "a = input()\nb = input()\nif sorted(a) == sorted(b):\n    print(\"애너그램이에요\")\nelse:\n    print(\"애너그램이 아니에요\")",
      cases: [{ stdin: ["listen", "silent"], expected: "애너그램이에요" }, { stdin: ["hello", "world"], expected: "애너그램이 아니에요" }, { stdin: ["apple", "paple"], expected: "애너그램이에요" }, { stdin: ["aab", "abb"], expected: "애너그램이 아니에요" }],
      note: "애너그램: 글자를 정렬해 보면 같아요."
    },
    {
      id: 'pyp-c3-06', unit: 'c3', kind: 'blank', title: "문장 회문(띄어쓰기 무시) 빈칸", time: 6,
      lead: "앞에서 읽어도 뒤에서 읽어도 같은 말을 회문이라고 해요. \"다시 합창 합시다\"처럼 문장이면 띄어쓰기를 빼고 비교해요. replace(\" \", \"\")로 빈칸을 없애고 lower()로 대소문자를 맞춘 뒤, s[::-1](거꾸로 뒤집은 문자열)과 같은지 보면 돼요.",
      task: "빈칸을 채워 문장을 입력받아 회문이면 \"회문이에요\", 아니면 \"회문이 아니에요\"를 보여 주세요. never odd or even은 회문이에요.",
      hints: ["문자열을 거꾸로 뒤집는 자르기 방법을 떠올려 보세요.", "[시작:끝:간격]에서 간격을 -1로 하면 거꾸로 읽어요.", "if clean == clean[::-1]:"],
      starter: "s = input()\nclean = s.replace(\" \", \"\").lower()\nif clean == clean[___]:\n    print(\"회문이에요\")\nelse:\n    print(\"회문이 아니에요\")",
      solution: "s = input()\nclean = s.replace(\" \", \"\").lower()\nif clean == clean[::-1]:\n    print(\"회문이에요\")\nelse:\n    print(\"회문이 아니에요\")",
      cases: [{ stdin: ["never odd or even"], expected: "회문이에요" }, { stdin: ["다시 합창 합시다"], expected: "회문이에요" }, { stdin: ["hello world"], expected: "회문이 아니에요" }, { stdin: ["Was it a cat I saw"], expected: "회문이에요" }],
      note: "회문 검사: 빈칸 없애고, 대소문자 맞추고, [::-1]과 비교"
    },
    {
      id: 'pyp-c3-07', unit: 'c3', kind: 'write', title: "가장 긴 단어 찾기 짜기", time: 8,
      lead: "가장 긴 것 찾기는 \"지금까지 가장 긴 것\"을 하나 들고 다니면서, 더 긴 것을 만나면 바꾸는 방법으로 풀어요. 길이가 같을 때는 바꾸지 않으면 먼저 나온 단어가 남아요.",
      task: "문장을 입력받아 가장 긴 단어와 글자 수를 \"가장 긴 단어: programming (11글자)\"처럼 보여 주세요. 길이가 같은 단어가 여럿이면 먼저 나온 것을 고르세요.",
      hints: ["words = input().split() 으로 단어를 나누고 best = words[0] 으로 시작해요.", "for w in words: 에서 len(w) > len(best) 일 때만 best = w (같을 때는 안 바꿔요)", "print(\"가장 긴 단어:\", best, \"(\" + str(len(best)) + \"글자)\")"],
      starter: "# 여기에 코드를 써 보세요",
      solution: "words = input().split()\nbest = words[0]\nfor w in words:\n    if len(w) > len(best):\n        best = w\nprint(\"가장 긴 단어:\", best, \"(\" + str(len(best)) + \"글자)\")",
      cases: [{ stdin: ["i like programming very much"], expected: "가장 긴 단어: programming (11글자)" }, { stdin: ["cat dog pig"], expected: "가장 긴 단어: cat (3글자)" }, { stdin: ["코딩은 정말 재미있는 공부"], expected: "가장 긴 단어: 재미있는 (4글자)" }],
      note: "가장 큰 것 찾기: 후보 하나를 들고 다니며 더 나은 것과 바꾸기"
    },
    {
      id: 'pyp-c3-08', unit: 'c3', kind: 'write', title: "간단한 계산식 \"3 + 4\" 읽어 계산 짜기", time: 9,
      lead: "\"3 + 4\"처럼 빈칸으로 띄어 쓴 식은 split()으로 나누면 [\"3\", \"+\", \"4\"]가 돼요. 0번과 2번은 int()로 수로 바꾸고, 1번 기호를 if로 보고 알맞은 계산을 하면 돼요. 계산기 프로그램이 식을 읽는 첫걸음이에요.",
      task: "식을 한 줄 입력받아 \"식 = 답\"을 보여 주세요. 기호는 + - * / 네 가지이고, /는 \"몫 나머지\"로 보여 줘요.\n3 + 4 → 3 + 4 = 7\n7 - 10 → 7 - 10 = -3\n17 / 5 → 17 / 5 = 3 나머지 2",
      hints: ["a, op, b = input().split() 으로 세 조각을 받고 a, b는 int()로 바꿔요.", "if op == \"+\": … elif op == \"-\": … 로 나눠요. 몫은 a // b, 나머지는 a % b 예요.", "마지막 줄 예: print(a, op, b, \"=\", a // b, \"나머지\", a % b)"],
      starter: "# 여기에 코드를 써 보세요",
      solution: "a, op, b = input().split()\na = int(a)\nb = int(b)\nif op == \"+\":\n    print(a, op, b, \"=\", a + b)\nelif op == \"-\":\n    print(a, op, b, \"=\", a - b)\nelif op == \"*\":\n    print(a, op, b, \"=\", a * b)\nelse:\n    print(a, op, b, \"=\", a // b, \"나머지\", a % b)",
      cases: [{ stdin: ["3 + 4"], expected: "3 + 4 = 7" }, { stdin: ["12 * 5"], expected: "12 * 5 = 60" }, { stdin: ["7 - 10"], expected: "7 - 10 = -3" }, { stdin: ["17 / 5"], expected: "17 / 5 = 3 나머지 2" }, { stdin: ["20 / 4"], expected: "20 / 4 = 5 나머지 0" }],
      note: "식 읽기: split()으로 조각내고 기호에 따라 계산"
    },
    {
      id: 'pyp-c3-09', unit: 'c3', kind: 'write', title: "RLE 압축 풀기", time: 15, challenge: true,
      lead: "RLE 압축을 거꾸로 풀면 a3b2가 다시 aaabb가 돼요. 조심할 점은 횟수가 두 자리 이상일 수도 있다는 것이에요. a12는 a가 12번이에요! 그래서 글자 하나를 읽은 뒤, 숫자가 아닐 때까지 뒤따르는 숫자를 모두 모아야 해요. ch.isdigit()은 ch가 숫자 글자인지 알려 줘요. \"가\" * 3 은 \"가가가\"예요.",
      task: "RLE로 압축된 글자를 입력받아 풀어서 보여 주세요. 글자는 숫자가 아닌 아무 글자이고, 뒤에 1 이상의 횟수가 붙어 있어요.\na3b2 → aaabb\na12b1 → aaaaaaaaaaaab\n가3나2 → 가가가나나",
      hints: ["i = 0 부터 while i < len(s): 로 한 글자씩 읽어요. ch = s[i]; i += 1", "그다음 while i < len(s) and s[i].isdigit(): 로 숫자 글자를 num에 모아요.", "result += ch * int(num) 을 하고 다음 글자로 넘어가요. 마지막에 print(result)"],
      starter: "# 여기에 코드를 써 보세요",
      solution: "s = input()\nresult = \"\"\ni = 0\nwhile i < len(s):\n    ch = s[i]\n    i += 1\n    num = \"\"\n    while i < len(s) and s[i].isdigit():\n        num += s[i]\n        i += 1\n    result += ch * int(num)\nprint(result)",
      cases: [{ stdin: ["a3b2"], expected: "aaabb" }, { stdin: ["x1"], expected: "x" }, { stdin: ["a12b1"], expected: "aaaaaaaaaaaab" }, { stdin: ["a1b1c1"], expected: "abc" }, { stdin: ["z10"], expected: "zzzzzzzzzz" }, { stdin: ["가3나2"], expected: "가가가나나" }],
      note: "압축 풀기: 글자 하나 + 이어지는 숫자 전부 = 반복 횟수"
    },
    {
      id: 'pyp-c3-10', unit: 'c3', kind: 'write', title: "문장 속 단어 빈도 표", time: 15, challenge: true,
      lead: "글에서 어떤 단어가 많이 나오는지 세면 글의 중심 내용을 짐작할 수 있어요. 그런데 \"Cat\"과 \"cat\", \"cat.\"과 \"cat\"은 같은 단어로 봐야 해요. 그래서 먼저 lower()로 소문자로 맞추고, 문장 부호 . , ! ? 를 빈칸으로 바꾼 다음 split()해요. 정렬은 key=lambda w: (-count[w], w) 처럼 \"횟수 큰 순, 같으면 가나다(abc) 순\"으로 두 기준을 함께 줄 수 있어요.",
      task: "문장을 입력받아 첫 줄에 \"서로 다른 단어 N개\", 그 아래에 \"단어 횟수\"를 많이 나온 순으로 보여 주세요. 횟수가 같으면 가나다(abc) 순이에요. 대소문자는 구분하지 않고 . , ! ? 는 지워요.\n예) The cat and the dog. The END! →\n서로 다른 단어 5개\nthe 3\nand 1\ncat 1\ndog 1\nend 1",
      hints: ["s = input().lower() 후 for p in \".,!?\": s = s.replace(p, \" \")", "count = {} 에 count[w] = count.get(w, 0) + 1 로 세요. 서로 다른 단어 수는 len(count)예요.", "for w in sorted(count, key=lambda w: (-count[w], w)): print(w, count[w])"],
      starter: "# 여기에 코드를 써 보세요",
      solution: "s = input().lower()\nfor p in \".,!?\":\n    s = s.replace(p, \" \")\ncount = {}\nfor w in s.split():\n    count[w] = count.get(w, 0) + 1\nprint(\"서로 다른 단어\", str(len(count)) + \"개\")\nfor w in sorted(count, key=lambda w: (-count[w], w)):\n    print(w, count[w])",
      cases: [{ stdin: ["The cat and the dog. The END!"], expected: "서로 다른 단어 5개\nthe 3\nand 1\ncat 1\ndog 1\nend 1" }, { stdin: ["hello"], expected: "서로 다른 단어 1개\nhello 1" }, { stdin: ["Go, go, GO!"], expected: "서로 다른 단어 1개\ngo 3" }, { stdin: ["a b c b a b"], expected: "서로 다른 단어 3개\nb 3\na 2\nc 1" }, { stdin: ["나는 사과가 좋다. 너는 사과가 좋니?"], expected: "서로 다른 단어 5개\n사과가 2\n나는 1\n너는 1\n좋니 1\n좋다 1" }],
      note: "단어 빈도 표: 소문자로 맞추기 → 부호 지우기 → 사전으로 세기 → 두 기준으로 정렬"
    },
    // ---------- c4 작은 게임 ----------
    {
      id: 'pyp-c4-01', unit: 'c4', kind: 'follow', title: "숫자 야구 판정 따라 하기", time: 4,
      lead: "숫자 야구는 숨겨진 세 자리 수를 맞히는 게임이에요. 숫자와 자리가 모두 맞으면 스트라이크, 숫자는 있는데 자리가 다르면 볼이에요. 같은 자리끼리 먼저 비교하고(스트라이크), 아니면 그 숫자가 어딘가에 있는지(in) 봐요(볼).",
      task: "예제를 그대로 실행해 판정 결과를 확인하세요.\n123 → 0 스트라이크 2 볼\n328 → 1 스트라이크 2 볼\n382 → 3 스트라이크 0 볼",
      hints: ["g[i] == secret[i]이면 같은 자리 같은 숫자예요.", "elif g[i] in secret 은 자리는 달라도 숫자가 들어 있는지 봐요.", "예제를 그대로 실행하면 완료돼요."],
      starter: "secret = \"382\"\nguesses = [\"123\", \"328\", \"382\"]\nfor g in guesses:\n    strike = 0\n    ball = 0\n    for i in range(3):\n        if g[i] == secret[i]:\n            strike += 1\n        elif g[i] in secret:\n            ball += 1\n    print(g, \"→\", strike, \"스트라이크\", ball, \"볼\")",
      solution: "secret = \"382\"\nguesses = [\"123\", \"328\", \"382\"]\nfor g in guesses:\n    strike = 0\n    ball = 0\n    for i in range(3):\n        if g[i] == secret[i]:\n            strike += 1\n        elif g[i] in secret:\n            ball += 1\n    print(g, \"→\", strike, \"스트라이크\", ball, \"볼\")",
      cases: [{ stdin: [], expected: "123 → 0 스트라이크 2 볼\n328 → 1 스트라이크 2 볼\n382 → 3 스트라이크 0 볼" }],
      note: "스트라이크는 숫자와 자리가 모두 같을 때, 볼은 숫자만 있고 자리가 다를 때예요. strike += 1 은 strike = strike + 1 과 같아요."
    },
    {
      id: 'pyp-c4-02', unit: 'c4', kind: 'change', title: "가위바위보 승패 표 고치기", time: 6,
      lead: "가위바위보 규칙을 사전(dict)으로 \"이기는 손: 지는 손\"처럼 표로 만들어 두면 if를 길게 쓰지 않아도 돼요. wins[\"가위\"]는 \"보\"예요. 가위가 보를 이기니까요. 표 한 칸만 틀려도 판정이 엉망이 돼요.",
      task: "두 사람의 손을 한 줄에 빈칸으로 띄어 입력받아 \"첫째가 이겨요\", \"둘째가 이겨요\", \"비겼어요\" 중 하나를 보여 주세요. \"보 바위\"를 넣으면 첫째가 이겨요. 지금은 표에 틀린 칸이 하나 있어요. 찾아 고쳐 보세요.",
      hints: ["보는 무엇을 이길까요? 보자기로 감쌀 수 있는 것이에요.", "\"보\": \"가위\" 칸이 틀렸어요.", "wins = {\"가위\": \"보\", \"바위\": \"가위\", \"보\": \"바위\"}"],
      starter: "wins = {\"가위\": \"보\", \"바위\": \"가위\", \"보\": \"가위\"}\na, b = input().split()\nif a == b:\n    print(\"비겼어요\")\nelif wins[a] == b:\n    print(\"첫째가 이겨요\")\nelse:\n    print(\"둘째가 이겨요\")",
      solution: "wins = {\"가위\": \"보\", \"바위\": \"가위\", \"보\": \"바위\"}\na, b = input().split()\nif a == b:\n    print(\"비겼어요\")\nelif wins[a] == b:\n    print(\"첫째가 이겨요\")\nelse:\n    print(\"둘째가 이겨요\")",
      cases: [{ stdin: ["보 바위"], expected: "첫째가 이겨요" }, { stdin: ["가위 바위"], expected: "둘째가 이겨요" }, { stdin: ["보 보"], expected: "비겼어요" }, { stdin: ["바위 보"], expected: "둘째가 이겨요" }],
      note: "규칙은 표(사전)로 — 표가 맞으면 판정은 한 줄이에요."
    },
    {
      id: 'pyp-c4-03', unit: 'c4', kind: 'change', title: "주사위 두 개 합 고치기", time: 6,
      lead: "random.randint(1, 6)은 1부터 6 사이의 수 하나를 무작위로 골라요. 주사위 두 개를 던지려면 randint를 두 번 따로 불러야 해요. random.seed(수)를 쓰면 같은 시작값에서는 늘 같은 \"무작위\" 결과가 나와서, 실험을 똑같이 다시 해 볼 수 있어요.",
      task: "시작값(seed)을 입력받아 주사위 두 개를 5번 던지고, 한 줄에 \"3 + 5 = 8\"처럼 보여 주세요. 지금 코드는 주사위 하나를 던지고 같은 눈을 두 번 쓰고 있어서 늘 같은 수끼리 더해요. 고쳐 보세요.",
      hints: ["b = a 는 첫째 주사위 눈을 그대로 베껴요.", "둘째 주사위도 따로 던져야 해요.", "b = random.randint(1, 6)"],
      starter: "import random\nrandom.seed(int(input()))\nfor i in range(5):\n    a = random.randint(1, 6)\n    b = a\n    print(a, \"+\", b, \"=\", a + b)",
      solution: "import random\nrandom.seed(int(input()))\nfor i in range(5):\n    a = random.randint(1, 6)\n    b = random.randint(1, 6)\n    print(a, \"+\", b, \"=\", a + b)",
      cases: [{ stdin: ["1"], expected: "2 + 5 = 7\n1 + 3 = 4\n1 + 4 = 5\n4 + 4 = 8\n6 + 4 = 10" }, { stdin: ["7"], expected: "3 + 2 = 5\n4 + 6 = 10\n1 + 1 = 2\n5 + 1 = 6\n3 + 5 = 8" }, { stdin: ["42"], expected: "6 + 1 = 7\n1 + 6 = 7\n3 + 2 = 5\n2 + 2 = 4\n6 + 1 = 7" }],
      note: "주사위 n개 = randint를 n번 따로, seed로 결과를 고정해 다시 볼 수 있어요."
    },
    {
      id: 'pyp-c4-04', unit: 'c4', kind: 'blank', title: "틱택토 가로 판정 빈칸", time: 6,
      lead: "틱택토는 3×3 판에 O와 X를 번갈아 놓아 한 줄을 먼저 채우면 이기는 게임이에요. 판을 글자 세 줄로 받으면 board[0]이 첫 줄, board[0][2]가 첫 줄의 셋째 칸이에요. Python에서는 a == b == c 처럼 셋을 한꺼번에 비교할 수 있어요. 빈칸 \".\"이 셋 같은 것은 승리가 아니에요.",
      task: "빈칸을 채워 판 세 줄을 입력받아 가로 한 줄을 모두 채운 사람을 \"가로 승자: O\"처럼 보여 주세요. 없으면 \"가로 승자: 없음\"이에요.",
      hints: ["한 줄의 세 칸 row[0], row[1], row[2]가 모두 같아야 해요.", "빈칸에는 셋째 칸이 들어가요.", "if row[0] == row[1] == row[2] and row[0] != \".\":"],
      starter: "board = [input() for _ in range(3)]\nwinner = \"없음\"\nfor row in board:\n    if row[0] == row[1] == ___ and row[0] != \".\":\n        winner = row[0]\nprint(\"가로 승자:\", winner)",
      solution: "board = [input() for _ in range(3)]\nwinner = \"없음\"\nfor row in board:\n    if row[0] == row[1] == row[2] and row[0] != \".\":\n        winner = row[0]\nprint(\"가로 승자:\", winner)",
      cases: [{ stdin: ["XO.", "OOO", "X.X"], expected: "가로 승자: O" }, { stdin: ["XOX", "OXO", "OXO"], expected: "가로 승자: 없음" }, { stdin: ["...", "...", "XXX"], expected: "가로 승자: X" }, { stdin: ["...", "...", "..."], expected: "가로 승자: 없음" }],
      note: "a == b == c 로 세 칸을 한 번에 비교"
    },
    {
      id: 'pyp-c4-05', unit: 'c4', kind: 'blank', title: "지뢰 주변 숫자 빈칸", time: 8,
      lead: "지뢰 찾기 게임의 숫자는 그 칸을 둘러싼 8칸에 지뢰가 몇 개 있는지 알려 줘요. 위아래(dr)와 좌우(dc)를 -1, 0, 1로 바꿔 가며 주변 칸을 모두 살펴요. 판 바깥은 0 <= nr < h 같은 조건으로 걸러야 오류가 안 나요. 첫 줄의 map(int, input().split())은 두 조각을 모두 수로 바꿔 h, w에 나눠 담아요. 코드가 길지만 빈칸은 하나뿐이에요.",
      task: "빈칸을 채워 첫 줄에 \"높이 너비\", 다음 줄들에 판(* 지뢰, . 빈칸)을 입력받아 빈칸마다 주변 지뢰 수를 적은 판을 보여 주세요. 예를 들어 아래 세 줄을 넣으면\n2 3\n*..\n...\n이렇게 나와요.\n*10\n110",
      hints: ["빈칸은 맨 안쪽 if 줄에 있어요. 주변 칸 grid[nr][nc] 가 지뢰인지 확인하는 자리예요.", "지뢰는 어떤 글자로 표시했나요? 위쪽 if grid[r][c] == ... 줄을 보세요.", "grid[nr][nc] == \"*\""],
      starter: "h, w = map(int, input().split())\ngrid = [input() for _ in range(h)]\nfor r in range(h):\n    line = \"\"\n    for c in range(w):\n        if grid[r][c] == \"*\":\n            line += \"*\"\n        else:\n            cnt = 0\n            for dr in [-1, 0, 1]:\n                for dc in [-1, 0, 1]:\n                    nr = r + dr\n                    nc = c + dc\n                    if 0 <= nr < h and 0 <= nc < w and grid[nr][nc] == ___:\n                        cnt += 1\n            line += str(cnt)\n    print(line)",
      solution: "h, w = map(int, input().split())\ngrid = [input() for _ in range(h)]\nfor r in range(h):\n    line = \"\"\n    for c in range(w):\n        if grid[r][c] == \"*\":\n            line += \"*\"\n        else:\n            cnt = 0\n            for dr in [-1, 0, 1]:\n                for dc in [-1, 0, 1]:\n                    nr = r + dr\n                    nc = c + dc\n                    if 0 <= nr < h and 0 <= nc < w and grid[nr][nc] == \"*\":\n                        cnt += 1\n            line += str(cnt)\n    print(line)",
      cases: [{ stdin: ["2 3", "*..", "..."], expected: "*10\n110" }, { stdin: ["3 3", "*.*", "...", ".*."], expected: "*2*\n232\n1*1" }, { stdin: ["1 4", "...."], expected: "0000" }],
      note: "주변 8칸 = dr, dc 를 -1, 0, 1 로 두 겹 반복(판 밖은 거르기)"
    },
    {
      id: 'pyp-c4-06', unit: 'c4', kind: 'blank', title: "빙고 줄 세기 빈칸", time: 8,
      lead: "빙고판에서 지운 칸을 O, 안 지운 칸을 .으로 나타내요. 빙고 줄은 가로, 세로, 대각선 두 개예요. all(조건 for …)은 \"모두 맞으면 True\"를 돌려주는 편한 함수예요. ↘ 대각선은 (0,0), (1,1), (2,2)…처럼 행과 열이 같고, ↙ 대각선은 (0, n-1), (1, n-2)…처럼 열이 n - 1 - i예요.",
      task: "빈칸을 채워 첫 줄에 판 크기 n, 다음 n줄에 판을 입력받아 \"빙고 2줄\"처럼 완성된 줄 수를 보여 주세요.",
      hints: ["빈칸은 ↙ 대각선의 열 번호예요.", "i번째 행에서 열은 오른쪽 끝(n - 1)에서 i만큼 왼쪽이에요.", "board[i][n - 1 - i]"],
      starter: "n = int(input())\nboard = [input() for _ in range(n)]\nlines = 0\nfor r in range(n):\n    if board[r] == \"O\" * n:\n        lines += 1\nfor c in range(n):\n    if all(board[r][c] == \"O\" for r in range(n)):\n        lines += 1\nif all(board[i][i] == \"O\" for i in range(n)):\n    lines += 1\nif all(board[i][___] == \"O\" for i in range(n)):\n    lines += 1\nprint(\"빙고\", str(lines) + \"줄\")",
      solution: "n = int(input())\nboard = [input() for _ in range(n)]\nlines = 0\nfor r in range(n):\n    if board[r] == \"O\" * n:\n        lines += 1\nfor c in range(n):\n    if all(board[r][c] == \"O\" for r in range(n)):\n        lines += 1\nif all(board[i][i] == \"O\" for i in range(n)):\n    lines += 1\nif all(board[i][n - 1 - i] == \"O\" for i in range(n)):\n    lines += 1\nprint(\"빙고\", str(lines) + \"줄\")",
      cases: [{ stdin: ["3", "O.O", ".O.", "O.O"], expected: "빙고 2줄" }, { stdin: ["3", "OOO", "O..", "O.."], expected: "빙고 2줄" }, { stdin: ["4", "O...", ".O..", "..O.", "...O"], expected: "빙고 1줄" }, { stdin: ["3", "...", "...", "..."], expected: "빙고 0줄" }],
      note: "대각선: ↘ (i, i) · ↙ (i, n-1-i)"
    },
    {
      id: 'pyp-c4-07', unit: 'c4', kind: 'write', title: "미로에서 한 칸씩 움직이기 짜기", time: 10,
      lead: "게임 캐릭터의 움직임은 \"지금 위치 + 방향\"으로 계산해요. 위 U는 행 -1, 아래 D는 행 +1, 왼쪽 L은 열 -1, 오른쪽 R은 열 +1이에요. 갈 칸이 판 밖이거나 벽(#)이면 움직이지 않고 제자리에 있어요.",
      task: "첫 줄에 \"높이 너비\", 다음 줄들에 미로(# 벽, . 길, S 출발), 마지막 줄에 움직임(U D L R로 된 글자)을 입력받아요. 다 움직인 뒤\n도착: 2행 3열\n부딪힘: 1번\n처럼 위치(1부터 셈)와 벽이나 판 밖에 부딪힌 횟수를 보여 주세요.",
      hints: ["S를 찾을 때 이중 for로 maze[r][c] == \"S\"인 r, c를 기억해요.", "d = {\"U\": (-1, 0), \"D\": (1, 0), \"L\": (0, -1), \"R\": (0, 1)} 로 방향을 표로 만들면 편해요.", "nr, nc를 계산해 0 <= nr < h and 0 <= nc < w and maze[nr][nc] != \"#\" 이면 옮기고, 아니면 bump += 1"],
      starter: "# 여기에 코드를 써 보세요",
      solution: "h, w = map(int, input().split())\nmaze = [input() for _ in range(h)]\nmoves = input()\nfor r in range(h):\n    for c in range(w):\n        if maze[r][c] == \"S\":\n            row = r\n            col = c\nd = {\"U\": (-1, 0), \"D\": (1, 0), \"L\": (0, -1), \"R\": (0, 1)}\nbump = 0\nfor m in moves:\n    nr = row + d[m][0]\n    nc = col + d[m][1]\n    if 0 <= nr < h and 0 <= nc < w and maze[nr][nc] != \"#\":\n        row = nr\n        col = nc\n    else:\n        bump += 1\nprint(\"도착:\", str(row + 1) + \"행\", str(col + 1) + \"열\")\nprint(\"부딪힘:\", str(bump) + \"번\")",
      cases: [{ stdin: ["3 4", "S..#", ".#..", "....", "RRRDD"], expected: "도착: 3행 3열\n부딪힘: 1번" }, { stdin: ["2 2", "S.", "..", "UL"], expected: "도착: 1행 1열\n부딪힘: 2번" }, { stdin: ["3 3", ".S.", ".#.", "...", "DLDRR"], expected: "도착: 2행 1열\n부딪힘: 3번" }],
      note: "움직이기 = 지금 위치 + 방향, 못 가면 제자리"
    },
    {
      id: 'pyp-c4-08', unit: 'c4', kind: 'write', title: "라이프 게임 한 세대 짜기", time: 10,
      lead: "라이프 게임은 칸마다 살아 있는(#) 세포와 죽은(.) 세포가 있고, 주변 8칸의 산 세포 수로 다음 모습이 정해지는 놀이예요. ① 산 세포는 이웃이 2개나 3개면 살아남고, 아니면 죽어요. ② 죽은 세포는 이웃이 정확히 3개면 태어나요. 모든 칸을 \"지금 판\"을 보고 한꺼번에 정해야 해요. 판 바깥은 죽은 칸으로 봐요.",
      task: "첫 줄에 \"높이 너비\", 다음 줄들에 판을 입력받아 한 세대 뒤의 판을 보여 주세요. 예를 들어 아래 네 줄을 넣으면\n3 3\n...\n###\n...\n이렇게 나와요.\n.#.\n.#.\n.#.",
      hints: ["새 판은 줄마다 새 글자열 line을 만들어 print해요. 원래 grid는 바꾸지 않아요.", "이웃 세기: dr, dc를 -1, 0, 1로 돌되 둘 다 0인 경우(자기 자신)는 빼요.", "산 칸이면 n == 2 or n == 3 일 때 \"#\", 죽은 칸이면 n == 3 일 때 \"#\", 나머지는 \".\""],
      starter: "# 여기에 코드를 써 보세요",
      solution: "h, w = map(int, input().split())\ngrid = [input() for _ in range(h)]\nfor r in range(h):\n    line = \"\"\n    for c in range(w):\n        n = 0\n        for dr in [-1, 0, 1]:\n            for dc in [-1, 0, 1]:\n                if dr == 0 and dc == 0:\n                    continue\n                nr = r + dr\n                nc = c + dc\n                if 0 <= nr < h and 0 <= nc < w and grid[nr][nc] == \"#\":\n                    n += 1\n        if grid[r][c] == \"#\" and (n == 2 or n == 3):\n            line += \"#\"\n        elif grid[r][c] == \".\" and n == 3:\n            line += \"#\"\n        else:\n            line += \".\"\n    print(line)",
      cases: [{ stdin: ["3 3", "...", "###", "..."], expected: ".#.\n.#.\n.#." }, { stdin: ["4 4", "....", ".##.", ".##.", "...."], expected: "....\n.##.\n.##.\n...." }, { stdin: ["4 5", ".#...", "..#..", "###..", "....."], expected: ".....\n#.#..\n.##..\n.#..." }],
      note: "라이프 게임: 이웃 2·3이면 생존, 3이면 탄생 — 판 전체를 한꺼번에 바꿔요."
    },
    {
      id: 'pyp-c4-09', unit: 'c4', kind: 'write', title: "2048 한 줄 밀기", time: 15, challenge: true,
      lead: "2048 게임에서 왼쪽으로 밀면 ① 빈칸(0)을 빼고 수들을 왼쪽으로 모으고 ② 앞에서부터 같은 수가 붙어 있으면 하나로 합쳐요(2와 2 → 4). 단, 한 번 합쳐진 칸은 그 판에서 다시 합쳐지지 않아요. 그래서 2 2 2 2는 8이 아니라 4 4가 돼요. ③ 남은 자리는 0으로 채워요.",
      task: "한 줄의 수들을 빈칸으로 띄어 입력받아 왼쪽으로 민 결과를 보여 주세요. 줄의 길이는 그대로예요.\n2 2 2 2 → 4 4 0 0\n2 0 2 4 → 4 4 0 0\n4 4 4 0 → 8 4 0 0",
      hints: ["tiles = [x for x in row if x != 0] 로 0을 빼고 모아요.", "i = 0 부터 while로 보면서 tiles[i] == tiles[i + 1]이면 두 배를 넣고 i += 2(합친 짝은 건너뛰기), 아니면 그대로 넣고 i += 1", "결과 길이가 원래 줄 길이가 될 때까지 0을 붙인 뒤 print(*result)"],
      starter: "# 여기에 코드를 써 보세요",
      solution: "row = [int(x) for x in input().split()]\ntiles = [x for x in row if x != 0]\nresult = []\ni = 0\nwhile i < len(tiles):\n    if i + 1 < len(tiles) and tiles[i] == tiles[i + 1]:\n        result.append(tiles[i] * 2)\n        i += 2\n    else:\n        result.append(tiles[i])\n        i += 1\nwhile len(result) < len(row):\n    result.append(0)\nprint(*result)",
      cases: [{ stdin: ["2 2 2 2"], expected: "4 4 0 0" }, { stdin: ["2 0 2 4"], expected: "4 4 0 0" }, { stdin: ["4 4 4 0"], expected: "8 4 0 0" }, { stdin: ["0 0 0 2"], expected: "2 0 0 0" }, { stdin: ["2 4 8 16"], expected: "2 4 8 16" }, { stdin: ["0 0 0 0"], expected: "0 0 0 0" }, { stdin: ["8 8 16 0 2 2"], expected: "16 16 4 0 0 0" }],
      note: "2048 밀기: 0 빼기 → 앞에서부터 한 번씩만 합치기 → 0 채우기"
    },
    {
      id: 'pyp-c4-10', unit: 'c4', kind: 'write', title: "미로 출구까지 최단 칸 수", time: 15, challenge: true,
      lead: "출구까지 가장 짧은 길은 \"너비 우선 탐색(BFS)\"으로 찾아요. 출발점에서 1칸 만에 갈 수 있는 곳, 그다음 2칸 만에 갈 수 있는 곳…처럼 물결이 퍼지듯 넓혀 가요. 줄(큐)에 갈 곳을 넣고 앞에서부터 꺼내며, 처음 도착한 칸에 거리를 적어 두면 그것이 최단 거리예요. 한 번 적은 칸은 다시 넣지 않아서 끝없이 돌지 않아요.",
      task: "첫 줄에 \"높이 너비\", 다음 줄들에 미로(# 벽, . 길, S 출발, E 출구)를 입력받아 상하좌우로 움직여 출구까지 가장 적게 움직인 칸 수를 \"최단 거리: 5칸\"처럼 보여 주세요. 갈 수 없으면 \"길이 없어요\"를 보여 주세요. 예를 들어 아래 네 줄을 넣으면 \"최단 거리: 5칸\"이 나와요.\n3 4\nS..#\n.#..\n...E",
      hints: ["dist = [[-1] * w for _ in range(h)] 로 거리표를 만들고 출발 칸만 0으로 적어요.", "queue = [(sr, sc)] 로 시작해 while queue: 에서 r, c = queue.pop(0) 하고 네 방향을 살펴요.", "판 안이고, 벽이 아니고, dist가 -1인 칸이면 dist[nr][nc] = dist[r][c] + 1 로 적고 queue에 넣어요. 끝나고 dist[er][ec]를 보면 돼요."],
      starter: "# 여기에 코드를 써 보세요",
      solution: "h, w = map(int, input().split())\nmaze = [input() for _ in range(h)]\nfor r in range(h):\n    for c in range(w):\n        if maze[r][c] == \"S\":\n            sr = r\n            sc = c\n        if maze[r][c] == \"E\":\n            er = r\n            ec = c\ndist = [[-1] * w for _ in range(h)]\ndist[sr][sc] = 0\nqueue = [(sr, sc)]\nwhile queue:\n    r, c = queue.pop(0)\n    for dr, dc in [(-1, 0), (1, 0), (0, -1), (0, 1)]:\n        nr = r + dr\n        nc = c + dc\n        if 0 <= nr < h and 0 <= nc < w and maze[nr][nc] != \"#\" and dist[nr][nc] == -1:\n            dist[nr][nc] = dist[r][c] + 1\n            queue.append((nr, nc))\nif dist[er][ec] == -1:\n    print(\"길이 없어요\")\nelse:\n    print(\"최단 거리:\", str(dist[er][ec]) + \"칸\")",
      cases: [{ stdin: ["3 4", "S..#", ".#..", "...E"], expected: "최단 거리: 5칸" }, { stdin: ["1 2", "SE"], expected: "최단 거리: 1칸" }, { stdin: ["3 3", "S#E", ".#.", ".#."], expected: "길이 없어요" }, { stdin: ["5 5", "S.#..", ".##.#", "...#.", "#.#..", "....E"], expected: "최단 거리: 8칸" }, { stdin: ["4 5", "S....", "####.", "E....", "....."], expected: "최단 거리: 10칸" }, { stdin: ["3 5", "S...E", ".###.", "....."], expected: "최단 거리: 4칸" }],
      note: "BFS: 가까운 칸부터 물결처럼 넓히면 처음 닿은 거리가 최단 거리"
    },
    // ---------- c5 시뮬레이션 ----------
    {
      id: 'pyp-c5-01', unit: 'c5', kind: 'follow', title: "복리 저금 따라 하기", time: 4,
      lead: "복리는 이자에도 다시 이자가 붙는 저금 방식이에요. 10만 원을 연 5%로 맡기면 1년 뒤 105000원, 2년 뒤에는 105000원의 5%가 또 붙어요. 시뮬레이션은 이렇게 \"한 해(한 단계)씩 반복하며 값이 바뀌는 모습\"을 컴퓨터로 흉내 내는 것이에요. 여기서는 원 단위 아래는 버리려고 // 를 썼어요.",
      task: "예제를 그대로 실행해 5년 동안 돈이 어떻게 늘어나는지 확인하세요.\n1년 뒤: 105000원\n…\n5년 뒤: 127627원",
      hints: ["money * rate // 100 이 한 해의 이자예요.", "늘어난 money로 다음 해 이자를 계산하니 점점 더 빨리 늘어요.", "예제를 그대로 실행하면 완료돼요."],
      starter: "money = 100000\nrate = 5\nfor year in range(1, 6):\n    money = money + money * rate // 100\n    print(str(year) + \"년 뒤:\", str(money) + \"원\")",
      solution: "money = 100000\nrate = 5\nfor year in range(1, 6):\n    money = money + money * rate // 100\n    print(str(year) + \"년 뒤:\", str(money) + \"원\")",
      cases: [{ stdin: [], expected: "1년 뒤: 105000원\n2년 뒤: 110250원\n3년 뒤: 115762원\n4년 뒤: 121550원\n5년 뒤: 127627원" }],
      note: "시뮬레이션 = 규칙대로 한 단계씩 값 바꾸기를 반복"
    },
    {
      id: 'pyp-c5-02', unit: 'c5', kind: 'change', title: "인구 증가율 고치기", time: 6,
      lead: "증가율 10%는 \"지금 인구의 10%만큼 늘어난다\"는 뜻이에요. 그래서 다음 해 인구 = 지금 인구 + 지금 인구 × 10 ÷ 100 이에요. 늘어난 양만 계산하고 원래 인구를 더하지 않으면 인구가 확 줄어든 것처럼 나와요.",
      task: "첫 인구, 증가율(%), 햇수를 한 줄씩 입력받아 해마다 인구를 \"1년 뒤: 1100명\"처럼 보여 주세요(사람 수는 소수점 아래를 버려요). 1000, 10, 3을 넣으면 1100, 1210, 1331이에요. 지금 코드는 늘어난 사람 수만 보여 줘요. 고쳐 보세요.",
      hints: ["pop * rate // 100 은 늘어난 사람 수예요.", "거기에 원래 인구 pop을 더해야 해요.", "pop = pop + pop * rate // 100"],
      starter: "pop = int(input())\nrate = int(input())\nyears = int(input())\nfor y in range(1, years + 1):\n    pop = pop * rate // 100\n    print(str(y) + \"년 뒤:\", str(pop) + \"명\")",
      solution: "pop = int(input())\nrate = int(input())\nyears = int(input())\nfor y in range(1, years + 1):\n    pop = pop + pop * rate // 100\n    print(str(y) + \"년 뒤:\", str(pop) + \"명\")",
      cases: [{ stdin: ["1000", "10", "3"], expected: "1년 뒤: 1100명\n2년 뒤: 1210명\n3년 뒤: 1331명" }, { stdin: ["5000", "2", "4"], expected: "1년 뒤: 5100명\n2년 뒤: 5202명\n3년 뒤: 5306명\n4년 뒤: 5412명" }, { stdin: ["200", "50", "2"], expected: "1년 뒤: 300명\n2년 뒤: 450명" }],
      note: "늘어난 뒤 값 = 지금 값 + 늘어난 양"
    },
    {
      id: 'pyp-c5-03', unit: 'c5', kind: 'change', title: "물 탱크 채우기 고치기", time: 7,
      lead: "탱크에 1분마다 물이 들어오지만 아래 작은 구멍으로 조금씩 새어 나가기도 해요. 그러면 1분 동안 실제로 늘어나는 양은 (들어온 양 - 새는 양)이에요. 탱크보다 많이 찰 수는 없으니 min(물, 탱크 크기)로 넘친 만큼은 버려요.",
      task: "탱크 크기, 1분에 들어오는 양, 1분에 새는 양을 한 줄씩 입력받아(들어오는 양이 늘 더 많아요) 분마다 \"1분: 3L\"처럼 물의 양을 보여 주고, 다 차면 \"가득 찼어요! 4분\"을 보여 주세요. 10, 4, 1을 넣으면 3L, 6L, 9L, 10L이에요. 지금 코드는 새는 물을 빼먹었어요. 고쳐 보세요.",
      hints: ["지금은 들어오는 양만 더하고 있어요.", "1분마다 새는 양 leak을 빼야 해요.", "water = water + inflow - leak"],
      starter: "cap = int(input())\ninflow = int(input())\nleak = int(input())\nwater = 0\nminute = 0\nwhile water < cap:\n    minute += 1\n    water = water + inflow\n    water = min(water, cap)\n    print(str(minute) + \"분:\", str(water) + \"L\")\nprint(\"가득 찼어요!\", str(minute) + \"분\")",
      solution: "cap = int(input())\ninflow = int(input())\nleak = int(input())\nwater = 0\nminute = 0\nwhile water < cap:\n    minute += 1\n    water = water + inflow - leak\n    water = min(water, cap)\n    print(str(minute) + \"분:\", str(water) + \"L\")\nprint(\"가득 찼어요!\", str(minute) + \"분\")",
      cases: [{ stdin: ["10", "4", "1"], expected: "1분: 3L\n2분: 6L\n3분: 9L\n4분: 10L\n가득 찼어요! 4분" }, { stdin: ["20", "5", "2"], expected: "1분: 3L\n2분: 6L\n3분: 9L\n4분: 12L\n5분: 15L\n6분: 18L\n7분: 20L\n가득 찼어요! 7분" }, { stdin: ["6", "7", "1"], expected: "1분: 6L\n가득 찼어요! 1분" }],
      note: "1분 동안 바뀌는 양 = 들어온 양 - 나간 양"
    },
    {
      id: 'pyp-c5-04', unit: 'c5', kind: 'blank', title: "신호등 상태 바뀌기 빈칸", time: 7,
      lead: "신호등처럼 정해진 \"상태\"가 차례로 바뀌는 것을 상태 기계라고 불러요. 초록(3초) → 노랑(1초) → 빨강(2초) → 다시 초록…처럼요. 사전 next_light에 \"다음 상태\"를, time_of에 \"머무는 시간\"을 적어 두고, 남은 시간이 0이 되면 다음 상태로 넘어가요.",
      task: "빈칸을 채워 초 수 t를 입력받아 1초부터 t초까지 매초 신호등 색을 \"1초: 초록\"처럼 보여 주세요.",
      hints: ["남은 시간이 0이 되면 다음 색으로 바꿔야 해요.", "다음 색은 next_light 사전에 적혀 있어요.", "light = next_light[light]"],
      starter: "next_light = {\"초록\": \"노랑\", \"노랑\": \"빨강\", \"빨강\": \"초록\"}\ntime_of = {\"초록\": 3, \"노랑\": 1, \"빨강\": 2}\nt = int(input())\nlight = \"초록\"\nleft = time_of[light]\nfor sec in range(1, t + 1):\n    print(str(sec) + \"초:\", light)\n    left -= 1\n    if left == 0:\n        light = ___\n        left = time_of[light]",
      solution: "next_light = {\"초록\": \"노랑\", \"노랑\": \"빨강\", \"빨강\": \"초록\"}\ntime_of = {\"초록\": 3, \"노랑\": 1, \"빨강\": 2}\nt = int(input())\nlight = \"초록\"\nleft = time_of[light]\nfor sec in range(1, t + 1):\n    print(str(sec) + \"초:\", light)\n    left -= 1\n    if left == 0:\n        light = next_light[light]\n        left = time_of[light]",
      cases: [{ stdin: ["7"], expected: "1초: 초록\n2초: 초록\n3초: 초록\n4초: 노랑\n5초: 빨강\n6초: 빨강\n7초: 초록" }, { stdin: ["1"], expected: "1초: 초록" }, { stdin: ["13"], expected: "1초: 초록\n2초: 초록\n3초: 초록\n4초: 노랑\n5초: 빨강\n6초: 빨강\n7초: 초록\n8초: 초록\n9초: 초록\n10초: 노랑\n11초: 빨강\n12초: 빨강\n13초: 초록" }],
      note: "상태 기계: 지금 상태 + 다음 상태 표 + 머무는 시간"
    },
    {
      id: 'pyp-c5-05', unit: 'c5', kind: 'blank', title: "엘리베이터 층 이동 빈칸", time: 7,
      lead: "엘리베이터는 한 번에 한 층씩 움직여요. 목표 층보다 아래에 있으면 올라가고(+1), 위에 있으면 내려가요(-1). 목표에 닿을 때까지 while로 반복하고, 움직일 때마다 이동 수를 세요.",
      task: "빈칸을 채워 가야 할 층들을 한 줄에 빈칸으로 띄어 입력받아(1층에서 출발) 도착할 때마다 \"5층 도착\"을 보여 주고, 마지막에 움직인 층 수를 보여 주세요. 5 2 8 을 넣으면 이렇게 나와요.\n5층 도착\n2층 도착\n8층 도착\n모두 13층 이동",
      hints: ["now가 target보다 높으면 내려가야 해요.", "한 층 내려가려면 now에서 1을 빼요.", "now -= 1"],
      starter: "floors = [int(x) for x in input().split()]\nnow = 1\nmoves = 0\nfor target in floors:\n    while now != target:\n        if now < target:\n            now += 1\n        else:\n            now ___ 1\n        moves += 1\n    print(str(now) + \"층 도착\")\nprint(\"모두\", str(moves) + \"층 이동\")",
      solution: "floors = [int(x) for x in input().split()]\nnow = 1\nmoves = 0\nfor target in floors:\n    while now != target:\n        if now < target:\n            now += 1\n        else:\n            now -= 1\n        moves += 1\n    print(str(now) + \"층 도착\")\nprint(\"모두\", str(moves) + \"층 이동\")",
      cases: [{ stdin: ["5 2 8"], expected: "5층 도착\n2층 도착\n8층 도착\n모두 13층 이동" }, { stdin: ["1"], expected: "1층 도착\n모두 0층 이동" }, { stdin: ["10 1 3"], expected: "10층 도착\n1층 도착\n3층 도착\n모두 20층 이동" }],
      note: "목표까지 한 칸씩: while 지금 != 목표 → 올라가거나 내려가기"
    },
    {
      id: 'pyp-c5-06', unit: 'c5', kind: 'blank', title: "줄 서기(은행 창구) 빈칸", time: 7,
      lead: "은행에 창구가 하나 있고 손님들이 문 열자마자 모두 줄을 섰어요. 앞사람 일이 끝나야 다음 사람 차례예요. 그래서 내가 기다리는 시간 = 앞사람들 일 보는 시간의 합이에요. 한 사람씩 지나갈 때마다 기다림(wait)에 그 사람의 시간을 더해 가면 돼요.",
      task: "빈칸을 채워 손님마다 일 보는 데 걸리는 분을 한 줄에 빈칸으로 띄어 입력받아, \"1번 손님: 0분 기다림\"처럼 각자 기다린 시간과 마지막에 \"평균 기다림: 3.7분\"(소수 첫째 자리까지)을 보여 주세요. 3 5 2를 넣으면 0분, 3분, 8분 기다리고 평균은 3.7분이에요.",
      hints: ["다음 손님은 지금 손님이 일 보는 시간만큼 더 기다려요.", "i번 손님이 일 보는 시간은 times[i]예요.", "wait += times[i]"],
      starter: "times = [int(x) for x in input().split()]\nwait = 0\ntotal = 0\nfor i in range(len(times)):\n    print(str(i + 1) + \"번 손님:\", str(wait) + \"분 기다림\")\n    total += wait\n    wait += ___\nprint(\"평균 기다림:\", str(round(total / len(times), 1)) + \"분\")",
      solution: "times = [int(x) for x in input().split()]\nwait = 0\ntotal = 0\nfor i in range(len(times)):\n    print(str(i + 1) + \"번 손님:\", str(wait) + \"분 기다림\")\n    total += wait\n    wait += times[i]\nprint(\"평균 기다림:\", str(round(total / len(times), 1)) + \"분\")",
      cases: [{ stdin: ["3 5 2"], expected: "1번 손님: 0분 기다림\n2번 손님: 3분 기다림\n3번 손님: 8분 기다림\n평균 기다림: 3.7분" }, { stdin: ["4"], expected: "1번 손님: 0분 기다림\n평균 기다림: 0.0분" }, { stdin: ["1 1 1 1"], expected: "1번 손님: 0분 기다림\n2번 손님: 1분 기다림\n3번 손님: 2분 기다림\n4번 손님: 3분 기다림\n평균 기다림: 1.5분" }],
      note: "기다림 = 앞사람들 시간의 누적 합"
    },
    {
      id: 'pyp-c5-07', unit: 'c5', kind: 'write', title: "공 튀기기 높이 짜기", time: 9,
      lead: "공을 떨어뜨리면 바닥에 튕겨서 처음보다 조금 낮게 올라와요. 튀어 오르는 높이가 늘 \"바로 전 높이의 몇 %\"라고 하면, 반복문으로 높이를 계속 줄여 가며 몇 번 튀는지 볼 수 있어요. 높이는 cm 단위 정수로 쓰고 소수점 아래는 버려요.",
      task: "처음 높이(cm)와 튀어 오르는 비율(%)을 한 줄씩 입력받아, 튀어 오른 높이를 \"1번째: 50cm\"처럼 한 줄씩 보여 주세요. 새 높이 = 전 높이 × 비율 ÷ 100(몫)이고, 새 높이가 0이 되면 멈춰요(0cm 줄은 안 써요). 마지막에 \"모두 6번 튀었어요\"를 보여 주세요.\n예) 100, 50 → 50, 25, 12, 6, 3, 1cm 그리고 모두 6번",
      hints: ["h = int(input()), r = int(input()), count = 0 으로 시작해요.", "while True: 안에서 h = h * r // 100 을 하고, h == 0 이면 break 해요.", "0이 아니면 count += 1 하고 print(str(count) + \"번째:\", str(h) + \"cm\"). 반복이 끝나면 print(\"모두\", str(count) + \"번 튀었어요\")"],
      starter: "# 여기에 코드를 써 보세요",
      solution: "h = int(input())\nr = int(input())\ncount = 0\nwhile True:\n    h = h * r // 100\n    if h == 0:\n        break\n    count += 1\n    print(str(count) + \"번째:\", str(h) + \"cm\")\nprint(\"모두\", str(count) + \"번 튀었어요\")",
      cases: [{ stdin: ["100", "50"], expected: "1번째: 50cm\n2번째: 25cm\n3번째: 12cm\n4번째: 6cm\n5번째: 3cm\n6번째: 1cm\n모두 6번 튀었어요" }, { stdin: ["200", "80"], expected: "1번째: 160cm\n2번째: 128cm\n3번째: 102cm\n4번째: 81cm\n5번째: 64cm\n6번째: 51cm\n7번째: 40cm\n8번째: 32cm\n9번째: 25cm\n10번째: 20cm\n11번째: 16cm\n12번째: 12cm\n13번째: 9cm\n14번째: 7cm\n15번째: 5cm\n16번째: 4cm\n17번째: 3cm\n18번째: 2cm\n19번째: 1cm\n모두 19번 튀었어요" }, { stdin: ["10", "5"], expected: "모두 0번 튀었어요" }],
      note: "줄어드는 반복: 값이 0이 되면 멈추게 해야 끝이 나요."
    },
    {
      id: 'pyp-c5-08', unit: 'c5', kind: 'write', title: "동전 던지기 실험(시작값 고정) 짜기", time: 9,
      lead: "동전을 많이 던질수록 앞면이 나오는 비율은 2분의 1(50%)에 가까워져요. 이런 실험을 컴퓨터로 해 볼 수 있어요. random.choice([\"앞\", \"뒤\"])는 둘 중 하나를 무작위로 골라요. random.seed(시작값)으로 고정하면 누가 돌려도 같은 결과가 나와 채점할 수 있어요.",
      task: "시작값과 던질 횟수 n을 한 줄씩 입력받아, random.seed(시작값) 뒤에 random.choice([\"앞\", \"뒤\"])를 n번 해서\n앞: 5번\n뒤: 5번\n앞 비율: 50.0%\n처럼 보여 주세요(시작값 1, 10번일 때). 비율은 앞 횟수 × 100 ÷ n 을 소수 첫째 자리까지 반올림해요.",
      hints: ["import random 을 맨 위에 쓰고, seed = int(input()), n = int(input()) 을 받은 뒤 random.seed(seed)", "for 반복으로 n번 random.choice([\"앞\", \"뒤\"])를 하고 \"앞\"이면 front += 1 해요. 뒤 횟수는 n - front예요.", "print(\"앞 비율:\", str(round(front * 100 / n, 1)) + \"%\")"],
      starter: "# 여기에 코드를 써 보세요",
      solution: "import random\nseed = int(input())\nn = int(input())\nrandom.seed(seed)\nfront = 0\nfor i in range(n):\n    if random.choice([\"앞\", \"뒤\"]) == \"앞\":\n        front += 1\nprint(\"앞:\", str(front) + \"번\")\nprint(\"뒤:\", str(n - front) + \"번\")\nprint(\"앞 비율:\", str(round(front * 100 / n, 1)) + \"%\")",
      cases: [{ stdin: ["1", "10"], expected: "앞: 5번\n뒤: 5번\n앞 비율: 50.0%" }, { stdin: ["42", "1000"], expected: "앞: 486번\n뒤: 514번\n앞 비율: 48.6%" }, { stdin: ["7", "1"], expected: "앞: 0번\n뒤: 1번\n앞 비율: 0.0%" }],
      note: "같은 seed → 같은 무작위 결과, 많이 던질수록 비율은 50%에 가까워져요."
    },
    {
      id: 'pyp-c5-09', unit: 'c5', kind: 'write', title: "전염병 퍼지기(SIR 모형) 단순판", time: 15, challenge: true,
      lead: "SIR 모형은 사람들을 세 무리로 나눠 병이 퍼지는 모습을 흉내 내요. S는 아직 안 걸린 사람, I는 지금 아픈 사람, R은 나은 사람이에요. 하루마다 먼저 두 수를 구해요. ① 새로 걸리는 사람은 S × I × b ÷ (100 × N)의 몫, ② 새로 낫는 사람은 I × g ÷ 100의 몫이에요. 그다음 S에서 새 환자를 빼요. I에는 새 환자를 더하고 나은 사람을 빼요. R에는 나은 사람을 더해요. b는 옮기는 정도(%), g는 낫는 정도(%), N은 전체 인원이에요. ①과 ②는 모두 그날 아침의 값으로 계산해요.",
      task: "전체 N, 처음 환자 수, b, g, 날 수 D를 한 줄에 빈칸으로 띄어 입력받아요. 처음 S는 N - 처음 환자, R은 0이에요. \"0일: S=990 I=10 R=0\"부터 D일까지 하루 한 줄씩 보여 주세요.\n예) 1000 10 50 20 2 →\n0일: S=990 I=10 R=0\n1일: S=986 I=12 R=2\n2일: S=981 I=15 R=4",
      hints: ["N, i0, b, g, D = map(int, input().split()) 로 받고 s = N - i0, i = i0, r = 0 으로 시작해요.", "for day in range(1, D + 1): 안에서 new_i = s * i * b // (100 * N), new_r = i * g // 100 을 먼저 둘 다 계산해요.", "그다음 s -= new_i, i += new_i - new_r, r += new_r 하고 print(str(day) + \"일:\", \"S=\" + str(s), \"I=\" + str(i), \"R=\" + str(r))"],
      starter: "# 여기에 코드를 써 보세요",
      solution: "N, i0, b, g, D = map(int, input().split())\ns = N - i0\ni = i0\nr = 0\nprint(\"0일:\", \"S=\" + str(s), \"I=\" + str(i), \"R=\" + str(r))\nfor day in range(1, D + 1):\n    new_i = s * i * b // (100 * N)\n    new_r = i * g // 100\n    s -= new_i\n    i += new_i - new_r\n    r += new_r\n    print(str(day) + \"일:\", \"S=\" + str(s), \"I=\" + str(i), \"R=\" + str(r))",
      cases: [{ stdin: ["1000 10 50 20 2"], expected: "0일: S=990 I=10 R=0\n1일: S=986 I=12 R=2\n2일: S=981 I=15 R=4" }, { stdin: ["1000 10 50 20 10"], expected: "0일: S=990 I=10 R=0\n1일: S=986 I=12 R=2\n2일: S=981 I=15 R=4\n3일: S=974 I=19 R=7\n4일: S=965 I=25 R=10\n5일: S=953 I=32 R=15\n6일: S=938 I=41 R=21\n7일: S=919 I=52 R=29\n8일: S=896 I=65 R=39\n9일: S=867 I=81 R=52\n10일: S=832 I=100 R=68" }, { stdin: ["500 0 80 10 3"], expected: "0일: S=500 I=0 R=0\n1일: S=500 I=0 R=0\n2일: S=500 I=0 R=0\n3일: S=500 I=0 R=0" }, { stdin: ["100 20 0 50 3"], expected: "0일: S=80 I=20 R=0\n1일: S=80 I=10 R=10\n2일: S=80 I=5 R=15\n3일: S=80 I=3 R=17" }, { stdin: ["200 50 90 100 2"], expected: "0일: S=150 I=50 R=0\n1일: S=117 I=33 R=50\n2일: S=100 I=17 R=83" }, { stdin: ["1000 1 30 10 0"], expected: "0일: S=999 I=1 R=0" }],
      note: "SIR: 안 걸림 → 아픔 → 나음, 하루씩 옮겨 가는 사람 수를 계산해요."
    },
    {
      id: 'pyp-c5-10', unit: 'c5', kind: 'write', title: "몬테카를로로 원주율 어림", time: 15, challenge: true,
      lead: "한 변이 1인 정사각형 안에 점을 아무렇게나 많이 찍으면, 반지름 1인 원의 4분의 1 조각(x² + y² ≤ 1인 부분) 안에 드는 점의 비율은 넓이 비율인 (원주율 ÷ 4)에 가까워져요. 그래서 원주율 ≈ 4 × (안에 든 점 수) ÷ (전체 점 수)예요. 이렇게 무작위로 많이 해 봐서 답을 어림하는 방법을 몬테카를로 방법이라고 해요. random.random()은 0 이상 1 미만의 소수를 무작위로 줘요.",
      task: "시작값과 점의 수 n을 한 줄씩 입력받아 random.seed(시작값) 뒤에 점마다 x = random.random(), y = random.random() 순서로 뽑아요. x*x + y*y <= 1 이면 안에 든 점이에요.\n안에 든 점: 9개\n원주율 어림: 3.6\n처럼 보여 주세요(시작값 1, 점 10개일 때). 원주율 어림은 round(4 * 안 / n, 3)이에요.",
      hints: ["import random, seed와 n을 받고 random.seed(seed), inside = 0", "for 반복 n번: x를 먼저, y를 나중에 뽑아요(순서가 바뀌면 결과가 달라져요). x * x + y * y <= 1 이면 inside += 1", "print(\"안에 든 점:\", str(inside) + \"개\") 다음 print(\"원주율 어림:\", round(4 * inside / n, 3))"],
      starter: "# 여기에 코드를 써 보세요",
      solution: "import random\nseed = int(input())\nn = int(input())\nrandom.seed(seed)\ninside = 0\nfor k in range(n):\n    x = random.random()\n    y = random.random()\n    if x * x + y * y <= 1:\n        inside += 1\nprint(\"안에 든 점:\", str(inside) + \"개\")\nprint(\"원주율 어림:\", round(4 * inside / n, 3))",
      cases: [{ stdin: ["1", "10"], expected: "안에 든 점: 9개\n원주율 어림: 3.6" }, { stdin: ["2", "100"], expected: "안에 든 점: 75개\n원주율 어림: 3.0" }, { stdin: ["42", "1000"], expected: "안에 든 점: 782개\n원주율 어림: 3.128" }, { stdin: ["7", "1"], expected: "안에 든 점: 1개\n원주율 어림: 4.0" }, { stdin: ["3", "20000"], expected: "안에 든 점: 15690개\n원주율 어림: 3.138" }],
      note: "몬테카를로: 무작위로 많이 해 보고 비율로 어림하기 — 점이 많을수록 3.14…에 가까워져요."
    }
  ]
};
export default course;
