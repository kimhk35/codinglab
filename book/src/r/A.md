# A 오류 말 풀이 | 빨간 글자가 나왔을 때 펴 보는 쪽

프로그램이 멈추며 영어로 된 오류 말이 나오면 겁먹지 말고 이 부록을 펴세요. 오류 말 한 줄만 보고도 무엇이 잘못됐는지 알 수 있게, 코딩랩 사전에 모은 R의 흔한 오류 40가지와 오류는 없는데 결과가 이상한 경우 20가지를 모았어요. 칸마다 쉬운 뜻, 생기는 까닭, 틀린 코드와 고친 코드를 나란히 실었어요.

:::tip 오류 말을 읽는 순서
- 맨 아래 줄부터 읽어요. 오류의 이름과 까닭이 거기 있어요.
- 줄 번호를 찾아 그 줄과 바로 윗줄을 함께 봐요.
- 코딩랩 실습 화면에서는 오류 칸의 「사전에서 보기」를 누르면 이 내용이 바로 열려요.
:::

## 문법 오류

### unexpected INCOMPLETE_STRING: 따옴표를 안 닫았어요

글자를 여는 따옴표는 있는데 닫는 따옴표가 없어요. 글자(문자열)는 따옴표로 열고 같은 따옴표로 닫아야 해요. 끝 따옴표를 빼먹으면 R 은 코드 끝까지 전부 글자로 읽다가 「글자가 끝나지 않았어요」 하고 멈춰요. (관련: 1장)

틀린 코드:

```show
cat("안녕하세요)
```

고친 코드:

```show
cat("안녕하세요")
```

### unexpected end of input: 괄호를 안 닫았어요

여는 괄호 ( 나 { 는 있는데 짝이 되는 닫는 괄호가 없어서, 코드가 중간에 끝나 버렸어요. R 은 여는 괄호를 보면 닫는 괄호가 나올 때까지 계속 읽어요. 마지막 ) 나 } 를 빼먹으면 짝을 찾다가 코드 끝에 닿아 버려요. 여는 괄호 수와 닫는 괄호 수를 세어 보세요. (관련: 1장)

틀린 코드:

```show
a <- 3
b <- 4
cat("합:", (a + b)
```

고친 코드:

```show
a <- 3
b <- 4
cat("합:", (a + b))
```

### unexpected symbol: 쉼표나 기호가 빠졌어요

이름(변수·함수 이름) 두 개가 쉼표나 기호 없이 나란히 붙어 있어요. R 은 값과 값 사이에 쉼표(,)나 계산 기호가 있어야 해요. cat("나이:" age) 처럼 쉼표를 빼먹거나, 2x 처럼 곱하기 * 를 생략하면 「여기 이름이 갑자기 왜 나와?」 하고 멈춰요. (관련: 1장)

틀린 코드:

```show
age <- 15
cat("나이:" age, "\n")
```

고친 코드:

```show
age <- 15
cat("나이:", age, "\n")
```

### unexpected symbol: for 의 괄호를 빠뜨렸어요

R 의 for 는 for (i in 1:3) 처럼 괄호가 꼭 있어야 하는데 괄호를 안 썼어요. Python 처럼 for i in … 으로 쓰면 R 은 for 다음에 ( 를 기다리다가 i 를 보고 멈춰요. for·if·while 의 조건은 모두 괄호 ( ) 로 감싸요. (관련: 4장)

틀린 코드:

```show
for i in 1:3 {
  cat(i, "\n")
}
```

고친 코드:

```show
for (i in 1:3) {
  cat(i, "\n")
}
```

### unexpected string constant: 글자 앞에 쉼표가 빠졌어요

값 바로 뒤에 쉼표 없이 따옴표 글자가 붙어 있어요. cat(age "살") 처럼 값과 글자 사이에 쉼표가 없으면 R 은 갑자기 나온 글자(string constant)에 놀라요. cat 안의 값들은 하나하나 쉼표로 나눠요. (관련: 1장)

틀린 코드:

```show
age <- 15
cat(age "살\n")
```

고친 코드:

```show
age <- 15
cat(age, "살\n")
```

### unexpected numeric constant: 수 사이에 쉼표가 빠졌어요

수와 수 사이에 쉼표가 없어서 R 이 수를 어떻게 나눠 읽을지 몰라요. c(80 90 75) 처럼 띄어쓰기만 하면 안 돼요. 벡터를 만들 때는 c(80, 90, 75) 처럼 수마다 쉼표를 찍어요. (관련: 5장)

틀린 코드:

```show
scores <- c(80 90 75)
cat(sum(scores), "\n")
```

고친 코드:

```show
scores <- c(80, 90, 75)
cat(sum(scores), "\n")
```

### unexpected 'else': else 가 새 줄에서 시작했어요

else 를 } 다음 줄에 따로 써서, R 이 if 가 이미 끝난 줄 알았어요. R 은 } 에서 줄이 바뀌면 「if 문장 끝!」 하고 실행해 버려요. 그다음 줄의 else 는 짝이 없는 셈이에요. else 는 꼭 } 와 같은 줄에 } else { 처럼 붙여 쓰세요. (관련: 3장)

틀린 코드:

```show
x <- 3
if (x > 5) {
  cat("크다\n")
}
else {
  cat("작다\n")
}
```

고친 코드:

```show
x <- 3
if (x > 5) {
  cat("크다\n")
} else {
  cat("작다\n")
}
```

### unexpected '}': 닫는 괄호가 남아요

여는 { 보다 닫는 } 가 하나 더 많아요. 코드를 고치다가 { 를 지웠는데 } 는 남겨 두면 생겨요. 들여쓰기를 맞춰 보면 짝이 없는 } 가 잘 보여요. (관련: 4장)

