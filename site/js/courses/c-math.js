// 수학과 함께 코딩(C-3) C: 4단원 × 10개. 학년·수학 단원은 2022 개정 교육과정 기준.
// 목록은 확인-수학과함께-시안.html 3절(승인) — Python 판(py-math.js)과 id 순서·주제·단원·활동 종류가 1:1 로 같다.
// 수학 글(math·check)의 분수는 [[분자|분모]], 제곱근은 √{…}. 코드는 String.raw 로 써서 C 의 \n 을 그대로 둔다.
// C 다운 점: 정수 나눗셈(7 / 2 = 3)과 (double) 바꾸기, 0부터 세는 정해진 칸, %d·%.2f 자리, 값 하나만 돌려주는 함수.
// picoc 은 변수 길이 배열을 못 쓰므로 배열 크기는 수로 쓴다. 한 줄씩 보기(c-trace)가 M_PI 를 몰라 π 는 직접 적는다.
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

// 최대공약수 함수(유클리드 호제법) — 여러 실습이 함께 쓴다.
const GCD = R`int gcd(int a, int b) {
  int r;
  while (b != 0) {
    r = a % b;
    a = b;
    b = r;
  }
  return a;
}`;

const course = {
  lang: 'c', name: 'C', josa: '를', ext: 'c', math: true,
  units: [
    { id: 'n1', title: '수와 연산', goal: '약수·소수·최대공약수·소수(小數)의 규칙을 코드로 찾아낼 수 있어요' },
    { id: 'n2', title: '문자와 식·함수', goal: '함수의 값을 표로 만들고 방정식의 해를 코드로 찾을 수 있어요' },
    { id: 'n3', title: '도형과 측정', goal: '도형의 길이·넓이·각을 공식으로 계산하고 성질을 확인할 수 있어요' },
    { id: 'n4', title: '확률과 통계', goal: '자료를 정리하고 경우의 수와 확률을 직접 세어 볼 수 있어요' }
  ],
  lessons: [
    // ---------- ① 수와 연산 ----------
    L({
      id: 'cm-n1-01', unit: 'n1', kind: 'follow', title: '약수를 모두 찾아 보여 주기', time: 4,
      grade: '중1', topic: '소인수분해', needs: '반복·나머지',
      lead: '24를 나누어떨어지게 하는 수를 24의 약수라고 해요. "나누어떨어진다"는 나머지가 0이라는 뜻이니, 1부터 24까지 하나씩 나눠 보고 나머지(%)가 0인 수만 보여 주면 돼요. 보여 줄 때마다 count 상자를 1씩 늘리면 약수의 개수도 함께 셀 수 있어요.',
      task: '예제를 그대로 실행해 24의 약수와 약수의 개수를 확인하세요. 실행한 뒤에는 n을 다른 수로 바꿔 봐도 좋아요.',
      hints: ['n % d 는 n을 d로 나눈 나머지예요.', '나머지가 0인 d만 printf("%d ", d) 로 보여 주고 count++ 해요.', '그대로 실행하면 완료돼요.'],
      solution: P([], '', R`  int n = 24, d, count = 0;
  for (d = 1; d <= n; d++) {
    if (n % d == 0) {
      printf("%d ", d);
      count++;
    }
  }
  printf("\n");
  printf("약수의 개수: %d\n", count);`),
      cases: [{ stdin: [], expected: '1 2 3 4 6 8 12 24\n약수의 개수: 8' }],
      math: '24 ÷ d 의 나머지가 0 이면 d 는 24 의 약수예요.\n24 = 2³ × 3 → 약수의 개수 = (3 + 1) × (1 + 1) = 8',
      check: '24 = 2³ × 3 이라 약수는 (3 + 1) × (1 + 1) = 8개 — 코드로 센 개수와 같아요.',
      note: 'n % d == 0 → d 는 n 의 약수 · count++ → count 를 1 늘려요'
    }),
    L({
      id: 'cm-n1-02', unit: 'n1', kind: 'blank', title: '소수인지 판별하기', time: 5,
      grade: '중1', topic: '소인수분해', needs: '반복·조건',
      lead: '소수는 1보다 큰 자연수 중에서 약수가 1과 자기 자신, 딱 두 개뿐인 수예요. 그러니 약수의 개수를 세어 2개이면 소수, 아니면 소수가 아니에요.',
      task: '빈칸을 채워 입력한 수가 소수인지 알려 주세요. 13을 넣으면 "13: 소수", 21을 넣으면 "21: 소수 아님"이 나와야 해요.',
      hints: ['약수인지 알아보려면 나머지가 얼마인지 보면 돼요.', '나누어떨어지면 나머지가 0이에요.', 'if (n % d == 0) {'],
      solution: P([], '', R`  int n, d, count = 0;
  scanf("%d", &n);
  for (d = 1; d <= n; d++) {
    if (n % d == 0) {
      count++;
    }
  }
  if (count == 2) {
    printf("%d: 소수\n", n);
  } else {
    printf("%d: 소수 아님\n", n);
  }`),
      swap: ['n % d == 0', 'n % d == ___'],
      cases: [{ stdin: ['13'], expected: '13: 소수' }, { stdin: ['21'], expected: '21: 소수 아님' }, { stdin: ['1'], expected: '1: 소수 아님' }, { stdin: ['2'], expected: '2: 소수' }],
      math: '소수: 1 보다 크고, 약수가 1 과 자기 자신뿐인 자연수\n13 의 약수는 1, 13 → 소수 · 21 = 3 × 7 → 합성수',
      check: '1 은 약수가 1 하나뿐이라 소수도 합성수도 아니에요.',
      note: '약수의 개수가 2 → 소수'
    }),
    L({
      id: 'cm-n1-03', unit: 'n1', kind: 'blank', title: '에라토스테네스의 체', time: 7,
      grade: '중1', topic: '소인수분해', needs: '배열·반복',
      lead: '옛 그리스의 에라토스테네스는 소수를 체로 거르듯 찾았어요. 2를 남기고 2의 배수를 모두 지우고, 3을 남기고 3의 배수를 지우고… 이렇게 하면 끝까지 지워지지 않은 수가 소수예요. C에는 참·거짓을 한꺼번에 채우는 기능이 없어서, 칸 101개짜리 배열 is_prime 을 만들고 반복으로 모두 1(아직 안 지워짐)로 채워요. 지우면 0이에요. 칸은 0번부터 세니 0번 칸~100번 칸이 수 0~100을 맡아요.',
      task: '빈칸을 채워 100 이하의 소수를 모두 보여 주고, 그 개수도 출력하세요. j 가 한 번에 얼마씩 커져야 i의 배수만 골라 지울 수 있을까요?',
      hints: ['i의 배수는 i, 2i, 3i … 처럼 i씩 커져요.', 'j += 간격 의 간격이 i이면 i의 배수를 차례로 지나가요.', 'for (j = i * i; j <= 100; j += i) {'],
      solution: P([], '', R`  int is_prime[101];
  int i, j, count = 0;
  for (i = 0; i <= 100; i++) {
    is_prime[i] = 1;
  }
  is_prime[0] = 0;
  is_prime[1] = 0;
  for (i = 2; i <= 10; i++) {
    if (is_prime[i]) {
      for (j = i * i; j <= 100; j += i) {
        is_prime[j] = 0;
      }
    }
  }
  for (i = 0; i <= 100; i++) {
    if (is_prime[i]) {
      printf("%d ", i);
      count++;
    }
  }
  printf("\n");
  printf("소수의 개수: %d\n", count);`),
      swap: ['j += i)', 'j += ___)'],
      cases: [{ stdin: [], expected: '2 3 5 7 11 13 17 19 23 29 31 37 41 43 47 53 59 61 67 71 73 79 83 89 97\n소수의 개수: 25' }],
      math: '2 부터 차례로, 남아 있는 수의 배수를 모두 지워요.\n10 × 10 = 100 이라 10 이하의 소수 2, 3, 5, 7 의 배수만 지우면 끝나요.',
      check: '100 이하의 소수는 25개 — 체에 끝까지 남은 수가 바로 소수예요.',
      note: 'int is_prime[101]; → 0번~100번, 칸 101개 · C 에서 1 은 참, 0 은 거짓'
    }),
    L({
      id: 'cm-n1-04', unit: 'n1', kind: 'write', title: '소인수분해하기', time: 10,
      grade: '중1', topic: '소인수분해', needs: 'while·조건',
      lead: '소인수분해는 자연수를 소수들의 곱으로 나타내는 거예요. 2로 나누어떨어지는 동안 계속 나누고, 더 안 되면 3으로, 그다음 4, 5 …로 나눠 가면 나눈 수가 저절로 소수가 돼요. 같은 수를 몇 번 나눴는지 세면 거듭제곱의 지수가 나와요. C에는 글자들을 " × "로 이어 붙이는 기능이 없으니, "첫 번째인가요?"를 기억하는 상자 first 를 두고 두 번째부터만 앞에 " ×"를 찍어요.',
      task: '자연수를 입력받아 소인수분해 결과를 보여 주세요. 컴퓨터 글자로는 2³ 을 2^3 으로 써요.\n360 을 넣으면 → 360 = 2^3 × 3^2 × 5\n84 를 넣으면 → 84 = 2^2 × 3 × 7\n97 을 넣으면 → 97 = 97',
      hints: ['먼저 printf("%d =", n) 을 찍고, p = 2 부터 m 이 1 이 될 때까지 반복하세요. 안쪽에서는 m % p == 0 인 동안 m 을 p 로 나누고 횟수 k 를 세요.', 'k 가 1 이상이면, first 가 0 일 때만 " ×" 를 먼저 찍고, k 가 1 이면 " %d", 2 이상이면 " %d^%d" 로 찍은 뒤 first = 0 으로 바꿔요.', R`int n, m, p = 2, k, first = 1;
scanf("%d", &n);
m = n;
printf("%d =", n);
while (m > 1) {
  k = 0;
  while (m % p == 0) {
    m = m / p;
    k++;
  }
  if (k > 0) {
    if (first == 0) printf(" ×");
    if (k == 1) printf(" %d", p);
    else printf(" %d^%d", p, k);
    first = 0;
  }
  p++;
}
printf("\n");`],
      starter: P([], '', '  // 자연수를 입력받아 소인수분해 결과를 보여 주세요\n'),
      solution: P([], '', R`  int n, m, p = 2, k, first = 1;
  scanf("%d", &n);
  m = n;
  printf("%d =", n);
  while (m > 1) {
    k = 0;
    while (m % p == 0) {
      m = m / p;
      k++;
    }
    if (k > 0) {
      if (first == 0) printf(" ×");
      if (k == 1) printf(" %d", p);
      else printf(" %d^%d", p, k);
      first = 0;
    }
    p++;
  }
  printf("\n");`),
      cases: [{ stdin: ['360'], expected: '360 = 2^3 × 3^2 × 5' }, { stdin: ['84'], expected: '84 = 2^2 × 3 × 7' }, { stdin: ['97'], expected: '97 = 97' }],
      math: '360 = 2 × 2 × 2 × 3 × 3 × 5 = 2³ × 3² × 5\n같은 소인수의 곱은 거듭제곱으로 나타내요.',
      check: '소인수분해의 결과는 곱하는 순서만 다를 뿐 단 한 가지예요 — 2³ × 3² × 5 = 8 × 9 × 5 = 360.',
      note: '정수끼리 m / p 는 몫만 남아요 — 나누어떨어질 때만 나누니 딱 맞아요.'
    }),
    L({
      id: 'cm-n1-05', unit: 'n1', kind: 'change', title: '유클리드 호제법으로 최대공약수', time: 6,
      grade: '중1', topic: '최대공약수와 최소공배수', needs: 'while',
      lead: '두 수 a, b의 최대공약수는 "b와, a를 b로 나눈 나머지"의 최대공약수와 같아요. 이 성질로 나머지가 0이 될 때까지 바꿔 가며 나누는 방법을 유클리드 호제법이라고 해요. C에서는 두 상자의 값을 한꺼번에 바꿀 수 없어서, 나머지를 잠깐 r 상자에 담아 두고 a ← b, b ← r 순서로 옮겨요.',
      task: '지금 코드는 나머지(%) 대신 몫(/)을 쓰고 있어서 84와 36의 최대공약수가 틀리게 나와요. 한 곳을 고쳐 "최대공약수: 12"가 나오게 하세요.',
      hints: ['호제법은 몫이 아니라 나머지를 써요.', '나머지를 구하는 기호는 % 예요.', 'r = a % b;'],
      solution: P([], '', R`  int a, b, r;
  scanf("%d", &a);
  scanf("%d", &b);
  while (b != 0) {
    r = a % b;
    a = b;
    b = r;
  }
  printf("최대공약수: %d\n", a);`),
      swap: ['r = a % b;', 'r = a / b;'],
      cases: [{ stdin: ['84', '36'], expected: '최대공약수: 12' }, { stdin: ['17', '5'], expected: '최대공약수: 1' }, { stdin: ['100', '75'], expected: '최대공약수: 25' }],
      math: 'a 를 b 로 나눈 나머지가 r 이면 (a 와 b 의 최대공약수) = (b 와 r 의 최대공약수)\n84 = 36 × 2 + 12 → 36 = 12 × 3 + 0 → 최대공약수 12',
      check: '나머지가 0 이 되기 바로 전의 나누는 수가 최대공약수예요 — 84 와 36 은 12.',
      note: '정수끼리 a / b 는 몫, a % b 는 나머지예요.'
    }),
    L({
      id: 'cm-n1-06', unit: 'n1', kind: 'write', title: '최소공배수 함수 만들기', time: 7,
      grade: '중1', topic: '최대공약수와 최소공배수', needs: '함수',
      lead: '두 수의 곱은 "최대공약수 × 최소공배수"와 같아요. 그래서 최대공약수만 구할 줄 알면, 두 수의 곱을 최대공약수로 나눠 최소공배수를 바로 얻을 수 있어요. 최대공약수 함수 gcd는 이미 만들어 두었어요. C에서는 함수를 쓰기 전에(main 보다 위에) 만들어 두어야 해요.',
      task: 'gcd를 이용해 최소공배수를 돌려주는 함수 int lcm(int a, int b)를 gcd 아래에 만들고, 아래처럼 세 줄을 출력하세요.\n12와 18의 최소공배수: 36\n4와 6의 최소공배수: 12\n9와 5의 최소공배수: 45',
      hints: ['int lcm(int a, int b) { … } 를 gcd 아래, main 위에 만들고 return 으로 값을 돌려주세요.', '최소공배수 = a * b / gcd(a, b) 예요. 정수끼리라 몫이 나오는데, 나누어떨어지니 딱 맞아요.', R`int lcm(int a, int b) {
  return a * b / gcd(a, b);
}

int main() {
  printf("12와 18의 최소공배수: %d\n", lcm(12, 18));
  printf("4와 6의 최소공배수: %d\n", lcm(4, 6));
  printf("9와 5의 최소공배수: %d\n", lcm(9, 5));
  return 0;
}`],
      starter: P([], GCD + '\n\n// 여기에 lcm 함수를 만드세요', '  // lcm 으로 세 줄을 출력하세요\n'),
      solution: P([], GCD + R`

int lcm(int a, int b) {
  return a * b / gcd(a, b);
}`, R`  printf("12와 18의 최소공배수: %d\n", lcm(12, 18));
  printf("4와 6의 최소공배수: %d\n", lcm(4, 6));
  printf("9와 5의 최소공배수: %d\n", lcm(9, 5));`),
      cases: [{ stdin: [], expected: '12와 18의 최소공배수: 36\n4와 6의 최소공배수: 12\n9와 5의 최소공배수: 45' }],
      math: '최소공배수 = [[a × b|최대공약수]]\n12 × 18 = 216, 최대공약수 6 → [[216|6]] = 36',
      check: '최대공약수 × 최소공배수 = 두 수의 곱 — 6 × 36 = 12 × 18 = 216 이에요.',
      note: '함수 안에서 위에 만든 다른 함수(gcd)를 불러 쓸 수 있어요.'
    }),
    L({
      id: 'cm-n1-07', unit: 'n1', kind: 'write', title: '분수를 기약분수로 줄이기', time: 7,
      grade: '중1', topic: '정수와 유리수', needs: '함수',
      lead: '분자와 분모를 둘의 최대공약수로 나누면 더 이상 약분되지 않는 기약분수가 돼요. C에는 최대공약수를 구해 주는 기본 함수가 없어서 gcd 를 직접 만들어요. 또 C의 함수는 값을 하나만 돌려줄 수 있어서, gcd 는 최대공약수만 돌려주고 분자·분모를 나누는 일은 main 에서 해요.',
      task: '최대공약수 함수 int gcd(int a, int b)를 만들고, 분자와 분모를 차례로 입력받아 기약분수로 줄여 주세요. 코드 출력에서는 분수를 컴퓨터 글자 18/24 처럼 써요.\n18, 24 → 18/24 → 3/4\n35, 49 → 35/49 → 5/7',
      hints: ['gcd 는 호제법으로 만들어요: b 가 0 이 아닌 동안 r = a % b; a = b; b = r; 그리고 return a;', 'main 에서 g = gcd(a, b) 를 구한 뒤 printf("%d/%d → %d/%d\\n", a, b, a / g, b / g) 해요.', R`int gcd(int a, int b) {
  int r;
  while (b != 0) {
    r = a % b;
    a = b;
    b = r;
  }
  return a;
}

int main() {
  int a, b, g;
  scanf("%d", &a);
  scanf("%d", &b);
  g = gcd(a, b);
  printf("%d/%d → %d/%d\n", a, b, a / g, b / g);
  return 0;
}`],
      starter: P([], '// 여기에 gcd 함수를 만드세요', '  // 분자와 분모를 입력받아 기약분수로 보여 주세요\n'),
      solution: P([], GCD, R`  int a, b, g;
  scanf("%d", &a);
  scanf("%d", &b);
  g = gcd(a, b);
  printf("%d/%d → %d/%d\n", a, b, a / g, b / g);`),
      cases: [{ stdin: ['18', '24'], expected: '18/24 → 3/4' }, { stdin: ['35', '49'], expected: '35/49 → 5/7' }, { stdin: ['7', '9'], expected: '7/9 → 7/9' }],
      math: '분자와 분모를 최대공약수로 나누면 기약분수가 돼요.\n[[18|24]] = [[18 ÷ 6|24 ÷ 6]] = [[3|4]]',
      check: '기약분수는 분자와 분모의 최대공약수가 1 이에요 — [[3|4]], [[5|7]] 처럼요.',
      note: 'C 함수는 값을 하나만 돌려줘요 — 두 값이 필요하면 하나는 main 에서 계산해요.'
    }),
    L({
      id: 'cm-n1-08', unit: 'n1', kind: 'blank', title: '분수를 소수로 — 순환마디 찾기', time: 9,
      grade: '중2', topic: '유리수와 순환소수', needs: '배열·반복',
      lead: '분수를 소수로 바꾸는 나눗셈은 "나머지 × 10 을 다시 나누기"의 되풀이예요. 그런데 b로 나눈 나머지는 0부터 b − 1 중 하나뿐이라, 언젠가 전에 나왔던 나머지가 다시 나와요. 그 순간부터 숫자가 똑같이 되풀이되는데, 그 되풀이되는 부분이 순환마디예요. 지금까지 나온 나머지는 배열 rems 에, 몫 숫자는 배열 digits 에 같은 번호로 차례로 담고, 새 나머지가 rems 의 몇 번 칸에 이미 있는지 반복으로 찾아요. 교과서에서는 순환마디 양 끝에 점을 찍지만, 여기서는 괄호로 0.(142857)처럼 보여 줘요.',
      task: '빈칸을 채워 분수를 소수로 바꿔 주세요. 나머지가 0이 되면 유한소수로, 전에 나온 나머지가 다시 나오면 순환마디를 괄호로 묶어 보여 줘요.\n1, 7 → 0.(142857)\n5, 12 → 0.41(6)\n1, 4 → 0.25',
      hints: ['안쪽 for 는 rems 의 0번 칸부터 len − 1 번 칸까지 보며, 지금 나머지 r 과 같은 칸을 찾아요.', 'rems[i] 가 지금 나머지 r 과 같으면 그 칸 번호 i 가 되풀이의 시작이에요.', 'if (rems[i] == r) start = i;'],
      solution: P([], '', R`  int digits[100];
  int rems[100];
  int a, b, r, i, len = 0, start = -1;
  scanf("%d", &a);
  scanf("%d", &b);
  r = a % b;
  while (r != 0) {
    start = -1;
    for (i = 0; i < len; i++) {
      if (rems[i] == r) start = i;
    }
    if (start != -1) break;
    rems[len] = r;
    r = r * 10;
    digits[len] = r / b;
    r = r % b;
    len++;
  }
  printf("%d.", a / b);
  for (i = 0; i < len; i++) {
    if (i == start) printf("(");
    printf("%d", digits[i]);
  }
  if (start != -1) printf(")");
  printf("\n");`),
      swap: ['if (rems[i] == r)', 'if (rems[i] == ___)'],
      cases: [{ stdin: ['1', '7'], expected: '0.(142857)' }, { stdin: ['5', '12'], expected: '0.41(6)' }, { stdin: ['1', '4'], expected: '0.25' }],
      math: '[[a|b]] 를 나눌 때 나머지는 0, 1, …, b − 1 중 하나 → 언젠가 같은 나머지가 다시 나와요.\n[[1|7]] = 0.142857142857… → 순환마디 142857',
      check: '기약분수의 분모를 소인수분해해 2 와 5 뿐이면 유한소수, 다른 소인수가 있으면 순환소수 — [[1|4]] 은 유한, [[5|12]] 는 순환이에요.',
      note: 'break → 반복을 바로 멈춰요 · 배열 칸은 0번부터 세요'
    }),
    L({
      id: 'cm-n1-09', unit: 'n1', kind: 'write', title: '√2 를 반으로 나눠 가며 찾기', time: 9,
      grade: '중3', topic: '제곱근과 실수', needs: 'while·실수',
      lead: '√2 는 제곱해서 2가 되는 양수예요. 1² = 1, 2² = 4 이니 √2 는 1과 2 사이에 있어요. 그 가운데 1.5를 제곱하면 2.25로 2보다 크니, √2 는 1과 1.5 사이에 있지요. 이렇게 범위를 계속 반으로 줄이면 √2 에 얼마든지 가까이 갈 수 있어요. 소수를 다루니 상자는 int 가 아니라 double 로 만들어요.',
      task: 'lo = 1, hi = 2 에서 시작해, 범위 hi − lo 가 0.000001 이하가 될 때까지 반으로 줄이세요. 그다음 아래처럼 세 줄을 보여 주세요(%.4f 로 소수 넷째 자리까지).\n√2 ≈ 1.4142\n제곱하면 2.0000\n반으로 나눈 횟수: 20',
      hints: ['double lo = 1, hi = 2, mid; int count = 0; 을 만들고 while (hi - lo > 0.000001) 안에서 mid = (lo + hi) / 2; 를 구하세요.', 'mid * mid < 2 이면 √2 는 mid 보다 크니 lo = mid, 아니면 hi = mid. 한 번 돌 때마다 count++ 하세요.', R`double lo = 1, hi = 2, mid;
int count = 0;
while (hi - lo > 0.000001) {
  mid = (lo + hi) / 2;
  if (mid * mid < 2) {
    lo = mid;
  } else {
    hi = mid;
  }
  count++;
}
printf("√2 ≈ %.4f\n", lo);
printf("제곱하면 %.4f\n", lo * lo);
printf("반으로 나눈 횟수: %d\n", count);`],
      starter: P([], '', '  // lo = 1, hi = 2 에서 시작해 √2 를 찾아 보세요\n'),
      solution: P([], '', R`  double lo = 1, hi = 2, mid;
  int count = 0;
  while (hi - lo > 0.000001) {
    mid = (lo + hi) / 2;
    if (mid * mid < 2) {
      lo = mid;
    } else {
      hi = mid;
    }
    count++;
  }
  printf("√2 ≈ %.4f\n", lo);
  printf("제곱하면 %.4f\n", lo * lo);
  printf("반으로 나눈 횟수: %d\n", count);`),
      cases: [{ stdin: [], expected: '√2 ≈ 1.4142\n제곱하면 2.0000\n반으로 나눈 횟수: 20' }],
      math: '1² = 1 < 2 < 4 = 2² 이라 1 < √2 < 2\n가운데 값 m 의 제곱이 2 보다 작으면 √2 는 m 보다 크고, 크면 m 보다 작아요.',
      check: '√2 = 1.41421356… 는 끝없이 이어지고 순환하지도 않는 무리수예요.',
      note: 'lo 가 double 이라 (lo + hi) / 2 는 소수까지 계산돼요 — int 였다면 1 에서 멈춰요.'
    }),
    L({
      id: 'cm-n1-10', unit: 'n1', kind: 'change', title: '10진수를 2진수로 바꾸기', time: 6,
      grade: '고등', topic: '수와 진법(정보 연계)', needs: 'while·배열',
      lead: '컴퓨터는 0과 1 두 숫자만 쓰는 2진법으로 수를 다뤄요. 10진수를 2로 계속 나누면서 나머지를 적고, 그 나머지를 아래에서부터 거꾸로 읽으면 2진수가 돼요. 13 → 나머지 1, 0, 1, 1 → 거꾸로 읽어 1101. 여기서는 나머지를 배열 bits 의 0번 칸부터 차례로 담아요.',
      task: '지금 코드는 bits 를 0번 칸부터 나온 순서대로 보여 줘서 13이 1011로 거꾸로 나와요. 보여 주는 for 한 줄을 고쳐 마지막 칸(len − 1 번)부터 0번 칸까지 거꾸로 보여 주어 1101이 나오게 하세요.',
      hints: ['마지막에 담은 나머지가 맨 앞자리로 가야 해요. 마지막 칸 번호는 len − 1 이에요.', 'i 를 len - 1 에서 시작해 0 까지 1씩 줄이면 돼요.', 'for (i = len - 1; i >= 0; i--) {'],
      solution: P([], '', R`  int bits[32];
  int n, i, len = 0;
  scanf("%d", &n);
  while (n > 0) {
    bits[len] = n % 2;
    n = n / 2;
    len++;
  }
  for (i = len - 1; i >= 0; i--) {
    printf("%d", bits[i]);
  }
  printf("\n");`),
      swap: ['for (i = len - 1; i >= 0; i--)', 'for (i = 0; i < len; i++)'],
      cases: [{ stdin: ['13'], expected: '1101' }, { stdin: ['10'], expected: '1010' }, { stdin: ['255'], expected: '11111111' }],
      math: '13 = 1 × 2³ + 1 × 2² + 0 × 2¹ + 1 × 2⁰ → 1101₍₂₎\n2 로 나눈 나머지를 아래에서부터 거꾸로 읽어요.',
      check: '1101₍₂₎ = 8 + 4 + 0 + 1 = 13 — 다시 10진수로 돌아와요.',
      note: 'i-- → i 를 1 줄여요 · 칸이 len 개면 번호는 0 ~ len − 1'
    }),

    // ---------- ② 문자와 식·함수 ----------
    L({
      id: 'cm-n2-01', unit: 'n2', kind: 'follow', title: '정비례 y = 3x 의 표 만들기', time: 4,
      grade: '중1', topic: '좌표평면과 그래프', needs: '반복',
      lead: 'x가 2배, 3배가 될 때 y도 2배, 3배가 되면 "y는 x에 정비례한다"고 해요. y = 3x 에 x = 1, 2, 3 … 을 차례로 넣어 표를 만들면 이 규칙이 한눈에 보여요.',
      task: '예제를 그대로 실행해 x와 y의 표를 확인하세요. 실행한 뒤에는 3을 다른 수로 바꿔 봐도 좋아요.',
      hints: ['for (x = 1; x <= 5; x++) 는 x에 1부터 5까지 차례로 넣어요.', 'y = 3 * x; 는 수학의 y = 3x 예요(곱하기 * 를 꼭 써요).', '그대로 실행하면 완료돼요.'],
      solution: P([], '', R`  int x, y;
  printf("x y\n");
  for (x = 1; x <= 5; x++) {
    y = 3 * x;
    printf("%d %d\n", x, y);
  }`),
      cases: [{ stdin: [], expected: 'x y\n1 3\n2 6\n3 9\n4 12\n5 15' }],
      math: 'y = ax (a ≠ 0) 이면 y 는 x 에 정비례해요.\nx 가 2배, 3배가 되면 y 도 2배, 3배 · [[y|x]] = 3 으로 늘 같아요.',
      check: 'y 를 x 로 나눈 값이 늘 3 — 이 값이 정비례 관계식 y = ax 의 a 예요.',
      note: '수학의 3x 는 코드에서 3 * x'
    }),
    L({
      id: 'cm-n2-02', unit: 'n2', kind: 'change', title: '반비례 표 — x × y 가 늘 같은지', time: 5,
      grade: '중1', topic: '좌표평면과 그래프', needs: '배열·반복',
      lead: 'x가 2배, 3배가 될 때 y는 반으로, 셋 중 하나로 줄어들면 "y는 x에 반비례한다"고 해요. 반비례에서는 x × y 가 늘 같은 값이에요. 여기서는 x를 12의 약수로만 골라 배열 xs 에 담아 두었어요. C에서 정수끼리 / 로 나누면 몫만 남지만, 12의 약수로 나누니 나누어떨어져 정확해요.',
      task: '지금 코드는 y = 12 * x 로 정비례 표를 만들고 있어요. 한 줄을 고쳐 반비례 y = 12 ÷ x 의 표가 되게 하세요. 셋째 칸의 x × y 가 모두 12인지 확인하세요.',
      hints: ['반비례는 곱이 아니라 나눗셈이에요.', 'C의 나눗셈 기호는 / 예요.', 'y = 12 / x;'],
      solution: P([], '', R`  int xs[6] = {1, 2, 3, 4, 6, 12};
  int i, x, y;
  printf("x y x×y\n");
  for (i = 0; i < 6; i++) {
    x = xs[i];
    y = 12 / x;
    printf("%d %d %d\n", x, y, x * y);
  }`),
      swap: ['y = 12 / x;', 'y = 12 * x;'],
      cases: [{ stdin: [], expected: 'x y x×y\n1 12 12\n2 6 12\n3 4 12\n4 3 12\n6 2 12\n12 1 12' }],
      math: 'y = [[a|x]] (a ≠ 0) 이면 y 는 x 에 반비례해요.\nx 가 2배, 3배가 되면 y 는 [[1|2]]배, [[1|3]]배 · x × y = a 로 늘 같아요.',
      check: 'x × y 가 모두 12 — 반비례 관계식 y = [[12|x]] 의 12 예요.',
      note: '정비례는 y ÷ x 가, 반비례는 x × y 가 일정해요.'
    }),
    L({
      id: 'cm-n2-03', unit: 'n2', kind: 'blank', title: 'x 를 하나씩 넣어 보며 해 찾기', time: 5,
      grade: '중1', topic: '일차방정식', needs: '반복·조건',
      lead: '방정식은 x에 어떤 값을 넣느냐에 따라 참이 되기도 하고 거짓이 되기도 하는 등식이에요. 참이 되게 하는 x의 값을 해라고 해요. 컴퓨터는 −10부터 10까지 x를 하나씩 넣어 보며 좌변과 우변이 같아지는 x를 금방 찾아요.',
      task: '방정식 3x − 7 = x + 5 의 해를 찾아요. 빈칸에 우변을 코드로 써서 "해: x = 6"이 나오게 하세요.',
      hints: ['== 의 왼쪽은 좌변 3x − 7, 오른쪽은 우변이에요.', '수학의 x + 5 는 코드에서도 x + 5 예요.', 'if (3 * x - 7 == x + 5) {'],
      solution: P([], '', R`  int x;
  for (x = -10; x <= 10; x++) {
    if (3 * x - 7 == x + 5) {
      printf("해: x = %d\n", x);
    }
  }`),
      swap: ['== x + 5)', '== ___)'],
      cases: [{ stdin: [], expected: '해: x = 6' }],
      math: '3x − 7 = x + 5\n→ 3x − x = 5 + 7 → 2x = 12 → x = 6',
      check: 'x = 6 을 넣으면 좌변 3 × 6 − 7 = 11, 우변 6 + 5 = 11 로 같아요.',
      note: '= 은 넣기, == 는 같은지 비교'
    }),
    L({
      id: 'cm-n2-04', unit: 'n2', kind: 'write', title: '닭과 토끼 — 연립방정식의 자연수 해', time: 8,
      grade: '중2', topic: '연립일차방정식', needs: '이중 반복·조건',
      lead: '마당에 닭과 토끼가 있어요. 머리는 모두 10개, 다리는 모두 28개예요. 닭을 x마리, 토끼를 y마리라 하면 x + y = 10, 2x + 4y = 28 두 식을 동시에 만족해야 해요. 컴퓨터는 x와 y를 하나씩 모두 넣어 보는 방법(이중 반복)으로 해를 찾을 수 있어요. 해를 찾았는지는 상자 found 에 0(아직 없음)·1(찾음)로 기억해요.',
      task: '머리 수와 다리 수를 차례로 입력받아, 닭과 토끼가 각각 1마리 이상인 해를 모두 찾아 보여 주세요. 해가 없으면 "해가 없어요"를 출력하세요.\n10, 28 → 닭 6마리, 토끼 4마리\n35, 94 → 닭 23마리, 토끼 12마리\n10, 25 → 해가 없어요',
      hints: ['for (c = 1; c < heads; c++) 안에 for (r = 1; r < heads; r++) 를 넣어 모든 짝을 넣어 보세요.', '두 식을 모두 만족하는지는 && 로 이어요. 하나라도 찾으면 found = 1; 로 표시해 두세요.', R`int heads, legs, c, r, found = 0;
scanf("%d", &heads);
scanf("%d", &legs);
for (c = 1; c < heads; c++) {
  for (r = 1; r < heads; r++) {
    if (c + r == heads && 2 * c + 4 * r == legs) {
      printf("닭 %d마리, 토끼 %d마리\n", c, r);
      found = 1;
    }
  }
}
if (found == 0) {
  printf("해가 없어요\n");
}`],
      starter: P([], '', '  // 머리 수와 다리 수를 입력받아 닭과 토끼의 수를 찾아 보세요\n'),
      solution: P([], '', R`  int heads, legs, c, r, found = 0;
  scanf("%d", &heads);
  scanf("%d", &legs);
  for (c = 1; c < heads; c++) {
    for (r = 1; r < heads; r++) {
      if (c + r == heads && 2 * c + 4 * r == legs) {
        printf("닭 %d마리, 토끼 %d마리\n", c, r);
        found = 1;
      }
    }
  }
  if (found == 0) {
    printf("해가 없어요\n");
  }`),
      cases: [{ stdin: ['10', '28'], expected: '닭 6마리, 토끼 4마리' }, { stdin: ['35', '94'], expected: '닭 23마리, 토끼 12마리' }, { stdin: ['10', '25'], expected: '해가 없어요' }],
      math: 'x + y = 10 (머리 수)\n2x + 4y = 28 (다리 수) → x = 6, y = 4',
      check: '두 식을 모두 참으로 만드는 (x, y) 한 쌍이 연립방정식의 해 — 6 + 4 = 10, 12 + 16 = 28 이에요.',
      note: '&& → 두 조건이 모두 참일 때만 참'
    }),
    L({
      id: 'cm-n2-05', unit: 'n2', kind: 'write', title: '두 점을 지나는 직선의 기울기와 y절편', time: 8,
      grade: '중2', topic: '일차함수', needs: '함수·실수',
      lead: '일차함수 y = ax + b 의 그래프는 직선이에요. a는 기울기(x가 1 늘 때 y가 늘어나는 양), b는 y절편(직선이 y축과 만나는 점의 y좌표)이에요. 두 점만 알면 기울기를 구하고, 그 기울기로 b도 구할 수 있어요. 조심할 점: 좌표가 정수라 (y2 − y1) / (x2 − x1) 을 그대로 나누면 C는 몫만 남겨 2분의 1 이 0 이 돼요. 앞에 (double) 을 붙여 소수로 바꾼 뒤 나눠요.',
      task: '두 점 (x1, y1), (x2, y2)의 좌표 네 개를 차례로 입력받아 기울기와 y절편을 보여 주세요. 기울기는 함수 double slope(int x1, int y1, int x2, int y2)가 돌려주게 하고, y절편은 main 에서 y1 − a × x1 로 구해요. 둘 다 %.2f 로 소수 둘째 자리까지 보여 줘요.\n1, 5, 3, 9 → 기울기: 2.00 / y절편: 3.00 (두 줄)',
      hints: ['slope 안에서 return (double) (y2 - y1) / (x2 - x1); 처럼 (double) 을 붙여 나눠요.', 'main 에서 double a = slope(x1, y1, x2, y2); double b = y1 - a * x1; 을 구해 printf("기울기: %.2f\\n", a) 처럼 보여 줘요.', R`double slope(int x1, int y1, int x2, int y2) {
  return (double) (y2 - y1) / (x2 - x1);
}

int main() {
  int x1, y1, x2, y2;
  scanf("%d", &x1);
  scanf("%d", &y1);
  scanf("%d", &x2);
  scanf("%d", &y2);
  double a = slope(x1, y1, x2, y2);
  double b = y1 - a * x1;
  printf("기울기: %.2f\n", a);
  printf("y절편: %.2f\n", b);
  return 0;
}`],
      starter: P([], '// 여기에 slope 함수를 만드세요', '  // 좌표 네 개를 입력받아 기울기와 y절편을 보여 주세요\n'),
      solution: P([], R`double slope(int x1, int y1, int x2, int y2) {
  return (double) (y2 - y1) / (x2 - x1);
}`, R`  int x1, y1, x2, y2;
  scanf("%d", &x1);
  scanf("%d", &y1);
  scanf("%d", &x2);
  scanf("%d", &y2);
  double a = slope(x1, y1, x2, y2);
  double b = y1 - a * x1;
  printf("기울기: %.2f\n", a);
  printf("y절편: %.2f\n", b);`),
      cases: [{ stdin: ['1', '5', '3', '9'], expected: '기울기: 2.00\ny절편: 3.00' }, { stdin: ['0', '1', '4', '3'], expected: '기울기: 0.50\ny절편: 1.00' }, { stdin: ['-1', '4', '2', '-2'], expected: '기울기: -2.00\ny절편: 2.00' }],
      math: '기울기 a = [[y₂ − y₁|x₂ − x₁]] = [[y 의 값의 증가량|x 의 값의 증가량]]\ny절편 b = y₁ − a × x₁ → y = ax + b',
      check: '두 점을 지나는 직선은 오직 하나 — 그래서 기울기와 y절편도 하나로 정해져요. (0, 1), (4, 3) 의 기울기는 [[2|4]] = 0.5 예요.',
      note: '(double) 정수 → 소수로 바꿔요 · 2 / 4 는 0, (double) 2 / 4 는 0.5'
    }),
    L({
      id: 'cm-n2-06', unit: 'n2', kind: 'blank', title: '글자로 그리는 직선 그래프', time: 7,
      grade: '중2', topic: '일차함수', needs: '이중 반복',
      lead: '좌표평면을 글자 칸으로 만들어 볼게요. 위쪽 줄일수록 y가 크고, 오른쪽 칸일수록 x가 커요. 칸 (x, y)가 y = x − 2 를 만족하면 *, 아니면 . 을 찍으면 직선 그래프가 나타나요. 바깥 반복은 줄(y), 안쪽 반복은 칸(x)을 맡고, 한 줄이 끝나면 \\n 으로 줄을 바꿔요.',
      task: '빈칸을 채워 y = x − 2 의 그래프를 그리세요. y는 4부터 −2까지 내려가고, x는 0부터 6까지예요.',
      hints: ['* 를 찍는 칸은 y 가 x − 2 와 같은 칸이에요.', '수학의 x − 2 는 코드에서 x - 2 예요.', 'if (y == x - 2) {'],
      solution: P([], '', R`  int x, y;
  for (y = 4; y >= -2; y--) {
    for (x = 0; x <= 6; x++) {
      if (y == x - 2) {
        printf("*");
      } else {
        printf(".");
      }
    }
    printf("\n");
  }`),
      swap: ['if (y == x - 2)', 'if (y == ___)'],
      cases: [{ stdin: [], expected: '......*\n.....*.\n....*..\n...*...\n..*....\n.*.....\n*......' }],
      math: 'y = x − 2 : 기울기 1, y절편 −2\nx 가 1 늘 때 y 도 1 늘어 오른쪽 위로 올라가는 직선이에요.',
      check: '위에서 다섯째 줄(y = 0)의 별이 x = 2 에 있어요 — x절편이 2 라는 뜻이에요.',
      note: 'for (y = 4; y >= -2; y--) → 4, 3, 2, 1, 0, -1, -2 (거꾸로 세기)'
    }),
    L({
      id: 'cm-n2-07', unit: 'n2', kind: 'change', title: '근의 개수 알아보기', time: 6,
      grade: '중3', topic: '이차방정식', needs: '조건',
      lead: '이차방정식 ax² + bx + c = 0 의 근의 공식에는 √{b² − 4ac} 가 들어 있어요. 그래서 b² − 4ac 가 양수면 근이 두 개, 0이면 한 개(중근), 음수면 실수인 근이 없어요. 이 값을 고등학교에서는 "판별식"이라고 불러요.',
      task: 'a, b, c를 차례로 입력받아 근의 개수를 알려 주는 코드예요. 그런데 D를 구하는 식의 부호 하나가 틀려서 x² + 2x + 1 = 0 이 중근으로 나오지 않아요. 고쳐서 "중근"이 나오게 하세요.',
      hints: ['b² − 4ac 에서 4ac 는 빼야 해요.', '+ 를 - 로 바꾸세요.', 'D = b * b - 4 * a * c;'],
      solution: P([], '', R`  int a, b, c, D;
  scanf("%d", &a);
  scanf("%d", &b);
  scanf("%d", &c);
  D = b * b - 4 * a * c;
  if (D > 0) {
    printf("서로 다른 두 근\n");
  } else if (D == 0) {
    printf("중근\n");
  } else {
    printf("근이 없어요\n");
  }`),
      swap: ['D = b * b - 4 * a * c;', 'D = b * b + 4 * a * c;'],
      cases: [{ stdin: ['1', '2', '1'], expected: '중근' }, { stdin: ['1', '-3', '2'], expected: '서로 다른 두 근' }, { stdin: ['1', '0', '1'], expected: '근이 없어요' }],
      math: 'ax² + bx + c = 0 에서 b² − 4ac 의 부호로 근의 개수를 알아요.\n> 0 → 서로 다른 두 근 · = 0 → 중근 · < 0 → 근이 없어요(실수 범위)',
      check: 'x² + 2x + 1 = (x + 1)² 이라 근은 x = −1 하나뿐인 중근이에요.',
      note: 'if → else if → else 는 위에서부터 처음 참인 곳 하나만 실행해요.'
    }),
    L({
      id: 'cm-n2-08', unit: 'n2', kind: 'write', title: '근의 공식으로 두 근 구하기', time: 8,
      grade: '중3', topic: '이차방정식', needs: '함수·math.h',
      lead: '근의 공식을 쓰면 어떤 이차방정식이든 근을 구할 수 있어요. 제곱근 √ 는 맨 위에 #include <math.h> 를 넣은 뒤 sqrt(값)으로 구해요. C의 함수는 값을 하나만 돌려주니, 부호 s(1 또는 −1)를 함께 받아 s 가 1 이면 + 쪽 근, −1 이면 − 쪽 근을 돌려주는 함수 하나를 두 번 불러요. 이번에는 서로 다른 두 근이 있는 방정식만 넣어요.',
      task: 'a, b, c를 차례로 입력받아 두 근을 %.2f 로 보여 주세요. 근은 함수 double root(int a, int b, int c, int s)가 구하게 하고, + 쪽 근(s = 1)을 먼저 보여 줘요.\n1, -5, 6 → x1 = 3.00 / x2 = 2.00 (두 줄)',
      hints: ['root 안에서 double D = b * b - 4 * a * c; 를 구한 뒤 (-b + s * sqrt(D)) / (2 * a) 를 돌려줘요. 2 * a 에 괄호를 꼭 쓰세요.', 'main 에서 root(a, b, c, 1) 과 root(a, b, c, -1) 을 차례로 printf("x1 = %.2f\\n", …) 해요.', R`#include <math.h>

double root(int a, int b, int c, int s) {
  double D = b * b - 4 * a * c;
  return (-b + s * sqrt(D)) / (2 * a);
}

int main() {
  int a, b, c;
  scanf("%d", &a);
  scanf("%d", &b);
  scanf("%d", &c);
  printf("x1 = %.2f\n", root(a, b, c, 1));
  printf("x2 = %.2f\n", root(a, b, c, -1));
  return 0;
}`],
      starter: P(['math'], '// 여기에 root 함수를 만드세요', '  // a, b, c 를 입력받아 두 근을 보여 주세요\n'),
      solution: P(['math'], R`double root(int a, int b, int c, int s) {
  double D = b * b - 4 * a * c;
  return (-b + s * sqrt(D)) / (2 * a);
}`, R`  int a, b, c;
  scanf("%d", &a);
  scanf("%d", &b);
  scanf("%d", &c);
  printf("x1 = %.2f\n", root(a, b, c, 1));
  printf("x2 = %.2f\n", root(a, b, c, -1));`),
      cases: [{ stdin: ['1', '-5', '6'], expected: 'x1 = 3.00\nx2 = 2.00' }, { stdin: ['2', '3', '-2'], expected: 'x1 = 0.50\nx2 = -2.00' }, { stdin: ['1', '2', '-1'], expected: 'x1 = 0.41\nx2 = -2.41' }],
      math: 'x = [[−b ± √{b² − 4ac}|2a]]\nx² − 5x + 6 = 0 → x = [[5 ± 1|2]] → 3 또는 2',
      check: '구한 근을 식에 넣으면 0 이 돼요 — 3² − 5 × 3 + 6 = 0, 2² − 5 × 2 + 6 = 0.',
      note: 'sqrt(값) → 제곱근(#include <math.h>) · 수학의 2a 는 코드에서 (2 * a)'
    }),
    L({
      id: 'cm-n2-09', unit: 'n2', kind: 'blank', title: '이차함수의 꼭짓점과 대칭', time: 7,
      grade: '중3', topic: '이차함수', needs: '반복·함수',
      lead: '이차함수 y = x² − 4x + 1 의 그래프는 아래로 볼록한 포물선이에요. 가장 낮은 점이 꼭짓점이고, 꼭짓점을 지나는 세로선(축)을 기준으로 좌우가 똑같아요. 값의 표를 만들어 가장 작은 y를 찾으면 꼭짓점이 보여요. C에서 비교의 결과는 참이면 1, 거짓이면 0 이라, 대칭인지 물으면 1 또는 0 이 나와요.',
      task: '빈칸을 채워 x = −1 부터 5까지 값의 표를 만들고, 그중 y가 가장 작은 점을 꼭짓점으로 보여 주세요. 마지막 줄은 축 x = 2 를 기준으로 좌우 값이 같은지 확인해요(같으면 1).',
      hints: ['best 에는 지금까지 y가 가장 작았던 x를 기억해요.', '새 x의 y가 지금까지의 가장 작은 y보다 작으면 best 를 바꿔요. "작다"는 < 예요.', 'if (f(x) < f(best)) {'],
      solution: P([], R`int f(int x) {
  return x * x - 4 * x + 1;
}`, R`  int x, best = -1;
  for (x = -1; x <= 5; x++) {
    printf("%d %d\n", x, f(x));
    if (f(x) < f(best)) {
      best = x;
    }
  }
  printf("꼭짓점: (%d, %d)\n", best, f(best));
  printf("대칭: %d\n", f(1) == f(3) && f(0) == f(4) && f(-1) == f(5));`),
      swap: ['if (f(x) < f(best))', 'if (f(x) ___ f(best))'],
      cases: [{ stdin: [], expected: '-1 6\n0 1\n1 -2\n2 -3\n3 -2\n4 1\n5 6\n꼭짓점: (2, -3)\n대칭: 1' }],
      math: 'y = x² − 4x + 1 = (x − 2)² − 3\n꼭짓점 (2, −3) · 축 x = 2 를 기준으로 좌우가 똑같아요(대칭).',
      check: '축 x = 2 에서 같은 거리만큼 떨어진 x = 1 과 3, x = 0 과 4 의 y 값이 서로 같아요.',
      note: '함수 f 를 만들어 두면 f(3) 처럼 수학 기호 그대로 값을 구할 수 있어요 · C 에서 참 = 1, 거짓 = 0'
    }),
    L({
      id: 'cm-n2-10', unit: 'n2', kind: 'write', title: '반씩 나눠 방정식의 근 찾기(이분법)', time: 10,
      grade: '고등', topic: '방정식(수치 해법)', needs: 'while·함수',
      lead: 'x³ − x − 2 = 0 처럼 공식으로 풀기 어려운 방정식도 근의 근삿값은 찾을 수 있어요. f(1) = −2 는 음수, f(2) = 4 는 양수이니 그래프는 1과 2 사이 어딘가에서 x축을 지나요. 구간을 반으로 나눠 부호가 바뀌는 쪽 절반만 남기기를 되풀이하는 방법을 이분법이라고 해요. C에는 거듭제곱 기호가 없으니 x³ 은 x * x * x 로 써요.',
      task: 'double f(double x) 로 f(x) = x³ − x − 2 를 만들고, lo = 1, hi = 2 에서 시작해 hi − lo 가 0.000001 이하가 될 때까지 이분법을 하세요. 근을 %.4f 로 보여 주세요.\n근 ≈ 1.5214',
      hints: ['double f(double x) { return x * x * x - x - 2; } 로 함수를 만드세요.', 'mid = (lo + hi) / 2; 에서 f(lo) * f(mid) <= 0 이면 부호가 lo 와 mid 사이에서 바뀌니 hi = mid, 아니면 lo = mid 예요.', R`double f(double x) {
  return x * x * x - x - 2;
}

int main() {
  double lo = 1, hi = 2, mid;
  while (hi - lo > 0.000001) {
    mid = (lo + hi) / 2;
    if (f(lo) * f(mid) <= 0) {
      hi = mid;
    } else {
      lo = mid;
    }
  }
  printf("근 ≈ %.4f\n", lo);
  return 0;
}`],
      starter: P([], '// 여기에 함수 f 를 만드세요', '  // f(x) = x³ − x − 2 의 근을 이분법으로 찾아 보세요\n'),
      solution: P([], R`double f(double x) {
  return x * x * x - x - 2;
}`, R`  double lo = 1, hi = 2, mid;
  while (hi - lo > 0.000001) {
    mid = (lo + hi) / 2;
    if (f(lo) * f(mid) <= 0) {
      hi = mid;
    } else {
      lo = mid;
    }
  }
  printf("근 ≈ %.4f\n", lo);`),
      cases: [{ stdin: [], expected: '근 ≈ 1.5214' }],
      math: 'f(1) = −2 < 0, f(2) = 4 > 0 → 1 과 2 사이에 f(x) = 0 인 x 가 있어요(사잇값 정리).\n두 값의 곱 f(lo) × f(mid) ≤ 0 이면 그 사이에서 부호가 바뀐 거예요.',
      check: '1.5214³ − 1.5214 − 2 ≈ 0 — 구간을 20번 반으로 줄이면 폭이 약 [[1|1000000]] 이 돼요.',
      note: 'x * x * x → x³ (C 에는 ** 가 없어요)'
    }),

    // ---------- ③ 도형과 측정 ----------
    L({
      id: 'cm-n3-01', unit: 'n3', kind: 'follow', title: 'n각형 내각의 합과 대각선 개수', time: 4,
      grade: '중1', topic: '다각형', needs: '반복',
      lead: 'n각형은 한 꼭짓점에서 대각선을 그으면 삼각형 n − 2 개로 나뉘어요. 그래서 내각의 합은 180° × (n − 2)예요. 또 한 꼭짓점에서 그을 수 있는 대각선은 n − 3 개이고, 꼭짓점이 n개지만 대각선 하나를 두 번씩 세니 2로 나눠요.',
      task: '예제를 그대로 실행해 삼각형부터 팔각형까지 내각의 합과 대각선 개수를 확인하세요.',
      hints: ['for (n = 3; n <= 8; n++) 는 3, 4, …, 8 이에요.', 'n * (n - 3) 은 늘 짝수라 / 2 가 딱 나누어떨어져요.', '그대로 실행하면 완료돼요.'],
      solution: P([], '', R`  int n, angle, diag;
  for (n = 3; n <= 8; n++) {
    angle = 180 * (n - 2);
    diag = n * (n - 3) / 2;
    printf("%d각형: 내각의 합 %d°, 대각선 %d개\n", n, angle, diag);
  }`),
      cases: [{ stdin: [], expected: '3각형: 내각의 합 180°, 대각선 0개\n4각형: 내각의 합 360°, 대각선 2개\n5각형: 내각의 합 540°, 대각선 5개\n6각형: 내각의 합 720°, 대각선 9개\n7각형: 내각의 합 900°, 대각선 14개\n8각형: 내각의 합 1080°, 대각선 20개' }],
      math: '내각의 합 = 180° × (n − 2)\n대각선의 개수 = [[n × (n − 3)|2]]',
      check: '육각형은 삼각형 4개로 나뉘어 180° × 4 = 720° 예요.',
      note: '수학의 괄호는 코드에서도 그대로 괄호예요: 180 * (n - 2)'
    }),
    L({
      id: 'cm-n3-02', unit: 'n3', kind: 'change', title: '원의 둘레·넓이와 부채꼴의 넓이', time: 5,
      grade: '중1', topic: '원과 부채꼴', needs: '계산·실수',
      lead: '원주율 π 는 3.14159… 로 끝없이 이어지는 수예요. C에는 π 라는 이름이 따로 없어서, double pi = 3.141592653589793; 처럼 직접 상자에 담아 써요. 부채꼴은 원의 한 조각이라, 넓이는 원의 넓이에 "중심각 ÷ 360°"를 곱하면 돼요.',
      task: '반지름이 5인 원이에요. 그런데 넓이 줄에 둘레 공식이 잘못 들어가 있어요. 넓이 공식을 고쳐 아래처럼 나오게 하세요(%.2f).\n둘레: 31.42\n넓이: 78.54\n부채꼴(72°) 넓이: 15.71',
      hints: ['원의 넓이는 πr² 이에요.', 'r² 는 코드에서 r * r 이에요.', 'printf("넓이: %.2f\\n", pi * r * r);'],
      solution: P([], '', R`  double pi = 3.141592653589793;
  double r = 5;
  printf("둘레: %.2f\n", 2 * pi * r);
  printf("넓이: %.2f\n", pi * r * r);
  printf("부채꼴(72°) 넓이: %.2f\n", pi * r * r * 72 / 360);`),
      swap: ['printf("넓이: %.2f\\n", pi * r * r);', 'printf("넓이: %.2f\\n", 2 * pi * r);'],
      cases: [{ stdin: [], expected: '둘레: 31.42\n넓이: 78.54\n부채꼴(72°) 넓이: 15.71' }],
      math: '둘레 = 2πr · 넓이 = πr²\n중심각이 x° 인 부채꼴의 넓이 = πr² × [[x|360]]',
      check: '72° 는 한 바퀴 360° 의 [[1|5]] — 부채꼴 넓이도 원 넓이의 [[1|5]] 이에요.',
      note: '72 / 360 을 먼저 계산하면 정수 나눗셈이라 0 이 돼요 — 그래서 pi * r * r * 72 / 360 처럼 소수와 먼저 곱해요.'
    }),
    L({
      id: 'cm-n3-03', unit: 'n3', kind: 'blank', title: '세 변으로 삼각형이 되는지', time: 6,
      grade: '중2', topic: '삼각형의 성질', needs: '조건',
      lead: '막대 세 개로 삼각형을 만들려면 가장 긴 막대가 나머지 두 막대를 이은 길이보다 짧아야 해요. 그렇지 않으면 두 짧은 막대가 끝이 닿지 않거나 납작하게 겹쳐 버려요. 먼저 big 상자에 가장 긴 변을 찾아 두면, 나머지 두 변의 합은 "세 변의 합 − 가장 긴 변"으로 구할 수 있어요.',
      task: '빈칸을 채워 세 변의 길이로 삼각형을 만들 수 있는지 알려 주세요.\n3, 4, 5 → 삼각형이 돼요\n1, 2, 3 → 삼각형이 안 돼요',
      hints: ['가장 긴 변 big 이 나머지 두 변의 합보다 작아야 해요.', '나머지 두 변의 합 = a + b + c − big 이에요.', 'if (big < a + b + c - big) {'],
      solution: P([], '', R`  int a, b, c, big;
  scanf("%d", &a);
  scanf("%d", &b);
  scanf("%d", &c);
  big = a;
  if (b > big) big = b;
  if (c > big) big = c;
  if (big < a + b + c - big) {
    printf("삼각형이 돼요\n");
  } else {
    printf("삼각형이 안 돼요\n");
  }`),
      swap: ['if (big < a + b + c - big)', 'if (big < ___)'],
      cases: [{ stdin: ['3', '4', '5'], expected: '삼각형이 돼요' }, { stdin: ['1', '2', '3'], expected: '삼각형이 안 돼요' }, { stdin: ['7', '3', '5'], expected: '삼각형이 돼요' }, { stdin: ['2', '2', '9'], expected: '삼각형이 안 돼요' }],
      math: '(가장 긴 변의 길이) < (나머지 두 변의 길이의 합)\n3, 4, 5 → 5 < 3 + 4 이라 삼각형이 돼요.',
      check: '1, 2, 3 은 3 = 1 + 2 라 두 변이 가장 긴 변 위에 납작하게 겹쳐요 — 삼각형이 안 돼요.',
      note: 'big = a 로 시작해 더 큰 값이 나오면 바꿔 넣어요 — 가장 큰 값 찾기'
    }),
    L({
      id: 'cm-n3-04', unit: 'n3', kind: 'write', title: '닮음비로 넓이의 비·부피의 비 구하기', time: 6,
      grade: '중2', topic: '닮음', needs: '계산',
      lead: '닮은 두 도형에서 대응하는 변의 길이의 비를 닮음비라고 해요. 길이가 2배가 되면 넓이는 가로·세로가 모두 2배라 2 × 2 = 4배, 부피는 가로·세로·높이가 모두 2배라 2 × 2 × 2 = 8배가 돼요.',
      task: '닮음비 m : n 의 m과 n을 차례로 입력받아 길이·넓이·부피의 비를 보여 주세요.\n2, 3 →\n길이의 비 2:3\n넓이의 비 4:9\n부피의 비 8:27',
      hints: ['int m, n; 을 만들고 scanf 로 차례로 받아요.', 'm² 는 m * m, m³ 은 m * m * m 이에요. printf("%d:%d\\n", m, n) 처럼 쓰면 2:3 이 돼요.', R`int m, n;
scanf("%d", &m);
scanf("%d", &n);
printf("길이의 비 %d:%d\n", m, n);
printf("넓이의 비 %d:%d\n", m * m, n * n);
printf("부피의 비 %d:%d\n", m * m * m, n * n * n);`],
      starter: P([], '', '  // 닮음비 m, n 을 입력받아 세 가지 비를 보여 주세요\n'),
      solution: P([], '', R`  int m, n;
  scanf("%d", &m);
  scanf("%d", &n);
  printf("길이의 비 %d:%d\n", m, n);
  printf("넓이의 비 %d:%d\n", m * m, n * n);
  printf("부피의 비 %d:%d\n", m * m * m, n * n * n);`),
      cases: [{ stdin: ['2', '3'], expected: '길이의 비 2:3\n넓이의 비 4:9\n부피의 비 8:27' }, { stdin: ['1', '4'], expected: '길이의 비 1:4\n넓이의 비 1:16\n부피의 비 1:64' }],
      math: '닮음비가 m : n 이면\n넓이의 비 = m² : n² · 부피의 비 = m³ : n³',
      check: '길이가 2배면 넓이는 2 × 2 = 4배, 부피는 2 × 2 × 2 = 8배예요.',
      note: 'm * m → m², m * m * m → m³'
    }),
    {
      id: 'cm-n3-05', unit: 'n3', kind: 'change', title: '직각삼각형인지 판별하기', time: 6,
      grade: '중3', topic: '피타고라스 정리', needs: '조건',
      lead: '세 변의 길이가 a, b, c 이고 c가 가장 긴 변일 때 a² + b² = c² 이면 그 삼각형은 직각삼각형이에요(피타고라스 정리의 역). 그런데 세 변이 어떤 순서로 들어올지 모르니, 먼저 가장 긴 변이 c 자리에 오도록 자리를 바꿔야 해요. 두 상자의 값을 바꿀 때는 임시 상자 t 에 하나를 잠깐 맡겨 두고 옮겨요.',
      task: '지금 코드는 세 번째로 입력한 변을 무조건 c로 써서, 5, 3, 4 를 넣으면 직각삼각형이 아니라고 잘못 말해요. 판별하기 전에, a 가 c 보다 크면 둘을 바꾸고 b 가 c 보다 크면 둘을 바꾸는 줄을 더해 고치세요.',
      hints: ['int t; 를 하나 더 만들어 바꿀 때 잠깐 맡겨 둬요.', 'if (a > c) { t = a; a = c; c = t; } 처럼 쓰고, b 도 똑같이 해요.', R`int a, b, c, t;
scanf("%d", &a);
scanf("%d", &b);
scanf("%d", &c);
if (a > c) { t = a; a = c; c = t; }
if (b > c) { t = b; b = c; c = t; }
if (a * a + b * b == c * c) {
  printf("직각삼각형\n");
} else {
  printf("직각삼각형이 아니에요\n");
}`],
      starter: P([], '', R`  int a, b, c;
  scanf("%d", &a);
  scanf("%d", &b);
  scanf("%d", &c);
  if (a * a + b * b == c * c) {
    printf("직각삼각형\n");
  } else {
    printf("직각삼각형이 아니에요\n");
  }`),
      solution: P([], '', R`  int a, b, c, t;
  scanf("%d", &a);
  scanf("%d", &b);
  scanf("%d", &c);
  if (a > c) { t = a; a = c; c = t; }
  if (b > c) { t = b; b = c; c = t; }
  if (a * a + b * b == c * c) {
    printf("직각삼각형\n");
  } else {
    printf("직각삼각형이 아니에요\n");
  }`),
      cases: [{ stdin: ['5', '3', '4'], expected: '직각삼각형' }, { stdin: ['6', '8', '10'], expected: '직각삼각형' }, { stdin: ['4', '5', '6'], expected: '직각삼각형이 아니에요' }],
      math: '가장 긴 변 c 에 대해 a² + b² = c² 이면 직각삼각형이에요.\n5, 3, 4 → 3² + 4² = 9 + 16 = 25 = 5²',
      check: '변을 어떤 순서로 넣어도 가장 긴 변을 빗변으로 놓고 따져야 해요 — 빗변은 직각의 맞은편이에요.',
      note: 't = a; a = c; c = t; → a 와 c 의 값을 서로 바꿔요'
    },
    L({
      id: 'cm-n3-06', unit: 'n3', kind: 'write', title: '피타고라스 수 찾기', time: 8,
      grade: '중3', topic: '피타고라스 정리', needs: '이중 반복·조건',
      lead: '직각삼각형의 세 변 a, b, c(c가 가장 긴 변) 사이에는 늘 a² + b² = c² 이라는 관계가 있어요. 세 변이 모두 자연수인 세 수를 피타고라스 수라고 해요. 반복을 세 겹으로 겹치면 모든 (a, b, c)를 하나도 빠짐없이 넣어 볼 수 있어요.',
      task: 'c가 20 이하인 피타고라스 수 (a, b, c)를 a < b 로 모두 찾아 한 줄에 하나씩 보여 주세요. c가 작은 것부터 나오게 하세요.\n3 4 5\n6 8 10\n…',
      hints: ['바깥 반복은 c(1~20), 그 안은 a(1 ~ c−1), 가장 안쪽은 b(a+1 ~ c−1)예요.', 'a * a + b * b == c * c 이면 printf("%d %d %d\\n", a, b, c) 하세요.', R`int a, b, c;
for (c = 1; c <= 20; c++) {
  for (a = 1; a < c; a++) {
    for (b = a + 1; b < c; b++) {
      if (a * a + b * b == c * c) {
        printf("%d %d %d\n", a, b, c);
      }
    }
  }
}`],
      starter: P([], '', '  // c 가 20 이하인 피타고라스 수를 모두 찾아 보세요\n'),
      solution: P([], '', R`  int a, b, c;
  for (c = 1; c <= 20; c++) {
    for (a = 1; a < c; a++) {
      for (b = a + 1; b < c; b++) {
        if (a * a + b * b == c * c) {
          printf("%d %d %d\n", a, b, c);
        }
      }
    }
  }`),
      cases: [{ stdin: [], expected: '3 4 5\n6 8 10\n5 12 13\n9 12 15\n8 15 17\n12 16 20' }],
      math: 'a² + b² = c²   예: 3² + 4² = 9 + 16 = 25 = 5²\n빗변 c = √{a² + b²} · 넓이 = [[a × b|2]]',
      check: '6 8 10 은 3 4 5 를 2배 한 것 — 닮은 직각삼각형이에요.',
      note: 'b 를 a + 1 부터 시작하면 (3, 4, 5) 와 (4, 3, 5) 가 두 번 나오지 않아요.'
    }),
    L({
      id: 'cm-n3-07', unit: 'n3', kind: 'blank', title: '각도별 sin·cos·tan 표', time: 7,
      grade: '중3', topic: '삼각비', needs: '반복·math.h',
      lead: '직각삼각형에서 한 예각의 크기가 정해지면 변의 길이의 비(삼각비)도 정해져요. #include <math.h> 를 넣으면 sin, cos, tan 으로 삼각비를 구할 수 있는데, 이 함수들은 각을 "도(°)"가 아니라 "라디안"이라는 단위로 받아요. 180° 가 π 라디안이라, 각 × π ÷ 180 으로 바꿔 넣어요.',
      task: '빈칸을 채워 0°, 15°, 30°, 45°, 60°, 75° 의 sin, cos, tan 값을 %.3f(소수 셋째 자리까지)로 보여 주는 표를 만드세요.',
      hints: ['180° = π 라디안이에요.', '각 × π ÷ 180 이니 빈칸에는 180이 들어가요.', 'rad = a * pi / 180;'],
      solution: P(['math'], '', R`  int angles[6] = {0, 15, 30, 45, 60, 75};
  double pi = 3.141592653589793;
  double rad;
  int i, a;
  printf("각 sin cos tan\n");
  for (i = 0; i < 6; i++) {
    a = angles[i];
    rad = a * pi / 180;
    printf("%d %.3f %.3f %.3f\n", a, sin(rad), cos(rad), tan(rad));
  }`),
      swap: ['rad = a * pi / 180;', 'rad = a * pi / ___;'],
      cases: [{ stdin: [], expected: '각 sin cos tan\n0 0.000 1.000 0.000\n15 0.259 0.966 0.268\n30 0.500 0.866 0.577\n45 0.707 0.707 1.000\n60 0.866 0.500 1.732\n75 0.966 0.259 3.732' }],
      math: 'sin A = [[높이|빗변]] · cos A = [[밑변|빗변]] · tan A = [[높이|밑변]]\n컴퓨터는 각을 라디안으로 받아요: 라디안 = 각 × [[π|180]]',
      check: 'sin 30° = cos 60° = [[1|2]], tan 45° = 1 — 표의 값이 교과서 삼각비의 표와 같아요.',
      note: 'a / 180 * pi 로 쓰면 a / 180 이 정수 나눗셈이라 0 이 돼요 — a * pi 를 먼저 하세요.'
    }),
    L({
      id: 'cm-n3-08', unit: 'n3', kind: 'write', title: '두 점 사이의 거리와 중점', time: 7,
      grade: '고등', topic: '도형의 방정식', needs: '함수·math.h',
      lead: '좌표평면의 두 점을 잇는 선분은 가로 x₂ − x₁, 세로 y₂ − y₁ 인 직각삼각형의 빗변이에요. 그래서 거리는 피타고라스 정리로 구해요. 중점은 두 점의 한가운데 점이라, x좌표끼리, y좌표끼리 평균을 내면 돼요. 평균을 낼 때 2 로 나누면 정수 나눗셈이 되니 2.0 으로 나눠요.',
      task: '두 점의 좌표 x1, y1, x2, y2 를 차례로 입력받아 거리(%.2f)와 중점(%.1f)을 보여 주세요. 거리는 함수 double dist(int x1, int y1, int x2, int y2)가 구하게 하세요.\n1, 2, 4, 6 →\n거리: 5.00\n중점: (2.5, 4.0)',
      hints: ['dist 안에서 dx = x2 - x1, dy = y2 - y1 을 구해 sqrt(dx * dx + dy * dy) 를 돌려주세요.', '중점은 (x1 + x2) / 2.0 과 (y1 + y2) / 2.0 이에요. printf("중점: (%.1f, %.1f)\\n", …) 처럼 보여 줘요.', R`#include <math.h>

double dist(int x1, int y1, int x2, int y2) {
  int dx = x2 - x1, dy = y2 - y1;
  return sqrt(dx * dx + dy * dy);
}

int main() {
  int x1, y1, x2, y2;
  scanf("%d", &x1);
  scanf("%d", &y1);
  scanf("%d", &x2);
  scanf("%d", &y2);
  printf("거리: %.2f\n", dist(x1, y1, x2, y2));
  printf("중점: (%.1f, %.1f)\n", (x1 + x2) / 2.0, (y1 + y2) / 2.0);
  return 0;
}`],
      starter: P(['math'], '// 여기에 dist 함수를 만드세요', '  // 두 점의 거리와 중점을 보여 주세요\n'),
      solution: P(['math'], R`double dist(int x1, int y1, int x2, int y2) {
  int dx = x2 - x1, dy = y2 - y1;
  return sqrt(dx * dx + dy * dy);
}`, R`  int x1, y1, x2, y2;
  scanf("%d", &x1);
  scanf("%d", &y1);
  scanf("%d", &x2);
  scanf("%d", &y2);
  printf("거리: %.2f\n", dist(x1, y1, x2, y2));
  printf("중점: (%.1f, %.1f)\n", (x1 + x2) / 2.0, (y1 + y2) / 2.0);`),
      cases: [{ stdin: ['1', '2', '4', '6'], expected: '거리: 5.00\n중점: (2.5, 4.0)' }, { stdin: ['0', '0', '1', '1'], expected: '거리: 1.41\n중점: (0.5, 0.5)' }, { stdin: ['-2', '3', '4', '-5'], expected: '거리: 10.00\n중점: (1.0, -1.0)' }],
      math: '거리 = √{(x₂ − x₁)² + (y₂ − y₁)²}\n중점 = ([[x₁ + x₂|2]], [[y₁ + y₂|2]])',
      check: '(1, 2) 와 (4, 6) 은 가로 3, 세로 4 — 빗변 5 인 3 4 5 직각삼각형이에요.',
      note: '(1 + 4) / 2 는 2, (1 + 4) / 2.0 은 2.5 · sqrt → 제곱근'
    }),
    L({
      id: 'cm-n3-09', unit: 'n3', kind: 'blank', title: '신발끈 공식으로 삼각형 넓이', time: 8,
      grade: '고등', topic: '도형의 방정식', needs: '배열·반복',
      lead: '세 꼭짓점의 좌표만 알면 삼각형의 넓이를 바로 구할 수 있어요. 꼭짓점을 차례로 돌며 "x₁ × y₂ − x₂ × y₁" 처럼 엇갈려 곱한 값을 모두 더하고, 절댓값의 절반을 취해요. 곱하는 모양이 신발끈을 엇갈려 묶는 것 같아 신발끈 공식이라고 불러요. 배열 xs, ys 의 같은 번호 칸이 한 꼭짓점의 x, y 좌표이고, j = (i + 1) % 3 은 마지막 꼭짓점(2번) 다음을 다시 첫 꼭짓점(0번)으로 돌려 줘요.',
      task: '꼭짓점이 (1, 1), (5, 2), (3, 6) 인 삼각형의 넓이를 구해요. 빈칸을 채워 "넓이: 9.0"이 나오게 하세요.',
      hints: ['엇갈려 곱하기: 이번 점의 x × 다음 점의 y 에서, 다음 점의 x × 이번 점의 y 를 빼요.', '이번 점은 i 번, 다음 점은 j 번 칸이에요. 빈칸은 "다음 점의 x × 이번 점의 y" 예요.', 's = s + xs[i] * ys[j] - xs[j] * ys[i];'],
      solution: P(['stdlib'], '', R`  int xs[3] = {1, 5, 3};
  int ys[3] = {1, 2, 6};
  int i, j, s = 0;
  for (i = 0; i < 3; i++) {
    j = (i + 1) % 3;
    s = s + xs[i] * ys[j] - xs[j] * ys[i];
  }
  printf("넓이: %.1f\n", abs(s) / 2.0);`),
      swap: ['- xs[j] * ys[i];', '- ___;'],
      cases: [{ stdin: [], expected: '넓이: 9.0' }],
      math: '넓이 = [[1|2]] × | x₁y₂ − x₂y₁ + x₂y₃ − x₃y₂ + x₃y₁ − x₁y₃ |\n꼭짓점을 차례로 돌며 엇갈려 곱해 더해요.',
      check: '둘러싼 직사각형 4 × 5 = 20 에서 바깥 직각삼각형 세 개(2 + 4 + 5)를 빼도 9 예요.',
      note: 'abs(값) → 정수의 절댓값(#include <stdlib.h>) · 2.0 으로 나눠야 .5 가 살아요'
    }),
    L({
      id: 'cm-n3-10', unit: 'n3', kind: 'write', title: '원 안의 격자점 세기', time: 9,
      grade: '고등', topic: '도형의 방정식', needs: '이중 반복·조건',
      lead: '중심이 원점이고 반지름이 r 인 원의 방정식은 x² + y² = r² 이에요. 점 (x, y)가 원 안이나 원 위에 있으면 x² + y² ≤ r² 이에요. x, y가 모두 정수인 점을 격자점이라 하는데, 원 안의 격자점을 세어 보면 놀랍게도 원의 넓이와 비슷해져요.',
      task: '반지름 r을 입력받아, −r ≤ x ≤ r, −r ≤ y ≤ r 에서 원 안(경계 포함)의 격자점 개수를 세고, 개수 ÷ r² 를 %.2f 로 보여 주세요. 정수끼리 나누면 3 이 되어 버리니 (double) 을 붙여요.\n5 → 격자점: 81개 / 개수 ÷ r²: 3.24 (두 줄)',
      hints: ['for (x = -r; x <= r; x++) 안에 for (y = -r; y <= r; y++) 를 넣으세요.', 'x * x + y * y <= r * r 이면 count++. 마지막에 (double) count / (r * r) 을 %.2f 로 보여 줘요.', R`int r, x, y, count = 0;
scanf("%d", &r);
for (x = -r; x <= r; x++) {
  for (y = -r; y <= r; y++) {
    if (x * x + y * y <= r * r) {
      count++;
    }
  }
}
printf("격자점: %d개\n", count);
printf("개수 ÷ r²: %.2f\n", (double) count / (r * r));`],
      starter: P([], '', '  // 반지름 r 을 입력받아 원 안의 격자점을 세어 보세요\n'),
      solution: P([], '', R`  int r, x, y, count = 0;
  scanf("%d", &r);
  for (x = -r; x <= r; x++) {
    for (y = -r; y <= r; y++) {
      if (x * x + y * y <= r * r) {
        count++;
      }
    }
  }
  printf("격자점: %d개\n", count);
  printf("개수 ÷ r²: %.2f\n", (double) count / (r * r));`),
      cases: [{ stdin: ['5'], expected: '격자점: 81개\n개수 ÷ r²: 3.24' }, { stdin: ['10'], expected: '격자점: 317개\n개수 ÷ r²: 3.17' }],
      math: '중심 (0, 0), 반지름 r 인 원: x² + y² = r²\n점 (x, y) 가 원 안(경계 포함)에 있으면 x² + y² ≤ r²',
      check: '격자점 하나가 넓이 1 칸을 맡으니 개수 ≈ 원의 넓이 πr² — 그래서 개수 ÷ r² 가 π = 3.14… 에 가까워져요.',
      note: '<= → 작거나 같다(≤) · (double) count → 소수로 바꿔 나눠요'
    }),

    // ---------- ④ 확률과 통계 ----------
    L({
      id: 'cm-n4-01', unit: 'n4', kind: 'follow', title: '도수분포표 만들기', time: 5,
      grade: '중1', topic: '자료의 정리와 해석', needs: '배열·반복',
      lead: '자료가 많으면 일정한 구간(계급)으로 나눠 각 구간에 몇 개가 있는지(도수) 세어 표로 정리해요. 이것이 도수분포표예요. 별(*)을 도수만큼 찍으면 히스토그램처럼 모양도 보여요. "low 이상 low + 10 미만"은 C에서 s >= low && s < low + 10 처럼 두 조건을 && 로 이어 써요.',
      task: '예제를 그대로 실행해 학생 20명의 수학 점수 도수분포표를 확인하세요.',
      hints: ['scores 의 칸은 0번부터 19번까지 20개예요.', '별은 for (k = 0; k < count; k++) printf("*"); 처럼 도수만큼 찍어요.', '그대로 실행하면 완료돼요.'],
      solution: P([], '', R`  int scores[20] = {55, 62, 68, 71, 74, 77, 79, 81, 83, 85, 86, 88, 90, 92, 95, 67, 73, 78, 84, 99};
  int low, i, k, count;
  for (low = 50; low < 100; low += 10) {
    count = 0;
    for (i = 0; i < 20; i++) {
      if (scores[i] >= low && scores[i] < low + 10) {
        count++;
      }
    }
    printf("%d 이상 %d 미만: %d ", low, low + 10, count);
    for (k = 0; k < count; k++) {
      printf("*");
    }
    printf("\n");
  }`),
      cases: [{ stdin: [], expected: '50 이상 60 미만: 1 *\n60 이상 70 미만: 3 ***\n70 이상 80 미만: 6 ******\n80 이상 90 미만: 6 ******\n90 이상 100 미만: 4 ****' }],
      math: '계급: 자료를 나눈 구간 · 도수: 각 계급에 속하는 자료의 개수\n도수의 총합 = 자료의 개수',
      check: '도수를 모두 더하면 1 + 3 + 6 + 6 + 4 = 20 — 학생 수와 같아요.',
      note: 'C 에서 50 <= s < 60 처럼 쓰면 뜻이 달라져요 — s >= 50 && s < 60 으로 써요.'
    }),
    L({
      id: 'cm-n4-02', unit: 'n4', kind: 'change', title: '상대도수 구하기', time: 5,
      grade: '중1', topic: '자료의 정리와 해석', needs: '배열·실수',
      lead: '상대도수는 각 계급의 도수가 전체에서 차지하는 비율이에요. 도수를 "도수의 총합"으로 나눠요. 상대도수를 쓰면 전체 인원이 다른 두 반도 공평하게 비교할 수 있어요. 그런데 C에서 정수끼리 나누면 몫만 남아 1 ÷ 20 이 0 이 돼요.',
      task: '지금 코드는 정수 freq[i] 를 정수 total 로 그냥 나눠서 상대도수가 모두 0.00 으로 나와요. 한 곳을 고쳐 (double) 로 소수로 바꾼 뒤 나누게 해서 아래처럼 나오게 하세요(%.2f).\n50점대 0.05\n60점대 0.15\n…\n합 1.00',
      hints: ['나누기 전에 한쪽을 소수로 바꿔야 해요.', '(double) freq[i] 처럼 앞에 붙이면 소수가 돼요.', 'rel = (double) freq[i] / total;'],
      solution: P([], '', R`  int freq[5] = {1, 3, 6, 6, 4};
  int i, total = 0;
  double rel, rel_sum = 0;
  for (i = 0; i < 5; i++) {
    total += freq[i];
  }
  for (i = 0; i < 5; i++) {
    rel = (double) freq[i] / total;
    rel_sum += rel;
    printf("%d점대 %.2f\n", 50 + 10 * i, rel);
  }
  printf("합 %.2f\n", rel_sum);`),
      swap: ['rel = (double) freq[i] / total;', 'rel = freq[i] / total;'],
      cases: [{ stdin: [], expected: '50점대 0.05\n60점대 0.15\n70점대 0.30\n80점대 0.30\n90점대 0.20\n합 1.00' }],
      math: '상대도수 = [[그 계급의 도수|도수의 총합]]\n상대도수의 총합은 늘 1 이에요.',
      check: '0.05 + 0.15 + 0.3 + 0.3 + 0.2 = 1 — 상대도수를 모두 더하면 1 이에요.',
      note: '1 / 20 → 0 · (double) 1 / 20 → 0.05'
    }),
    L({
      id: 'cm-n4-03', unit: 'n4', kind: 'blank', title: '주사위 두 개 — 합이 7 이 되는 경우', time: 5,
      grade: '중2', topic: '경우의 수', needs: '이중 반복',
      lead: '주사위 두 개를 던질 때 나올 수 있는 모든 경우는 바깥 반복(첫째 주사위)과 안쪽 반복(둘째 주사위)으로 빠짐없이 만들 수 있어요. 그중 조건에 맞는 것만 골라 세면 경우의 수가 돼요.',
      task: '빈칸을 채워 두 눈의 합이 7이 되는 경우를 모두 보여 주고, 경우의 수를 출력하세요.',
      hints: ['두 눈의 합은 a + b 예요.', '합이 7 인 경우만 골라야 해요.', 'if (a + b == 7) {'],
      solution: P([], '', R`  int a, b, count = 0;
  for (a = 1; a <= 6; a++) {
    for (b = 1; b <= 6; b++) {
      if (a + b == 7) {
        printf("%d %d\n", a, b);
        count++;
      }
    }
  }
  printf("경우의 수: %d\n", count);`),
      swap: ['a + b == 7', 'a + b == ___'],
      cases: [{ stdin: [], expected: '1 6\n2 5\n3 4\n4 3\n5 2\n6 1\n경우의 수: 6' }],
      math: '주사위 두 개를 던지면 모든 경우는 6 × 6 = 36 가지\n합이 7: (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1) → 6 가지',
      check: '합이 7 인 경우가 6 가지로 가장 많아요 — 확률로는 [[6|36]] = [[1|6]] 이에요.',
      note: '(1, 6) 과 (6, 1) 은 서로 다른 경우예요(주사위가 두 개라서).'
    }),
    L({
      id: 'cm-n4-04', unit: 'n4', kind: 'write', title: '확률을 기약분수로 나타내기', time: 8,
      grade: '중2', topic: '확률', needs: '이중 반복·함수',
      lead: '확률은 "어떤 사건이 일어나는 경우의 수 ÷ 모든 경우의 수"예요. 주사위 두 개는 모든 경우가 36가지이니, 원하는 합이 나오는 경우를 세어 36으로 나누면 돼요. 결과는 기약분수로 줄여서 보여 줘요. 최대공약수 함수 gcd 는 이미 만들어 두었어요.',
      task: '두 눈의 합을 입력받아, 그 합이 나올 확률을 "경우의 수/36 = 기약분수" 꼴로 보여 주세요.\n7 → 6/36 = 1/6\n10 → 3/36 = 1/12',
      hints: ['이중 반복으로 a + b == target 인 경우를 세어 count 에 담으세요.', 'g = gcd(count, 36); 으로 구한 뒤 count / g 와 36 / g 를 보여 줘요.', R`int target, a, b, g, count = 0;
scanf("%d", &target);
for (a = 1; a <= 6; a++) {
  for (b = 1; b <= 6; b++) {
    if (a + b == target) {
      count++;
    }
  }
}
g = gcd(count, 36);
printf("%d/36 = %d/%d\n", count, count / g, 36 / g);`],
      starter: P([], GCD, '  // 두 눈의 합을 입력받아 확률을 기약분수로 보여 주세요\n'),
      solution: P([], GCD, R`  int target, a, b, g, count = 0;
  scanf("%d", &target);
  for (a = 1; a <= 6; a++) {
    for (b = 1; b <= 6; b++) {
      if (a + b == target) {
        count++;
      }
    }
  }
  g = gcd(count, 36);
  printf("%d/36 = %d/%d\n", count, count / g, 36 / g);`),
      cases: [{ stdin: ['7'], expected: '6/36 = 1/6' }, { stdin: ['10'], expected: '3/36 = 1/12' }, { stdin: ['2'], expected: '1/36 = 1/36' }],
      math: '확률 = [[사건이 일어나는 경우의 수|모든 경우의 수]]\n합이 10: (4, 6), (5, 5), (6, 4) → [[3|36]] = [[1|12]]',
      check: '분자·분모를 최대공약수로 나눠 기약분수로 — [[6|36]] = [[1|6]], [[3|36]] = [[1|12]].',
      note: '분수 모양 글자는 printf("%d/%d") 로 찍어요 — 계산은 정수 나눗셈으로 딱 나누어떨어져요.'
    }),
    L({
      id: 'cm-n4-05', unit: 'n4', kind: 'blank', title: '평균·중앙값·최빈값', time: 8,
      grade: '중3', topic: '대푯값', needs: '배열·이중 반복',
      lead: '자료 전체를 하나의 수로 대표하는 값을 대푯값이라고 해요. 평균은 모두 더해 개수로 나눈 값, 중앙값은 크기순으로 늘어놓았을 때 한가운데 값, 최빈값은 가장 많이 나온 값이에요. 자료가 짝수 개면 한가운데가 두 개라 그 둘의 평균이 중앙값이에요. C에는 정렬·개수 세기 기능이 따로 없어서, 자료는 미리 크기순으로 담아 두고 최빈값은 이중 반복으로 직접 세요.',
      task: '빈칸을 채워 자료 10개(이미 크기순)의 평균, 중앙값, 최빈값을 보여 주세요.',
      hints: ['자료 10개 중 가운데 두 개는 0부터 세어 4번 칸과 5번 칸이에요.', 'n / 2 - 1 = 4, n / 2 = 5 예요.', 'median = (data[n / 2 - 1] + data[n / 2]) / 2.0;'],
      solution: P([], '', R`  int data[10] = {3, 3, 3, 5, 6, 7, 7, 8, 9, 9};
  int n = 10, i, j, c, sum = 0, best = data[0], best_count = 0;
  double median;
  for (i = 0; i < n; i++) {
    sum += data[i];
  }
  printf("평균: %.1f\n", (double) sum / n);
  if (n % 2 == 1) {
    median = data[n / 2];
  } else {
    median = (data[n / 2 - 1] + data[n / 2]) / 2.0;
  }
  printf("중앙값: %.1f\n", median);
  for (i = 0; i < n; i++) {
    c = 0;
    for (j = 0; j < n; j++) {
      if (data[j] == data[i]) c++;
    }
    if (c > best_count) {
      best_count = c;
      best = data[i];
    }
  }
  printf("최빈값: %d\n", best);`),
      swap: ['+ data[n / 2]) / 2.0', '+ data[___]) / 2.0'],
      cases: [{ stdin: [], expected: '평균: 6.0\n중앙값: 6.5\n최빈값: 3' }],
      math: '평균 = [[변량의 총합|변량의 개수]]\n중앙값: 크기순으로 늘어놓았을 때 한가운데 값(짝수 개면 가운데 두 값의 평균)\n최빈값: 가장 많이 나타나는 값',
      check: '자료가 10개(짝수)라 5번째 값 6 과 6번째 값 7 의 평균 6.5 가 중앙값이에요.',
      note: '수학의 "5번째"는 C 배열의 4번 칸 — 칸 번호는 0부터 세요.'
    }),
    L({
      id: 'cm-n4-06', unit: 'n4', kind: 'write', title: '분산과 표준편차', time: 8,
      grade: '중3', topic: '산포도', needs: '배열·반복·math.h',
      lead: '자료가 평균에서 얼마나 흩어져 있는지 나타내는 값을 산포도라고 해요. 각 변량에서 평균을 뺀 값이 편차인데, 편차를 그냥 더하면 늘 0이 되어 버려요. 그래서 편차를 제곱해 평균을 낸 것이 분산이고, 분산의 제곱근이 표준편차예요.',
      task: '자료 {4, 6, 8, 5, 7} 의 평균, 분산, 표준편차를 보여 주세요. 평균·분산은 %.1f, 표준편차는 %.2f 로 보여 줘요.\n평균: 6.0\n분산: 2.0\n표준편차: 1.41',
      hints: ['합을 구해 평균 m = (double) sum / 5 를 먼저 구하세요.', '반복으로 (data[i] - m) * (data[i] - m) 을 모두 더해 5 로 나누면 분산이에요. 표준편차는 sqrt(분산).', R`int i, sum = 0;
double m, var, total = 0;
for (i = 0; i < 5; i++) {
  sum += data[i];
}
m = (double) sum / 5;
for (i = 0; i < 5; i++) {
  total += (data[i] - m) * (data[i] - m);
}
var = total / 5;
printf("평균: %.1f\n", m);
printf("분산: %.1f\n", var);
printf("표준편차: %.2f\n", sqrt(var));`],
      starter: P(['math'], '', '  int data[5] = {4, 6, 8, 5, 7};\n  // 평균, 분산, 표준편차를 구해 보세요\n'),
      solution: P(['math'], '', R`  int data[5] = {4, 6, 8, 5, 7};
  int i, sum = 0;
  double m, var, total = 0;
  for (i = 0; i < 5; i++) {
    sum += data[i];
  }
  m = (double) sum / 5;
  for (i = 0; i < 5; i++) {
    total += (data[i] - m) * (data[i] - m);
  }
  var = total / 5;
  printf("평균: %.1f\n", m);
  printf("분산: %.1f\n", var);
  printf("표준편차: %.2f\n", sqrt(var));`),
      cases: [{ stdin: [], expected: '평균: 6.0\n분산: 2.0\n표준편차: 1.41' }],
      math: '편차 = 변량 − 평균 · 분산 = [[(편차)² 의 총합|변량의 개수]]\n표준편차 = √{분산}',
      check: '편차의 합은 늘 0 — (−2) + 0 + 2 + (−1) + 1 = 0 이라 제곱해서 더해요. 표준편차 √{2} ≈ 1.41.',
      note: '(data[i] - m) * (data[i] - m) → 편차의 제곱'
    }),
    L({
      id: 'cm-n4-07', unit: 'n4', kind: 'write', title: '산점도를 글자로 그리기', time: 9,
      grade: '중3', topic: '상관관계', needs: '이중 반복·배열',
      lead: '두 변량을 순서쌍 (x, y)로 좌표평면에 점으로 찍은 그림이 산점도예요. 학생 8명의 공부 시간 등급(x)과 점수 등급(y)을 배열 xs, ys에 같은 번호 칸으로 담았어요. 칸마다 그 자리에 학생이 있으면 *, 없으면 . 을 찍으면 산점도가 돼요.',
      task: 'y가 5부터 1까지 위에서 아래로, x가 1부터 5까지 왼쪽에서 오른쪽으로 가는 산점도를 그리세요. 줄 앞에는 y값과 | 를 붙여요.\n5|....*\n4|...**\n3|..*..\n2|***..\n1|*....',
      hints: ['바깥 반복은 y(5 → 1), 안쪽 반복은 x(1 → 5)예요. 줄마다 printf("%d|", y) 로 시작하고, 칸마다 mark = \'.\' 로 시작하세요.', '칸 안에서 for (i = 0; i < 8; i++) 로 학생을 하나씩 보며 xs[i] == x && ys[i] == y 이면 mark = \'*\' 예요. 한 글자는 printf("%c", mark) 로 찍어요.', R`int x, y, i;
char mark;
for (y = 5; y >= 1; y--) {
  printf("%d|", y);
  for (x = 1; x <= 5; x++) {
    mark = '.';
    for (i = 0; i < 8; i++) {
      if (xs[i] == x && ys[i] == y) mark = '*';
    }
    printf("%c", mark);
  }
  printf("\n");
}`],
      starter: P([], '', '  int xs[8] = {1, 1, 2, 3, 3, 4, 5, 5};\n  int ys[8] = {1, 2, 2, 2, 3, 4, 4, 5};\n  // 글자로 산점도를 그려 보세요\n'),
      solution: P([], '', R`  int xs[8] = {1, 1, 2, 3, 3, 4, 5, 5};
  int ys[8] = {1, 2, 2, 2, 3, 4, 4, 5};
  int x, y, i;
  char mark;
  for (y = 5; y >= 1; y--) {
    printf("%d|", y);
    for (x = 1; x <= 5; x++) {
      mark = '.';
      for (i = 0; i < 8; i++) {
        if (xs[i] == x && ys[i] == y) mark = '*';
      }
      printf("%c", mark);
    }
    printf("\n");
  }`),
      cases: [{ stdin: [], expected: '5|....*\n4|...**\n3|..*..\n2|***..\n1|*....' }],
      math: '산점도: 두 변량의 순서쌍 (x, y) 를 좌표평면에 점으로 찍은 그림\n점들이 오른쪽 위로 향하면 양의 상관관계, 오른쪽 아래로 향하면 음의 상관관계',
      check: '별이 왼쪽 아래에서 오른쪽 위로 몰려 있어요 — 공부 시간이 늘면 점수도 느는 양의 상관관계예요.',
      note: 'xs[i] 와 ys[i] 는 같은 학생의 두 값이에요 · 한 글자는 작은따옴표 \'*\''
    }),
    L({
      id: 'cm-n4-08', unit: 'n4', kind: 'change', title: '순열의 수와 조합의 수', time: 7,
      grade: '고등', topic: '순열과 조합', needs: '함수·반복',
      lead: 'n개에서 r개를 뽑아 순서 있게 줄 세우는 경우의 수를 순열 nPr, 순서 없이 뽑기만 하는 경우의 수를 조합 nCr 이라고 해요. 조합은 순열에서 "뽑힌 r개끼리 자리를 바꾼 것"을 같은 것으로 보니, 순열을 r! (= r × (r − 1) × … × 1)로 나누면 돼요.',
      task: '지금 comb 함수는 순열 값을 그대로 돌려줘서 5C2 가 20으로 틀리게 나와요. r! 로 나누도록 고쳐 5C2 = 10 이 나오게 하세요.',
      hints: ['r! 은 이미 만들어 둔 fact(r) 로 구할 수 있어요.', '정수끼리 / 는 몫이지만, 순열은 r! 로 늘 나누어떨어져요.', 'return perm(n, r) / fact(r);'],
      solution: P([], R`int fact(int k) {
  int i, result = 1;
  for (i = 1; i <= k; i++) {
    result = result * i;
  }
  return result;
}

int perm(int n, int r) {
  int i, result = 1;
  for (i = 0; i < r; i++) {
    result = result * (n - i);
  }
  return result;
}

int comb(int n, int r) {
  return perm(n, r) / fact(r);
}`, R`  int n, r;
  scanf("%d", &n);
  scanf("%d", &r);
  printf("%dP%d = %d\n", n, r, perm(n, r));
  printf("%dC%d = %d\n", n, r, comb(n, r));`),
      swap: ['return perm(n, r) / fact(r);', 'return perm(n, r);'],
      cases: [{ stdin: ['5', '2'], expected: '5P2 = 20\n5C2 = 10' }, { stdin: ['10', '3'], expected: '10P3 = 720\n10C3 = 120' }, { stdin: ['4', '4'], expected: '4P4 = 24\n4C4 = 1' }],
      math: 'ₙPᵣ = n × (n − 1) × … × (n − r + 1)\nₙCᵣ = [[ₙPᵣ|r!]] (순서를 생각하지 않으니 r! 로 나눠요)',
      check: '5명 중 2명을 뽑아 줄 세우면 20 가지, 그냥 뽑으면 (가, 나) 와 (나, 가) 가 같아 [[20|2]] = 10 가지예요.',
      note: '코드에서는 ₙPᵣ 를 5P2 처럼 써요 · int 는 약 21억까지라 13! 부터는 넘쳐요.'
    }),
    L({
      id: 'cm-n4-09', unit: 'n4', kind: 'write', title: '등차수열·등비수열의 합 — 공식과 반복 비교', time: 8,
      grade: '고등', topic: '수열', needs: '반복',
      lead: '등차수열은 일정한 수(공차)를 더해 가는 수열, 등비수열은 일정한 수(공비)를 곱해 가는 수열이에요. 합의 공식이 정말 맞는지, 반복으로 하나씩 더한 값과 비교해 확인해 봐요. 공식의 rⁿ 은 반복으로 r 을 n번 곱해 만들어요.',
      task: '첫째항 3, 공차 4 인 등차수열의 첫째항부터 제10항까지의 합과, 첫째항 2, 공비 3 인 등비수열의 첫째항부터 제6항까지의 합을 반복과 공식으로 각각 구해 보여 주세요. 공식의 나눗셈은 나누어떨어지니 정수 / 를 그대로 써요.\n등차 반복: 210\n등차 공식: 210\n등비 반복: 728\n등비 공식: 728',
      hints: ['반복: term 을 첫째항으로 두고 n번 동안 total 에 더한 뒤 term += 공차 (등비는 term *= 공비). 등비 반복을 하며 rn *= r 도 함께 하면 rⁿ 이 만들어져요.', '등차 공식 n * (2 * a + (n - 1) * d) / 2, 등비 공식 a * (rn - 1) / (r - 1).', R`int a = 3, d = 4, n = 10, r = 3, i, total = 0, term, rn = 1;
term = a;
for (i = 0; i < n; i++) {
  total += term;
  term += d;
}
printf("등차 반복: %d\n", total);
printf("등차 공식: %d\n", n * (2 * a + (n - 1) * d) / 2);
a = 2;
n = 6;
total = 0;
term = a;
for (i = 0; i < n; i++) {
  total += term;
  term *= r;
  rn *= r;
}
printf("등비 반복: %d\n", total);
printf("등비 공식: %d\n", a * (rn - 1) / (r - 1));`],
      starter: P([], '', '  // 등차수열과 등비수열의 합을 반복과 공식으로 구해 비교해 보세요\n'),
      solution: P([], '', R`  int a = 3, d = 4, n = 10, r = 3, i, total = 0, term, rn = 1;
  term = a;
  for (i = 0; i < n; i++) {
    total += term;
    term += d;
  }
  printf("등차 반복: %d\n", total);
  printf("등차 공식: %d\n", n * (2 * a + (n - 1) * d) / 2);
  a = 2;
  n = 6;
  total = 0;
  term = a;
  for (i = 0; i < n; i++) {
    total += term;
    term *= r;
    rn *= r;
  }
  printf("등비 반복: %d\n", total);
  printf("등비 공식: %d\n", a * (rn - 1) / (r - 1));`),
      cases: [{ stdin: [], expected: '등차 반복: 210\n등차 공식: 210\n등비 반복: 728\n등비 공식: 728' }],
      math: '등차수열의 합 Sₙ = [[n × (2a + (n − 1)d)|2]]\n등비수열의 합 Sₙ = [[a × (rⁿ − 1)|r − 1]] (r ≠ 1)',
      check: '반복으로 하나씩 더한 값과 공식 값이 똑같아요 — 3 + 7 + … + 39 = [[10 × (3 + 39)|2]] = 210.',
      note: 'term *= r → term = term * r · C 에는 거듭제곱 기호가 없어요'
    }),
    L({
      id: 'cm-n4-10', unit: 'n4', kind: 'blank', title: '동전 던지기 실험 — 큰 수의 법칙', time: 6,
      grade: '고등', topic: '확률(모의실험)', needs: '반복·rand',
      lead: '동전을 10번 던지면 앞면이 3번만 나올 수도 있어요. 하지만 던지는 횟수를 아주 많이 늘리면 앞면이 나온 비율은 점점 2분의 1 에 가까워져요. 이것을 큰 수의 법칙이라고 해요. #include <stdlib.h> 의 rand() 는 무작위처럼 보이는 수를 만들어 주고, rand() % 2 는 0 또는 1 이라 1을 앞면으로 보면 동전 던지기가 돼요. rand() 는 사실 정해진 식으로 수를 이어 만드는 "흉내 무작위"라서, srand(2026) 으로 시작점을 정해 두면 같은 실행기에서는 실행할 때마다 똑같은 결과가 나와요. 다만 다른 C 컴파일러에서는 수가 조금 달라질 수 있어요.',
      task: '빈칸을 채워 동전을 10만 번 던지고, 앞면이 나온 비율(상대도수)을 %.1f 로 보여 주세요. 정수끼리 나누면 0 이 되니 (double) 을 붙여 나눠요. 비율은 0.5 가 나와요.',
      hints: ['비율 = 앞면 횟수 ÷ 던진 횟수예요.', '던진 횟수는 n 에 들어 있어요.', 'printf("앞면 비율: %.1f\\n", (double) heads / n);'],
      solution: P(['stdlib'], '', R`  int n = 100000, heads = 0, i;
  srand(2026);
  for (i = 0; i < n; i++) {
    if (rand() % 2 == 1) {
      heads++;
    }
  }
  printf("던진 횟수: %d\n", n);
  printf("앞면 비율: %.1f\n", (double) heads / n);`),
      swap: ['(double) heads / n)', '(double) heads / ___)'],
      cases: [{ stdin: [], expected: '던진 횟수: 100000\n앞면 비율: 0.5' }],
      math: '앞면이 나올 확률 = [[1|2]]\n던진 횟수가 많아질수록 (앞면 횟수 ÷ 던진 횟수) 가 [[1|2]] 에 가까워져요(큰 수의 법칙).',
      check: '10만 번 던지면 상대도수가 거의 정확히 0.5 — 수학적 확률 [[1|2]] 과 같아져요.',
      note: 'srand(시작점) 을 바꾸면 다른 결과 · rand() % 2 → 0 또는 1'
    })
  ]
};
export default course;
