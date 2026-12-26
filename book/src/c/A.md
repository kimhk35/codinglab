# A 오류 말 풀이 | 빨간 글자가 나왔을 때 펴 보는 쪽

프로그램이 멈추며 영어로 된 오류 말이 나오면 겁먹지 말고 이 부록을 펴세요. 오류 말 한 줄만 보고도 무엇이 잘못됐는지 알 수 있게, 코딩랩 사전에 모은 C의 흔한 오류 40가지와 오류는 없는데 결과가 이상한 경우 20가지를 모았어요. 칸마다 쉬운 뜻, 생기는 까닭, 틀린 코드와 고친 코드를 나란히 실었어요.

:::tip 오류 말을 읽는 순서
- 맨 아래 줄부터 읽어요. 오류의 이름과 까닭이 거기 있어요.
- 줄 번호를 찾아 그 줄과 바로 윗줄을 함께 봐요.
- 코딩랩 실습 화면에서는 오류 칸의 「사전에서 보기」를 누르면 이 내용이 바로 열려요.
:::

## 문법 오류

### 세미콜론(;)이 빠졌어요

문장 끝에 붙여야 하는 세미콜론(;)이 빠져서, 다음 줄의 이름이 「여기 올 수 없는 이름」이 되었어요. C 는 줄이 바뀌어도 문장이 끝났다고 보지 않아요. ; 를 만나야 한 문장이 끝나요. ; 를 빼먹으면 다음 줄과 한 문장으로 이어 읽다가 엉뚱한 곳에서 멈춰요. 그래서 오류 줄 번호가 실제로 틀린 줄의 다음 줄로 나올 때가 많아요. gcc 같은 진짜 컴파일러에서는 「expected ';' before …」처럼 나와요. (관련: 1장)

틀린 코드:

```show
int apple = 500
printf("%d\n", apple * 3);
```

고친 코드:

```show
int apple = 500;
printf("%d\n", apple * 3);
```

### ';' expected: 끝 줄의 세미콜론이 빠졌어요

세미콜론(;)이 있어야 할 자리에 다른 것이 나왔어요. 바로 위 줄 끝을 먼저 보세요. 마지막 printf 줄 끝에 ; 를 빼먹으면 그 다음에 오는 return 에서 「여기엔 ; 가 와야 해요」 하고 멈춰요. 오류 줄 번호가 가리키는 줄의 바로 위 줄 끝을 살펴보세요. (관련: 1장)

틀린 코드:

```show
int apple = 500;
printf("%d\n", apple * 3)
```

고친 코드:

```show
int apple = 500;
printf("%d\n", apple * 3);
```

### for 괄호 안을 쉼표로 나눴어요

for 괄호 안의 세 부분은 세미콜론(;)으로 나눠야 하는데 쉼표(,)로 나눴어요. for (시작; 조건; 바꾸기) 처럼 세 부분 사이에는 꼭 ; 가 들어가요. 함수 인자처럼 쉼표로 쓰기 쉬워요. 쉼표를 쓰면 세 부분이 한 덩어리로 읽혀서 「; 가 와야 해요」 오류가 나요. (관련: 4장)

틀린 코드:

```show
int i;
for (i = 1, i <= 3, i++) {
  printf("%d\n", i);
}
```

고친 코드:

```show
int i;
for (i = 1; i <= 3; i++) {
  printf("%d\n", i);
}
```

### 구조체 } 뒤에 세미콜론이 빠졌어요

구조체를 만드는 struct { … } 의 닫는 중괄호 뒤에는 세미콜론(;)이 꼭 있어야 해요. if·for·함수의 } 뒤에는 ; 를 안 쓰지만, struct 를 정의하는 } 뒤에는 ; 를 써야 해요. 이걸 빼먹으면 다음 줄의 int main() 에서 「; 가 와야 해요」 하고 멈춰요. (관련: 11장)

틀린 코드:

```show
#include <stdio.h>
struct Student {
  int score;
}
int main() {
  struct Student s;
  s.score = 90;
  printf("%d\n", s.score);
  return 0;
}
```

고친 코드:

```show
#include <stdio.h>
struct Student {
  int score;
};
int main() {
  struct Student s;
  s.score = 90;
  printf("%d\n", s.score);
  return 0;
}
```

### 큰따옴표를 안 닫았어요

글자를 여는 큰따옴표(")는 있는데 닫는 큰따옴표가 없어요. 닫는 " 가 없으면 C 는 다음 줄까지 글자인지 코드인지 헷갈려요. 그러다 따옴표 밖에 놓인 \ 같은 글자를 만나면 「쓸 수 없는 글자」라고 멈춰요. 여는 " 와 닫는 " 의 짝을 세어 보세요. (관련: 1장)

틀린 코드:

```show
printf("안녕\n);
printf("끝\n");
```

고친 코드:

```show
printf("안녕\n");
printf("끝\n");
```

### '}' expected: 중괄호를 안 닫았어요

여는 중괄호 { 는 있는데 짝이 되는 닫는 중괄호 } 가 없어요. if·for·함수의 묶음은 { 로 열고 } 로 닫아요. 묶음 안에 묶음이 겹치면 } 를 하나 빼먹기 쉬워요. 들여쓰기를 맞춰 두면 { 와 } 의 짝이 눈에 잘 보여요. (관련: 4장)

틀린 코드:

```show
int i;
for (i = 1; i <= 3; i++) {
  printf("%d\n", i);
```

고친 코드:

```show
int i;
for (i = 1; i <= 3; i++) {
  printf("%d\n", i);
}
```

