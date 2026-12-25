// C 과정 2부(확인-100개-설계.html, 2026-12-08 승인): 기존 6단원에 2개씩 + 새 단원 5개 + 프로젝트 9개 = 61개.
// c.js 가 이 실습들을 가져와 단원 차례대로 합친다. 코드는 String.raw 로 써서 C 의 \n 을 그대로 둔다.
// picoc 은 변수 길이 배열·구조체 초기값({…})·const 를 못 쓰므로 배열 크기는 수로, 구조체는 칸마다 따로 담는다.
const R = String.raw;
const P = (libs, defs, body) => ['stdio', ...libs].map(l => `#include <${l}.h>\n`).join('') + '\n' +
  (defs ? defs + '\n\n' : '') + 'int main() {\n' + body + '\n  return 0;\n}';
// swap: [정답 속 글자, 바꿀 글자] — 정답에서 한 곳만 바꿔 시작 코드를 만든다(빈칸·고치기). 읽기·따라하기는 시작 = 정답.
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

export default [
  // ---------- 1단원 출력과 값 (+2) ----------
  L({
    id: 'c-u1-07', unit: 'u1', kind: 'blank', title: '여러 값을 한 줄에 보여 주기', time: 5,
    lead: 'printf() 한 번에 자리 표시를 여러 개 넣을 수 있어요. 따옴표 안의 %d 자리에 쉼표 뒤의 값이 앞에서부터 차례로 들어가요.',
    task: '사과 3개와 배 5개를 한 줄에 "사과 3개, 배 5개"로 보여 주도록 빈칸을 채우세요.',
    hints: ['5가 들어갈 자리 표시가 필요해요.', '정수 자리 표시는 %d예요.', R`printf("사과 %d개, 배 %d개\n", 3, 5);`],
    solution: P([], '', R`  printf("사과 %d개, 배 %d개\n", 3, 5);`),
    swap: ['배 %d개', '배 ___개'],
    cases: [{ stdin: [], expected: '사과 3개, 배 5개' }],
    note: '자리 표시 수와 쉼표 뒤 값의 수가 같아야 해요.'
  }),
  L({
    id: 'c-u1-08', unit: 'u1', kind: 'write', title: '소수점 자리 맞춰 가격표 만들기', time: 7,
    lead: '%.2f는 "소수 둘째 자리까지 보여 줘요"라는 자리 표시예요. 4.5도 4.50으로 나와서 가격표가 가지런해져요.',
    task: '커피 4.5달러, 빵 2.25달러예요. 아래처럼 세 줄을 출력하세요. 합계는 C가 계산하게 하세요.\n커피 4.50\n빵 2.25\n합계 6.75',
    hints: ['소수 자리 표시는 %f, 둘째 자리까지는 %.2f예요.', '합계 줄은 printf("합계 %.2f\\n", 4.5 + 2.25);처럼 써요.', R`printf("커피 %.2f\n", 4.5);
printf("빵 %.2f\n", 2.25);
printf("합계 %.2f\n", 4.5 + 2.25);`],
    starter: P([], '', R`  // 가격표 세 줄을 출력하세요
`),
    solution: P([], '', R`  printf("커피 %.2f\n", 4.5);
  printf("빵 %.2f\n", 2.25);
  printf("합계 %.2f\n", 4.5 + 2.25);`),
    cases: [{ stdin: [], expected: '커피 4.50\n빵 2.25\n합계 6.75' }],
    note: '%.1f는 첫째 자리까지, %.2f는 둘째 자리까지'
  }),

  // ---------- 2단원 변수와 계산 (+2) ----------
  L({
    id: 'c-u2-07', unit: 'u2', kind: 'blank', title: '거스름돈을 동전으로 나누기', time: 6,
    lead: '정수끼리 나누면 몫만 남아요. 780 / 500은 1이고, 남는 돈은 나머지 기호 %로 구해요. 780 % 500은 280이에요.',
    task: '거스름돈 780원을 500원·100원·10원 동전으로 나누도록 빈칸을 채우세요.',
    hints: ['500원짜리 개수는 "몇 번 들어가나", 곧 몫이에요.', '정수끼리 몫은 / 로 구해요.', 'int c500 = money / 500;'],
    solution: P([], '', R`  int money = 780;
  int c500 = money / 500;
  money = money % 500;
  int c100 = money / 100;
  money = money % 100;
  int c10 = money / 10;
  printf("500원 %d개\n", c500);
  printf("100원 %d개\n", c100);
  printf("10원 %d개\n", c10);`),
    swap: ['money / 500', 'money ___ 500'],
    cases: [{ stdin: [], expected: '500원 1개\n100원 2개\n10원 8개' }],
    note: '/ = 몫, % = 나머지 (정수끼리일 때)'
  }),
  L({
    id: 'c-u2-08', unit: 'u2', kind: 'write', title: '분을 시간과 분으로 바꾸기', time: 7,
    lead: '1시간은 60분이에요. 분을 60으로 나눈 몫이 시간, 나머지가 남은 분이에요.',
    task: '분을 하나 입력받아 "몇시간 몇분"으로 출력하세요. 입력이 125이면 이렇게 나와요.\n2시간 5분',
    hints: ['int m; scanf("%d", &m);로 입력받아요.', '시간은 m / 60, 남은 분은 m % 60이에요.', R`int m;
scanf("%d", &m);
printf("%d시간 %d분\n", m / 60, m % 60);`],
    starter: P([], '', R`  // 분을 입력받아 시간과 분으로 바꾸세요
`),
    solution: P([], '', R`  int m;
  scanf("%d", &m);
  printf("%d시간 %d분\n", m / 60, m % 60);`),
    cases: [{ stdin: ['125'], expected: '2시간 5분' }, { stdin: ['60'], expected: '1시간 0분' }, { stdin: ['45'], expected: '0시간 45분' }],
    note: '몫과 나머지는 시간·돈·묶음 계산에 자주 써요.'
  }),

  // ---------- 3단원 조건 (+2) ----------
  L({
    id: 'c-u3-07', unit: 'u3', kind: 'blank', title: '짝수 홀수 알려 주기', time: 5,
    lead: '2로 나눈 나머지가 0이면 짝수, 1이면 홀수예요. "같은가?"를 묻는 기호는 == (등호 두 개)예요. 등호 하나 =는 "담아요"라는 뜻이라 달라요.',
    task: '수를 입력받아 짝수인지 홀수인지 알려 주도록 빈칸을 채우세요.',
    hints: ['n % 2가 0과 "같은지" 물어요.', '같은가를 묻는 기호는 ==예요.', 'if (n % 2 == 0) {'],
    solution: P([], '', R`  int n;
  scanf("%d", &n);
  if (n % 2 == 0) {
    printf("짝수예요\n");
  } else {
    printf("홀수예요\n");
  }`),
    swap: ['n % 2 == 0', 'n % 2 ___ 0'],
    cases: [{ stdin: ['4'], expected: '짝수예요' }, { stdin: ['7'], expected: '홀수예요' }],
    note: '== 는 묻기, = 는 담기'
  }),
  L({
    id: 'c-u3-08', unit: 'u3', kind: 'write', title: '윤년 판별하기', time: 9,
    lead: '윤년은 4로 나누어떨어지지만 100으로는 안 나누어떨어지는 해, 또는 400으로 나누어떨어지는 해예요. "그리고"는 &&, "또는"은 ||로 써요.',
    task: '연도를 입력받아 "윤년이에요" 또는 "평년이에요"를 출력하세요.',
    hints: ['4로 나누어떨어진다 = y % 4 == 0', '100으로 안 나누어떨어진다 = y % 100 != 0', R`int y;
scanf("%d", &y);
if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0) {
  printf("윤년이에요\n");
} else {
  printf("평년이에요\n");
}`],
    starter: P([], '', R`  // 연도를 입력받아 윤년인지 알려 주세요
`),
    solution: P([], '', R`  int y;
  scanf("%d", &y);
  if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0) {
    printf("윤년이에요\n");
  } else {
    printf("평년이에요\n");
  }`),
    cases: [{ stdin: ['2024'], expected: '윤년이에요' }, { stdin: ['1900'], expected: '평년이에요' }, { stdin: ['2000'], expected: '윤년이에요' }, { stdin: ['2023'], expected: '평년이에요' }],
    note: '&& = 그리고, || = 또는, != = 같지 않다'
  }),

  // ---------- 4단원 반복 (+2) ----------
  L({
    id: 'c-u4-07', unit: 'u4', kind: 'blank', title: '10부터 거꾸로 세기', time: 5,
    lead: 'for 반복은 수를 줄여 가며 셀 수도 있어요. i++는 1 늘리기, i--는 1 줄이기예요.',
    task: '10부터 1까지 한 줄에 거꾸로 센 뒤 "발사!"를 출력하도록 빈칸을 채우세요.',
    hints: ['i를 하나씩 "줄여야" 해요.', '1 줄이기는 i--예요.', 'for (i = 10; i >= 1; i--) {'],
    solution: P([], '', R`  int i;
  for (i = 10; i >= 1; i--) {
    printf("%d ", i);
  }
  printf("\n발사!\n");`),
    swap: ['i--', 'i___'],
    cases: [{ stdin: [], expected: '10 9 8 7 6 5 4 3 2 1\n발사!' }],
    note: '줄 끝의 빈칸은 채점할 때 보지 않아요.'
  }),
  L({
    id: 'c-u4-08', unit: 'u4', kind: 'write', title: '0을 넣을 때까지 더하기', time: 8,
    lead: '몇 개를 입력할지 모를 때는 "끝 표시"를 정해요. 0이 들어오면 멈추기로 하고, while로 0이 아닌 동안 계속 더해요.',
    task: '수를 계속 입력받다가 0이 들어오면 멈추고 합계를 출력하세요. 5, 3, 0이 들어오면 이렇게 나와요.\n합계 8',
    hints: ['먼저 하나를 읽고, while (n != 0) 안에서 더한 뒤 다음 수를 읽어요.', 'int n, total = 0; scanf("%d", &n);', R`int n, total = 0;
scanf("%d", &n);
while (n != 0) {
  total += n;
  scanf("%d", &n);
}
printf("합계 %d\n", total);`],
    starter: P([], '', R`  // 0이 들어올 때까지 더하세요
`),
    solution: P([], '', R`  int n, total = 0;
  scanf("%d", &n);
  while (n != 0) {
    total += n;
    scanf("%d", &n);
  }
  printf("합계 %d\n", total);`),
    cases: [{ stdin: ['5', '3', '0'], expected: '합계 8' }, { stdin: ['0'], expected: '합계 0' }, { stdin: ['10', '20', '30', '0'], expected: '합계 60' }],
    note: '반복 안에서 다음 값을 꼭 다시 읽어야 끝나요.'
  }),

  // ---------- 5단원 묶음 자료(배열) (+2) ----------
  L({
    id: 'c-u5-07', unit: 'u5', kind: 'blank', title: '목록을 거꾸로 보여 주기', time: 6,
    lead: '배열을 거꾸로 훑으려면 마지막 칸 번호에서 시작해 0까지 줄여 가요. 5칸이면 마지막 번호는 4예요.',
    task: '5칸 배열을 마지막 칸부터 거꾸로 출력하도록 빈칸을 채우세요.',
    hints: ['시작 번호는 마지막 칸이에요.', '5칸의 마지막 번호는 5 - 1이에요.', 'for (i = 4; i >= 0; i--) {'],
    solution: P([], '', R`  int a[5] = {10, 20, 30, 40, 50};
  int i;
  for (i = 4; i >= 0; i--) {
    printf("%d\n", a[i]);
  }`),
    swap: ['i = 4', 'i = ___'],
    cases: [{ stdin: [], expected: '50\n40\n30\n20\n10' }],
    note: '마지막 칸 = 칸 수 - 1'
  }),
  L({
    id: 'c-u5-08', unit: 'u5', kind: 'write', title: '두 목록 짝지어 보여 주기', time: 8,
    lead: '번호가 같은 칸끼리 짝을 지으면 두 배열을 함께 쓸 수 있어요. 메뉴 이름 목록은 미리 만들어 두었어요. char *menu[3] 의 별표(*)는 지금은 "글자 여러 개(문자열)를 담는 목록" 표시로만 알아 두세요(7단원에서 문자열을 더 배워요). 문자열을 보여 주는 자리는 %d 가 아니라 %s 예요.',
    task: '값 배열을 만들고, 메뉴 배열과 짝지어 아래처럼 출력하세요.\n김밥 3000\n라면 4000\n떡볶이 5000',
    hints: ['int price[3] = {3000, 4000, 5000}; 를 만들어요.', 'for로 i를 0부터 2까지 돌며 menu[i]와 price[i]를 함께 출력해요.', R`printf("%s %d\n", menu[i], price[i]);`],
    starter: P([], '', R`  char *menu[3] = {"김밥", "라면", "떡볶이"};
  // 값 배열을 만들고 메뉴와 짝지어 출력하세요
`),
    solution: P([], '', R`  char *menu[3] = {"김밥", "라면", "떡볶이"};
  int price[3] = {3000, 4000, 5000};
  int i;
  for (i = 0; i < 3; i++) {
    printf("%s %d\n", menu[i], price[i]);
  }`),
    cases: [{ stdin: [], expected: '김밥 3000\n라면 4000\n떡볶이 5000' }],
    note: '같은 번호 i로 두 배열을 함께 꺼내요.'
  }),

  // ---------- 6단원 함수 (+2) ----------
  L({
    id: 'c-u6-07', unit: 'u6', kind: 'blank', title: '참·거짓을 돌려주는 함수', time: 7,
    lead: 'C 는 보통 참·거짓을 1과 0으로 나타내요. 1이면 참, 0이면 거짓이에요. h >= 120 같은 비교도 맞으면 1, 틀리면 0이 돼요. 그래서 비교를 그대로 돌려주면 "참·거짓 함수"가 돼요.',
    task: '키가 120 이상이면 1(참)을 돌려주는 함수 can_ride를 완성하도록 빈칸을 채우세요.',
    hints: ['"120 이상"을 비교 기호로 써요.', '이상은 >=예요.', 'return h >= 120;'],
    solution: P([], R`int can_ride(int h) {
  return h >= 120;
}`, R`  int h;
  scanf("%d", &h);
  printf("돌려받은 값: %d\n", can_ride(h));
  if (can_ride(h)) {
    printf("탈 수 있어요\n");
  } else {
    printf("탈 수 없어요\n");
  }`),
    swap: ['h >= 120', 'h ___ 120'],
    cases: [{ stdin: ['130'], expected: '돌려받은 값: 1\n탈 수 있어요' }, { stdin: ['110'], expected: '돌려받은 값: 0\n탈 수 없어요' }],
    note: 'C에서 참 = 1(0이 아닌 수), 거짓 = 0'
  }),
  L({
    id: 'c-u6-08', unit: 'u6', kind: 'write', title: '함수 안에서 함수 부르기', time: 9,
    lead: '함수 안에서 다른 함수를 부를 수 있어요. 작은 함수를 먼저 만들고, 큰 함수가 그것을 가져다 써요. 부르는 쪽보다 위에 만들어 두어야 해요.',
    task: '수를 제곱하는 square와, 두 수의 제곱을 더하는 sum_squares(square를 불러 씀)를 main 위에 만드세요. 두 수를 입력받아 이렇게 출력하세요(3, 4일 때).\n제곱의 합: 25',
    hints: ['int square(int x) { return x * x; }', 'int sum_squares(int a, int b) { return square(a) + square(b); }', R`int a, b;
scanf("%d", &a);
scanf("%d", &b);
printf("제곱의 합: %d\n", sum_squares(a, b));`],
    starter: '#include <stdio.h>\n\n// 여기에 square와 sum_squares 함수를 만드세요\n\nint main() {\n  // 두 수를 입력받아 제곱의 합을 출력하세요\n\n  return 0;\n}',
    solution: P([], R`int square(int x) {
  return x * x;
}

int sum_squares(int a, int b) {
  return square(a) + square(b);
}`, R`  int a, b;
  scanf("%d", &a);
  scanf("%d", &b);
  printf("제곱의 합: %d\n", sum_squares(a, b));`),
    cases: [{ stdin: ['3', '4'], expected: '제곱의 합: 25' }, { stdin: ['1', '2'], expected: '제곱의 합: 5' }],
    note: '작은 함수를 모아 큰 함수를 만들어요.'
  }),

  // ---------- 7단원 글자 다루기(문자열) ----------
  L({
    id: 'c-u7-01', unit: 'u7', kind: 'read', title: '글자 수 세기', time: 5,
    lead: 'C의 문자열은 글자를 한 칸씩 담은 char 배열이에요. char word[20] = "coding";은 20칸 중 앞 6칸에 c·o·d·i·n·g를 담아요. 글자 수는 #include <string.h>를 더한 뒤 strlen()으로 세요. strlen 이 돌려주는 값은 int 와 조금 다른 종류라서, %d 로 보여 줄 때는 앞에 (int)를 붙여 정수로 맞춰요. 이 연습장에서는 한글 한 글자가 3칸(바이트)을 차지해서, 여기서는 영어 단어로 연습해요.',
    task: '실행해서 coding이 몇 글자인지 확인하세요.',
    hints: ['strlen은 string length(문자열 길이)의 줄임말이에요.', '맨 위에 #include <string.h>가 있어야 strlen을 쓸 수 있어요.', '그대로 실행하면 완료돼요.'],
    solution: P(['string'], '', R`  char word[20] = "coding";
  printf("%s: %d글자\n", word, (int)strlen(word));`),
    cases: [{ stdin: [], expected: 'coding: 6글자' }],
    note: '문자열은 %s, 글자 수는 (int)strlen()'
  }),
  L({
    id: 'c-u7-02', unit: 'u7', kind: 'follow', title: '이름 붙여 인사말 만들기', time: 6,
    lead: '문자열은 만들 때만 char name[20] = "Mina"; 처럼 = 로 채울 수 있어요. 그 뒤에는 = 로 다시 넣거나 + 로 붙일 수 없어요. 그때는 strcpy(담을 곳, 글자)로 담고, strcat(담을 곳, 글자)로 뒤에 이어 붙여요. 담을 곳 배열은 넉넉히 만들어요.',
    task: '예제를 실행해 인사말이 만들어지는지 확인하세요. 이름을 바꿔 다시 실행해 봐도 좋아요.',
    hints: ['strcpy = 복사해 담기(string copy)예요.', 'strcat = 뒤에 이어 붙이기(string concatenate)예요.', '그대로 실행하면 완료돼요.'],
    solution: P(['string'], '', R`  char name[20] = "Mina";
  char msg[50];
  strcpy(msg, "Hello, ");
  strcat(msg, name);
  strcat(msg, "!");
  printf("%s\n", msg);`),
    cases: [{ stdin: [], expected: 'Hello, Mina!' }],
    note: 'strcpy(담을 곳, 글자) / strcat(담을 곳, 붙일 글자)'
  }),
  L({
    id: 'c-u7-03', unit: 'u7', kind: 'change', title: '앞 세 글자만 꺼내기', time: 6,
    lead: '문자열 끝에는 눈에 안 보이는 끝 표시 \'\\0\'이 있어요. 앞 몇 글자만 꺼내려면 그만큼 칸을 옮겨 담고, 바로 뒤 칸에 \'\\0\'을 넣어 "여기까지"라고 알려 줘요.',
    task: '지금은 앞 두 글자 pr만 나와요. 앞 세 글자 pro가 나오도록 고치세요.',
    hints: ['옮겨 담는 반복 횟수와 끝 표시 자리를 함께 봐요.', 'i < 2와 part[2]의 2를 모두 3으로 바꿔요.', R`for (i = 0; i < 3; i++) part[i] = word[i];
part[3] = '\0';`],
    solution: P([], '', R`  char word[20] = "programming";
  char part[10];
  int i;
  for (i = 0; i < 3; i++) part[i] = word[i];
  part[3] = '\0';
  printf("%s\n", part);`),
    swap: [R`for (i = 0; i < 3; i++) part[i] = word[i];
  part[3] = '\0';`, R`for (i = 0; i < 2; i++) part[i] = word[i];
  part[2] = '\0';`],
    cases: [{ stdin: [], expected: 'pro' }],
    note: '끝 표시 \'\\0\'이 없으면 뒤의 엉뚱한 글자까지 나올 수 있어요.'
  }),
  L({
    id: 'c-u7-04', unit: 'u7', kind: 'blank', title: '글자 바꾸기', time: 6,
    lead: '문자열은 배열이라 w[i]로 한 글자씩 꺼내고 고칠 수 있어요. 글자 하나는 작은따옴표로 \'a\'처럼 써요. \'\\0\'(끝 표시)을 만날 때까지 반복하면 단어 끝까지 훑어요.',
    task: 'banana의 a를 모두 o로 바꿔 bonono가 나오도록 빈칸을 채우세요.',
    hints: ['a를 찾으면 그 칸에 o를 담아요.', '글자 하나는 작은따옴표로 써요.', R`if (w[i] == 'a') w[i] = 'o';`],
    solution: P([], '', R`  char w[20] = "banana";
  int i;
  for (i = 0; w[i] != '\0'; i++) {
    if (w[i] == 'a') w[i] = 'o';
  }
  printf("%s\n", w);`),
    swap: [R`w[i] = 'o'`, 'w[i] = ___'],
    cases: [{ stdin: [], expected: 'bonono' }],
    note: '\'a\' = 글자 하나, "a" = 문자열'
  }),
  L({
    id: 'c-u7-05', unit: 'u7', kind: 'change', title: '대문자로 바꾸기', time: 6,
    lead: '#include <ctype.h>를 더하면 글자 도구를 쓸 수 있어요. toupper(글자)는 대문자로, tolower(글자)는 소문자로 바꿔 돌려줘요.',
    task: '지금은 모두 소문자 hello로 나와요. 모두 대문자 HELLO가 나오도록 고치세요.',
    hints: ['소문자로 바꾸는 함수를 쓰고 있어요.', 'tolower를 toupper로 바꿔요.', 'w[i] = toupper(w[i]);'],
    solution: P(['ctype'], '', R`  char w[20] = "Hello";
  int i;
  for (i = 0; w[i] != '\0'; i++) {
    w[i] = toupper(w[i]);
  }
  printf("%s\n", w);`),
    swap: ['toupper(w[i])', 'tolower(w[i])'],
    cases: [{ stdin: [], expected: 'HELLO' }],
    note: 'toupper = 대문자로, tolower = 소문자로'
  }),
  L({
    id: 'c-u7-06', unit: 'u7', kind: 'blank', title: '한 글자씩 꺼내 보기', time: 5,
    lead: '글자 하나를 보여 주는 자리 표시는 %c예요(character, 글자). %s는 문자열 전체, %c는 한 글자예요.',
    task: 'cat을 한 줄에 한 글자씩 출력하도록 빈칸을 채우세요.',
    hints: ['한 글자 자리 표시가 필요해요.', '글자 하나 = %c예요.', R`printf("%c\n", w[i]);`],
    solution: P([], '', R`  char w[10] = "cat";
  int i;
  for (i = 0; w[i] != '\0'; i++) {
    printf("%c\n", w[i]);
  }`),
    swap: [R`printf("%c\n", w[i])`, R`printf("___\n", w[i])`],
    cases: [{ stdin: [], expected: 'c\na\nt' }],
    note: '%c = 글자 하나, %s = 문자열'
  }),
  L({
    id: 'c-u7-07', unit: 'u7', kind: 'write', title: '특정 글자 몇 번 나오나', time: 8,
    lead: '단어는 scanf("%s", w);로 받아요. 배열 이름 자체가 자리를 가리켜서 &를 붙이지 않아요. 글자 하나는 scanf(" %c", &c);로 받는데, %c 앞 빈칸이 앞 줄의 Enter를 건너뛰게 해 줘요.',
    task: '단어와 글자 하나를 입력받아 그 글자가 몇 번 나오는지 출력하세요. banana와 a가 들어오면 이렇게 나와요.\na: 3번',
    hints: ['char w[30]; char c; scanf("%s", w); scanf(" %c", &c);', '\'\\0\'까지 훑으며 w[i] == c이면 count++ 해요.', R`printf("%c: %d번\n", c, count);`],
    starter: P([], '', R`  // 단어와 글자를 입력받아 몇 번 나오는지 세세요
`),
    solution: P([], '', R`  char w[30];
  char c;
  int i, count = 0;
  scanf("%s", w);
  scanf(" %c", &c);
  for (i = 0; w[i] != '\0'; i++) {
    if (w[i] == c) count++;
  }
  printf("%c: %d번\n", c, count);`),
    cases: [{ stdin: ['banana', 'a'], expected: 'a: 3번' }, { stdin: ['hello', 'l'], expected: 'l: 2번' }, { stdin: ['sky', 'a'], expected: 'a: 0번' }],
    note: '문자열 입력은 & 없이, 글자 하나는 &c'
  }),
  L({
    id: 'c-u7-08', unit: 'u7', kind: 'write', title: '거꾸로 읽어도 같은 말인가', time: 9,
    lead: 'level처럼 거꾸로 읽어도 같은 말을 찾으려면 앞에서 i번째 글자와 뒤에서 i번째 글자(w[n - 1 - i])를 비교해요. 하나라도 다르면 같은 말이 아니에요.',
    task: '단어를 입력받아 "거꾸로 읽어도 같아요" 또는 "거꾸로 읽으면 달라요"를 출력하세요.',
    hints: ['int n = strlen(w);로 길이를 구해요(#include <string.h>).', 'same = 1로 시작해, w[i] != w[n - 1 - i]이면 same = 0으로 바꿔요.', R`int same = 1;
for (i = 0; i < n; i++) {
  if (w[i] != w[n - 1 - i]) same = 0;
}`],
    starter: '#include <stdio.h>\n#include <string.h>\n\nint main() {\n  // 단어를 입력받아 거꾸로 읽어도 같은지 알려 주세요\n\n  return 0;\n}',
    solution: P(['string'], '', R`  char w[30];
  int i, n, same = 1;
  scanf("%s", w);
  n = strlen(w);
  for (i = 0; i < n; i++) {
    if (w[i] != w[n - 1 - i]) same = 0;
  }
  if (same) {
    printf("거꾸로 읽어도 같아요\n");
  } else {
    printf("거꾸로 읽으면 달라요\n");
  }`),
    cases: [{ stdin: ['level'], expected: '거꾸로 읽어도 같아요' }, { stdin: ['hello'], expected: '거꾸로 읽으면 달라요' }, { stdin: ['noon'], expected: '거꾸로 읽어도 같아요' }],
    note: '뒤에서 i번째 = w[n - 1 - i]'
  }),

  // ---------- 8단원 반복 더 깊게 ----------
  L({
    id: 'c-u8-01', unit: 'u8', kind: 'read', title: '반복 안의 반복: 구구단 표', time: 6,
    lead: '반복 안에 반복을 넣으면 바깥이 한 번 돌 때 안쪽이 처음부터 끝까지 돌아요. 바깥은 단(2, 3), 안쪽은 곱하는 수(1~9)를 맡아요.',
    task: '실행해서 2단과 3단이 한 줄씩 나오는지 확인하세요.',
    hints: ['바깥 for의 d가 2일 때 안쪽 k가 1부터 9까지 돌아요.', '안쪽 반복이 끝나면 printf("\\n");로 줄을 바꿔요.', '그대로 실행하면 완료돼요.'],
    solution: P([], '', R`  int d, k;
  for (d = 2; d <= 3; d++) {
    printf("%d단:", d);
    for (k = 1; k <= 9; k++) {
      printf(" %d", d * k);
    }
    printf("\n");
  }`),
    cases: [{ stdin: [], expected: '2단: 2 4 6 8 10 12 14 16 18\n3단: 3 6 9 12 15 18 21 24 27' }],
    note: '바깥 1번 = 안쪽 전체 1바퀴'
  }),
  L({
    id: 'c-u8-02', unit: 'u8', kind: 'follow', title: '별로 삼각형 그리기', time: 6,
    lead: '줄 번호 r만큼 별을 찍으면 삼각형이 돼요. 안쪽 반복의 끝이 r에 따라 달라지는 것이 핵심이에요.',
    task: '예제를 실행해 별 삼각형이 나오는지 확인하세요. 4를 다른 수로 바꿔 봐도 좋아요.',
    hints: ['1줄엔 1개, 2줄엔 2개… r줄엔 r개예요.', '안쪽 반복이 s <= r까지 돌아요.', '그대로 실행하면 완료돼요.'],
    solution: P([], '', R`  int r, s;
  for (r = 1; r <= 4; r++) {
    for (s = 1; s <= r; s++) {
      printf("*");
    }
    printf("\n");
  }`),
    cases: [{ stdin: [], expected: '*\n**\n***\n****' }],
    note: '안쪽 반복의 횟수를 바깥 변수로 정할 수 있어요.'
  }),
  L({
    id: 'c-u8-03', unit: 'u8', kind: 'change', title: '찾으면 바로 멈추기(break)', time: 6,
    lead: 'break;는 반복을 그 자리에서 끝내요. 원하는 것을 찾았으면 더 볼 필요가 없을 때 써요.',
    task: '지금은 60점 미만 점수를 모두 보여 줘요. 처음 찾은 하나만 보여 주고 멈추도록 고치세요.',
    hints: ['찾았다고 출력한 바로 뒤에서 멈추면 돼요.', 'printf(…); 다음 줄에 break;를 넣어요.', R`if (s[i] < 60) {
  printf("%d번째에서 찾았어요: %d\n", i + 1, s[i]);
  break;
}`],
    solution: P([], '', R`  int s[6] = {72, 85, 55, 90, 40, 66};
  int i;
  for (i = 0; i < 6; i++) {
    if (s[i] < 60) {
      printf("%d번째에서 찾았어요: %d\n", i + 1, s[i]);
      break;
    }
  }`),
    swap: ['\n      break;', ''],
    cases: [{ stdin: [], expected: '3번째에서 찾았어요: 55' }],
    note: 'break = 반복 끝내기'
  }),
  L({
    id: 'c-u8-04', unit: 'u8', kind: 'blank', title: '건너뛰기(continue)', time: 5,
    lead: 'continue;는 이번 차례의 나머지를 건너뛰고 다음 차례로 넘어가요. 반복 자체는 계속돼요.',
    task: '1부터 10까지 중 3의 배수만 빼고 한 줄에 출력하도록 빈칸을 채우세요.',
    hints: ['3의 배수일 때 이번 차례를 건너뛰어요.', '건너뛰기 낱말은 continue예요.', 'if (i % 3 == 0) continue;'],
    solution: P([], '', R`  int i;
  for (i = 1; i <= 10; i++) {
    if (i % 3 == 0) continue;
    printf("%d ", i);
  }
  printf("\n");`),
    swap: ['continue;', '___;'],
    cases: [{ stdin: [], expected: '1 2 4 5 7 8 10' }],
    note: 'continue = 이번만 건너뛰기, break = 아예 끝내기'
  }),
  L({
    id: 'c-u8-05', unit: 'u8', kind: 'change', title: '약수 모두 찾기', time: 6,
    lead: 'n을 i로 나눈 나머지가 0이면 i는 n의 약수예요. 1부터 n까지 하나씩 나눠 보면 모두 찾을 수 있어요.',
    task: '지금은 12의 약수에서 12가 빠져 있어요. 12까지 포함되도록 고치세요.',
    hints: ['반복이 어디서 멈추는지 봐요.', 'i < n은 n을 빼요. n까지 넣으려면 <=예요.', 'for (i = 1; i <= n; i++) {'],
    solution: P([], '', R`  int n = 12, i;
  printf("%d의 약수:", n);
  for (i = 1; i <= n; i++) {
    if (n % i == 0) printf(" %d", i);
  }
  printf("\n");`),
    swap: ['i <= n', 'i < n'],
    cases: [{ stdin: [], expected: '12의 약수: 1 2 3 4 6 12' }],
    note: '< 는 미만(빼고), <= 는 이하(넣고)'
  }),
  L({
    id: 'c-u8-06', unit: 'u8', kind: 'blank', title: '소수인지 알아보기', time: 7,
    lead: '소수는 약수가 1과 자기 자신, 딱 2개뿐인 수예요. 약수 개수를 세어 2개이면 소수예요.',
    task: '수를 입력받아 소수인지 알려 주도록 빈칸을 채우세요.',
    hints: ['약수가 몇 개면 소수인지 떠올려요.', '1과 자기 자신, 2개예요.', 'if (count == 2) {'],
    solution: P([], '', R`  int n, i, count = 0;
  scanf("%d", &n);
  for (i = 1; i <= n; i++) {
    if (n % i == 0) count++;
  }
  if (count == 2) {
    printf("%d: 소수예요\n", n);
  } else {
    printf("%d: 소수가 아니에요\n", n);
  }`),
    swap: ['count == 2', 'count == ___'],
    cases: [{ stdin: ['7'], expected: '7: 소수예요' }, { stdin: ['9'], expected: '9: 소수가 아니에요' }, { stdin: ['2'], expected: '2: 소수예요' }],
    note: '1은 약수가 1개라 소수가 아니에요.'
  }),
  L({
    id: 'c-u8-07', unit: 'u8', kind: 'write', title: '최대공약수 구하기', time: 9,
    lead: '최대공약수는 두 수를 모두 나누어떨어지게 하는 가장 큰 수예요. 작은 수부터 1까지 거꾸로 내려가며 처음 맞는 수를 찾고 break로 멈추면 돼요.',
    task: '두 수를 입력받아 최대공약수를 출력하세요. 12와 18이면 이렇게 나와요.\n최대공약수: 6',
    hints: ['작은 수를 먼저 구해요: m = a; 로 두고 if (b < m) m = b; 로 바꿔요.', 'for (i = m; i >= 1; i--)에서 a % i == 0 && b % i == 0이면 멈춰요.', R`for (i = m; i >= 1; i--) {
  if (a % i == 0 && b % i == 0) break;
}
printf("최대공약수: %d\n", i);`],
    starter: P([], '', R`  // 두 수를 입력받아 최대공약수를 구하세요
`),
    solution: P([], '', R`  int a, b, m, i;
  scanf("%d", &a);
  scanf("%d", &b);
  m = a;
  if (b < m) m = b;
  for (i = m; i >= 1; i--) {
    if (a % i == 0 && b % i == 0) break;
  }
  printf("최대공약수: %d\n", i);`),
    cases: [{ stdin: ['12', '18'], expected: '최대공약수: 6' }, { stdin: ['7', '5'], expected: '최대공약수: 1' }, { stdin: ['20', '30'], expected: '최대공약수: 10' }],
    note: 'break로 멈추면 i에 찾은 값이 남아 있어요.'
  }),
  L({
    id: 'c-u8-08', unit: 'u8', kind: 'write', title: '1부터 n까지 곱하기', time: 7,
    lead: '곱하기를 모을 때는 0이 아니라 1에서 시작해요. 0에서 시작하면 무엇을 곱해도 0이 되거든요.',
    task: 'n을 입력받아 1부터 n까지 곱한 값을 출력하세요. 5이면 이렇게 나와요.\n5까지 곱하면 120',
    hints: ['int r = 1;에서 시작해요.', 'for (i = 1; i <= n; i++) r *= i;', R`printf("%d까지 곱하면 %d\n", n, r);`],
    starter: P([], '', R`  // n을 입력받아 1부터 n까지 곱하세요
`),
    solution: P([], '', R`  int n, i, r = 1;
  scanf("%d", &n);
  for (i = 1; i <= n; i++) {
    r *= i;
  }
  printf("%d까지 곱하면 %d\n", n, r);`),
    cases: [{ stdin: ['5'], expected: '5까지 곱하면 120' }, { stdin: ['10'], expected: '10까지 곱하면 3628800' }, { stdin: ['1'], expected: '1까지 곱하면 1' }],
    note: '더하기 모으기는 0에서, 곱하기 모으기는 1에서 시작해요. n 이 13부터는 int 에 다 안 들어가 엉뚱한 수가 나와요(int 는 약 21억까지만 담아요).'
  }),

  // ---------- 9단원 표 자료(2차원 배열) ----------
  L({
    id: 'c-u9-01', unit: 'u9', kind: 'read', title: '좌석표 만들기', time: 5,
    lead: '줄과 칸이 있는 표는 2차원 배열로 담아요. int seat[2][3];은 "2줄, 줄마다 3칸"이라는 뜻이에요. 값은 줄마다 중괄호로 묶어 채워요. 여기서 1은 찬 자리, 0은 빈 자리예요.',
    task: '실행해서 좌석표 두 줄이 나오는지 확인하세요.',
    hints: ['seat[줄][칸] 순서예요.', '바깥 반복이 줄, 안쪽 반복이 칸을 맡아요.', '그대로 실행하면 완료돼요.'],
    solution: P([], '', R`  int seat[2][3] = {{1, 0, 1}, {0, 0, 1}};
  int r, c;
  for (r = 0; r < 2; r++) {
    for (c = 0; c < 3; c++) {
      printf("%d ", seat[r][c]);
    }
    printf("\n");
  }`),
    cases: [{ stdin: [], expected: '1 0 1\n0 0 1' }],
    note: '종류 이름[줄 수][칸 수]'
  }),
  L({
    id: 'c-u9-02', unit: 'u9', kind: 'follow', title: '칸 하나 꺼내기', time: 5,
    lead: '표의 칸 하나는 score[줄][칸]으로 꺼내요. 줄과 칸 모두 0부터 세니까, 2줄 3칸은 score[1][2]예요.',
    task: '예제를 실행해 두 칸의 값이 나오는지 확인하세요.',
    hints: ['1줄 1칸 = [0][0]', '2줄 3칸 = [1][2]', '그대로 실행하면 완료돼요.'],
    solution: P([], '', R`  int score[2][3] = {{80, 90, 70}, {60, 75, 85}};
  printf("1줄 1칸: %d\n", score[0][0]);
  printf("2줄 3칸: %d\n", score[1][2]);`),
    cases: [{ stdin: [], expected: '1줄 1칸: 80\n2줄 3칸: 85' }],
    note: '보이는 번호 - 1 = 칸 번호'
  }),
  L({
    id: 'c-u9-03', unit: 'u9', kind: 'change', title: '줄마다 합계', time: 6,
    lead: '줄마다 합계를 내려면 줄을 바꿀 때마다 합계 상자를 0으로 되돌리고, 그 줄의 칸을 모두 더해요.',
    task: '지금은 줄마다 앞 두 칸만 더해요. 세 칸을 모두 더해 "1줄 합계: 240", "2줄 합계: 220"이 나오도록 고치세요.',
    hints: ['안쪽 반복이 몇 칸까지 도는지 봐요.', 'c < 2를 c < 3으로 바꿔요.', 'for (c = 0; c < 3; c++) {'],
    solution: P([], '', R`  int t[2][3] = {{80, 90, 70}, {60, 75, 85}};
  int r, c, sum;
  for (r = 0; r < 2; r++) {
    sum = 0;
    for (c = 0; c < 3; c++) {
      sum += t[r][c];
    }
    printf("%d줄 합계: %d\n", r + 1, sum);
  }`),
    swap: ['c < 3', 'c < 2'],
    cases: [{ stdin: [], expected: '1줄 합계: 240\n2줄 합계: 220' }],
    note: '합계 상자는 줄이 바뀔 때마다 0으로'
  }),
  L({
    id: 'c-u9-04', unit: 'u9', kind: 'blank', title: '세로 칸마다 합계', time: 6,
    lead: '세로 칸(열)마다 더하려면 반복 순서를 바꿔요. 바깥이 칸 c, 안쪽이 줄 r을 돌며 t[r][c]를 더해요.',
    task: '세로 칸마다 합계를 출력하도록 빈칸을 채우세요.',
    hints: ['안쪽 반복이 바꾸는 것은 줄 번호예요.', '줄 번호 변수는 r이에요.', 'sum += t[r][c];'],
    solution: P([], '', R`  int t[2][3] = {{80, 90, 70}, {60, 75, 85}};
  int r, c, sum;
  for (c = 0; c < 3; c++) {
    sum = 0;
    for (r = 0; r < 2; r++) {
      sum += t[r][c];
    }
    printf("%d칸 합계: %d\n", c + 1, sum);
  }`),
    swap: ['sum += t[r][c]', 'sum += t[___][c]'],
    cases: [{ stdin: [], expected: '1칸 합계: 140\n2칸 합계: 165\n3칸 합계: 155' }],
    note: '가로 합 = 바깥 줄, 세로 합 = 바깥 칸'
  }),
  L({
    id: 'c-u9-05', unit: 'u9', kind: 'change', title: '표를 보기 좋게 출력', time: 6,
    lead: '%4d는 "4칸 폭에 오른쪽으로 맞춰 보여 줘요"라는 자리 표시예요. 수의 자릿수가 달라도 세로줄이 가지런해져요.',
    task: '지금은 자릿수에 따라 칸이 삐뚤어요. 모든 수를 4칸 폭에 맞춰 출력하도록 고치세요.',
    hints: ['자리 표시에 폭을 넣어요.', '"%d "를 "%4d"로 바꿔요.', R`printf("%4d", t[r][c]);`],
    solution: P([], '', R`  int t[2][3] = {{5, 120, 30}, {1000, 7, 64}};
  int r, c;
  for (r = 0; r < 2; r++) {
    for (c = 0; c < 3; c++) {
      printf("%4d", t[r][c]);
    }
    printf("\n");
  }`),
    swap: ['"%4d"', '"%d "'],
    cases: [{ stdin: [], expected: '   5 120  30\n1000   7  64' }],
    note: '%4d = 4칸 오른쪽 맞춤, %-4d = 4칸 왼쪽 맞춤'
  }),
  L({
    id: 'c-u9-06', unit: 'u9', kind: 'blank', title: '빈 좌석 세기', time: 6,
    lead: '글자로 된 표도 만들 수 있어요. char seats[3][6]은 3줄, 줄마다 글자 5개 + 끝 표시 1칸이에요. O는 빈 자리, X는 찬 자리예요.',
    task: '빈 좌석(O)이 몇 개인지 세도록 빈칸을 채우세요.',
    hints: ['찾는 글자는 빈 자리 표시예요.', '글자 하나는 작은따옴표로 써요.', R`if (seats[r][c] == 'O') count++;`],
    solution: P([], '', R`  char seats[3][6] = {"OXOOX", "XXOXO", "OOOXX"};
  int r, c, count = 0;
  for (r = 0; r < 3; r++) {
    for (c = 0; c < 5; c++) {
      if (seats[r][c] == 'O') count++;
    }
  }
  printf("빈 좌석: %d개\n", count);`),
    swap: [R`== 'O'`, '== ___'],
    cases: [{ stdin: [], expected: '빈 좌석: 8개' }],
    note: '글자 5개짜리 줄은 끝 표시까지 6칸이 필요해요.'
  }),
  L({
    id: 'c-u9-07', unit: 'u9', kind: 'write', title: '반별 평균 점수', time: 9,
    lead: '줄 하나가 반 하나라고 보면, 줄마다 합계를 내어 학생 수로 나누면 반 평균이에요. 소수점 아래까지 보려면 4.0처럼 소수점 있는 수로 나눠요.',
    task: '3개 반 × 4명 점수표에서 반마다 평균을 아래처럼 출력하세요.\n1반 평균 75.0\n2반 평균 80.0\n3반 평균 85.0',
    hints: ['줄마다 sum = 0으로 시작해 4칸을 더해요.', '평균은 sum / 4.0, 자리 표시는 %.1f예요.', R`printf("%d반 평균 %.1f\n", r + 1, sum / 4.0);`],
    starter: P([], '', R`  int t[3][4] = {{80, 90, 70, 60}, {85, 95, 75, 65}, {100, 90, 80, 70}};
  // 반마다 평균을 출력하세요
`),
    solution: P([], '', R`  int t[3][4] = {{80, 90, 70, 60}, {85, 95, 75, 65}, {100, 90, 80, 70}};
  int r, c, sum;
  for (r = 0; r < 3; r++) {
    sum = 0;
    for (c = 0; c < 4; c++) {
      sum += t[r][c];
    }
    printf("%d반 평균 %.1f\n", r + 1, sum / 4.0);
  }`),
    cases: [{ stdin: [], expected: '1반 평균 75.0\n2반 평균 80.0\n3반 평균 85.0' }],
    note: '정수 / 4는 몫만, 정수 / 4.0은 소수점 아래까지'
  }),
  L({
    id: 'c-u9-08', unit: 'u9', kind: 'write', title: '가장 큰 값은 몇 줄 몇 칸?', time: 10,
    lead: '가장 큰 값을 찾으면서 그 자리(줄·칸 번호)도 함께 기억해요. 더 큰 값을 만날 때마다 값과 자리를 모두 바꿔 담아요.',
    task: '3×3 표의 수 9개를 차례로 입력받아 가장 큰 값과 자리를 출력하세요. 3 8 1 / 9 2 7 / 4 6 5이면 이렇게 나와요.\n가장 큰 값 9: 2줄 1칸',
    hints: ['int t[3][3];에 두 겹 반복으로 scanf("%d", &t[r][c]);해요.', 'best = t[0][0], br = 0, bc = 0으로 시작해 더 크면 셋 다 바꿔요.', R`printf("가장 큰 값 %d: %d줄 %d칸\n", best, br + 1, bc + 1);`],
    starter: P([], '', R`  // 9개를 입력받아 가장 큰 값의 자리를 찾으세요
`),
    solution: P([], '', R`  int t[3][3];
  int r, c, best, br = 0, bc = 0;
  for (r = 0; r < 3; r++) {
    for (c = 0; c < 3; c++) {
      scanf("%d", &t[r][c]);
    }
  }
  best = t[0][0];
  for (r = 0; r < 3; r++) {
    for (c = 0; c < 3; c++) {
      if (t[r][c] > best) {
        best = t[r][c];
        br = r;
        bc = c;
      }
    }
  }
  printf("가장 큰 값 %d: %d줄 %d칸\n", best, br + 1, bc + 1);`),
    cases: [{ stdin: ['3', '8', '1', '9', '2', '7', '4', '6', '5'], expected: '가장 큰 값 9: 2줄 1칸' }, { stdin: ['1', '2', '3', '4', '5', '6', '7', '8', '10'], expected: '가장 큰 값 10: 3줄 3칸' }],
    note: '값과 자리를 함께 기억하기'
  }),

  // ---------- 10단원 찾기와 줄 세우기 ----------
  L({
    id: 'c-u10-01', unit: 'u10', kind: 'read', title: '목록에서 이름 찾기', time: 6,
    lead: '문자열이 같은지는 == 로 비교하면 안 돼요. 이 연습장에서는 오류가 나고, 진짜 C 에서는 글자 대신 자리를 비교해서 틀린 답이 나와요. strcmp(가, 나)가 0이면 같은 글자예요. 찾았는지는 found 상자에 1(찾음)·0(못 찾음)으로 기억해요.',
    task: '실행해서 cal을 찾았다는 말이 나오는지 확인하세요.',
    hints: ['strcmp는 string compare(문자열 비교)예요.', '같으면 0, 다르면 0이 아닌 수를 돌려줘요.', '그대로 실행하면 완료돼요.'],
    solution: P(['string'], '', R`  char names[4][10] = {"amy", "bob", "cal", "dan"};
  int i, found = 0;
  for (i = 0; i < 4; i++) {
    if (strcmp(names[i], "cal") == 0) found = 1;
  }
  if (found) {
    printf("cal 있어요\n");
  } else {
    printf("cal 없어요\n");
  }`),
    cases: [{ stdin: [], expected: 'cal 있어요' }],
    note: '문자열 비교는 strcmp(가, 나) == 0'
  }),
  L({
    id: 'c-u10-02', unit: 'u10', kind: 'follow', title: '몇 번째에 있나', time: 6,
    lead: '자리를 찾을 때는 pos = -1(아직 못 찾음)로 시작해요. 찾으면 그 칸 번호를 담고 멈춰요. 끝까지 -1이면 없는 거예요.',
    task: '예제를 실행해 7이 몇 번째에 있는지 확인하세요. 찾는 수를 바꿔 봐도 좋아요.',
    hints: ['-1은 어떤 칸 번호도 아니라서 "못 찾음" 표시로 좋아요.', '보여 줄 때는 pos + 1번째예요.', '그대로 실행하면 완료돼요.'],
    solution: P([], '', R`  int a[6] = {4, 9, 2, 7, 5, 1};
  int i, pos = -1, want = 7;
  for (i = 0; i < 6; i++) {
    if (a[i] == want) {
      pos = i;
      break;
    }
  }
  if (pos == -1) {
    printf("%d은 없어요\n", want);
  } else {
    printf("%d은 %d번째에 있어요\n", want, pos + 1);
  }`),
    cases: [{ stdin: [], expected: '7은 4번째에 있어요' }],
    note: 'pos = -1 → 못 찾음'
  }),
  L({
    id: 'c-u10-03', unit: 'u10', kind: 'change', title: '조건에 맞는 것만 고르기', time: 5,
    lead: '반복하면서 조건에 맞는 값만 출력하면 "고르기"가 돼요. 경계값(딱 80)이 들어가는지 꼭 확인해요.',
    task: '80점 이상만 고르려는데 딱 80점이 빠져 있어요. 80 92 88이 나오도록 고치세요.',
    hints: ['"이상"은 그 수를 넣어요.', '> 를 >= 로 바꿔요.', 'if (s[i] >= 80) printf("%d ", s[i]);'],
    solution: P([], '', R`  int s[5] = {75, 80, 92, 64, 88};
  int i;
  for (i = 0; i < 5; i++) {
    if (s[i] >= 80) printf("%d ", s[i]);
  }
  printf("\n");`),
    swap: ['s[i] >= 80', 's[i] > 80'],
    cases: [{ stdin: [], expected: '80 92 88' }],
    note: '이상 >=, 초과 >, 이하 <=, 미만 <'
  }),
  L({
    id: 'c-u10-04', unit: 'u10', kind: 'blank', title: '가장 작은 값의 자리', time: 6,
    lead: '값 대신 자리(칸 번호)만 기억해도 돼요. minpos = 0으로 시작해, a[i]가 a[minpos]보다 작으면 minpos를 i로 바꿔요.',
    task: '가장 작은 값의 자리를 찾도록 빈칸을 채우세요.',
    hints: ['지금까지 가장 작은 값이 있는 칸과 비교해요.', '그 칸 번호는 minpos에 있어요.', 'if (a[i] < a[minpos]) minpos = i;'],
    solution: P([], '', R`  int a[6] = {7, 3, 9, 1, 6, 4};
  int i, minpos = 0;
  for (i = 1; i < 6; i++) {
    if (a[i] < a[minpos]) minpos = i;
  }
  printf("가장 작은 값 %d은 %d번째\n", a[minpos], minpos + 1);`),
    swap: ['a[i] < a[minpos]', 'a[i] < a[___]'],
    cases: [{ stdin: [], expected: '가장 작은 값 1은 4번째' }],
    note: '자리를 알면 값은 a[자리]로 언제든 꺼낼 수 있어요.'
  }),
  L({
    id: 'c-u10-05', unit: 'u10', kind: 'change', title: '두 값 맞바꾸기', time: 5,
    lead: 'a = b; b = a;로는 맞바꿀 수 없어요. 첫 줄에서 a의 원래 값이 사라지거든요. 빈 컵 t에 a를 잠깐 옮겨 두고 바꿔요.',
    task: '지금은 a = 7, b = 7이 나와요. a = 7, b = 3이 나오도록 고치세요.',
    hints: ['a의 값을 먼저 다른 상자에 맡겨 둬요.', 'int t = a; 를 먼저 해요.', R`int t = a;
a = b;
b = t;`],
    solution: P([], '', R`  int a = 3, b = 7;
  int t = a;
  a = b;
  b = t;
  printf("a = %d, b = %d\n", a, b);`),
    swap: ['int t = a;\n  a = b;\n  b = t;', 'a = b;\n  b = a;'],
    cases: [{ stdin: [], expected: 'a = 7, b = 3' }],
    note: '맞바꾸기 = 빈 컵 하나 더 쓰기'
  }),
  L({
    id: 'c-u10-06', unit: 'u10', kind: 'blank', title: '거품 정렬', time: 8,
    lead: '거품 정렬은 이웃한 두 칸을 비교해 앞이 더 크면 맞바꾸기를 되풀이해요. 한 바퀴 돌 때마다 가장 큰 값이 거품처럼 맨 뒤로 올라가요.',
    task: '작은 수부터 차례로 줄 세우도록 빈칸을 채우세요.',
    hints: ['앞 칸이 뒤 칸보다 "클 때" 맞바꿔요.', '"크다"는 > 예요.', 'if (a[j] > a[j + 1]) {'],
    solution: P([], '', R`  int a[5] = {5, 2, 4, 1, 3};
  int i, j, t;
  for (i = 0; i < 4; i++) {
    for (j = 0; j < 4 - i; j++) {
      if (a[j] > a[j + 1]) {
        t = a[j];
        a[j] = a[j + 1];
        a[j + 1] = t;
      }
    }
  }
  for (i = 0; i < 5; i++) printf("%d ", a[i]);
  printf("\n");`),
    swap: ['a[j] > a[j + 1]', 'a[j] ___ a[j + 1]'],
    cases: [{ stdin: [], expected: '1 2 3 4 5' }],
    note: '> 를 < 로 바꾸면 큰 수부터 줄 서요.'
  }),
  L({
    id: 'c-u10-07', unit: 'u10', kind: 'write', title: '선택 정렬', time: 10,
    lead: '선택 정렬은 남은 것 중 가장 작은 값을 골라 맨 앞 칸과 맞바꾸기를 되풀이해요. 4번 실습(가장 작은 값의 자리)과 5번(맞바꾸기)을 합친 거예요.',
    task: '첫 줄에 개수, 그다음 수들을 입력받아 작은 수부터 한 줄에 출력하세요. 5개 5 2 4 1 3이면 이렇게 나와요.\n1 2 3 4 5',
    hints: ['int a[100];에 담아요(크기는 넉넉한 수로).', 'i마다 minpos = i로 시작해 j = i + 1부터 더 작은 자리를 찾고, a[i]와 a[minpos]를 맞바꿔요.', R`for (i = 0; i < n - 1; i++) {
  minpos = i;
  for (j = i + 1; j < n; j++) {
    if (a[j] < a[minpos]) minpos = j;
  }
  t = a[i]; a[i] = a[minpos]; a[minpos] = t;
}`],
    starter: P([], '', R`  // 수들을 입력받아 선택 정렬로 줄 세우세요
`),
    solution: P([], '', R`  int a[100];
  int n, i, j, minpos, t;
  scanf("%d", &n);
  for (i = 0; i < n; i++) scanf("%d", &a[i]);
  for (i = 0; i < n - 1; i++) {
    minpos = i;
    for (j = i + 1; j < n; j++) {
      if (a[j] < a[minpos]) minpos = j;
    }
    t = a[i];
    a[i] = a[minpos];
    a[minpos] = t;
  }
  for (i = 0; i < n; i++) printf("%d ", a[i]);
  printf("\n");`),
    cases: [{ stdin: ['5', '5', '2', '4', '1', '3'], expected: '1 2 3 4 5' }, { stdin: ['3', '9', '7', '8'], expected: '7 8 9' }],
    note: '거품 정렬은 이웃끼리, 선택 정렬은 가장 작은 것을 골라서'
  }),
  L({
    id: 'c-u10-08', unit: 'u10', kind: 'write', title: '점수 순위표 만들기', time: 12,
    lead: '이름과 점수를 함께 줄 세우려면, 점수를 맞바꿀 때 이름도 같이 맞바꿔야 해요. 이름(문자열)은 strcpy로 옮겨요.',
    task: '첫 줄에 학생 수, 그다음 줄마다 "이름 점수"를 입력받아 높은 점수부터 순위표를 출력하세요. amy 80, bob 95, cal 72이면 이렇게 나와요.\n1등 bob 95\n2등 amy 80\n3등 cal 72',
    hints: ['char name[20][20]; int score[20];에 scanf("%s %d", name[i], &score[i]);로 담아요.', '거품 정렬에서 score[j] < score[j + 1]이면 점수와 이름을 모두 맞바꿔요.', R`t = score[j]; score[j] = score[j + 1]; score[j + 1] = t;
strcpy(tmp, name[j]); strcpy(name[j], name[j + 1]); strcpy(name[j + 1], tmp);`],
    starter: '#include <stdio.h>\n#include <string.h>\n\nint main() {\n  // 이름과 점수를 입력받아 순위표를 출력하세요\n\n  return 0;\n}',
    solution: P(['string'], '', R`  char name[20][20];
  char tmp[20];
  int score[20];
  int n, i, j, t;
  scanf("%d", &n);
  for (i = 0; i < n; i++) scanf("%s %d", name[i], &score[i]);
  for (i = 0; i < n - 1; i++) {
    for (j = 0; j < n - 1 - i; j++) {
      if (score[j] < score[j + 1]) {
        t = score[j];
        score[j] = score[j + 1];
        score[j + 1] = t;
        strcpy(tmp, name[j]);
        strcpy(name[j], name[j + 1]);
        strcpy(name[j + 1], tmp);
      }
    }
  }
  for (i = 0; i < n; i++) printf("%d등 %s %d\n", i + 1, name[i], score[i]);`),
    cases: [{ stdin: ['3', 'amy 80', 'bob 95', 'cal 72'], expected: '1등 bob 95\n2등 amy 80\n3등 cal 72' }, { stdin: ['2', 'dan 60', 'eve 88'], expected: '1등 eve 88\n2등 dan 60' }],
    note: '짝지은 자료는 언제나 함께 움직여요.'
  }),

  // ---------- 11단원 이름표 자료(구조체) ----------
  L({
    id: 'c-u11-01', unit: 'u11', kind: 'read', title: '이름표 붙여 담기', time: 6,
    lead: '구조체(struct)는 여러 정보를 이름표 붙은 칸에 한 묶음으로 담는 틀이에요. struct Student { char name[20]; int score; };로 틀을 main 위에 만들고, s.name·s.score처럼 점(.) 뒤에 이름표를 붙여 꺼내요. 이 연습장(picoc)에서는 칸마다 하나씩 담아요.',
    task: '실행해서 학생 한 명의 이름과 점수가 나오는지 확인하세요.',
    hints: ['struct 틀 끝에는 세미콜론(;)이 붙어요.', '문자열 칸은 strcpy로, 수 칸은 =로 담아요.', '그대로 실행하면 완료돼요.'],
    solution: P(['string'], R`struct Student {
  char name[20];
  int score;
};`, R`  struct Student s;
  strcpy(s.name, "Mina");
  s.score = 90;
  printf("이름: %s\n", s.name);
  printf("점수: %d\n", s.score);`),
    cases: [{ stdin: [], expected: '이름: Mina\n점수: 90' }],
    note: '변수.이름표 로 꺼내고 담아요.'
  }),
  L({
    id: 'c-u11-02', unit: 'u11', kind: 'follow', title: '이름으로 꺼내기', time: 5,
    lead: '구조체는 칸 번호 대신 이름표로 꺼내서, 무엇을 담았는지 코드만 봐도 알 수 있어요. b.price는 "책 b의 값"이에요.',
    task: '예제를 실행해 책 정보가 나오는지 확인하세요. 값을 바꿔 봐도 좋아요.',
    hints: ['b.title, b.price, b.pages처럼 꺼내요.', '배열이라면 b[1]이 무엇인지 기억해야 했을 거예요.', '그대로 실행하면 완료돼요.'],
    solution: P(['string'], R`struct Book {
  char title[30];
  int price;
  int pages;
};`, R`  struct Book b;
  strcpy(b.title, "Python");
  b.price = 15000;
  b.pages = 320;
  printf("제목: %s\n", b.title);
  printf("값: %d원\n", b.price);
  printf("쪽수: %d쪽\n", b.pages);`),
    cases: [{ stdin: [], expected: '제목: Python\n값: 15000원\n쪽수: 320쪽' }],
    note: '이름표 = 칸의 뜻'
  }),
  L({
    id: 'c-u11-03', unit: 'u11', kind: 'change', title: '값 고치기', time: 5,
    lead: '구조체의 칸 하나만 고칠 때도 s.score = 새 값;처럼 이름표로 담아요. 다른 칸은 그대로예요.',
    task: '재시험에서 15점이 올랐어요. 지금은 5점만 올려 75가 나와요. 85가 나오도록 고치세요.',
    hints: ['더하는 수를 봐요.', '+ 5를 + 15로 바꿔요.', 's.score = s.score + 15;'],
    solution: P(['string'], R`struct Student {
  char name[20];
  int score;
};`, R`  struct Student s;
  strcpy(s.name, "Mina");
  s.score = 70;
  s.score = s.score + 15;
  printf("%s %d\n", s.name, s.score);`),
    swap: ['s.score + 15', 's.score + 5'],
    cases: [{ stdin: [], expected: 'Mina 85' }],
    note: '고친 칸만 바뀌고 이름은 그대로예요.'
  }),
  L({
    id: 'c-u11-04', unit: 'u11', kind: 'blank', title: '새 기록 더하기', time: 6,
    lead: '구조체도 배열로 여러 개 담을 수 있어요. struct Item list[10];은 기록 10칸이에요. 지금 몇 개 찼는지는 n에 기억하고, 새 기록은 list[n]에 담은 뒤 n++ 해요.',
    task: '세 번째 기록 cup 4개를 비어 있는 다음 칸에 더하도록 빈칸을 채우세요.',
    hints: ['다음 빈 칸 번호는 지금까지 찬 개수와 같아요.', '그 수는 n에 있어요.', R`strcpy(list[n].name, "cup");`],
    solution: P(['string'], R`struct Item {
  char name[20];
  int count;
};`, R`  struct Item list[10];
  int n = 0, i;
  strcpy(list[n].name, "pen");
  list[n].count = 3;
  n++;
  strcpy(list[n].name, "note");
  list[n].count = 5;
  n++;
  // 새 기록 더하기
  strcpy(list[n].name, "cup");
  list[n].count = 4;
  n++;
  for (i = 0; i < n; i++) printf("%s %d\n", list[i].name, list[i].count);`),
    swap: [R`strcpy(list[n].name, "cup")`, R`strcpy(list[___].name, "cup")`],
    cases: [{ stdin: [], expected: 'pen 3\nnote 5\ncup 4' }],
    note: '찬 개수 n = 다음 빈 칸 번호'
  }),
  L({
    id: 'c-u11-05', unit: 'u11', kind: 'change', title: '모든 기록 훑기', time: 6,
    lead: '구조체 배열도 for로 훑어요. list[i].count처럼 "i번째 기록의 개수"를 꺼내 더할 수 있어요.',
    task: '지금은 앞 두 기록만 훑어서 마지막 기록이 빠져요. 세 기록을 모두 보여 주고 합계 12가 나오도록 고치세요.',
    hints: ['반복이 어디서 멈추는지 봐요.', 'i < 2를 i < n으로 바꿔요.', 'for (i = 0; i < n; i++) {'],
    solution: P(['string'], R`struct Item {
  char name[20];
  int count;
};`, R`  struct Item list[10];
  int n = 3, i, total = 0;
  strcpy(list[0].name, "pen");
  list[0].count = 3;
  strcpy(list[1].name, "note");
  list[1].count = 5;
  strcpy(list[2].name, "cup");
  list[2].count = 4;
  for (i = 0; i < n; i++) {
    printf("%s %d\n", list[i].name, list[i].count);
    total += list[i].count;
  }
  printf("합계 %d\n", total);`),
    swap: ['i < n;', 'i < 2;'],
    cases: [{ stdin: [], expected: 'pen 3\nnote 5\ncup 4\n합계 12' }],
    note: '숫자 대신 개수 상자 n까지 돌면 기록이 늘어도 안전해요.'
  }),
  L({
    id: 'c-u11-06', unit: 'u11', kind: 'blank', title: '단어마다 몇 번 나왔나', time: 9,
    lead: '단어와 횟수를 한 묶음 { word, count }로 담아요. 새 단어가 들어오면 기록에서 찾아보고, 있으면 횟수를 1 늘리고, 없으면 새 기록을 더해요. 찾기는 strcmp(…) == 0이에요.',
    task: '첫 줄에 단어 수, 그다음 단어들을 입력받아 단어마다 몇 번 나왔는지 세도록 빈칸을 채우세요.',
    hints: ['strcmp는 두 글자가 같을 때 무엇을 돌려주나요?', '같으면 0이에요.', 'if (strcmp(w[j].word, x) == 0) break;'],
    solution: P(['string'], R`struct Word {
  char word[20];
  int count;
};`, R`  struct Word w[20];
  char x[20];
  int k, total, n = 0, i, j;
  scanf("%d", &total);
  for (k = 0; k < total; k++) {
    scanf("%s", x);
    for (j = 0; j < n; j++) {
      if (strcmp(w[j].word, x) == 0) break;
    }
    if (j == n) {
      strcpy(w[n].word, x);
      w[n].count = 0;
      n++;
    }
    w[j].count++;
  }
  for (i = 0; i < n; i++) printf("%s %d\n", w[i].word, w[i].count);`),
    swap: ['strcmp(w[j].word, x) == 0', 'strcmp(w[j].word, x) == ___'],
    cases: [{ stdin: ['5', 'cat', 'dog', 'cat', 'sun', 'cat'], expected: 'cat 3\ndog 1\nsun 1' }, { stdin: ['3', 'hi', 'hi', 'hi'], expected: 'hi 3' }],
    note: '끝까지 못 찾으면 j == n — 그때 새 기록을 더해요.'
  }),
  L({
    id: 'c-u11-07', unit: 'u11', kind: 'write', title: '학생 기록 하나 묶기', time: 8,
    lead: '구조체 칸에도 scanf로 바로 담을 수 있어요. 문자열 칸은 scanf("%s", s.name);(& 없이), 수 칸은 scanf("%d", &s.kor);처럼 써요.',
    task: '이름, 국어, 영어 점수를 입력받아 구조체 하나에 담고 평균을 출력하세요. Mina, 80, 90이면 이렇게 나와요.\nMina 평균 85.0',
    hints: ['main 위에 struct Student { char name[20]; int kor; int eng; };를 만들어요.', '평균은 (s.kor + s.eng) / 2.0, 자리 표시는 %.1f예요.', R`printf("%s 평균 %.1f\n", s.name, (s.kor + s.eng) / 2.0);`],
    starter: '#include <stdio.h>\n\n// 여기에 struct Student 틀을 만드세요\n\nint main() {\n  // 이름과 두 점수를 입력받아 평균을 출력하세요\n\n  return 0;\n}',
    solution: P([], R`struct Student {
  char name[20];
  int kor;
  int eng;
};`, R`  struct Student s;
  scanf("%s", s.name);
  scanf("%d", &s.kor);
  scanf("%d", &s.eng);
  printf("%s 평균 %.1f\n", s.name, (s.kor + s.eng) / 2.0);`),
    cases: [{ stdin: ['Mina', '80', '90'], expected: 'Mina 평균 85.0' }, { stdin: ['Jun', '75', '80'], expected: 'Jun 평균 77.5' }],
    note: '문자열 칸은 & 없이, 수 칸은 &를 붙여 입력받아요.'
  }),
  L({
    id: 'c-u11-08', unit: 'u11', kind: 'write', title: '기록 여러 개 다루기', time: 10,
    lead: '구조체 배열에 여러 학생을 담으면, 한 번 훑으며 가장 높은 학생도 찾고 조건에 맞는 학생 수도 셀 수 있어요. 가장 높은 학생은 칸 번호 best로 기억해요.',
    task: '첫 줄에 학생 수, 그다음 줄마다 "이름 점수"를 입력받아 아래처럼 출력하세요(amy 80, bob 95, cal 72일 때).\n가장 높은 점수: bob 95\n80점 이상: 2명',
    hints: ['struct Student s[20];에 scanf("%s %d", s[i].name, &s[i].score);로 담아요.', 'best = 0으로 시작해 s[i].score > s[best].score이면 best = i, 80 이상이면 count++.', R`printf("가장 높은 점수: %s %d\n", s[best].name, s[best].score);
printf("80점 이상: %d명\n", count);`],
    starter: '#include <stdio.h>\n\n// 여기에 struct Student 틀을 만드세요\n\nint main() {\n  // 학생 기록을 입력받아 가장 높은 점수와 80점 이상 학생 수를 출력하세요\n\n  return 0;\n}',
    solution: P([], R`struct Student {
  char name[20];
  int score;
};`, R`  struct Student s[20];
  int n, i, best = 0, count = 0;
  scanf("%d", &n);
  for (i = 0; i < n; i++) scanf("%s %d", s[i].name, &s[i].score);
  for (i = 0; i < n; i++) {
    if (s[i].score > s[best].score) best = i;
    if (s[i].score >= 80) count++;
  }
  printf("가장 높은 점수: %s %d\n", s[best].name, s[best].score);
  printf("80점 이상: %d명\n", count);`),
    cases: [{ stdin: ['3', 'amy 80', 'bob 95', 'cal 72'], expected: '가장 높은 점수: bob 95\n80점 이상: 2명' }, { stdin: ['2', 'dan 60', 'eve 70'], expected: '가장 높은 점수: eve 70\n80점 이상: 0명' }],
    note: '구조체 배열 = 이름표 붙은 기록 여러 장'
  }),

  // ---------- 프로젝트: 용돈 기록장 ----------
  L({
    id: 'c-p-04', unit: 'p', kind: 'write', title: '용돈 기록장 ① 들어온 돈·나간 돈 입력받기', time: 10,
    lead: '용돈 기록장을 세 단계로 만들어요. 1단계는 기록을 배열에 담고 보여 주기예요. 들어온 돈은 양수, 나간 돈은 -1200처럼 음수로 입력해요.',
    task: '첫 줄에 기록 수, 그다음 줄마다 금액을 입력받아 아래처럼 출력하세요(3, 5000, -1200, -800일 때). 나간 돈은 - 없이 보여 줘요.\n1. 들어옴 5000\n2. 나감 1200\n3. 나감 800',
    hints: ['int money[100];에 for로 scanf("%d", &money[i]);해요.', '0보다 크면 "들어옴", 아니면 "나감"이고, 나감은 -money[i]로 보여 줘요.', R`if (money[i] > 0) printf("%d. 들어옴 %d\n", i + 1, money[i]);
else printf("%d. 나감 %d\n", i + 1, -money[i]);`],
    starter: P([], '', R`  // 1단계: 기록을 입력받아 들어옴·나감으로 보여 주세요
`),
    solution: P([], '', R`  int money[100];
  int n, i;
  scanf("%d", &n);
  for (i = 0; i < n; i++) scanf("%d", &money[i]);
  for (i = 0; i < n; i++) {
    if (money[i] > 0) printf("%d. 들어옴 %d\n", i + 1, money[i]);
    else printf("%d. 나감 %d\n", i + 1, -money[i]);
  }`),
    cases: [{ stdin: ['3', '5000', '-1200', '-800'], expected: '1. 들어옴 5000\n2. 나감 1200\n3. 나감 800' }, { stdin: ['2', '-300', '10000'], expected: '1. 나감 300\n2. 들어옴 10000' }],
    note: '음수 앞에 -를 붙이면 양수가 돼요: -(-1200) = 1200'
  }),
  L({
    id: 'c-p-05', unit: 'p', kind: 'write', title: '용돈 기록장 ② 남은 돈과 가장 큰 지출', time: 10,
    lead: '2단계예요. 모든 금액을 더하면 남은 돈이에요(나간 돈이 음수라 저절로 빠져요). 가장 큰 지출은 음수 중 -를 뗀 값이 가장 큰 것이에요.',
    task: '1단계 출력 뒤에 남은 돈과 가장 큰 지출을 출력하세요. 같은 입력이면 이렇게 나와요.\n1. 들어옴 5000\n2. 나감 1200\n3. 나감 800\n남은 돈 3000\n가장 큰 지출 1200',
    hints: ['int left = 0, big = 0;에서 시작해 left += money[i];', 'money[i] < 0이고 -money[i] > big이면 big = -money[i];', R`printf("남은 돈 %d\n", left);
printf("가장 큰 지출 %d\n", big);`],
    starter: P([], '', R`  // 2단계: 1단계 코드에 남은 돈과 가장 큰 지출을 더하세요
`),
    solution: P([], '', R`  int money[100];
  int n, i, left = 0, big = 0;
  scanf("%d", &n);
  for (i = 0; i < n; i++) scanf("%d", &money[i]);
  for (i = 0; i < n; i++) {
    if (money[i] > 0) printf("%d. 들어옴 %d\n", i + 1, money[i]);
    else printf("%d. 나감 %d\n", i + 1, -money[i]);
    left += money[i];
    if (money[i] < 0 && -money[i] > big) big = -money[i];
  }
  printf("남은 돈 %d\n", left);
  printf("가장 큰 지출 %d\n", big);`),
    cases: [{ stdin: ['3', '5000', '-1200', '-800'], expected: '1. 들어옴 5000\n2. 나감 1200\n3. 나감 800\n남은 돈 3000\n가장 큰 지출 1200' }, { stdin: ['2', '-300', '10000'], expected: '1. 나감 300\n2. 들어옴 10000\n남은 돈 9700\n가장 큰 지출 300' }],
    note: '지출이 하나도 없으면 가장 큰 지출은 0이에요.'
  }),
  L({
    id: 'c-p-06', unit: 'p', kind: 'write', title: '용돈 기록장 ③ 항목별 합계 보고서', time: 12,
    lead: '마지막 단계예요. 이제 기록마다 항목 이름을 붙여 "snack -1200"처럼 입력해요. 11단원의 "단어마다 몇 번" 방법으로, 항목마다 금액을 모아 보고서를 만들어요.',
    task: '첫 줄에 기록 수, 그다음 줄마다 "항목 금액"을 입력받아 처음 나온 차례대로 항목별 합계와 남은 돈을 출력하세요. 입력이 4, 「allowance 10000」, 「snack -1200」, 「book -2000」, 「snack -800」 다섯 줄이면 이렇게 나와요(snack 은 두 번 나와 -2000으로 합쳐져요).\n=== 용돈 보고서 ===\nallowance 10000\nsnack -2000\nbook -2000\n---\n남은 돈 6000',
    hints: ['struct Cat { char name[20]; int total; };를 만들고 기록 배열 c[20], 개수 n을 둬요.', '항목을 strcmp로 찾아 없으면 새로 더하고(total = 0), c[j].total += 금액; 해요.', R`printf("=== 용돈 보고서 ===\n");
for (i = 0; i < n; i++) printf("%s %d\n", c[i].name, c[i].total);
printf("---\n");
printf("남은 돈 %d\n", left);`],
    starter: '#include <stdio.h>\n#include <string.h>\n\n// 여기에 struct Cat 틀을 만드세요\n\nint main() {\n  // 3단계: 항목별 합계 보고서를 출력하세요\n\n  return 0;\n}',
    solution: P(['string'], R`struct Cat {
  char name[20];
  int total;
};`, R`  struct Cat c[20];
  char x[20];
  int m, k, amount, n = 0, i, j, left = 0;
  scanf("%d", &m);
  for (k = 0; k < m; k++) {
    scanf("%s %d", x, &amount);
    for (j = 0; j < n; j++) {
      if (strcmp(c[j].name, x) == 0) break;
    }
    if (j == n) {
      strcpy(c[n].name, x);
      c[n].total = 0;
      n++;
    }
    c[j].total += amount;
    left += amount;
  }
  printf("=== 용돈 보고서 ===\n");
  for (i = 0; i < n; i++) printf("%s %d\n", c[i].name, c[i].total);
  printf("---\n");
  printf("남은 돈 %d\n", left);`),
    cases: [{ stdin: ['4', 'allowance 10000', 'snack -1200', 'book -2000', 'snack -800'], expected: '=== 용돈 보고서 ===\nallowance 10000\nsnack -2000\nbook -2000\n---\n남은 돈 6000' }, { stdin: ['2', 'gift 5000', 'gift 3000'], expected: '=== 용돈 보고서 ===\ngift 8000\n---\n남은 돈 8000' }],
    note: '완성! 항목 이름을 바꿔 넣어 보며 결과를 확인해 보세요.'
  }),

  // ---------- 프로젝트: 단어 퀴즈 ----------
  L({
    id: 'c-p-07', unit: 'p', kind: 'write', title: '단어 퀴즈 ① 단어장 만들기', time: 10,
    lead: '영어 단어 퀴즈를 세 단계로 만들어요. 1단계는 단어장 만들기예요. 단어 하나는 { 영어, 뜻 } 한 묶음이니 구조체로 담아요. 한 줄 "apple 사과"는 scanf("%s %s", …)로 두 칸에 나눠 받아요.',
    task: '첫 줄에 단어 수, 그다음 줄마다 "영어 뜻"을 입력받아 아래처럼 단어장을 출력하세요.\n1. apple - 사과\n2. dog - 개',
    hints: ['struct Word { char en[20]; char ko[30]; };', 'for로 scanf("%s %s", w[i].en, w[i].ko);해요.', R`printf("%d. %s - %s\n", i + 1, w[i].en, w[i].ko);`],
    starter: '#include <stdio.h>\n\n// 여기에 struct Word 틀을 만드세요\n\nint main() {\n  // 1단계: 단어장을 입력받아 출력하세요\n\n  return 0;\n}',
    solution: P([], R`struct Word {
  char en[20];
  char ko[30];
};`, R`  struct Word w[20];
  int n, i;
  scanf("%d", &n);
  for (i = 0; i < n; i++) scanf("%s %s", w[i].en, w[i].ko);
  for (i = 0; i < n; i++) printf("%d. %s - %s\n", i + 1, w[i].en, w[i].ko);`),
    cases: [{ stdin: ['2', 'apple 사과', 'dog 개'], expected: '1. apple - 사과\n2. dog - 개' }, { stdin: ['3', 'sun 해', 'moon 달', 'star 별'], expected: '1. sun - 해\n2. moon - 달\n3. star - 별' }],
    note: '한글 뜻도 %s로 담고 보여 줄 수 있어요(칸은 넉넉히).'
  }),
  L({
    id: 'c-p-08', unit: 'p', kind: 'write', title: '단어 퀴즈 ② 문제 내고 답 입력받기', time: 11,
    lead: '2단계예요. 뜻을 보여 주고 영어 답을 입력받아 맞는지 strcmp로 비교해요. 입력은 단어장 다음에 답이 차례로 들어와요.',
    task: '단어장을 입력받은 뒤, 단어마다 "문제 번호: 뜻"을 보여 주고 답을 입력받아 "맞아요!" 또는 "틀렸어요. 정답은 영어"를 출력하세요. 입력이 2, 「apple 사과」, 「dog 개」, 「apple」, 「cat」 다섯 줄이면(뒤의 두 줄이 학생이 친 답) 이렇게 나와요.\n문제 1: 사과\n맞아요!\n문제 2: 개\n틀렸어요. 정답은 dog',
    hints: ['단어장 입력은 1단계와 같아요. 그다음 for로 문제를 내요.', 'char ans[20]; scanf("%s", ans);로 답을 받아요.', R`if (strcmp(ans, w[i].en) == 0) printf("맞아요!\n");
else printf("틀렸어요. 정답은 %s\n", w[i].en);`],
    starter: '#include <stdio.h>\n#include <string.h>\n\n// 여기에 struct Word 틀을 만드세요\n\nint main() {\n  // 2단계: 문제를 내고 답을 확인하세요\n\n  return 0;\n}',
    solution: P(['string'], R`struct Word {
  char en[20];
  char ko[30];
};`, R`  struct Word w[20];
  char ans[20];
  int n, i;
  scanf("%d", &n);
  for (i = 0; i < n; i++) scanf("%s %s", w[i].en, w[i].ko);
  for (i = 0; i < n; i++) {
    printf("문제 %d: %s\n", i + 1, w[i].ko);
    scanf("%s", ans);
    if (strcmp(ans, w[i].en) == 0) printf("맞아요!\n");
    else printf("틀렸어요. 정답은 %s\n", w[i].en);
  }`),
    cases: [{ stdin: ['2', 'apple 사과', 'dog 개', 'apple', 'cat'], expected: '문제 1: 사과\n맞아요!\n문제 2: 개\n틀렸어요. 정답은 dog' }, { stdin: ['1', 'sun 해', 'sun'], expected: '문제 1: 해\n맞아요!' }],
    note: '대문자 Apple은 apple과 다른 글자로 봐요.'
  }),
  L({
    id: 'c-p-09', unit: 'p', kind: 'write', title: '단어 퀴즈 ③ 점수와 틀린 단어 보여 주기', time: 12,
    lead: '마지막 단계예요. 맞힌 수를 세고, 틀린 단어는 따로 모아 두었다가 끝에 한꺼번에 보여 줘요. 틀린 단어는 자리 번호만 배열 wrong[]에 모아도 돼요.',
    task: '2단계 출력 뒤에 점수와 틀린 단어를 출력하세요. 틀린 단어가 없으면 "틀린 단어 없음"이에요. 2단계와 같은 입력(2, 「apple 사과」, 「dog 개」, 「apple」, 「cat」)이면 이렇게 나와요.\n문제 1: 사과\n맞아요!\n문제 2: 개\n틀렸어요. 정답은 dog\n점수 1 / 2\n틀린 단어: dog',
    hints: ['맞으면 right++, 틀리면 wrong[nw] = i; nw++;', '점수는 printf("점수 %d / %d\\n", right, n);', R`if (nw == 0) printf("틀린 단어 없음\n");
else {
  printf("틀린 단어:");
  for (i = 0; i < nw; i++) printf(" %s", w[wrong[i]].en);
  printf("\n");
}`],
    starter: '#include <stdio.h>\n#include <string.h>\n\n// 여기에 struct Word 틀을 만드세요\n\nint main() {\n  // 3단계: 점수와 틀린 단어까지 보여 주세요\n\n  return 0;\n}',
    solution: P(['string'], R`struct Word {
  char en[20];
  char ko[30];
};`, R`  struct Word w[20];
  char ans[20];
  int wrong[20];
  int n, i, right = 0, nw = 0;
  scanf("%d", &n);
  for (i = 0; i < n; i++) scanf("%s %s", w[i].en, w[i].ko);
  for (i = 0; i < n; i++) {
    printf("문제 %d: %s\n", i + 1, w[i].ko);
    scanf("%s", ans);
    if (strcmp(ans, w[i].en) == 0) {
      printf("맞아요!\n");
      right++;
    } else {
      printf("틀렸어요. 정답은 %s\n", w[i].en);
      wrong[nw] = i;
      nw++;
    }
  }
  printf("점수 %d / %d\n", right, n);
  if (nw == 0) {
    printf("틀린 단어 없음\n");
  } else {
    printf("틀린 단어:");
    for (i = 0; i < nw; i++) printf(" %s", w[wrong[i]].en);
    printf("\n");
  }`),
    cases: [{ stdin: ['2', 'apple 사과', 'dog 개', 'apple', 'cat'], expected: '문제 1: 사과\n맞아요!\n문제 2: 개\n틀렸어요. 정답은 dog\n점수 1 / 2\n틀린 단어: dog' }, { stdin: ['1', 'sun 해', 'sun'], expected: '문제 1: 해\n맞아요!\n점수 1 / 1\n틀린 단어 없음' }],
    note: '완성! 단어장을 바꿔 친구와 퀴즈를 내 보세요.'
  }),

  // ---------- 프로젝트: 가게 재고 관리 ----------
  L({
    id: 'c-p-10', unit: 'p', kind: 'write', title: '가게 재고 관리 ① 물건과 개수 담기', time: 10,
    lead: '가게 재고 관리를 세 단계로 만들어요. 1단계는 물건 이름과 개수를 구조체 배열에 담고 보여 주기예요.',
    task: '첫 줄에 물건 수, 그다음 줄마다 "이름 개수"를 입력받아 아래처럼 출력하세요.\npen 10개\nnote 3개',
    hints: ['struct Item { char name[20]; int count; };', 'for로 scanf("%s %d", it[i].name, &it[i].count);해요.', R`printf("%s %d개\n", it[i].name, it[i].count);`],
    starter: '#include <stdio.h>\n\n// 여기에 struct Item 틀을 만드세요\n\nint main() {\n  // 1단계: 물건과 개수를 입력받아 출력하세요\n\n  return 0;\n}',
    solution: P([], R`struct Item {
  char name[20];
  int count;
};`, R`  struct Item it[20];
  int n, i;
  scanf("%d", &n);
  for (i = 0; i < n; i++) scanf("%s %d", it[i].name, &it[i].count);
  for (i = 0; i < n; i++) printf("%s %d개\n", it[i].name, it[i].count);`),
    cases: [{ stdin: ['2', 'pen 10', 'note 3'], expected: 'pen 10개\nnote 3개' }, { stdin: ['3', 'cup 1', 'bag 4', 'ink 0'], expected: 'cup 1개\nbag 4개\nink 0개' }],
    note: '물건 하나 = 이름표 붙은 기록 한 장'
  }),
  L({
    id: 'c-p-11', unit: 'p', kind: 'write', title: '가게 재고 관리 ② 팔고 채우기', time: 12,
    lead: '2단계예요. 물건 목록 다음에 명령 수와 명령들이 들어와요. "sell pen 3"은 3개 팔기, "add note 5"는 5개 채우기예요. 물건은 strcmp로 찾고, 없는 물건이나 모자란 재고는 알려 줘요.',
    task: '명령을 모두 처리한 뒤 재고를 출력하세요. 없는 물건이면 "없는 물건: 이름", 팔 개수가 모자라면 "이름 재고가 모자라요"를 출력하고 그 명령은 건너뛰어요. 입력이 2, 「pen 10」, 「note 3」, 2, 「sell pen 3」, 「sell note 5」 여섯 줄이면 이렇게 나와요(넷째 줄 2가 명령 수예요).\nnote 재고가 모자라요\npen 7개\nnote 3개',
    hints: ['char cmd[10], name[20]; int q; scanf("%s %s %d", cmd, name, &q);', 'pos = -1로 시작해 strcmp로 찾고, sell이면 개수가 q보다 적은지 먼저 봐요.', R`if (pos == -1) printf("없는 물건: %s\n", name);
else if (strcmp(cmd, "sell") == 0) {
  if (it[pos].count < q) printf("%s 재고가 모자라요\n", name);
  else it[pos].count -= q;
} else it[pos].count += q;`],
    starter: '#include <stdio.h>\n#include <string.h>\n\n// 여기에 struct Item 틀을 만드세요\n\nint main() {\n  // 2단계: 팔기·채우기 명령을 처리하세요\n\n  return 0;\n}',
    solution: P(['string'], R`struct Item {
  char name[20];
  int count;
};`, R`  struct Item it[20];
  char cmd[10], name[20];
  int n, m, i, k, q, pos;
  scanf("%d", &n);
  for (i = 0; i < n; i++) scanf("%s %d", it[i].name, &it[i].count);
  scanf("%d", &m);
  for (k = 0; k < m; k++) {
    scanf("%s %s %d", cmd, name, &q);
    pos = -1;
    for (i = 0; i < n; i++) {
      if (strcmp(it[i].name, name) == 0) pos = i;
    }
    if (pos == -1) {
      printf("없는 물건: %s\n", name);
    } else if (strcmp(cmd, "sell") == 0) {
      if (it[pos].count < q) printf("%s 재고가 모자라요\n", name);
      else it[pos].count -= q;
    } else {
      it[pos].count += q;
    }
  }
  for (i = 0; i < n; i++) printf("%s %d개\n", it[i].name, it[i].count);`),
    cases: [{ stdin: ['2', 'pen 10', 'note 3', '2', 'sell pen 3', 'sell note 5'], expected: 'note 재고가 모자라요\npen 7개\nnote 3개' }, { stdin: ['1', 'cup 2', '3', 'add cup 5', 'sell bag 1', 'sell cup 4'], expected: '없는 물건: bag\ncup 3개' }],
    note: '-= 는 빼서 담기, += 는 더해서 담기'
  }),
  L({
    id: 'c-p-12', unit: 'p', kind: 'write', title: '가게 재고 관리 ③ 모자란 물건 알림 보고서', time: 12,
    lead: '마지막 단계예요. 명령을 처리한 뒤 보고서를 출력하면서, 5개 미만인 물건에는 "← 채워 주세요"를 붙이고 몇 개인지 세어요.',
    task: '2단계와 같은 입력(2, 「pen 10」, 「note 3」, 2, 「sell pen 3」, 「sell note 5」)을 처리한 뒤 아래 모양으로 보고서를 출력하세요(알림 문장은 명령 처리 중에 그대로 출력).\nnote 재고가 모자라요\n=== 재고 보고서 ===\npen 7개\nnote 3개 ← 채워 주세요\n---\n채울 물건 1개',
    hints: ['2단계 코드의 마지막 출력 부분만 보고서로 바꿔요.', 'it[i].count < 5이면 줄 끝에 " ← 채워 주세요"를 붙이고 low++ 해요.', R`printf("=== 재고 보고서 ===\n");
for (i = 0; i < n; i++) {
  if (it[i].count < 5) { printf("%s %d개 ← 채워 주세요\n", it[i].name, it[i].count); low++; }
  else printf("%s %d개\n", it[i].name, it[i].count);
}
printf("---\n");
printf("채울 물건 %d개\n", low);`],
    starter: '#include <stdio.h>\n#include <string.h>\n\n// 여기에 struct Item 틀을 만드세요\n\nint main() {\n  // 3단계: 재고 보고서를 출력하세요\n\n  return 0;\n}',
    solution: P(['string'], R`struct Item {
  char name[20];
  int count;
};`, R`  struct Item it[20];
  char cmd[10], name[20];
  int n, m, i, k, q, pos, low = 0;
  scanf("%d", &n);
  for (i = 0; i < n; i++) scanf("%s %d", it[i].name, &it[i].count);
  scanf("%d", &m);
  for (k = 0; k < m; k++) {
    scanf("%s %s %d", cmd, name, &q);
    pos = -1;
    for (i = 0; i < n; i++) {
      if (strcmp(it[i].name, name) == 0) pos = i;
    }
    if (pos == -1) {
      printf("없는 물건: %s\n", name);
    } else if (strcmp(cmd, "sell") == 0) {
      if (it[pos].count < q) printf("%s 재고가 모자라요\n", name);
      else it[pos].count -= q;
    } else {
      it[pos].count += q;
    }
  }
  printf("=== 재고 보고서 ===\n");
  for (i = 0; i < n; i++) {
    if (it[i].count < 5) {
      printf("%s %d개 ← 채워 주세요\n", it[i].name, it[i].count);
      low++;
    } else {
      printf("%s %d개\n", it[i].name, it[i].count);
    }
  }
  printf("---\n");
  printf("채울 물건 %d개\n", low);`),
    cases: [{ stdin: ['2', 'pen 10', 'note 3', '2', 'sell pen 3', 'sell note 5'], expected: 'note 재고가 모자라요\n=== 재고 보고서 ===\npen 7개\nnote 3개 ← 채워 주세요\n---\n채울 물건 1개' }, { stdin: ['1', 'cup 2', '1', 'add cup 5'], expected: '=== 재고 보고서 ===\ncup 7개\n---\n채울 물건 0개' }],
    note: '완성! 기준 수 5를 바꿔 보며 보고서가 어떻게 달라지는지 확인해 보세요.'
  })
];
