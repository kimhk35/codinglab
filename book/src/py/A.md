# A 오류 말 풀이 | 빨간 글자가 나왔을 때 펴 보는 쪽

프로그램이 멈추며 영어로 된 오류 말이 나오면 겁먹지 말고 이 부록을 펴세요. 오류 말 한 줄만 보고도 무엇이 잘못됐는지 알 수 있게, 코딩랩 사전에 모은 Python의 흔한 오류 40가지와 오류는 없는데 결과가 이상한 경우 20가지를 모았어요. 칸마다 쉬운 뜻, 생기는 까닭, 틀린 코드와 고친 코드를 나란히 실었어요.

:::tip 오류 말을 읽는 순서
- 맨 아래 줄부터 읽어요. 오류의 이름과 까닭이 거기 있어요.
- 줄 번호를 찾아 그 줄과 바로 윗줄을 함께 봐요.
- 코딩랩 실습 화면에서는 오류 칸의 「사전에서 보기」를 누르면 이 내용이 바로 열려요.
:::

## 문법 오류

### SyntaxError: 콜론(:)이 빠졌어요

if·for·while·def 줄 끝에 붙여야 하는 콜론(:)이 빠졌어요. 콜론은 「여기서부터 묶음이 시작돼요」라는 표시예요. if·elif·else·for·while·def 줄을 쓰고 나서 끝에 : 찍는 걸 자주 잊어요. (관련: 3장)

틀린 코드:

```show
score = 85
if score >= 80
    print("잘했어요")
```

고친 코드:

```show
score = 85
if score >= 80:
    print("잘했어요")
```

### SyntaxError: 따옴표를 안 닫았어요

글자를 여는 따옴표는 있는데 닫는 따옴표가 없어요. 글자(문자열)는 따옴표로 열고 같은 따옴표로 닫아야 해요. 끝 따옴표를 빼먹거나, 여는 쪽은 " 닫는 쪽은 ' 처럼 서로 다른 따옴표를 쓰면 생겨요. (관련: 1장)

틀린 코드:

```show
print("안녕하세요)
```

고친 코드:

```show
print("안녕하세요")
```

### SyntaxError: 괄호를 안 닫았어요

여는 괄호 ( 는 있는데 짝이 되는 닫는 괄호 ) 가 없어요. print( 안에 또 괄호를 쓰면 괄호가 겹겹이 쌓여요. 여는 괄호 수와 닫는 괄호 수가 같아야 하는데, 마지막 ) 하나를 자주 빼먹어요. (관련: 1장)

틀린 코드:

```show
a = 3
b = 4
print("합:", (a + b)
```

고친 코드:

```show
a = 3
b = 4
print("합:", (a + b))
```

### SyntaxError: 둥근 따옴표(“ ”)를 썼어요

코드에는 곧은 따옴표 " 를 써야 하는데, 둥근 따옴표 “ ” 가 들어갔어요. 한글 워드나 메신저, 인터넷 글에서 코드를 복사해 오면 따옴표가 둥근 모양(“ ”)으로 바뀌어 있을 때가 많아요. 눈으로는 비슷해 보여도 컴퓨터에게는 전혀 다른 글자예요. (관련: 1장)

틀린 코드:

```show
print(“안녕”)
```

고친 코드:

```show
print("안녕")
```

### SyntaxError: = 와 == 를 헷갈렸어요

같은지 물어볼 때는 == (두 개)를 써야 하는데 = (한 개)를 썼어요. = 하나는 「상자에 값을 넣어라」(대입), == 두 개는 「둘이 같니?」(비교)예요. 수학 시간 습관대로 if 안에 = 하나만 쓰기 쉬워요. (관련: 3장)

틀린 코드:

```show
answer = 7
if answer = 7:
    print("정답!")
```

고친 코드:

```show
answer = 7
if answer == 7:
    print("정답!")
```

### SyntaxError: 예약어를 변수 이름으로 썼어요

class, for, if 처럼 파이썬이 미리 찜해 둔 낱말(예약어)을 변수 이름으로 썼어요. 예약어는 파이썬 문법에 쓰이는 낱말이라 상자 이름으로 쓸 수 없어요. class·for·if·in·def·return·and·or·not·True·None 같은 것이 있어요. 편집기에서 색이 다르게 칠해지면 예약어예요. 뒤에 _ 를 붙이거나(class_) 다른 낱말(ban)을 쓰세요. (관련: 2장)

틀린 코드:

```show
class = 3
print(class)
```

고친 코드:

```show
ban = 3
print(ban)
```

### SyntaxError: 함수 밖에서 return 을 썼어요

return 은 함수 안에서만 쓸 수 있는데, 함수(def) 밖에서 썼어요. return 은 「함수를 끝내고 값을 부른 곳으로 돌려줘」라는 뜻이라, 돌아갈 곳이 있는 함수 안에서만 뜻이 있어요. 값을 보여 주려던 거면 print 를 쓰고, 돌려주려던 거면 def 로 함수를 먼저 만드세요. (관련: 6장)