### else 앞에 짝이 되는 if 가 없어요

if 와 else 사이에 문장이 둘 이상 있는데 중괄호 { } 로 묶지 않아서, else 의 짝 if 가 끊겼어요. 중괄호 없는 if 는 바로 다음 한 문장만 자기 것으로 가져요. 두 번째 문장부터는 if 밖이라서 그 뒤의 else 는 짝이 없어져요. 문장이 둘 이상이면 꼭 { } 로 묶으세요. (관련: 3장)

틀린 코드:

```show
int score = 85, pass = 0;
if (score >= 80)
  printf("합격\n");
  pass = pass + 1;
else
  printf("재도전\n");
```

고친 코드:

```show
int score = 85, pass = 0;
if (score >= 80) {
  printf("합격\n");
  pass = pass + 1;
} else {
  printf("재도전\n");
}
```

### ')' expected: 괄호를 안 닫았어요

여는 괄호 ( 는 있는데 짝이 되는 닫는 괄호 ) 가 없어요. if (조건) 이나 printf( … ) 처럼 괄호는 꼭 짝이 맞아야 해요. 조건 안에 괄호를 또 쓰면 마지막 ) 를 빼먹기 쉬워요. (관련: 3장)

틀린 코드:

```show
int age = 15;
if (age >= 13 {
  printf("청소년\n");
}
```

고친 코드:

```show
int age = 15;
if (age >= 13) {
  printf("청소년\n");
}
```

### '(' expected: if 조건에 괄호가 없어요

C 에서는 if·while 의 조건을 꼭 괄호 ( ) 로 감싸야 해요. Python 은 if age >= 13: 처럼 괄호 없이 써도 되지만, C 는 if (age >= 13) 처럼 괄호가 꼭 있어야 해요. 다른 언어를 배운 뒤 C 를 쓰면 자주 빼먹어요. (관련: 3장)

틀린 코드:

```show
int age = 15;
if age >= 13 {
  printf("청소년\n");
}
```

고친 코드:

```show
int age = 15;
if (age >= 13) {
  printf("청소년\n");
}
```

### 글자 여러 개를 작은따옴표로 감쌌어요

