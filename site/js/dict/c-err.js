// C 오류·용어 사전(C-5) — 오류 40칸(errors)과 「결과가 이상해요」 20칸(odd).
// 모양은 ./index.js 맨 위 주석, 검사 규칙은 ../dict-check.js. 확인: node tools/check-dict.mjs c
// 이 사이트의 C 실행기는 picoc(가벼운 C 해석기)라서 오류 문장이 gcc 와 다르다. err·match 는 picoc 가 실제로 내는 원문에 맞췄다.
// main 이 없는 코드는 검사기가 #include <stdio.h> <string.h> <ctype.h> + int main(){ … return 0; } 로 감싼다.
// 여러 칸이 맞으면 match 가 가장 긴 칸이 뽑히므로 더 구체적인 칸일수록 match 를 길게 적는다.
// picoc 가 잡지 못하는 것(배열 밖 읽기, 초기화 안 한 변수 등)은 결과가 정해져 있지 않아 이 사전에 넣지 않았다.
export const errors = [
  // ── 문법 ──
  {
    id: 'e-semi', cat: '문법', k: '세미콜론(;)이 빠졌어요', s: 'identifier not expected here',
    match: 'identifier not expected here',
    easy: '문장 끝에 붙여야 하는 세미콜론(;)이 빠져서, 다음 줄의 이름이 「여기 올 수 없는 이름」이 되었어요.',
    why: 'C 는 줄이 바뀌어도 문장이 끝났다고 보지 않아요. ; 를 만나야 한 문장이 끝나요. ; 를 빼먹으면 다음 줄과 한 문장으로 이어 읽다가 엉뚱한 곳에서 멈춰요. 그래서 오류 줄 번호가 실제로 틀린 줄의 다음 줄로 나올 때가 많아요. gcc 같은 진짜 컴파일러에서는 「expected \';\' before …」처럼 나와요.',
    bad: 'int apple = 500\nprintf("%d\\n", apple * 3);',
    err: 'identifier not expected here',
    good: 'int apple = 500;\nprintf("%d\\n", apple * 3);',
    out: '1500', see: ['t-syntaxerr', 't-error', 'e-semi-last'], unit: 'u1'
  },
  {
    id: 'e-semi-last', cat: '문법', k: "';' expected: 끝 줄의 세미콜론이 빠졌어요", s: "';' expected",
    match: "';' expected",
    easy: '세미콜론(;)이 있어야 할 자리에 다른 것이 나왔어요. 바로 위 줄 끝을 먼저 보세요.',
    why: '마지막 printf 줄 끝에 ; 를 빼먹으면 그 다음에 오는 return 에서 「여기엔 ; 가 와야 해요」 하고 멈춰요. 오류 줄 번호가 가리키는 줄의 바로 위 줄 끝을 살펴보세요.',
    bad: 'int apple = 500;\nprintf("%d\\n", apple * 3)',
    err: "';' expected",
    good: 'int apple = 500;\nprintf("%d\\n", apple * 3);',
    out: '1500', see: ['t-syntaxerr', 'e-semi'], unit: 'u1'
  },
  {
    id: 'e-for-comma', cat: '문법', k: 'for 괄호 안을 쉼표로 나눴어요', s: "';' expected",
    easy: 'for 괄호 안의 세 부분은 세미콜론(;)으로 나눠야 하는데 쉼표(,)로 나눴어요.',
    why: 'for (시작; 조건; 바꾸기) 처럼 세 부분 사이에는 꼭 ; 가 들어가요. 함수 인자처럼 쉼표로 쓰기 쉬워요. 쉼표를 쓰면 세 부분이 한 덩어리로 읽혀서 「; 가 와야 해요」 오류가 나요.',
    bad: 'int i;\nfor (i = 1, i <= 3, i++) {\n  printf("%d\\n", i);\n}',
    err: "';' expected",
    good: 'int i;\nfor (i = 1; i <= 3; i++) {\n  printf("%d\\n", i);\n}',
    out: '1\n2\n3', see: ['t-for', 't-loop', 'e-semi-last'], unit: 'u4'
  },
  {
    id: 'e-struct-semi', cat: '문법', k: '구조체 } 뒤에 세미콜론이 빠졌어요', s: "';' expected",
    easy: '구조체를 만드는 struct { … } 의 닫는 중괄호 뒤에는 세미콜론(;)이 꼭 있어야 해요.',
    why: 'if·for·함수의 } 뒤에는 ; 를 안 쓰지만, struct 를 정의하는 } 뒤에는 ; 를 써야 해요. 이걸 빼먹으면 다음 줄의 int main() 에서 「; 가 와야 해요」 하고 멈춰요.',
    bad: '#include <stdio.h>\nstruct Student {\n  int score;\n}\nint main() {\n  struct Student s;\n  s.score = 90;\n  printf("%d\\n", s.score);\n  return 0;\n}',
    err: "';' expected",
    good: '#include <stdio.h>\nstruct Student {\n  int score;\n};\nint main() {\n  struct Student s;\n  s.score = 90;\n  printf("%d\\n", s.score);\n  return 0;\n}',
    out: '90', see: ['t-syntaxerr', 'e-semi-last', 'e-member'], unit: 'u11'
  },
  {
    id: 'e-quote', cat: '문법', k: '큰따옴표를 안 닫았어요', s: "illegal character '\\'",
    match: "illegal character '.'",
    easy: '글자를 여는 큰따옴표(")는 있는데 닫는 큰따옴표가 없어요.',
    why: '닫는 " 가 없으면 C 는 다음 줄까지 글자인지 코드인지 헷갈려요. 그러다 따옴표 밖에 놓인 \\ 같은 글자를 만나면 「쓸 수 없는 글자」라고 멈춰요. 여는 " 와 닫는 " 의 짝을 세어 보세요.',
    bad: 'printf("안녕\\n);\nprintf("끝\\n");',
    err: 'illegal character',
    good: 'printf("안녕\\n");\nprintf("끝\\n");',
    out: '안녕\n끝', see: ['t-str', 't-syntaxerr'], unit: 'u1'
  },
  {
    id: 'e-brace', cat: '문법', k: "'}' expected: 중괄호를 안 닫았어요", s: "'}' expected",
    match: "'}' expected",
    easy: '여는 중괄호 { 는 있는데 짝이 되는 닫는 중괄호 } 가 없어요.',
    why: 'if·for·함수의 묶음은 { 로 열고 } 로 닫아요. 묶음 안에 묶음이 겹치면 } 를 하나 빼먹기 쉬워요. 들여쓰기를 맞춰 두면 { 와 } 의 짝이 눈에 잘 보여요.',
    bad: 'int i;\nfor (i = 1; i <= 3; i++) {\n  printf("%d\\n", i);',
    err: "'}' expected",
    good: 'int i;\nfor (i = 1; i <= 3; i++) {\n  printf("%d\\n", i);\n}',
    out: '1\n2\n3', see: ['t-block', 't-syntaxerr'], unit: 'u4'
  },
  {
    id: 'e-else', cat: '문법', k: 'else 앞에 짝이 되는 if 가 없어요', s: "'}' expected",
    easy: 'if 와 else 사이에 문장이 둘 이상 있는데 중괄호 { } 로 묶지 않아서, else 의 짝 if 가 끊겼어요.',
    why: '중괄호 없는 if 는 바로 다음 한 문장만 자기 것으로 가져요. 두 번째 문장부터는 if 밖이라서 그 뒤의 else 는 짝이 없어져요. 문장이 둘 이상이면 꼭 { } 로 묶으세요.',
    bad: 'int score = 85, pass = 0;\nif (score >= 80)\n  printf("합격\\n");\n  pass = pass + 1;\nelse\n  printf("재도전\\n");',
    err: "'}' expected",
    good: 'int score = 85, pass = 0;\nif (score >= 80) {\n  printf("합격\\n");\n  pass = pass + 1;\n} else {\n  printf("재도전\\n");\n}',
    out: '합격', see: ['t-if', 't-block', 'e-brace'], unit: 'u3'
  },
  {
    id: 'e-paren', cat: '문법', k: "')' expected: 괄호를 안 닫았어요", s: "')' expected",
    match: "'\\)' expected",
    easy: '여는 괄호 ( 는 있는데 짝이 되는 닫는 괄호 ) 가 없어요.',
    why: 'if (조건) 이나 printf( … ) 처럼 괄호는 꼭 짝이 맞아야 해요. 조건 안에 괄호를 또 쓰면 마지막 ) 를 빼먹기 쉬워요.',
    bad: 'int age = 15;\nif (age >= 13 {\n  printf("청소년\\n");\n}',
    err: "')' expected",
    good: 'int age = 15;\nif (age >= 13) {\n  printf("청소년\\n");\n}',
    out: '청소년', see: ['t-if', 't-syntaxerr'], unit: 'u3'
  },
  {
    id: 'e-if-paren', cat: '문법', k: "'(' expected: if 조건에 괄호가 없어요", s: "'(' expected",
    match: "'\\(' expected",
    easy: 'C 에서는 if·while 의 조건을 꼭 괄호 ( ) 로 감싸야 해요.',
    why: 'Python 은 if age >= 13: 처럼 괄호 없이 써도 되지만, C 는 if (age >= 13) 처럼 괄호가 꼭 있어야 해요. 다른 언어를 배운 뒤 C 를 쓰면 자주 빼먹어요.',
    bad: 'int age = 15;\nif age >= 13 {\n  printf("청소년\\n");\n}',
    err: "'(' expected",
    good: 'int age = 15;\nif (age >= 13) {\n  printf("청소년\\n");\n}',
    out: '청소년', see: ['t-if', 't-while', 't-syntaxerr'], unit: 'u3'
  },
  {
    id: 'e-charquote', cat: '문법', k: '글자 여러 개를 작은따옴표로 감쌌어요', s: 'expected "\'"',
    match: 'expected "\'"',
    easy: '작은따옴표(\')는 글자 딱 하나에만 써요. 여러 글자(문자열)는 큰따옴표(")로 감싸야 해요.',
    why: "C 에서 'A' 는 글자 하나(char), \"Hello\" 는 글자 여러 개(문자열)예요. 'Hello' 처럼 작은따옴표 안에 여러 글자를 넣으면 「글자 하나 다음에 ' 가 와야 해요」 하고 멈춰요.",
    bad: "printf('Hello\\n');",
    err: 'expected "\'"',
    good: 'printf("Hello\\n");',
    out: 'Hello', see: ['t-str', 't-type', 'e-str-to-char'], unit: 'u7'
  },
  {
    id: 'e-badname', cat: '문법', k: '숫자로 시작하는 이름을 썼어요', s: 'identifier expected',
    match: 'identifier expected',
    easy: '변수 이름은 숫자로 시작할 수 없어요. 1st 같은 이름은 쓸 수 없어요.',
    why: '이름(식별자)은 영어 글자나 _ 로 시작하고, 그 뒤에만 숫자를 쓸 수 있어요. 1st 대신 first 나 score1 처럼 지으세요. 빈칸이나 - 도 이름에 넣을 수 없어요.',
    bad: 'int 1st = 90;\nprintf("%d\\n", 1st);',
    err: 'identifier expected',
    good: 'int first = 90;\nprintf("%d\\n", first);',
    out: '90', see: ['t-variable', 't-syntaxerr'], unit: 'u2'
  },
  {
    id: 'e-and', cat: '문법', k: '「그리고」를 and 로 썼어요', s: 'identifier not expected here',
    easy: 'C 에서 「그리고」는 and 가 아니라 && 로 써요. 「또는」은 || 예요.',
    why: 'Python 은 and·or 를 쓰지만 C 는 기호 && 와 || 를 써요. C 는 and 를 모르는 이름으로 보고 「여기 올 수 없는 이름」이라며 멈춰요.',
    bad: 'int age = 15;\nif (age >= 13 and age <= 18) {\n  printf("청소년\\n");\n}',
    err: 'identifier not expected here',
    good: 'int age = 15;\nif (age >= 13 && age <= 18) {\n  printf("청소년\\n");\n}',
    out: '청소년', see: ['t-logic', 't-if', 't-compare'], unit: 'u3'
  },

  // ── 이름 ──
  {
    id: 'e-undecl', cat: '이름', k: '선언하지 않은 이름이에요', s: "'…' is undefined",
    match: "' is undefined",
    easy: 'C 가 모르는 이름을 썼어요. 대부분 철자가 틀렸거나, int 로 만들지(선언하지) 않은 변수예요.',
    why: 'C 는 변수를 쓰기 전에 int total; 처럼 종류와 이름을 먼저 알려 줘야(선언) 해요. total 을 totl 로 쓰는 것처럼 한 글자만 달라도 다른 이름이에요. 오류에 나온 이름을 위에서 만든 이름과 비교해 보세요. gcc 에서는 「\'totl\' undeclared」처럼 나와요.',
    bad: 'int total = 10;\nprintf("%d\\n", totl);',
    err: "'totl' is undefined",
    good: 'int total = 10;\nprintf("%d\\n", total);',
    out: '10', see: ['t-variable', 't-case', 't-type'], unit: 'u2'
  },
  {
    id: 'e-printf-typo', cat: '이름', k: 'printf 철자가 틀렸어요', s: "'prinf' is undefined",
    match: "'(prinf|pritnf|printff|prnitf|prntf|pirntf|print|Printf|PRINTF|scnaf|sacnf|scan)' is undefined",
    easy: '화면에 보여 주는 printf 의 철자를 틀려서, C 가 그런 함수를 몰라요.',
    why: 'printf 는 print(보여 주다) + f(형식, format)예요. print 만 쓰거나 글자 순서를 바꾸거나 첫 글자를 대문자로 쓰면 다른 이름이 돼요. C 는 대문자·소문자도 다르게 봐요.',
    bad: 'prinf("안녕\\n");',
    err: "'prinf' is undefined",
    good: 'printf("안녕\\n");',
    out: '안녕', see: ['t-output', 't-case', 't-function'], unit: 'u1'
  },
  {
    id: 'e-no-stdio', cat: '이름', k: '#include <stdio.h> 를 빠뜨렸어요', s: "'printf' is undefined",
    match: "'(printf|scanf|puts|putchar|getchar)' is undefined",
    easy: 'printf·scanf 를 쓰려면 맨 위에 #include <stdio.h> 를 꼭 써야 해요.',
    why: 'printf 와 scanf 는 stdio.h 라는 도구 상자(헤더 파일)에 들어 있어요. 맨 위에서 이 상자를 열어 두지 않으면 C 는 printf 가 무엇인지 몰라요.',
    bad: 'int main() {\n  printf("안녕\\n");\n  return 0;\n}',
    err: "'printf' is undefined",
    good: '#include <stdio.h>\nint main() {\n  printf("안녕\\n");\n  return 0;\n}',
    out: '안녕', see: ['t-output', 't-function', 't-program'], unit: 'u1'
  },
  {
    id: 'e-no-string', cat: '이름', k: '#include <string.h> 를 빠뜨렸어요', s: "'strlen' is undefined",
    match: "'(strlen|strcmp|strcpy|strcat|strncpy|strchr|strstr)' is undefined",
    easy: 'strlen·strcmp·strcpy 같은 문자열 함수를 쓰려면 맨 위에 #include <string.h> 를 써야 해요.',
    why: '글자 다루는 함수들은 string.h 라는 도구 상자에 들어 있어요. stdio.h 만 열어 두면 printf 는 되지만 strlen 은 몰라요. 쓰는 함수마다 어느 상자에 있는지 맞춰 열어 두세요.',
    bad: '#include <stdio.h>\nint main() {\n  char word[] = "apple";\n  printf("%d\\n", strlen(word));\n  return 0;\n}',
    err: "'strlen' is undefined",
    good: '#include <stdio.h>\n#include <string.h>\nint main() {\n  char word[] = "apple";\n  printf("%d\\n", strlen(word));\n  return 0;\n}',
    out: '5', see: ['t-str', 't-function', 'e-no-stdio'], unit: 'u7'
  },
  {
    id: 'e-no-math', cat: '이름', k: '#include <math.h> 를 빠뜨렸어요', s: "'sqrt' is undefined",
    match: "'(sqrt|pow|fabs|floor|ceil|round|sin|cos|tan|log|exp)' is undefined",
    easy: 'sqrt(제곱근)·pow(거듭제곱) 같은 수학 함수를 쓰려면 맨 위에 #include <math.h> 를 써야 해요.',
    why: '수학 함수들은 math.h 라는 도구 상자에 들어 있어요. 이 상자를 열지 않으면 C 는 sqrt 를 몰라요. 이런 함수의 결과는 실수라서 %f 로 보여 줘요.',
    bad: 'printf("%.1f\\n", sqrt(16.0));',
    err: "'sqrt' is undefined",
    good: '#include <stdio.h>\n#include <math.h>\nint main() {\n  printf("%.1f\\n", sqrt(16.0));\n  return 0;\n}',
    out: '4.0', see: ['t-function', 't-arith', 'e-no-stdio'], unit: 'u6'
  },
  {
    id: 'e-no-stdlib', cat: '이름', k: '#include <stdlib.h> 를 빠뜨렸어요', s: "'abs' is undefined",
    match: "'(abs|rand|srand|atoi|exit|malloc|free)' is undefined",
    easy: 'abs(절댓값)·rand(무작위 수) 같은 함수를 쓰려면 맨 위에 #include <stdlib.h> 를 써야 해요.',
    why: 'abs 와 rand 는 수학 함수처럼 보여도 math.h 가 아니라 stdlib.h 라는 도구 상자에 들어 있어요. 헷갈리면 함수 이름과 상자 이름을 짝으로 외워 두세요.',
    bad: 'printf("%d\\n", abs(-5));',
    err: "'abs' is undefined",
    good: '#include <stdio.h>\n#include <stdlib.h>\nint main() {\n  printf("%d\\n", abs(-5));\n  return 0;\n}',
    out: '5', see: ['t-function', 'e-no-math'], unit: 'u6'
  },
  {
    id: 'e-redecl', cat: '이름', k: '같은 이름을 두 번 선언했어요', s: "'…' is already defined",
    match: "' is already defined",
    easy: '이미 만든 변수를 int 를 붙여 한 번 더 만들었어요.',
    why: 'int total = 0; 으로 한 번 만든 상자는 그 뒤로는 total = 10; 처럼 이름만 써서 값을 바꿔요. 앞에 int 를 또 붙이면 「같은 이름의 상자를 또 만들라고?」 하고 멈춰요. 함수나 main 을 두 번 만들어도 같은 오류가 나요.',
    bad: 'int total = 0;\nint total = 10;\nprintf("%d\\n", total);',
    err: "'total' is already defined",
    good: 'int total = 0;\ntotal = 10;\nprintf("%d\\n", total);',
    out: '10', see: ['t-variable', 't-assign'], unit: 'u2'
  },
  {
    id: 'e-func-inside', cat: '이름', k: '함수 안에 함수를 만들었어요', s: 'nested function definitions are not allowed',
    match: 'nested function definitions are not allowed',
    easy: '새 함수를 main 함수 { } 안쪽에서 만들었어요. 함수는 main 바깥에 따로 만들어야 해요.',
    why: 'C 에서 함수끼리는 나란히 놓여요. 함수를 만드는 코드는 main 위(또는 아래)의 바깥에 두고, main 안에서는 이름을 불러 쓰기만 해요. main 의 } 를 어디서 닫았는지 확인하세요.',
    bad: 'int twice(int x) {\n  return x * 2;\n}\nprintf("%d\\n", twice(4));',
    err: 'nested function definitions are not allowed',
    good: '#include <stdio.h>\nint twice(int x) {\n  return x * 2;\n}\nint main() {\n  printf("%d\\n", twice(4));\n  return 0;\n}',
    out: '8', see: ['t-function', 't-block'], unit: 'u6'
  },
  {
    id: 'e-vla', cat: '이름', k: '배열 칸 수에 변수를 썼어요', s: "'n' is undefined",
    easy: '이 사이트의 C 실행기에서는 int a[n] 처럼 배열의 칸 수를 변수로 정할 수 없어요.',
    why: '배열은 처음 만들 때 칸 수가 정해져 있어야 해요. 최근 C(gcc)는 변수로 칸 수를 정하는 것을 허락하지만, 이 사이트의 실행기(picoc)는 못 해서 「n 을 모른다」는 엉뚱한 오류가 나요. int a[3] 처럼 수를 직접 쓰고, 넉넉하게 만든 뒤 n 칸만 쓰세요.',
    bad: 'int n = 3;\nint a[n];\na[0] = 7;\nprintf("%d\\n", a[0]);',
    err: "'n' is undefined",
    good: 'int n = 3;\nint a[10];\na[0] = 7;\nprintf("%d\\n", a[0]);',
    out: '7', see: ['t-index', 't-variable'], unit: 'u5'
  },
  {
    id: 'e-callvar', cat: '이름', k: '곱하기 기호(*)를 빼먹었어요', s: 'int is not a function',
    match: 'is not a function',
    easy: '수나 변수 바로 뒤에 괄호를 붙여서, C 가 그것을 함수처럼 부르려 했어요.',
    why: '수학에서는 2(x+1) 처럼 곱하기를 생략하지만 C 는 * 를 꼭 써야 해요. 괄호 앞에 이름이 붙으면 C 는 「함수를 부르는구나」 하고 읽어요. 변수 이름을 함수 이름과 똑같이 지었을 때도 이 오류가 나요.',
    bad: 'int x = 3;\nint y = x(x + 1);\nprintf("%d\\n", y);',
    err: 'is not a function',
    good: 'int x = 3;\nint y = x * (x + 1);\nprintf("%d\\n", y);',
    out: '12', see: ['t-arith', 't-function'], unit: 'u2'
  },

  // ── 값의 종류 ──
  {
    id: 'e-str-to-char', cat: '값의 종류', k: 'char 상자에 큰따옴표 글자를 넣었어요', s: "can't assign char from char*",
    match: "can't assign char from char\\*",
    easy: 'char 는 글자 한 개짜리 상자라서 작은따옴표(\'A\')로 넣어야 해요. 큰따옴표("A")는 문자열이에요.',
    why: '"A" 는 글자 A 와 끝 표시가 함께 든 문자열(char*)이에요. char 상자에는 \'A\' 처럼 작은따옴표 글자 하나만 들어가요. 여러 글자를 담으려면 char name[10] 같은 배열을 쓰세요.',
    bad: 'char grade = "A";\nprintf("%c\\n", grade);',
    err: "can't assign char from char*",
    good: "char grade = 'A';\nprintf(\"%c\\n\", grade);",
    out: 'A', see: ['t-type', 't-str', 'e-charquote'], unit: 'u7'
  },
  {
    id: 'e-arg-type', cat: '값의 종류', k: 'printf 에 형식 글자 없이 수를 넣었어요', s: "can't set char* from int in argument 1",
    match: "can't set char\\* from .+ in argument",
    easy: 'printf 의 첫 번째 칸에는 따옴표 글자가 와야 하는데, 수(변수)를 바로 넣었어요.',
    why: 'printf 는 첫 칸에 "%d\\n" 같은 형식 글자를 받고, 그 안의 %d 자리에 뒤의 값을 끼워 넣어요. printf(score) 처럼 수만 넣으면 형식 글자가 없어서 멈춰요. strlen(수) 처럼 글자를 받는 함수에 수를 넣어도 같은 오류가 나요.',
    bad: 'int score = 90;\nprintf(score);',
    err: "can't set char* from",
    good: 'int score = 90;\nprintf("%d\\n", score);',
    out: '90', see: ['t-output', 't-arg', 't-type'], unit: 'u1'
  },
  {
    id: 'e-mod-double', cat: '값의 종류', k: '실수에 나머지(%)를 썼어요', s: 'invalid operation',
    match: 'invalid operation',
    easy: '나눈 나머지를 구하는 % 는 정수끼리만 쓸 수 있어요. double(실수)에는 못 써요.',
    why: '% 는 「몫을 정수로 구하고 남은 것」이라 정수끼리만 뜻이 있어요. 실수라면 (int) 로 정수로 바꾼 뒤 쓰세요. 문자열끼리 == 로 비교하거나 구조체끼리 == 로 비교해도 이 실행기에서는 같은 오류가 나요.',
    bad: 'double x = 7.5;\nprintf("%d\\n", x % 2);',
    err: 'invalid operation',
    good: 'double x = 7.5;\nprintf("%d\\n", (int)x % 2);',
    out: '1', see: ['t-mod', 't-type', 't-arith'], unit: 'u2'
  },
  {
    id: 'e-switch-str', cat: '값의 종류', k: 'switch 에 문자열을 넣었어요', s: 'integer value expected instead of char[…]',
    match: 'integer value expected instead of',
    easy: 'switch 는 정수나 글자 하나(char)로만 나눌 수 있어요. 문자열로는 못 나눠요.',
    why: 'switch 는 case 1: case \'a\': 처럼 하나의 수와 같은지 보는 기능이에요. "라면" 같은 문자열은 수 하나가 아니라서 못 써요. 문자열은 if 와 strcmp 로 하나씩 비교하세요.',
    bad: 'char menu[] = "ramen";\nswitch (menu) {\n  case 1: printf("3000원\\n"); break;\n}',
    err: 'integer value expected instead of',
    good: 'char menu[] = "ramen";\nif (strcmp(menu, "ramen") == 0) {\n  printf("3000원\\n");\n}',
    out: '3000원', see: ['t-case', 't-str', 't-compare', 'o-strcmp-zero'], unit: 'u7'
  },
  {
    id: 'e-dot', cat: '값의 종류', k: '구조체가 아닌 변수에 점(.)을 붙였어요', s: "can't use '.' on something that's not a struct",
    match: "can't use '\\.' on something that's not a struct",
    easy: '변수.이름 처럼 점을 붙이는 건 구조체 변수에만 할 수 있는데, 보통 int 변수에 붙였어요.',
    why: 'student.score 처럼 점 뒤의 칸을 꺼내려면 그 변수가 struct 로 만든 구조체여야 해요. int student; 로 만들어 놓고 점을 쓰면 「이건 그냥 int 예요」 하고 멈춰요. 변수를 struct 종류로 만들었는지 보세요.',
    bad: '#include <stdio.h>\nstruct Student { int score; };\nint main() {\n  int s;\n  s.score = 90;\n  printf("%d\\n", s.score);\n  return 0;\n}',
    err: "can't use '.' on something that's not a struct",
    good: '#include <stdio.h>\nstruct Student { int score; };\nint main() {\n  struct Student s;\n  s.score = 90;\n  printf("%d\\n", s.score);\n  return 0;\n}',
    out: '90', see: ['t-type', 't-variable', 'e-member'], unit: 'u11'
  },
  {
    id: 'e-member', cat: '값의 종류', k: '구조체에 없는 칸 이름을 썼어요', s: "doesn't have a member called '…'",
    match: "doesn't have a member called",
    easy: '구조체에 만들어 두지 않은 칸(멤버) 이름을 점 뒤에 썼어요. 대부분 철자가 틀렸어요.',
    why: 'struct 안에 적어 둔 이름만 점 뒤에 쓸 수 있어요. score 를 scor 나 Score 로 쓰면 다른 이름이에요. 오류에 나온 이름을 struct { … } 안의 이름과 한 글자씩 비교해 보세요.',
    bad: '#include <stdio.h>\nstruct Student { int score; };\nint main() {\n  struct Student s;\n  s.scor = 90;\n  printf("%d\\n", s.score);\n  return 0;\n}',
    err: "doesn't have a member called 'scor'",
    good: '#include <stdio.h>\nstruct Student { int score; };\nint main() {\n  struct Student s;\n  s.score = 90;\n  printf("%d\\n", s.score);\n  return 0;\n}',
    out: '90', see: ['t-variable', 't-case', 'e-dot'], unit: 'u11'
  },
  {
    id: 'e-not-array', cat: '값의 종류', k: '배열이 아닌 변수에 [ ] 를 붙였어요', s: 'this int is not an array',
    match: 'is not an array',
    easy: '[번호] 로 칸을 꺼내는 건 배열에만 되는데, 값 하나짜리 변수에 썼어요.',
    why: 'int score; 는 값 하나만 담는 상자라 칸 번호가 없어요. 여러 값을 담으려면 int scores[3]; 처럼 [칸 수] 를 붙여 배열로 만들어야 해요. 배열 이름과 보통 변수 이름이 비슷하면 헷갈리기 쉬워요.',
    bad: 'int score = 90;\nprintf("%d\\n", score[0]);',
    err: 'is not an array',
    good: 'int scores[3] = {90, 80, 70};\nprintf("%d\\n", scores[0]);',
    out: '90', see: ['t-index', 't-variable'], unit: 'u5'
  },
  {
    id: 'e-assign-to', cat: '값의 종류', k: '= 왼쪽에 계산식을 썼어요', s: "can't assign to this",
    match: "can't assign to this",
    easy: '= 의 왼쪽에는 값을 넣을 상자(변수) 이름 하나만 와야 하는데, 계산식을 썼어요.',
    why: 'C 의 = 는 수학의 등호가 아니라 「오른쪽 값을 왼쪽 상자에 넣어라」예요. x + 2 = 10 처럼 쓰면 넣을 상자가 없어요. x 를 구하려면 x = 10 - 2; 처럼 식을 바꿔 변수만 왼쪽에 두세요.',
    bad: 'int x;\nx + 2 = 10;\nprintf("%d\\n", x);',
    err: "can't assign to this",
    good: 'int x;\nx = 10 - 2;\nprintf("%d\\n", x);',
    out: '8', see: ['t-assign', 't-variable'], unit: 'u2'
  },

  // ── 함수 ──
  {
    id: 'e-arg-few', cat: '함수', k: '함수에 줄 값이 모자라요', s: "not enough arguments to '…'",
    match: 'not enough arguments to',
    easy: '함수가 받기로 한 값(매개변수)보다 적은 수의 값을 넣고 불렀어요.',
    why: 'int area(int w, int h) 처럼 두 값을 받기로 했으면 area(3, 4) 처럼 두 값을 모두 넣어야 해요. printf() 처럼 형식 글자 없이 불러도 같은 오류가 나요.',
    bad: '#include <stdio.h>\nint area(int w, int h) {\n  return w * h;\n}\nint main() {\n  printf("%d\\n", area(3));\n  return 0;\n}',
    err: "not enough arguments to 'area'",
    good: '#include <stdio.h>\nint area(int w, int h) {\n  return w * h;\n}\nint main() {\n  printf("%d\\n", area(3, 4));\n  return 0;\n}',
    out: '12', see: ['t-param', 't-arg', 't-function'], unit: 'u6'
  },
  {
    id: 'e-arg-many', cat: '함수', k: '함수에 값을 너무 많이 줬어요', s: 'too many arguments to …()',
    match: 'too many arguments to',
    easy: '함수가 받기로 한 값(매개변수)보다 많은 값을 넣고 불렀어요.',
    why: '함수를 부를 때 넣는 값의 수는 함수를 만든 줄의 괄호 안 매개변수 수와 같아야 해요. 함수를 고쳐 매개변수를 줄였는데 부르는 곳은 그대로 두었을 때 자주 생겨요.',
    bad: '#include <stdio.h>\nint area(int w, int h) {\n  return w * h;\n}\nint main() {\n  printf("%d\\n", area(3, 4, 5));\n  return 0;\n}',
    err: 'too many arguments to area()',
    good: '#include <stdio.h>\nint area(int w, int h) {\n  return w * h;\n}\nint main() {\n  printf("%d\\n", area(3, 4));\n  return 0;\n}',
    out: '12', see: ['t-param', 't-arg', 't-function'], unit: 'u6'
  },
  {
    id: 'e-void-return', cat: '함수', k: 'void 함수에서 값을 돌려주려 했어요', s: 'value in return from a void function',
    match: 'value in return from a void function',
    easy: 'void 는 「돌려줄 값이 없어요」라는 뜻인데, 그 함수 안에서 return 값; 을 썼어요.',
    why: '함수 이름 앞의 종류가 돌려줄 값의 종류예요. 값을 돌려주려면 void 대신 int 나 double 을 쓰세요. 값을 돌려줄 필요가 없으면 return; 만 쓰거나 return 을 빼세요.',
    bad: '#include <stdio.h>\nvoid twice(int x) {\n  return x * 2;\n}\nint main() {\n  printf("%d\\n", twice(4));\n  return 0;\n}',
    err: 'value in return from a void function',
    good: '#include <stdio.h>\nint twice(int x) {\n  return x * 2;\n}\nint main() {\n  printf("%d\\n", twice(4));\n  return 0;\n}',
    out: '8', see: ['t-return', 't-function', 't-type'], unit: 'u6'
  },
  {
    id: 'e-no-return-value', cat: '함수', k: '어떤 길에서는 돌려줄 값이 없어요', s: 'no value returned from a function returning int',
    match: 'no value returned from a function returning',
    easy: 'int 를 돌려주기로 한 함수가 return 을 만나지 못하고 끝까지 와 버렸어요.',
    why: 'if 안에만 return 이 있으면, 조건이 거짓일 때는 돌려줄 값 없이 함수가 끝나요. 모든 길의 끝에 return 이 있는지 확인하세요. gcc 는 이걸 오류 없이 넘어가서 엉뚱한 값이 나오기도 해요.',
    bad: '#include <stdio.h>\nint isPass(int score) {\n  if (score >= 60) return 1;\n}\nint main() {\n  printf("%d\\n", isPass(45));\n  return 0;\n}',
    err: 'no value returned from a function returning int',
    good: '#include <stdio.h>\nint isPass(int score) {\n  if (score >= 60) return 1;\n  return 0;\n}\nint main() {\n  printf("%d\\n", isPass(45));\n  return 0;\n}',
    out: '0', see: ['t-return', 't-if', 't-function'], unit: 'u6'
  },
  {
    id: 'e-recursion', cat: '함수', k: '재귀가 끝나지 않아요(out of memory)', s: 'out of memory',
    match: 'out of memory',
    easy: '함수가 자기 자신을 끝없이 부르다가 기억 공간(메모리)이 바닥났어요.',
    why: '재귀 함수에는 「여기서 멈춰」 하는 끝 조건(if (n <= 1) return 1; 같은 것)이 꼭 있어야 해요. 끝 조건이 없거나 n 이 끝 조건 쪽으로 줄지 않으면 생겨요. gcc 로 만든 프로그램은 「Segmentation fault」로 멈춰요.',
    bad: '#include <stdio.h>\nint sum(int n) {\n  return n + sum(n - 1);\n}\nint main() {\n  printf("%d\\n", sum(4));\n  return 0;\n}',
    err: 'out of memory',
    good: '#include <stdio.h>\nint sum(int n) {\n  if (n <= 0) return 0;\n  return n + sum(n - 1);\n}\nint main() {\n  printf("%d\\n", sum(4));\n  return 0;\n}',
    out: '10', see: ['t-recursion', 't-function', 't-return'], unit: 'u6'
  },

  // ── 계산 ──
  {
    id: 'e-div0', cat: '계산', k: '0으로 나눴어요(divide by zero)', s: 'divide by zero',
    match: 'divide by zero',
    easy: '어떤 수를 0으로 나누려 했어요. 수학에서도 0으로는 나눌 수 없어요.',
    why: '평균을 구할 때 개수가 0인데 합 / 개수 를 하면 생겨요. 나누기 전에 if (count > 0) 처럼 0인지 먼저 확인하세요. gcc 로 만든 프로그램은 「Floating point exception」으로 멈춰요.',
    bad: 'int sum = 0, count = 0;\nprintf("%d\\n", sum / count);',
    err: 'divide by zero',
    good: 'int sum = 0, count = 0;\nif (count > 0) {\n  printf("%d\\n", sum / count);\n} else {\n  printf("아직 점수가 없어요\\n");\n}',
    out: '아직 점수가 없어요', see: ['t-arith', 't-if', 't-runtimeerr'], unit: 'u2'
  },
  {
    id: 'e-mod0', cat: '계산', k: '0으로 나눈 나머지를 구했어요', s: 'remainder by zero',
    match: 'remainder by zero',
    easy: '% 의 오른쪽이 0이에요. 0으로 나눈 나머지는 구할 수 없어요.',
    why: 'n % k 에서 k 가 0이면 나눌 수가 없어요. 반복에서 k 를 0부터 시작하면 자주 생겨요. 배수·약수를 셀 때는 나누는 수를 1부터 시작하세요.',
    bad: 'int n = 12, k, count = 0;\nfor (k = 0; k <= 12; k++) {\n  if (n % k == 0) count++;\n}\nprintf("%d\\n", count);',
    err: 'remainder by zero',
    good: 'int n = 12, k, count = 0;\nfor (k = 1; k <= 12; k++) {\n  if (n % k == 0) count++;\n}\nprintf("%d\\n", count);',
    out: '6', see: ['t-mod', 't-for', 't-boundary'], unit: 'u4'
  },

  // ── 입력과 배열 ──
  {
    id: 'e-scanf-amp', cat: '입력', k: 'scanf 에서 & 를 빠뜨렸어요', s: 'non-pointer argument to scanf()',
    match: 'non-pointer argument to scanf',
    easy: 'scanf 로 값을 받을 변수 앞에는 & 를 붙여야 하는데 빠졌어요.',
    why: 'scanf 는 「입력한 값을 이 상자에 넣어 줘」 하고 상자의 위치(주소)를 받아야 해요. & 는 「이 변수의 위치」라는 뜻이에요. 문자열 배열(char name[20])만은 이름 자체가 위치라서 & 를 안 붙여요. gcc 로 만든 프로그램은 오류 없이 멈춰 버리기도 해요.',
    bad: 'int age;\nscanf("%d", age);\nprintf("내년에 %d살\\n", age + 1);',
    err: 'non-pointer argument to scanf()',
    good: 'int age;\nscanf("%d", &age);\nprintf("내년에 %d살\\n", age + 1);',
    out: '내년에 16살', stdin: ['15'], see: ['t-input', 't-variable'], unit: 'u2'
  },
  {
    id: 'e-arr-too-many', cat: '배열', k: '배열 칸 수보다 값을 많이 넣었어요', s: 'too many array elements',
    match: 'too many array elements',
    easy: '배열을 만들 때 정한 칸 수보다 { } 안의 값이 더 많아요.',
    why: 'int t[3] 은 칸이 3개뿐이라 값을 4개 넣을 수 없어요. 칸 수를 늘리거나, int t[] = {…} 처럼 칸 수를 비워 두면 값의 개수만큼 저절로 만들어져요.',
    bad: 'int t[3] = {20, 22, 25, 23};\nprintf("%d\\n", t[3]);',
    err: 'too many array elements',
    good: 'int t[4] = {20, 22, 25, 23};\nprintf("%d\\n", t[3]);',
    out: '23', see: ['t-index', 't-boundary'], unit: 'u5'
  },

  // ── 실행 ──
  {
    id: 'e-infinite', cat: '실행', k: '실행을 멈췄어요: 반복이 끝나지 않아요', s: 'KeyboardInterrupt',
    match: '^KeyboardInterrupt',
    norun: '끝없이 도는 코드라 진짜로 돌리면 끝나지 않아요. 화면에서는 중지 단추를 눌러야 멈춰요.',
    easy: 'while 반복이 끝나지 않아서 중지 단추로 멈췄어요.',
    why: 'while 조건이 언젠가 거짓이 되어야 반복이 끝나요. 반복 안에서 i++ 처럼 값을 바꾸는 줄을 빼먹으면 조건이 영원히 참이라 끝없이 돌아요. for 의 세 번째 칸을 비워도 같아요.',
    bad: 'int i = 1;\nwhile (i <= 3) {\n  printf("%d\\n", i);\n}',
    err: 'KeyboardInterrupt',
    good: 'int i = 1;\nwhile (i <= 3) {\n  printf("%d\\n", i);\n  i++;\n}',
    out: '1\n2\n3', see: ['t-while', 't-infinite', 't-loop'], unit: 'u4'
  }
];