틀린 코드:

```show
score = 80
if score >= 60:
    return "통과"
```

고친 코드:

```show
def check(score):
    if score >= 60:
        return "통과"
    return "재도전"

print(check(80))
```

## 들여쓰기 오류

### IndentationError: 들여 쓴 줄이 없어요

콜론(:) 다음 줄은 안쪽으로 들여 써야 하는데, 들여 쓰지 않았어요. if·for·def 처럼 콜론으로 끝나는 줄 아래에는 그 묶음에 들어갈 줄이 꼭 한 줄 이상 들여 쓰여 있어야 해요. 줄 앞의 공백 4칸을 빼먹으면 생겨요. (관련: 4장)

틀린 코드:

```show
for i in range(3):
print(i)
```

고친 코드:

```show
for i in range(3):
    print(i)
```

### IndentationError: 갑자기 들여 썼어요

들여 쓸 까닭이 없는 줄인데 앞에 공백이 들어갔어요. 파이썬은 줄 앞 공백으로 묶음을 구별해요. 콜론(:) 줄 아래가 아닌데 공백으로 시작하면 「이건 어느 묶음이지?」 하고 멈춰요. 복사해 붙일 때 공백이 딸려 오기도 해요. (관련: 1장)

틀린 코드:

```show
name = "민수"
    print(name)
```

고친 코드:

```show
name = "민수"
print(name)
```

### IndentationError: 들여쓰기 칸 수가 안 맞아요

안쪽에서 빠져나오는 줄의 공백 수가 위의 어느 줄과도 맞지 않아요. 묶음에서 나올 때는 바깥 줄과 정확히 같은 칸 수로 맞춰야 해요. 4칸 들여 쓰다가 2칸으로 돌아오면 어느 묶음으로 돌아가는지 알 수 없어요. (관련: 3장)

틀린 코드:

```show
n = 5
if n > 3:
    print("크다")
  print("끝")
```

고친 코드:

```show
n = 5
if n > 3:
    print("크다")
print("끝")
```

### TabError: 탭과 공백이 섞였어요

한 묶음 안에서 어떤 줄은 공백으로, 어떤 줄은 탭(Tab) 키로 들여 썼어요. 탭과 공백은 화면에서는 똑같이 보여도 다른 글자예요. 다른 곳에서 코드를 복사해 오거나 Tab 키와 스페이스를 섞어 누르면 생겨요. 들여쓰기는 공백 4칸으로 통일하세요. (관련: 3장)

틀린 코드:

```show
if True:
        print("하나")
	print("둘")
```

고친 코드:

```show
if True:
    print("하나")
    print("둘")
```

## 이름 오류

### NameError: 이름의 철자가 틀렸어요

파이썬이 모르는 이름을 썼어요. 대부분 철자를 틀렸거나 대문자·소문자가 달라요. print 를 prnt 로, total 을 Total 로 쓰는 것처럼 한 글자만 달라도 다른 이름이 돼요. 오류에 나온 이름을 위에서 만든 이름과 한 글자씩 비교해 보세요. (관련: 2장)

틀린 코드:

```show
total = 10
print(totl)
```

고친 코드:

```show
total = 10
print(total)
```

### NameError: 글자에 따옴표가 빠졌어요

글자로 보여 주려던 낱말에 따옴표를 안 붙여서, 파이썬이 그 낱말을 변수 이름으로 알았어요. 따옴표가 없으면 파이썬은 그 낱말을 「상자 이름」으로 보고 찾아요. 그런 상자가 없으니 오류가 나요. 화면에 그대로 보여 줄 글자는 꼭 따옴표로 감싸세요. (관련: 1장)

틀린 코드:

```show
print(hello)
```

고친 코드:

```show
print("hello")
```

### NameError: 만들기 전에 썼어요

변수를 만드는 줄보다 쓰는 줄이 먼저 나왔어요. 파이썬은 위에서 아래로 한 줄씩 실행해요. 아래쪽에서 만들 상자를 위쪽에서 먼저 쓰면 그때는 아직 상자가 없어요. 만드는 줄을 위로 올리세요. (관련: 2장)

틀린 코드:

```show
print(price * 2)
price = 500
```

고친 코드:

```show
price = 500
print(price * 2)
```

### UnboundLocalError: 함수 안에서 바깥 변수를 바꿨어요

함수 안에서 바깥 변수의 값을 바꾸려 했더니, 파이썬이 그 변수를 함수 안 전용 변수로 알았어요. 함수 안에서 count = … 처럼 값을 넣으면 그 이름은 함수 안 전용(지역 변수)이 돼요. 그런데 count + 1 을 계산할 때는 아직 값이 없어요. global 로 바깥 변수라고 알려 주거나, 값을 매개변수로 받고 return 으로 돌려주세요. (관련: 6장)