틀린 코드:

```show
for (i in 1:2) {
  cat(i, "\n")
}
}
```

고친 코드:

```show
for (i in 1:2) {
  cat(i, "\n")
}
```

### unexpected '=': = 와 == 를 헷갈렸어요

같은지 물어볼 때는 == (두 개)를 써야 하는데 = (한 개)를 썼어요. = 하나는 「상자에 값을 넣어라」(대입), == 두 개는 「둘이 같니?」(비교)예요. if 괄호 안에 = 하나를 쓰면 R 은 어디에 넣으라는 건지 몰라 멈춰요. (관련: 3장)

틀린 코드:

```show
answer <- 7
if (answer = 7) {
  cat("정답!\n")
}
```

고친 코드:

```show
answer <- 7
if (answer == 7) {
  cat("정답!\n")
}
```

### unexpected input: 둥근 따옴표(“ ”)를 썼어요

코드에는 곧은 따옴표 " 를 써야 하는데, 둥근 따옴표 “ ” 가 들어갔어요. 한글 워드나 메신저에서 코드를 복사해 오면 따옴표가 둥근 모양으로 바뀌어 있을 때가 많아요. 눈으로는 비슷해도 컴퓨터에게는 전혀 다른 글자라서 R 이 읽지 못해요. (관련: 1장)

틀린 코드:

```show
cat(“안녕”)
```

고친 코드:

```show
cat("안녕")
```

## 이름 오류

### object not found: 이름의 철자가 틀렸어요

R 이 모르는 이름을 썼어요. 대부분 철자를 틀렸거나 대문자·소문자가 달라요. total 을 totl 로, score 를 Score 로 쓰는 것처럼 한 글자만 달라도 다른 이름이 돼요. 오류에 나온 이름을 위에서 만든 이름과 한 글자씩 비교해 보세요. (관련: 2장)

틀린 코드:

```show
total <- 10
cat(totl, "\n")
```

고친 코드:

```show
total <- 10
cat(total, "\n")
```

### object not found: 글자에 따옴표가 빠졌어요

글자로 보여 주려던 낱말에 따옴표를 안 붙여서, R 이 그 낱말을 변수 이름으로 알았어요. 따옴표가 없으면 R 은 그 낱말을 「상자 이름」으로 보고 찾아요. 그런 상자가 없으니 오류가 나요. 화면에 그대로 보여 줄 글자는 꼭 따옴표로 감싸세요. (관련: 1장)

틀린 코드:

```show
cat(hello, "\n")
```

고친 코드:

```show
cat("hello", "\n")
```

### object not found: 만들기 전에 썼어요

변수를 만드는 줄보다 쓰는 줄이 먼저 나왔어요. R 은 위에서 아래로 한 줄씩 실행해요. 아래쪽에서 만들 상자를 위쪽에서 먼저 쓰면 그때는 아직 상자가 없어요. 만드는 줄을 위로 올리세요. (관련: 2장)

틀린 코드:

```show
cat(price * 2, "\n")
price <- 500
```

고친 코드:

```show
price <- 500
cat(price * 2, "\n")
```

### could not find function: 함수 이름이 틀렸어요

R 에 없는 이름의 함수를 불렀어요. 철자가 틀렸거나 다른 언어의 함수 이름을 썼어요. print 를 prnt 로, Print 처럼 대문자로 쓰면 다른 이름이 돼요. Python 의 len() 은 R 에서 length(), 글자 수는 nchar() 예요. 오류에 나온 함수 이름을 확인하세요. (관련: 5장)

틀린 코드:

```show
nums <- c(3, 5, 8)
cat(len(nums), "\n")
```

고친 코드:

```show
nums <- c(3, 5, 8)
cat(length(nums), "\n")
```

## 값의 종류 오류

### non-numeric argument: 글자로 계산했어요

readline() 으로 받은 값은 수처럼 보여도 글자예요. 글자로는 더하기·빼기를 할 수 없어요. 키보드로 친 것은 언제나 글자로 들어와요. 계산하려면 as.numeric(readline()) 처럼 수로 바꿔야 해요. "3" + 2 처럼 따옴표 친 수를 계산해도 같은 오류가 나요. (관련: 2장)

틀린 코드:

```show
age <- readline()
cat(age - 1, "\n")
```

고친 코드:

```show
age <- as.numeric(readline())
cat(age - 1, "\n")
```

