// C 과정 데이터(확인-R과C-오프라인-설계.html 「C 과정 39개」, 2026-12-06 승인) + 2부 61개는 c-more.js(확인-100개-설계.html, 2026-12-08)
// 단원·소재는 Python 과정과 같고, C 만의 특징(겉봉투 틀·종류 먼저 말하기·%d 자리·정수 나눗셈·0부터 세는 정해진 칸)을 짚는다.
// 첫 실습에서 틀을 설명하고, 그 뒤 실습은 틀을 미리 채워 둔다. picoc 은 변수 길이 배열을 못 쓰므로 배열 크기는 수로 쓴다.
const TOP = '#include <stdio.h>\n\n';
const M = body => TOP + 'int main() {\n' + body + '\n  return 0;\n}';
const F = (defs, body) => TOP + defs + '\n\n' + M(body).slice(TOP.length);

import more from './c-more.js';
import { orderLessons } from './order.js';

const course = {
  lang: 'c', name: 'C', josa: '를', ext: 'c',
  units: [
    { id: 'u1', title: '출력과 값', goal: '화면에 글자와 수를 보여 줄 수 있어요' },
    { id: 'u2', title: '변수와 계산', goal: '값에 이름을 붙여 저장하고 다시 쓸 수 있어요' },
    { id: 'u3', title: '조건', goal: '상황에 따라 다른 일을 하게 만들 수 있어요' },
    { id: 'u4', title: '반복', goal: '같은 일을 여러 번 시킬 수 있어요' },
    { id: 'u5', title: '묶음 자료(배열)', goal: '여러 값을 정해진 칸에 담아 차례로 다룰 수 있어요' },
    { id: 'u6', title: '함수', goal: '자주 쓰는 일을 묶어 이름을 붙일 수 있어요' },
    { id: 'u7', title: '글자 다루기(문자열)', goal: '영어 단어를 글자 하나하나까지 다룰 수 있어요' },
    { id: 'u8', title: '반복 더 깊게', goal: '반복을 겹치고, 멈추고, 건너뛸 수 있어요' },
    { id: 'u9', title: '표 자료(2차원 배열)', goal: '줄과 칸이 있는 표 자료를 다룰 수 있어요' },
    { id: 'u10', title: '찾기와 줄 세우기', goal: '원하는 값을 찾고 차례대로 줄 세울 수 있어요' },
    { id: 'u11', title: '이름표 자료(구조체)', goal: '여러 정보를 이름표 붙은 한 묶음(구조체)에 담을 수 있어요' },
    { id: 'p', title: '프로젝트 4개', goal: '배운 것을 모두 모아 작은 프로그램 네 개를 완성해요' }
  ],
  lessons: [
    // ---------- 1단원 출력과 값 ----------
    {
      id: 'c-u1-01', unit: 'u1', kind: 'read', title: '첫 인사 출력하기', time: 4,
      lead: 'C 프로그램은 늘 같은 겉봉투 안에 써요. 맨 위 #include <stdio.h>는 "화면 출력 도구를 가져와요", int main() { … }은 "여기부터 시작해요"라는 뜻이고, 끝의 return 0;은 "잘 끝났어요"라는 인사예요. 진짜 할 일은 중괄호 { } 안에 써요. printf()는 글자를 화면에 보여 주고, 문장 끝에는 꼭 세미콜론(;)을 찍어요.',
      task: '실행 단추를 눌러 결과 창에 안녕하세요!가 나오는지 확인해 보세요.',
      hints: ['오른쪽 아래 ▶ 코드 실행 단추를 누르면 돼요.', 'Ctrl + Enter를 눌러도 실행돼요.', '코드를 바꾸지 않고 그대로 실행하면 완료돼요.'],
      starter: M('  printf("안녕하세요!\\n");'),
      solution: M('  printf("안녕하세요!\\n");'),
      cases: [{ stdin: [], expected: '안녕하세요!' }],
      note: '겉봉투(#include, int main, return 0)는 앞으로 늘 미리 채워 둘게요. 할 일은 { } 안에, 문장 끝엔 ;'
    },
    {
      id: 'c-u1-02', unit: 'u1', kind: 'follow', title: '자기소개 카드 만들기', time: 4,
      lead: 'printf()는 줄을 저절로 바꾸지 않아요. 줄을 바꾸려면 끝에 \\n(줄바꿈 표시)을 넣어요. 프로그램은 위에서 아래로 한 줄씩 실행돼요.',
      task: '예제를 그대로 실행해 세 줄짜리 자기소개 카드를 확인하세요. 실행한 뒤에는 내 이야기로 바꿔 봐도 좋아요.',
      hints: ['printf() 한 번이 한 줄을 만들어요. 끝의 \\n이 줄바꿈이에요.', '\\n을 지우면 다음 글자가 같은 줄에 붙어 나와요.', '예제를 그대로 실행하면 완료돼요.'],
      starter: M('  printf("이름: 코딩이\\n");\n  printf("좋아하는 음식: 떡볶이\\n");\n  printf("오늘 기분: 맑음\\n");'),
      solution: M('  printf("이름: 코딩이\\n");\n  printf("좋아하는 음식: 떡볶이\\n");\n  printf("오늘 기분: 맑음\\n");'),
      cases: [{ stdin: [], expected: '이름: 코딩이\n좋아하는 음식: 떡볶이\n오늘 기분: 맑음' }],
      note: 'printf("글자\\n"); — \\n은 "여기서 줄을 바꿔요"라는 표시예요.'
    },
    {
      id: 'c-u1-03', unit: 'u1', kind: 'change', title: '용돈 계산하기', time: 5,
      lead: '수를 보여 줄 때는 글자 안에 %d라는 자리를 만들고, 쉼표 뒤에 그 자리에 들어갈 값을 적어요. printf("%d\\n", 3000 + 1500)은 계산한 4500을 %d 자리에 넣어 보여 줘요.',
      task: '간식값이 1500원에서 2500원으로 올랐어요. 계산식을 고쳐 5500이 출력되게 하세요.',
      hints: ['바꿀 곳은 + 뒤의 수 하나예요.', '1500을 2500으로 바꿔 보세요.', 'printf("%d\\n", 3000 + 2500);'],
      starter: M('  printf("%d\\n", 3000 + 1500);'),
      solution: M('  printf("%d\\n", 3000 + 2500);'),
      cases: [{ stdin: [], expected: '5500' }],
      note: '%d는 "여기에 정수가 들어가요"라는 자리 표시예요.'
    },
    {
      id: 'c-u1-04', unit: 'u1', kind: 'blank', title: '사과 값 계산하기', time: 5,
      lead: '글자와 %d 자리를 섞어 쓸 수 있어요. printf("사과 값: %d\\n", 값)이면 "사과 값: " 뒤에 값이 들어가요.',
      task: '사과 한 개는 1200원이에요. 빈칸(___)을 채워 "사과 값: 3600"이 출력되게 하세요.',
      hints: ['빈칸에는 사과 한 개의 값이 들어가요.', '___ * 3 은 "한 개 값 × 3개"라는 뜻이에요.', 'printf("사과 값: %d\\n", 1200 * 3);'],
      starter: M('  printf("사과 값: %d\\n", ___ * 3);'),
      solution: M('  printf("사과 값: %d\\n", 1200 * 3);'),
      cases: [{ stdin: [], expected: '사과 값: 3600' }],
      note: 'printf("글자 %d", 값) — %d 자리에 쉼표 뒤의 값이 차례로 들어가요.'
    },
    {
      id: 'c-u1-05', unit: 'u1', kind: 'change', title: '7 / 2는 3이에요', time: 6,
      lead: 'C에서 정수끼리 나누면 소수점 아래가 사라져요. 7 / 2는 3.5가 아니라 3이에요. 소수점 아래까지 얻으려면 한쪽을 2.0처럼 소수점 있는 수(실수)로 써요. 자리 표시도 실수용 %.1f(소수 첫째 자리까지)로 바꿔요.',
      task: '지금은 3이 나와요. 3.5가 나오도록 고치세요.',
      hints: ['7 / 2를 7 / 2.0으로 바꿔요.', '%d는 정수 자리라서 실수 자리 %.1f로 바꿔야 해요.', 'printf("%.1f\\n", 7 / 2.0);'],
      starter: M('  printf("%d\\n", 7 / 2);'),
      solution: M('  printf("%.1f\\n", 7 / 2.0);'),
      cases: [{ stdin: [], expected: '3.5' }],
      note: '7 / 2 → 3, 7 / 2.0 → 3.5. 실수(소수점 있는 수)는 %f, 소수 첫째 자리까지는 %.1f'
    },
    {
      id: 'c-u1-06', unit: 'u1', kind: 'write', title: '분식집 영수증 만들기', time: 7,
      lead: '이제 직접 써 볼 차례예요. 지금까지 배운 printf()와 %d만으로 충분해요. 겉봉투 안 { } 사이에 쓰세요.',
      task: '김밥 3000원과 라면 4000원을 샀어요. 아래처럼 세 줄을 출력하세요. 합계는 직접 계산하지 말고 C가 계산하게 하세요.\n김밥 3000\n라면 4000\n합계 7000',
      hints: ['printf()를 세 번 쓰고, 줄마다 끝에 \\n을 넣어요.', '합계 줄은 printf("합계 %d\\n", 3000 + 4000);처럼 써요.', 'printf("김밥 %d\\n", 3000);\nprintf("라면 %d\\n", 4000);\nprintf("합계 %d\\n", 3000 + 4000);'],
      starter: M('  // 영수증 세 줄을 출력해 보세요\n'),
      solution: M('  printf("김밥 %d\\n", 3000);\n  printf("라면 %d\\n", 4000);\n  printf("합계 %d\\n", 3000 + 4000);'),
      cases: [{ stdin: [], expected: '김밥 3000\n라면 4000\n합계 7000' }],
      note: '//으로 시작하는 줄은 설명(주석)이라 실행되지 않아요.'
    },

    // ---------- 2단원 변수와 계산 ----------
    {
      id: 'c-u2-01', unit: 'u2', kind: 'read', title: '변수에 용돈 담기', time: 4,
      lead: '변수는 값을 담는 이름표 붙은 상자예요. C에서는 상자를 만들 때 무엇을 담을지 먼저 말해요. int money = 5000;은 "정수(int)를 담는 money 상자에 5000을 넣어요"라는 뜻이에요. 한 번 만든 상자에는 = 로 새 값을 넣을 수 있어요.',
      task: '실행해서 용돈과 남은 돈이 나오는지 확인하세요.',
      hints: ['int는 정수(소수점 없는 수)를 담는 상자예요.', 'money = money - 1500;은 지금 값에서 1500을 뺀 값을 다시 넣어요.', '그대로 실행하면 완료돼요.'],
      starter: M('  int money = 5000;\n  printf("용돈: %d원\\n", money);\n  money = money - 1500;\n  printf("남은 돈: %d원\\n", money);'),
      solution: M('  int money = 5000;\n  printf("용돈: %d원\\n", money);\n  money = money - 1500;\n  printf("남은 돈: %d원\\n", money);'),
      cases: [{ stdin: [], expected: '용돈: 5000원\n남은 돈: 3500원' }],
      note: 'int 이름 = 값; — 종류를 먼저, 그다음 이름과 값을 써요.'
    },
    {
      id: 'c-u2-02', unit: 'u2', kind: 'follow', title: '장바구니 합계 구하기', time: 4,
      lead: '변수끼리 계산해서 새 변수에 담을 수 있어요. 같은 종류 상자는 int a = 1, b = 2;처럼 쉼표로 한 줄에 여러 개 만들 수도 있어요.',
      task: '예제를 실행해 장바구니 합계가 4500으로 나오는지 확인하세요.',
      hints: ['total에는 세 값을 더한 결과가 담겨요.', 'printf의 %d 자리에 total이 들어가요.', '그대로 실행하면 완료돼요.'],
      starter: M('  int milk = 1200, bread = 800, egg = 2500;\n  int total = milk + bread + egg;\n  printf("합계: %d원\\n", total);'),
      solution: M('  int milk = 1200, bread = 800, egg = 2500;\n  int total = milk + bread + egg;\n  printf("합계: %d원\\n", total);'),
      cases: [{ stdin: [], expected: '합계: 4500원' }],
      note: '계산 결과를 상자에 담아 두면 여러 번 다시 쓸 수 있어요.'
    },
    {
      id: 'c-u2-03', unit: 'u2', kind: 'change', title: '할인가 계산하기', time: 5,
      lead: '소수점 있는 수(실수)를 담는 상자는 double이에요. 실수를 보여 줄 때는 %f를 쓰는데, %.0f라고 쓰면 소수점 아래 없이 반올림해서 보여 줘요. 10% 할인은 원래 값 × 0.9예요.',
      task: '할인이 10%에서 20%로 커졌어요. 계산을 고쳐 "할인가: 16000"이 나오게 하세요.',
      hints: ['20% 할인이면 원래 값의 80%만 내요.', '0.9를 0.8로 바꿔요.', 'double sale = price * 0.8;'],
      starter: M('  double price = 20000;\n  double sale = price * 0.9;\n  printf("할인가: %.0f\\n", sale);'),
      solution: M('  double price = 20000;\n  double sale = price * 0.8;\n  printf("할인가: %.0f\\n", sale);'),
      cases: [{ stdin: [], expected: '할인가: 16000' }],
      note: 'int = 정수 상자(%d), double = 실수 상자(%f, %.1f, %.0f)'
    },
    {
      id: 'c-u2-04', unit: 'u2', kind: 'blank', title: '사탕을 똑같이 나누기', time: 5,
      lead: '정수끼리 / 하면 몫만 남고, % 하면 나머지를 구해요. 17 / 5는 3, 17 % 5는 2예요. 똑같이 나눌 때 딱 맞는 계산이에요.',
      task: '사탕 17개를 5명에게 똑같이 나눠요. 빈칸을 채워 한 명당 개수가 나오게 하세요.',
      hints: ['한 명당 개수는 몫이에요.', '몫을 구하는 기호는 / 예요.', 'printf("한 명당 %d개\\n", candy / people);'],
      starter: M('  int candy = 17, people = 5;\n  printf("한 명당 %d개\\n", candy ___ people);\n  printf("남는 사탕 %d개\\n", candy % people);'),
      solution: M('  int candy = 17, people = 5;\n  printf("한 명당 %d개\\n", candy / people);\n  printf("남는 사탕 %d개\\n", candy % people);'),
      cases: [{ stdin: [], expected: '한 명당 3개\n남는 사탕 2개' }],
      note: '정수 / 정수 = 몫, 정수 % 정수 = 나머지'
    },
    {
      id: 'c-u2-05', unit: 'u2', kind: 'change', title: '나이를 입력받아 내년 나이 알려 주기', time: 6,
      lead: 'scanf("%d", &age)는 입력칸에서 정수 하나를 읽어 age 상자에 넣어요. 앞의 &는 "age 상자가 있는 곳"이라는 뜻이라 꼭 붙여야 해요. 입력칸에 14를 적어 두고 실행해 보세요.',
      task: '지금은 입력한 나이가 그대로 나와요. 내년 나이(입력 + 1)가 나오도록 고치세요.',
      hints: ['printf에 넣는 값을 바꾸면 돼요.', 'age에 1을 더해요.', 'printf("내년 나이: %d\\n", age + 1);'],
      starter: M('  int age;\n  scanf("%d", &age);\n  printf("내년 나이: %d\\n", age);'),
      solution: M('  int age;\n  scanf("%d", &age);\n  printf("내년 나이: %d\\n", age + 1);'),
      cases: [{ stdin: ['14'], expected: '내년 나이: 15' }, { stdin: ['9'], expected: '내년 나이: 10' }],
      note: 'scanf("%d", &상자); — & 를 빠뜨리면 이 연습장에서는 오류가 나요. 진짜 C 컴파일러에서는 프로그램이 멈추기도 해요.'
    },
    {
      id: 'c-u2-06', unit: 'u2', kind: 'write', title: '두 과목 평균 구하기', time: 7,
      lead: 'scanf()를 두 번 쓰면 입력칸의 값을 차례로 읽어요. 평균을 소수점 아래까지 구하려면 2가 아니라 2.0으로 나눠요.',
      task: '국어 점수와 수학 점수를 차례로 입력받아 평균을 소수 첫째 자리까지 출력하세요. 입력이 90과 80이면 이렇게 나와야 해요.\n평균: 85.0',
      hints: ['int kor, math;를 만들고 scanf("%d", &kor);처럼 두 번 읽어요.', '평균은 (kor + math) / 2.0 이에요. 괄호를 꼭 쓰세요.', 'int kor, math;\nscanf("%d", &kor);\nscanf("%d", &math);\nprintf("평균: %.1f\\n", (kor + math) / 2.0);'],
      starter: M('  // 국어와 수학 점수를 scanf로 받아 보세요\n'),
      solution: M('  int kor, math;\n  scanf("%d", &kor);\n  scanf("%d", &math);\n  printf("평균: %.1f\\n", (kor + math) / 2.0);'),
      cases: [{ stdin: ['90', '80'], expected: '평균: 85.0' }, { stdin: ['70', '75'], expected: '평균: 72.5' }],
      note: '(kor + math) / 2 는 정수 나눗셈이라 72가 돼요. 2.0으로 나눠야 72.5'
    },

    // ---------- 3단원 조건 ----------
    {
      id: 'c-u3-01', unit: 'u3', kind: 'read', title: '비 오면 우산 챙기기', time: 4,
      lead: 'if (조건) { … }은 조건이 맞을 때만 중괄호 안을 실행해요. 같은지 비교할 때는 = 가 아니라 == 두 개를 써요. C에는 참/거짓 대신 1(참)과 0(거짓)을 자주 써요.',
      task: '실행해 보고, rain을 0으로 바꾸면 결과가 어떻게 달라지는지도 생각해 보세요. 그대로 실행하면 완료돼요.',
      hints: ['rain == 1 은 "rain이 1과 같은가?"라는 질문이에요.', '조건이 맞으면 { } 안이 실행돼요.', '그대로 실행하면 완료돼요.'],
      starter: M('  int rain = 1;\n  if (rain == 1) {\n    printf("우산을 챙겨요\\n");\n  }\n  printf("출발!\\n");'),
      solution: M('  int rain = 1;\n  if (rain == 1) {\n    printf("우산을 챙겨요\\n");\n  }\n  printf("출발!\\n");'),
      cases: [{ stdin: [], expected: '우산을 챙겨요\n출발!' }],
      note: '= 는 넣기, == 는 같은지 묻기'
    },
    {
      id: 'c-u3-02', unit: 'u3', kind: 'follow', title: '통과 / 재도전 알려 주기', time: 4,
      lead: 'else { … }는 if 조건이 맞지 않을 때 실행돼요. 둘 중 하나만 실행돼요.',
      task: '예제를 실행해 75점이면 통과가 나오는지 확인하세요.',
      hints: ['score >= 60 은 "60 이상인가?"라는 뜻이에요.', '맞으면 if 쪽, 아니면 else 쪽이 실행돼요.', '그대로 실행하면 완료돼요.'],
      starter: M('  int score = 75;\n  if (score >= 60) {\n    printf("통과\\n");\n  } else {\n    printf("재도전\\n");\n  }'),
      solution: M('  int score = 75;\n  if (score >= 60) {\n    printf("통과\\n");\n  } else {\n    printf("재도전\\n");\n  }'),
      cases: [{ stdin: [], expected: '통과' }],
      note: 'if (조건) { 맞을 때 } else { 아닐 때 }'
    },
    {
      id: 'c-u3-03', unit: 'u3', kind: 'change', title: '놀이기구 키 제한', time: 5,
      lead: '비교 기호는 > (크다), < (작다), >= (이상), <= (이하), != (다르다)가 있어요.',
      task: '키 제한이 140cm에서 120cm로 낮아졌어요. 조건을 고쳐 125cm이면 "탈 수 있어요"가 나오게 하세요.',
      hints: ['바꿀 곳은 if 괄호 안의 수예요.', '140을 120으로 바꿔요.', 'if (height >= 120) {'],
      starter: M('  int height = 125;\n  if (height >= 140) {\n    printf("탈 수 있어요\\n");\n  } else {\n    printf("다음에 타요\\n");\n  }'),
      solution: M('  int height = 125;\n  if (height >= 120) {\n    printf("탈 수 있어요\\n");\n  } else {\n    printf("다음에 타요\\n");\n  }'),
      cases: [{ stdin: [], expected: '탈 수 있어요' }],
      note: '>= 는 "같거나 크다"예요. 120cm도 탈 수 있어요.'
    },
    {
      id: 'c-u3-04', unit: 'u3', kind: 'blank', title: '점수로 등급 매기기', time: 6,
      lead: 'else if (조건)으로 질문을 여러 단계로 이어 갈 수 있어요. 위에서부터 차례로 묻다가 처음 맞는 곳 하나만 실행해요. 입력칸에 점수를 적고 실행하세요.',
      task: '90 이상 A, 80 이상 B, 나머지 C예요. 빈칸에 알맞은 비교 기호를 넣으세요.',
      hints: ['80점도 B여야 해요.', '"이상"을 나타내는 기호는 >= 예요.', '} else if (score >= 80) {'],
      starter: M('  int score;\n  scanf("%d", &score);\n  if (score >= 90) {\n    printf("A\\n");\n  } else if (score ___ 80) {\n    printf("B\\n");\n  } else {\n    printf("C\\n");\n  }'),
      solution: M('  int score;\n  scanf("%d", &score);\n  if (score >= 90) {\n    printf("A\\n");\n  } else if (score >= 80) {\n    printf("B\\n");\n  } else {\n    printf("C\\n");\n  }'),
      cases: [{ stdin: ['85'], expected: 'B' }, { stdin: ['95'], expected: 'A' }, { stdin: ['80'], expected: 'B' }, { stdin: ['70'], expected: 'C' }],
      note: 'if → else if → else 순서로 위에서부터 물어요.'
    },
    {
      id: 'c-u3-05', unit: 'u3', kind: 'change', title: '청소년 요금 할인', time: 6,
      lead: '두 조건을 함께 물을 때 &&는 "둘 다 맞아야", ||는 "하나만 맞아도"예요. 13세 이상이면서 18세 이하인 사람이 청소년이에요.',
      task: '지금은 20살도 청소년 요금이 나와요. 조건을 고쳐 20살이면 "일반 요금 1500원"이 나오게 하세요.',
      hints: ['13 이상 "그리고" 18 이하여야 해요.', '|| 를 && 로 바꿔요.', 'if (age >= 13 && age <= 18) {'],
      starter: M('  int age = 20;\n  if (age >= 13 || age <= 18) {\n    printf("청소년 요금 1000원\\n");\n  } else {\n    printf("일반 요금 1500원\\n");\n  }'),
      solution: M('  int age = 20;\n  if (age >= 13 && age <= 18) {\n    printf("청소년 요금 1000원\\n");\n  } else {\n    printf("일반 요금 1500원\\n");\n  }'),
      cases: [{ stdin: [], expected: '일반 요금 1500원' }],
      note: '&& = 그리고(둘 다), || = 또는(하나라도)'
    },
    {
      id: 'c-u3-06', unit: 'u3', kind: 'write', title: '택배비 계산기', time: 8,
      lead: '이제 조건문을 처음부터 짜 볼 차례예요. 무게에 따라 요금이 세 단계로 나뉘니 if, else if, else를 모두 써 보세요.',
      task: '택배 무게(kg, 정수)를 입력받아요. 5kg 이하는 3000, 10kg 이하는 5000, 그보다 무거우면 8000이에요. 입력이 7이면 이렇게 출력하세요.\n택배비 5000',
      hints: ['int weight; scanf("%d", &weight); 로 무게를 받으세요.', 'if (weight <= 5) { … } else if (weight <= 10) { … } else { … } 순서로 써요.', 'int weight;\nscanf("%d", &weight);\nif (weight <= 5) {\n  printf("택배비 %d\\n", 3000);\n} else if (weight <= 10) {\n  printf("택배비 %d\\n", 5000);\n} else {\n  printf("택배비 %d\\n", 8000);\n}'],
      starter: M('  // 무게를 입력받아 택배비를 출력하세요\n'),
      solution: M('  int weight;\n  scanf("%d", &weight);\n  if (weight <= 5) {\n    printf("택배비 %d\\n", 3000);\n  } else if (weight <= 10) {\n    printf("택배비 %d\\n", 5000);\n  } else {\n    printf("택배비 %d\\n", 8000);\n  }'),
      cases: [{ stdin: ['7'], expected: '택배비 5000' }, { stdin: ['3'], expected: '택배비 3000' }, { stdin: ['5'], expected: '택배비 3000' }, { stdin: ['10'], expected: '택배비 5000' }, { stdin: ['12'], expected: '택배비 8000' }],
      note: '경계값(5, 10)을 넣어 직접 시험해 보세요.'
    },

    // ---------- 4단원 반복 ----------
    {
      id: 'c-u4-01', unit: 'u4', kind: 'read', title: '응원 문구 다섯 번', time: 5,
      lead: 'for (i = 1; i <= 5; i++)는 세 부분으로 돼요. i = 1(처음 값) ; i <= 5(이 동안 계속) ; i++(한 번 돌 때마다 1 더하기). 그래서 i가 1, 2, 3, 4, 5일 때 모두 다섯 번 { } 안을 실행해요.',
      task: '실행해서 응원 문구가 다섯 번 나오는지 확인하세요.',
      hints: ['i++ 는 i = i + 1 과 같아요.', 'i가 6이 되면 i <= 5가 거짓이라 멈춰요.', '그대로 실행하면 완료돼요.'],
      starter: M('  int i;\n  for (i = 1; i <= 5; i++) {\n    printf("힘내!\\n");\n  }'),
      solution: M('  int i;\n  for (i = 1; i <= 5; i++) {\n    printf("힘내!\\n");\n  }'),
      cases: [{ stdin: [], expected: '힘내!\n힘내!\n힘내!\n힘내!\n힘내!' }],
      note: 'for (처음; 계속할 조건; 한 번 돈 뒤에 할 일)'
    },
    {
      id: 'c-u4-02', unit: 'u4', kind: 'follow', title: '구구단 한 단 출력', time: 4,
      lead: '반복 안에서 i를 계산에 쓸 수 있어요. %d 자리가 두 개면 쉼표 뒤의 값도 두 개를 차례로 적어요.',
      task: '예제를 실행해 3단이 나오는지 확인하세요.',
      hints: ['첫 %d에는 i, 둘째 %d에는 3 * i가 들어가요.', 'i는 1부터 9까지 바뀌어요.', '그대로 실행하면 완료돼요.'],
      starter: M('  int i;\n  for (i = 1; i <= 9; i++) {\n    printf("3 x %d = %d\\n", i, 3 * i);\n  }'),
      solution: M('  int i;\n  for (i = 1; i <= 9; i++) {\n    printf("3 x %d = %d\\n", i, 3 * i);\n  }'),
      cases: [{ stdin: [], expected: Array.from({ length: 9 }, (_, i) => `3 x ${i + 1} = ${3 * (i + 1)}`).join('\n') }],
      note: '%d 자리 수와 쉼표 뒤 값의 수가 같아야 해요.'
    },
    {
      id: 'c-u4-03', unit: 'u4', kind: 'change', title: '1부터 100까지 더하기', time: 5,
      lead: '합계 상자를 0으로 만들어 두고, 반복할 때마다 total += i;로 i를 더해 가요. total += i는 total = total + i를 줄여 쓴 거예요.',
      task: '지금은 1부터 10까지만 더해요. 1부터 100까지 더하도록 고쳐 5050이 나오게 하세요.',
      hints: ['반복을 계속할 조건을 바꿔요.', 'i <= 10을 i <= 100으로 바꿔요.', 'for (i = 1; i <= 100; i++) {'],
      starter: M('  int i, total = 0;\n  for (i = 1; i <= 10; i++) {\n    total += i;\n  }\n  printf("%d\\n", total);'),
      solution: M('  int i, total = 0;\n  for (i = 1; i <= 100; i++) {\n    total += i;\n  }\n  printf("%d\\n", total);'),
      cases: [{ stdin: [], expected: '5050' }],
      note: '합계는 반복 전에 0으로 시작해요.'
    },
    {
      id: 'c-u4-04', unit: 'u4', kind: 'blank', title: '목표 금액까지 저금하기', time: 6,
      lead: 'while (조건) { … }은 조건이 맞는 동안 계속 반복해요. 몇 번 돌지 미리 모를 때 써요.',
      task: '매주 3000원씩 저금해요. 20000원을 모으려면 몇 주가 걸리는지 구하도록 빈칸을 채우세요.',
      hints: ['모은 돈이 20000원보다 "적은 동안" 계속 저금해요.', '"작다"는 기호는 < 예요.', 'while (saved < 20000) {'],
      starter: M('  int saved = 0, weeks = 0;\n  while (saved ___ 20000) {\n    saved += 3000;\n    weeks++;\n  }\n  printf("%d주 걸려요\\n", weeks);'),
      solution: M('  int saved = 0, weeks = 0;\n  while (saved < 20000) {\n    saved += 3000;\n    weeks++;\n  }\n  printf("%d주 걸려요\\n", weeks);'),
      cases: [{ stdin: [], expected: '7주 걸려요' }],
      note: 'while은 조건이 거짓이 되는 순간 멈춰요. 조건이 계속 참이면 끝나지 않으니 ■ 중지를 누르세요.'
    },
    {
      id: 'c-u4-05', unit: 'u4', kind: 'change', title: '3의 배수만 세기', time: 6,
      lead: 'i % 3 == 0 은 "i를 3으로 나눈 나머지가 0인가?", 곧 "i가 3의 배수인가?"라는 질문이에요. 반복 안에 if를 넣어 맞을 때만 셀 수 있어요.',
      task: '지금은 2의 배수를 세고 있어요. 1부터 30까지 중 3의 배수를 세도록 고쳐 "3의 배수: 10"이 나오게 하세요.',
      hints: ['바꿀 곳은 if 안의 수예요.', 'i % 2 를 i % 3 으로 바꿔요.', 'if (i % 3 == 0) {'],
      starter: M('  int i, count = 0;\n  for (i = 1; i <= 30; i++) {\n    if (i % 2 == 0) {\n      count++;\n    }\n  }\n  printf("3의 배수: %d\\n", count);'),
      solution: M('  int i, count = 0;\n  for (i = 1; i <= 30; i++) {\n    if (i % 3 == 0) {\n      count++;\n    }\n  }\n  printf("3의 배수: %d\\n", count);'),
      cases: [{ stdin: [], expected: '3의 배수: 10' }],
      note: '나머지 기호 %로 배수를 알아낼 수 있어요.'
    },
    {
      id: 'c-u4-06', unit: 'u4', kind: 'write', title: '걷기 기록 합계와 최고 기록', time: 8,
      lead: '반복과 scanf를 함께 쓰면 입력을 여러 개 읽을 수 있어요. 최고 기록은 "지금까지 가장 큰 값" 상자를 두고, 더 큰 값이 나오면 바꿔 넣어요.',
      task: '첫 줄에 기록한 날 수, 그다음 줄부터 날마다 걸음 수를 입력받아요. 합계와 최고 기록을 출력하세요. 입력이 3, 5000, 8000, 6500이면 이렇게 나와요.\n합계 19500\n최고 8000',
      hints: ['날 수 n을 먼저 읽고 for로 n번 반복하며 걸음 수 step을 읽어요.', 'total += step; 그리고 if (step > best) best = step; 처럼 써요(best는 0으로 시작).', 'int n, i, step, total = 0, best = 0;\nscanf("%d", &n);\nfor (i = 0; i < n; i++) {\n  scanf("%d", &step);\n  total += step;\n  if (step > best) best = step;\n}\nprintf("합계 %d\\n", total);\nprintf("최고 %d\\n", best);'],
      starter: M('  // 날 수와 걸음 수를 입력받아 합계와 최고 기록을 출력하세요\n'),
      solution: M('  int n, i, step, total = 0, best = 0;\n  scanf("%d", &n);\n  for (i = 0; i < n; i++) {\n    scanf("%d", &step);\n    total += step;\n    if (step > best) best = step;\n  }\n  printf("합계 %d\\n", total);\n  printf("최고 %d\\n", best);'),
      cases: [{ stdin: ['3', '5000', '8000', '6500'], expected: '합계 19500\n최고 8000' }, { stdin: ['2', '1000', '900'], expected: '합계 1900\n최고 1000' }, { stdin: ['1', '4200'], expected: '합계 4200\n최고 4200' }],
      note: '최고값 상자는 반복 전에 아주 작은 값(여기서는 0)으로 시작해요. if 다음에 할 일이 한 줄뿐이면 { } 를 빼고 if (step > best) best = step; 처럼 쓸 수 있어요. 두 줄 이상이면 꼭 { } 로 묶어요.'
    },

    // ---------- 5단원 묶음 자료(배열) ----------
    {
      id: 'c-u5-01', unit: 'u5', kind: 'read', title: '일주일 기온 담기', time: 5,
      lead: '배열은 같은 종류 값을 나란히 담는 칸 묶음이에요. int t[7] = {3, 5, 2, 6, 8, 7, 4};는 "정수 7칸짜리 t를 만들고 차례로 채워요"라는 뜻이에요. C의 배열은 만들 때 칸 수가 정해지고, 나중에 늘릴 수 없어요.',
      task: '실행해서 월요일 기온과 칸 수가 나오는지 확인하세요.',
      hints: ['대괄호 [7]이 칸 수예요.', 't[0]은 첫째 칸(월요일)이에요. 다음 실습에서 자세히 봐요.', '그대로 실행하면 완료돼요.'],
      starter: M('  int t[7] = {3, 5, 2, 6, 8, 7, 4};\n  printf("월요일 기온: %d도\\n", t[0]);\n  printf("칸은 모두 %d개예요\\n", 7);'),
      solution: M('  int t[7] = {3, 5, 2, 6, 8, 7, 4};\n  printf("월요일 기온: %d도\\n", t[0]);\n  printf("칸은 모두 %d개예요\\n", 7);'),
      cases: [{ stdin: [], expected: '월요일 기온: 3도\n칸은 모두 7개예요' }],
      note: '종류 이름[칸 수] = {값, 값, …};'
    },
    {
      id: 'c-u5-02', unit: 'u5', kind: 'follow', title: '첫째·마지막 날 꺼내기', time: 5,
      lead: 'C는 칸 번호를 0부터 세요. 7칸이면 번호는 0, 1, …, 6이에요. 그래서 첫째 날은 t[0], 마지막 날은 t[6]이에요. t[7]은 없는 칸이라 쓰면 안 돼요.',
      task: '예제를 실행해 첫날과 마지막 날 기온이 나오는지 확인하세요.',
      hints: ['첫째 칸 번호는 0이에요.', '7칸의 마지막 번호는 7 - 1 = 6이에요.', '그대로 실행하면 완료돼요.'],
      starter: M('  int t[7] = {3, 5, 2, 6, 8, 7, 4};\n  printf("첫날: %d도\\n", t[0]);\n  printf("마지막 날: %d도\\n", t[6]);'),
      solution: M('  int t[7] = {3, 5, 2, 6, 8, 7, 4};\n  printf("첫날: %d도\\n", t[0]);\n  printf("마지막 날: %d도\\n", t[6]);'),
      cases: [{ stdin: [], expected: '첫날: 3도\n마지막 날: 4도' }],
      note: 'C 는 칸 번호를 0부터 세요. 마지막 칸 번호 = 칸 수 - 1'
    },
    {
      id: 'c-u5-03', unit: 'u5', kind: 'change', title: '틀린 기록 고치기', time: 6,
      lead: 'C 배열은 칸을 늘릴 수 없어서 "끝에 추가하기" 대신 "있는 칸 바꾸기"를 해요. t[3] = 6;은 넷째 칸의 값을 6으로 바꿔요.',
      task: '목요일(넷째 날) 기온을 60으로 잘못 적었어요. 고치는 줄이 다섯째 칸을 바꾸고 있어요. 칸 번호를 고쳐 "목요일 6도", "금요일 8도"가 나오게 하세요.',
      hints: ['넷째 칸의 번호는 0부터 세면 3이에요.', 't[4]를 t[3]으로 바꿔요.', 't[3] = 6;'],
      starter: M('  int t[7] = {3, 5, 2, 60, 8, 7, 4};\n  t[4] = 6;\n  printf("목요일 %d도\\n", t[3]);\n  printf("금요일 %d도\\n", t[4]);'),
      solution: M('  int t[7] = {3, 5, 2, 60, 8, 7, 4};\n  t[3] = 6;\n  printf("목요일 %d도\\n", t[3]);\n  printf("금요일 %d도\\n", t[4]);'),
      cases: [{ stdin: [], expected: '목요일 6도\n금요일 8도' }],
      note: '배열[번호] = 새 값; — 번호는 0부터 세요.'
    },
    {
      id: 'c-u5-04', unit: 'u5', kind: 'blank', title: '장보기 수량 하나씩 출력', time: 6,
      lead: 'for로 번호 i를 0부터 칸 수 - 1까지 돌리면 칸을 하나씩 꺼낼 수 있어요. 조건은 i < 칸 수로 써요(칸 수와 같아지면 멈춤).',
      task: '수량 3칸을 한 줄에 하나씩 출력하도록 빈칸을 채우세요.',
      hints: ['칸이 모두 몇 개인지 보세요.', 'i는 0, 1, 2까지만 돌아야 해요.', 'for (i = 0; i < 3; i++) {'],
      starter: M('  int q[3] = {2, 1, 12};\n  int i;\n  for (i = 0; i < ___; i++) {\n    printf("- %d개\\n", q[i]);\n  }'),
      solution: M('  int q[3] = {2, 1, 12};\n  int i;\n  for (i = 0; i < 3; i++) {\n    printf("- %d개\\n", q[i]);\n  }'),
      cases: [{ stdin: [], expected: '- 2개\n- 1개\n- 12개' }],
      note: 'for (i = 0; i < 칸 수; i++) — 배열을 도는 기본 모양이에요.'
    },
    {
      id: 'c-u5-05', unit: 'u5', kind: 'change', title: '일주일 기온 평균', time: 6,
      lead: '배열을 돌며 합계를 구한 뒤 칸 수로 나누면 평균이에요.',
      task: '지금은 합계가 나와요. 평균이 나오도록 고쳐 "평균: 5"가 출력되게 하세요.',
      hints: ['합계를 날 수로 나눠요.', 'sum / 7', 'printf("평균: %d\\n", sum / 7);'],
      starter: M('  int t[7] = {3, 5, 2, 6, 8, 7, 4};\n  int i, sum = 0;\n  for (i = 0; i < 7; i++) {\n    sum += t[i];\n  }\n  printf("평균: %d\\n", sum);'),
      solution: M('  int t[7] = {3, 5, 2, 6, 8, 7, 4};\n  int i, sum = 0;\n  for (i = 0; i < 7; i++) {\n    sum += t[i];\n  }\n  printf("평균: %d\\n", sum / 7);'),
      cases: [{ stdin: [], expected: '평균: 5' }],
      note: '합계 35 / 7 = 5. 나누어떨어지지 않으면 7.0으로 나누고 %.1f로 보여 줘요.'
    },
    {
      id: 'c-u5-06', unit: 'u5', kind: 'write', title: '평균보다 높은 점수 세기', time: 9,
      lead: '입력받은 값을 배열에 담아 두면 두 번 돌 수 있어요. 한 번 돌며 평균을 구하고, 다시 돌며 평균보다 높은 점수를 세요. 학생 수를 모르니 배열은 넉넉히 int s[100];처럼 만들어요. scanf("%d", &s[i])로 칸에 바로 읽어 넣어요. 평균은 소수점 아래까지 있어야 정확한데, n 은 변수라 2.0처럼 고쳐 쓸 수 없어요. 그때는 (double) n 처럼 앞에 (double)을 붙여 n 을 잠깐 실수로 바꿔 나눠요.',
      task: '첫 줄에 학생 수, 그다음 줄부터 점수를 입력받아요. 평균보다 높은 점수가 몇 개인지 출력하세요. 입력이 4, 70, 80, 90, 60이면(평균 75) 이렇게 나와요.\n평균보다 높은 점수 2개',
      hints: ['int s[100]; 을 만들고 for로 n번 scanf("%d", &s[i]); 해요.', '평균은 sum / (double) n 처럼 실수로 나눠 구하면 정확해요.', 'int s[100];\nint n, i, sum = 0, count = 0;\nscanf("%d", &n);\nfor (i = 0; i < n; i++) {\n  scanf("%d", &s[i]);\n  sum += s[i];\n}\ndouble avg = sum / (double) n;\nfor (i = 0; i < n; i++) {\n  if (s[i] > avg) count++;\n}\nprintf("평균보다 높은 점수 %d개\\n", count);'],
      starter: M('  // 점수를 배열에 담고 평균보다 높은 점수를 세어 보세요\n'),
      solution: M('  int s[100];\n  int n, i, sum = 0, count = 0;\n  scanf("%d", &n);\n  for (i = 0; i < n; i++) {\n    scanf("%d", &s[i]);\n    sum += s[i];\n  }\n  double avg = sum / (double) n;\n  for (i = 0; i < n; i++) {\n    if (s[i] > avg) count++;\n  }\n  printf("평균보다 높은 점수 %d개\\n", count);'),
      cases: [{ stdin: ['4', '70', '80', '90', '60'], expected: '평균보다 높은 점수 2개' }, { stdin: ['3', '50', '50', '80'], expected: '평균보다 높은 점수 1개' }, { stdin: ['2', '70', '70'], expected: '평균보다 높은 점수 0개' }],
      note: '(double) n 은 n을 잠깐 실수(소수점 있는 수)로 바꿔 계산하라는 뜻이에요.'
    },

    // ---------- 6단원 함수 ----------
    {
      id: 'c-u6-01', unit: 'u6', kind: 'read', title: '인사 함수 만들기', time: 5,
      lead: '함수는 자주 하는 일에 이름을 붙여 묶은 거예요. void hello(void) { … }에서 앞의 void는 "돌려주는 값이 없어요", 괄호 안 void는 "받는 값도 없어요"라는 뜻이에요. 함수는 main보다 위에 만들어 두고, main에서 hello();로 불러 써요.',
      task: '실행해서 인사가 두 번 나오는지 확인하세요. 함수를 만드는 부분은 부를 때만 실행돼요.',
      hints: ['hello(); 한 번이 인사 한 번이에요.', '프로그램은 늘 main에서 시작해요.', '그대로 실행하면 완료돼요.'],
      starter: F('void hello(void) {\n  printf("안녕하세요!\\n");\n}', '  hello();\n  hello();'),
      solution: F('void hello(void) {\n  printf("안녕하세요!\\n");\n}', '  hello();\n  hello();'),
      cases: [{ stdin: [], expected: '안녕하세요!\n안녕하세요!' }],
      note: '돌려줄 종류 이름(받을 것) { 할 일 } — 받을 것이 없으면 void'
    },
    {
      id: 'c-u6-02', unit: 'u6', kind: 'follow', title: '몇 번째 손님인지 인사하기', time: 5,
      lead: '함수가 값을 받으려면 괄호 안에 받을 상자를 종류와 함께 적어요. void greet(int n)은 "정수 하나를 n으로 받아요"라는 뜻이에요. greet(2)로 부르면 n에 2가 들어가요.',
      task: '예제를 실행해 손님 번호가 바뀌어 나오는지 확인하세요.',
      hints: ['greet(1)이면 n은 1이에요.', '같은 함수를 다른 값으로 여러 번 부를 수 있어요.', '그대로 실행하면 완료돼요.'],
      starter: F('void greet(int n) {\n  printf("%d번째 손님, 어서 오세요!\\n", n);\n}', '  greet(1);\n  greet(2);'),
      solution: F('void greet(int n) {\n  printf("%d번째 손님, 어서 오세요!\\n", n);\n}', '  greet(1);\n  greet(2);'),
      cases: [{ stdin: [], expected: '1번째 손님, 어서 오세요!\n2번째 손님, 어서 오세요!' }],
      note: '받는 상자(매개변수)도 종류를 먼저 써요: int n'
    },
    {
      id: 'c-u6-03', unit: 'u6', kind: 'change', title: '넓이 돌려주기', time: 5,
      lead: 'int area(int w, int h)는 정수 두 개를 받아 정수 하나를 돌려주는 함수예요. return 뒤의 값이 함수를 부른 자리로 돌아가요.',
      task: '넓이는 가로 × 세로인데 지금은 더하고 있어요. 고쳐서 12가 나오게 하세요.',
      hints: ['바꿀 곳은 return 줄이에요.', '+ 를 * 로 바꿔요.', 'return w * h;'],
      starter: F('int area(int w, int h) {\n  return w + h;\n}', '  printf("%d\\n", area(3, 4));'),
      solution: F('int area(int w, int h) {\n  return w * h;\n}', '  printf("%d\\n", area(3, 4));'),
      cases: [{ stdin: [], expected: '12' }],
      note: '맨 앞 int = "정수를 돌려줘요". return으로 돌려줘요.'
    },
    {
      id: 'c-u6-04', unit: 'u6', kind: 'blank', title: '섭씨를 화씨로 바꾸는 함수', time: 6,
      lead: '실수(소수점 있는 수)를 받고 돌려주는 함수는 double을 써요. 화씨 = 섭씨 × 9 / 5 + 32예요.',
      task: '빈칸을 채워 100도와 0도·30도를 화씨로 바꾸세요.',
      hints: ['공식의 마지막에 더하는 수예요.', '32를 더해요.', 'return c * 9 / 5 + 32;'],
      starter: F('double to_f(double c) {\n  return c * 9 / 5 + ___;\n}', '  printf("%.0f\\n", to_f(100));\n  printf("%.0f %.0f\\n", to_f(0), to_f(30));'),
      solution: F('double to_f(double c) {\n  return c * 9 / 5 + 32;\n}', '  printf("%.0f\\n", to_f(100));\n  printf("%.0f %.0f\\n", to_f(0), to_f(30));'),
      cases: [{ stdin: [], expected: '212\n32 86' }],
      note: 'double 함수는 %f 계열로 보여 줘요.'
    },
    {
      id: 'c-u6-05', unit: 'u6', kind: 'change', title: '함수를 여러 번 부르기', time: 5,
      lead: '한 번 만든 함수는 값만 바꿔 몇 번이든 부를 수 있어요. price(1200, 3)은 1200원짜리 3개의 값이에요.',
      task: '두 번째 줄은 연필(500원) 4개의 값이어야 해요. 두 번째 부르는 줄만 고쳐 3600과 2000이 나오게 하세요.',
      hints: ['함수는 그대로 두고 부르는 값만 바꿔요.', '두 번째 price(1200, 3)을 고쳐요.', 'printf("%d\\n", price(500, 4));'],
      starter: F('int price(int each, int count) {\n  return each * count;\n}', '  printf("%d\\n", price(1200, 3));\n  printf("%d\\n", price(1200, 3));'),
      solution: F('int price(int each, int count) {\n  return each * count;\n}', '  printf("%d\\n", price(1200, 3));\n  printf("%d\\n", price(500, 4));'),
      cases: [{ stdin: [], expected: '3600\n2000' }],
      note: '값을 넣는 순서가 받는 순서예요: price(값, 개수)'
    },
    {
      id: 'c-u6-06', unit: 'u6', kind: 'write', title: '점수 → 등급 함수', time: 9,
      lead: '글자 하나를 돌려줄 때는 char를 써요. 글자 하나는 작은따옴표로 \'A\'처럼 쓰고, 보여 줄 때는 %c 자리를 써요. 큰따옴표 "A"는 글자 여러 개(문자열)라서 char와 달라요.',
      task: '점수를 받아 90 이상 \'A\', 80 이상 \'B\', 나머지 \'C\'를 돌려주는 함수 grade를 main 위에 만드세요. 그리고 점수 하나를 입력받아 이렇게 출력하세요(입력이 85일 때).\n등급: B',
      hints: ['char grade(int s) { … }를 main 위에 만들어요.', '안에서 if (s >= 90) return \'A\'; else if … 처럼 돌려줘요.', 'char grade(int s) {\n  if (s >= 90) return \'A\';\n  else if (s >= 80) return \'B\';\n  return \'C\';\n}\n\nint main() {\n  int score;\n  scanf("%d", &score);\n  printf("등급: %c\\n", grade(score));\n  return 0;\n}'],
      starter: TOP + '// 여기에 grade 함수를 만드세요\n\n' + M('  // 점수를 입력받아 등급을 출력하세요\n').slice(TOP.length),
      solution: F('char grade(int s) {\n  if (s >= 90) return \'A\';\n  else if (s >= 80) return \'B\';\n  return \'C\';\n}', '  int score;\n  scanf("%d", &score);\n  printf("등급: %c\\n", grade(score));'),
      cases: [{ stdin: ['85'], expected: '등급: B' }, { stdin: ['95'], expected: '등급: A' }, { stdin: ['60'], expected: '등급: C' }],
      note: 'char = 글자 하나(\'A\', %c), 문자열 = 글자 여러 개("A", %s)'
    },

    // ---------- 프로젝트 성적 처리기 ----------
    {
      id: 'c-p-01', unit: 'p', kind: 'write', title: '성적 처리기 ① 학생 수와 점수 입력받기', time: 10,
      lead: '성적 처리기를 세 단계로 완성해요. 1단계는 학생 수와 점수를 배열에 담는 거예요. 배열은 넉넉히 int s[100];으로 만들고, 번호는 1번부터 보여 주되 칸은 0부터 쓰는 점에 주의하세요.',
      task: '첫 줄에 학생 수, 그다음 줄부터 점수를 입력받아 배열에 담은 뒤, 한 줄에 "번호번 점수"씩 출력하세요. 입력이 3, 90, 75, 82이면 이렇게 나와요.\n1번 90\n2번 75\n3번 82',
      hints: ['int s[100]; int n, i; 를 만들고 scanf("%d", &n); 으로 학생 수를 읽어요.', 'for로 scanf("%d", &s[i]); 해서 담고, 다시 for로 출력해요.', 'int s[100];\nint n, i;\nscanf("%d", &n);\nfor (i = 0; i < n; i++) {\n  scanf("%d", &s[i]);\n}\nfor (i = 0; i < n; i++) {\n  printf("%d번 %d\\n", i + 1, s[i]);\n}'],
      starter: M('  // 1단계: 학생 수와 점수를 입력받아 배열에 담고 출력하세요\n'),
      solution: M('  int s[100];\n  int n, i;\n  scanf("%d", &n);\n  for (i = 0; i < n; i++) {\n    scanf("%d", &s[i]);\n  }\n  for (i = 0; i < n; i++) {\n    printf("%d번 %d\\n", i + 1, s[i]);\n  }'),
      cases: [{ stdin: ['3', '90', '75', '82'], expected: '1번 90\n2번 75\n3번 82' }, { stdin: ['2', '100', '58'], expected: '1번 100\n2번 58' }],
      note: '보여 주는 번호는 i + 1, 꺼내는 칸은 s[i]'
    },
    {
      id: 'c-p-02', unit: 'p', kind: 'write', title: '성적 처리기 ② 평균·최고·최저 계산', time: 10,
      lead: '2단계예요. 1단계 코드에 평균·최고·최저 계산을 더해요. 최고·최저 상자는 첫 학생 점수 s[0]으로 시작하면 편해요.',
      task: '1단계 출력 뒤에 평균(소수 첫째 자리), 최고 점수, 최저 점수를 출력하세요. 같은 입력이면 이렇게 나와요.\n1번 90\n2번 75\n3번 82\n평균 82.3\n최고 90\n최저 75',
      hints: ['합계 sum을 구하고 평균은 sum / (double) n, 보여 줄 때는 %.1f예요.', 'int best = s[0], worst = s[0]; 로 시작해 더 크면 best, 더 작으면 worst를 바꿔요.', '1단계 코드 뒤에:\nint sum = 0, best = s[0], worst = s[0];\nfor (i = 0; i < n; i++) {\n  sum += s[i];\n  if (s[i] > best) best = s[i];\n  if (s[i] < worst) worst = s[i];\n}\nprintf("평균 %.1f\\n", sum / (double) n);\nprintf("최고 %d\\n", best);\nprintf("최저 %d\\n", worst);'],
      starter: M('  // 2단계: 1단계 코드에 평균·최고·최저를 더하세요\n'),
      solution: M('  int s[100];\n  int n, i;\n  scanf("%d", &n);\n  for (i = 0; i < n; i++) {\n    scanf("%d", &s[i]);\n  }\n  for (i = 0; i < n; i++) {\n    printf("%d번 %d\\n", i + 1, s[i]);\n  }\n  int sum = 0, best = s[0], worst = s[0];\n  for (i = 0; i < n; i++) {\n    sum += s[i];\n    if (s[i] > best) best = s[i];\n    if (s[i] < worst) worst = s[i];\n  }\n  printf("평균 %.1f\\n", sum / (double) n);\n  printf("최고 %d\\n", best);\n  printf("최저 %d\\n", worst);'),
      cases: [{ stdin: ['3', '90', '75', '82'], expected: '1번 90\n2번 75\n3번 82\n평균 82.3\n최고 90\n최저 75' }, { stdin: ['2', '100', '58'], expected: '1번 100\n2번 58\n평균 79.0\n최고 100\n최저 58' }],
      note: '%.1f는 소수 둘째 자리에서 반올림해 첫째 자리까지 보여 줘요.'
    },
    {
      id: 'c-p-03', unit: 'p', kind: 'write', title: '성적 처리기 ③ 등급표 보고서 출력', time: 12,
      lead: '마지막 단계예요. 6단원의 등급 함수를 main 위에 두고, 점수 옆에 등급을 붙여 보고서 모양으로 출력해요. 등급은 90 이상 A, 80 이상 B, 70 이상 C, 나머지 D예요.',
      task: '아래 모양 그대로 출력하세요(같은 입력일 때).\n=== 성적표 ===\n1번 90 A\n2번 75 C\n3번 82 B\n---\n평균 82.3\n최고 90\n최저 75',
      hints: ['char grade(int s)를 main 위에 만들어 A·B·C·D를 돌려주게 해요.', '학생 줄은 printf("%d번 %d %c\\n", i + 1, s[i], grade(s[i]));예요.', '제목 printf("=== 성적표 ===\\n");와 구분선 printf("---\\n");을 알맞은 곳에 넣어요.'],
      starter: TOP + '// 여기에 grade 함수를 만드세요\n\n' + M('  // 3단계: 성적표 보고서를 출력하세요\n').slice(TOP.length),
      solution: F('char grade(int s) {\n  if (s >= 90) return \'A\';\n  else if (s >= 80) return \'B\';\n  else if (s >= 70) return \'C\';\n  return \'D\';\n}', '  int s[100];\n  int n, i;\n  scanf("%d", &n);\n  for (i = 0; i < n; i++) {\n    scanf("%d", &s[i]);\n  }\n  printf("=== 성적표 ===\\n");\n  int sum = 0, best = s[0], worst = s[0];\n  for (i = 0; i < n; i++) {\n    printf("%d번 %d %c\\n", i + 1, s[i], grade(s[i]));\n    sum += s[i];\n    if (s[i] > best) best = s[i];\n    if (s[i] < worst) worst = s[i];\n  }\n  printf("---\\n");\n  printf("평균 %.1f\\n", sum / (double) n);\n  printf("최고 %d\\n", best);\n  printf("최저 %d\\n", worst);'),
      cases: [{ stdin: ['3', '90', '75', '82'], expected: '=== 성적표 ===\n1번 90 A\n2번 75 C\n3번 82 B\n---\n평균 82.3\n최고 90\n최저 75' }, { stdin: ['2', '100', '58'], expected: '=== 성적표 ===\n1번 100 A\n2번 58 D\n---\n평균 79.0\n최고 100\n최저 58' }],
      note: '완성! 학생 수나 점수를 바꿔 넣어 보며 결과를 확인해 보세요.'
    }
  ]
};
course.lessons = orderLessons(course.units, [...course.lessons, ...more]);
export default course;