틀린 코드:

```show
count = 0
def add():
    count = count + 1
add()
print(count)
```

고친 코드:

```show
count = 0
def add():
    global count
    count = count + 1
add()
print(count)
```

### ModuleNotFoundError: 그런 모듈이 없어요

import 로 불러오려는 모듈 이름의 철자가 틀렸거나, 이 컴퓨터에 없는 모듈이에요. math 를 maths 로, random 을 Random 으로 쓰는 것처럼 한 글자만 달라도 다른 이름이에요. 모듈 이름은 모두 소문자인 것이 많아요. 철자가 맞는데도 나오면 따로 설치해야 하는 모듈이에요. (관련: 6장)

틀린 코드:

```show
import maths
print(maths.sqrt(16))
```

고친 코드:

```show
import math
print(math.sqrt(16))
```

## 값의 종류 오류

### TypeError: 글자와 수를 + 로 이었어요

글자와 수는 + 로 바로 이을 수 없어요. 글자 + 글자는 「잇기」, 수 + 수는 「더하기」예요. 글자 + 수는 무엇을 하라는 건지 알 수 없어요. str() 로 수를 글자로 바꾸거나, print 안에서 쉼표(,)로 나눠 쓰세요. (관련: 2장)

틀린 코드:

```show
age = 15
print("내 나이는 " + age + "살")
```

고친 코드:

```show
age = 15
print("내 나이는 " + str(age) + "살")
```

### TypeError: input() 으로 받은 값을 바로 계산했어요

input() 으로 받은 값은 수처럼 보여도 글자예요. 글자로는 빼기·나누기를 할 수 없어요. 키보드로 친 것은 언제나 글자로 들어와요. 계산하려면 int(input()) 이나 float(input()) 처럼 수로 바꿔야 해요. (+ 를 쓰면 「can only concatenate」 오류가 나요.) (관련: 2장)

틀린 코드:

```show
age = input()
print(age - 1)
```

고친 코드:

```show
age = int(input())
print(age - 1)
```

### TypeError: 수를 함수처럼 불렀어요

수(또는 함수가 아닌 값) 뒤에 괄호 ( ) 를 붙여서, 함수처럼 부르려 했어요. 수학에서는 2(x+4) 처럼 곱하기를 생략하지만 파이썬은 * 를 꼭 써야 해요. 또 print = 3, sum = 0 처럼 함수 이름을 변수 이름으로 써 버린 뒤 print() 나 sum() 을 불러도 같은 오류가 나요. (관련: 2장)

틀린 코드:

```show
x = 3
print(2(x + 4))
```

고친 코드:

```show
x = 3
print(2 * (x + 4))
```

### TypeError: 수에 [ ] 를 붙였어요

[ ] 로 몇 번째 칸을 꺼내는 건 리스트나 글자에만 되는데, 수에 썼어요. 1234 의 첫 자리를 꺼내려고 n[0] 처럼 쓰면 생겨요. 수에는 칸이 없어요. str(n)[0] 처럼 글자로 바꾼 뒤 꺼내거나, // 와 % 로 계산하세요. (관련: 7장)

틀린 코드:

```show
n = 1234
print(n[0])
```

고친 코드:

```show
n = 1234
print(str(n)[0])
```

### TypeError: None 으로 계산했어요

값을 돌려주지 않는 함수의 결과(None, 빈 값)로 계산하려 했어요. 함수 안에 return 이 없으면 함수는 None 을 돌려줘요. 그 결과로 더하기를 하면 오류가 나요. 함수 끝에 return 을 썼는지 확인하세요. (관련: 6장)

틀린 코드:

```show
def add(a, b):
    total = a + b

result = add(2, 3)
print(result + 1)
```

고친 코드:

```show
def add(a, b):
    total = a + b
    return total

result = add(2, 3)
print(result + 1)
```

### TypeError: 글자와 수를 크기 비교했어요

input() 으로 받은 글자를 수와 >, <, >= 로 크기 비교했어요. "15" 와 13 은 종류가 달라서 어느 쪽이 큰지 정할 수 없어요. int(input()) 으로 수로 바꿔 받으세요. sorted([3, "10", 7]) 처럼 글자와 수가 섞인 리스트를 정렬해도 같은 오류가 나요. (관련: 3장)

틀린 코드:

```show
age = input()
if age >= 13:
    print("청소년")
```

고친 코드:

```show
age = int(input())
if age >= 13:
    print("청소년")
```

### TypeError: range 에 실수를 넣었어요