export const odd = [
  {
    id: 'o-intdiv', cat: '수', k: '7 / 2 가 3.5 가 아니라 3 이에요', s: '정수 / 정수 → 정수',
    easy: '7 을 2로 나눴는데 3.5 가 아니라 3 이 나와요.',
    why: 'C 에서 정수끼리 나누면 몫(정수 부분)만 남기고 소수 부분은 버려요. 소수점 아래까지 구하려면 7 / 2.0 처럼 한쪽을 실수로 쓰고 %f 로 보여 주세요.',
    bad: 'printf("%d\\n", 7 / 2);',
    badOut: '3',
    good: 'printf("%.1f\\n", 7 / 2.0);',
    out: '3.5', see: ['t-arith', 't-type'], unit: 'u1'
  },
  {
    id: 'o-avg-int', cat: '수', k: 'double 에 담았는데도 평균이 3.0 이에요', s: 'double avg = sum / n',
    easy: '합 7, 개수 2 로 평균을 구해 double 에 담았는데 3.5 가 아니라 3.0 이에요.',
    why: 'sum / n 은 정수끼리 나누기라서 이미 3 이 된 다음에 double 상자에 들어가요. 상자가 실수여도 늦어요. (double)sum / n 처럼 나누기 전에 실수로 바꾸세요.',
    bad: 'int sum = 7, n = 2;\ndouble avg = sum / n;\nprintf("%.1f\\n", avg);',
    badOut: '3.0',
    good: 'int sum = 7, n = 2;\ndouble avg = (double)sum / n;\nprintf("%.1f\\n", avg);',
    out: '3.5', see: ['t-arith', 't-type', 'o-intdiv'], unit: 'u2'
  },
  {
    id: 'o-percent', cat: '수', k: '백분율이 0 % 로 나와요', s: '3 / 4 * 100 → 0',
    easy: '4문제 중 3문제를 맞혔는데 정답률이 75 가 아니라 0 이에요.',
    why: '3 / 4 를 먼저 계산하면 정수 나누기라 0 이 되고, 0 * 100 도 0 이에요. 곱하기를 먼저 해서 3 * 100 / 4 로 쓰거나, 실수로 바꿔 계산하세요.',
    bad: 'int right = 3, total = 4;\nprintf("%d\\n", right / total * 100);',
    badOut: '0',
    good: 'int right = 3, total = 4;\nprintf("%d\\n", right * 100 / total);',
    out: '75', see: ['t-arith', 'o-intdiv'], unit: 'u2'
  },
  {
    id: 'o-overflow', cat: '수', k: '1을 더했더니 음수가 됐어요(넘침)', s: '32767 + 1 → -32768',
    easy: '상자에 든 32767 에 1을 더했는데 32768 이 아니라 -32768 이 나와요.',
    why: '정수 상자는 담을 수 있는 크기가 정해져 있어요. short 는 32767 까지, int 는 약 21억까지예요. 넘치면 대개 시계 바늘이 한 바퀴 돌듯 가장 작은 수 쪽으로 넘어가요(오버플로). 다만 int 넘침은 C 가 결과를 약속하지 않으니 처음부터 피해야 해요. 큰 수를 다룰 때는 더 큰 상자(int, long long)를 쓰세요.',
    bad: 'short s = 32767;\ns = s + 1;\nprintf("%d\\n", s);',
    badOut: '-32768',
    good: 'int s = 32767;\ns = s + 1;\nprintf("%d\\n", s);',
    out: '32768', see: ['t-type', 't-boundary'], unit: 'u2'
  },
  {
    id: 'o-if-assign', cat: '조건', k: '조건이 늘 참이에요(= 와 ==)', s: 'if (score = 100)',
    easy: '50점인데 「만점!」이 나와요. 점수도 100으로 바뀌어 있어요.',
    why: 'if 안에 = 를 하나만 쓰면 비교가 아니라 「100 을 넣어라」(대입)가 돼요. 넣은 값 100 은 0이 아니라서 참으로 쳐요. 같은지 물을 때는 == 두 개를 쓰세요. C 는 이걸 오류로 알려 주지 않아서 더 조심해야 해요.',
    bad: 'int score = 50;\nif (score = 100) {\n  printf("만점! %d\\n", score);\n} else {\n  printf("%d점\\n", score);\n}',
    badOut: '만점! 100',
    good: 'int score = 50;\nif (score == 100) {\n  printf("만점! %d\\n", score);\n} else {\n  printf("%d점\\n", score);\n}',
    out: '50점', see: ['t-assign', 't-compare', 't-if'], unit: 'u3'
  },
  {
    id: 'o-if-semi', cat: '조건', k: '조건이 거짓인데도 실행돼요(if 뒤 ;)', s: 'if (…);',
    easy: '키가 120cm 라서 탈 수 없는데 「탈 수 있어요」가 나와요.',
    why: 'if (조건) 바로 뒤에 ; 를 붙이면 「조건이 참이면 아무것도 안 하기」로 끝나요. 그 아래 { } 묶음은 if 와 상관없이 늘 실행돼요. if (…) 뒤에는 ; 를 쓰지 마세요.',
    bad: 'int height = 120;\nif (height >= 140);\n{\n  printf("탈 수 있어요\\n");\n}',
    badOut: '탈 수 있어요',
    good: 'int height = 120;\nif (height >= 140)\n{\n  printf("탈 수 있어요\\n");\n}',
    out: '', see: ['t-if', 't-block', 't-logicerr'], unit: 'u3'
  },
  {
    id: 'o-for-semi', cat: '반복', k: '반복이 한 번만 돌아요(for 뒤 ;)', s: 'for (…);',
    easy: '0, 1, 2 를 보여 주려 했는데 3 하나만 나와요.',
    why: 'for (…) 바로 뒤에 ; 를 붙이면 「빈 문장」을 세 번 반복하고 끝나요. 반복이 끝난 뒤 i 는 3 이 되고, 아래 { } 묶음은 그때 한 번만 실행돼요. for (…) 뒤에는 ; 를 쓰지 마세요.',
    bad: 'int i;\nfor (i = 0; i < 3; i++);\n{\n  printf("%d\\n", i);\n}',
    badOut: '3',
    good: 'int i;\nfor (i = 0; i < 3; i++)\n{\n  printf("%d\\n", i);\n}',
    out: '0\n1\n2', see: ['t-for', 't-block', 't-loop'], unit: 'u4'
  },
  {
    id: 'o-boundary', cat: '반복', k: '끝 수까지 안 세요(< 와 <=)', s: 'i < 5 → 1~4',
    easy: '1부터 5까지 세려 했는데 4까지만 나와요.',
    why: 'i < 5 는 「5보다 작은 동안」이라 5 는 빠져요. 5까지 세려면 i <= 5 를 쓰세요. 반대로 배열을 돌 때는 칸 수가 n 이면 i < n 이 맞아요(번호가 0부터라서).',
    bad: 'int i;\nfor (i = 1; i < 5; i++) {\n  printf("%d\\n", i);\n}',
    badOut: '1\n2\n3\n4',
    good: 'int i;\nfor (i = 1; i <= 5; i++) {\n  printf("%d\\n", i);\n}',
    out: '1\n2\n3\n4\n5', see: ['t-boundary', 't-for', 't-compare'], unit: 'u4'
  },
  {
    id: 'o-sum-reset', cat: '반복', k: '합이 마지막 값만 나와요', s: 'sum = 0 이 반복 안에',
    easy: '1, 2, 3 을 모두 더하려 했는데 합이 3 으로 나와요.',
    why: 'sum = 0 이 반복 안에 있어서 돌 때마다 합 상자가 0으로 비워져요. 합 상자는 반복이 시작되기 전에 한 번만 0으로 만드세요. C 에서는 합 상자를 아예 0으로 만들지 않으면 엉뚱한 값부터 더해지니 꼭 = 0 을 쓰세요.',
    bad: 'int i, sum;\nfor (i = 1; i <= 3; i++) {\n  sum = 0;\n  sum = sum + i;\n}\nprintf("%d\\n", sum);',
    badOut: '3',
    good: 'int i, sum = 0;\nfor (i = 1; i <= 3; i++) {\n  sum = sum + i;\n}\nprintf("%d\\n", sum);',
    out: '6', see: ['t-accum', 't-loop', 't-block'], unit: 'u4'
  },
  {
    id: 'o-arr-zero', cat: '배열', k: '첫째 날 기온이 둘째 날 값이에요', s: '배열 번호는 0부터',
    easy: '첫째 날 기온(20)을 꺼내려고 t[1] 을 썼는데 22 가 나와요.',
    why: '배열의 칸 번호는 0부터 세요. 첫째 칸은 t[0], 둘째 칸은 t[1] 이에요. 칸이 3개면 마지막은 t[2] 이고, t[3] 은 없는 칸이라 C 는 오류 없이 엉뚱한 값을 줄 수 있어요.',
    bad: 'int t[3] = {20, 22, 25};\nprintf("%d\\n", t[1]);',
    badOut: '22',
    good: 'int t[3] = {20, 22, 25};\nprintf("%d\\n", t[0]);',
    out: '20', see: ['t-index', 't-boundary'], unit: 'u5'
  },
  {
    id: 'o-strcmp-zero', cat: '글자', k: '비밀번호가 맞는데 「틀려요」가 나와요(strcmp)', s: 'strcmp 는 같으면 0',
    easy: '비밀번호를 맞게 넣었는데 「틀려요」가 나와요.',
    why: 'strcmp(a, b) 는 두 글자가 같으면 0 을 돌려줘요. if 는 0 을 거짓으로 보니까 같을 때 오히려 else 로 가요. 같은지 볼 때는 strcmp(a, b) == 0 으로 쓰세요. 문자열은 == 로 바로 비교할 수 없어요.',
    bad: 'char pw[] = "1234";\nif (strcmp(pw, "1234")) {\n  printf("맞아요\\n");\n} else {\n  printf("틀려요\\n");\n}',
    badOut: '틀려요',
    good: 'char pw[] = "1234";\nif (strcmp(pw, "1234") == 0) {\n  printf("맞아요\\n");\n} else {\n  printf("틀려요\\n");\n}',
    out: '맞아요', see: ['t-str', 't-compare', 't-if'], unit: 'u7'
  },
  {
    id: 'o-char-num', cat: '글자', k: '글자 A 가 65 로 나와요', s: "%d 로 'A' → 65",
    easy: "글자 'A' 를 보여 주려 했는데 65 가 나와요.",
    why: 'char 상자에는 사실 글자의 번호(아스키 코드)가 들어 있어요. A 는 65, a 는 97 이에요. %d 로 보여 주면 번호가, %c 로 보여 주면 글자가 나와요.',
    bad: "char c = 'A';\nprintf(\"%d\\n\", c);",
    badOut: '65',
    good: "char c = 'A';\nprintf(\"%c\\n\", c);",
    out: 'A', see: ['t-type', 't-str', 't-output'], unit: 'u7'
  },
  {
    id: 'o-char-digit', cat: '글자', k: "'7' 에 1을 더했더니 56 이에요", s: "'7' + 1 → 56",
    easy: "글자 '7' 에 1을 더했는데 8 이 아니라 56 이 나와요.",
    why: "글자 '7' 의 번호(아스키 코드)는 55 라서 1을 더하면 56 이에요. 글자 숫자를 진짜 수로 바꾸려면 c - '0' 을 하세요('0' 의 번호가 48 이라 55 - 48 = 7).",
    bad: "char c = '7';\nprintf(\"%d\\n\", c + 1);",
    badOut: '56',
    good: "char c = '7';\nprintf(\"%d\\n\", c - '0' + 1);",
    out: '8', see: ['t-type', 't-str', 'o-char-num'], unit: 'u7'
  },
  {
    id: 'o-cast-trunc', cat: '수', k: '(int) 로 바꿨더니 2.7 이 2 예요', s: '(int)2.7 → 2',
    easy: '2.7 을 정수로 바꿨는데 반올림한 3 이 아니라 2 가 나와요.',
    why: '(int) 는 반올림하지 않고 소수 부분을 그냥 버려요. 양수를 반올림하려면 0.5 를 더한 뒤 (int) 로 바꾸세요.',
    bad: 'double x = 2.7;\nprintf("%d\\n", (int)x);',
    badOut: '2',
    good: 'double x = 2.7;\nprintf("%d\\n", (int)(x + 0.5));',
    out: '3', see: ['t-type', 't-arith'], unit: 'u2'
  },
  {
    id: 'o-round-2f', cat: '수', k: '%.2f 로 2.675 가 2.68 이 아니라 2.67 이에요', s: '%.2f 의 반올림',
    easy: '2.675 를 소수 둘째 자리까지 보여 줬는데 2.68 이 아니라 2.67 이 나와요.',
    why: '컴퓨터는 소수점 있는 수(실수)를 0과 1(이진법)로 저장해서 2.675 를 정확히 담지 못하고 2.67499999… 로 담아요. 그래서 반올림하면 2.67 이 돼요. 보여 줄 자릿수를 늘리거나, 돈처럼 정확해야 하면 정수(원 단위)로 계산하세요.',
    bad: 'double x = 2.675;\nprintf("%.2f\\n", x);',
    badOut: '2.67',
    good: 'double x = 2.675;\nprintf("%.3f\\n", x);',
    out: '2.675', see: ['t-type', 't-output'], unit: 'u2'
  },
  {
    id: 'o-inc-order', cat: '수', k: 'i++ 를 넣었는데 원래 값이 들어가요', s: 'a = i++ 와 a = ++i',
    easy: 'i 가 5 일 때 a = i++ 를 했더니 a 가 6 이 아니라 5 예요.',
    why: 'i++ 는 「지금 값을 먼저 쓰고 나서 1 늘리기」, ++i 는 「먼저 1 늘리고 그 값 쓰기」예요. 헷갈리면 i++; 를 따로 한 줄에 쓰고 그다음 줄에서 값을 쓰세요.',
    bad: 'int i = 5;\nint a = i++;\nprintf("%d %d\\n", a, i);',
    badOut: '5 6',
    good: 'int i = 5;\nint a = ++i;\nprintf("%d %d\\n", a, i);',
    out: '6 6', see: ['t-assign', 't-arith'], unit: 'u4'
  },
  {
    id: 'o-switch-break', cat: '조건', k: 'switch 에서 아래 줄까지 다 나와요(break)', s: 'case 끝에 break 빠짐',
    easy: '1번 메뉴를 골랐는데 「김밥」 다음에 「라면」 「없는 메뉴」까지 모두 나와요.',
    why: 'switch 는 맞는 case 로 뛰어간 다음, break 를 만날 때까지 아래 case 들을 줄줄이 실행해요. case 마다 끝에 break; 를 꼭 쓰세요.',
    bad: 'int menu = 1;\nswitch (menu) {\n  case 1: printf("김밥\\n");\n  case 2: printf("라면\\n");\n  default: printf("없는 메뉴\\n");\n}',
    badOut: '김밥\n라면\n없는 메뉴',
    good: 'int menu = 1;\nswitch (menu) {\n  case 1: printf("김밥\\n"); break;\n  case 2: printf("라면\\n"); break;\n  default: printf("없는 메뉴\\n");\n}',
    out: '김밥', see: ['t-case', 't-break', 't-if'], unit: 'u3'
  },
  {
    id: 'o-range-chain', cat: '조건', k: '범위 밖인데 「안에 있어요」가 나와요', s: '1 < a < 3',
    easy: 'a 가 5 인데 「1과 3 사이에 있어요」가 나와요.',
    why: 'C 는 1 < a < 3 을 (1 < a) < 3 으로 계산해요. 1 < 5 는 참이라 1 이 되고, 1 < 3 도 참이에요. 범위는 a > 1 && a < 3 처럼 두 비교를 && 로 이어 쓰세요.',
    bad: 'int a = 5;\nif (1 < a < 3) {\n  printf("안에 있어요\\n");\n} else {\n  printf("밖에 있어요\\n");\n}',
    badOut: '안에 있어요',
    good: 'int a = 5;\nif (a > 1 && a < 3) {\n  printf("안에 있어요\\n");\n} else {\n  printf("밖에 있어요\\n");\n}',
    out: '밖에 있어요', see: ['t-logic', 't-compare', 't-if'], unit: 'u3'
  },
  {
    id: 'o-caret', cat: '수', k: '2 ^ 3 이 8 이 아니라 1 이에요', s: '^ 는 거듭제곱이 아니에요',
    easy: '2의 세제곱을 구하려고 2 ^ 3 을 썼는데 1 이 나와요.',
    why: 'C 에서 ^ 는 거듭제곱이 아니라 비트끼리 비교하는 다른 계산(XOR)이에요. 작은 거듭제곱은 2 * 2 * 2 처럼 곱하거나, 반복으로 곱하세요. math.h 의 pow(2, 3) 도 있어요(결과는 실수).',
    bad: 'printf("%d\\n", 2 ^ 3);',
    badOut: '1',
    good: 'printf("%d\\n", 2 * 2 * 2);',
    out: '8', see: ['t-arith', 'e-no-math'], unit: 'u2'
  },
  {
    id: 'o-newline', cat: '출력', k: '두 번 출력했는데 한 줄에 붙어 나와요', s: '\\n 을 빠뜨림',
    easy: '「안녕」과 「반가워」를 따로 보여 주려 했는데 「안녕반가워」로 붙어 나와요.',
    why: 'C 의 printf 는 Python 의 print 와 달리 저절로 줄을 바꾸지 않아요. 줄을 바꾸려면 글자 끝에 \\n 을 직접 넣어야 해요.',
    bad: 'printf("안녕");\nprintf("반가워");',
    badOut: '안녕반가워',
    good: 'printf("안녕\\n");\nprintf("반가워\\n");',
    out: '안녕\n반가워', see: ['t-newline', 't-output'], unit: 'u1'
  }
];