작은따옴표(')는 글자 딱 하나에만 써요. 여러 글자(문자열)는 큰따옴표(")로 감싸야 해요. C 에서 'A' 는 글자 하나(char), "Hello" 는 글자 여러 개(문자열)예요. 'Hello' 처럼 작은따옴표 안에 여러 글자를 넣으면 「글자 하나 다음에 ' 가 와야 해요」 하고 멈춰요. (관련: 7장)

틀린 코드:

```show
printf('Hello\n');
```

고친 코드:

```show
printf("Hello\n");
```

### 숫자로 시작하는 이름을 썼어요

변수 이름은 숫자로 시작할 수 없어요. 1st 같은 이름은 쓸 수 없어요. 이름(식별자)은 영어 글자나 _ 로 시작하고, 그 뒤에만 숫자를 쓸 수 있어요. 1st 대신 first 나 score1 처럼 지으세요. 빈칸이나 - 도 이름에 넣을 수 없어요. (관련: 2장)

틀린 코드:

```show
int 1st = 90;
printf("%d\n", 1st);
```

고친 코드:

```show
int first = 90;
printf("%d\n", first);
```

### 「그리고」를 and 로 썼어요

C 에서 「그리고」는 and 가 아니라 && 로 써요. 「또는」은 || 예요. Python 은 and·or 를 쓰지만 C 는 기호 && 와 || 를 써요. C 는 and 를 모르는 이름으로 보고 「여기 올 수 없는 이름」이라며 멈춰요. (관련: 3장)

틀린 코드:

```show
int age = 15;
if (age >= 13 and age <= 18) {
  printf("청소년\n");
}
```

고친 코드:

```show
int age = 15;
if (age >= 13 && age <= 18) {
  printf("청소년\n");
}
```

## 이름 오류

### 선언하지 않은 이름이에요

C 가 모르는 이름을 썼어요. 대부분 철자가 틀렸거나, int 로 만들지(선언하지) 않은 변수예요. C 는 변수를 쓰기 전에 int total; 처럼 종류와 이름을 먼저 알려 줘야(선언) 해요. total 을 totl 로 쓰는 것처럼 한 글자만 달라도 다른 이름이에요. 오류에 나온 이름을 위에서 만든 이름과 비교해 보세요. gcc 에서는 「'totl' undeclared」처럼 나와요. (관련: 2장)

틀린 코드:

```show
int total = 10;
printf("%d\n", totl);
```

고친 코드:

```show
int total = 10;
printf("%d\n", total);
```

### printf 철자가 틀렸어요

화면에 보여 주는 printf 의 철자를 틀려서, C 가 그런 함수를 몰라요. printf 는 print(보여 주다) + f(형식, format)예요. print 만 쓰거나 글자 순서를 바꾸거나 첫 글자를 대문자로 쓰면 다른 이름이 돼요. C 는 대문자·소문자도 다르게 봐요. (관련: 1장)

틀린 코드:

```show
prinf("안녕\n");
```

고친 코드:

```show
printf("안녕\n");
```

### #include <stdio.h> 를 빠뜨렸어요

printf·scanf 를 쓰려면 맨 위에 #include <stdio.h> 를 꼭 써야 해요. printf 와 scanf 는 stdio.h 라는 도구 상자(헤더 파일)에 들어 있어요. 맨 위에서 이 상자를 열어 두지 않으면 C 는 printf 가 무엇인지 몰라요. (관련: 1장)

틀린 코드:

```show
int main() {
  printf("안녕\n");
  return 0;
}
```

고친 코드:

```show
#include <stdio.h>
int main() {
  printf("안녕\n");
  return 0;
}
```

### #include <string.h> 를 빠뜨렸어요

strlen·strcmp·strcpy 같은 문자열 함수를 쓰려면 맨 위에 #include <string.h> 를 써야 해요. 글자 다루는 함수들은 string.h 라는 도구 상자에 들어 있어요. stdio.h 만 열어 두면 printf 는 되지만 strlen 은 몰라요. 쓰는 함수마다 어느 상자에 있는지 맞춰 열어 두세요. (관련: 7장)

틀린 코드:

```show
#include <stdio.h>
int main() {
  char word[] = "apple";
  printf("%d\n", strlen(word));
  return 0;
}
```

고친 코드:

```show
#include <stdio.h>
#include <string.h>
int main() {
  char word[] = "apple";
  printf("%d\n", strlen(word));
  return 0;
}
```

### #include <math.h> 를 빠뜨렸어요

sqrt(제곱근)·pow(거듭제곱) 같은 수학 함수를 쓰려면 맨 위에 #include <math.h> 를 써야 해요. 수학 함수들은 math.h 라는 도구 상자에 들어 있어요. 이 상자를 열지 않으면 C 는 sqrt 를 몰라요. 이런 함수의 결과는 실수라서 %f 로 보여 줘요. (관련: 6장)

틀린 코드:

```show
printf("%.1f\n", sqrt(16.0));
```

고친 코드:

```show
#include <stdio.h>
#include <math.h>
int main() {
  printf("%.1f\n", sqrt(16.0));
  return 0;
}
```

### #include <stdlib.h> 를 빠뜨렸어요

abs(절댓값)·rand(무작위 수) 같은 함수를 쓰려면 맨 위에 #include <stdlib.h> 를 써야 해요. abs 와 rand 는 수학 함수처럼 보여도 math.h 가 아니라 stdlib.h 라는 도구 상자에 들어 있어요. 헷갈리면 함수 이름과 상자 이름을 짝으로 외워 두세요. (관련: 6장)

틀린 코드:

```show
printf("%d\n", abs(-5));
```

고친 코드:

```show
#include <stdio.h>
#include <stdlib.h>
int main() {
  printf("%d\n", abs(-5));
  return 0;
}
```

### 같은 이름을 두 번 선언했어요

이미 만든 변수를 int 를 붙여 한 번 더 만들었어요. int total = 0; 으로 한 번 만든 상자는 그 뒤로는 total = 10; 처럼 이름만 써서 값을 바꿔요. 앞에 int 를 또 붙이면 「같은 이름의 상자를 또 만들라고?」 하고 멈춰요. 함수나 main 을 두 번 만들어도 같은 오류가 나요. (관련: 2장)

틀린 코드:

```show
int total = 0;
int total = 10;
printf("%d\n", total);
```

고친 코드:

```show
int total = 0;
total = 10;
printf("%d\n", total);
```

### 함수 안에 함수를 만들었어요

새 함수를 main 함수 { } 안쪽에서 만들었어요. 함수는 main 바깥에 따로 만들어야 해요. C 에서 함수끼리는 나란히 놓여요. 함수를 만드는 코드는 main 위(또는 아래)의 바깥에 두고, main 안에서는 이름을 불러 쓰기만 해요. main 의 } 를 어디서 닫았는지 확인하세요. (관련: 6장)

틀린 코드:

```show
int twice(int x) {
  return x * 2;
}
printf("%d\n", twice(4));
```

고친 코드:

```show
#include <stdio.h>
int twice(int x) {
  return x * 2;
}
int main() {
  printf("%d\n", twice(4));
  return 0;
}
```

### 배열 칸 수에 변수를 썼어요

이 사이트의 C 실행기에서는 int a[n] 처럼 배열의 칸 수를 변수로 정할 수 없어요. 배열은 처음 만들 때 칸 수가 정해져 있어야 해요. 최근 C(gcc)는 변수로 칸 수를 정하는 것을 허락하지만, 이 사이트의 실행기(picoc)는 못 해서 「n 을 모른다」는 엉뚱한 오류가 나요. int a[3] 처럼 수를 직접 쓰고, 넉넉하게 만든 뒤 n 칸만 쓰세요. (관련: 5장)

틀린 코드:

```show
int n = 3;
int a[n];
a[0] = 7;
printf("%d\n", a[0]);
```

고친 코드:

```show
int n = 3;
int a[10];
a[0] = 7;
printf("%d\n", a[0]);
```

### 곱하기 기호(*)를 빼먹었어요

수나 변수 바로 뒤에 괄호를 붙여서, C 가 그것을 함수처럼 부르려 했어요. 수학에서는 2(x+1) 처럼 곱하기를 생략하지만 C 는 * 를 꼭 써야 해요. 괄호 앞에 이름이 붙으면 C 는 「함수를 부르는구나」 하고 읽어요. 변수 이름을 함수 이름과 똑같이 지었을 때도 이 오류가 나요. (관련: 2장)

틀린 코드:

```show
int x = 3;
int y = x(x + 1);
printf("%d\n", y);
```

고친 코드:

```show
int x = 3;
int y = x * (x + 1);
printf("%d\n", y);
```

## 값의 종류 오류

### char 상자에 큰따옴표 글자를 넣었어요