range() 에는 정수만 넣을 수 있는데, 3.5 나 10 / 2 같은 실수가 들어갔어요. / 로 나누면 나누어떨어져도 5.0 처럼 늘 실수가 나와요. range 는 「몇 번」을 세야 해서 실수를 받지 않아요. 몫만 구하는 // 를 쓰거나 int() 로 바꾸세요. (관련: 4장)

틀린 코드:

```show
n = 10
for i in range(n / 2):
    print(i)
```

고친 코드:

```show
n = 10
for i in range(n // 2):
    print(i)
```

## 값 오류

### ValueError: int() 로 바꿀 수 없는 글자예요

int() 는 3, 15 같은 정수 모양 글자만 수로 바꿀 수 있어요. 3.5 나 "셋" 은 못 바꿔요. 키로 3.5 처럼 소수를 입력했는데 int(input()) 으로 받으면 생겨요. 소수도 받으려면 float() 를 쓰세요. 수 앞뒤에 글자가 섞여 있어도('3개') 같은 오류가 나요. (관련: 2장)

틀린 코드:

```show
h = int(input())
print(h * 2)
```

고친 코드:

```show
h = float(input())
print(h * 2)
```

### ValueError: 아무것도 안 넣고 int() 로 바꿨어요

입력 칸을 비워 둔 채(빈 줄) 실행해서, 빈 글자를 수로 바꾸려 했어요. 오류 끝의 '' 는 「아무 글자도 없음」이라는 뜻이에요. 입력 칸에 값을 넣는 걸 잊었거나, 줄을 하나 더 띄웠을 때 생겨요. 입력 칸을 확인하고, 비어 있을 수 있으면 if 로 먼저 확인하세요. (관련: 2장)

틀린 코드:

```show
n = int(input())
print(n * 2)
```

고친 코드:

```show
s = input()
if s == "":
    print("아무것도 안 넣었어요")
else:
    print(int(s) * 2)
```

### ValueError: 나눠 담을 상자 수가 안 맞아요

a, b = … 처럼 여러 상자에 나눠 담는데, 오른쪽 값의 개수가 상자 수와 달라요. 「3 5 7」 처럼 세 값을 넣었는데 a, b = input().split() 으로 두 상자에만 담으면 하나가 남아요(too many). 값이 모자라면 not enough 가 나와요. 입력 개수와 상자 수를 맞추세요. (관련: 11장)

틀린 코드:

```show
a, b = input().split()
print(int(a) + int(b))
```

고친 코드:

```show
a, b, c = input().split()
print(int(a) + int(b) + int(c))
```

## 자리 번호 오류

### IndexError: 리스트의 없는 자리

리스트에 없는 번호의 칸을 꺼내려 했어요. 자리 번호는 0부터 세요. 원소가 3개면 번호는 0, 1, 2 뿐이라 nums[3] 은 없어요. range 를 원소 수보다 크게 돌리거나 len(nums) 를 번호로 쓰면 자주 생겨요. (관련: 5장)

틀린 코드:

```show
nums = [3, 5, 8]
for i in range(4):
    print(nums[i])
```

고친 코드:

```show
nums = [3, 5, 8]
for i in range(len(nums)):
    print(nums[i])
```

### IndexError: 글자의 없는 자리

글자(문자열)에 없는 번호의 글자를 꺼내려 했어요. "cat" 은 세 글자라 번호가 0, 1, 2 예요. 마지막 글자를 꺼내려고 word[3] 이나 word[len(word)] 를 쓰면 생겨요. 마지막 글자는 word[-1] 로 꺼내면 편해요. (관련: 7장)

틀린 코드:

```show
word = "cat"
print(word[3])
```

고친 코드:

```show
word = "cat"
print(word[-1])
```

### KeyError: 사전에 없는 이름표

사전(dict)에 없는 이름표(키)로 값을 꺼내려 했어요. 사전에는 넣어 둔 이름표로만 값을 꺼낼 수 있어요. 이름표의 철자가 다르거나 아직 넣지 않았으면 생겨요. 없을 수도 있으면 get(이름표, 기본값) 을 쓰거나 in 으로 먼저 확인하세요. (관련: 11장)

틀린 코드:

```show
scores = {"민수": 90, "지은": 85}
print(scores["하준"])
```

고친 코드:

```show
scores = {"민수": 90, "지은": 85}
print(scores.get("하준", 0))
```

### TypeError: 글자 한 칸을 바꿀 수 없어요

글자(문자열)는 한 번 만들면 한 칸만 바꿔 끼울 수 없어요. 리스트는 nums[0] = 9 처럼 한 칸을 바꿀 수 있지만 글자는 안 돼요. 바꾼 글자를 새로 만들어야 해요. 잘라 붙이거나(슬라이스) replace() 를 쓰세요. (관련: 7장)

틀린 코드:

```show
word = "cat"
word[0] = "b"
print(word)
```

고친 코드:

```show
word = "cat"
word = "b" + word[1:]
print(word)
```

