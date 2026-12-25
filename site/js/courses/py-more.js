// Python 과정 2부(확인-100개-설계.html, 2026-12-08 승인): 기존 6단원에 2개씩 + 새 단원 5개 + 프로젝트 3개 = 61개.
// py.js 가 이 실습들을 가져와 단원 차례대로 합친다. 1~3단원 실습에는 f-string 을 쓰지 않는다(4단원부터 배움).
export default [
  // ---------- 1단원 출력과 값 (+2) ----------
  {
    id: 'py-u1-07', unit: 'u1', kind: 'blank', title: '여러 값을 한 줄에 보여 주기', time: 5,
    lead: 'print()에 값을 쉼표로 여러 개 넣으면 한 줄에 띄어 써서 보여 줘요. 사이에 빈칸 대신 다른 글자를 넣고 싶으면 맨 끝에 sep="…"을 적어요. sep는 "사이에 넣을 글자"라는 뜻이에요.',
    task: '빈칸을 채워 과일 이름 사이에 쉼표와 빈칸이 들어간 "사과, 배, 귤"이 나오게 하세요.',
    hints: ['sep= 뒤에는 사이에 넣을 글자를 따옴표로 감싸 적어요.', '쉼표 다음에 빈칸 하나가 있어요.', 'print("사과", "배", "귤", sep=", ")'],
    starter: 'print("사과", "배", "귤", sep=___)',
    solution: 'print("사과", "배", "귤", sep=", ")',
    cases: [{ stdin: [], expected: '사과, 배, 귤' }],
    note: 'print(값, 값, sep="사이 글자") — 기본은 빈칸 하나예요.'
  },
  {
    id: 'py-u1-08', unit: 'u1', kind: 'write', title: '소수점 자리 맞춰 가격표 만들기', time: 7,
    lead: '나눗셈 결과는 10000 / 3 = 3333.3333…처럼 길어질 수 있어요. round(값, 1)은 소수 첫째 자리까지 반올림해 줘요. round(값)처럼 자리를 안 쓰면 정수로 반올림해요. 단, 딱 절반(2.5)일 때는 짝수 쪽(2)으로 가요. 사전 「round(2.5) 가 3 이 아니라 2 예요」를 보세요.',
    task: '3개 묶음이 10000원, 7개 묶음이 25000원이에요. 한 개당 가격을 소수 첫째 자리까지 보여 주세요.\n3개 묶음 1개당 3333.3\n7개 묶음 1개당 3571.4',
    hints: ['한 개당 가격은 묶음 값 / 개수예요.', 'round(10000 / 3, 1) 은 3333.3이에요.', 'print("3개 묶음 1개당", round(10000 / 3, 1))\nprint("7개 묶음 1개당", round(25000 / 7, 1))'],
    starter: '# 한 개당 가격을 소수 첫째 자리까지 보여 주세요\n',
    solution: 'print("3개 묶음 1개당", round(10000 / 3, 1))\nprint("7개 묶음 1개당", round(25000 / 7, 1))',
    cases: [{ stdin: [], expected: '3개 묶음 1개당 3333.3\n7개 묶음 1개당 3571.4' }],
    note: 'round(값, 자리 수) — 반올림'
  },

  // ---------- 2단원 변수와 계산 (+2) ----------
  {
    id: 'py-u2-07', unit: 'u2', kind: 'blank', title: '거스름돈을 동전으로 나누기', time: 6,
    lead: '// 는 나눗셈의 몫, % 는 나머지예요. 780원을 500원짜리로 바꾸면 780 // 500 = 1개, 남는 돈은 780 % 500 = 280원이에요. 이렇게 큰 동전부터 차례로 바꿔 나가요. 마지막 세 줄의 str(수)는 수를 글자로 바꿔 줘요. 글자끼리는 + 로 빈칸 없이 이어 붙일 수 있어서, str(1) + "개" 는 1개가 돼요.',
    task: '빈칸을 채워 780원이 500원 1개, 100원 2개, 10원 8개로 나뉘게 하세요.',
    hints: ['100원짜리 개수는 남은 돈을 100으로 나눈 몫이에요.', '몫을 구하는 기호는 // 예요.', 'c100 = money // 100'],
    starter: 'money = 780\nc500 = money // 500\nmoney = money % 500\nc100 = money ___ 100\nmoney = money % 100\nc10 = money // 10\nprint("500원", str(c500) + "개")\nprint("100원", str(c100) + "개")\nprint("10원", str(c10) + "개")',
    solution: 'money = 780\nc500 = money // 500\nmoney = money % 500\nc100 = money // 100\nmoney = money % 100\nc10 = money // 10\nprint("500원", str(c500) + "개")\nprint("100원", str(c100) + "개")\nprint("10원", str(c10) + "개")',
    cases: [{ stdin: [], expected: '500원 1개\n100원 2개\n10원 8개' }],
    note: 'a // b 몫 · a % b 나머지 · str(1) + "개" → 1개 (수를 글자로 바꿔 빈칸 없이 붙이기)'
  },
  {
    id: 'py-u2-08', unit: 'u2', kind: 'write', title: '분을 시간과 분으로 바꾸기', time: 7,
    lead: '1시간은 60분이에요. 분을 60으로 나눈 몫이 시간, 나머지가 남는 분이에요. 앞 실습에서 본 str()을 다시 써요. print(2, "시간")은 "2 시간"처럼 띄어 쓰지만, str(2) + "시간"은 수를 글자로 바꿔 빈칸 없이 붙여서 "2시간"이 돼요.',
    task: '분을 입력받아 "2시간 5분"처럼 보여 주세요(수와 "시간" 사이에 빈칸이 없어요). 125를 넣으면 2시간 5분, 59를 넣으면 0시간 59분이에요.',
    hints: ['m = int(input()) 으로 분을 받아요. 시간은 m // 60, 남는 분은 m % 60 이에요.', 'str(m // 60) + "시간" 처럼 수를 글자로 바꿔 붙이고, 시간과 분 사이는 print의 쉼표로 띄어요.', 'm = int(input())\nprint(str(m // 60) + "시간", str(m % 60) + "분")'],
    starter: '# 분을 입력받아 시간과 분으로 바꿔 보여 주세요\n',
    solution: 'm = int(input())\nprint(str(m // 60) + "시간", str(m % 60) + "분")',
    cases: [{ stdin: ['125'], expected: '2시간 5분' }, { stdin: ['59'], expected: '0시간 59분' }, { stdin: ['60'], expected: '1시간 0분' }],
    note: '몫과 나머지로 단위를 바꿔요(분→시간, 초→분, 원→동전).'
  },

  // ---------- 3단원 조건 (+2) ----------
  {
    id: 'py-u3-07', unit: 'u3', kind: 'blank', title: '짝수 홀수 알려 주기', time: 5,
    lead: '2로 나눈 나머지가 0이면 짝수, 1이면 홀수예요. n % 2 로 나머지를 구해 if로 가르면 돼요.',
    task: '빈칸을 채워 입력한 수가 짝수인지 홀수인지 알려 주세요. 7을 넣으면 홀수, 10을 넣으면 짝수예요.',
    hints: ['짝수는 2로 나눈 나머지가 몇일까요?', 'n % 2 == 0 이면 짝수예요.', 'if n % 2 == 0:'],
    starter: 'n = int(input())\nif n % 2 == ___:\n    print("짝수")\nelse:\n    print("홀수")',
    solution: 'n = int(input())\nif n % 2 == 0:\n    print("짝수")\nelse:\n    print("홀수")',
    cases: [{ stdin: ['7'], expected: '홀수' }, { stdin: ['10'], expected: '짝수' }, { stdin: ['0'], expected: '짝수' }],
    note: 'n % 2 == 0 → 짝수'
  },
  {
    id: 'py-u3-08', unit: 'u3', kind: 'write', title: '윤년 판별하기', time: 8,
    lead: '2월이 29일까지 있는 해를 윤년이라고 해요. 4로 나누어떨어지면 윤년인데, 100으로 나누어떨어지면 평년이에요. 그래도 400으로 나누어떨어지면 다시 윤년이에요. and(그리고)와 or(또는)로 조건을 이어 써요.',
    task: '연도를 입력받아 "윤년" 또는 "평년"을 보여 주세요. 2024는 윤년, 1900은 평년, 2000은 윤년이에요.',
    hints: ['y = int(input()) 으로 받아요.', '(4로 나누어떨어지고 100으로는 안 나누어떨어짐) 또는 (400으로 나누어떨어짐)', 'y = int(input())\nif (y % 4 == 0 and y % 100 != 0) or y % 400 == 0:\n    print("윤년")\nelse:\n    print("평년")'],
    starter: '# 연도를 입력받아 윤년인지 알려 주세요\n',
    solution: 'y = int(input())\nif (y % 4 == 0 and y % 100 != 0) or y % 400 == 0:\n    print("윤년")\nelse:\n    print("평년")',
    cases: [{ stdin: ['2024'], expected: '윤년' }, { stdin: ['1900'], expected: '평년' }, { stdin: ['2000'], expected: '윤년' }, { stdin: ['2023'], expected: '평년' }],
    note: '!= 는 "같지 않다", 괄호로 먼저 따질 조건을 묶어요.'
  },

  // ---------- 4단원 반복 (+2) ----------
  {
    id: 'py-u4-07', unit: 'u4', kind: 'blank', title: '10부터 거꾸로 세기', time: 5,
    lead: 'range(시작, 끝, 간격)에서 간격을 -1로 하면 거꾸로 세요. range(10, 0, -1)은 10, 9, …, 1이에요. 끝 수 0은 들어가지 않아요.',
    task: '빈칸을 채워 10부터 1까지 거꾸로 센 뒤 "발사!"가 나오게 하세요.',
    hints: ['세 번째 칸은 한 번에 얼마씩 움직일지예요.', '하나씩 줄어들어야 해요.', 'for i in range(10, 0, -1):'],
    starter: 'for i in range(10, 0, ___):\n    print(i)\nprint("발사!")',
    solution: 'for i in range(10, 0, -1):\n    print(i)\nprint("발사!")',
    cases: [{ stdin: [], expected: '10\n9\n8\n7\n6\n5\n4\n3\n2\n1\n발사!' }],
    note: 'range(시작, 끝, 간격) — 끝은 들어가지 않아요.'
  },
  {
    id: 'py-u4-08', unit: 'u4', kind: 'write', title: '0을 넣을 때까지 더하기', time: 8,
    lead: '몇 개를 입력할지 모를 때는 "끝 표시"를 정해요. 여기서는 0을 넣으면 끝이에요. 먼저 하나를 받고, 0이 아닌 동안 더한 뒤 다음 수를 받아요.',
    task: '수를 한 줄에 하나씩 입력받다가 0이 나오면 멈추고 "합계 10"처럼 보여 주세요. 5, 3, 2, 0을 넣으면 합계 10이에요.',
    hints: ['total = 0 으로 시작하고, n = int(input()) 으로 첫 수를 받아요.', 'while n != 0: 안에서 total에 더하고 다음 수를 다시 받아요.', 'total = 0\nn = int(input())\nwhile n != 0:\n    total = total + n\n    n = int(input())\nprint(f"합계 {total}")'],
    starter: '# 0이 나올 때까지 더해 보세요\n',
    solution: 'total = 0\nn = int(input())\nwhile n != 0:\n    total = total + n\n    n = int(input())\nprint(f"합계 {total}")',
    cases: [{ stdin: ['5', '3', '2', '0'], expected: '합계 10' }, { stdin: ['0'], expected: '합계 0' }, { stdin: ['100', '-30', '0'], expected: '합계 70' }],
    note: '끝 표시(0)를 정해 두면 몇 개든 입력받을 수 있어요.'
  },

  // ---------- 5단원 묶음 자료 (+2) ----------
  {
    id: 'py-u5-07', unit: 'u5', kind: 'blank', title: '목록을 거꾸로 보여 주기', time: 5,
    lead: 'reversed(리스트)는 리스트를 뒤에서부터 하나씩 꺼내 줘요. 원래 리스트는 바뀌지 않아요.',
    task: '빈칸을 채워 장보기 목록을 마지막 것부터 보여 주세요.',
    hints: ['빈칸에는 "거꾸로"라는 뜻의 영어 단어가 들어가요.', 'reversed(items) 처럼 써요.', 'for item in reversed(items):'],
    starter: 'items = ["우유", "빵", "달걀"]\nfor item in ___(items):\n    print(item)',
    solution: 'items = ["우유", "빵", "달걀"]\nfor item in reversed(items):\n    print(item)',
    cases: [{ stdin: [], expected: '달걀\n빵\n우유' }],
    note: 'reversed(리스트) — 뒤에서부터 하나씩'
  },
  {
    id: 'py-u5-08', unit: 'u5', kind: 'write', title: '두 목록 짝지어 보여 주기', time: 7,
    lead: '과목 리스트와 점수 리스트처럼 같은 자리끼리 짝인 리스트가 두 개 있을 때, zip(a, b)를 쓰면 두 리스트에서 하나씩 짝지어 꺼내 줘요. for 과목, 점수 in zip(…): 처럼 이름을 두 개 써요.',
    task: 'subjects = ["국어", "수학", "영어"], scores = [90, 85, 77]을 짝지어 "국어: 90점"처럼 세 줄로 보여 주세요.',
    hints: ['두 리스트를 먼저 만들어요.', 'for s, p in zip(subjects, scores):', 'subjects = ["국어", "수학", "영어"]\nscores = [90, 85, 77]\nfor s, p in zip(subjects, scores):\n    print(f"{s}: {p}점")'],
    starter: '# 두 리스트를 짝지어 보여 주세요\n',
    solution: 'subjects = ["국어", "수학", "영어"]\nscores = [90, 85, 77]\nfor s, p in zip(subjects, scores):\n    print(f"{s}: {p}점")',
    cases: [{ stdin: [], expected: '국어: 90점\n수학: 85점\n영어: 77점' }],
    note: 'zip(a, b) — 같은 자리끼리 짝지어 꺼내기'
  },

  // ---------- 6단원 함수 (+2) ----------
  {
    id: 'py-u6-07', unit: 'u6', kind: 'blank', title: '참·거짓을 돌려주는 함수', time: 6,
    lead: '함수는 True(참)나 False(거짓)를 돌려줄 수도 있어요. 이런 함수는 if 뒤에 바로 써서 "짝수이면"처럼 읽기 좋은 코드를 만들어요.',
    task: '빈칸을 채워 is_even(4)는 True, is_even(7)은 False가 되게 하세요.',
    hints: ['짝수는 2로 나눈 나머지가 0이에요.', '"같다"를 묻는 기호는 = 두 개예요.', 'return n % 2 == 0'],
    starter: 'def is_even(n):\n    return n % 2 ___ 0\n\nprint(is_even(4))\nprint(is_even(7))\nif is_even(10):\n    print("10은 짝수")',
    solution: 'def is_even(n):\n    return n % 2 == 0\n\nprint(is_even(4))\nprint(is_even(7))\nif is_even(10):\n    print("10은 짝수")',
    cases: [{ stdin: [], expected: 'True\nFalse\n10은 짝수' }],
    note: 'return 조건 — 조건이 맞으면 True, 아니면 False를 돌려줘요.'
  },
  {
    id: 'py-u6-08', unit: 'u6', kind: 'write', title: '함수 안에서 함수 부르기', time: 8,
    lead: '함수 안에서 다른 함수를 부를 수 있어요. 작은 함수를 먼저 만들고, 그것을 써서 큰 함수를 만들면 코드가 읽기 쉬워져요.',
    task: '제곱을 돌려주는 square(x)를 만들고, 그것을 써서 두 수의 제곱의 합을 돌려주는 sum_squares(a, b)를 만드세요. 두 수를 입력받아 결과를 보여 주세요. 3과 4를 넣으면 25예요.',
    hints: ['def square(x): return x * x', 'def sum_squares(a, b): 안에서 square(a) + square(b) 를 돌려줘요.', 'def square(x):\n    return x * x\n\ndef sum_squares(a, b):\n    return square(a) + square(b)\n\na = int(input())\nb = int(input())\nprint(sum_squares(a, b))'],
    starter: '# square 와 sum_squares 함수를 만들어 보세요\n',
    solution: 'def square(x):\n    return x * x\n\ndef sum_squares(a, b):\n    return square(a) + square(b)\n\na = int(input())\nb = int(input())\nprint(sum_squares(a, b))',
    cases: [{ stdin: ['3', '4'], expected: '25' }, { stdin: ['1', '2'], expected: '5' }, { stdin: ['0', '7'], expected: '49' }],
    note: '작은 함수를 모아 큰 함수를 만들어요.'
  },

  // ---------- 7단원 글자 다루기(문자열) ----------
  {
    id: 'py-u7-01', unit: 'u7', kind: 'read', title: '글자 수 세기', time: 4,
    lead: 'len()은 리스트의 개수뿐 아니라 글자의 수도 세어 줘요. 빈칸도 한 글자로 세요.',
    task: '실행해 보고, "안녕 파이썬"이 왜 6글자인지 생각해 보세요.',
    hints: ['len("코딩랩")은 3이에요.', '빈칸도 한 글자예요.', '그대로 실행하면 완료돼요.'],
    starter: 'word = "코딩랩"\nprint(len(word))\nsentence = "안녕 파이썬"\nprint(len(sentence))',
    solution: 'word = "코딩랩"\nprint(len(word))\nsentence = "안녕 파이썬"\nprint(len(sentence))',
    cases: [{ stdin: [], expected: '3\n6' }],
    note: 'len(글자) — 글자 수(빈칸 포함)'
  },
  {
    id: 'py-u7-02', unit: 'u7', kind: 'follow', title: '이름 붙여 인사말 만들기', time: 4,
    lead: '글자끼리 + 로 이어 붙일 수 있어요. 글자 * 3 은 같은 글자를 세 번 이어 붙여요.',
    task: '예제를 그대로 실행하고, name을 내 이름으로 바꿔 봐도 좋아요.',
    hints: ['"안녕, " + name + "!" 은 세 조각을 이어 붙여요.', 'name * 3 은 이름을 세 번 붙여요.', '그대로 실행하면 완료돼요.'],
    starter: 'name = "지민"\ngreeting = "안녕, " + name + "!"\nprint(greeting)\nprint(name * 3)',
    solution: 'name = "지민"\ngreeting = "안녕, " + name + "!"\nprint(greeting)\nprint(name * 3)',
    cases: [{ stdin: [], expected: '안녕, 지민!\n지민지민지민' }],
    note: '글자 + 글자 → 이어 붙이기 · 글자 * 수 → 되풀이'
  },
  {
    id: 'py-u7-03', unit: 'u7', kind: 'change', title: '앞 세 글자만 꺼내기', time: 5,
    lead: '글자도 리스트처럼 자리 번호가 0부터 있어요. word[시작:끝]은 시작부터 끝 바로 앞까지 잘라 줘요. word[-3:]은 뒤에서 세 글자예요.',
    task: '지금은 앞 두 글자 "pr"만 나와요. 한 곳을 고쳐 앞 세 글자 "pro"가 나오게 하세요.',
    hints: ['끝 번호는 들어가지 않아요.', '[0:2]는 0, 1번 두 글자예요.', 'print(word[0:3])'],
    starter: 'word = "programming"\nprint(word[0:2])\nprint(word[-3:])',
    solution: 'word = "programming"\nprint(word[0:3])\nprint(word[-3:])',
    cases: [{ stdin: [], expected: 'pro\ning' }],
    note: 'word[시작:끝] — 끝은 빼고 잘라요. 음수는 뒤에서 세요.'
  },
  {
    id: 'py-u7-04', unit: 'u7', kind: 'blank', title: '글자 바꾸기', time: 5,
    lead: '글자.replace(찾을 글자, 바꿀 글자)는 찾은 곳을 모두 바꾼 새 글자를 돌려줘요.',
    task: '빈칸을 채워 "나는 바나나가 좋아"가 나오게 하세요.',
    hints: ['두 번째 칸에는 바꿔 넣을 글자가 들어가요.', '따옴표로 감싸야 해요.', 'print(s.replace("사과", "바나나"))'],
    starter: 's = "나는 사과가 좋아"\nprint(s.replace("사과", ___))',
    solution: 's = "나는 사과가 좋아"\nprint(s.replace("사과", "바나나"))',
    cases: [{ stdin: [], expected: '나는 바나나가 좋아' }],
    note: '글자.replace(옛것, 새것)'
  },
  {
    id: 'py-u7-05', unit: 'u7', kind: 'change', title: '대문자로 바꾸기', time: 5,
    lead: '영어 글자는 .upper()로 모두 대문자, .lower()로 모두 소문자로 바꿀 수 있어요.',
    task: '지금은 소문자로 나와요. 한 곳을 고쳐 "HELLO PYTHON"이 나오게 하세요.',
    hints: ['고칠 곳은 .lower() 부분이에요.', '대문자는 영어로 upper case예요.', 'print(word.upper())'],
    starter: 'word = "Hello Python"\nprint(word.lower())',
    solution: 'word = "Hello Python"\nprint(word.upper())',
    cases: [{ stdin: [], expected: 'HELLO PYTHON' }],
    note: '.upper() 대문자 · .lower() 소문자'
  },
  {
    id: 'py-u7-06', unit: 'u7', kind: 'blank', title: '한 글자씩 꺼내 보기', time: 5,
    lead: 'for 글자 in 단어: 는 단어에서 한 글자씩 차례로 꺼내 줘요. 리스트에서 하나씩 꺼내는 것과 같아요.',
    task: '빈칸을 채워 "파이썬"을 한 글자씩 한 줄에 하나씩 보여 주세요.',
    hints: ['빈칸에는 글자를 꺼낼 변수 이름이 들어가요.', '첫 줄에서 만든 변수예요.', 'for ch in word:'],
    starter: 'word = "파이썬"\nfor ch in ___:\n    print(ch)',
    solution: 'word = "파이썬"\nfor ch in word:\n    print(ch)',
    cases: [{ stdin: [], expected: '파\n이\n썬' }],
    note: 'for 글자 in 단어: — 한 글자씩'
  },
  {
    id: 'py-u7-07', unit: 'u7', kind: 'write', title: '특정 글자 몇 번 나오나', time: 8,
    lead: '한 글자씩 꺼내며 찾는 글자와 같은지 세면, 몇 번 나오는지 알 수 있어요.',
    task: '첫 줄에 문장, 둘째 줄에 찾을 글자를 입력받아 "a 3번"처럼 보여 주세요. banana에서 a를 찾으면 a 3번이에요.',
    hints: ['s = input(), ch = input() 으로 받고 count = 0 으로 시작해요.', 'for c in s: 안에서 c == ch 이면 count를 1 늘려요.', 's = input()\nch = input()\ncount = 0\nfor c in s:\n    if c == ch:\n        count = count + 1\nprint(f"{ch} {count}번")'],
    starter: '# 문장과 글자를 입력받아 몇 번 나오는지 세어 보세요\n',
    solution: 's = input()\nch = input()\ncount = 0\nfor c in s:\n    if c == ch:\n        count = count + 1\nprint(f"{ch} {count}번")',
    cases: [{ stdin: ['banana', 'a'], expected: 'a 3번' }, { stdin: ['사과 사과 바나나', '사'], expected: '사 2번' }, { stdin: ['hello', 'z'], expected: 'z 0번' }],
    note: '글자.count(찾을 글자) 한 줄로도 셀 수 있어요.'
  },
  {
    id: 'py-u7-08', unit: 'u7', kind: 'write', title: '거꾸로 읽어도 같은 말인가', time: 8,
    lead: 'word[::-1]은 글자를 거꾸로 뒤집어 줘요. "기러기"처럼 거꾸로 읽어도 같은 말은 뒤집은 것과 원래 것이 같아요.',
    task: '단어를 입력받아 첫 줄에 뒤집은 단어, 둘째 줄에 "같아요" 또는 "달라요"를 보여 주세요.',
    hints: ['s = input() 으로 받고 r = s[::-1] 로 뒤집어요.', 'if s == r: 로 견줘요.', 's = input()\nr = s[::-1]\nprint(r)\nif s == r:\n    print("같아요")\nelse:\n    print("달라요")'],
    starter: '# 거꾸로 읽어도 같은지 알아보세요\n',
    solution: 's = input()\nr = s[::-1]\nprint(r)\nif s == r:\n    print("같아요")\nelse:\n    print("달라요")',
    cases: [{ stdin: ['토마토'], expected: '토마토\n같아요' }, { stdin: ['파이썬'], expected: '썬이파\n달라요' }, { stdin: ['level'], expected: 'level\n같아요' }],
    note: 'word[::-1] — 거꾸로 뒤집기'
  },

  // ---------- 8단원 반복 더 깊게 ----------
  {
    id: 'py-u8-01', unit: 'u8', kind: 'read', title: '반복 안의 반복: 구구단 표', time: 5,
    lead: 'for 안에 for를 넣으면, 바깥이 한 번 돌 때마다 안쪽이 처음부터 끝까지 다 돌아요. 바깥은 단, 안쪽은 곱하는 수예요.',
    task: '실행해 보고, 줄이 모두 몇 개 나오는지(2 × 3) 확인해 보세요.',
    hints: ['바깥 for는 2, 3 두 번 돌아요.', '안쪽 for는 매번 1, 2, 3 세 번 돌아요.', '그대로 실행하면 완료돼요. 한 줄씩 보기로 돌아가는 순서를 봐도 좋아요.'],
    starter: 'for dan in range(2, 4):\n    for i in range(1, 4):\n        print(dan, "x", i, "=", dan * i)',
    solution: 'for dan in range(2, 4):\n    for i in range(1, 4):\n        print(dan, "x", i, "=", dan * i)',
    cases: [{ stdin: [], expected: '2 x 1 = 2\n2 x 2 = 4\n2 x 3 = 6\n3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9' }],
    note: '반복 안의 반복 — 안쪽이 먼저 다 돌아요.'
  },
  {
    id: 'py-u8-02', unit: 'u8', kind: 'follow', title: '별로 삼각형 그리기', time: 4,
    lead: '"*" * i 는 별을 i개 이어 붙여요. i를 1부터 늘려 가면 계단 모양이 돼요.',
    task: '예제를 그대로 실행해 보고, range(1, 5)를 바꾸면 어떻게 될지 생각해 봐요.',
    hints: ['i가 1, 2, 3, 4로 바뀌어요.', '"*" * 3 은 "***" 예요.', '그대로 실행하면 완료돼요.'],
    starter: 'for i in range(1, 5):\n    print("*" * i)',
    solution: 'for i in range(1, 5):\n    print("*" * i)',
    cases: [{ stdin: [], expected: '*\n**\n***\n****' }],
    note: '글자 * 수 로 모양을 그려요.'
  },
  {
    id: 'py-u8-03', unit: 'u8', kind: 'change', title: '찾으면 바로 멈추기(break)', time: 6,
    lead: 'break는 반복을 그 자리에서 끝내요. 처음 찾은 것 하나만 필요할 때 써요. 지금 코드는 break가 없어서 10보다 큰 수를 모두 보여 줘요.',
    task: 'print 줄 아래에 break 한 줄을 넣어 처음 찾은 12만 나오게 하세요.',
    hints: ['break는 if 안, print 바로 아래에 같은 들여쓰기로 넣어요.', 'break가 실행되면 for가 바로 끝나요.', '        print("처음으로 10보다 큰 수:", n)\n        break'],
    starter: 'nums = [3, 8, 12, 5, 20]\nfor n in nums:\n    if n > 10:\n        print("처음으로 10보다 큰 수:", n)',
    solution: 'nums = [3, 8, 12, 5, 20]\nfor n in nums:\n    if n > 10:\n        print("처음으로 10보다 큰 수:", n)\n        break',
    cases: [{ stdin: [], expected: '처음으로 10보다 큰 수: 12' }],
    note: 'break — 반복을 바로 끝내기'
  },
  {
    id: 'py-u8-04', unit: 'u8', kind: 'blank', title: '건너뛰기(continue)', time: 5,
    lead: 'continue는 이번 차례의 나머지를 건너뛰고 다음 차례로 넘어가요. 반복을 끝내는 break와 달라요.',
    task: '빈칸을 채워 1부터 10까지 중 3의 배수만 빼고 보여 주세요.',
    hints: ['3의 배수일 때 print를 건너뛰어야 해요.', '"다음 차례로"라는 뜻의 단어예요.', 'continue'],
    starter: 'for i in range(1, 11):\n    if i % 3 == 0:\n        ___\n    print(i)',
    solution: 'for i in range(1, 11):\n    if i % 3 == 0:\n        continue\n    print(i)',
    cases: [{ stdin: [], expected: '1\n2\n4\n5\n7\n8\n10' }],
    note: 'continue — 이번 차례만 건너뛰기'
  },
  {
    id: 'py-u8-05', unit: 'u8', kind: 'change', title: '약수 모두 찾기', time: 6,
    lead: 'n을 d로 나눈 나머지가 0이면 d는 n의 약수예요. 1부터 n까지 하나씩 나눠 보면 약수를 모두 찾을 수 있어요. 그런데 지금 코드는 n 자신을 빼먹어요.',
    task: '한 곳을 고쳐 12의 약수 1, 2, 3, 4, 6, 12가 모두 나오게 하세요.',
    hints: ['range의 끝 수는 들어가지 않아요.', 'n까지 넣으려면 끝을 n + 1 로 해요.', 'for d in range(1, n + 1):'],
    starter: 'n = 12\nfor d in range(1, n):\n    if n % d == 0:\n        print(d)',
    solution: 'n = 12\nfor d in range(1, n + 1):\n    if n % d == 0:\n        print(d)',
    cases: [{ stdin: [], expected: '1\n2\n3\n4\n6\n12' }],
    note: 'n % d == 0 → d는 n의 약수'
  },
  {
    id: 'py-u8-06', unit: 'u8', kind: 'blank', title: '소수인지 알아보기', time: 7,
    lead: '약수가 1과 자기 자신, 딱 두 개뿐인 수를 소수라고 해요(2, 3, 5, 7…). 약수의 개수를 세서 2개인지 보면 돼요. 1은 약수가 하나라서 소수가 아니에요.',
    task: '빈칸을 채워 7은 "소수", 12는 "소수 아님"이 나오게 하세요.',
    hints: ['소수는 약수가 몇 개일까요?', '1과 자기 자신, 두 개예요.', 'if count == 2:'],
    starter: 'n = int(input())\ncount = 0\nfor d in range(1, n + 1):\n    if n % d == 0:\n        count = count + 1\nif count == ___:\n    print("소수")\nelse:\n    print("소수 아님")',
    solution: 'n = int(input())\ncount = 0\nfor d in range(1, n + 1):\n    if n % d == 0:\n        count = count + 1\nif count == 2:\n    print("소수")\nelse:\n    print("소수 아님")',
    cases: [{ stdin: ['7'], expected: '소수' }, { stdin: ['12'], expected: '소수 아님' }, { stdin: ['1'], expected: '소수 아님' }, { stdin: ['2'], expected: '소수' }],
    note: '약수가 정확히 2개 → 소수'
  },
  {
    id: 'py-u8-07', unit: 'u8', kind: 'write', title: '최대공약수 구하기', time: 8,
    lead: '두 수를 모두 나누어떨어지게 하는 수 가운데 가장 큰 것이 최대공약수예요. 1부터 작은 수까지 차례로 나눠 보며, 둘 다 나누어떨어질 때마다 기억해 두면 마지막에 남은 것이 가장 커요.',
    task: '두 수를 입력받아 "최대공약수 6"처럼 보여 주세요. 12와 18이면 6이에요.',
    hints: ['a, b를 받고 g = 1 로 시작해요.', 'for d in range(1, min(a, b) + 1): 안에서 a % d == 0 and b % d == 0 이면 g = d', 'a = int(input())\nb = int(input())\ng = 1\nfor d in range(1, min(a, b) + 1):\n    if a % d == 0 and b % d == 0:\n        g = d\nprint(f"최대공약수 {g}")'],
    starter: '# 두 수의 최대공약수를 구해 보세요\n',
    solution: 'a = int(input())\nb = int(input())\ng = 1\nfor d in range(1, min(a, b) + 1):\n    if a % d == 0 and b % d == 0:\n        g = d\nprint(f"최대공약수 {g}")',
    cases: [{ stdin: ['12', '18'], expected: '최대공약수 6' }, { stdin: ['7', '5'], expected: '최대공약수 1' }, { stdin: ['20', '20'], expected: '최대공약수 20' }],
    note: 'min(a, b) — 둘 중 작은 수'
  },
  {
    id: 'py-u8-08', unit: 'u8', kind: 'write', title: '1부터 n까지 곱하기', time: 7,
    lead: '1부터 n까지 모두 곱한 값을 n의 계승이라 하고 n!로 써요. 5! = 1 × 2 × 3 × 4 × 5 = 120이에요. 더하기와 달리 곱하기는 1에서 시작해요(0에서 시작하면 계속 0이에요).',
    task: 'n을 입력받아 "5! = 120"처럼 보여 주세요.',
    hints: ['result = 1 로 시작해요.', 'for i in range(1, n + 1): result = result * i', 'n = int(input())\nresult = 1\nfor i in range(1, n + 1):\n    result = result * i\nprint(f"{n}! = {result}")'],
    starter: '# 1부터 n까지 곱해 보세요\n',
    solution: 'n = int(input())\nresult = 1\nfor i in range(1, n + 1):\n    result = result * i\nprint(f"{n}! = {result}")',
    cases: [{ stdin: ['5'], expected: '5! = 120' }, { stdin: ['1'], expected: '1! = 1' }, { stdin: ['10'], expected: '10! = 3628800' }],
    note: '곱해 나갈 때는 1에서 시작'
  },

  // ---------- 9단원 표 자료(리스트 안의 리스트) ----------
  {
    id: 'py-u9-01', unit: 'u9', kind: 'read', title: '좌석표 만들기', time: 5,
    lead: '리스트 안에 리스트를 넣으면 표처럼 줄과 칸이 생겨요. 바깥 리스트의 한 칸이 표의 한 줄이에요. 여기서 "O"는 빈 좌석, "X"는 찬 좌석이에요.',
    task: '실행해 보고 줄 수와 칸 수가 어떻게 나왔는지 확인해 보세요.',
    hints: ['seats[0]은 첫째 줄 전체예요.', 'len(seats)는 줄 수, len(seats[0])은 첫 줄의 칸 수예요.', '그대로 실행하면 완료돼요.'],
    starter: 'seats = [["O", "X", "O"],\n         ["X", "X", "O"]]\nprint(seats[0])\nprint(seats[1])\nprint(f"{len(seats)}줄 {len(seats[0])}칸")',
    solution: 'seats = [["O", "X", "O"],\n         ["X", "X", "O"]]\nprint(seats[0])\nprint(seats[1])\nprint(f"{len(seats)}줄 {len(seats[0])}칸")',
    cases: [{ stdin: [], expected: "['O', 'X', 'O']\n['X', 'X', 'O']\n2줄 3칸" }],
    note: '표[줄] — 한 줄 전체'
  },
  {
    id: 'py-u9-02', unit: 'u9', kind: 'follow', title: '칸 하나 꺼내기', time: 4,
    lead: '표[줄][칸]으로 칸 하나를 꺼내요. 줄 번호도 칸 번호도 0부터 세요.',
    task: '예제를 그대로 실행하고, 70과 95가 어느 줄 어느 칸에 있는지 짚어 보세요.',
    hints: ['scores[1]은 둘째 줄 [70, 60]이에요.', 'scores[1][0]은 그 줄의 첫 칸 70이에요.', '그대로 실행하면 완료돼요.'],
    starter: 'scores = [[90, 80],\n          [70, 60],\n          [85, 95]]\nprint(scores[1][0])\nprint(scores[2][1])',
    solution: 'scores = [[90, 80],\n          [70, 60],\n          [85, 95]]\nprint(scores[1][0])\nprint(scores[2][1])',
    cases: [{ stdin: [], expected: '70\n95' }],
    note: '표[줄][칸] — 둘 다 0부터'
  },
  {
    id: 'py-u9-03', unit: 'u9', kind: 'change', title: '줄마다 합계', time: 5,
    lead: 'for row in 표: 는 한 줄씩 꺼내 줘요. 꺼낸 줄은 보통 리스트라서 sum, max 같은 함수를 그대로 쓸 수 있어요.',
    task: '지금은 줄마다 가장 큰 값을 보여 줘요. 한 곳을 고쳐 줄마다 합계가 나오게 하세요.',
    hints: ['고칠 곳은 print 안의 함수 이름이에요.', '모두 더하는 함수는 sum이에요.', 'print(sum(row))'],
    starter: 'table = [[1, 2, 3],\n         [4, 5, 6]]\nfor row in table:\n    print(max(row))',
    solution: 'table = [[1, 2, 3],\n         [4, 5, 6]]\nfor row in table:\n    print(sum(row))',
    cases: [{ stdin: [], expected: '6\n15' }],
    note: 'for row in 표: — 한 줄씩'
  },
  {
    id: 'py-u9-04', unit: 'u9', kind: 'blank', title: '세로 칸마다 합계', time: 6,
    lead: '세로로 더하려면 칸 번호 c를 고정하고 줄마다 row[c]를 더해요. 바깥 반복이 칸, 안쪽 반복이 줄이에요.',
    task: '빈칸을 채워 세로 칸마다 합계 5, 7, 9가 나오게 하세요.',
    hints: ['줄에서 꺼낼 칸 번호가 들어가요.', '바깥 for의 변수예요.', 'total = total + row[c]'],
    starter: 'table = [[1, 2, 3],\n         [4, 5, 6]]\nfor c in range(3):\n    total = 0\n    for row in table:\n        total = total + row[___]\n    print(total)',
    solution: 'table = [[1, 2, 3],\n         [4, 5, 6]]\nfor c in range(3):\n    total = 0\n    for row in table:\n        total = total + row[c]\n    print(total)',
    cases: [{ stdin: [], expected: '5\n7\n9' }],
    note: '세로 합 = 칸 번호를 고정하고 줄을 돌기'
  },
  {
    id: 'py-u9-05', unit: 'u9', kind: 'change', title: '표를 보기 좋게 출력', time: 5,
    lead: 'print(row)는 [1, 2, 3]처럼 대괄호와 쉼표까지 보여 줘요. print(*row)처럼 앞에 *를 붙이면 리스트를 풀어서 1 2 3으로 보여 줘요.',
    task: '한 곳을 고쳐 표가 대괄호 없이 "1 2 3", "4 5 6"으로 나오게 하세요.',
    hints: ['고칠 곳은 print(row) 예요.', 'row 앞에 * 하나를 붙여요.', 'print(*row)'],
    starter: 'table = [[1, 2, 3],\n         [4, 5, 6]]\nfor row in table:\n    print(row)',
    solution: 'table = [[1, 2, 3],\n         [4, 5, 6]]\nfor row in table:\n    print(*row)',
    cases: [{ stdin: [], expected: '1 2 3\n4 5 6' }],
    note: 'print(*리스트) — 풀어서 띄어 쓰기'
  },
  {
    id: 'py-u9-06', unit: 'u9', kind: 'blank', title: '빈 좌석 세기', time: 6,
    lead: '리스트.count(값)은 그 값이 몇 개 들었는지 세어 줘요. 줄마다 세서 더하면 표 전체에서 셀 수 있어요. "O"가 빈 좌석이에요.',
    task: '빈칸을 채워 "빈 좌석 5개"가 나오게 하세요.',
    hints: ['세고 싶은 것은 빈 좌석 표시예요.', '글자이니 따옴표로 감싸요.', 'count = count + row.count("O")'],
    starter: 'seats = [["O", "X", "O"],\n         ["X", "X", "O"],\n         ["O", "O", "X"]]\ncount = 0\nfor row in seats:\n    count = count + row.count(___)\nprint(f"빈 좌석 {count}개")',
    solution: 'seats = [["O", "X", "O"],\n         ["X", "X", "O"],\n         ["O", "O", "X"]]\ncount = 0\nfor row in seats:\n    count = count + row.count("O")\nprint(f"빈 좌석 {count}개")',
    cases: [{ stdin: [], expected: '빈 좌석 5개' }],
    note: '리스트.count(값) — 몇 개 있나'
  },
  {
    id: 'py-u9-07', unit: 'u9', kind: 'write', title: '반별 평균 점수', time: 8,
    lead: '반마다 학생 수가 달라도, 줄마다 sum(줄) / len(줄)로 평균을 구할 수 있어요.',
    task: 'classes = [[80, 90, 70], [60, 70, 90, 96], [100, 80]]의 반별 평균을 소수 첫째 자리까지 "1반 평균 80.0"처럼 보여 주세요.',
    hints: ['for i in range(len(classes)): 로 반 번호와 함께 돌아요.', '평균은 round(sum(c) / len(c), 1) 이에요.', 'classes = [[80, 90, 70], [60, 70, 90, 96], [100, 80]]\nfor i in range(len(classes)):\n    c = classes[i]\n    print(f"{i + 1}반 평균 {round(sum(c) / len(c), 1)}")'],
    starter: '# 반별 평균 점수를 보여 주세요\n',
    solution: 'classes = [[80, 90, 70], [60, 70, 90, 96], [100, 80]]\nfor i in range(len(classes)):\n    c = classes[i]\n    print(f"{i + 1}반 평균 {round(sum(c) / len(c), 1)}")',
    cases: [{ stdin: [], expected: '1반 평균 80.0\n2반 평균 79.0\n3반 평균 90.0' }],
    note: '줄마다 길이가 달라도 괜찮아요.'
  },
  {
    id: 'py-u9-08', unit: 'u9', kind: 'write', title: '가장 큰 값은 몇 줄 몇 칸?', time: 9,
    lead: '표 전체에서 가장 큰 값을 찾으려면 줄과 칸을 모두 돌며, 지금까지의 최고보다 크면 값과 자리를 함께 기억해 둬요. 사람에게 보여 줄 때는 0이 아니라 1부터 세요.',
    task: 'table = [[3, 8, 1], [9, 2, 7], [4, 6, 5]]에서 가장 큰 값과 자리를 "가장 큰 값 9: 2줄 1칸"처럼 보여 주세요.',
    hints: ['best = table[0][0], br = 0, bc = 0 으로 시작해요.', 'for r in range(3): for c in range(3): 안에서 table[r][c] > best 이면 셋 다 바꿔요.', 'table = [[3, 8, 1], [9, 2, 7], [4, 6, 5]]\nbest = table[0][0]\nbr = 0\nbc = 0\nfor r in range(len(table)):\n    for c in range(len(table[r])):\n        if table[r][c] > best:\n            best = table[r][c]\n            br = r\n            bc = c\nprint(f"가장 큰 값 {best}: {br + 1}줄 {bc + 1}칸")'],
    starter: 'table = [[3, 8, 1], [9, 2, 7], [4, 6, 5]]\nbest = table[0][0]\nbr = 0\nbc = 0\n# ① 줄 번호 r, 칸 번호 c 로 두 겹 for를 돌아요\n# ② table[r][c] 가 best보다 크면 best, br, bc 셋을 모두 바꿔요\n# ③ 사람에게는 1부터 세어 br + 1, bc + 1 로 보여 줘요\n',
    solution: 'table = [[3, 8, 1], [9, 2, 7], [4, 6, 5]]\nbest = table[0][0]\nbr = 0\nbc = 0\nfor r in range(len(table)):\n    for c in range(len(table[r])):\n        if table[r][c] > best:\n            best = table[r][c]\n            br = r\n            bc = c\nprint(f"가장 큰 값 {best}: {br + 1}줄 {bc + 1}칸")',
    cases: [{ stdin: [], expected: '가장 큰 값 9: 2줄 1칸' }],
    note: '값과 자리를 함께 기억해요.'
  },

  // ---------- 10단원 찾기와 줄 세우기 ----------
  {
    id: 'py-u10-01', unit: 'u10', kind: 'read', title: '목록에서 이름 찾기', time: 4,
    lead: '값 in 리스트 는 그 값이 리스트에 있으면 True, 없으면 False예요. if 와 함께 "있으면"을 쉽게 쓸 수 있어요.',
    task: '실행해 보고, 하늘이 왜 False인지 확인해 보세요.',
    hints: ['"민수" in names 는 True예요.', 'names에 "하늘"은 없어요.', '그대로 실행하면 완료돼요.'],
    starter: 'names = ["지민", "민수", "서연"]\nprint("민수" in names)\nprint("하늘" in names)',
    solution: 'names = ["지민", "민수", "서연"]\nprint("민수" in names)\nprint("하늘" in names)',
    cases: [{ stdin: [], expected: 'True\nFalse' }],
    note: '값 in 리스트 → True / False'
  },
  {
    id: 'py-u10-02', unit: 'u10', kind: 'follow', title: '몇 번째에 있나', time: 4,
    lead: '리스트.index(값)은 그 값이 몇 번 자리에 있는지 알려 줘요. 자리는 0부터라서 사람에게 보여 줄 때는 1을 더해요.',
    task: '예제를 그대로 실행해 보세요.',
    hints: ['fruits.index("귤")은 2예요.', '사람 말로는 세 번째라서 + 1 해요.', '그대로 실행하면 완료돼요.'],
    starter: 'fruits = ["사과", "배", "귤", "포도"]\nprint(fruits.index("귤"))\nk = fruits.index("귤") + 1\nprint(f"{k}번째")',
    solution: 'fruits = ["사과", "배", "귤", "포도"]\nprint(fruits.index("귤"))\nk = fruits.index("귤") + 1\nprint(f"{k}번째")',
    cases: [{ stdin: [], expected: '2\n3번째' }],
    note: '리스트.index(값) — 자리 번호(0부터)'
  },
  {
    id: 'py-u10-03', unit: 'u10', kind: 'change', title: '조건에 맞는 것만 고르기', time: 5,
    lead: '빈 리스트를 만들고, 반복하면서 조건에 맞는 것만 append하면 골라낸 목록이 생겨요.',
    task: '지금은 1000원보다 싼 것만 골라요. 한 곳을 고쳐 3000원 이하인 것을 모두 고르세요.',
    hints: ['고칠 곳은 if 줄이에요.', '"이하"는 같은 것도 들어가요. 기호는 <= 예요.', 'if p <= 3000:'],
    starter: 'prices = [1200, 5000, 800, 3000, 450]\ncheap = []\nfor p in prices:\n    if p < 1000:\n        cheap.append(p)\nprint(cheap)',
    solution: 'prices = [1200, 5000, 800, 3000, 450]\ncheap = []\nfor p in prices:\n    if p <= 3000:\n        cheap.append(p)\nprint(cheap)',
    cases: [{ stdin: [], expected: '[1200, 800, 3000, 450]' }],
    note: '빈 리스트 + 조건 + append → 골라내기'
  },
  {
    id: 'py-u10-04', unit: 'u10', kind: 'blank', title: '가장 작은 값의 자리', time: 6,
    lead: '가장 작은 값의 자리를 찾을 때는 "지금까지 가장 작은 자리" pos를 0으로 두고, 더 작은 값을 만나면 pos를 바꿔요. 여기서는 코드 속 자리 번호(0부터 셈)를 그대로 보여 줘요.',
    task: '빈칸을 채워 "가장 작은 값 1, 자리 번호 3"이 나오게 하세요. 1은 네 번째 칸이라 자리 번호가 3이에요.',
    hints: ['지금 칸이 지금까지의 최소보다 "작으면" 바꿔요.', '"작다"를 나타내는 기호예요.', 'if nums[i] < nums[pos]:'],
    starter: 'nums = [7, 3, 9, 1, 5]\npos = 0\nfor i in range(len(nums)):\n    if nums[i] ___ nums[pos]:\n        pos = i\nprint(f"가장 작은 값 {nums[pos]}, 자리 번호 {pos}")',
    solution: 'nums = [7, 3, 9, 1, 5]\npos = 0\nfor i in range(len(nums)):\n    if nums[i] < nums[pos]:\n        pos = i\nprint(f"가장 작은 값 {nums[pos]}, 자리 번호 {pos}")',
    cases: [{ stdin: [], expected: '가장 작은 값 1, 자리 번호 3' }],
    note: '값 대신 자리를 기억하면 값도 자리도 알 수 있어요.'
  },
  {
    id: 'py-u10-05', unit: 'u10', kind: 'change', title: '두 값 맞바꾸기', time: 5,
    lead: 'a = b 를 하면 a에 있던 값은 사라져요. 그래서 b = a 를 해도 원래 a 값이 돌아오지 않아요. Python에서는 a, b = b, a 한 줄로 안전하게 맞바꿀 수 있어요.',
    task: '지금은 7 7이 나와요. 맞바꾸는 두 줄을 a, b = b, a 한 줄로 고쳐 "7 3"이 나오게 하세요.',
    hints: ['a = b 와 b = a 두 줄을 지워요.', '그 자리에 a, b = b, a 를 써요.', 'a = 3\nb = 7\na, b = b, a\nprint(a, b)'],
    starter: 'a = 3\nb = 7\na = b\nb = a\nprint(a, b)',
    solution: 'a = 3\nb = 7\na, b = b, a\nprint(a, b)',
    cases: [{ stdin: [], expected: '7 3' }],
    note: 'a, b = b, a — 맞바꾸기. 정렬할 때 많이 써요.'
  },
  {
    id: 'py-u10-06', unit: 'u10', kind: 'blank', title: '거품 정렬', time: 8,
    lead: '거품 정렬은 이웃한 두 수를 견주어 앞이 더 크면 맞바꾸는 일을 되풀이해요. 한 바퀴 돌 때마다 가장 큰 수가 거품처럼 맨 뒤로 올라가요.',
    task: '빈칸을 채워 [5, 2, 4, 1, 3]이 [1, 2, 3, 4, 5]로 정렬되게 하세요.',
    hints: ['맞바꿀 두 칸은 j와 j + 1 이에요.', '왼쪽과 오른쪽에 같은 두 칸이 순서만 바뀌어 들어가요.', 'nums[j], nums[j + 1] = nums[j + 1], nums[j]'],
    starter: 'nums = [5, 2, 4, 1, 3]\nn = len(nums)\nfor i in range(n - 1):\n    for j in range(n - 1 - i):\n        if nums[j] > nums[j + 1]:\n            nums[j], nums[j + 1] = nums[j + 1], nums[___]\nprint(nums)',
    solution: 'nums = [5, 2, 4, 1, 3]\nn = len(nums)\nfor i in range(n - 1):\n    for j in range(n - 1 - i):\n        if nums[j] > nums[j + 1]:\n            nums[j], nums[j + 1] = nums[j + 1], nums[j]\nprint(nums)',
    cases: [{ stdin: [], expected: '[1, 2, 3, 4, 5]' }],
    note: '한 줄씩 보기로 수가 자리를 바꾸는 모습을 봐 보세요.'
  },
  {
    id: 'py-u10-07', unit: 'u10', kind: 'write', title: '선택 정렬', time: 10,
    lead: '선택 정렬은 남은 수 가운데 가장 작은 것을 골라 맨 앞과 맞바꾸는 일을 되풀이해요. 앞에서 배운 "가장 작은 값의 자리"와 "맞바꾸기"를 합친 거예요. sorted()는 쓰지 말고 직접 짜 보세요.',
    task: '첫 줄에 개수, 그다음 줄부터 수를 입력받아 작은 수부터 한 줄에 띄어 써서 보여 주세요. 5(개수), 4, 1, 3, 9, 2를 넣으면 "1 2 3 4 9"예요.',
    hints: ['for i in range(n): 마다 pos = i 로 두고, j를 i + 1 부터 돌며 더 작은 자리를 찾아요.', '찾은 뒤 nums[i], nums[pos] = nums[pos], nums[i]', 'n = int(input())\nnums = []\nfor k in range(n):\n    nums.append(int(input()))\nfor i in range(n):\n    pos = i\n    for j in range(i + 1, n):\n        if nums[j] < nums[pos]:\n            pos = j\n    nums[i], nums[pos] = nums[pos], nums[i]\nprint(*nums)'],
    starter: '# 선택 정렬을 직접 짜 보세요\n',
    solution: 'n = int(input())\nnums = []\nfor k in range(n):\n    nums.append(int(input()))\nfor i in range(n):\n    pos = i\n    for j in range(i + 1, n):\n        if nums[j] < nums[pos]:\n            pos = j\n    nums[i], nums[pos] = nums[pos], nums[i]\nprint(*nums)',
    cases: [{ stdin: ['5', '4', '1', '3', '9', '2'], expected: '1 2 3 4 9' }, { stdin: ['3', '10', '-2', '7'], expected: '-2 7 10' }, { stdin: ['1', '5'], expected: '5' }],
    note: '가장 작은 것 고르기 + 맞바꾸기 = 선택 정렬'
  },
  {
    id: 'py-u10-08', unit: 'u10', kind: 'write', title: '점수 순위표 만들기', time: 10,
    lead: '(점수, 이름)처럼 괄호로 값을 묶은 것을 튜플이라고 해요. 튜플이 든 리스트를 sort(reverse=True)로 정렬하면 첫 값(점수)이 큰 순서로 줄을 서요. 점수가 같으면 이름도 거꾸로(하→가) 줄 서요. 이번에는 Python에 들어 있는 정렬을 써요.',
    task: '첫 줄에 학생 수, 그다음에는 학생마다 이름 한 줄, 점수 한 줄을 입력받아 점수가 높은 순서로 "1등 민수 95"처럼 보여 주세요.',
    hints: ['pairs = [] 에 pairs.append((score, name)) 으로 모아요.', 'pairs.sort(reverse=True) 로 큰 순서로 정렬해요.', 'n = int(input())\npairs = []\nfor i in range(n):\n    name = input()\n    score = int(input())\n    pairs.append((score, name))\npairs.sort(reverse=True)\nfor i in range(n):\n    score, name = pairs[i]\n    print(f"{i + 1}등 {name} {score}")'],
    starter: '# 점수 순위표를 만들어 보세요\n',
    solution: 'n = int(input())\npairs = []\nfor i in range(n):\n    name = input()\n    score = int(input())\n    pairs.append((score, name))\npairs.sort(reverse=True)\nfor i in range(n):\n    score, name = pairs[i]\n    print(f"{i + 1}등 {name} {score}")',
    cases: [{ stdin: ['3', '지민', '82', '민수', '95', '서연', '77'], expected: '1등 민수 95\n2등 지민 82\n3등 서연 77' }, { stdin: ['2', '하늘', '60', '바다', '100'], expected: '1등 바다 100\n2등 하늘 60' }],
    note: '리스트.sort(reverse=True) — 큰 것부터'
  },

  // ---------- 11단원 이름표 자료(사전) ----------
  {
    id: 'py-u11-01', unit: 'u11', kind: 'read', title: '이름표 붙여 담기', time: 4,
    lead: '사전(딕셔너리)은 값마다 이름표(키)를 붙여 담아요. { 이름표: 값, … } 으로 만들어요. 리스트는 0, 1, 2 자리 번호로 찾지만, 사전은 이름표로 찾아요.',
    task: '실행해 보고 사전이 어떻게 보이는지, 몇 개가 들었는지 확인해 보세요.',
    hints: ['"사과": 1200 은 "사과라는 이름표에 1200"이에요.', 'len(사전)은 이름표 개수예요.', '그대로 실행하면 완료돼요.'],
    starter: 'prices = {"사과": 1200, "배": 3000}\nprint(prices)\nprint(len(prices))',
    solution: 'prices = {"사과": 1200, "배": 3000}\nprint(prices)\nprint(len(prices))',
    cases: [{ stdin: [], expected: "{'사과': 1200, '배': 3000}\n2" }],
    note: '{이름표: 값} — 사전 만들기'
  },
  {
    id: 'py-u11-02', unit: 'u11', kind: 'follow', title: '이름으로 꺼내기', time: 4,
    lead: '사전[이름표]로 값을 꺼내요. 이름표 in 사전 으로 그 이름표가 있는지 물을 수 있어요.',
    task: '예제를 그대로 실행해 보세요.',
    hints: ['ages["민수"]는 17이에요.', '"서연"이라는 이름표는 없어요.', '그대로 실행하면 완료돼요.'],
    starter: 'ages = {"지민": 15, "민수": 17}\nprint(ages["민수"])\nprint("서연" in ages)',
    solution: 'ages = {"지민": 15, "민수": 17}\nprint(ages["민수"])\nprint("서연" in ages)',
    cases: [{ stdin: [], expected: '17\nFalse' }],
    note: '사전[이름표] — 꺼내기'
  },
  {
    id: 'py-u11-03', unit: 'u11', kind: 'change', title: '값 고치기', time: 5,
    lead: '사전[이름표] = 새 값 으로 값을 바꿔요. 지금 값에서 빼거나 더하려면 오른쪽에 지금 값을 써요.',
    task: '연필이 3개 팔렸는데 코드는 3개를 더하고 있어요. 한 곳을 고쳐 연필이 7개가 되게 하세요.',
    hints: ['고칠 곳은 + 3 부분이에요.', '팔렸으니 빼야 해요.', 'stock["연필"] = stock["연필"] - 3'],
    starter: 'stock = {"연필": 10, "지우개": 5}\nstock["연필"] = stock["연필"] + 3\nprint(stock)',
    solution: 'stock = {"연필": 10, "지우개": 5}\nstock["연필"] = stock["연필"] - 3\nprint(stock)',
    cases: [{ stdin: [], expected: "{'연필': 7, '지우개': 5}" }],
    note: '사전[이름표] = 새 값'
  },
  {
    id: 'py-u11-04', unit: 'u11', kind: 'blank', title: '새 이름표 더하기', time: 5,
    lead: '없는 이름표에 값을 넣으면 새 이름표가 생겨요. 리스트의 append처럼 따로 함수를 부를 필요가 없어요.',
    task: '빈칸을 채워 메뉴에 라면 4000원을 더하세요.',
    hints: ['빈칸에는 새 이름표가 들어가요.', '글자라서 따옴표로 감싸요.', 'menu["라면"] = 4000'],
    starter: 'menu = {"김밥": 3000}\nmenu[___] = 4000\nprint(menu)',
    solution: 'menu = {"김밥": 3000}\nmenu["라면"] = 4000\nprint(menu)',
    cases: [{ stdin: [], expected: "{'김밥': 3000, '라면': 4000}" }],
    note: '사전[새 이름표] = 값 → 더하기'
  },
  {
    id: 'py-u11-05', unit: 'u11', kind: 'change', title: '모든 이름표 훑기', time: 5,
    lead: 'for k in 사전: 은 이름표를 하나씩 꺼내 줘요. 값까지 보려면 사전[k]로 꺼내요.',
    task: '지금은 과목 이름만 나와요. 한 곳을 고쳐 "국어 90"처럼 이름표와 값이 함께 나오게 하세요.',
    hints: ['고칠 곳은 print 줄이에요.', '값은 scores[k] 로 꺼내요.', 'print(k, scores[k])'],
    starter: 'scores = {"국어": 90, "수학": 85}\nfor k in scores:\n    print(k)',
    solution: 'scores = {"국어": 90, "수학": 85}\nfor k in scores:\n    print(k, scores[k])',
    cases: [{ stdin: [], expected: '국어 90\n수학 85' }],
    note: 'for k in 사전: — 이름표 하나씩'
  },
  {
    id: 'py-u11-06', unit: 'u11', kind: 'blank', title: '단어마다 몇 번 나왔나', time: 7,
    lead: '글자.split()은 빈칸을 기준으로 잘라 리스트로 만들어 줘요. 사전.get(이름표, 기본값)은 이름표가 없을 때 기본값을 돌려줘요. 그래서 처음 나온 단어는 0에서 시작해 1이 돼요.',
    task: '빈칸을 채워 단어마다 몇 번 나왔는지 세어 보세요.',
    hints: ['처음 나온 단어는 몇 번에서 시작할까요?', '아직 한 번도 안 셌으니 0이에요.', 'count[w] = count.get(w, 0) + 1'],
    starter: 'words = "사과 배 사과 귤 배 사과".split()\ncount = {}\nfor w in words:\n    count[w] = count.get(w, ___) + 1\nprint(count)',
    solution: 'words = "사과 배 사과 귤 배 사과".split()\ncount = {}\nfor w in words:\n    count[w] = count.get(w, 0) + 1\nprint(count)',
    cases: [{ stdin: [], expected: "{'사과': 3, '배': 2, '귤': 1}" }],
    note: '사전.get(이름표, 기본값) · 글자.split()'
  },
  {
    id: 'py-u11-07', unit: 'u11', kind: 'write', title: '학생 기록 하나 묶기', time: 7,
    lead: '한 사람의 여러 정보를 사전 하나에 묶으면 "이름", "나이"처럼 뜻이 분명한 이름표로 꺼낼 수 있어요. 사전.items()는 이름표와 값을 짝으로 꺼내 줘요.',
    task: '이름, 나이, 점수를 차례로 입력받아 사전에 묶은 뒤 "이름: 지민"처럼 세 줄로 보여 주세요.',
    hints: ['student = {"이름": input(), "나이": int(input()), "점수": int(input())}', 'for k, v in student.items(): 로 짝지어 꺼내요.', 'student = {"이름": input(), "나이": int(input()), "점수": int(input())}\nfor k, v in student.items():\n    print(f"{k}: {v}")'],
    starter: '# 학생 한 명의 기록을 사전에 묶어 보세요\n',
    solution: 'student = {"이름": input(), "나이": int(input()), "점수": int(input())}\nfor k, v in student.items():\n    print(f"{k}: {v}")',
    cases: [{ stdin: ['지민', '15', '90'], expected: '이름: 지민\n나이: 15\n점수: 90' }, { stdin: ['민수', '17', '75'], expected: '이름: 민수\n나이: 17\n점수: 75' }],
    note: '사전.items() — 이름표와 값을 짝으로'
  },
  {
    id: 'py-u11-08', unit: 'u11', kind: 'write', title: '기록 여러 개 다루기', time: 9,
    lead: '사전을 리스트에 여러 개 담으면 학생 명단처럼 쓸 수 있어요. 리스트로 한 명씩 꺼내고, 사전 이름표로 정보를 꺼내요.',
    task: '첫 줄에 학생 수, 그다음 학생마다 이름과 점수를 입력받아요. 80점 이상인 학생 이름을 차례로 보여 주고, 마지막에 "합격 2명"처럼 보여 주세요. 입력이 3, 지민, 90, 민수, 75, 서연, 82이면 이렇게 나와요.\n지민\n서연\n합격 2명',
    hints: ['students = [] 에 students.append({"이름": name, "점수": score}) 로 모아요.', 'for s in students: 안에서 s["점수"] >= 80 이면 s["이름"]을 출력하고 세요.', 'n = int(input())\nstudents = []\nfor i in range(n):\n    name = input()\n    score = int(input())\n    students.append({"이름": name, "점수": score})\npassed = 0\nfor s in students:\n    if s["점수"] >= 80:\n        print(s["이름"])\n        passed = passed + 1\nprint(f"합격 {passed}명")'],
    starter: 'n = int(input())\nstudents = []\nfor i in range(n):\n    name = input()\n    score = int(input())\n    # ① {"이름": name, "점수": score} 사전을 students에 append 하세요\n\n# ② passed = 0 에서 시작해, students를 돌며 80점 이상인 학생 이름을 출력하고 세요\n\n# ③ "합격 2명" 모양으로 출력하세요\n',
    solution: 'n = int(input())\nstudents = []\nfor i in range(n):\n    name = input()\n    score = int(input())\n    students.append({"이름": name, "점수": score})\npassed = 0\nfor s in students:\n    if s["점수"] >= 80:\n        print(s["이름"])\n        passed = passed + 1\nprint(f"합격 {passed}명")',
    cases: [{ stdin: ['3', '지민', '90', '민수', '75', '서연', '82'], expected: '지민\n서연\n합격 2명' }, { stdin: ['2', '하늘', '60', '바다', '70'], expected: '합격 0명' }],
    note: '사전이 든 리스트 = 기록 명단'
  },

  // ---------- 프로젝트 2 용돈 기록장 ----------
  {
    id: 'py-p-04', unit: 'p', kind: 'write', title: '용돈 기록장 ① 들어온 돈·나간 돈 입력받기', time: 10,
    lead: '두 번째 프로젝트는 용돈 기록장이에요. 1단계에서는 돈 기록을 입력받아요. 들어온 돈은 양수(10000), 나간 돈은 음수(-3000)로 적어요.',
    task: '첫 줄에 기록 수, 그다음 줄부터 금액을 입력받아 들어온 돈과 나간 돈의 합을 보여 주세요. 4, 10000, -3000, -1500, 2000이면 이렇게 나와요.\n들어온 돈 12000원\n나간 돈 4500원',
    hints: ['income = 0, spend = 0 으로 시작해요.', '금액이 0보다 크면 income에 더하고, 아니면 spend에 -금액을 더해요.', 'n = int(input())\nincome = 0\nspend = 0\nfor i in range(n):\n    money = int(input())\n    if money > 0:\n        income = income + money\n    else:\n        spend = spend - money\nprint(f"들어온 돈 {income}원")\nprint(f"나간 돈 {spend}원")'],
    starter: '# 용돈 기록장 1단계: 들어온 돈과 나간 돈을 나눠 더해 보세요\n',
    solution: 'n = int(input())\nincome = 0\nspend = 0\nfor i in range(n):\n    money = int(input())\n    if money > 0:\n        income = income + money\n    else:\n        spend = spend - money\nprint(f"들어온 돈 {income}원")\nprint(f"나간 돈 {spend}원")',
    cases: [{ stdin: ['4', '10000', '-3000', '-1500', '2000'], expected: '들어온 돈 12000원\n나간 돈 4500원' }, { stdin: ['2', '-500', '-700'], expected: '들어온 돈 0원\n나간 돈 1200원' }],
    note: 'spend - (-3000) 은 spend + 3000 이에요. 음수를 빼면 더하는 것과 같아요.'
  },
  {
    id: 'py-p-05', unit: 'p', kind: 'write', title: '용돈 기록장 ② 남은 돈과 가장 큰 지출', time: 10,
    lead: '2단계에서는 1단계에 이어 남은 돈과 가장 크게 쓴 금액을 더해요. 한 번도 안 썼으면 "없음"이라고 보여 줘요.',
    task: '1단계 두 줄 뒤에 "남은 돈 7500원", "가장 큰 지출 3000원"을 보여 주세요. 지출이 없으면 "가장 큰 지출 없음"이에요.',
    hints: ['남은 돈은 income - spend 예요.', 'biggest = 0 으로 두고, 나간 돈이 biggest보다 크면 바꿔요.', 'n = int(input())\nincome = 0\nspend = 0\nbiggest = 0\nfor i in range(n):\n    money = int(input())\n    if money > 0:\n        income = income + money\n    else:\n        spend = spend - money\n        if -money > biggest:\n            biggest = -money\nprint(f"들어온 돈 {income}원")\nprint(f"나간 돈 {spend}원")\nprint(f"남은 돈 {income - spend}원")\nif biggest > 0:\n    print(f"가장 큰 지출 {biggest}원")\nelse:\n    print("가장 큰 지출 없음")'],
    starter: 'n = int(input())\nincome = 0\nspend = 0\nfor i in range(n):\n    money = int(input())\n    if money > 0:\n        income = income + money\n    else:\n        spend = spend - money\nprint(f"들어온 돈 {income}원")\nprint(f"나간 돈 {spend}원")\n\n# 2단계: 남은 돈과 가장 큰 지출을 더해 보세요\n',
    solution: 'n = int(input())\nincome = 0\nspend = 0\nbiggest = 0\nfor i in range(n):\n    money = int(input())\n    if money > 0:\n        income = income + money\n    else:\n        spend = spend - money\n        if -money > biggest:\n            biggest = -money\nprint(f"들어온 돈 {income}원")\nprint(f"나간 돈 {spend}원")\nprint(f"남은 돈 {income - spend}원")\nif biggest > 0:\n    print(f"가장 큰 지출 {biggest}원")\nelse:\n    print("가장 큰 지출 없음")',
    cases: [{ stdin: ['4', '10000', '-3000', '-1500', '2000'], expected: '들어온 돈 12000원\n나간 돈 4500원\n남은 돈 7500원\n가장 큰 지출 3000원' }, { stdin: ['3', '5000', '1000', '2000'], expected: '들어온 돈 8000원\n나간 돈 0원\n남은 돈 8000원\n가장 큰 지출 없음' }],
    note: '"없을 수도 있는 값"은 따로 알려 줘요.'
  },
  {
    id: 'py-p-06', unit: 'p', kind: 'write', title: '용돈 기록장 ③ 항목별 합계 보고서', time: 12,
    lead: '마지막 3단계예요. 이번에는 쓴 돈마다 항목(간식, 교통…)을 함께 적어요. 사전에 항목별로 더해 두면 보고서를 만들 수 있어요. 사전은 처음 넣은 차례대로 꺼내져요.',
    task: '첫 줄에 기록 수, 그다음 기록마다 항목 한 줄, 금액 한 줄을 입력받아요. 입력이 4, 간식, 1500, 교통, 1250, 간식, 2000, 책, 9000이면(간식이 두 번 나와서 더해요) 아래 모양으로 보여 주세요.\n=== 지출 보고서 ===\n간식 3500원\n교통 1250원\n책 9000원\n합계 13750원',
    hints: ['total = {} 에 total[item] = total.get(item, 0) + money 로 모아요.', 'for item, money in total.items(): 로 줄마다 출력해요.', 'n = int(input())\ntotal = {}\nfor i in range(n):\n    item = input()\n    money = int(input())\n    total[item] = total.get(item, 0) + money\nprint("=== 지출 보고서 ===")\nfor item, money in total.items():\n    print(f"{item} {money}원")\nprint(f"합계 {sum(total.values())}원")'],
    starter: '# 용돈 기록장 3단계: 항목별 합계 보고서를 만들어 보세요\n',
    solution: 'n = int(input())\ntotal = {}\nfor i in range(n):\n    item = input()\n    money = int(input())\n    total[item] = total.get(item, 0) + money\nprint("=== 지출 보고서 ===")\nfor item, money in total.items():\n    print(f"{item} {money}원")\nprint(f"합계 {sum(total.values())}원")',
    cases: [{ stdin: ['4', '간식', '1500', '교통', '1250', '간식', '2000', '책', '9000'], expected: '=== 지출 보고서 ===\n간식 3500원\n교통 1250원\n책 9000원\n합계 13750원' }, { stdin: ['1', '교통', '1250'], expected: '=== 지출 보고서 ===\n교통 1250원\n합계 1250원' }],
    note: '사전.values() — 값만 모아 꺼내기'
  },

  // ---------- 프로젝트 3 단어 퀴즈 ----------
  {
    id: 'py-p-07', unit: 'p', kind: 'write', title: '단어 퀴즈 ① 단어장 만들기', time: 8,
    lead: '세 번째 프로젝트는 영어 단어 퀴즈예요. 1단계에서는 영어 단어를 이름표로, 뜻을 값으로 하는 사전 단어장을 만들어요.',
    task: 'apple-사과, book-책, cat-고양이를 사전에 담고, 아래처럼 보여 주세요.\n단어 3개\napple - 사과\nbook - 책\ncat - 고양이',
    hints: ['words = {"apple": "사과", "book": "책", "cat": "고양이"}', '개수는 len(words), 줄마다 for eng, kor in words.items():', 'words = {"apple": "사과", "book": "책", "cat": "고양이"}\nprint(f"단어 {len(words)}개")\nfor eng, kor in words.items():\n    print(f"{eng} - {kor}")'],
    starter: '# 단어 퀴즈 1단계: 단어장을 만들어 보세요\n',
    solution: 'words = {"apple": "사과", "book": "책", "cat": "고양이"}\nprint(f"단어 {len(words)}개")\nfor eng, kor in words.items():\n    print(f"{eng} - {kor}")',
    cases: [{ stdin: [], expected: '단어 3개\napple - 사과\nbook - 책\ncat - 고양이' }],
    note: '이름표 = 문제, 값 = 정답'
  },
  {
    id: 'py-p-08', unit: 'p', kind: 'write', title: '단어 퀴즈 ② 문제 내고 답 입력받기', time: 10,
    lead: '2단계에서는 단어마다 "apple의 뜻은?"이라고 묻고 답을 입력받아요. 맞으면 "정답!", 틀리면 "땡! 정답은 사과"라고 알려 줘요.',
    task: '같은 단어장으로 퀴즈를 내세요. 답이 사과, 책, 강아지면 이렇게 나와요.\napple의 뜻은?\n정답!\nbook의 뜻은?\n정답!\ncat의 뜻은?\n땡! 정답은 고양이',
    hints: ['for eng, kor in words.items(): 마다 질문을 출력하고 answer = input()', 'answer == kor 이면 "정답!", 아니면 f"땡! 정답은 {kor}"', 'words = {"apple": "사과", "book": "책", "cat": "고양이"}\nfor eng, kor in words.items():\n    print(f"{eng}의 뜻은?")\n    answer = input()\n    if answer == kor:\n        print("정답!")\n    else:\n        print(f"땡! 정답은 {kor}")'],
    starter: 'words = {"apple": "사과", "book": "책", "cat": "고양이"}\n\n# 단어 퀴즈 2단계: 문제를 내고 답을 입력받아 보세요\n',
    solution: 'words = {"apple": "사과", "book": "책", "cat": "고양이"}\nfor eng, kor in words.items():\n    print(f"{eng}의 뜻은?")\n    answer = input()\n    if answer == kor:\n        print("정답!")\n    else:\n        print(f"땡! 정답은 {kor}")',
    cases: [{ stdin: ['사과', '책', '강아지'], expected: 'apple의 뜻은?\n정답!\nbook의 뜻은?\n정답!\ncat의 뜻은?\n땡! 정답은 고양이' }, { stdin: ['배', '공책', '고양이'], expected: 'apple의 뜻은?\n땡! 정답은 사과\nbook의 뜻은?\n땡! 정답은 책\ncat의 뜻은?\n정답!' }],
    note: '입력칸에 답을 한 줄에 하나씩 미리 적어 두고 실행해요.'
  },
  {
    id: 'py-p-09', unit: 'p', kind: 'write', title: '단어 퀴즈 ③ 점수와 틀린 단어 보여 주기', time: 12,
    lead: '마지막 3단계예요. 맞힌 개수를 세고, 틀린 단어를 리스트에 모아 마지막에 보여 줘요. ", ".join(리스트)는 리스트의 글자들을 쉼표로 이어 한 줄로 만들어요.',
    task: '2단계 퀴즈 뒤에 "점수 2/3"과 "틀린 단어: cat"을 보여 주세요. 모두 맞히면 "틀린 단어 없음"이에요.',
    hints: ['score = 0, wrong = [] 으로 시작해요. 맞으면 score를 늘리고, 틀리면 wrong.append(eng)', '끝나고 print(f"점수 {score}/{len(words)}")', 'if wrong:\n    print("틀린 단어: " + ", ".join(wrong))\nelse:\n    print("틀린 단어 없음")'],
    starter: 'words = {"apple": "사과", "book": "책", "cat": "고양이"}\nfor eng, kor in words.items():\n    print(f"{eng}의 뜻은?")\n    answer = input()\n    if answer == kor:\n        print("정답!")\n    else:\n        print(f"땡! 정답은 {kor}")\n\n# 단어 퀴즈 3단계: 점수와 틀린 단어를 보여 주세요\n',
    solution: 'words = {"apple": "사과", "book": "책", "cat": "고양이"}\nscore = 0\nwrong = []\nfor eng, kor in words.items():\n    print(f"{eng}의 뜻은?")\n    answer = input()\n    if answer == kor:\n        print("정답!")\n        score = score + 1\n    else:\n        print(f"땡! 정답은 {kor}")\n        wrong.append(eng)\nprint(f"점수 {score}/{len(words)}")\nif wrong:\n    print("틀린 단어: " + ", ".join(wrong))\nelse:\n    print("틀린 단어 없음")',
    cases: [{ stdin: ['사과', '책', '강아지'], expected: 'apple의 뜻은?\n정답!\nbook의 뜻은?\n정답!\ncat의 뜻은?\n땡! 정답은 고양이\n점수 2/3\n틀린 단어: cat' }, { stdin: ['사과', '책', '고양이'], expected: 'apple의 뜻은?\n정답!\nbook의 뜻은?\n정답!\ncat의 뜻은?\n정답!\n점수 3/3\n틀린 단어 없음' }, { stdin: ['배', '공책', '개'], expected: 'apple의 뜻은?\n땡! 정답은 사과\nbook의 뜻은?\n땡! 정답은 책\ncat의 뜻은?\n땡! 정답은 고양이\n점수 0/3\n틀린 단어: apple, book, cat' }],
    note: '", ".join(리스트) — 쉼표로 이어 붙이기'
  },

  // ---------- 프로젝트 4 가게 재고 관리 ----------
  {
    id: 'py-p-10', unit: 'p', kind: 'write', title: '가게 재고 관리 ① 물건과 개수 담기', time: 10,
    lead: '마지막 프로젝트는 문구점 재고 관리예요. 1단계에서는 물건 이름과 개수를 입력받아 사전에 담아요.',
    task: '첫 줄에 물건 수, 그다음 물건마다 이름 한 줄, 개수 한 줄을 입력받아 "연필 10개"처럼 보여 주고 마지막에 "물건 3가지"를 보여 주세요.',
    hints: ['stock = {} 에 stock[name] = count 로 담아요.', 'for name, count in stock.items(): 로 출력해요.', 'n = int(input())\nstock = {}\nfor i in range(n):\n    name = input()\n    count = int(input())\n    stock[name] = count\nfor name, count in stock.items():\n    print(f"{name} {count}개")\nprint(f"물건 {len(stock)}가지")'],
    starter: '# 가게 재고 관리 1단계: 물건과 개수를 사전에 담아 보세요\n',
    solution: 'n = int(input())\nstock = {}\nfor i in range(n):\n    name = input()\n    count = int(input())\n    stock[name] = count\nfor name, count in stock.items():\n    print(f"{name} {count}개")\nprint(f"물건 {len(stock)}가지")',
    cases: [{ stdin: ['3', '연필', '10', '지우개', '5', '공책', '3'], expected: '연필 10개\n지우개 5개\n공책 3개\n물건 3가지' }, { stdin: ['1', '풀', '7'], expected: '풀 7개\n물건 1가지' }],
    note: '이름표 = 물건, 값 = 개수'
  },
  {
    id: 'py-p-11', unit: 'p', kind: 'write', title: '가게 재고 관리 ② 팔고 채우기', time: 12,
    lead: '2단계에서는 "팔기 연필 3", "채우기 공책 5" 같은 명령을 한 줄씩 받아 재고를 바꿔요. 글자.split()으로 세 조각으로 나눠 쓰면 돼요. 가진 것보다 많이 팔 수는 없어요.',
    task: '처음 재고는 연필 10, 지우개 5, 공책 3이에요. 첫 줄에 명령 수, 그다음 줄부터 명령을 받아 처리하고 마지막에 재고를 "연필 7개"처럼 보여 주세요. 모자라면 "(물건 이름) 재고가 모자라요"를 보여 주고 그 명령은 건너뛰어요. 입력이 3, 팔기 연필 3, 팔기 공책 5, 채우기 공책 5이면 이렇게 나와요.\n공책 재고가 모자라요\n연필 7개\n지우개 5개\n공책 8개',
    hints: ['cmd, name, num = input().split() 후 num = int(num)', 'cmd == "팔기" 이면 stock[name] < num 인지 먼저 보고, 아니면 빼요. "채우기"면 더해요.', 'stock = {"연필": 10, "지우개": 5, "공책": 3}\nn = int(input())\nfor i in range(n):\n    cmd, name, num = input().split()\n    num = int(num)\n    if cmd == "팔기":\n        if stock[name] < num:\n            print(f"{name} 재고가 모자라요")\n        else:\n            stock[name] = stock[name] - num\n    elif cmd == "채우기":\n        stock[name] = stock[name] + num\nfor name, count in stock.items():\n    print(f"{name} {count}개")'],
    starter: 'stock = {"연필": 10, "지우개": 5, "공책": 3}\n\n# 가게 재고 관리 2단계: 팔기·채우기 명령을 처리해 보세요\n',
    solution: 'stock = {"연필": 10, "지우개": 5, "공책": 3}\nn = int(input())\nfor i in range(n):\n    cmd, name, num = input().split()\n    num = int(num)\n    if cmd == "팔기":\n        if stock[name] < num:\n            print(f"{name} 재고가 모자라요")\n        else:\n            stock[name] = stock[name] - num\n    elif cmd == "채우기":\n        stock[name] = stock[name] + num\nfor name, count in stock.items():\n    print(f"{name} {count}개")',
    cases: [{ stdin: ['3', '팔기 연필 3', '팔기 공책 5', '채우기 공책 5'], expected: '공책 재고가 모자라요\n연필 7개\n지우개 5개\n공책 8개' }, { stdin: ['1', '팔기 지우개 5'], expected: '연필 10개\n지우개 0개\n공책 3개' }],
    note: 'a, b, c = 글자.split() — 세 조각으로 나눠 받기'
  },
  {
    id: 'py-p-12', unit: 'p', kind: 'write', title: '가게 재고 관리 ③ 모자란 물건 알림 보고서', time: 12,
    lead: '마지막 단계예요. 2단계에 이어 보고서 머리줄을 붙이고, 3개보다 적게 남은 물건을 모아 "채워야 할 물건"으로 알려 줘요. 이것까지 끝내면 100개 실습을 모두 마친 거예요!',
    task: '명령을 처리한 뒤 아래 모양으로 보여 주세요(남은 게 3개보다 적으면 채워야 할 물건). 없으면 "채워야 할 물건 없음"이에요. 입력이 2, 팔기 연필 3, 팔기 지우개 4이면 이렇게 나와요.\n=== 재고 보고서 ===\n연필 7개\n지우개 1개\n공책 3개\n채워야 할 물건: 지우개',
    hints: ['2단계 코드 뒤에 print("=== 재고 보고서 ===") 를 넣고 재고를 출력해요.', 'low = [] 에 count < 3 인 name을 모아요.', 'if low:\n    print("채워야 할 물건: " + ", ".join(low))\nelse:\n    print("채워야 할 물건 없음")'],
    starter: 'stock = {"연필": 10, "지우개": 5, "공책": 3}\nn = int(input())\nfor i in range(n):\n    cmd, name, num = input().split()\n    num = int(num)\n    if cmd == "팔기":\n        if stock[name] < num:\n            print(f"{name} 재고가 모자라요")\n        else:\n            stock[name] = stock[name] - num\n    elif cmd == "채우기":\n        stock[name] = stock[name] + num\n\n# 가게 재고 관리 3단계: 보고서와 모자란 물건 알림을 만들어 보세요\n',
    solution: 'stock = {"연필": 10, "지우개": 5, "공책": 3}\nn = int(input())\nfor i in range(n):\n    cmd, name, num = input().split()\n    num = int(num)\n    if cmd == "팔기":\n        if stock[name] < num:\n            print(f"{name} 재고가 모자라요")\n        else:\n            stock[name] = stock[name] - num\n    elif cmd == "채우기":\n        stock[name] = stock[name] + num\nprint("=== 재고 보고서 ===")\nlow = []\nfor name, count in stock.items():\n    print(f"{name} {count}개")\n    if count < 3:\n        low.append(name)\nif low:\n    print("채워야 할 물건: " + ", ".join(low))\nelse:\n    print("채워야 할 물건 없음")',
    cases: [{ stdin: ['2', '팔기 연필 3', '팔기 지우개 4'], expected: '=== 재고 보고서 ===\n연필 7개\n지우개 1개\n공책 3개\n채워야 할 물건: 지우개' }, { stdin: ['2', '팔기 연필 9', '팔기 공책 3'], expected: '=== 재고 보고서 ===\n연필 1개\n지우개 5개\n공책 0개\n채워야 할 물건: 연필, 공책' }, { stdin: ['1', '채우기 공책 2'], expected: '=== 재고 보고서 ===\n연필 10개\n지우개 5개\n공책 5개\n채워야 할 물건 없음' }],
    note: '축하해요! 100개 실습을 모두 마쳤어요. 이제 혼자서도 작은 프로그램을 만들 수 있어요.'
  }
];
