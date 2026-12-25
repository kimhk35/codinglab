// C 🚀 도전 실습(C-4, 확인-실습더-시안.html 승인안): 5단원 × 10개 = 50개. 주제·순서는 Python 판(py-plus.js)과 같고 C 답게 다시 썼다.
// 단원마다 follow 1 → change 2 → blank 3 → write 2 → 🔥 도전 2(challenge:true, 검사 사례 5개 이상).
// C 다운 점: 사전·리스트가 없으니 나란한 배열(이름 칸·횟수 칸)과 손가락 번호(head·tail·top)로 자료를 다루고, 문자열은 '\0' 까지 훑는다.
// 글자 다루기는 영어만 쓴다(한글은 한 글자가 여러 바이트라 뒤집거나 하나씩 세면 깨진다). 무작위는 srand(고정값) — 값은 picoc 에서 실제로 돌린 결과.
// picoc 주의: 변수 길이 배열·const·구조체 배열 {{…}} 초기화 금지, 반복 안의 배열 초기화는 다시 0이 안 되니 반복 앞에서 직접 지운다.
// 검사: node tools/check-course.mjs c-plus
const R = String.raw;
const P = (libs, defs, body) => ['stdio', ...libs].map(l => `#include <${l}.h>\n`).join('') + '\n' +
  (defs ? defs + '\n\n' : '') + 'int main() {\n' + body + '\n  return 0;\n}';
// swap: [정답 속 글자, 바꿀 글자] — 정답에서 한 곳만 바꿔 시작 코드를 만든다(빈칸·고치기). 따라하기는 시작 = 정답.
const L = o => {
  const s = { ...o };
  if (o.swap) {
    const [a, b] = o.swap;
    if (!o.solution.includes(a)) throw new Error(o.id + ': 바꿀 곳이 정답에 없음 — ' + a);
    s.starter = o.solution.replace(a, () => b);
    delete s.swap;
  }
  if (o.kind === 'read' || o.kind === 'follow') s.starter = o.solution;
  return s;
};
const W = (libs, defs, say) => P(libs, defs, '  // ' + say + '\n');