## 계산 오류

### ZeroDivisionError: 0으로 나눴어요

어떤 수를 0으로 나누려 했어요. 수학에서도 0으로는 나눌 수 없어요. 평균을 구할 때 개수가 0인데 합 / 개수 를 하거나, % 나 // 의 오른쪽이 0이면 생겨요. 나누기 전에 if 로 0인지 먼저 확인하세요. (관련: 5장)

틀린 코드:

```show
scores = []
average = sum(scores) / len(scores)
print(average)
```

고친 코드:

```show
scores = []
if len(scores) > 0:
    print(sum(scores) / len(scores))
else:
    print("아직 점수가 없어요")
```

### OverflowError: 실수가 너무 커졌어요

소수점 있는 수(실수)로 계산한 결과가 컴퓨터가 담을 수 있는 크기를 넘었어요. 실수(float)는 담을 수 있는 크기에 끝이 있어요(대략 1 뒤에 0이 308개). 2.0  2000 처럼 실수를 크게 거듭제곱하면 넘쳐요. 정수(int)에는 끝이 없으니 2  2000 처럼 정수로 계산하세요. (관련: 2장)

틀린 코드:

```show
print(2.0 ** 2000)
```

고친 코드:

```show
big = 2 ** 2000
print(len(str(big)), "자리 수")
```

## 함수 오류

### TypeError: 함수에 줄 값이 모자라요

함수가 받기로 한 값(매개변수)보다 적은 수의 값을 넣고 불렀어요. def area(w, h): 처럼 두 값을 받기로 했으면 area(3, 4) 처럼 두 값을 모두 넣어야 해요. 오류 끝에 빠진 매개변수 이름이 나와요. (관련: 6장)

틀린 코드:

```show
def area(w, h):
    return w * h

print(area(3))
```

고친 코드:

```show
def area(w, h):
    return w * h

print(area(3, 4))
```

### TypeError: 함수에 값을 너무 많이 줬어요

함수가 받기로 한 값(매개변수)보다 많은 값을 넣고 불렀어요. 함수를 부를 때 넣는 값의 수는 def 줄의 괄호 안 이름 수와 같아야 해요. 함수를 고쳐 매개변수를 줄였는데 부르는 곳은 그대로 두었을 때 자주 생겨요. (관련: 6장)

틀린 코드:

```show
def area(w, h):
    return w * h

print(area(3, 4, 5))
```

고친 코드:

```show
def area(w, h):
    return w * h

print(area(3, 4))
```

### AttributeError: 그런 기능(메서드)이 없어요

그 값이 가지고 있지 않은 기능(점 뒤의 이름)을 불렀어요. 다른 언어에서 쓰던 이름(push, length)을 쓰거나 철자를 틀리면 생겨요. 리스트에 더하기는 append, 길이는 len(리스트) 예요. 오류에 나온 값의 종류(list, str…)에 맞는 이름을 쓰세요. (관련: 5장)

틀린 코드:

```show
nums = [1, 2]
nums.push(3)
print(nums)
```

고친 코드:

```show
nums = [1, 2]
nums.append(3)
print(nums)
```

### AttributeError: append 결과를 다시 넣었어요

nums = nums.append(3) 처럼 써서, 리스트가 사라지고 None(빈 값)이 들어갔어요. append 는 리스트를 그 자리에서 바꾸고, 돌려주는 값은 None 이에요. 그 None 을 다시 nums 에 넣으면 리스트가 없어져요. 다음 줄에서 nums.append 를 부르면 「None 에는 append 가 없어요」 하고 멈춰요. nums.append(3) 만 쓰세요. (관련: 5장)

틀린 코드:

```show
nums = [1, 2]
nums = nums.append(3)
nums.append(4)
print(nums)
```

고친 코드:

```show
nums = [1, 2]
nums.append(3)
nums.append(4)
print(nums)
```

### RecursionError: 재귀가 끝나지 않아요

함수가 자기 자신을 끝없이 부르다가, 파이썬이 정한 깊이(약 1000번)를 넘었어요. 재귀 함수에는 「여기서 멈춰」 하는 끝 조건(if n <= 1: return 1 같은 것)이 꼭 있어야 해요. 끝 조건이 없거나, n 이 끝 조건 쪽으로 줄지 않으면 생겨요. (관련: 6장)

틀린 코드:

```show
def fact(n):
    return n * fact(n - 1)

print(fact(5))
```

고친 코드:

```show
def fact(n):
    if n <= 1:
        return 1
    return n * fact(n - 1)

print(fact(5))
```

## 실행 오류

### EOFError: 입력이 모자라요

input() 으로 값을 받으려는데 더 이상 들어온 입력이 없어요. 입력 칸에 넣은 줄 수보다 input() 을 더 많이 부르면 생겨요. 「3 5」 처럼 한 줄에 두 값을 넣었으면 input() 한 번으로 받아 split() 으로 나누세요. (관련: 11장)