char 는 글자 한 개짜리 상자라서 작은따옴표('A')로 넣어야 해요. 큰따옴표("A")는 문자열이에요. "A" 는 글자 A 와 끝 표시가 함께 든 문자열(char*)이에요. char 상자에는 'A' 처럼 작은따옴표 글자 하나만 들어가요. 여러 글자를 담으려면 char name[10] 같은 배열을 쓰세요. (관련: 7장)

틀린 코드:

```show
char grade = "A";
printf("%c\n", grade);
```

고친 코드:

```show
char grade = 'A';
printf("%c\n", grade);
```

### printf 에 형식 글자 없이 수를 넣었어요

printf 의 첫 번째 칸에는 따옴표 글자가 와야 하는데, 수(변수)를 바로 넣었어요. printf 는 첫 칸에 "%d\n" 같은 형식 글자를 받고, 그 안의 %d 자리에 뒤의 값을 끼워 넣어요. printf(score) 처럼 수만 넣으면 형식 글자가 없어서 멈춰요. strlen(수) 처럼 글자를 받는 함수에 수를 넣어도 같은 오류가 나요. (관련: 1장)

틀린 코드:

```show
int score = 90;
printf(score);
```

고친 코드:

```show
int score = 90;
printf("%d\n", score);
```

### 실수에 나머지(%)를 썼어요

나눈 나머지를 구하는 % 는 정수끼리만 쓸 수 있어요. double(실수)에는 못 써요. % 는 「몫을 정수로 구하고 남은 것」이라 정수끼리만 뜻이 있어요. 실수라면 (int) 로 정수로 바꾼 뒤 쓰세요. 문자열끼리 == 로 비교하거나 구조체끼리 == 로 비교해도 이 실행기에서는 같은 오류가 나요. (관련: 2장)

틀린 코드:

```show
double x = 7.5;
printf("%d\n", x % 2);
```

고친 코드:

```show
double x = 7.5;
printf("%d\n", (int)x % 2);
```

### switch 에 문자열을 넣었어요

switch 는 정수나 글자 하나(char)로만 나눌 수 있어요. 문자열로는 못 나눠요. switch 는 case 1: case 'a': 처럼 하나의 수와 같은지 보는 기능이에요. "라면" 같은 문자열은 수 하나가 아니라서 못 써요. 문자열은 if 와 strcmp 로 하나씩 비교하세요. (관련: 7장)

틀린 코드:

```show
char menu[] = "ramen";
switch (menu) {
  case 1: printf("3000원\n"); break;
}
```

고친 코드:

```show
char menu[] = "ramen";
if (strcmp(menu, "ramen") == 0) {
  printf("3000원\n");
}
```

### 구조체가 아닌 변수에 점(.)을 붙였어요

변수.이름 처럼 점을 붙이는 건 구조체 변수에만 할 수 있는데, 보통 int 변수에 붙였어요. student.score 처럼 점 뒤의 칸을 꺼내려면 그 변수가 struct 로 만든 구조체여야 해요. int student; 로 만들어 놓고 점을 쓰면 「이건 그냥 int 예요」 하고 멈춰요. 변수를 struct 종류로 만들었는지 보세요. (관련: 11장)

틀린 코드:

```show
#include <stdio.h>
struct Student { int score; };
int main() {
  int s;
  s.score = 90;
  printf("%d\n", s.score);
  return 0;
}
```

고친 코드:

```show
#include <stdio.h>
struct Student { int score; };
int main() {
  struct Student s;
  s.score = 90;
  printf("%d\n", s.score);
  return 0;
}
```

### 구조체에 없는 칸 이름을 썼어요

구조체에 만들어 두지 않은 칸(멤버) 이름을 점 뒤에 썼어요. 대부분 철자가 틀렸어요. struct 안에 적어 둔 이름만 점 뒤에 쓸 수 있어요. score 를 scor 나 Score 로 쓰면 다른 이름이에요. 오류에 나온 이름을 struct { … } 안의 이름과 한 글자씩 비교해 보세요. (관련: 11장)

틀린 코드:

```show
#include <stdio.h>
struct Student { int score; };
int main() {
  struct Student s;
  s.scor = 90;
  printf("%d\n", s.score);
  return 0;
}
```

고친 코드:

```show
#include <stdio.h>
struct Student { int score; };
int main() {
  struct Student s;
  s.score = 90;
  printf("%d\n", s.score);
  return 0;
}
```

### 배열이 아닌 변수에 [ ] 를 붙였어요

[번호] 로 칸을 꺼내는 건 배열에만 되는데, 값 하나짜리 변수에 썼어요. int score; 는 값 하나만 담는 상자라 칸 번호가 없어요. 여러 값을 담으려면 int scores[3]; 처럼 [칸 수] 를 붙여 배열로 만들어야 해요. 배열 이름과 보통 변수 이름이 비슷하면 헷갈리기 쉬워요. (관련: 5장)

틀린 코드:

```show
int score = 90;
printf("%d\n", score[0]);
```

고친 코드:

```show
int scores[3] = {90, 80, 70};
printf("%d\n", scores[0]);
```

### = 왼쪽에 계산식을 썼어요

= 의 왼쪽에는 값을 넣을 상자(변수) 이름 하나만 와야 하는데, 계산식을 썼어요. C 의 = 는 수학의 등호가 아니라 「오른쪽 값을 왼쪽 상자에 넣어라」예요. x + 2 = 10 처럼 쓰면 넣을 상자가 없어요. x 를 구하려면 x = 10 - 2; 처럼 식을 바꿔 변수만 왼쪽에 두세요. (관련: 2장)