const course = {
  lang: 'c', name: 'C', josa: '를', ext: 'c', plus: true,
  units: [
    { id: 'c1', title: '재귀와 나누어 풀기', goal: '큰 문제를 같은 모양의 작은 문제로 나누어 스스로를 부르는 함수로 풀 수 있어요' },
    { id: 'c2', title: '자료 다루기', goal: '정렬·탐색·스택·큐로 배열 속 자료를 빠르고 정확하게 다룰 수 있어요' },
    { id: 'c3', title: '글자 다루기 더', goal: '글자를 한 칸씩 훑어 압축하고 비교하고 세어서 문장 속 정보를 뽑아낼 수 있어요' },
    { id: 'c4', title: '작은 게임', goal: '게임의 규칙을 코드로 옮겨 판정하고 한 칸씩 움직이게 만들 수 있어요' },
    { id: 'c5', title: '시뮬레이션', goal: '시간에 따라 바뀌는 상황을 반복문으로 흉내 내어 결과를 미리 볼 수 있어요' }
  ],
  lessons: [
    // ---------- c1 재귀와 나누어 풀기 ----------
    L({
      id: 'cp-c1-01', unit: 'c1', kind: 'follow', title: '팩토리얼 따라 하기', time: 4,
      lead: '함수 안에서 자기 자신을 다시 부르는 것을 재귀라고 해요. 5! (5 팩토리얼)은 5 × 4 × 3 × 2 × 1 인데, 이것은 5 × 4! 와 같아요. 이렇게 큰 문제를 "조금 작은 같은 문제"로 넘기다가, 가장 작은 경우(1! = 1)에서 멈추면 답이 나와요. 멈추는 곳을 "멈춤 조건"이라고 불러요. C 에서는 함수를 main 보다 위에 만들어 두어야 main 이 부를 수 있어요.',
      task: '예제를 그대로 실행해 1!부터 5!까지 나오는지 확인하세요.\n1! = 1\n2! = 2\n...\n5! = 120',
      hints: ['fact(n)은 n * fact(n - 1)을 돌려줘요.', 'n이 1이 되면 더 부르지 않고 1을 돌려줘요. 이것이 멈춤 조건이에요.', '예제를 그대로 실행하면 완료돼요.'],
      solution: P([], R`int fact(int n) {
  if (n == 1) {
    return 1;
  }
  return n * fact(n - 1);
}`, R`  int i;
  for (i = 1; i <= 5; i++) {
    printf("%d! = %d\n", i, fact(i));
  }`),
      cases: [{ stdin: [], expected: '1! = 1\n2! = 2\n3! = 6\n4! = 24\n5! = 120' }],
      note: '재귀 = 멈춤 조건 + 더 작은 문제로 자기 자신 부르기'
    }),
    L({
      id: 'cp-c1-02', unit: 'c1', kind: 'change', title: '카운트다운 재귀 고치기', time: 6,
      lead: '재귀 함수에서 printf()를 자기 자신을 부르기 "전"에 쓰느냐 "뒤"에 쓰느냐에 따라 순서가 달라져요. 부르기 전에 출력하면 큰 수부터, 부른 뒤에 출력하면 가장 깊이 들어갔다가 돌아오면서 출력하므로 작은 수부터 나와요. 돌려줄 값이 없는 함수는 앞에 void(비어 있음)를 붙여요.',
      task: '수를 입력받아 그 수부터 1까지 거꾸로 센 뒤 "발사!"를 보여 주세요. 3을 넣으면\n3\n2\n1\n발사!\n지금 코드는 순서가 뒤죽박죽이에요. 고쳐 보세요.',
      hints: ['지금은 countdown(n - 1)을 먼저 부르고 나서 n을 출력해요.', '출력을 먼저 하고 그다음에 자기 자신을 불러야 해요.', R`printf("%d\n", n);
countdown(n - 1);  ← 이 순서로 바꿔요.`],
      solution: P([], R`void countdown(int n) {
  if (n == 0) {
    printf("발사!\n");
    return;
  }
  printf("%d\n", n);
  countdown(n - 1);
}`, R`  int n;
  scanf("%d", &n);
  countdown(n);`),
      swap: [R`  printf("%d\n", n);
  countdown(n - 1);`, R`  countdown(n - 1);
  printf("%d\n", n);`],
      cases: [{ stdin: ['3'], expected: '3\n2\n1\n발사!' }, { stdin: ['5'], expected: '5\n4\n3\n2\n1\n발사!' }, { stdin: ['1'], expected: '1\n발사!' }],
      note: '출력을 재귀 호출 앞에 두면 내려가면서, 뒤에 두면 돌아오면서 출력돼요.'
    }),
    L({
      id: 'cp-c1-03', unit: 'c1', kind: 'change', title: '합 구하기 재귀의 멈춤 조건 고치기', time: 6,
      lead: '1부터 n까지의 합은 "n + (1부터 n-1까지의 합)"이에요. 이렇게 계속 줄여 가다 n이 0이 되면 더할 것이 없으니 합은 0이에요. 멈춤 조건에서 돌려주는 값이 틀리면 모든 답이 조금씩 틀어져요.',
      task: '수 n을 입력받아 1부터 n까지의 합을 보여 주세요. 10을 넣으면 55, 1을 넣으면 1이에요. 지금 코드는 답이 1씩 커요. 멈춤 조건을 고쳐 보세요.',
      hints: ['n이 0일 때 1부터 0까지의 합은 얼마일까요? 더할 수가 하나도 없어요.', '멈춤 조건에서 돌려주는 값을 바꿔야 해요.', R`if (n == 0) {
  return 0;
}`],
      solution: P([], R`int total(int n) {
  if (n == 0) {
    return 0;
  }
  return n + total(n - 1);
}`, R`  int n;
  scanf("%d", &n);
  printf("%d\n", total(n));`),
      swap: ['if (n == 0) {\n    return 0;', 'if (n == 0) {\n    return 1;'],
      cases: [{ stdin: ['10'], expected: '55' }, { stdin: ['1'], expected: '1' }, { stdin: ['100'], expected: '5050' }],
      note: '멈춤 조건의 값이 틀리면 그 실수가 모든 답에 그대로 더해져요.'
    }),
    L({
      id: 'cp-c1-04', unit: 'c1', kind: 'blank', title: '피보나치 재귀 빈칸', time: 6,
      lead: '피보나치 수는 1, 1, 2, 3, 5, 8, 13, …처럼 앞의 두 수를 더해 다음 수를 만들어요. 그래서 n번째 수 = (n-1번째 수) + (n-2번째 수)예요. 첫째와 둘째는 1로 정해 두고 멈춰요.',
      task: '빈칸을 채워 n번째 피보나치 수를 보여 주세요. 7을 넣으면 13, 10을 넣으면 55예요.',
      hints: ['n번째 수는 바로 앞의 두 수를 더한 값이에요.', '하나는 fib(n - 1)로 이미 적혀 있어요.', 'return fib(n - 1) + fib(n - 2);'],
      solution: P([], R`int fib(int n) {
  if (n <= 2) {
    return 1;
  }
  return fib(n - 1) + fib(n - 2);
}`, R`  int n;
  scanf("%d", &n);
  printf("%d\n", fib(n));`),
      swap: ['fib(n - 2)', '___'],
      cases: [{ stdin: ['7'], expected: '13' }, { stdin: ['1'], expected: '1' }, { stdin: ['10'], expected: '55' }, { stdin: ['2'], expected: '1' }],
      note: '피보나치: fib(n) = fib(n-1) + fib(n-2), 처음 두 개는 1'
    }),
    L({
      id: 'cp-c1-05', unit: 'c1', kind: 'blank', title: '거듭제곱 재귀 빈칸', time: 6,
      lead: '2의 10제곱은 2를 10번 곱한 수예요. C 에는 거듭제곱 기호가 없으니 직접 만들어 봐요. a의 b제곱 = a × (a의 b-1제곱)이라고 나누어 생각하면 재귀로 쓸 수 있어요. b가 0이 되면 어떤 수든 0제곱은 1이라서 거기서 멈춰요.',
      task: '빈칸을 채워 a와 b를 입력받아 a의 b제곱을 보여 주세요. 2와 10을 넣으면 1024, 3과 0을 넣으면 1이에요.',
      hints: ['b가 0일 때 돌려줄 값이 빈칸이에요.', '어떤 수든 0제곱은 1이에요. 0이 아니에요!', 'return 1;'],
      solution: P([], R`int power(int a, int b) {
  if (b == 0) {
    return 1;
  }
  return a * power(a, b - 1);
}`, R`  int a, b;
  scanf("%d %d", &a, &b);
  printf("%d\n", power(a, b));`),
      swap: ['return 1;', 'return ___;'],
      cases: [{ stdin: ['2', '10'], expected: '1024' }, { stdin: ['3', '0'], expected: '1' }, { stdin: ['5', '3'], expected: '125' }],
      note: '곱하기를 쌓을 때 멈춤 값은 1, 더하기를 쌓을 때 멈춤 값은 0'
    }),
    L({
      id: 'cp-c1-06', unit: 'c1', kind: 'blank', title: '자릿수 합 빈칸', time: 6,
      lead: '1234의 자릿수 합은 1 + 2 + 3 + 4 = 10이에요. 맨 끝 자리는 n % 10(10으로 나눈 나머지)으로 얻고, 그 자리를 떼어 낸 수는 n / 10 이에요. C 에서 정수끼리 나누면 소수점 아래가 버려져 몫만 남거든요. 한 자리 수가 되면 그 수가 곧 자릿수 합이니 멈춰요.',
      task: '빈칸을 채워 수를 입력받아 자릿수 합을 보여 주세요. 1234를 넣으면 10, 9999를 넣으면 36이에요.',
      hints: ['끝 자리를 뗀 나머지 수를 다시 함수에 넘겨야 해요.', '1234에서 끝 자리 4를 떼면 123이에요. 10으로 나눈 몫이죠.', 'return n % 10 + digitSum(n / 10);'],
      solution: P([], R`int digitSum(int n) {
  if (n < 10) {
    return n;
  }
  return n % 10 + digitSum(n / 10);
}`, R`  int n;
  scanf("%d", &n);
  printf("%d\n", digitSum(n));`),
      swap: ['digitSum(n / 10)', 'digitSum(___)'],
      cases: [{ stdin: ['1234'], expected: '10' }, { stdin: ['7'], expected: '7' }, { stdin: ['9999'], expected: '36' }, { stdin: ['1000'], expected: '1' }],
      note: 'n % 10 끝 자리 · n / 10 끝 자리를 뗀 수(정수 나눗셈)'
    }),
    L({
      id: 'cp-c1-07', unit: 'c1', kind: 'write', title: '문자열 뒤집기 재귀 짜기', time: 8,
      lead: '"hello"를 거꾸로 보여 주려면, 첫 글자 h 는 맨 나중에 보여 주면 돼요. 그러니 "나머지(ello)를 먼저 거꾸로 보여 주고, 그다음 첫 글자를 보여 주기"로 나누어 생각해요. 함수 rev(s, i)가 i번 칸부터 끝까지를 거꾸로 보여 준다고 하면, rev(s, i + 1)을 먼저 부르고 s[i]를 찍으면 돼요. 문자열 끝 표시 \'\\0\'에 닿으면 보여 줄 것이 없으니 멈춰요.',
      task: '영어 단어를 입력받아 거꾸로 뒤집어 보여 주세요. 재귀 함수 void rev(char s[], int i)를 만들어 써 보세요. hello를 넣으면 olleh, a를 넣으면 a예요.',
      hints: [R`멈춤 조건: s[i] == '\0' 이면 그냥 return 해요.`, R`rev(s, i + 1); 을 먼저 부르고, 그다음 printf("%c", s[i]); 로 i번 글자를 찍어요.`, R`void rev(char s[], int i) {
  if (s[i] == '\0') {
    return;
  }
  rev(s, i + 1);
  printf("%c", s[i]);
}
main 에서는 char w[100]; scanf("%s", w); rev(w, 0); printf("\n");`],
      starter: W([], '// 여기에 rev 함수를 만드세요', '단어를 입력받아 rev 로 거꾸로 보여 주세요'),
      solution: P([], R`void rev(char s[], int i) {
  if (s[i] == '\0') {
    return;
  }
  rev(s, i + 1);
  printf("%c", s[i]);
}`, R`  char w[100];
  scanf("%s", w);
  rev(w, 0);
  printf("\n");`),
      cases: [{ stdin: ['hello'], expected: 'olleh' }, { stdin: ['a'], expected: 'a' }, { stdin: ['racecar1'], expected: '1racecar' }, { stdin: ['Coding'], expected: 'gnidoC' }],
      note: '뒤집기 = (나머지를 먼저 거꾸로) + 첫 글자'
    }),
    L({
      id: 'cp-c1-08', unit: 'c1', kind: 'write', title: '최대공약수(유클리드) 재귀 짜기', time: 8,
      lead: '두 수의 최대공약수는 두 수를 모두 나누어떨어지게 하는 가장 큰 수예요. 유클리드라는 옛 수학자는 "a와 b의 최대공약수 = b와 (a를 b로 나눈 나머지)의 최대공약수"라는 사실을 찾았어요. 나머지가 0이 되면 그때의 a가 답이에요.',
      task: '두 수를 입력받아 최대공약수를 보여 주세요. 12와 18을 넣으면 6, 17과 5를 넣으면 1이에요. 재귀 함수 int gcd(int a, int b)를 만들어 써 보세요.',
      hints: ['함수 gcd(a, b)를 main 위에 만들어요. b가 0이면 a를 돌려줘요.', '아니면 gcd(b, a % b)를 돌려줘요.', R`int gcd(int a, int b) {
  if (b == 0) {
    return a;
  }
  return gcd(b, a % b);
}`],
      starter: W([], '// 여기에 gcd 함수를 만드세요', '두 수를 입력받아 최대공약수를 보여 주세요'),
      solution: P([], R`int gcd(int a, int b) {
  if (b == 0) {
    return a;
  }
  return gcd(b, a % b);
}`, R`  int a, b;
  scanf("%d %d", &a, &b);
  printf("%d\n", gcd(a, b));`),
      cases: [{ stdin: ['12', '18'], expected: '6' }, { stdin: ['17', '5'], expected: '1' }, { stdin: ['100', '75'], expected: '25' }, { stdin: ['7', '7'], expected: '7' }],
      note: '유클리드 호제법: gcd(a, b) = gcd(b, a % b), b가 0이면 a'
    }),
    L({
      id: 'cp-c1-09', unit: 'c1', kind: 'write', title: '하노이 탑 옮기는 순서', time: 15, challenge: true,
      lead: '하노이 탑은 A 기둥에 쌓인 원판을 C 기둥으로 모두 옮기는 놀이예요. 한 번에 한 장만 옮기고, 큰 원판을 작은 원판 위에 올리면 안 돼요. 비결은 나누어 생각하기예요. n장을 옮기려면 ① 위의 n-1장을 B로 치우고 ② 가장 큰 원판을 C로 옮기고 ③ B의 n-1장을 C로 옮기면 돼요. ①과 ③은 같은 문제의 작은 판이라 재귀로 풀려요. 기둥 이름은 글자 하나라서 char 로 넘기고 %c 로 찍어요.',
      task: '원판 수 n을 입력받아 옮기는 순서를 한 줄에 하나씩 "A → C"처럼 보여 주고, 마지막 줄에 "모두 7번"처럼 옮긴 횟수를 보여 주세요. 2를 넣으면\nA → B\nA → C\nB → C\n모두 3번\n0을 넣으면 옮길 것이 없으니 "모두 0번"만 나와요.',
      hints: ['함수 int hanoi(int n, char from, char via, char to)를 만들고, n이 0이면 0을 돌려주며 멈춰요.', R`순서: hanoi(n - 1, from, to, via) → printf("%c → %c\n", from, to) → hanoi(n - 1, via, from, to)`, R`옮긴 횟수는 함수가 돌려주게 해요.
x = hanoi(n - 1, from, to, via);
printf("%c → %c\n", from, to);
y = hanoi(n - 1, via, from, to);
return x + 1 + y;
main 에서는 printf("모두 %d번\n", hanoi(n, 'A', 'B', 'C'));`],
      starter: W([], '// 여기에 hanoi 함수를 만드세요', '원판 수를 입력받아 옮기는 순서와 횟수를 보여 주세요'),
      solution: P([], R`int hanoi(int n, char from, char via, char to) {
  int x, y;
  if (n == 0) {
    return 0;
  }
  x = hanoi(n - 1, from, to, via);
  printf("%c → %c\n", from, to);
  y = hanoi(n - 1, via, from, to);
  return x + 1 + y;
}`, R`  int n;
  scanf("%d", &n);
  printf("모두 %d번\n", hanoi(n, 'A', 'B', 'C'));`),
      cases: [{ stdin: ['2'], expected: 'A → B\nA → C\nB → C\n모두 3번' }, { stdin: ['1'], expected: 'A → C\n모두 1번' }, { stdin: ['0'], expected: '모두 0번' }, { stdin: ['3'], expected: 'A → C\nA → B\nC → B\nA → C\nB → A\nB → C\nA → C\n모두 7번' }, { stdin: ['4'], expected: 'A → B\nA → C\nB → C\nA → B\nC → A\nC → B\nA → B\nA → C\nB → C\nB → A\nC → A\nB → C\nA → B\nA → C\nB → C\n모두 15번' }],
      note: 'n장 옮기기 = n-1장 치우기 + 큰 것 하나 + n-1장 다시 옮기기 → 모두 2의 n제곱 빼기 1번'
    }),
    L({
      id: 'cp-c1-10', unit: 'c1', kind: 'write', title: '1~n 으로 만드는 모든 순서(순열)', time: 15, challenge: true,
      lead: '1, 2, 3을 한 줄로 세우는 방법은 123, 132, 213, 231, 312, 321 모두 6가지예요. 이렇게 순서를 바꿔 세운 것을 순열이라고 해요. 재귀로 생각하면 쉬워요. 칸을 앞에서부터 하나씩 채우는데, depth번 칸에 아직 안 쓴 수를 하나 놓고 다음 칸(depth + 1)을 채우러 자기 자신을 불러요. 돌아오면 그 수를 "안 씀"으로 되돌려 다른 수를 놓아 봐요. 칸이 n개 다 차면 하나 완성! 여러 함수가 함께 쓰는 배열은 main 바깥(맨 위)에 만들어 둬요.',
      task: '수 n(1~6)을 입력받아 1부터 n까지로 만드는 모든 순서를 작은 것부터 한 줄에 하나씩 빈칸으로 띄어 보여 주고, 마지막 줄에 "모두 6개"처럼 개수를 보여 주세요. 3을 넣으면\n1 2 3\n1 3 2\n2 1 3\n2 3 1\n3 1 2\n3 2 1\n모두 6개',
      hints: ['맨 위에 int n, count; int cur[10], used[10]; 을 만들어요. cur는 지금 세운 줄, used[i]는 i를 이미 썼으면 1이에요.', 'void make(int depth)에서 depth == n 이면 cur를 찍고 count++ 하고 return. 아니면 i = 1 ~ n 중 used[i]가 0인 것만 used[i] = 1; cur[depth] = i; make(depth + 1); used[i] = 0;', R`main 에서는 scanf("%d", &n); 다음 used 를 모두 0으로 지우고 count = 0; make(0); printf("모두 %d개\n", count);`],
      starter: W([], '// 여기에 함께 쓰는 배열과 make 함수를 만드세요', '수 n 을 입력받아 모든 순서와 개수를 보여 주세요'),
      solution: P([], R`int n, count;
int cur[10], used[10];

void make(int depth) {
  int i;
  if (depth == n) {
    for (i = 0; i < n; i++) {
      printf("%d ", cur[i]);
    }
    printf("\n");
    count++;
    return;
  }
  for (i = 1; i <= n; i++) {
    if (used[i] == 0) {
      used[i] = 1;
      cur[depth] = i;
      make(depth + 1);
      used[i] = 0;
    }
  }
}`, R`  int i;
  scanf("%d", &n);
  for (i = 0; i < 10; i++) {
    used[i] = 0;
  }
  count = 0;
  make(0);
  printf("모두 %d개\n", count);`),
      cases: [{ stdin: ['3'], expected: '1 2 3\n1 3 2\n2 1 3\n2 3 1\n3 1 2\n3 2 1\n모두 6개' }, { stdin: ['1'], expected: '1\n모두 1개' }, { stdin: ['2'], expected: '1 2\n2 1\n모두 2개' }, { stdin: ['4'], expected: '1 2 3 4\n1 2 4 3\n1 3 2 4\n1 3 4 2\n1 4 2 3\n1 4 3 2\n2 1 3 4\n2 1 4 3\n2 3 1 4\n2 3 4 1\n2 4 1 3\n2 4 3 1\n3 1 2 4\n3 1 4 2\n3 2 1 4\n3 2 4 1\n3 4 1 2\n3 4 2 1\n4 1 2 3\n4 1 3 2\n4 2 1 3\n4 2 3 1\n4 3 1 2\n4 3 2 1\n모두 24개' }, { stdin: ['5'], expected: '1 2 3 4 5\n1 2 3 5 4\n1 2 4 3 5\n1 2 4 5 3\n1 2 5 3 4\n1 2 5 4 3\n1 3 2 4 5\n1 3 2 5 4\n1 3 4 2 5\n1 3 4 5 2\n1 3 5 2 4\n1 3 5 4 2\n1 4 2 3 5\n1 4 2 5 3\n1 4 3 2 5\n1 4 3 5 2\n1 4 5 2 3\n1 4 5 3 2\n1 5 2 3 4\n1 5 2 4 3\n1 5 3 2 4\n1 5 3 4 2\n1 5 4 2 3\n1 5 4 3 2\n2 1 3 4 5\n2 1 3 5 4\n2 1 4 3 5\n2 1 4 5 3\n2 1 5 3 4\n2 1 5 4 3\n2 3 1 4 5\n2 3 1 5 4\n2 3 4 1 5\n2 3 4 5 1\n2 3 5 1 4\n2 3 5 4 1\n2 4 1 3 5\n2 4 1 5 3\n2 4 3 1 5\n2 4 3 5 1\n2 4 5 1 3\n2 4 5 3 1\n2 5 1 3 4\n2 5 1 4 3\n2 5 3 1 4\n2 5 3 4 1\n2 5 4 1 3\n2 5 4 3 1\n3 1 2 4 5\n3 1 2 5 4\n3 1 4 2 5\n3 1 4 5 2\n3 1 5 2 4\n3 1 5 4 2\n3 2 1 4 5\n3 2 1 5 4\n3 2 4 1 5\n3 2 4 5 1\n3 2 5 1 4\n3 2 5 4 1\n3 4 1 2 5\n3 4 1 5 2\n3 4 2 1 5\n3 4 2 5 1\n3 4 5 1 2\n3 4 5 2 1\n3 5 1 2 4\n3 5 1 4 2\n3 5 2 1 4\n3 5 2 4 1\n3 5 4 1 2\n3 5 4 2 1\n4 1 2 3 5\n4 1 2 5 3\n4 1 3 2 5\n4 1 3 5 2\n4 1 5 2 3\n4 1 5 3 2\n4 2 1 3 5\n4 2 1 5 3\n4 2 3 1 5\n4 2 3 5 1\n4 2 5 1 3\n4 2 5 3 1\n4 3 1 2 5\n4 3 1 5 2\n4 3 2 1 5\n4 3 2 5 1\n4 3 5 1 2\n4 3 5 2 1\n4 5 1 2 3\n4 5 1 3 2\n4 5 2 1 3\n4 5 2 3 1\n4 5 3 1 2\n4 5 3 2 1\n5 1 2 3 4\n5 1 2 4 3\n5 1 3 2 4\n5 1 3 4 2\n5 1 4 2 3\n5 1 4 3 2\n5 2 1 3 4\n5 2 1 4 3\n5 2 3 1 4\n5 2 3 4 1\n5 2 4 1 3\n5 2 4 3 1\n5 3 1 2 4\n5 3 1 4 2\n5 3 2 1 4\n5 3 2 4 1\n5 3 4 1 2\n5 3 4 2 1\n5 4 1 2 3\n5 4 1 3 2\n5 4 2 1 3\n5 4 2 3 1\n5 4 3 1 2\n5 4 3 2 1\n모두 120개' }],
      note: '순열 = 빈칸 하나에 안 쓴 수 놓기 + 나머지 칸은 재귀 + 돌아오면 되돌리기 → n개면 n! 가지'
    }),
    // ---------- c2 자료 다루기 ----------
    L({
      id: 'cp-c2-01', unit: 'c2', kind: 'follow', title: '선택 정렬 따라 하기', time: 4,
      lead: '선택 정렬은 "남은 것 중 가장 작은 것을 골라 맨 앞으로 보내기"를 되풀이하는 정렬이에요. 첫 번째 칸에는 전체에서 가장 작은 값, 두 번째 칸에는 나머지에서 가장 작은 값…을 차례로 놓아요. C 에서 두 칸을 맞바꿀 때는 임시 상자 t 에 한쪽을 잠깐 맡겨 두고 바꿔요.',
      task: '예제를 그대로 실행해, 한 바퀴 돌 때마다 앞쪽부터 작은 수가 자리 잡는 모습을 확인하세요.\n1번째: 1 2 9 5 7\n…\n5번째: 1 2 5 7 9',
      hints: ['small은 지금까지 찾은 가장 작은 값의 자리(번호)예요.', '안쪽 반복이 끝나면 i번 칸과 small번 칸을 t 를 거쳐 맞바꿔요.', '예제를 그대로 실행하면 완료돼요.'],
      solution: P([], '', R`  int a[5] = {5, 2, 9, 1, 7};
  int n = 5, i, j, k, small, t;
  for (i = 0; i < n; i++) {
    small = i;
    for (j = i + 1; j < n; j++) {
      if (a[j] < a[small]) {
        small = j;
      }
    }
    t = a[i];
    a[i] = a[small];
    a[small] = t;
    printf("%d번째:", i + 1);
    for (k = 0; k < n; k++) {
      printf(" %d", a[k]);
    }
    printf("\n");
  }`),
      cases: [{ stdin: [], expected: '1번째: 1 2 9 5 7\n2번째: 1 2 9 5 7\n3번째: 1 2 5 9 7\n4번째: 1 2 5 7 9\n5번째: 1 2 5 7 9' }],
      note: '선택 정렬: 남은 것 중 가장 작은 것을 골라 앞으로'
    }),
    L({
      id: 'cp-c2-02', unit: 'c2', kind: 'change', title: '버블 정렬 맞바꾸기 고치기', time: 6,
      lead: '버블 정렬은 바로 옆 두 수를 비교해 앞이 더 크면 자리를 바꾸는 일을 되풀이해요. 큰 수가 거품처럼 뒤로 떠올라 간다고 버블 정렬이에요. 그런데 두 값을 바꿀 때 a[j] = a[j + 1]; 을 먼저 하면 원래 a[j] 값이 지워져 버려요. 컵 두 개의 음료를 바꿀 때 빈 컵이 하나 더 필요한 것처럼, 임시 상자 t 에 먼저 맡겨 두어야 해요.',
      task: '첫 줄에 수의 개수 n, 다음 줄에 수 n개를 입력받아 작은 수부터 정렬해 보여 주세요. 4와 5 3 8 1을 넣으면 1 3 5 8이에요. 지금 코드는 바꾸는 부분이 잘못돼 같은 수가 여러 번 나와요. 임시 상자 t 를 써서 고쳐 보세요.',
      hints: ['a[j] = a[j + 1]; 을 하는 순간 원래 a[j] 값이 사라져요.', '먼저 t = a[j]; 로 맡겨 두고, a[j] = a[j + 1]; 한 뒤, 맡겨 둔 값을 a[j + 1]에 넣어요.', R`t = a[j];
a[j] = a[j + 1];
a[j + 1] = t;`],
      solution: P([], '', R`  int a[100], n, i, j, t;
  scanf("%d", &n);
  for (i = 0; i < n; i++) {
    scanf("%d", &a[i]);
  }
  for (i = 0; i < n - 1; i++) {
    for (j = 0; j < n - 1 - i; j++) {
      if (a[j] > a[j + 1]) {
        t = a[j];
        a[j] = a[j + 1];
        a[j + 1] = t;
      }
    }
  }
  for (i = 0; i < n; i++) {
    printf("%d ", a[i]);
  }
  printf("\n");`),
      swap: ['        t = a[j];\n        a[j] = a[j + 1];\n        a[j + 1] = t;', '        a[j] = a[j + 1];\n        a[j + 1] = a[j];'],
      cases: [{ stdin: ['4', '5 3 8 1'], expected: '1 3 5 8' }, { stdin: ['5', '9 7 5 3 1'], expected: '1 3 5 7 9' }, { stdin: ['1', '4'], expected: '4' }],
      note: '맞바꾸기는 임시 상자로: t = a; a = b; b = t;'
    }),
    L({
      id: 'cp-c2-03', unit: 'c2', kind: 'change', title: '내림차순으로 바꾸기', time: 5,
      lead: '작은 수부터 늘어놓는 것을 오름차순, 큰 수부터 늘어놓는 것을 내림차순이라고 해요. 버블 정렬에서는 "언제 자리를 바꿀지" 정하는 비교 기호 하나만 바꾸면 순서가 뒤집혀요.',
      task: '첫 줄에 점수 개수, 다음 줄에 점수들을 입력받아 큰 점수부터 보여 주세요. 70 95 80을 넣으면 95 80 70이에요. 지금 코드는 작은 것부터 늘어놓아요. 비교 기호를 고쳐 보세요.',
      hints: ['지금은 앞의 수가 더 클 때 바꿔서 큰 수가 뒤로 가요.', '앞의 수가 더 작을 때 바꾸면 작은 수가 뒤로 가요.', 'if (a[j] < a[j + 1]) {'],
      solution: P([], '', R`  int a[100], n, i, j, t;
  scanf("%d", &n);
  for (i = 0; i < n; i++) {
    scanf("%d", &a[i]);
  }
  for (i = 0; i < n - 1; i++) {
    for (j = 0; j < n - 1 - i; j++) {
      if (a[j] < a[j + 1]) {
        t = a[j];
        a[j] = a[j + 1];
        a[j + 1] = t;
      }
    }
  }
  for (i = 0; i < n; i++) {
    printf("%d ", a[i]);
  }
  printf("\n");`),
      swap: ['a[j] < a[j + 1]', 'a[j] > a[j + 1]'],
      cases: [{ stdin: ['3', '70 95 80'], expected: '95 80 70' }, { stdin: ['5', '1 2 3 4 5'], expected: '5 4 3 2 1' }, { stdin: ['3', '60 60 100'], expected: '100 60 60' }],
      note: '비교 기호 > 를 < 로 바꾸면 오름차순 ↔ 내림차순'
    }),
    L({
      id: 'cp-c2-04', unit: 'c2', kind: 'blank', title: '삽입 정렬 빈칸', time: 7,
      lead: '삽입 정렬은 카드를 손에 쥐고 정리하는 방법과 같아요. 새 카드(key)를 하나 집어, 그보다 큰 카드들을 한 칸씩 오른쪽으로 밀고, 생긴 빈자리에 끼워 넣어요. 밀기가 끝났을 때 j는 key보다 작거나 같은 카드의 자리이므로, 그 바로 오른쪽이 빈자리예요. while 조건의 j >= 0 을 먼저 쓰면, j가 -1일 때 없는 칸 a[-1]을 보지 않고 멈춰요.',
      task: '빈칸을 채워 개수와 수들을 입력받아 작은 것부터 정렬해 보여 주세요. 6과 5 2 4 6 1 3을 넣으면 1 2 3 4 5 6이에요.',
      hints: ['while 반복이 끝나면 j는 key를 넣을 자리의 바로 왼쪽을 가리켜요.', 'j가 -1까지 내려갔다면 key는 맨 앞(0번)에 들어가야 해요.', 'a[j + 1] = key;'],
      solution: P([], '', R`  int a[100], n, i, j, key;
  scanf("%d", &n);
  for (i = 0; i < n; i++) {
    scanf("%d", &a[i]);
  }
  for (i = 1; i < n; i++) {
    key = a[i];
    j = i - 1;
    while (j >= 0 && a[j] > key) {
      a[j + 1] = a[j];
      j--;
    }
    a[j + 1] = key;
  }
  for (i = 0; i < n; i++) {
    printf("%d ", a[i]);
  }
  printf("\n");`),
      swap: ['a[j + 1] = key', 'a[___] = key'],
      cases: [{ stdin: ['6', '5 2 4 6 1 3'], expected: '1 2 3 4 5 6' }, { stdin: ['3', '3 2 1'], expected: '1 2 3' }, { stdin: ['4', '1 1 2 1'], expected: '1 1 1 2' }],
      note: '삽입 정렬: 큰 것들을 밀고 빈자리에 끼워 넣기'
    }),
    L({
      id: 'cp-c2-05', unit: 'c2', kind: 'blank', title: '이진 탐색 빈칸', time: 7,
      lead: '정렬된 배열에서는 가운데 값과 비교해 찾는 범위를 절반씩 줄일 수 있어요. 이것을 이진 탐색이라고 해요. 찾는 값이 가운데보다 크면 오른쪽 절반만, 작으면 왼쪽 절반만 남겨요. 1000개짜리 배열도 열 번쯤이면 찾아요! (lo + hi) / 2 는 정수 나눗셈이라 가운데 칸 번호가 딱 나와요.',
      task: '빈칸을 채워 수를 입력받아 배열에서 몇 번째에 있는지 보여 주세요. 42를 넣으면 "6번째에 있어요", 50을 넣으면 "없어요"예요.',
      hints: ['a[mid]가 target보다 작으면 답은 mid보다 오른쪽에 있어요.', '그러면 찾는 범위의 왼쪽 끝 lo를 mid 바로 다음 칸으로 옮겨요.', 'lo = mid + 1;'],
      solution: P([], '', R`  int a[10] = {3, 8, 15, 21, 30, 42, 57, 66, 79, 90};
  int target, lo = 0, hi = 9, mid, found = -1;
  scanf("%d", &target);
  while (lo <= hi) {
    mid = (lo + hi) / 2;
    if (a[mid] == target) {
      found = mid;
      break;
    } else if (a[mid] < target) {
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  if (found == -1) {
    printf("없어요\n");
  } else {
    printf("%d번째에 있어요\n", found + 1);
  }`),
      swap: ['lo = mid + 1', 'lo = ___'],
      cases: [{ stdin: ['42'], expected: '6번째에 있어요' }, { stdin: ['3'], expected: '1번째에 있어요' }, { stdin: ['90'], expected: '10번째에 있어요' }, { stdin: ['50'], expected: '없어요' }],
      note: '이진 탐색: 가운데와 비교해 범위를 절반씩 줄이기(정렬된 배열에서만!)'
    }),
    L({
      id: 'cp-c2-06', unit: 'c2', kind: 'blank', title: '스택으로 괄호 짝 검사 빈칸', time: 8,
      lead: '스택은 접시 쌓기처럼 마지막에 넣은 것을 먼저 꺼내는 자료예요. C 에서는 배열 st 와 "몇 장 쌓였나"를 세는 top 으로 만들어요. 쌓을 때는 st[top] 에 넣고 top++, 꺼낼 때는 top-- 해요. 그러니 맨 위 접시는 st[top - 1] 이에요. 여는 괄호 ( [ 를 만나면 쌓고, 닫는 괄호를 만나면 맨 위가 짝이 맞는 여는 괄호인지 보고 꺼내요. 꺼낼 것이 없거나, 짝이 다르거나, 끝났는데 남아 있으면 짝이 안 맞아요.',
      task: '빈칸을 채워 빈칸 없는 식을 입력받아 괄호 짝이 맞는지 보여 주세요. (()[])는 "짝이 맞아요", ([)]는 "짝이 안 맞아요"예요.',
      hints: ['닫는 괄호를 만나면 스택의 맨 위 칸과 비교해야 해요.', '쌓인 개수가 top 이니, 맨 위 칸의 번호는 그보다 하나 작아요.', 'st[top - 1] != want'],
      solution: P([], '', R`  char s[100], st[100], want;
  int i, top = 0, ok = 1;
  scanf("%s", s);
  for (i = 0; s[i] != '\0'; i++) {
    if (s[i] == '(' || s[i] == '[') {
      st[top] = s[i];
      top++;
    } else if (s[i] == ')' || s[i] == ']') {
      if (s[i] == ')') {
        want = '(';
      } else {
        want = '[';
      }
      if (top == 0 || st[top - 1] != want) {
        ok = 0;
        break;
      }
      top--;
    }
  }
  if (ok && top == 0) {
    printf("짝이 맞아요\n");
  } else {
    printf("짝이 안 맞아요\n");
  }`),
      swap: ['st[top - 1] != want', 'st[___] != want'],
      cases: [{ stdin: ['(()[])'], expected: '짝이 맞아요' }, { stdin: ['(()'], expected: '짝이 안 맞아요' }, { stdin: ['([)]'], expected: '짝이 안 맞아요' }, { stdin: ['[(1+2)*3]-(4)'], expected: '짝이 맞아요' }, { stdin: ['())('], expected: '짝이 안 맞아요' }],
      note: '스택: st[top] = c; top++; 로 쌓고 top-- 로 꺼내요. 맨 위 = st[top - 1]'
    }),
    L({
      id: 'cp-c2-07', unit: 'c2', kind: 'write', title: '큐로 줄 서기 짜기', time: 9,
      lead: '큐는 매표소 줄처럼 먼저 온 사람이 먼저 나가는 자료예요. C 에서는 이름을 담을 2차원 글자 배열 q 와 손가락 두 개로 만들어요. head 는 맨 앞 사람의 칸, tail 은 다음에 설 사람이 들어갈 칸이에요. 줄을 서면 q[tail]에 넣고 tail++, 입장하면 q[head]를 보여 주고 head++ 해요. head == tail 이면 줄이 빈 거예요.',
      task: '첫 줄에 명령 수 n, 다음 n줄에 명령을 입력받아요. "+ 이름"은 그 사람이 줄 맨 뒤에 서고, "-"는 맨 앞 사람이 입장해 "이름 입장"을 보여 줘요. 줄이 비었는데 "-"가 오면 "줄이 비었어요"를 보여 줘요. 끝나면 "남은 줄: 지아 하준"처럼 남은 사람을, 아무도 없으면 "남은 줄: 없음"을 보여 주세요.\n예) 4, + 민수, + 지아, -, + 하준 → "민수 입장", "남은 줄: 지아 하준"',
      hints: ['char q[20][20], cmd[5]; int head = 0, tail = 0; 을 만들고 명령마다 scanf("%s", cmd); 로 기호를 받아요.', R`cmd[0] == '+' 이면 scanf("%s", q[tail]); tail++; 아니면 head < tail 인지 먼저 확인하고 printf("%s 입장\n", q[head]); head++;`, R`마지막에 head == tail 이면 "남은 줄: 없음", 아니면 printf("남은 줄:"); 다음 head부터 tail 앞까지 printf(" %s", q[k]); 하고 줄을 바꿔요.`],
      starter: W([], '', '명령을 받아 줄 서기를 흉내 내 보세요'),
      solution: P([], '', R`  char q[20][20], cmd[5];
  int n, k, head = 0, tail = 0;
  scanf("%d", &n);
  for (k = 0; k < n; k++) {
    scanf("%s", cmd);
    if (cmd[0] == '+') {
      scanf("%s", q[tail]);
      tail++;
    } else if (head < tail) {
      printf("%s 입장\n", q[head]);
      head++;
    } else {
      printf("줄이 비었어요\n");
    }
  }
  if (head == tail) {
    printf("남은 줄: 없음\n");
  } else {
    printf("남은 줄:");
    for (k = head; k < tail; k++) {
      printf(" %s", q[k]);
    }
    printf("\n");
  }`),
      cases: [{ stdin: ['4', '+ 민수', '+ 지아', '-', '+ 하준'], expected: '민수 입장\n남은 줄: 지아 하준' }, { stdin: ['5', '-', '+ 서연', '+ 도윤', '-', '-'], expected: '줄이 비었어요\n서연 입장\n도윤 입장\n남은 줄: 없음' }, { stdin: ['3', '+ 가', '+ 나', '+ 다'], expected: '남은 줄: 가 나 다' }],
      note: '큐: tail 로 넣고 head 로 꺼내요. 먼저 들어온 것이 먼저 나가요.'
    }),
    L({
      id: 'cp-c2-08', unit: 'c2', kind: 'write', title: '빈도 세서 많은 순 짜기', time: 10,
      lead: 'C 에는 "단어: 횟수"를 한꺼번에 담는 사전이 없어요. 대신 나란한 배열 두 개를 써요. word[k]에 k번째로 나온 새 단어를, cnt[k]에 그 단어가 나온 횟수를 적어요. 단어가 오면 앞에서부터 strcmp 로 같은 단어가 있는지 찾아보고, 있으면 그 칸의 횟수를 늘리고, 없으면 새 칸을 만들어요. 그다음 횟수로 버블 정렬하는데, 횟수와 단어를 반드시 함께 바꿔야 짝이 안 흐트러져요. 문자열은 = 로 옮길 수 없으니 strcpy 를 써요.',
      task: '첫 줄에 단어 수 n, 다음 줄에 과일 이름 n개를 입력받아, 많이 나온 것부터 "이름 횟수"를 한 줄씩 보여 주세요. 횟수가 같으면 먼저 나온 것부터예요.\n예) 6, 사과 배 사과 귤 배 사과 → 사과 3 / 배 2 / 귤 1',
      hints: ['#include <string.h> 를 넣고 char word[30][20], x[20], tmp[20]; int cnt[30], m = 0; 을 만들어요. m은 지금까지 나온 서로 다른 단어 수예요.', '단어 x 마다 먼저 같은 단어를 찾아요: for (j = 0; j < m; j++) if (strcmp(word[j], x) == 0) break; 를 써요. 끝까지 못 찾았으면(j == m) 새 칸을 만들어요: strcpy(word[m], x); cnt[m] = 0; m++; 를 해요. 그다음 cnt[j]++; 로 횟수를 늘려요.', R`정렬: cnt[j] < cnt[j + 1] 일 때만 바꿔야 같은 횟수끼리는 먼저 나온 순서가 지켜져요. 횟수는 t 로, 단어는 strcpy(tmp, word[j]); strcpy(word[j], word[j + 1]); strcpy(word[j + 1], tmp); 로 바꿔요.`],
      starter: W(['string'], '', '단어들을 받아 많이 나온 순으로 보여 주세요'),
      solution: P(['string'], '', R`  char word[30][20], x[20], tmp[20];
  int cnt[30], n, m = 0, i, j, t;
  scanf("%d", &n);
  for (i = 0; i < n; i++) {
    scanf("%s", x);
    for (j = 0; j < m; j++) {
      if (strcmp(word[j], x) == 0) {
        break;
      }
    }
    if (j == m) {
      strcpy(word[m], x);
      cnt[m] = 0;
      m++;
    }
    cnt[j]++;
  }
  for (i = 0; i < m - 1; i++) {
    for (j = 0; j < m - 1 - i; j++) {
      if (cnt[j] < cnt[j + 1]) {
        t = cnt[j];
        cnt[j] = cnt[j + 1];
        cnt[j + 1] = t;
        strcpy(tmp, word[j]);
        strcpy(word[j], word[j + 1]);
        strcpy(word[j + 1], tmp);
      }
    }
  }
  for (i = 0; i < m; i++) {
    printf("%s %d\n", word[i], cnt[i]);
  }`),
      cases: [{ stdin: ['6', '사과 배 사과 귤 배 사과'], expected: '사과 3\n배 2\n귤 1' }, { stdin: ['3', 'a b c'], expected: 'a 1\nb 1\nc 1' }, { stdin: ['7', '고양이 개 개 고양이 새 새 새'], expected: '새 3\n고양이 2\n개 2' }],
      note: '빈도 = 나란한 배열(단어 칸·횟수 칸)로 세기 + 둘을 함께 정렬'
    }),
    L({
      id: 'cp-c2-09', unit: 'c2', kind: 'write', title: '겹치는 구간 합치기', time: 15, challenge: true,
      lead: '1~3시, 2~6시, 8~10시처럼 시간 구간이 있을 때 겹치는 것을 하나로 합치면 1~6시, 8~10시가 돼요. 비결은 먼저 시작 시각 순으로 정렬하는 것이에요. 그러면 앞에서부터 보면서 "지금 구간의 시작이 바로 앞 구간의 끝보다 작거나 같으면" 둘을 합치고(끝을 더 큰 쪽으로), 아니면 새 구간을 시작하면 돼요. 끝과 시작이 딱 맞닿아도(3~5와 5~7) 합쳐요. 구간은 시작 배열 s 와 끝 배열 e 에 나란히 담고, 정렬할 때 둘을 함께 바꿔요.',
      task: '첫 줄에 구간 수 n, 다음 n줄에 "시작 끝"을 입력받아 합친 구간을 시작 순으로 한 줄에 하나씩 "1 6"처럼 보여 주세요. 입력 순서는 뒤섞여 있을 수 있어요.\n예) 3, 8 10, 1 3, 2 6 → 1 6 / 8 10',
      hints: ['int s[50], e[50]; 에 담고, s[j] > s[j + 1] 이면 s 와 e 를 함께 맞바꾸는 버블 정렬로 시작 순으로 늘어놓아요.', '합친 결과는 ms[50], me[50] 과 개수 m 에 담아요. m == 0 이거나 s[i] > me[m - 1] 이면 새 구간을 시작해요(ms[m] = s[i]; me[m] = e[i]; m++;). 아니면 앞 구간과 합쳐요. e[i] > me[m - 1] 일 때 me[m - 1] = e[i]; 로 끝을 늘려요.', R`마지막에 for (i = 0; i < m; i++) printf("%d %d\n", ms[i], me[i]);`],
      starter: W([], '', '구간들을 받아 겹치는 것을 합쳐 보여 주세요'),
      solution: P([], '', R`  int s[50], e[50], ms[50], me[50];
  int n, m = 0, i, j, t;
  scanf("%d", &n);
  for (i = 0; i < n; i++) {
    scanf("%d %d", &s[i], &e[i]);
  }
  for (i = 0; i < n - 1; i++) {
    for (j = 0; j < n - 1 - i; j++) {
      if (s[j] > s[j + 1]) {
        t = s[j];
        s[j] = s[j + 1];
        s[j + 1] = t;
        t = e[j];
        e[j] = e[j + 1];
        e[j + 1] = t;
      }
    }
  }
  for (i = 0; i < n; i++) {
    if (m == 0 || s[i] > me[m - 1]) {
      ms[m] = s[i];
      me[m] = e[i];
      m++;
    } else if (e[i] > me[m - 1]) {
      me[m - 1] = e[i];
    }
  }
  for (i = 0; i < m; i++) {
    printf("%d %d\n", ms[i], me[i]);
  }`),
      cases: [{ stdin: ['3', '8 10', '1 3', '2 6'], expected: '1 6\n8 10' }, { stdin: ['1', '4 9'], expected: '4 9' }, { stdin: ['2', '3 5', '5 7'], expected: '3 7' }, { stdin: ['3', '1 10', '2 3', '4 5'], expected: '1 10' }, { stdin: ['3', '1 2', '4 5', '7 8'], expected: '1 2\n4 5\n7 8' }, { stdin: ['4', '6 8', '1 4', '2 5', '9 12'], expected: '1 5\n6 8\n9 12' }],
      note: '구간 합치기: 시작 순 정렬(두 배열 함께) → 앞 구간 끝과 비교해 이어 붙이기'
    }),
    L({
      id: 'cp-c2-10', unit: 'c2', kind: 'write', title: '두 정렬된 목록 합치기(병합)', time: 15, challenge: true,
      lead: '이미 정렬된 두 줄을 하나로 합칠 때는 처음부터 다시 정렬할 필요가 없어요. 두 배열의 맨 앞을 손가락 두 개(i, j)로 가리키고, 둘 중 작은 것을 결과에 옮긴 뒤 그 손가락만 한 칸 옮겨요. 한쪽이 다 떨어지면 남은 쪽을 그대로 뒤에 붙여요. 이것이 병합 정렬의 핵심 조각이에요.',
      task: '첫 줄에 "개수 수들…"로 첫째 목록, 둘째 줄에 같은 모양으로 둘째 목록을 입력받아(둘 다 작은 수부터 정렬돼 있고, 개수가 0일 수도 있어요) 하나로 합친 정렬된 목록을 보여 주세요.\n예) 3 1 4 7 과 3 2 3 9 → 1 2 3 4 7 9',
      hints: ['scanf("%d", &n); 로 개수를 받은 뒤 n번 scanf 로 a[]를 채우고, 같은 방법으로 m 과 b[]를 채워요.', 'i = 0, j = 0 으로 두고 while (i < n && j < m) 에서 a[i] <= b[j] 이면 a[i]를 찍고 i++, 아니면 b[j]를 찍고 j++', R`반복이 끝나면 while (i < n) 으로 a의 남은 것을, while (j < m) 으로 b의 남은 것을 찍어요. 수는 printf("%d ", …) 로 찍고 마지막에 printf("\n");`],
      starter: W([], '', '정렬된 두 목록을 받아 하나로 합쳐 보여 주세요'),
      solution: P([], '', R`  int a[50], b[50], n, m, i, j;
  scanf("%d", &n);
  for (i = 0; i < n; i++) {
    scanf("%d", &a[i]);
  }
  scanf("%d", &m);
  for (j = 0; j < m; j++) {
    scanf("%d", &b[j]);
  }
  i = 0;
  j = 0;
  while (i < n && j < m) {
    if (a[i] <= b[j]) {
      printf("%d ", a[i]);
      i++;
    } else {
      printf("%d ", b[j]);
      j++;
    }
  }
  while (i < n) {
    printf("%d ", a[i]);
    i++;
  }
  while (j < m) {
    printf("%d ", b[j]);
    j++;
  }
  printf("\n");`),
      cases: [{ stdin: ['3 1 4 7', '3 2 3 9'], expected: '1 2 3 4 7 9' }, { stdin: ['3 1 2 3', '3 4 5 6'], expected: '1 2 3 4 5 6' }, { stdin: ['0', '2 3 8'], expected: '3 8' }, { stdin: ['3 5 5 6', '2 5 7'], expected: '5 5 5 6 7' }, { stdin: ['1 10', '4 1 2 3 4'], expected: '1 2 3 4 10' }, { stdin: ['4 2 4 6 8', '4 1 3 5 7'], expected: '1 2 3 4 5 6 7 8' }],
      note: '병합: 두 배열의 맨 앞끼리 비교해 작은 것부터 옮기기'
    }),
    // ---------- c3 글자 다루기 더 ----------
    L({
      id: 'cp-c3-01', unit: 'c3', kind: 'follow', title: '단어 수 세기 따라 하기', time: 4,
      lead: 'C 의 문자열은 글자 칸이 나란히 있고 맨 끝에 \'\\0\'(끝 표시)이 붙은 배열이에요. 단어 수를 세려면 글자를 하나씩 훑으면서 "단어가 시작되는 곳"을 세면 돼요. 단어의 시작은 빈칸이 아닌 글자인데, 맨 앞이거나 바로 앞 글자가 빈칸인 곳이에요. 빈칸이 여러 개 붙어 있어도 이 방법이면 정확히 세요.',
      task: '예제를 그대로 실행해 단어마다 첫 글자와 단어 수를 확인하세요.\n1번째 단어: I로 시작\n…\n단어 수: 5',
      hints: [R`s[i] != ' ' 는 지금 글자가 빈칸이 아니라는 뜻이에요.`, R`i == 0 || s[i - 1] == ' ' 는 맨 앞이거나 앞 글자가 빈칸이라는 뜻이에요.`, '예제를 그대로 실행하면 완료돼요.'],
      solution: P([], '', R`  char s[50] = "I love   coding in C";
  int i, count = 0;
  for (i = 0; s[i] != '\0'; i++) {
    if (s[i] != ' ' && (i == 0 || s[i - 1] == ' ')) {
      count++;
      printf("%d번째 단어: %c로 시작\n", count, s[i]);
    }
  }
  printf("단어 수: %d\n", count);`),
      cases: [{ stdin: [], expected: '1번째 단어: I로 시작\n2번째 단어: l로 시작\n3번째 단어: c로 시작\n4번째 단어: i로 시작\n5번째 단어: C로 시작\n단어 수: 5' }],
      note: '단어 시작 = 빈칸 아닌 글자 && (맨 앞 || 앞 글자가 빈칸)'
    }),
    L({
      id: 'cp-c3-02', unit: 'c3', kind: 'change', title: '대문자 첫 글자 고치기', time: 6,
      lead: '#include <ctype.h> 의 toupper(c)는 영어 소문자를 대문자로 바꿔 줘요. 첫 글자만 대문자로 만들려면 w[0] 하나만 바꾸면 돼요. 그리고 scanf("%s", w)는 단어를 하나 읽으면 1을, 더 읽을 단어가 없으면 다른 값을 돌려줘요. 그래서 while (scanf("%s", w) == 1) 로 문장의 단어를 끝까지 하나씩 읽을 수 있어요.',
      task: '영어 문장을 입력받아 각 단어의 첫 글자만 대문자로 바꿔 보여 주세요. hello c world를 넣으면 Hello C World예요. 지금 코드는 전부 대문자가 돼요. 고쳐 보세요.',
      hints: ['지금은 for 반복으로 단어의 모든 칸을 toupper 하고 있어요.', '첫 글자 w[0]만 바꾸면 되니 반복이 필요 없어요.', 'w[0] = toupper(w[0]);'],
      starter: P(['ctype'], '', R`  char w[50];
  int i;
  while (scanf("%s", w) == 1) {
    for (i = 0; w[i] != '\0'; i++) {
      w[i] = toupper(w[i]);
    }
    printf("%s ", w);
  }
  printf("\n");`),
      solution: P(['ctype'], '', R`  char w[50];
  while (scanf("%s", w) == 1) {
    w[0] = toupper(w[0]);
    printf("%s ", w);
  }
  printf("\n");`),
      cases: [{ stdin: ['hello c world'], expected: 'Hello C World' }, { stdin: ['i love coding'], expected: 'I Love Coding' }, { stdin: ['a'], expected: 'A' }],
      note: '첫 글자만 대문자: w[0] = toupper(w[0]);'
    }),
    L({
      id: 'cp-c3-03', unit: 'c3', kind: 'change', title: '모음 세기 고치기', time: 6,
      lead: '영어의 모음은 a, e, i, o, u 다섯 개예요. 그런데 \'A\'와 \'a\'는 컴퓨터에게 다른 글자예요(글자 번호가 65와 97). 그래서 대문자 모음을 놓치기 쉬워요. tolower(c)로 먼저 소문자로 바꾼 뒤 비교하면 대문자도 함께 셀 수 있어요. getchar()는 글자를 하나씩 읽어 오는데, 줄 끝(\'\\n\')이나 입력 끝(EOF)이 오면 멈추게 했어요.',
      task: '영어 문장을 입력받아 모음이 몇 개인지 보여 주세요. Apple Is Orange를 넣으면 "모음: 6개"예요. 지금 코드는 대문자 모음을 빼먹어요. 고쳐 보세요.',
      hints: ['A, I, O 같은 대문자 모음이 빠지고 있어요.', '비교하기 전에 글자를 소문자로 바꿔 보세요.', 'if 앞에 c = tolower(c); 한 줄을 넣어요.'],
      solution: P(['ctype'], '', R`  int c, count = 0;
  while ((c = getchar()) != EOF && c != '\n') {
    c = tolower(c);
    if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
      count++;
    }
  }
  printf("모음: %d개\n", count);`),
      swap: ['    c = tolower(c);\n', ''],
      cases: [{ stdin: ['Apple Is Orange'], expected: '모음: 6개' }, { stdin: ['rhythm'], expected: '모음: 0개' }, { stdin: ['EDUCATION'], expected: '모음: 5개' }],
      note: '대소문자 상관없이 비교하려면 tolower()로 맞춘 뒤 비교해요.'
    }),
    L({
      id: 'cp-c3-04', unit: 'c3', kind: 'blank', title: 'RLE 압축(aaabb→a3b2) 빈칸', time: 7,
      lead: 'RLE는 같은 글자가 이어지면 "글자 + 몇 번"으로 줄여 쓰는 압축 방법이에요. aaabb는 a가 3번, b가 2번이라 a3b2가 돼요. 앞 글자와 같으면 count를 1 늘리고, 달라지면 지금까지의 글자와 count를 찍은 뒤 새 글자를 세기 시작해요. 반복이 끝나면 i는 \'\\0\' 칸이라, 마지막 글자는 s[i - 1]이에요.',
      task: '빈칸을 채워 영어 글자를 입력받아 RLE로 압축해 보여 주세요. aaabb를 넣으면 a3b2, abc를 넣으면 a1b1c1이에요.',
      hints: ['글자가 바뀌면 새 글자를 세기 시작해야 해요.', '새 글자는 지금 막 한 번 나왔어요. 0이 아니에요!', 'count = 1;'],
      solution: P([], '', R`  char s[100];
  int i, count = 1;
  scanf("%s", s);
  for (i = 1; s[i] != '\0'; i++) {
    if (s[i] == s[i - 1]) {
      count++;
    } else {
      printf("%c%d", s[i - 1], count);
      count = 1;
    }
  }
  printf("%c%d\n", s[i - 1], count);`),
      swap: ['      count = 1;', '      count = ___;'],
      cases: [{ stdin: ['aaabb'], expected: 'a3b2' }, { stdin: ['abc'], expected: 'a1b1c1' }, { stdin: ['zzzzzz'], expected: 'z6' }, { stdin: ['aabbbaa'], expected: 'a2b3a2' }],
      note: 'RLE: 같은 글자가 이어진 만큼 "글자+횟수"로 적기'
    }),
    L({
      id: 'cp-c3-05', unit: 'c3', kind: 'blank', title: '애너그램 판정 빈칸', time: 7,
      lead: '애너그램은 글자의 순서만 바꿔 다른 단어를 만든 것이에요. listen과 silent처럼요. C 에서는 알파벳 26칸짜리 셈 배열 cnt 로 판정해요. 첫 단어의 글자는 그 칸에 1씩 더하고, 둘째 단어의 글자는 1씩 빼요. 애너그램이라면 더한 만큼 빠져서 26칸이 모두 0이 돼요. 글자 \'c\' - \'a\' 는 2 처럼, 소문자를 0~25 칸 번호로 바꿔 줘요.',
      task: '빈칸을 채워 영어 소문자 단어 두 개를 입력받아 애너그램이면 "애너그램이에요", 아니면 "애너그램이 아니에요"를 보여 주세요.',
      hints: ['첫 단어는 += 1 로 더했어요.', '둘째 단어는 반대로 빼야 해요.', R`cnt[b[i] - 'a'] -= 1;`],
      solution: P([], '', R`  char a[50], b[50];
  int cnt[26], i, same = 1;
  scanf("%s %s", a, b);
  for (i = 0; i < 26; i++) {
    cnt[i] = 0;
  }
  for (i = 0; a[i] != '\0'; i++) {
    cnt[a[i] - 'a'] += 1;
  }
  for (i = 0; b[i] != '\0'; i++) {
    cnt[b[i] - 'a'] -= 1;
  }
  for (i = 0; i < 26; i++) {
    if (cnt[i] != 0) {
      same = 0;
    }
  }
  if (same) {
    printf("애너그램이에요\n");
  } else {
    printf("애너그램이 아니에요\n");
  }`),
      swap: ["cnt[b[i] - 'a'] -= 1", "cnt[b[i] - 'a'] ___ 1"],
      cases: [{ stdin: ['listen', 'silent'], expected: '애너그램이에요' }, { stdin: ['hello', 'world'], expected: '애너그램이 아니에요' }, { stdin: ['apple', 'paple'], expected: '애너그램이에요' }, { stdin: ['aab', 'abb'], expected: '애너그램이 아니에요' }, { stdin: ['ab', 'abc'], expected: '애너그램이 아니에요' }],
      note: '애너그램: 글자 수를 더하고 빼서 모두 0이면 같아요.'
    }),
    L({
      id: 'cp-c3-06', unit: 'c3', kind: 'blank', title: '문장 회문(띄어쓰기 무시) 빈칸', time: 7,
      lead: '앞에서 읽어도 뒤에서 읽어도 같은 말을 회문이라고 해요. 문장이면 띄어쓰기를 빼고 비교해요. getchar()로 한 글자씩 읽으면서 빈칸은 버리고, 나머지는 tolower 로 소문자로 바꿔 배열 t 에 모아요. 그다음 양 끝에서 가운데로 오며 비교해요. 앞에서 i번째 글자의 짝은 뒤에서 i번째, 곧 t[n - 1 - i]예요.',
      task: '빈칸을 채워 영어 문장을 입력받아 회문이면 "회문이에요", 아니면 "회문이 아니에요"를 보여 주세요. never odd or even은 회문이에요.',
      hints: ['t[i]와 비교할 짝은 뒤에서 i번째 글자예요.', '맨 뒤 글자는 t[n - 1]이에요. 거기서 i만큼 앞으로 와요.', 't[n - 1 - i]'],
      solution: P(['ctype'], '', R`  char t[200];
  int c, n = 0, i, ok = 1;
  while ((c = getchar()) != EOF && c != '\n') {
    if (c != ' ') {
      t[n] = tolower(c);
      n++;
    }
  }
  for (i = 0; i < n / 2; i++) {
    if (t[i] != t[n - 1 - i]) {
      ok = 0;
    }
  }
  if (ok) {
    printf("회문이에요\n");
  } else {
    printf("회문이 아니에요\n");
  }`),
      swap: ['t[n - 1 - i]', 't[___]'],
      cases: [{ stdin: ['never odd or even'], expected: '회문이에요' }, { stdin: ['hello world'], expected: '회문이 아니에요' }, { stdin: ['Was it a cat I saw'], expected: '회문이에요' }, { stdin: ['Step on no pets'], expected: '회문이에요' }],
      note: '회문 검사: 빈칸 버리고, 소문자로 맞추고, t[i] 와 t[n - 1 - i] 비교'
    }),
    L({
      id: 'cp-c3-07', unit: 'c3', kind: 'write', title: '가장 긴 단어 찾기 짜기', time: 8,
      lead: '가장 긴 것 찾기는 "지금까지 가장 긴 것"을 하나 들고 다니면서, 더 긴 것을 만나면 바꾸는 방법으로 풀어요. best 를 빈 문자열("")로 시작하면 첫 단어가 저절로 후보가 돼요. 길이가 같을 때는 바꾸지 않으면 먼저 나온 단어가 남아요. strlen 은 글자 수를, strcpy(best, w) 는 w 를 best 에 옮겨 적어 줘요. strlen 값을 %d 로 보여 줄 때는 (int)strlen(best) 처럼 (int)를 붙여 정수로 맞춰요.',
      task: '영어 문장을 입력받아 가장 긴 단어와 글자 수를 "가장 긴 단어: programming (11글자)"처럼 보여 주세요. 길이가 같은 단어가 여럿이면 먼저 나온 것을 고르세요.',
      hints: [R`#include <string.h> 를 넣고 char w[50], best[50] = ""; 를 만든 뒤 while (scanf("%s", w) == 1) 로 단어를 하나씩 읽어요.`, 'strlen(w) > strlen(best) 일 때만 strcpy(best, w); (같을 때는 안 바꿔요)', R`printf("가장 긴 단어: %s (%d글자)\n", best, (int)strlen(best));`],
      starter: W(['string'], '', '문장을 받아 가장 긴 단어를 찾아 보세요'),
      solution: P(['string'], '', R`  char w[50], best[50] = "";
  while (scanf("%s", w) == 1) {
    if (strlen(w) > strlen(best)) {
      strcpy(best, w);
    }
  }
  printf("가장 긴 단어: %s (%d글자)\n", best, (int)strlen(best));`),
      cases: [{ stdin: ['i like programming very much'], expected: '가장 긴 단어: programming (11글자)' }, { stdin: ['cat dog pig'], expected: '가장 긴 단어: cat (3글자)' }, { stdin: ['a bb cc d'], expected: '가장 긴 단어: bb (2글자)' }],
      note: '가장 큰 것 찾기: 후보 하나를 들고 다니며 더 나은 것과 바꾸기'
    }),
    L({
      id: 'cp-c3-08', unit: 'c3', kind: 'write', title: '간단한 계산식 "3 + 4" 읽어 계산 짜기', time: 9,
      lead: 'scanf 는 자리 표시를 여러 개 줄 수 있어요. scanf("%d %c %d", &a, &op, &b) 는 "3 + 4"를 수 3, 글자 +, 수 4로 한 번에 나눠 읽어요. 그다음 기호 op 를 if 나 switch 로 보고 알맞은 계산을 하면 돼요. 계산기 프로그램이 식을 읽는 첫걸음이에요.',
      task: '식을 한 줄 입력받아 "식 = 답"을 보여 주세요. 기호는 + - * / 네 가지이고, /는 "몫 나머지"로 보여 줘요.\n3 + 4 → 3 + 4 = 7\n7 - 10 → 7 - 10 = -3\n17 / 5 → 17 / 5 = 3 나머지 2',
      hints: ['int a, b; char op; scanf("%d %c %d", &a, &op, &b); 로 세 조각을 받아요.', R`if (op == '+') … else if (op == '-') … 로 나눠요. 몫은 a / b, 나머지는 a % b 예요.`, R`마지막 줄 예: printf("%d %c %d = %d 나머지 %d\n", a, op, b, a / b, a % b);`],
      starter: W([], '', '식을 읽어 계산 결과를 보여 주세요'),
      solution: P([], '', R`  int a, b;
  char op;
  scanf("%d %c %d", &a, &op, &b);
  if (op == '+') {
    printf("%d %c %d = %d\n", a, op, b, a + b);
  } else if (op == '-') {
    printf("%d %c %d = %d\n", a, op, b, a - b);
  } else if (op == '*') {
    printf("%d %c %d = %d\n", a, op, b, a * b);
  } else {
    printf("%d %c %d = %d 나머지 %d\n", a, op, b, a / b, a % b);
  }`),
      cases: [{ stdin: ['3 + 4'], expected: '3 + 4 = 7' }, { stdin: ['12 * 5'], expected: '12 * 5 = 60' }, { stdin: ['7 - 10'], expected: '7 - 10 = -3' }, { stdin: ['17 / 5'], expected: '17 / 5 = 3 나머지 2' }, { stdin: ['20 / 4'], expected: '20 / 4 = 5 나머지 0' }],
      note: '식 읽기: scanf 자리 표시로 조각내고 기호에 따라 계산'
    }),
    L({
      id: 'cp-c3-09', unit: 'c3', kind: 'write', title: 'RLE 압축 풀기', time: 15, challenge: true,
      lead: 'RLE 압축을 거꾸로 풀면 a3b2가 다시 aaabb가 돼요. 조심할 점은 횟수가 두 자리 이상일 수도 있다는 것이에요. a12는 a가 12번이에요! 그래서 글자 하나를 읽은 뒤, 숫자가 아닐 때까지 뒤따르는 숫자를 모두 모아야 해요. 숫자 글자 \'7\'을 수 7로 바꾸려면 \'7\' - \'0\' 을 해요. 숫자를 모을 때는 num = num * 10 + (그 숫자) 로 자리를 하나씩 올려요. 1 다음 2가 오면 1 × 10 + 2 = 12 가 되죠.',
      task: 'RLE로 압축된 영어 글자를 입력받아 풀어서 보여 주세요. 글자는 숫자가 아닌 영어 글자이고, 뒤에 1 이상의 횟수가 붙어 있어요.\na3b2 → aaabb\na12b1 → aaaaaaaaaaaab',
      hints: [R`i = 0 부터 while (s[i] != '\0') 로 읽어요. ch = s[i]; i++; num = 0;`, R`그다음 while (s[i] >= '0' && s[i] <= '9') { num = num * 10 + (s[i] - '0'); i++; } 로 숫자를 모아요.`, R`for (j = 0; j < num; j++) printf("%c", ch); 로 ch 를 num 번 찍고 다음 글자로 넘어가요. 마지막에 printf("\n");`],
      starter: W([], '', 'RLE 글자를 받아 풀어서 보여 주세요'),
      solution: P([], '', R`  char s[100], ch;
  int i = 0, j, num;
  scanf("%s", s);
  while (s[i] != '\0') {
    ch = s[i];
    i++;
    num = 0;
    while (s[i] >= '0' && s[i] <= '9') {
      num = num * 10 + (s[i] - '0');
      i++;
    }
    for (j = 0; j < num; j++) {
      printf("%c", ch);
    }
  }
  printf("\n");`),
      cases: [{ stdin: ['a3b2'], expected: 'aaabb' }, { stdin: ['x1'], expected: 'x' }, { stdin: ['a12b1'], expected: 'aaaaaaaaaaaab' }, { stdin: ['a1b1c1'], expected: 'abc' }, { stdin: ['z10'], expected: 'zzzzzzzzzz' }, { stdin: ['A2b3C1'], expected: 'AAbbbC' }],
      note: '압축 풀기: 글자 하나 + 이어지는 숫자 전부(num * 10 + 숫자) = 반복 횟수'
    }),
    L({
      id: 'cp-c3-10', unit: 'c3', kind: 'write', title: '문장 속 단어 빈도 표', time: 15, challenge: true,
      lead: '글에서 어떤 단어가 많이 나오는지 세면 글의 중심 내용을 짐작할 수 있어요. 그런데 "Cat"과 "cat", "cat."과 "cat"은 같은 단어로 봐야 해요. 그래서 단어를 읽을 때마다 . , ! ? 는 빼고 나머지 글자만 tolower 로 소문자로 바꿔 새 배열 y 에 옮겨 적어요(끝에 \'\\0\' 붙이기 잊지 말기!). 부호뿐이라 빈 단어가 되면 건너뛰어요. 정렬은 "횟수가 큰 순, 같으면 사전 순"으로 두 기준을 함께 써요. strcmp(a, b) > 0 이면 a 가 사전에서 b 보다 뒤에 있다는 뜻이에요.',
      task: '영어 문장을 입력받아 첫 줄에 "서로 다른 단어 N개", 그 아래에 "단어 횟수"를 많이 나온 순으로 보여 주세요. 횟수가 같으면 사전(abc) 순이에요. 대소문자는 구분하지 않고 . , ! ? 는 지워요.\n예) The cat and the dog. The END! →\n서로 다른 단어 5개\nthe 3\nand 1\ncat 1\ndog 1\nend 1',
      hints: [R`while (scanf("%s", x) == 1) 안에서 k = 0; 으로 시작해 x 의 글자 중 부호가 아닌 것만 y[k] = tolower(x[i]); k++; 하고, 끝에 y[k] = '\0';`, 'k == 0 이면 continue; 로 건너뛰고, 아니면 앞에서 배운 나란한 배열(word, cnt)로 세요. 서로 다른 단어 수는 m 이에요.', R`정렬에서 바꿀 조건: cnt[j] < cnt[j + 1] || (cnt[j] == cnt[j + 1] && strcmp(word[j], word[j + 1]) > 0)`],
      starter: W(['string', 'ctype'], '', '문장을 받아 단어 빈도 표를 보여 주세요'),
      solution: P(['string', 'ctype'], '', R`  char word[50][30], x[30], y[30], tmp[30];
  int cnt[50], m = 0, i, j, k, t;
  while (scanf("%s", x) == 1) {
    k = 0;
    for (i = 0; x[i] != '\0'; i++) {
      if (x[i] != '.' && x[i] != ',' && x[i] != '!' && x[i] != '?') {
        y[k] = tolower(x[i]);
        k++;
      }
    }
    y[k] = '\0';
    if (k == 0) {
      continue;
    }
    for (j = 0; j < m; j++) {
      if (strcmp(word[j], y) == 0) {
        break;
      }
    }
    if (j == m) {
      strcpy(word[m], y);
      cnt[m] = 0;
      m++;
    }
    cnt[j]++;
  }
  for (i = 0; i < m - 1; i++) {
    for (j = 0; j < m - 1 - i; j++) {
      if (cnt[j] < cnt[j + 1] || (cnt[j] == cnt[j + 1] && strcmp(word[j], word[j + 1]) > 0)) {
        t = cnt[j];
        cnt[j] = cnt[j + 1];
        cnt[j + 1] = t;
        strcpy(tmp, word[j]);
        strcpy(word[j], word[j + 1]);
        strcpy(word[j + 1], tmp);
      }
    }
  }
  printf("서로 다른 단어 %d개\n", m);
  for (i = 0; i < m; i++) {
    printf("%s %d\n", word[i], cnt[i]);
  }`),
      cases: [{ stdin: ['The cat and the dog. The END!'], expected: '서로 다른 단어 5개\nthe 3\nand 1\ncat 1\ndog 1\nend 1' }, { stdin: ['hello'], expected: '서로 다른 단어 1개\nhello 1' }, { stdin: ['Go, go, GO!'], expected: '서로 다른 단어 1개\ngo 3' }, { stdin: ['a b c b a b'], expected: '서로 다른 단어 3개\nb 3\na 2\nc 1' }, { stdin: ['Hi! hi ? HI, ho.'], expected: '서로 다른 단어 2개\nhi 3\nho 1' }, { stdin: ['zoo apple Zoo mango APPLE kiwi'], expected: '서로 다른 단어 4개\napple 2\nzoo 2\nkiwi 1\nmango 1' }],
      note: '단어 빈도 표: 부호 빼고 소문자로 → 나란한 배열로 세기 → 두 기준으로 정렬'
    }),
    // ---------- c4 작은 게임 ----------
    L({
      id: 'cp-c4-01', unit: 'c4', kind: 'follow', title: '숫자 야구 판정 따라 하기', time: 4,
      lead: '숫자 야구는 숨겨진 세 자리 수를 맞히는 게임이에요. 숫자와 자리가 모두 맞으면 스트라이크, 숫자는 있는데 자리가 다르면 볼이에요. 같은 자리끼리 먼저 비교하고(스트라이크), 아니면 그 숫자가 비밀 수의 다른 자리에 있는지 하나씩 훑어봐요(볼). 세 자리 수를 문자열로 두면 한 자리씩 꺼내기 쉬워요.',
      task: '예제를 그대로 실행해 판정 결과를 확인하세요.\n123 → 0 스트라이크 2 볼\n328 → 1 스트라이크 2 볼\n382 → 3 스트라이크 0 볼',
      hints: ['guess[g][i] == secret[i] 이면 같은 자리 같은 숫자예요.', '아니면 j = 0~2 로 secret[j] 를 훑어 같은 숫자가 있으면 볼이에요.', '예제를 그대로 실행하면 완료돼요.'],
      solution: P([], '', R`  char secret[4] = "382";
  char *guess[3] = {"123", "328", "382"};
  int g, i, j, strike, ball;
  for (g = 0; g < 3; g++) {
    strike = 0;
    ball = 0;
    for (i = 0; i < 3; i++) {
      if (guess[g][i] == secret[i]) {
        strike++;
      } else {
        for (j = 0; j < 3; j++) {
          if (guess[g][i] == secret[j]) {
            ball++;
          }
        }
      }
    }
    printf("%s → %d 스트라이크 %d 볼\n", guess[g], strike, ball);
  }`),
      cases: [{ stdin: [], expected: '123 → 0 스트라이크 2 볼\n328 → 1 스트라이크 2 볼\n382 → 3 스트라이크 0 볼' }],
      note: '스트라이크 = 자리까지 같음, 볼 = 숫자만 있음'
    }),
    L({
      id: 'cp-c4-02', unit: 'c4', kind: 'change', title: '가위바위보 승패 표 고치기', time: 6,
      lead: '가위바위보 손을 번호로 바꾸면(가위 0, 바위 1, 보 2) 규칙을 배열 하나로 적을 수 있어요. beats[손] = 그 손이 이기는 손이에요. 가위(0)는 보(2)를 이기니 beats[0] = 2예요. 이렇게 표로 만들어 두면 if 를 길게 쓰지 않아도 판정은 한 줄이에요. 대신 표 한 칸만 틀려도 판정이 엉망이 돼요. 한글 손 이름은 strcmp 로 번호로 바꿨어요.',
      task: '두 사람의 손을 한 줄에 빈칸으로 띄어 입력받아 "첫째가 이겨요", "둘째가 이겨요", "비겼어요" 중 하나를 보여 주세요. "보 바위"를 넣으면 첫째가 이겨요. 지금은 표에 틀린 칸이 하나 있어요. 찾아 고쳐 보세요.',
      hints: ['보(2번)는 무엇을 이길까요? 보자기로 감쌀 수 있는 것이에요.', 'beats[2] 칸이 틀렸어요. 바위는 1번이에요.', 'int beats[3] = {2, 0, 1};'],
      solution: P(['string'], R`int handNo(char s[]) {
  if (strcmp(s, "가위") == 0) {
    return 0;
  }
  if (strcmp(s, "바위") == 0) {
    return 1;
  }
  return 2;
}`, R`  int beats[3] = {2, 0, 1};
  char x[20], y[20];
  int a, b;
  scanf("%s %s", x, y);
  a = handNo(x);
  b = handNo(y);
  if (a == b) {
    printf("비겼어요\n");
  } else if (beats[a] == b) {
    printf("첫째가 이겨요\n");
  } else {
    printf("둘째가 이겨요\n");
  }`),
      swap: ['{2, 0, 1}', '{2, 0, 0}'],
      cases: [{ stdin: ['보 바위'], expected: '첫째가 이겨요' }, { stdin: ['가위 바위'], expected: '둘째가 이겨요' }, { stdin: ['보 보'], expected: '비겼어요' }, { stdin: ['바위 보'], expected: '둘째가 이겨요' }],
      note: '규칙은 표(배열)로 — 표가 맞으면 판정은 한 줄이에요.'
    }),
    L({
      id: 'cp-c4-03', unit: 'c4', kind: 'change', title: '주사위 두 개 합 고치기', time: 6,
      lead: '#include <stdlib.h> 의 rand()는 무작위처럼 보이는 수를 만들어 줘요. rand() % 6 은 0~5 이니, 1을 더하면 1~6 주사위 눈이 돼요. 주사위 두 개를 던지려면 rand()를 두 번 따로 불러야 해요. srand(시작값)으로 시작점을 정하면 실험을 똑같이 다시 해 볼 수 있어요. 같은 시작값이면 이 사이트의 C 에서는 늘 같은 결과가 나와요. 다만 rand() 가 내는 수의 순서는 C 컴파일러마다 달라서, 다른 C 에서 돌리면 수가 달라질 수 있어요.',
      task: '시작값을 입력받아 주사위 두 개를 5번 던지고, 한 줄에 "3 + 5 = 8"처럼 보여 주세요. 지금 코드는 주사위 하나를 던지고 같은 눈을 두 번 쓰고 있어서 늘 같은 수끼리 더해요. 고쳐 보세요.',
      hints: ['b = a; 는 첫째 주사위 눈을 그대로 베껴요.', '둘째 주사위도 따로 던져야 해요.', 'b = rand() % 6 + 1;'],
      solution: P(['stdlib'], '', R`  int seed, i, a, b;
  scanf("%d", &seed);
  srand(seed);
  for (i = 0; i < 5; i++) {
    a = rand() % 6 + 1;
    b = rand() % 6 + 1;
    printf("%d + %d = %d\n", a, b, a + b);
  }`),
      swap: ['b = rand() % 6 + 1;', 'b = a;'],
      cases: [{ stdin: ['1'], expected: '1 + 3 = 4\n6 + 6 = 12\n1 + 1 = 2\n1 + 1 = 2\n1 + 3 = 4' }, { stdin: ['7'], expected: '6 + 5 = 11\n1 + 4 = 5\n2 + 3 = 5\n4 + 3 = 7\n4 + 1 = 5' }, { stdin: ['42'], expected: '3 + 2 = 5\n5 + 1 = 6\n3 + 2 = 5\n5 + 3 = 8\n1 + 3 = 4' }],
      note: '주사위 n개 = rand()를 n번 따로, srand로 결과를 고정해 다시 볼 수 있어요(나오는 눈은 이 사이트 기준이에요).'
    }),
    L({
      id: 'cp-c4-04', unit: 'c4', kind: 'blank', title: '틱택토 가로 판정 빈칸', time: 6,
      lead: '틱택토는 3×3 판에 O와 X를 번갈아 놓아 한 줄을 먼저 채우면 이기는 게임이에요. 판을 글자 세 줄로 받아 2차원 글자 배열 b 에 담으면 b[0]이 첫 줄, b[0][2]가 첫 줄의 셋째 칸이에요. C 에서는 세 칸이 같은지 볼 때 두 번 나눠 비교해요: b[r][0] == b[r][1] && b[r][1] == b[r][2]. 빈칸 \'.\'이 셋 같은 것은 승리가 아니에요.',
      task: '빈칸을 채워 판 세 줄을 입력받아 가로 한 줄을 모두 채운 사람을 "가로 승자: O"처럼 보여 주세요. 없으면 "가로 승자: 없음"이에요.',
      hints: ['한 줄의 세 칸 b[r][0], b[r][1], b[r][2]가 모두 같아야 해요.', '빈칸에는 셋째 칸이 들어가요.', R`b[r][1] == b[r][2]`],
      solution: P([], '', R`  char b[3][4];
  int r, found = 0;
  char winner;
  for (r = 0; r < 3; r++) {
    scanf("%s", b[r]);
  }
  for (r = 0; r < 3; r++) {
    if (b[r][0] == b[r][1] && b[r][1] == b[r][2] && b[r][0] != '.') {
      winner = b[r][0];
      found = 1;
    }
  }
  if (found) {
    printf("가로 승자: %c\n", winner);
  } else {
    printf("가로 승자: 없음\n");
  }`),
      swap: ['b[r][1] == b[r][2]', 'b[r][1] == ___'],
      cases: [{ stdin: ['XO.', 'OOO', 'X.X'], expected: '가로 승자: O' }, { stdin: ['XOX', 'OXO', 'OXO'], expected: '가로 승자: 없음' }, { stdin: ['...', '...', 'XXX'], expected: '가로 승자: X' }, { stdin: ['...', '...', '...'], expected: '가로 승자: 없음' }],
      note: '세 칸 같음 = (1칸 == 2칸) && (2칸 == 3칸)'
    }),
    L({
      id: 'cp-c4-05', unit: 'c4', kind: 'blank', title: '지뢰 주변 숫자 빈칸', time: 8,
      lead: '지뢰 찾기 게임의 숫자는 그 칸을 둘러싼 8칸에 지뢰가 몇 개 있는지 알려 줘요. 위아래(dr)와 좌우(dc)를 -1, 0, 1로 바꿔 가며 주변 칸을 모두 살펴요. C 는 판 바깥 칸을 읽어도 알려 주지 않아요. 이 연습장에서는 엉뚱한 값이 나오고, 진짜 C 에서는 프로그램이 멈출 수도 있어요. 그러니 nr >= 0 && nr < h 같은 조건으로 먼저 걸러야 해요. && 는 앞 조건이 거짓이면 뒤를 보지 않아서 안전해요.',
      task: '빈칸을 채워 첫 줄에 "높이 너비", 다음 줄들에 판(* 지뢰, . 빈칸)을 입력받아 빈칸마다 주변 지뢰 수를 적은 판을 보여 주세요.\n예) 2 3, *.., ... → *10 / 110',
      hints: ['주변 칸이 지뢰인지 확인해야 해요.', '지뢰는 어떤 글자로 표시했나요? 글자 하나는 작은따옴표로 써요.', R`g[nr][nc] == '*'`],
      solution: P([], '', R`  char g[10][12];
  int h, w, r, c, dr, dc, nr, nc, cnt;
  scanf("%d %d", &h, &w);
  for (r = 0; r < h; r++) {
    scanf("%s", g[r]);
  }
  for (r = 0; r < h; r++) {
    for (c = 0; c < w; c++) {
      if (g[r][c] == '*') {
        printf("*");
      } else {
        cnt = 0;
        for (dr = -1; dr <= 1; dr++) {
          for (dc = -1; dc <= 1; dc++) {
            nr = r + dr;
            nc = c + dc;
            if (nr >= 0 && nr < h && nc >= 0 && nc < w && g[nr][nc] == '*') {
              cnt++;
            }
          }
        }
        printf("%d", cnt);
      }
    }
    printf("\n");
  }`),
      swap: ["g[nr][nc] == '*'", 'g[nr][nc] == ___'],
      cases: [{ stdin: ['2 3', '*..', '...'], expected: '*10\n110' }, { stdin: ['3 3', '*.*', '...', '.*.'], expected: '*2*\n232\n1*1' }, { stdin: ['1 4', '....'], expected: '0000' }],
      note: '주변 8칸 = dr, dc 를 -1 ~ 1 로 두 겹 반복(판 밖은 먼저 거르기)'
    }),
    L({
      id: 'cp-c4-06', unit: 'c4', kind: 'blank', title: '빙고 줄 세기 빈칸', time: 8,
      lead: '빙고판에서 지운 칸을 O, 안 지운 칸을 .으로 나타내요. 빙고 줄은 가로, 세로, 대각선 두 개예요. 한 줄이 다 O 인지 볼 때는 all = 1 로 시작해 O 가 아닌 칸을 하나라도 만나면 all = 0 으로 바꿔요. ↘ 대각선은 (0,0), (1,1), (2,2)…처럼 행과 열이 같고, ↙ 대각선은 (0, n-1), (1, n-2)…처럼 열이 n - 1 - i예요.',
      task: '빈칸을 채워 첫 줄에 판 크기 n, 다음 n줄에 판을 입력받아 "빙고 2줄"처럼 완성된 줄 수를 보여 주세요.',
      hints: ['빈칸은 ↙ 대각선의 열 번호예요.', 'i번째 행에서 열은 오른쪽 끝(n - 1)에서 i만큼 왼쪽이에요.', 'b[i][n - 1 - i]'],
      solution: P([], '', R`  char b[10][12];
  int n, r, c, i, all, lines = 0;
  scanf("%d", &n);
  for (r = 0; r < n; r++) {
    scanf("%s", b[r]);
  }
  for (r = 0; r < n; r++) {
    all = 1;
    for (c = 0; c < n; c++) {
      if (b[r][c] != 'O') {
        all = 0;
      }
    }
    lines += all;
  }
  for (c = 0; c < n; c++) {
    all = 1;
    for (r = 0; r < n; r++) {
      if (b[r][c] != 'O') {
        all = 0;
      }
    }
    lines += all;
  }
  all = 1;
  for (i = 0; i < n; i++) {
    if (b[i][i] != 'O') {
      all = 0;
    }
  }
  lines += all;
  all = 1;
  for (i = 0; i < n; i++) {
    if (b[i][n - 1 - i] != 'O') {
      all = 0;
    }
  }
  lines += all;
  printf("빙고 %d줄\n", lines);`),
      swap: ['b[i][n - 1 - i]', 'b[i][___]'],
      cases: [{ stdin: ['3', 'O.O', '.O.', 'O.O'], expected: '빙고 2줄' }, { stdin: ['3', 'OOO', 'O..', 'O..'], expected: '빙고 2줄' }, { stdin: ['4', 'O...', '.O..', '..O.', '...O'], expected: '빙고 1줄' }, { stdin: ['3', '...', '...', '...'], expected: '빙고 0줄' }],
      note: '대각선: ↘ (i, i) · ↙ (i, n-1-i) · 한 줄 검사 = all 깃발'
    }),
    L({
      id: 'cp-c4-07', unit: 'c4', kind: 'write', title: '미로에서 한 칸씩 움직이기 짜기', time: 10,
      lead: '게임 캐릭터의 움직임은 "지금 위치 + 방향"으로 계산해요. 위 U는 행 -1, 아래 D는 행 +1, 왼쪽 L은 열 -1, 오른쪽 R은 열 +1이에요. 갈 칸이 판 밖이거나 벽(#)이면 움직이지 않고 제자리에 있어요. 글자 하나에 따라 여러 갈래로 나눌 때는 switch 가 깔끔해요.',
      task: '첫 줄에 "높이 너비", 다음 줄들에 미로(# 벽, . 길, S 출발), 마지막 줄에 움직임(U D L R로 된 글자)을 입력받아요. 다 움직인 뒤\n도착: 2행 3열\n부딪힘: 1번\n처럼 위치(1부터 셈)와 벽이나 판 밖에 부딪힌 횟수를 보여 주세요.',
      hints: [R`S를 찾을 때 이중 for 로 maze[r][c] == 'S' 인 r, c 를 row, col 에 기억해요.`, R`움직임 글자 m 마다 dr = 0; dc = 0; 으로 두고 switch (m) { case 'U': dr = -1; break; case 'D': dr = 1; break; … }`, R`nr = row + dr; nc = col + dc; 가 판 안이고 maze[nr][nc] != '#' 이면 옮기고, 아니면 bump++;`],
      starter: W([], '', '미로와 움직임을 받아 도착 위치와 부딪힌 횟수를 보여 주세요'),
      solution: P([], '', R`  char maze[10][12], moves[100];
  int h, w, r, c, i, row = 0, col = 0, dr, dc, nr, nc, bump = 0;
  scanf("%d %d", &h, &w);
  for (r = 0; r < h; r++) {
    scanf("%s", maze[r]);
  }
  scanf("%s", moves);
  for (r = 0; r < h; r++) {
    for (c = 0; c < w; c++) {
      if (maze[r][c] == 'S') {
        row = r;
        col = c;
      }
    }
  }
  for (i = 0; moves[i] != '\0'; i++) {
    dr = 0;
    dc = 0;
    switch (moves[i]) {
      case 'U': dr = -1; break;
      case 'D': dr = 1; break;
      case 'L': dc = -1; break;
      case 'R': dc = 1; break;
    }
    nr = row + dr;
    nc = col + dc;
    if (nr >= 0 && nr < h && nc >= 0 && nc < w && maze[nr][nc] != '#') {
      row = nr;
      col = nc;
    } else {
      bump++;
    }
  }
  printf("도착: %d행 %d열\n", row + 1, col + 1);
  printf("부딪힘: %d번\n", bump);`),
      cases: [{ stdin: ['3 4', 'S..#', '.#..', '....', 'RRRDD'], expected: '도착: 3행 3열\n부딪힘: 1번' }, { stdin: ['2 2', 'S.', '..', 'UL'], expected: '도착: 1행 1열\n부딪힘: 2번' }, { stdin: ['3 3', '.S.', '.#.', '...', 'DLDRR'], expected: '도착: 2행 1열\n부딪힘: 3번' }],
      note: '움직이기 = 지금 위치 + 방향, 못 가면 제자리'
    }),
    L({
      id: 'cp-c4-08', unit: 'c4', kind: 'write', title: '라이프 게임 한 세대 짜기', time: 10,
      lead: '라이프 게임은 칸마다 살아 있는(#) 세포와 죽은(.) 세포가 있고, 주변 8칸의 산 세포 수로 다음 모습이 정해지는 놀이예요. ① 산 세포는 이웃이 2개나 3개면 살아남고, 아니면 죽어요. ② 죽은 세포는 이웃이 정확히 3개면 태어나요. 모든 칸을 "지금 판"을 보고 한꺼번에 정해야 하니, 원래 판 g 는 그대로 두고 결과는 바로바로 찍어요. 판 바깥은 죽은 칸으로 봐요.',
      task: '첫 줄에 "높이 너비", 다음 줄들에 판을 입력받아 한 세대 뒤의 판을 보여 주세요.\n예) 3 3, ..., ###, ... → .#. / .#. / .#.',
      hints: ['칸마다 이웃 수 n 을 세서 바로 한 글자를 찍고, 줄이 끝나면 printf("\\n");', '이웃 세기: dr, dc 를 -1 ~ 1 로 돌되 둘 다 0인 경우(자기 자신)는 continue; 로 빼요. 판 밖도 걸러요.', R`산 칸이면 n == 2 || n == 3 일 때 '#', 죽은 칸이면 n == 3 일 때 '#', 나머지는 '.'`],
      starter: W([], '', '판을 받아 한 세대 뒤의 판을 보여 주세요'),
      solution: P([], '', R`  char g[10][12];
  int h, w, r, c, dr, dc, nr, nc, n;
  scanf("%d %d", &h, &w);
  for (r = 0; r < h; r++) {
    scanf("%s", g[r]);
  }
  for (r = 0; r < h; r++) {
    for (c = 0; c < w; c++) {
      n = 0;
      for (dr = -1; dr <= 1; dr++) {
        for (dc = -1; dc <= 1; dc++) {
          if (dr == 0 && dc == 0) {
            continue;
          }
          nr = r + dr;
          nc = c + dc;
          if (nr >= 0 && nr < h && nc >= 0 && nc < w && g[nr][nc] == '#') {
            n++;
          }
        }
      }
      if (g[r][c] == '#' && (n == 2 || n == 3)) {
        printf("#");
      } else if (g[r][c] == '.' && n == 3) {
        printf("#");
      } else {
        printf(".");
      }
    }
    printf("\n");
  }`),
      cases: [{ stdin: ['3 3', '...', '###', '...'], expected: '.#.\n.#.\n.#.' }, { stdin: ['4 4', '....', '.##.', '.##.', '....'], expected: '....\n.##.\n.##.\n....' }, { stdin: ['4 5', '.#...', '..#..', '###..', '.....'], expected: '.....\n#.#..\n.##..\n.#...' }],
      note: '라이프 게임: 이웃 2·3이면 생존, 3이면 탄생 — 지금 판만 보고 다음 판을 정해요.'
    }),
    L({
      id: 'cp-c4-09', unit: 'c4', kind: 'write', title: '2048 한 줄 밀기', time: 15, challenge: true,
      lead: '2048 게임에서 왼쪽으로 밀면 ① 빈칸(0)을 빼고 수들을 왼쪽으로 모으고 ② 앞에서부터 같은 수가 붙어 있으면 하나로 합쳐요(2와 2 → 4). 단, 한 번 합쳐진 칸은 그 판에서 다시 합쳐지지 않아요. 그래서 2 2 2 2는 8이 아니라 4 4가 돼요. ③ 남은 자리는 0으로 채워요. C 에서는 0을 뺀 수를 tiles 배열에, 결과를 res 배열에 차례로 담고 개수를 따로 세요.',
      task: '첫 줄에 칸 수 n, 다음 줄에 그 줄의 수 n개를 입력받아 왼쪽으로 민 결과를 보여 주세요. 줄의 길이는 그대로예요.\n2 2 2 2 → 4 4 0 0\n2 0 2 4 → 4 4 0 0\n4 4 4 0 → 8 4 0 0',
      hints: ['수를 읽으면서 0이 아닌 것만 tiles[k] = x; k++; 로 모아요.', 'i = 0 부터 while (i < k) 로 봐요. i + 1 < k 이고 tiles[i] == tiles[i + 1] 이면 합쳐요: res[m] = tiles[i] * 2; m++; i += 2; (합친 짝 건너뛰기). 아니면 그대로 옮겨요: res[m] = tiles[i]; m++; i++;', R`while (m < n) { res[m] = 0; m++; } 로 0을 채운 뒤 printf("%d ", res[i]); 로 찍어요.`],
      starter: W([], '', '한 줄을 받아 왼쪽으로 민 결과를 보여 주세요'),
      solution: P([], '', R`  int tiles[20], res[20];
  int n, x, i, k = 0, m = 0;
  scanf("%d", &n);
  for (i = 0; i < n; i++) {
    scanf("%d", &x);
    if (x != 0) {
      tiles[k] = x;
      k++;
    }
  }
  i = 0;
  while (i < k) {
    if (i + 1 < k && tiles[i] == tiles[i + 1]) {
      res[m] = tiles[i] * 2;
      m++;
      i += 2;
    } else {
      res[m] = tiles[i];
      m++;
      i++;
    }
  }
  while (m < n) {
    res[m] = 0;
    m++;
  }
  for (i = 0; i < n; i++) {
    printf("%d ", res[i]);
  }
  printf("\n");`),
      cases: [{ stdin: ['4', '2 2 2 2'], expected: '4 4 0 0' }, { stdin: ['4', '2 0 2 4'], expected: '4 4 0 0' }, { stdin: ['4', '4 4 4 0'], expected: '8 4 0 0' }, { stdin: ['4', '0 0 0 2'], expected: '2 0 0 0' }, { stdin: ['4', '2 4 8 16'], expected: '2 4 8 16' }, { stdin: ['4', '0 0 0 0'], expected: '0 0 0 0' }, { stdin: ['6', '8 8 16 0 2 2'], expected: '16 16 4 0 0 0' }],
      note: '2048 밀기: 0 빼기 → 앞에서부터 한 번씩만 합치기 → 0 채우기'
    }),
    L({
      id: 'cp-c4-10', unit: 'c4', kind: 'write', title: '미로 출구까지 최단 칸 수', time: 15, challenge: true,
      lead: '출구까지 가장 짧은 길은 "너비 우선 탐색(BFS)"으로 찾아요. 출발점에서 1칸 만에 갈 수 있는 곳, 그다음 2칸 만에 갈 수 있는 곳…처럼 물결이 퍼지듯 넓혀 가요. 큐(앞 단원의 head·tail 줄 서기)에 갈 칸의 행·열을 넣고 앞에서부터 꺼내며, 처음 도착한 칸에 거리를 적어 두면 그것이 최단 거리예요. 한 번 적은 칸은 다시 넣지 않아서 끝없이 돌지 않아요. 네 방향은 int dr[4] = {-1, 1, 0, 0}, dc[4] = {0, 0, -1, 1}; 표로 만들면 편해요.',
      task: '첫 줄에 "높이 너비", 다음 줄들에 미로(# 벽, . 길, S 출발, E 출구)를 입력받아 상하좌우로 움직여 출구까지 가장 적게 움직인 칸 수를 "최단 거리: 6칸"처럼 보여 주세요. 갈 수 없으면 "길이 없어요"를 보여 주세요.',
      hints: ['int dist[20][20]; 을 반복으로 모두 -1 로 채우고 출발 칸만 0으로 적어요. 큐는 int qr[400], qc[400], head = 0, tail = 0; 으로 만들고 출발 칸을 넣어요.', 'while (head < tail) 에서 r = qr[head]; c = qc[head]; head++; 하고 k = 0~3 으로 네 방향 nr, nc 를 살펴요.', R`판 안이고, maze[nr][nc] != '#' 이고, dist[nr][nc] == -1 인 칸을 찾아요. 그런 칸이면 dist[nr][nc] = dist[r][c] + 1; 로 적고 qr[tail] = nr; qc[tail] = nc; tail++; 해요. 끝나고 dist[er][ec] 를 보면 돼요.`],
      starter: W([], '', '미로를 받아 출구까지 최단 칸 수를 보여 주세요'),
      solution: P([], '', R`  char maze[20][22];
  int dist[20][20], qr[400], qc[400];
  int dr[4] = {-1, 1, 0, 0};
  int dc[4] = {0, 0, -1, 1};
  int h, w, r, c, k, nr, nc, sr = 0, sc = 0, er = 0, ec = 0, head = 0, tail = 0;
  scanf("%d %d", &h, &w);
  for (r = 0; r < h; r++) {
    scanf("%s", maze[r]);
  }
  for (r = 0; r < h; r++) {
    for (c = 0; c < w; c++) {
      dist[r][c] = -1;
      if (maze[r][c] == 'S') {
        sr = r;
        sc = c;
      }
      if (maze[r][c] == 'E') {
        er = r;
        ec = c;
      }
    }
  }
  dist[sr][sc] = 0;
  qr[tail] = sr;
  qc[tail] = sc;
  tail++;
  while (head < tail) {
    r = qr[head];
    c = qc[head];
    head++;
    for (k = 0; k < 4; k++) {
      nr = r + dr[k];
      nc = c + dc[k];
      if (nr >= 0 && nr < h && nc >= 0 && nc < w && maze[nr][nc] != '#' && dist[nr][nc] == -1) {
        dist[nr][nc] = dist[r][c] + 1;
        qr[tail] = nr;
        qc[tail] = nc;
        tail++;
      }
    }
  }
  if (dist[er][ec] == -1) {
    printf("길이 없어요\n");
  } else {
    printf("최단 거리: %d칸\n", dist[er][ec]);
  }`),
      cases: [{ stdin: ['3 4', 'S..#', '.#..', '...E'], expected: '최단 거리: 5칸' }, { stdin: ['1 2', 'SE'], expected: '최단 거리: 1칸' }, { stdin: ['3 3', 'S#E', '.#.', '.#.'], expected: '길이 없어요' }, { stdin: ['5 5', 'S.#..', '.##.#', '...#.', '#.#..', '...#E'], expected: '길이 없어요' }, { stdin: ['4 5', 'S....', '####.', 'E....', '.....'], expected: '최단 거리: 10칸' }, { stdin: ['3 5', 'S...E', '.###.', '.....'], expected: '최단 거리: 4칸' }],
      note: 'BFS: 가까운 칸부터 물결처럼 넓히면 처음 닿은 거리가 최단 거리'
    }),
    // ---------- c5 시뮬레이션 ----------
    L({
      id: 'cp-c5-01', unit: 'c5', kind: 'follow', title: '복리 저금 따라 하기', time: 4,
      lead: '복리는 이자에도 다시 이자가 붙는 저금 방식이에요. 10만 원을 연 5%로 맡기면 1년 뒤 105000원, 2년 뒤에는 105000원의 5%가 또 붙어요. 시뮬레이션은 이렇게 "한 해(한 단계)씩 반복하며 값이 바뀌는 모습"을 컴퓨터로 흉내 내는 것이에요. int 끼리 나누면 소수점 아래가 버려지니, 원 단위 아래는 저절로 버려져요.',
      task: '예제를 그대로 실행해 5년 동안 돈이 어떻게 늘어나는지 확인하세요.\n1년 뒤: 105000원\n…\n5년 뒤: 127627원',
      hints: ['money * rate / 100 이 한 해의 이자예요.', '늘어난 money로 다음 해 이자를 계산하니 점점 더 빨리 늘어요.', '예제를 그대로 실행하면 완료돼요.'],
      solution: P([], '', R`  int money = 100000, rate = 5, year;
  for (year = 1; year <= 5; year++) {
    money = money + money * rate / 100;
    printf("%d년 뒤: %d원\n", year, money);
  }`),
      cases: [{ stdin: [], expected: '1년 뒤: 105000원\n2년 뒤: 110250원\n3년 뒤: 115762원\n4년 뒤: 121550원\n5년 뒤: 127627원' }],
      note: '시뮬레이션 = 규칙대로 한 단계씩 값 바꾸기를 반복'
    }),
    L({
      id: 'cp-c5-02', unit: 'c5', kind: 'change', title: '인구 증가율 고치기', time: 6,
      lead: '증가율 10%는 "지금 인구의 10%만큼 늘어난다"는 뜻이에요. 그래서 다음 해 인구 = 지금 인구 + 지금 인구 × 10 ÷ 100 이에요. 늘어난 양만 계산하고 원래 인구를 더하지 않으면 인구가 확 줄어든 것처럼 나와요.',
      task: '첫 인구, 증가율(%), 햇수를 입력받아 해마다 인구를 "1년 뒤: 1100명"처럼 보여 주세요(사람 수는 소수점 아래를 버려요). 1000, 10, 3을 넣으면 1100, 1210, 1331이에요. 지금 코드는 늘어난 사람 수만 보여 줘요. 고쳐 보세요.',
      hints: ['pop * rate / 100 은 늘어난 사람 수예요.', '거기에 원래 인구 pop을 더해야 해요.', 'pop = pop + pop * rate / 100;'],
      solution: P([], '', R`  int pop, rate, years, y;
  scanf("%d %d %d", &pop, &rate, &years);
  for (y = 1; y <= years; y++) {
    pop = pop + pop * rate / 100;
    printf("%d년 뒤: %d명\n", y, pop);
  }`),
      swap: ['pop = pop + pop * rate / 100;', 'pop = pop * rate / 100;'],
      cases: [{ stdin: ['1000', '10', '3'], expected: '1년 뒤: 1100명\n2년 뒤: 1210명\n3년 뒤: 1331명' }, { stdin: ['5000', '2', '4'], expected: '1년 뒤: 5100명\n2년 뒤: 5202명\n3년 뒤: 5306명\n4년 뒤: 5412명' }, { stdin: ['200', '50', '2'], expected: '1년 뒤: 300명\n2년 뒤: 450명' }],
      note: '늘어난 뒤 값 = 지금 값 + 늘어난 양'
    }),
    L({
      id: 'cp-c5-03', unit: 'c5', kind: 'change', title: '물 탱크 채우기 고치기', time: 7,
      lead: '탱크에 1분마다 물이 들어오지만 아래 작은 구멍으로 조금씩 새어 나가기도 해요. 그러면 1분 동안 실제로 늘어나는 양은 (들어온 양 - 새는 양)이에요. 탱크보다 많이 찰 수는 없으니 탱크 크기를 넘으면 크기로 맞춰 넘친 만큼은 버려요.',
      task: '탱크 크기, 1분에 들어오는 양, 1분에 새는 양을 입력받아(들어오는 양이 늘 더 많아요) 분마다 "1분: 3L"처럼 물의 양을 보여 주고, 다 차면 "가득 찼어요! 4분"을 보여 주세요. 10, 4, 1을 넣으면 3L, 6L, 9L, 10L이에요. 지금 코드는 새는 물을 빼먹었어요. 고쳐 보세요.',
      hints: ['지금은 들어오는 양만 더하고 있어요.', '1분마다 새는 양 leak을 빼야 해요.', 'water = water + inflow - leak;'],
      solution: P([], '', R`  int cap, inflow, leak, water = 0, minute = 0;
  scanf("%d %d %d", &cap, &inflow, &leak);
  while (water < cap) {
    minute++;
    water = water + inflow - leak;
    if (water > cap) {
      water = cap;
    }
    printf("%d분: %dL\n", minute, water);
  }
  printf("가득 찼어요! %d분\n", minute);`),
      swap: ['water = water + inflow - leak;', 'water = water + inflow;'],
      cases: [{ stdin: ['10', '4', '1'], expected: '1분: 3L\n2분: 6L\n3분: 9L\n4분: 10L\n가득 찼어요! 4분' }, { stdin: ['20', '5', '2'], expected: '1분: 3L\n2분: 6L\n3분: 9L\n4분: 12L\n5분: 15L\n6분: 18L\n7분: 20L\n가득 찼어요! 7분' }, { stdin: ['6', '7', '1'], expected: '1분: 6L\n가득 찼어요! 1분' }],
      note: '1분 동안 바뀌는 양 = 들어온 양 - 나간 양'
    }),
    L({
      id: 'cp-c5-04', unit: 'c5', kind: 'blank', title: '신호등 상태 바뀌기 빈칸', time: 7,
      lead: '신호등처럼 정해진 "상태"가 차례로 바뀌는 것을 상태 기계라고 불러요. 초록(3초) → 노랑(1초) → 빨강(2초) → 다시 초록…처럼요. C 에서는 상태를 번호(초록 0, 노랑 1, 빨강 2)로 두고, 이름은 name 배열에, 머무는 시간은 dur 배열에 적어 둬요. 남은 시간이 0이 되면 다음 번호로 넘어가는데, 2 다음은 다시 0이어야 해요. 나머지 연산 % 3 을 쓰면 0, 1, 2, 0, 1, 2…로 빙글빙글 돌아요.',
      task: '빈칸을 채워 초 수 t를 입력받아 1초부터 t초까지 매초 신호등 색을 "1초: 초록"처럼 보여 주세요.',
      hints: ['남은 시간이 0이 되면 다음 번호로 바꿔야 해요.', '다음 번호는 지금 번호 + 1 인데, 3이 되면 0으로 돌아가야 해요.', 'light = (light + 1) % 3;'],
      solution: P([], '', R`  char *name[3] = {"초록", "노랑", "빨강"};
  int dur[3] = {3, 1, 2};
  int t, sec, light = 0, left;
  scanf("%d", &t);
  left = dur[light];
  for (sec = 1; sec <= t; sec++) {
    printf("%d초: %s\n", sec, name[light]);
    left--;
    if (left == 0) {
      light = (light + 1) % 3;
      left = dur[light];
    }
  }`),
      swap: ['light = (light + 1) % 3', 'light = ___'],
      cases: [{ stdin: ['7'], expected: '1초: 초록\n2초: 초록\n3초: 초록\n4초: 노랑\n5초: 빨강\n6초: 빨강\n7초: 초록' }, { stdin: ['1'], expected: '1초: 초록' }, { stdin: ['13'], expected: '1초: 초록\n2초: 초록\n3초: 초록\n4초: 노랑\n5초: 빨강\n6초: 빨강\n7초: 초록\n8초: 초록\n9초: 초록\n10초: 노랑\n11초: 빨강\n12초: 빨강\n13초: 초록' }],
      note: '상태 기계: 지금 상태 번호 + 머무는 시간 표 + (번호 + 1) % 개수'
    }),
    L({
      id: 'cp-c5-05', unit: 'c5', kind: 'blank', title: '엘리베이터 층 이동 빈칸', time: 7,
      lead: '엘리베이터는 한 번에 한 층씩 움직여요. 목표 층보다 아래에 있으면 올라가고(+1), 위에 있으면 내려가요(-1). 목표에 닿을 때까지 while로 반복하고, 움직일 때마다 이동 수를 세요.',
      task: '빈칸을 채워 가야 할 층 수 n과 층들을 입력받아(1층에서 출발) 도착할 때마다 "5층 도착"을 보여 주고, 마지막에 "모두 13층 이동"처럼 움직인 층 수를 보여 주세요.',
      hints: ['now가 target보다 높으면 내려가야 해요.', '한 층 내려가려면 now에서 1을 빼요.', 'now -= 1;'],
      solution: P([], '', R`  int n, k, target, now = 1, moves = 0;
  scanf("%d", &n);
  for (k = 0; k < n; k++) {
    scanf("%d", &target);
    while (now != target) {
      if (now < target) {
        now += 1;
      } else {
        now -= 1;
      }
      moves++;
    }
    printf("%d층 도착\n", now);
  }
  printf("모두 %d층 이동\n", moves);`),
      swap: ['now -= 1;', 'now ___ 1;'],
      cases: [{ stdin: ['3', '5 2 8'], expected: '5층 도착\n2층 도착\n8층 도착\n모두 13층 이동' }, { stdin: ['1', '1'], expected: '1층 도착\n모두 0층 이동' }, { stdin: ['3', '10 1 3'], expected: '10층 도착\n1층 도착\n3층 도착\n모두 20층 이동' }],
      note: '목표까지 한 칸씩: while (지금 != 목표) → 올라가거나 내려가기'
    }),
    L({
      id: 'cp-c5-06', unit: 'c5', kind: 'blank', title: '줄 서기(은행 창구) 빈칸', time: 7,
      lead: '은행에 창구가 하나 있고 손님들이 문 열자마자 모두 줄을 섰어요. 앞사람 일이 끝나야 다음 사람 차례예요. 그래서 내가 기다리는 시간 = 앞사람들 일 보는 시간의 합이에요. 한 사람씩 지나갈 때마다 기다림(wait)에 그 사람의 시간을 더해 가면 돼요. 평균은 정수끼리 나누면 소수점이 사라지니 (double) 을 붙여 나눠요.',
      task: '빈칸을 채워 손님 수 n과 손님마다 일 보는 데 걸리는 분을 입력받아, "1번 손님: 0분 기다림"처럼 각자 기다린 시간과 마지막에 "평균 기다림: 3.7분"(소수 첫째 자리까지)을 보여 주세요.',
      hints: ['다음 손님은 지금 손님이 일 보는 시간만큼 더 기다려요.', 'i번 손님이 일 보는 시간은 times[i]예요.', 'wait += times[i];'],
      solution: P([], '', R`  int times[50], n, i, wait = 0, total = 0;
  scanf("%d", &n);
  for (i = 0; i < n; i++) {
    scanf("%d", &times[i]);
  }
  for (i = 0; i < n; i++) {
    printf("%d번 손님: %d분 기다림\n", i + 1, wait);
    total += wait;
    wait += times[i];
  }
  printf("평균 기다림: %.1f분\n", (double) total / n);`),
      swap: ['wait += times[i];', 'wait += ___;'],
      cases: [{ stdin: ['3', '3 5 2'], expected: '1번 손님: 0분 기다림\n2번 손님: 3분 기다림\n3번 손님: 8분 기다림\n평균 기다림: 3.7분' }, { stdin: ['1', '4'], expected: '1번 손님: 0분 기다림\n평균 기다림: 0.0분' }, { stdin: ['4', '1 1 1 1'], expected: '1번 손님: 0분 기다림\n2번 손님: 1분 기다림\n3번 손님: 2분 기다림\n4번 손님: 3분 기다림\n평균 기다림: 1.5분' }],
      note: '기다림 = 앞사람들 시간의 누적 합'
    }),
    L({
      id: 'cp-c5-07', unit: 'c5', kind: 'write', title: '공 튀기기 높이 짜기', time: 9,
      lead: '공을 떨어뜨리면 바닥에 튕겨서 처음보다 조금 낮게 올라와요. 튀어 오르는 높이가 늘 "바로 전 높이의 몇 %"라고 하면, 반복문으로 높이를 계속 줄여 가며 몇 번 튀는지 볼 수 있어요. 높이는 cm 단위 정수로 쓰고 소수점 아래는 버려요. 값이 0이 되면 반드시 멈추게 해야 끝없이 돌지 않아요.',
      task: '처음 높이(cm)와 튀어 오르는 비율(%)을 입력받아, 튀어 오른 높이를 "1번째: 50cm"처럼 한 줄씩 보여 주세요. 새 높이 = 전 높이 × 비율 ÷ 100(몫)이고, 새 높이가 0이 되면 멈춰요(0cm 줄은 안 써요). 마지막에 "모두 6번 튀었어요"를 보여 주세요.\n예) 100, 50 → 50, 25, 12, 6, 3, 1cm 그리고 모두 6번',
      hints: ['int h, r, count = 0; scanf("%d %d", &h, &r); 로 시작해요.', 'while (1) 안에서 h = h * r / 100; 을 하고, h == 0 이면 break; 해요.', R`0이 아니면 count++; printf("%d번째: %dcm\n", count, h); 반복이 끝나면 printf("모두 %d번 튀었어요\n", count);`],
      starter: W([], '', '처음 높이와 비율을 받아 튀어 오르는 높이를 보여 주세요'),
      solution: P([], '', R`  int h, r, count = 0;
  scanf("%d %d", &h, &r);
  while (1) {
    h = h * r / 100;
    if (h == 0) {
      break;
    }
    count++;
    printf("%d번째: %dcm\n", count, h);
  }
  printf("모두 %d번 튀었어요\n", count);`),
      cases: [{ stdin: ['100', '50'], expected: '1번째: 50cm\n2번째: 25cm\n3번째: 12cm\n4번째: 6cm\n5번째: 3cm\n6번째: 1cm\n모두 6번 튀었어요' }, { stdin: ['200', '80'], expected: '1번째: 160cm\n2번째: 128cm\n3번째: 102cm\n4번째: 81cm\n5번째: 64cm\n6번째: 51cm\n7번째: 40cm\n8번째: 32cm\n9번째: 25cm\n10번째: 20cm\n11번째: 16cm\n12번째: 12cm\n13번째: 9cm\n14번째: 7cm\n15번째: 5cm\n16번째: 4cm\n17번째: 3cm\n18번째: 2cm\n19번째: 1cm\n모두 19번 튀었어요' }, { stdin: ['10', '5'], expected: '모두 0번 튀었어요' }],
      note: '줄어드는 반복: 값이 0이 되면 멈추게 해야 끝이 나요.'
    }),
    L({
      id: 'cp-c5-08', unit: 'c5', kind: 'write', title: '동전 던지기 실험(시작값 고정) 짜기', time: 9,
      lead: '동전을 많이 던질수록 앞면이 나오는 비율은 2분의 1(50%)에 가까워져요. 이런 실험을 컴퓨터로 해 볼 수 있어요. rand() % 2 는 0 또는 1이니, 0을 앞면으로 보면 동전 던지기가 돼요. srand(시작값)으로 고정하면 같은 결과가 다시 나와서 채점할 수 있어요. 같은 시작값이면 이 사이트의 C 에서는 늘 같은 결과가 나와요. 다만 rand() 가 내는 수의 순서는 C 컴파일러마다 달라서, 다른 C 에서 돌리면 수가 달라질 수 있어요. printf 에서 % 글자 자체를 찍고 싶으면 %% 처럼 두 번 써요.',
      task: '시작값과 던질 횟수 n을 입력받아, srand(시작값) 뒤에 rand() % 2 를 n번 해서(0이면 앞면) 앞·뒤 횟수와 비율을 보여 주세요. 이 사이트의 C 에서는 시작값 1, 10번이면\n앞: 8번\n뒤: 2번\n앞 비율: 80.0%\n처럼 나와요. 비율은 앞 횟수 × 100 ÷ n 을 소수 첫째 자리까지 보여 줘요.',
      hints: ['#include <stdlib.h> 를 넣고 seed 와 n 을 받은 뒤 srand(seed);', 'for 반복으로 n번 rand() % 2 == 0 이면 front++; 해요. 뒤 횟수는 n - front예요.', R`printf("앞 비율: %.1f%%\n", front * 100.0 / n);`],
      starter: W(['stdlib'], '', '시작값과 횟수를 받아 동전 던지기 실험을 해 보세요'),
      solution: P(['stdlib'], '', R`  int seed, n, i, front = 0;
  scanf("%d %d", &seed, &n);
  srand(seed);
  for (i = 0; i < n; i++) {
    if (rand() % 2 == 0) {
      front++;
    }
  }
  printf("앞: %d번\n", front);
  printf("뒤: %d번\n", n - front);
  printf("앞 비율: %.1f%%\n", front * 100.0 / n);`),
      cases: [{ stdin: ['1', '10'], expected: '앞: 8번\n뒤: 2번\n앞 비율: 80.0%' }, { stdin: ['42', '1000'], expected: '앞: 499번\n뒤: 501번\n앞 비율: 49.9%' }, { stdin: ['7', '1'], expected: '앞: 0번\n뒤: 1번\n앞 비율: 0.0%' }],
      note: '같은 실행기에서 같은 시작값 → 같은 무작위 결과, 많이 던질수록 비율은 50%에 가까워져요.'
    }),
    L({
      id: 'cp-c5-09', unit: 'c5', kind: 'write', title: '전염병 퍼지기(SIR 모형) 단순판', time: 15, challenge: true,
      lead: 'SIR 모형은 사람들을 세 무리로 나눠 병이 퍼지는 모습을 흉내 내요. S는 아직 안 걸린 사람, I는 지금 아픈 사람, R은 나은 사람이에요. 하루마다 ① 새로 걸리는 사람 = S × I × b ÷ (100 × N) (몫), ② 새로 낫는 사람 = I × g ÷ 100 (몫)을 구해요. 그다음 S에서 새 환자를 빼요. I에는 새 환자를 더하고 나은 사람을 빼요. R에는 나은 사람을 더해요. b는 옮기는 정도(%), g는 낫는 정도(%), N은 전체 인원이에요. ①과 ②는 모두 그날 아침의 값으로 계산해야 하니, 둘 다 먼저 계산한 다음 S, I, R 을 바꿔요.',
      task: '전체 N, 처음 환자 수, b, g, 날 수 D를 한 줄에 빈칸으로 띄어 입력받아요. 처음 S는 N - 처음 환자, R은 0이에요. "0일: S=990 I=10 R=0"부터 D일까지 하루 한 줄씩 보여 주세요.\n예) 1000 10 50 20 2 →\n0일: S=990 I=10 R=0\n1일: S=986 I=12 R=2\n2일: S=981 I=15 R=4',
      hints: ['scanf("%d %d %d %d %d", &N, &i0, &b, &g, &D); 로 받고 s = N - i0; in = i0; r = 0; 으로 시작해요.', 'for (day = 1; day <= D; day++) 안에서 newI = s * in * b / (100 * N); newR = in * g / 100; 을 먼저 둘 다 계산해요.', R`그다음 s -= newI; in += newI - newR; r += newR; 하고 printf("%d일: S=%d I=%d R=%d\n", day, s, in, r);`],
      starter: W([], '', '다섯 수를 받아 날마다 S, I, R 을 보여 주세요'),
      solution: P([], '', R`  int N, i0, b, g, D, s, in, r, day, newI, newR;
  scanf("%d %d %d %d %d", &N, &i0, &b, &g, &D);
  s = N - i0;
  in = i0;
  r = 0;
  printf("0일: S=%d I=%d R=%d\n", s, in, r);
  for (day = 1; day <= D; day++) {
    newI = s * in * b / (100 * N);
    newR = in * g / 100;
    s -= newI;
    in += newI - newR;
    r += newR;
    printf("%d일: S=%d I=%d R=%d\n", day, s, in, r);
  }`),
      cases: [{ stdin: ['1000 10 50 20 2'], expected: '0일: S=990 I=10 R=0\n1일: S=986 I=12 R=2\n2일: S=981 I=15 R=4' }, { stdin: ['1000 10 50 20 10'], expected: '0일: S=990 I=10 R=0\n1일: S=986 I=12 R=2\n2일: S=981 I=15 R=4\n3일: S=974 I=19 R=7\n4일: S=965 I=25 R=10\n5일: S=953 I=32 R=15\n6일: S=938 I=41 R=21\n7일: S=919 I=52 R=29\n8일: S=896 I=65 R=39\n9일: S=867 I=81 R=52\n10일: S=832 I=100 R=68' }, { stdin: ['500 0 80 10 3'], expected: '0일: S=500 I=0 R=0\n1일: S=500 I=0 R=0\n2일: S=500 I=0 R=0\n3일: S=500 I=0 R=0' }, { stdin: ['100 20 0 50 3'], expected: '0일: S=80 I=20 R=0\n1일: S=80 I=10 R=10\n2일: S=80 I=5 R=15\n3일: S=80 I=3 R=17' }, { stdin: ['200 50 90 100 2'], expected: '0일: S=150 I=50 R=0\n1일: S=117 I=33 R=50\n2일: S=100 I=17 R=83' }, { stdin: ['1000 1 30 10 0'], expected: '0일: S=999 I=1 R=0' }],
      note: 'SIR: 안 걸림 → 아픔 → 나음, 하루씩 옮겨 가는 사람 수를 계산해요.'
    }),
    L({
      id: 'cp-c5-10', unit: 'c5', kind: 'write', title: '몬테카를로로 원주율 어림', time: 15, challenge: true,
      lead: '한 변이 1000인 정사각형 판에 점을 아무렇게나 많이 찍어요. 반지름 1000인 원의 4분의 1 조각(x² + y² ≤ 1000000인 부분) 안에 드는 점의 비율은 넓이 비율인 (원주율 ÷ 4)에 가까워져요. 그래서 원주율 ≈ 4 × (안에 든 점 수) ÷ (전체 점 수)예요. 이렇게 무작위로 많이 해 봐서 답을 어림하는 방법을 몬테카를로 방법이라고 해요. rand() % 1001 은 0~1000 사이의 정수라서, 점의 자리를 정수로 두면 소수 계산 없이 정확히 비교할 수 있어요.',
      task: '시작값과 점의 수 n을 입력받아 srand(시작값) 뒤에 점마다 x = rand() % 1001, y = rand() % 1001 순서로 뽑아요. x*x + y*y <= 1000000 이면 안에 든 점이에요. 안에 든 점 수와 원주율 어림을 보여 주세요. 이 사이트의 C 에서는 시작값 1, 점 10개면\n안에 든 점: 7개\n원주율 어림: 2.800\n처럼 나와요(rand() 순서는 C 컴파일러마다 달라서 다른 C 에서는 수가 달라요). 핵심은 점이 많을수록 3.14…에 가까워진다는 거예요. 원주율 어림은 4.0 × 안 ÷ n 을 소수 셋째 자리까지 보여 줘요.',
      hints: ['#include <stdlib.h>, seed 와 n 을 받고 srand(seed); inside = 0;', 'for 반복 n번: x 를 먼저, y 를 나중에 뽑아요(순서가 바뀌면 결과가 달라져요). x * x + y * y <= 1000000 이면 inside++;', R`printf("안에 든 점: %d개\n", inside); 다음 printf("원주율 어림: %.3f\n", 4.0 * inside / n);`],
      starter: W(['stdlib'], '', '시작값과 점의 수를 받아 원주율을 어림해 보세요'),
      solution: P(['stdlib'], '', R`  int seed, n, k, x, y, inside = 0;
  scanf("%d %d", &seed, &n);
  srand(seed);
  for (k = 0; k < n; k++) {
    x = rand() % 1001;
    y = rand() % 1001;
    if (x * x + y * y <= 1000000) {
      inside++;
    }
  }
  printf("안에 든 점: %d개\n", inside);
  printf("원주율 어림: %.3f\n", 4.0 * inside / n);`),
      cases: [{ stdin: ['1', '10'], expected: '안에 든 점: 7개\n원주율 어림: 2.800' }, { stdin: ['2', '100'], expected: '안에 든 점: 79개\n원주율 어림: 3.160' }, { stdin: ['42', '1000'], expected: '안에 든 점: 801개\n원주율 어림: 3.204' }, { stdin: ['7', '1'], expected: '안에 든 점: 1개\n원주율 어림: 4.000' }, { stdin: ['3', '20000'], expected: '안에 든 점: 15621개\n원주율 어림: 3.124' }],
      note: '몬테카를로: 무작위로 많이 해 보고 비율로 어림하기 — 점이 많을수록 3.14…에 가까워져요.'
    })
  ]
};
export default course;