틀린 코드:

```show
a = input()
b = input()
print(int(a) + int(b))
```

고친 코드:

```show
a, b = input().split()
print(int(a) + int(b))
```

### RuntimeError: 사전을 돌면서 지웠어요

for 로 사전을 하나씩 도는 도중에 이름표를 지우거나 더했어요. 사전을 도는 동안 크기가 바뀌면 파이썬은 「어디까지 봤는지」를 잃어버려서 멈춰요. list(사전) 으로 이름표 목록을 따로 만들어 그것을 돌거나, 남길 것만 새 사전에 모으세요. (관련: 11장)

틀린 코드:

```show
stock = {"연필": 0, "공책": 3}
for k in stock:
    if stock[k] == 0:
        del stock[k]
print(stock)
```

고친 코드:

```show
stock = {"연필": 0, "공책": 3}
for k in list(stock):
    if stock[k] == 0:
        del stock[k]
print(stock)
```

### 실행을 멈췄어요: 반복이 끝나지 않아요

while 반복이 끝나지 않아서 중지 단추로 멈췄어요. while 조건이 언젠가 거짓이 되어야 반복이 끝나요. 반복 안에서 n = n + 1 처럼 값을 바꾸는 줄을 빼먹으면 조건이 영원히 참이라 끝없이 돌아요. (관련: 4장)

틀린 코드:

```show
n = 1
while n <= 3:
    print(n)
```

고친 코드:

```show
n = 1
while n <= 3:
    print(n)
    n = n + 1
```

## 결과가 이상할 때

오류 말은 없는데 생각한 결과와 다르게 나오는 경우예요. 컴퓨터는 시킨 대로 했을 뿐이라 더 찾기 어려워요.

### 0.1 + 0.2 가 0.3 이 아니에요

소수끼리 더했더니 끝에 아주 작은 오차가 붙어서 나와요. 컴퓨터는 수를 0과 1(이진법)로 저장해서 0.1 같은 소수를 정확히 담지 못해요. 화면에 보여 줄 때 round(값, 자릿수) 로 반올림하세요. (관련: 2장)

이상한 결과가 나오는 코드:

```show
print(0.1 + 0.2)
```

고친 코드:

```show
print(round(0.1 + 0.2, 2))
```

### 나눴더니 소수가 나와요(/ 와 //)

사탕 7개를 2명에게 나눠 한 사람 몫을 구했는데 3.5 개가 나왔어요. / 는 소수까지 정확히 나누고, // 는 몫(정수 부분)만 구해요. 나머지는 % 로 구해요. 개수·몫을 구할 때는 // 를 쓰세요. (관련: 2장)

이상한 결과가 나오는 코드:

```show
candy = 7
print(candy / 2)
```

고친 코드:

```show
candy = 7
print(candy // 2)
print(candy % 2)
```

### range 가 끝 수까지 안 가요

1부터 5까지 세려고 range(1, 5) 를 썼는데 4까지만 나와요. range(시작, 끝) 은 끝 수 바로 앞에서 멈춰요. 5까지 세려면 range(1, 6) 처럼 끝을 하나 더 크게 쓰세요. (관련: 4장)

이상한 결과가 나오는 코드:

```show
for i in range(1, 5):
    print(i)
```

고친 코드:

```show
for i in range(1, 6):
    print(i)
```

### 합이 마지막 값만 나와요

1, 2, 3 을 모두 더하려 했는데 합이 3 으로 나와요. total = 0 이 반복 안에 있어서 돌 때마다 합 상자가 0으로 비워져요. 합 상자는 반복이 시작되기 전에 한 번만 0으로 만드세요. (관련: 4장)

이상한 결과가 나오는 코드:

```show
for n in [1, 2, 3]:
    total = 0
    total = total + n
print(total)
```

고친 코드:

```show
total = 0
for n in [1, 2, 3]:
    total = total + n
print(total)
```

### 결과가 여러 번 찍혀요(print 들여쓰기)

합을 한 번만 보여 주려 했는데 중간 합까지 여러 줄 나와요. print 줄이 반복 안쪽으로 들여 쓰여 있어서 돌 때마다 찍혀요. 마지막에 한 번만 보여 주려면 print 를 반복 바깥(들여쓰기 없이)으로 빼세요. (관련: 4장)

이상한 결과가 나오는 코드:

```show
total = 0
for n in [1, 2, 3]:
    total = total + n
    print(total)
```

고친 코드:

```show
total = 0
for n in [1, 2, 3]:
    total = total + n
print(total)
```

### 95점이 C 등급이 나와요(if 순서)