### non-numeric argument: 글자를 + 로 이었어요

R 에서 + 는 수끼리 더하기만 해요. 글자를 이어 붙이는 데는 못 써요. Python 처럼 "안녕" + name 으로 글자를 이으려 하면 생겨요. R 에서 글자를 이을 때는 paste()(사이에 빈칸) 나 paste0()(빈칸 없이) 을 써요. (관련: 7장)

틀린 코드:

```show
name <- "지민"
msg <- "안녕, " + name
cat(msg, "\n")
```

고친 코드:

```show
name <- "지민"
msg <- paste0("안녕, ", name)
cat(msg, "\n")
```

### non-numeric argument to mathematical function: 글자에 수학 함수를 썼어요

sqrt()·round()·abs() 같은 수학 함수에 수가 아닌 글자를 넣었어요. "16" 처럼 따옴표가 있으면 글자예요. readline() 으로 받은 값도 글자예요. as.numeric() 으로 수로 바꾼 뒤 수학 함수에 넣으세요. (관련: 2장)

틀린 코드:

```show
n <- readline()
cat(sqrt(n), "\n")
```

고친 코드:

```show
n <- as.numeric(readline())
cat(sqrt(n), "\n")
```

### invalid 'type' (character): 글자 벡터를 더했어요

sum() 에 수가 아니라 글자들이 담긴 벡터를 넣었어요. 수에 따옴표를 붙여 c("80", "90") 처럼 만들면 글자 벡터가 돼요. sum() 은 글자를 더할 수 없어요. 따옴표를 빼거나 as.numeric() 으로 바꾸세요. (관련: 5장)

틀린 코드:

```show
scores <- c("80", "90", "75")
cat(sum(scores), "\n")
```

고친 코드:

```show
scores <- c("80", "90", "75")
cat(sum(as.numeric(scores)), "\n")
```

### invalid 'type' (list): 리스트를 바로 더했어요

sum() 에 벡터가 아니라 리스트(list)를 넣었어요. 리스트는 여러 종류의 값을 따로따로 담는 상자라서 sum()·mean() 이 바로 계산하지 못해요. unlist() 로 풀어서 벡터로 만든 뒤 계산하세요. (관련: 11장)

틀린 코드:

```show
scores <- list(kor = 80, math = 90)
cat(sum(scores), "\n")
```

고친 코드:

```show
scores <- list(kor = 80, math = 90)
cat(sum(unlist(scores)), "\n")
```

### non-character argument: 수를 글자처럼 쪼갰어요

strsplit() 은 글자만 쪼갤 수 있는데 수를 넣었어요. 1234 의 자리 숫자를 하나씩 꺼내려고 strsplit(1234, "") 처럼 쓰면 생겨요. as.character() 로 글자로 바꾼 뒤 쪼개세요. (관련: 7장)

틀린 코드:

```show
n <- 1234
d <- strsplit(n, "")[[1]]
cat(d, "\n")
```

고친 코드:

```show
n <- 1234
d <- strsplit(as.character(n), "")[[1]]
cat(d, "\n")
```

## 조건 오류

### missing value where TRUE/FALSE needed: 조건이 NA 예요

if 의 조건 결과가 참도 거짓도 아닌 NA(모르는 값)가 되었어요. 수로 바꿀 수 없는 글자를 as.numeric() 하면 NA 가 돼요. NA > 5 는 「알 수 없음」이라 if 가 어느 쪽으로 갈지 못 정해요. 입력값이 제대로인지, 벡터 밖 칸(NA)을 쓰지 않았는지 확인하세요. (관련: 3장)

틀린 코드:

```show
scores <- c(70, 85, 90)
for (i in 1:4) {
  if (scores[i] >= 80) cat(scores[i], "\n")
}
```

고친 코드:

```show
scores <- c(70, 85, 90)
for (i in 1:3) {
  if (scores[i] >= 80) cat(scores[i], "\n")
}
```

### argument is of length zero: 조건이 비어 있어요

if 의 조건에 아무것도 들어 있지 않은 빈 값이 들어갔어요. 빈 벡터 c() 나 리스트에 없는 이름표($없는이름 → NULL)로 비교하면 결과도 비어요. 빈 조건으로는 if 가 판단을 못 해요. length() 로 비어 있는지 먼저 확인하세요. (관련: 11장)

틀린 코드:

```show
info <- list(name = "민수", age = 15)
if (info$Age >= 14) cat("중학생\n")
```

고친 코드:

```show
info <- list(name = "민수", age = 15)
if (info$age >= 14) cat("중학생\n")
```

### the condition has length > 1: if 에 벡터를 넣었어요

if 의 조건에 값이 여러 개 담긴 벡터를 넣었어요. if 는 참·거짓 하나만 받아요. scores >= 60 은 점수마다 TRUE·FALSE 를 하나씩 만들어요. if 는 그중 무엇을 볼지 몰라요. 하나씩 보려면 for 로 돌리고, 한꺼번에 고르려면 ifelse() 를 쓰세요. (관련: 5장)

틀린 코드:

```show
scores <- c(55, 80, 92)
if (scores >= 60) {
  cat("통과\n")
}
```

고친 코드:

```show
scores <- c(55, 80, 92)
cat(ifelse(scores >= 60, "통과", "재도전"), "\n")
```

### argument is not interpretable as logical: 조건이 글자예요

if 의 조건 자리에 참·거짓이 아니라 글자를 넣었어요. if (answer) 처럼 글자를 그대로 넣으면 R 은 그 글자가 참인지 거짓인지 알 수 없어요. answer == "네" 처럼 비교식을 써서 TRUE·FALSE 가 나오게 하세요. (관련: 3장)

틀린 코드:

```show
answer <- readline()
if (answer) cat("좋아요\n")
```

고친 코드:

```show
answer <- readline()
if (answer == "네") cat("좋아요\n")
```

## 자리 번호 오류

### subscript out of bounds: 없는 칸(리스트·행렬)을 꺼냈어요

리스트나 표(행렬)에 없는 번호의 칸을 [[ ]] 나 [ , ] 로 꺼내려 했어요. R 의 자리 번호는 1부터 시작해요. 칸이 3개면 번호는 1, 2, 3 뿐이라 [[4]] 는 없어요. 행렬도 같아요. 2줄짜리 행렬 m 에서 m[3, 1] 을 꺼내면 같은 오류가 나요. length() 로 칸 수를, 행렬은 nrow()·ncol() 로 줄·칸 수를 먼저 확인하세요. (관련: 11장)

틀린 코드:

```show
todo <- list("숙제", "청소", "운동")
cat(todo[[4]], "\n")
```

고친 코드:

```show
todo <- list("숙제", "청소", "운동")
cat(todo[[3]], "\n")
```

### incorrect number of dimensions: 쉼표 수가 틀렸어요

벡터에 [줄, 칸] 처럼 쉼표를 넣었거나, 행렬에 쉼표를 너무 많이 넣었어요. 벡터는 한 줄짜리라 v[2] 처럼 번호 하나만 써요. 행렬은 m[줄, 칸] 처럼 쉼표 하나로 두 번호를 써요. 자료의 모양에 맞게 번호 수를 맞추세요. (관련: 9장)

틀린 코드:

```show
v <- c(10, 20, 30)
cat(v[1, 2], "\n")
```

고친 코드:

```show
v <- c(10, 20, 30)
cat(v[2], "\n")
```

### only 0's may be mixed with negative subscripts: + 번호와 - 번호를 섞었어요

꺼낼 번호(양수)와 뺄 번호(음수)를 한 [ ] 안에 함께 썼어요. R 에서 v[-1] 은 「1번만 빼고 전부」예요(Python 처럼 마지막 칸이 아니에요). 꺼낼 칸만 양수로 쓰든지, 뺄 칸만 음수로 쓰든지 하나로 맞추세요. (관련: 5장)

틀린 코드:

```show
v <- c(10, 20, 30)
cat(v[c(-1, 3)], "\n")
```

고친 코드:

```show
v <- c(10, 20, 30)
cat(v[-1], "\n")
```

### $ operator is invalid for atomic vectors: 벡터에 $ 를 썼어요

$ 이름표 꺼내기는 리스트에만 되는데, 이름 붙은 벡터 c(…) 에 썼어요. c(kor = 80) 은 리스트가 아니라 벡터예요. 벡터에서는 v["kor"] 처럼 [ ] 안에 이름을 넣어 꺼내요. $ 를 쓰고 싶으면 list(kor = 80) 으로 만드세요. (관련: 11장)

틀린 코드:

```show
scores <- c(kor = 80, math = 90)
cat(scores$math, "\n")
```

고친 코드:

```show
scores <- c(kor = 80, math = 90)
cat(scores["math"], "\n")
```

### undefined columns selected: 표에 없는 칸 이름

데이터 프레임(표)에 없는 칸 이름으로 칸을 꺼내려 했어요. 칸 이름의 철자나 대문자·소문자가 다르면 생겨요. names(표) 로 칸 이름을 먼저 확인하고 똑같이 쓰세요. (관련: 9장)

틀린 코드:

```show
df <- data.frame(name = c("민수", "지은"), score = c(90, 85))
cat(df[, "Score"], "\n")
```

고친 코드:

```show
df <- data.frame(name = c("민수", "지은"), score = c(90, 85))
cat(df[, "score"], "\n")
```

## 계산 오류

### non-conformable arrays: 크기가 다른 행렬을 더했어요

줄 수·칸 수가 서로 다른 두 행렬을 더하거나 뺐어요. 행렬 더하기는 같은 자리끼리 더하는 거라 두 행렬의 모양(줄 수와 칸 수)이 똑같아야 해요. dim() 으로 모양을 확인하세요. (관련: 9장)

틀린 코드:

```show
a <- matrix(1:4, nrow = 2)
b <- matrix(1:6, nrow = 2)
print(a + b)
```

고친 코드:

```show
a <- matrix(1:4, nrow = 2)
b <- matrix(5:8, nrow = 2)
print(a + b)
```