틀린 코드:

```show
int x;
x + 2 = 10;
printf("%d\n", x);
```

고친 코드:

```show
int x;
x = 10 - 2;
printf("%d\n", x);
```

## 함수 오류

### 함수에 줄 값이 모자라요

함수가 받기로 한 값(매개변수)보다 적은 수의 값을 넣고 불렀어요. int area(int w, int h) 처럼 두 값을 받기로 했으면 area(3, 4) 처럼 두 값을 모두 넣어야 해요. printf() 처럼 형식 글자 없이 불러도 같은 오류가 나요. (관련: 6장)

틀린 코드:

```show
#include <stdio.h>
int area(int w, int h) {
  return w * h;
}
int main() {
  printf("%d\n", area(3));
  return 0;
}
```

고친 코드:

```show
#include <stdio.h>
int area(int w, int h) {
  return w * h;
}
int main() {
  printf("%d\n", area(3, 4));
  return 0;
}
```

### 함수에 값을 너무 많이 줬어요

함수가 받기로 한 값(매개변수)보다 많은 값을 넣고 불렀어요. 함수를 부를 때 넣는 값의 수는 함수를 만든 줄의 괄호 안 매개변수 수와 같아야 해요. 함수를 고쳐 매개변수를 줄였는데 부르는 곳은 그대로 두었을 때 자주 생겨요. (관련: 6장)

틀린 코드:

```show
#include <stdio.h>
int area(int w, int h) {
  return w * h;
}
int main() {
  printf("%d\n", area(3, 4, 5));
  return 0;
}
```

고친 코드:

```show
#include <stdio.h>
int area(int w, int h) {
  return w * h;
}
int main() {
  printf("%d\n", area(3, 4));
  return 0;
}
```

### void 함수에서 값을 돌려주려 했어요

void 는 「돌려줄 값이 없어요」라는 뜻인데, 그 함수 안에서 return 값; 을 썼어요. 함수 이름 앞의 종류가 돌려줄 값의 종류예요. 값을 돌려주려면 void 대신 int 나 double 을 쓰세요. 값을 돌려줄 필요가 없으면 return; 만 쓰거나 return 을 빼세요. (관련: 6장)

틀린 코드:

```show
#include <stdio.h>
void twice(int x) {
  return x * 2;
}
int main() {
  printf("%d\n", twice(4));
  return 0;
}
```

고친 코드:

```show
#include <stdio.h>
int twice(int x) {
  return x * 2;
}
int main() {
  printf("%d\n", twice(4));
  return 0;
}
```

### 어떤 길에서는 돌려줄 값이 없어요

int 를 돌려주기로 한 함수가 return 을 만나지 못하고 끝까지 와 버렸어요. if 안에만 return 이 있으면, 조건이 거짓일 때는 돌려줄 값 없이 함수가 끝나요. 모든 길의 끝에 return 이 있는지 확인하세요. gcc 는 이걸 오류 없이 넘어가서 엉뚱한 값이 나오기도 해요. (관련: 6장)

틀린 코드:

```show
#include <stdio.h>
int isPass(int score) {
  if (score >= 60) return 1;
}
int main() {
  printf("%d\n", isPass(45));
  return 0;
}
```

고친 코드:

```show
#include <stdio.h>
int isPass(int score) {
  if (score >= 60) return 1;
  return 0;
}
int main() {
  printf("%d\n", isPass(45));
  return 0;
}
```

### 재귀가 끝나지 않아요(out of memory)

함수가 자기 자신을 끝없이 부르다가 기억 공간(메모리)이 바닥났어요. 재귀 함수에는 「여기서 멈춰」 하는 끝 조건(if (n <= 1) return 1; 같은 것)이 꼭 있어야 해요. 끝 조건이 없거나 n 이 끝 조건 쪽으로 줄지 않으면 생겨요. gcc 로 만든 프로그램은 「Segmentation fault」로 멈춰요. (관련: 6장)

틀린 코드:

```show
#include <stdio.h>
int sum(int n) {
  return n + sum(n - 1);
}
int main() {
  printf("%d\n", sum(4));
  return 0;
}
```

고친 코드:

```show
#include <stdio.h>
int sum(int n) {
  if (n <= 0) return 0;
  return n + sum(n - 1);
}
int main() {
  printf("%d\n", sum(4));
  return 0;
}
```

## 계산 오류

### 0으로 나눴어요(divide by zero)

어떤 수를 0으로 나누려 했어요. 수학에서도 0으로는 나눌 수 없어요. 평균을 구할 때 개수가 0인데 합 / 개수 를 하면 생겨요. 나누기 전에 if (count > 0) 처럼 0인지 먼저 확인하세요. gcc 로 만든 프로그램은 「Floating point exception」으로 멈춰요. (관련: 2장)

틀린 코드:

```show
int sum = 0, count = 0;
printf("%d\n", sum / count);
```

고친 코드:

```show
int sum = 0, count = 0;
if (count > 0) {
  printf("%d\n", sum / count);
} else {
  printf("아직 점수가 없어요\n");
}
```

### 0으로 나눈 나머지를 구했어요

% 의 오른쪽이 0이에요. 0으로 나눈 나머지는 구할 수 없어요. n % k 에서 k 가 0이면 나눌 수가 없어요. 반복에서 k 를 0부터 시작하면 자주 생겨요. 배수·약수를 셀 때는 나누는 수를 1부터 시작하세요. (관련: 4장)

틀린 코드:

```show
int n = 12, k, count = 0;
for (k = 0; k <= 12; k++) {
  if (n % k == 0) count++;
}
printf("%d\n", count);
```