95점인데 A 가 아니라 C 가 나와요. if·elif 는 위에서부터 보다가 처음 참인 곳 하나만 실행해요. 95 >= 70 이 먼저 참이라 아래는 보지도 않아요. 좁은(높은) 조건부터 위에 쓰세요. (관련: 3장)

이상한 결과가 나오는 코드:

```show
score = 95
if score >= 70:
    print("C")
elif score >= 80:
    print("B")
elif score >= 90:
    print("A")
```

고친 코드:

```show
score = 95
if score >= 90:
    print("A")
elif score >= 80:
    print("B")
elif score >= 70:
    print("C")
```

### 아니라고 했는데 「좋아요!」가 나와요(or 뒤 값)

"아니"라고 답했는데도 if 안쪽이 실행돼서 「좋아요!」가 나와요. or 는 양쪽을 따로따로 봐요. answer == "응" or "네" 에서 오른쪽 "네" 는 비교가 아니라 글자 하나라서, 빈 글자가 아니면 늘 참으로 쳐요. or 양쪽에 비교를 모두 쓰세요(answer == "응" or answer == "네"). answer in ["응", "네"] 로 써도 돼요. (관련: 3장)

이상한 결과가 나오는 코드:

```show
answer = "아니"
if answer == "응" or "네":
    print("좋아요!")
else:
    print("알겠어요")
```

고친 코드:

```show
answer = "아니"
if answer == "응" or answer == "네":
    print("좋아요!")
else:
    print("알겠어요")
```

### 9 가 10 보다 크다고 나와요

두 수를 입력받아 큰 수를 골랐는데 10 이 아니라 9 가 나와요. input() 으로 받은 값은 글자라서 사전 순서처럼 첫 글자부터 비교해요. "9" 의 첫 글자 9 가 "10" 의 첫 글자 1 보다 커요. int() 로 수로 바꾼 뒤 비교하세요. (관련: 3장)

이상한 결과가 나오는 코드:

```show
a = input()
b = input()
print(max(a, b))
```

고친 코드:

```show
a = int(input())
b = int(input())
print(max(a, b))
```

### 3 × 2 가 33 이 나와요

입력한 3 에 2를 곱했는데 6 이 아니라 33 이 나와요. input() 으로 받은 "3" 은 글자예요. 글자 * 2 는 「글자를 두 번 이어 붙이기」라서 33 이 돼요. int(input()) 으로 수로 바꿔 받으세요. (관련: 2장)

이상한 결과가 나오는 코드:

```show
n = input()
print(n * 2)
```

고친 코드:

```show
n = int(input())
print(n * 2)
```

### 정렬했는데 100 이 9 보다 앞에 와요

입력받은 수들을 정렬했는데 9, 10, 100 이 아니라 10, 100, 9 차례로 나와요. split() 으로 자른 조각은 글자라서 사전에서 낱말 찾듯 첫 글자부터 견줘요. "1" 이 "9" 보다 앞이라 "100" 이 "9" 앞에 서요. 정렬하기 전에 int() 로 하나씩 수로 바꾸세요. (관련: 10장)

이상한 결과가 나오는 코드:

```show
nums = input().split()
print(sorted(nums))
```

고친 코드:

```show
nums = [int(x) for x in input().split()]
print(sorted(nums))
```

### 복사한 리스트를 바꿨더니 원래 것도 바뀌어요

b 에만 4를 넣었는데 a 를 보여 주니 a 에도 4가 들어 있어요. b = a 는 리스트를 복사하지 않고 같은 리스트에 이름표만 하나 더 붙여요. 따로 쓰려면 b = a.copy() 나 b = a[:] 로 새 리스트를 만드세요. (관련: 5장)

이상한 결과가 나오는 코드:

```show
a = [1, 2, 3]
b = a
b.append(4)
print(a)
```

고친 코드:

```show
a = [1, 2, 3]
b = a.copy()
b.append(4)
print(a)
```

### 반복하면서 지웠더니 몇 개가 남아요

짝수를 모두 지우려 했는데 짝수 4 가 그대로 남아 있어요. 반복하는 도중에 리스트에서 지우면 뒤 원소들이 한 칸씩 앞으로 당겨져서 하나를 건너뛰어요. 지우지 말고 남길 것만 모아 새 리스트를 만드세요. (관련: 5장)

이상한 결과가 나오는 코드:

```show
nums = [2, 4, 5, 6]
for n in nums:
    if n % 2 == 0:
        nums.remove(n)
print(nums)
```

고친 코드:

```show
nums = [2, 4, 5, 6]
odds = []
for n in nums:
    if n % 2 != 0:
        odds.append(n)
print(odds)
```

### 표의 한 칸을 바꿨더니 모든 줄이 바뀌어요