### non-conformable arguments: 행렬 곱의 크기가 안 맞아요

%*% 로 행렬을 곱하는데 앞 행렬의 칸 수와 뒤 행렬의 줄 수가 달라요. 행렬 곱 A %*% B 는 A 의 칸 수와 B 의 줄 수가 같아야 해요. 같은 자리끼리 곱하려던 거라면 %*% 가 아니라 * 를 쓰세요. (관련: 9장)

틀린 코드:

```show
a <- matrix(1:6, nrow = 2)
b <- matrix(1:6, nrow = 2)
print(a %*% b)
```

고친 코드:

```show
a <- matrix(1:6, nrow = 2)
b <- matrix(1:6, nrow = 3)
print(a %*% b)
```

### invalid 'times' argument: 반복 횟수가 음수예요

rep() 으로 반복할 횟수에 음수(또는 NA)를 넣었어요. 별 찍기에서 rep("*", n - i) 처럼 계산한 횟수가 음수가 되면 생겨요. 반복 범위를 바꿔 횟수가 0 이상이 되게 하세요. (관련: 8장)

틀린 코드:

```show
n <- 3
for (i in 1:5) {
  cat(rep("*", n - i + 1), "\n")
}
```

고친 코드:

```show
n <- 3
for (i in 1:3) {
  cat(rep("*", n - i + 1), "\n")
}
```

### wrong sign in 'by' argument: seq 의 간격 부호가 틀렸어요

seq() 로 큰 수에서 작은 수로 내려가는데 간격 by 를 양수로 썼어요(또는 그 반대). seq(10, 1, by = 2) 는 10 에서 2씩 커지면서 1 까지 가라는 뜻이라 갈 수 없어요. 내려갈 때는 by = -2 처럼 음수로 쓰세요. (관련: 4장)

틀린 코드:

```show
for (i in seq(10, 1, by = 3)) {
  cat(i, "\n")
}
```

고친 코드:

```show
for (i in seq(10, 1, by = -3)) {
  cat(i, "\n")
}
```

## 함수 오류

### argument is missing, with no default: 함수에 줄 값이 모자라요

함수가 받기로 한 값(매개변수)보다 적은 수의 값을 넣고 불렀어요. function(w, h) 처럼 두 값을 받기로 했으면 area(3, 4) 처럼 두 값을 모두 넣어야 해요. 오류에 빠진 매개변수 이름이 나와요. (관련: 6장)

틀린 코드:

```show
area <- function(w, h) {
  w * h
}
cat(area(3), "\n")
```

고친 코드:

```show
area <- function(w, h) {
  w * h
}
cat(area(3, 4), "\n")
```

### unused argument: 함수에 값을 너무 많이 줬어요

함수가 받기로 한 값(매개변수)보다 많은 값을 넣었거나, 없는 이름으로 값을 넣었어요. 함수를 부를 때 넣는 값의 수는 function( ) 괄호 안 이름 수와 같아야 해요. area(width = 3) 처럼 이름을 붙여 넣을 때도 그 이름이 함수에 있어야 해요. (관련: 6장)

틀린 코드:

```show
area <- function(w, h) {
  w * h
}
cat(area(3, 4, 5), "\n")
```

고친 코드:

```show
area <- function(w, h) {
  w * h
}
cat(area(3, 4), "\n")
```

### 재귀가 끝나지 않아요(evaluation nested too deeply)

함수가 자기 자신을 끝없이 부르다가, R 이 정한 깊이를 넘었어요. 재귀 함수에는 「여기서 멈춰」 하는 끝 조건(if (n <= 1) return(1) 같은 것)이 꼭 있어야 해요. 끝 조건이 없거나, n 이 끝 조건 쪽으로 줄지 않으면 생겨요. (관련: 6장)

틀린 코드:

```show
fact <- function(n) {
  n * fact(n - 1)
}
cat(fact(5), "\n")
```

고친 코드:

```show
fact <- function(n) {
  if (n <= 1) return(1)
  n * fact(n - 1)
}
cat(fact(5), "\n")
```

## 반복 오류

### no loop for break/next: 반복 밖에서 break 를 썼어요

break(멈추기)나 next(건너뛰기)를 반복(for·while) 바깥에서 썼어요. break 와 next 는 반복 안에서만 뜻이 있어요. 들여쓰기만 보고 반복 안이라고 생각했는데 } 로 이미 반복이 끝난 뒤일 때 자주 생겨요. (관련: 8장)

틀린 코드:

```show
for (i in 1:5) {
  cat(i, "\n")
}
if (i == 5) break
```

고친 코드:

```show
for (i in 1:5) {
  cat(i, "\n")
  if (i == 3) break
}
```

## 실행 오류

### no more input: 입력이 모자라요

readline() 으로 값을 받으려는데 입력 칸에 더 이상 들어온 줄이 없어요. 입력 칸에 넣은 줄 수보다 readline() 을 더 많이 부르면 생겨요. readline() 은 한 번에 한 줄을 읽으니, 값마다 입력 칸에 한 줄씩 적으세요. 「3 5」 처럼 한 줄에 둘을 넣었으면 strsplit() 으로 나누세요. (관련: 2장)