고친 코드:

```show
int n = 12, k, count = 0;
for (k = 1; k <= 12; k++) {
  if (n % k == 0) count++;
}
printf("%d\n", count);
```

## 입력 오류

### scanf 에서 & 를 빠뜨렸어요

scanf 로 값을 받을 변수 앞에는 & 를 붙여야 하는데 빠졌어요. scanf 는 「입력한 값을 이 상자에 넣어 줘」 하고 상자의 위치(주소)를 받아야 해요. & 는 「이 변수의 위치」라는 뜻이에요. 문자열 배열(char name[20])만은 이름 자체가 위치라서 & 를 안 붙여요. gcc 로 만든 프로그램은 오류 없이 멈춰 버리기도 해요. (관련: 2장)

틀린 코드:

```show
int age;
scanf("%d", age);
printf("내년에 %d살\n", age + 1);
```

고친 코드:

```show
int age;
scanf("%d", &age);
printf("내년에 %d살\n", age + 1);
```

## 배열 오류

### 배열 칸 수보다 값을 많이 넣었어요

배열을 만들 때 정한 칸 수보다 { } 안의 값이 더 많아요. int t[3] 은 칸이 3개뿐이라 값을 4개 넣을 수 없어요. 칸 수를 늘리거나, int t[] = {…} 처럼 칸 수를 비워 두면 값의 개수만큼 저절로 만들어져요. (관련: 5장)

틀린 코드:

```show
int t[3] = {20, 22, 25, 23};
printf("%d\n", t[3]);
```

고친 코드:

```show
int t[4] = {20, 22, 25, 23};
printf("%d\n", t[3]);
```

## 실행 오류

### 실행을 멈췄어요: 반복이 끝나지 않아요

while 반복이 끝나지 않아서 중지 단추로 멈췄어요. while 조건이 언젠가 거짓이 되어야 반복이 끝나요. 반복 안에서 i++ 처럼 값을 바꾸는 줄을 빼먹으면 조건이 영원히 참이라 끝없이 돌아요. for 의 세 번째 칸을 비워도 같아요. (관련: 4장)

틀린 코드:

```show
int i = 1;
while (i <= 3) {
  printf("%d\n", i);
}
```

고친 코드:

```show
int i = 1;
while (i <= 3) {
  printf("%d\n", i);
  i++;
}
```

## 결과가 이상할 때

오류 말은 없는데 생각한 결과와 다르게 나오는 경우예요. 컴퓨터는 시킨 대로 했을 뿐이라 더 찾기 어려워요.

### 7 / 2 가 3.5 가 아니라 3 이에요

7 을 2로 나눴는데 3.5 가 아니라 3 이 나와요. C 에서 정수끼리 나누면 몫(정수 부분)만 남기고 소수 부분은 버려요. 소수점 아래까지 구하려면 7 / 2.0 처럼 한쪽을 실수로 쓰고 %f 로 보여 주세요. (관련: 1장)

이상한 결과가 나오는 코드:

```show
printf("%d\n", 7 / 2);
```

고친 코드:

```show
printf("%.1f\n", 7 / 2.0);
```

### double 에 담았는데도 평균이 3.0 이에요

합 7, 개수 2 로 평균을 구해 double 에 담았는데 3.5 가 아니라 3.0 이에요. sum / n 은 정수끼리 나누기라서 이미 3 이 된 다음에 double 상자에 들어가요. 상자가 실수여도 늦어요. (double)sum / n 처럼 나누기 전에 실수로 바꾸세요. (관련: 2장)

이상한 결과가 나오는 코드:

```show
int sum = 7, n = 2;
double avg = sum / n;
printf("%.1f\n", avg);
```

고친 코드:

```show
int sum = 7, n = 2;
double avg = (double)sum / n;
printf("%.1f\n", avg);
```

### 백분율이 0 % 로 나와요

4문제 중 3문제를 맞혔는데 정답률이 75 가 아니라 0 이에요. 3 / 4 를 먼저 계산하면 정수 나누기라 0 이 되고, 0 * 100 도 0 이에요. 곱하기를 먼저 해서 3 * 100 / 4 로 쓰거나, 실수로 바꿔 계산하세요. (관련: 2장)

이상한 결과가 나오는 코드:

```show
int right = 3, total = 4;
printf("%d\n", right / total * 100);
```

고친 코드:

```show
int right = 3, total = 4;
printf("%d\n", right * 100 / total);
```

### 1을 더했더니 음수가 됐어요(넘침)

상자에 든 32767 에 1을 더했는데 32768 이 아니라 -32768 이 나와요. 정수 상자는 담을 수 있는 크기가 정해져 있어요. short 는 32767 까지, int 는 약 21억까지예요. 넘치면 대개 시계 바늘이 한 바퀴 돌듯 가장 작은 수 쪽으로 넘어가요(오버플로). 다만 int 넘침은 C 가 결과를 약속하지 않으니 처음부터 피해야 해요. 큰 수를 다룰 때는 더 큰 상자(int, long long)를 쓰세요. (관련: 2장)

이상한 결과가 나오는 코드:

```show
short s = 32767;
s = s + 1;
printf("%d\n", s);
```

고친 코드:

```show
int s = 32767;
s = s + 1;
printf("%d\n", s);
```

### 조건이 늘 참이에요(= 와 ==)