첫째 줄 첫째 칸만 5로 바꿨는데 둘째 줄 첫째 칸도 5가 됐어요. [[0] * 3] * 2 는 줄 리스트 하나를 만들고 그 줄에 이름표만 두 번 붙여요. 그래서 모든 줄이 사실은 같은 줄이에요. 줄마다 새 리스트를 만들려면 [[0] * 3 for _ in range(2)] 처럼 쓰세요. (관련: 9장)

이상한 결과가 나오는 코드:

```show
grid = [[0] * 3] * 2
grid[0][0] = 5
print(grid)
```

고친 코드:

```show
grid = [[0] * 3 for _ in range(2)]
grid[0][0] = 5
print(grid)
```

### 정렬한 리스트가 None 이에요

리스트를 정렬해서 보여 주려 했는데 None 이 나와요. .sort() 는 리스트를 그 자리에서 정렬하고 돌려주는 값은 None 이에요. 그래서 nums = nums.sort() 를 하면 nums 에 None 이 들어가요. nums.sort() 만 쓰거나, 새 리스트가 필요하면 nums = sorted(nums) 를 쓰세요. (관련: 10장)

이상한 결과가 나오는 코드:

```show
nums = [3, 1, 2]
nums = nums.sort()
print(nums)
```

고친 코드:

```show
nums = [3, 1, 2]
nums.sort()
print(nums)
```

### 함수 결과가 None 이에요(print 와 return)

함수 결과를 받아 보여 줬더니 값 아래에 None 이 나와요. 함수 안의 print 는 화면에 보여 주기만 하고 값을 돌려주지 않아요. 돌려주는 값이 없으면 결과는 None 이에요. 값을 돌려주려면 return 을 쓰세요. (관련: 6장)

이상한 결과가 나오는 코드:

```show
def double(x):
    print(x * 2)

result = double(4)
print(result)
```

고친 코드:

```show
def double(x):
    return x * 2

result = double(4)
print(result)
```

### 실행했는데 아무것도 안 나와요(함수를 안 불렀어요)

함수를 만들었는데 실행하니 화면에 아무것도 안 나와요. def 는 함수를 「만들어 두기만」 해요. 실제로 실행하려면 맨 아래에 hello() 처럼 함수 이름과 괄호를 써서 불러야 해요. (관련: 6장)

이상한 결과가 나오는 코드:

```show
def hello():
    print("안녕")
```

고친 코드:

```show
def hello():
    print("안녕")

hello()
```

### 함수를 부를 때마다 지난 값이 남아 있어요

함수를 두 번 불렀는데, 두 번째 결과에 첫 번째에 넣은 값까지 들어 있어요. 기본값 [] 는 함수를 만들 때 딱 한 번만 만들어지고, 부를 때마다 그 같은 리스트를 다시 써요. 그래서 넣은 값이 계속 쌓여요. 기본값은 None 으로 두고, 함수 안에서 None 이면 새 리스트를 만드세요. (관련: 6장)

이상한 결과가 나오는 코드:

```show
def add(x, box=[]):
    box.append(x)
    return box

print(add(1))
print(add(2))
```

고친 코드:

```show
def add(x, box=None):
    if box is None:
        box = []
    box.append(x)
    return box

print(add(1))
print(add(2))
```

### round(2.5) 가 3 이 아니라 2 예요

2.5 를 반올림했는데 3 이 아니라 2 가 나와요. 파이썬 round() 는 딱 절반(.5)일 때 짝수 쪽으로 보내요(2.5 → 2, 3.5 → 4). 학교에서 배운 반올림이 필요하면 양수일 때 int(x + 0.5) 를 쓰세요. (관련: 2장)

이상한 결과가 나오는 코드:

```show
x = 2.5
print(round(x))
```

고친 코드:

```show
x = 2.5
print(int(x + 0.5))
```

### 한 줄로 찍고 싶은데 줄이 바뀌어요

0 1 2 를 한 줄에 보여 주고 싶은데 한 줄에 하나씩 나와요. print 는 다 쓰고 나면 저절로 줄을 바꿔요. 줄을 바꾸지 않으려면 print(i, end=" ") 처럼 end 로 끝에 붙일 글자를 정하세요. (관련: 1장)

이상한 결과가 나오는 코드:

```show
for i in range(3):
    print(i)
```

고친 코드:

```show
for i in range(3):
    print(i, end=" ")
```

### while 반복이 한 번도 안 돌아요

3, 2, 1 을 세고 발사하려 했는데 「발사!」 만 나와요. while 은 조건이 참인 동안 돌아요. n = 3 인데 조건이 n < 0 이면 처음부터 거짓이라 한 번도 안 돌아요. 「언제까지 돌지」를 조건으로 쓰세요(n > 0). (관련: 4장)

이상한 결과가 나오는 코드:

```show
n = 3
while n < 0:
    print(n)
    n = n - 1
print("발사!")
```

고친 코드:

```show
n = 3
while n > 0:
    print(n)
    n = n - 1
print("발사!")
```