틀린 코드:

```show
a <- as.numeric(readline())
b <- as.numeric(readline())
cat(a + b, "\n")
```

고친 코드:

```show
nums <- as.numeric(strsplit(readline(), " ")[[1]])
cat(nums[1] + nums[2], "\n")
```

### 실행을 멈췄어요: 반복이 끝나지 않아요

while 반복이 끝나지 않아서 중지 단추로 멈췄어요. while 조건이 언젠가 거짓이 되어야 반복이 끝나요. 반복 안에서 n <- n + 1 처럼 값을 바꾸는 줄을 빼먹으면 조건이 영원히 참이라 끝없이 돌아요. (관련: 4장)

틀린 코드:

```show
n <- 1
while (n <= 3) {
  cat(n, "\n")
}
```

고친 코드:

```show
n <- 1
while (n <= 3) {
  cat(n, "\n")
  n <- n + 1
}
```

### Error: stop() 이 프로그램을 멈췄어요

코드 안의 stop("…") 이 실행되어, 그 안에 적은 말을 오류로 보여 주고 멈췄어요. stop() 은 「이런 값이면 더 가면 안 돼」 하고 일부러 멈추는 함수예요. 오류 말이 내가(또는 함수를 만든 사람이) 적은 글이라면, stop 앞의 조건에 걸리는 값을 넣었는지 확인하세요. (관련: 6장)

틀린 코드:

```show
avg <- function(v) {
  if (length(v) == 0) stop("점수가 하나도 없어요")
  sum(v) / length(v)
}
cat(avg(c()), "\n")
```

고친 코드:

```show
avg <- function(v) {
  if (length(v) == 0) stop("점수가 하나도 없어요")
  sum(v) / length(v)
}
cat(avg(c(80, 90)), "\n")
```

## 결과가 이상할 때

오류 말은 없는데 생각한 결과와 다르게 나오는 경우예요. 컴퓨터는 시킨 대로 했을 뿐이라 더 찾기 어려워요.

### 첫 칸을 꺼냈는데 numeric(0) 이 나와요

벡터의 첫 값을 꺼내려고 v[0] 을 썼더니 값 대신 numeric(0) 이 나와요. R 의 자리 번호는 0이 아니라 1부터 세요. v[0] 은 「아무 칸도 안 고름」이라 빈 벡터가 나와요. 첫 칸은 v[1], 마지막 칸은 v[length(v)] 예요. (관련: 5장)

이상한 결과가 나오는 코드:

```show
v <- c(10, 20, 30)
print(v[0])
```

고친 코드:

```show
v <- c(10, 20, 30)
print(v[1])
```

### 0번 돌아야 하는데 두 번 돌아요(1:0)

n 이 0이면 한 번도 안 돌 줄 알았는데, 1:n 반복이 두 번 돌아서 합이 1 이 나와요. 1:0 은 「1부터 0까지 거꾸로」라서 c(1, 0) 이 돼요. n 이 0일 수도 있으면 1:n 대신 seq_len(n) 을 쓰세요. seq_len(0) 은 비어 있어서 한 번도 안 돌아요. (관련: 4장)

이상한 결과가 나오는 코드:

```show
n <- 0
total <- 0
for (i in 1:n) total <- total + i
cat(total, "\n")
```

고친 코드:

```show
n <- 0
total <- 0
for (i in seq_len(n)) total <- total + i
cat(total, "\n")
```

### 길이가 다른 벡터를 더했더니 엉뚱해요(재활용)

네 명의 점수에 보너스를 더하려 했는데, 보너스를 두 개만 적었더니 셋째·넷째 사람에게도 앞의 보너스가 다시 더해졌어요. R 은 짧은 벡터를 처음부터 다시 써서(재활용) 길이를 맞춰요. 길이가 배수면 경고도 없어요. 모두에게 같은 값을 더하려면 수 하나를, 사람마다 다르면 같은 길이의 벡터를 쓰세요. (관련: 5장)

이상한 결과가 나오는 코드:

```show
scores <- c(70, 80, 90, 60)
bonus <- c(5, 10)
cat(scores + bonus, "\n")
```

고친 코드:

```show
scores <- c(70, 80, 90, 60)
bonus <- c(5, 10, 0, 0)
cat(scores + bonus, "\n")
```

### 0.1 + 0.2 == 0.3 이 FALSE 예요

분명 같은 값인데 == 로 비교하니 FALSE 가 나와요. sqrt(2)^2 == 2 도 FALSE 예요. 컴퓨터는 수를 0과 1(이진법)로 저장해서 0.1 같은 소수를 정확히 담지 못하고 아주 작은 오차가 생겨요. 소수끼리는 isTRUE(all.equal(a, b)) 로 「거의 같은지」 비교하세요. (관련: 3장)

이상한 결과가 나오는 코드:

```show
print(0.1 + 0.2 == 0.3)
```

고친 코드:

```show
print(isTRUE(all.equal(0.1 + 0.2, 0.3)))
```