50점인데 「만점!」이 나와요. 점수도 100으로 바뀌어 있어요. if 안에 = 를 하나만 쓰면 비교가 아니라 「100 을 넣어라」(대입)가 돼요. 넣은 값 100 은 0이 아니라서 참으로 쳐요. 같은지 물을 때는 == 두 개를 쓰세요. C 는 이걸 오류로 알려 주지 않아서 더 조심해야 해요. (관련: 3장)

이상한 결과가 나오는 코드:

```show
int score = 50;
if (score = 100) {
  printf("만점! %d\n", score);
} else {
  printf("%d점\n", score);
}
```

고친 코드:

```show
int score = 50;
if (score == 100) {
  printf("만점! %d\n", score);
} else {
  printf("%d점\n", score);
}
```

### 조건이 거짓인데도 실행돼요(if 뒤 ;)

키가 120cm 라서 탈 수 없는데 「탈 수 있어요」가 나와요. if (조건) 바로 뒤에 ; 를 붙이면 「조건이 참이면 아무것도 안 하기」로 끝나요. 그 아래 { } 묶음은 if 와 상관없이 늘 실행돼요. if (…) 뒤에는 ; 를 쓰지 마세요. (관련: 3장)

이상한 결과가 나오는 코드:

```show
int height = 120;
if (height >= 140);
{
  printf("탈 수 있어요\n");
}
```

고친 코드:

```show
int height = 120;
if (height >= 140)
{
  printf("탈 수 있어요\n");
}
```

### 반복이 한 번만 돌아요(for 뒤 ;)

0, 1, 2 를 보여 주려 했는데 3 하나만 나와요. for (…) 바로 뒤에 ; 를 붙이면 「빈 문장」을 세 번 반복하고 끝나요. 반복이 끝난 뒤 i 는 3 이 되고, 아래 { } 묶음은 그때 한 번만 실행돼요. for (…) 뒤에는 ; 를 쓰지 마세요. (관련: 4장)

이상한 결과가 나오는 코드:

```show
int i;
for (i = 0; i < 3; i++);
{
  printf("%d\n", i);
}
```

고친 코드:

```show
int i;
for (i = 0; i < 3; i++)
{
  printf("%d\n", i);
}
```

### 끝 수까지 안 세요(< 와 <=)

1부터 5까지 세려 했는데 4까지만 나와요. i < 5 는 「5보다 작은 동안」이라 5 는 빠져요. 5까지 세려면 i <= 5 를 쓰세요. 반대로 배열을 돌 때는 칸 수가 n 이면 i < n 이 맞아요(번호가 0부터라서). (관련: 4장)

이상한 결과가 나오는 코드:

```show
int i;
for (i = 1; i < 5; i++) {
  printf("%d\n", i);
}
```

고친 코드:

```show
int i;
for (i = 1; i <= 5; i++) {
  printf("%d\n", i);
}
```

### 합이 마지막 값만 나와요

1, 2, 3 을 모두 더하려 했는데 합이 3 으로 나와요. sum = 0 이 반복 안에 있어서 돌 때마다 합 상자가 0으로 비워져요. 합 상자는 반복이 시작되기 전에 한 번만 0으로 만드세요. C 에서는 합 상자를 아예 0으로 만들지 않으면 엉뚱한 값부터 더해지니 꼭 = 0 을 쓰세요. (관련: 4장)

이상한 결과가 나오는 코드:

```show
int i, sum;
for (i = 1; i <= 3; i++) {
  sum = 0;
  sum = sum + i;
}
printf("%d\n", sum);
```

고친 코드:

```show
int i, sum = 0;
for (i = 1; i <= 3; i++) {
  sum = sum + i;
}
printf("%d\n", sum);
```

### 첫째 날 기온이 둘째 날 값이에요

첫째 날 기온(20)을 꺼내려고 t[1] 을 썼는데 22 가 나와요. 배열의 칸 번호는 0부터 세요. 첫째 칸은 t[0], 둘째 칸은 t[1] 이에요. 칸이 3개면 마지막은 t[2] 이고, t[3] 은 없는 칸이라 C 는 오류 없이 엉뚱한 값을 줄 수 있어요. (관련: 5장)

이상한 결과가 나오는 코드:

```show
int t[3] = {20, 22, 25};
printf("%d\n", t[1]);
```

고친 코드:

```show
int t[3] = {20, 22, 25};
printf("%d\n", t[0]);
```

### 비밀번호가 맞는데 「틀려요」가 나와요(strcmp)

비밀번호를 맞게 넣었는데 「틀려요」가 나와요. strcmp(a, b) 는 두 글자가 같으면 0 을 돌려줘요. if 는 0 을 거짓으로 보니까 같을 때 오히려 else 로 가요. 같은지 볼 때는 strcmp(a, b) == 0 으로 쓰세요. 문자열은 == 로 바로 비교할 수 없어요. (관련: 7장)

이상한 결과가 나오는 코드:

```show
char pw[] = "1234";
if (strcmp(pw, "1234")) {
  printf("맞아요\n");
} else {
  printf("틀려요\n");
}
```

고친 코드:

```show
char pw[] = "1234";
if (strcmp(pw, "1234") == 0) {
  printf("맞아요\n");
} else {
  printf("틀려요\n");
}
```

### 글자 A 가 65 로 나와요

글자 'A' 를 보여 주려 했는데 65 가 나와요. char 상자에는 사실 글자의 번호(아스키 코드)가 들어 있어요. A 는 65, a 는 97 이에요. %d 로 보여 주면 번호가, %c 로 보여 주면 글자가 나와요. (관련: 7장)

이상한 결과가 나오는 코드:

```show
char c = 'A';
printf("%d\n", c);
```