### 글자 앞에 [1] 과 따옴표가 붙어요

안녕 만 보여 주고 싶은데 [1] "안녕" 처럼 번호와 따옴표가 함께 나와요. print() 는 값을 「있는 그대로 살펴보기」 좋게 보여 줘요. [1] 은 「첫째 칸부터」라는 표시, 따옴표는 「이건 글자예요」라는 표시예요. 깔끔한 글만 보이려면 cat() 을 쓰세요. (관련: 1장)

이상한 결과가 나오는 코드:

```show
print("안녕")
```

고친 코드:

```show
cat("안녕\n")
```

### cat 두 번이 한 줄로 붙어 나와요

두 줄로 보여 주려고 cat 을 두 번 썼는데 한 줄에 붙어 나와요. cat() 은 print() 와 달리 끝에서 줄을 바꾸지 않아요. 줄을 바꾸려면 cat("…\n") 처럼 끝에 \n(줄바꿈 글자)을 넣으세요. (관련: 1장)

이상한 결과가 나오는 코드:

```show
cat("첫째 줄")
cat("둘째 줄")
```

고친 코드:

```show
cat("첫째 줄\n")
cat("둘째 줄\n")
```

### 값 사이에 빈칸이 생겨요(cat·paste)

「점수=90점」 처럼 붙여 보여 주고 싶은데 「점수= 90 점」 처럼 사이사이 빈칸이 생겨요. cat() 과 paste() 는 값 사이에 빈칸을 하나씩 넣어요. 빈칸 없이 붙이려면 paste0() 을 쓰거나, cat(…, sep = "") 처럼 사이 글자를 비우세요. (관련: 1장)

이상한 결과가 나오는 코드:

```show
score <- 90
cat("점수=", score, "점\n")
```

고친 코드:

```show
score <- 90
cat(paste0("점수=", score, "점"), "\n")
```

### 나눴더니 소수가 나와요(/ 와 %/%)

사탕 7개를 2명에게 나눠 한 사람 몫을 구했는데 3.5 개가 나왔어요. R 의 / 는 늘 소수까지 정확히 나눠요(정수끼리도). 몫만 구하려면 %/%, 나머지는 %% 를 쓰세요. (관련: 2장)

이상한 결과가 나오는 코드:

```show
candy <- 7
cat(candy / 2, "\n")
```

고친 코드:

```show
candy <- 7
cat(candy %/% 2, "\n")
cat(candy %% 2, "\n")
```

### 합계가 NA 로 나와요

점수를 모두 더했는데 수 대신 NA 가 나와요. NA 는 「모르는 값」이에요. 모르는 값이 하나라도 섞이면 합도 알 수 없어서 NA 가 돼요. 빼고 계산하려면 sum(v, na.rm = TRUE) 처럼 na.rm 을 켜세요(mean·max 도 같아요). (관련: 5장)

이상한 결과가 나오는 코드:

```show
scores <- c(80, NA, 90)
cat(sum(scores), "\n")
```

고친 코드:

```show
scores <- c(80, NA, 90)
cat(sum(scores, na.rm = TRUE), "\n")
```

### 정렬했더니 10 이 2 보다 앞에 와요

수를 작은 것부터 늘어놓았는데 10, 2, 9 순서로 나와요. 따옴표가 붙은 "10" 은 글자라서 사전 순서처럼 첫 글자부터 비교해요. "1" 이 "2" 보다 앞이라 "10" 이 먼저 와요. as.numeric() 으로 수로 바꾼 뒤 정렬하세요. (관련: 10장)

이상한 결과가 나오는 코드:

```show
v <- c("10", "9", "2")
cat(sort(v), "\n")
```

고친 코드:

```show
v <- c("10", "9", "2")
cat(sort(as.numeric(v)), "\n")
```

### 9 가 10 보다 크다고 나와요

두 수를 입력받아 큰 수를 골랐는데 10 이 아니라 9 가 나와요. readline() 으로 받은 값은 글자라서 첫 글자부터 비교해요. "9" 의 첫 글자 9 가 "10" 의 첫 글자 1 보다 커요. as.numeric() 으로 수로 바꾼 뒤 비교하세요. (관련: 3장)

이상한 결과가 나오는 코드:

```show
a <- readline()
b <- readline()
cat(max(a, b), "\n")
```

고친 코드:

```show
a <- as.numeric(readline())
b <- as.numeric(readline())
cat(max(a, b), "\n")
```

### round(2.5) 가 3 이 아니라 2 예요

2.5 를 반올림했는데 3 이 아니라 2 가 나와요. R 의 round() 는 딱 절반(.5)일 때 짝수 쪽으로 보내요(2.5 → 2, 3.5 → 4). 학교에서 배운 반올림이 필요하면 양수일 때 floor(x + 0.5) 를 쓰세요. (관련: 2장)

이상한 결과가 나오는 코드:

```show
x <- 2.5
cat(round(x), "\n")
```

고친 코드:

```show
x <- 2.5
cat(floor(x + 0.5), "\n")
```

### 합이 마지막 값만 나와요