고친 코드:

```show
char c = 'A';
printf("%c\n", c);
```

### '7' 에 1을 더했더니 56 이에요

글자 '7' 에 1을 더했는데 8 이 아니라 56 이 나와요. 글자 '7' 의 번호(아스키 코드)는 55 라서 1을 더하면 56 이에요. 글자 숫자를 진짜 수로 바꾸려면 c - '0' 을 하세요('0' 의 번호가 48 이라 55 - 48 = 7). (관련: 7장)

이상한 결과가 나오는 코드:

```show
char c = '7';
printf("%d\n", c + 1);
```

고친 코드:

```show
char c = '7';
printf("%d\n", c - '0' + 1);
```

### (int) 로 바꿨더니 2.7 이 2 예요

2.7 을 정수로 바꿨는데 반올림한 3 이 아니라 2 가 나와요. (int) 는 반올림하지 않고 소수 부분을 그냥 버려요. 양수를 반올림하려면 0.5 를 더한 뒤 (int) 로 바꾸세요. (관련: 2장)

이상한 결과가 나오는 코드:

```show
double x = 2.7;
printf("%d\n", (int)x);
```

고친 코드:

```show
double x = 2.7;
printf("%d\n", (int)(x + 0.5));
```

### %.2f 로 2.675 가 2.68 이 아니라 2.67 이에요

2.675 를 소수 둘째 자리까지 보여 줬는데 2.68 이 아니라 2.67 이 나와요. 컴퓨터는 소수점 있는 수(실수)를 0과 1(이진법)로 저장해서 2.675 를 정확히 담지 못하고 2.67499999… 로 담아요. 그래서 반올림하면 2.67 이 돼요. 보여 줄 자릿수를 늘리거나, 돈처럼 정확해야 하면 정수(원 단위)로 계산하세요. (관련: 2장)

이상한 결과가 나오는 코드:

```show
double x = 2.675;
printf("%.2f\n", x);
```

고친 코드:

```show
double x = 2.675;
printf("%.3f\n", x);
```

### i++ 를 넣었는데 원래 값이 들어가요

i 가 5 일 때 a = i++ 를 했더니 a 가 6 이 아니라 5 예요. i++ 는 「지금 값을 먼저 쓰고 나서 1 늘리기」, ++i 는 「먼저 1 늘리고 그 값 쓰기」예요. 헷갈리면 i++; 를 따로 한 줄에 쓰고 그다음 줄에서 값을 쓰세요. (관련: 4장)

이상한 결과가 나오는 코드:

```show
int i = 5;
int a = i++;
printf("%d %d\n", a, i);
```

고친 코드:

```show
int i = 5;
int a = ++i;
printf("%d %d\n", a, i);
```

### switch 에서 아래 줄까지 다 나와요(break)

1번 메뉴를 골랐는데 「김밥」 다음에 「라면」 「없는 메뉴」까지 모두 나와요. switch 는 맞는 case 로 뛰어간 다음, break 를 만날 때까지 아래 case 들을 줄줄이 실행해요. case 마다 끝에 break; 를 꼭 쓰세요. (관련: 3장)

이상한 결과가 나오는 코드:

```show
int menu = 1;
switch (menu) {
  case 1: printf("김밥\n");
  case 2: printf("라면\n");
  default: printf("없는 메뉴\n");
}
```

고친 코드:

```show
int menu = 1;
switch (menu) {
  case 1: printf("김밥\n"); break;
  case 2: printf("라면\n"); break;
  default: printf("없는 메뉴\n");
}
```

### 범위 밖인데 「안에 있어요」가 나와요

a 가 5 인데 「1과 3 사이에 있어요」가 나와요. C 는 1 < a < 3 을 (1 < a) < 3 으로 계산해요. 1 < 5 는 참이라 1 이 되고, 1 < 3 도 참이에요. 범위는 a > 1 && a < 3 처럼 두 비교를 && 로 이어 쓰세요. (관련: 3장)

이상한 결과가 나오는 코드:

```show
int a = 5;
if (1 < a < 3) {
  printf("안에 있어요\n");
} else {
  printf("밖에 있어요\n");
}
```

고친 코드:

```show
int a = 5;
if (a > 1 && a < 3) {
  printf("안에 있어요\n");
} else {
  printf("밖에 있어요\n");
}
```

### 2 ^ 3 이 8 이 아니라 1 이에요

2의 세제곱을 구하려고 2 ^ 3 을 썼는데 1 이 나와요. C 에서 ^ 는 거듭제곱이 아니라 비트끼리 비교하는 다른 계산(XOR)이에요. 작은 거듭제곱은 2 * 2 * 2 처럼 곱하거나, 반복으로 곱하세요. math.h 의 pow(2, 3) 도 있어요(결과는 실수). (관련: 2장)

이상한 결과가 나오는 코드:

```show
printf("%d\n", 2 ^ 3);
```

고친 코드:

```show
printf("%d\n", 2 * 2 * 2);
```

### 두 번 출력했는데 한 줄에 붙어 나와요

「안녕」과 「반가워」를 따로 보여 주려 했는데 「안녕반가워」로 붙어 나와요. C 의 printf 는 Python 의 print 와 달리 저절로 줄을 바꾸지 않아요. 줄을 바꾸려면 글자 끝에 \n 을 직접 넣어야 해요. (관련: 1장)

이상한 결과가 나오는 코드:

```show
printf("안녕");
printf("반가워");
```

고친 코드:

```show
printf("안녕\n");
printf("반가워\n");
```