1, 2, 3 을 모두 더하려 했는데 합이 3 으로 나와요. total <- 0 이 반복 안에 있어서 돌 때마다 합 상자가 0으로 비워져요. 합 상자는 반복이 시작되기 전에 한 번만 0으로 만드세요. (관련: 4장)

이상한 결과가 나오는 코드:

```show
for (n in c(1, 2, 3)) {
  total <- 0
  total <- total + n
}
cat(total, "\n")
```

고친 코드:

```show
total <- 0
for (n in c(1, 2, 3)) {
  total <- total + n
}
cat(total, "\n")
```

### 반복 안의 값이 화면에 안 나와요

반복 안에 i * 2 만 적었더니 실행해도 아무것도 안 나와요. 맨 바깥 줄에 값만 적으면 R 이 저절로 보여 주지만, for·while·함수 안에서는 보여 주지 않아요. 반복 안에서는 print() 나 cat() 으로 꼭 보여 달라고 하세요. (관련: 4장)

이상한 결과가 나오는 코드:

```show
for (i in 1:3) {
  i * 2
}
```

고친 코드:

```show
for (i in 1:3) {
  cat(i * 2, "\n")
}
```

### 함수를 불렀는데 아무것도 안 나와요(마지막 줄이 대입)

두 배 함수를 불렀는데 화면에 아무것도 안 나와요. R 함수는 return() 이 없으면 마지막 줄의 값을 돌려줘요. 그런데 마지막 줄이 y <- x * 2 같은 대입이면 값을 「조용히」 돌려줘서 화면에 안 나와요. 마지막 줄에 y 를 쓰거나 return(y) 로 돌려주세요. (관련: 6장)

이상한 결과가 나오는 코드:

```show
double <- function(x) {
  y <- x * 2
}
double(4)
```

고친 코드:

```show
double <- function(x) {
  y <- x * 2
  return(y)
}
double(4)
```

### 팩터를 수로 바꿨더니 1, 2, 3 이 나와요

"10", "20", "30" 을 수로 바꿨는데 10, 20, 30 이 아니라 1, 2, 3 이 나와요. 팩터(factor, 종류 이름표 자료)는 속으로 「몇 번째 종류인지」 번호를 저장해요. as.numeric() 은 그 번호를 꺼내요. 먼저 as.character() 로 글자로 바꾼 뒤 수로 바꾸세요. (관련: 11장)

이상한 결과가 나오는 코드:

```show
f <- factor(c("10", "20", "30"))
cat(as.numeric(f), "\n")
```

고친 코드:

```show
f <- factor(c("10", "20", "30"))
cat(as.numeric(as.character(f)), "\n")
```

### 마지막 값 하나만 나와요(for 에 length 만)

벡터의 값을 모두 보여 주려 했는데 마지막 값 하나만 나와요. length(v) 는 수 하나(3)예요. for (i in 3) 이라서 한 번만 돌아요. 1번부터 끝까지 돌려면 seq_along(v) 나 1:length(v) 를 쓰세요. (관련: 5장)

이상한 결과가 나오는 코드:

```show
v <- c(5, 8, 2)
for (i in length(v)) {
  cat(v[i], "\n")
}
```

고친 코드:

```show
v <- c(5, 8, 2)
for (i in seq_along(v)) {
  cat(v[i], "\n")
}
```

### 1:n-1 이 0부터 시작해요

1부터 n-1 까지 만들려고 1:n-1 을 썼는데 0부터 시작해요. R 은 : 를 - 보다 먼저 계산해요. 1:n-1 은 (1:n) - 1, 곧 모든 값에서 1을 빼요. 1부터 n-1 까지는 1:(n-1) 처럼 괄호로 묶으세요. (관련: 4장)

이상한 결과가 나오는 코드:

```show
n <- 5
cat(1:n-1, "\n")
```

고친 코드:

```show
n <- 5
cat(1:(n-1), "\n")
```

### 글자 수가 1 로 나와요(length 와 nchar)

"hello" 의 글자 수를 구했는데 5 가 아니라 1 이 나와요. length() 는 벡터에 담긴 값의 개수를 세요. "hello" 는 글자 덩어리 1개라서 1이에요. 글자 수는 nchar() 로 세요. (관련: 7장)

이상한 결과가 나오는 코드:

```show
word <- "hello"
cat(length(word), "\n")
```

고친 코드:

```show
word <- "hello"
cat(nchar(word), "\n")
```

### 이름표로 꺼냈는데 아무것도 안 나와요

리스트에서 점수를 꺼내 보여 주려 했는데 빈 줄만 나와요. 리스트에 없는 이름표를 $ 로 꺼내면 오류 대신 NULL(아무것도 없음)이 나와요. 대문자·소문자까지 똑같아야 해요. names(리스트) 로 이름표를 확인하세요. (관련: 11장)

이상한 결과가 나오는 코드:

```show
scores <- list(math = 90, kor = 85)
cat(scores$Math, "\n")
```

고친 코드:

```show
scores <- list(math = 90, kor = 85)
cat(scores$math, "\n")
```
