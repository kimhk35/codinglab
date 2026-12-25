// 버그 잡기(R-2) — Python. 모양은 index.js 주석.
export default {
  u1: [
    { t: '닫는 따옴표가 사라졌어요', q: '「안녕하세요」와 「반가워요」를 두 줄로 찍으려고 했어요.', kind: 'error',
      code: 'print("안녕하세요")\nprint("반가워요)\nprint("끝")', fix: 'print("안녕하세요")\nprint("반가워요")\nprint("끝")', bad: [2],
      out: '안녕하세요\n반가워요\n끝', hint: '글자는 따옴표로 열었으면 같은 따옴표로 닫아야 해요.', why: '2번째 줄은 따옴표를 열기만 하고 닫지 않아서, Python이 글자가 어디서 끝나는지 몰라 오류를 냈어요.' },
    { t: '계산이 안 돼요', q: '3 곱하기 4의 값 12를 찍으려고 했는데 「3 * 4」가 그대로 찍혀요.', kind: 'logic',
      code: 'print("곱셈 결과")\nprint("3 * 4")\nprint("끝")', fix: 'print("곱셈 결과")\nprint(3 * 4)\nprint("끝")', bad: [2],
      out: '곱셈 결과\n12\n끝', hint: '따옴표 안에 든 것은 계산하지 않고 글자 그대로 찍어요.', why: '따옴표를 빼면 3 * 4를 계산한 값 12가 찍혀요. 따옴표는 「이건 글자야」라는 표시예요.' },
    { t: '괄호 짝이 안 맞아요', q: '1 더하기 2를 계산해서 3을 찍으려고 했어요.', kind: 'error',
      code: 'print("덧셈")\nprint((1 + 2)\nprint("끝")', fix: 'print("덧셈")\nprint(1 + 2)\nprint("끝")', bad: [2],
      out: '덧셈\n3\n끝', hint: '여는 괄호와 닫는 괄호의 개수를 세어 봐요.', why: '여는 괄호가 두 개인데 닫는 괄호는 하나라서 짝이 안 맞았어요. 괄호는 늘 쌍으로 써요.' }
  ],
  u2: [
    { t: '입력한 나이에 1을 못 더해요', q: '나이를 입력받아 내년 나이를 알려 주려고 했어요. 14를 넣으면 「내년 나이: 15」가 나와야 해요.', kind: 'error',
      code: 'age = input()\nnext_age = age + 1\nprint("내년 나이:", next_age)', fix: 'age = int(input())\nnext_age = age + 1\nprint("내년 나이:", next_age)', bad: [1],
      out: '내년 나이: 15', stdin: ['14'], hint: 'input()으로 받은 값은 수일까요, 글자일까요?', why: 'input()은 언제나 글자를 돌려줘요. 글자 "14"에 수 1은 더할 수 없으니 int()로 감싸 수로 바꿔야 해요.' },
    { t: '평균이 너무 커요', q: '80점과 90점의 평균 85를 구하려고 했는데 125가 나와요.', kind: 'logic',
      code: 'a = 80\nb = 90\navg = a + b / 2\nprint("평균:", avg)', fix: 'a = 80\nb = 90\navg = (a + b) / 2\nprint("평균:", avg)', bad: [3],
      out: '평균: 85.0', hint: '덧셈과 나눗셈 중 무엇을 먼저 계산할까요?', why: '나눗셈이 덧셈보다 먼저 계산돼서 80 + 45가 되었어요. 두 수를 먼저 더하려면 괄호로 묶어야 해요.' },
    { t: '없는 상자를 찾아요', q: '1500원짜리 물건 3개의 합계 4500원을 구하려고 했어요.', kind: 'error',
      code: 'price = 1500\ncount = 3\ntotal = prise * count\nprint("합계:", total)', fix: 'price = 1500\ncount = 3\ntotal = price * count\nprint("합계:", total)', bad: [3],
      out: '합계: 4500', hint: '변수 이름을 처음 만든 줄과 한 글자씩 비교해 봐요.', why: '1번째 줄에서는 price 라고 만들었는데 3번째 줄에서 prise 라고 잘못 썼어요. 이름이 한 글자라도 다르면 다른 상자예요.' }
  ],
  u3: [
    { t: '같은지 물어보는 기호', q: 'n 이 7이면 「행운의 수」라고 알려 주려고 했어요.', kind: 'error',
      code: 'n = 7\nif n = 7:\n    print("행운의 수")\nprint("끝")', fix: 'n = 7\nif n == 7:\n    print("행운의 수")\nprint("끝")', bad: [2],
      out: '행운의 수\n끝', hint: '「넣기」와 「같은지 묻기」는 서로 다른 기호를 써요.', why: '= 는 상자에 값을 넣는 기호예요. 같은지 물을 때는 == 처럼 등호 두 개를 써야 해요.' },
    { t: '딱 120cm는 못 타요?', q: '키가 120cm 이상이면 놀이기구를 탈 수 있게 하려고 했어요. 키가 딱 120cm예요.', kind: 'logic',
      code: 'height = 120\nif height > 120:\n    print("탈 수 있어요")\nelse:\n    print("아직 못 타요")', fix: 'height = 120\nif height >= 120:\n    print("탈 수 있어요")\nelse:\n    print("아직 못 타요")', bad: [2],
      out: '탈 수 있어요', hint: '「이상」은 그 수를 포함할까요, 포함하지 않을까요?', why: '> 는 「보다 큰」이라서 120은 빠져요. 120도 포함하는 「이상」은 >= 로 써요.' },
    { t: '들여쓰기가 빠졌어요', q: '비가 오면 「우산을 챙겨요」를 찍고, 그다음 「출발!」을 찍으려고 했어요.', kind: 'error',
      code: 'rain = True\nif rain:\nprint("우산을 챙겨요")\nprint("출발!")', fix: 'rain = True\nif rain:\n    print("우산을 챙겨요")\nprint("출발!")', bad: [3],
      out: '우산을 챙겨요\n출발!', hint: 'if 줄 바로 아래, 조건이 맞을 때 할 일은 어떻게 표시할까요?', why: 'if 아래에서 조건이 맞을 때 할 일은 안쪽으로 들여 써야 해요. 들여쓰기가 없으면 Python은 할 일이 비어 있다고 오류를 내요.' }
  ],
  u4: [
    { t: '10이 빠진 합계', q: '1부터 10까지 더해서 55를 찍으려고 했는데 45가 나와요.', kind: 'logic',
      code: 'total = 0\nfor i in range(1, 10):\n    total = total + i\nprint("합:", total)', fix: 'total = 0\nfor i in range(1, 11):\n    total = total + i\nprint("합:", total)', bad: [2],
      out: '합: 55', hint: 'range(1, 10)이 마지막으로 만드는 수가 무엇인지 떠올려 봐요.', why: 'range(시작, 끝)은 끝 수 바로 앞에서 멈춰요. 10까지 넣으려면 끝을 11로 써야 해요.' },
    { t: '합계가 다섯 번 찍혀요', q: '1부터 5까지 더한 합 15를 마지막에 한 번만 찍으려고 했어요.', kind: 'logic',
      code: 'total = 0\nfor i in range(1, 6):\n    total = total + i\n    print("합:", total)', fix: 'total = 0\nfor i in range(1, 6):\n    total = total + i\nprint("합:", total)', bad: [4],
      out: '합: 15', hint: '반복 안에 들어 있는 줄은 몇 번 실행될까요?', why: 'print 줄이 들여 써져서 반복 안에 들어가 매번 찍혔어요. 들여쓰기를 없애면 반복이 다 끝난 뒤 한 번만 찍혀요.' },
    { t: '쌍점이 사라졌어요', q: '구구단 3단을 3 곱하기 3까지 찍으려고 했어요.', kind: 'error',
      code: 'dan = 3\nfor i in range(1, 4)\n    print(dan, "x", i, "=", dan * i)', fix: 'dan = 3\nfor i in range(1, 4):\n    print(dan, "x", i, "=", dan * i)', bad: [2],
      out: '3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9', hint: 'if 줄처럼 for 줄도 끝에 붙여야 하는 기호가 있어요.', why: 'for 줄 끝에는 쌍점(:)을 붙여야 「여기부터 반복할 일이에요」라는 뜻이 돼요.' }
  ],
  u5: [
    { t: '마지막 할 일이 없대요', q: '할 일 목록에서 첫째와 마지막 할 일을 꺼내려고 했어요.', kind: 'error',
      code: 'todo = ["숙제", "청소", "운동"]\nprint("첫째:", todo[0])\nprint("마지막:", todo[3])', fix: 'todo = ["숙제", "청소", "운동"]\nprint("첫째:", todo[0])\nprint("마지막:", todo[2])', bad: [3],
      out: '첫째: 숙제\n마지막: 운동', hint: '자리 번호는 0부터 시작해요. 세 개짜리 목록의 마지막 번호는요?', why: '자리 번호는 0, 1, 2라서 3번 자리는 없어요. 마지막은 todo[2] 또는 todo[-1]로 꺼내요.' },
    { t: '첫 과일이 배래요', q: '과일 목록의 첫 과일 「사과」와 과일 수를 찍으려고 했어요.', kind: 'logic',
      code: 'fruits = ["사과", "배", "귤"]\nprint("첫 과일:", fruits[1])\nprint("과일 수:", len(fruits))', fix: 'fruits = ["사과", "배", "귤"]\nprint("첫 과일:", fruits[0])\nprint("과일 수:", len(fruits))', bad: [2],
      out: '첫 과일: 사과\n과일 수: 3', hint: '리스트에서 맨 앞 자리의 번호는 몇일까요?', why: 'Python 리스트는 자리 번호를 0부터 세요. 그래서 첫째는 fruits[0]이고, fruits[1]은 둘째예요.' },
    { t: '평균이 이상해요', q: '기온을 하나 더 넣은 뒤, 다섯 개 기온의 평균 24.0을 구하려고 했어요.', kind: 'logic',
      code: 'temps = [20, 22, 25, 23]\ntemps.append(30)\navg = sum(temps) / 4\nprint("평균:", avg)', fix: 'temps = [20, 22, 25, 23]\ntemps.append(30)\navg = sum(temps) / len(temps)\nprint("평균:", avg)', bad: [3],
      out: '평균: 24.0', hint: 'append 뒤에 기온은 몇 개가 되었나요?', why: '값을 하나 더 넣어서 5개가 되었는데 4로 나눴어요. 개수를 len(temps)로 세면 목록이 바뀌어도 늘 맞아요.' }
  ],
  u6: [
    { t: '넓이가 None 이래요', q: '가로 3, 세로 4인 직사각형의 넓이 12를 함수로 구하려고 했어요.', kind: 'logic',
      code: 'def area(w, h):\n    w * h\n\nprint("넓이:", area(3, 4))', fix: 'def area(w, h):\n    return w * h\n\nprint("넓이:", area(3, 4))', bad: [2],
      out: '넓이: 12', hint: '함수가 계산한 값을 밖으로 내보내려면 무엇이 필요할까요?', why: '함수 안에서 계산만 하고 돌려주지 않으면 결과는 None 이 돼요. return 을 붙여야 값이 밖으로 나와요.' },
    { t: '이름을 안 줬어요', q: '인사 함수에 「지민」을 넣어 「안녕, 지민」을 찍으려고 했어요.', kind: 'error',
      code: 'def greet(name):\n    print("안녕,", name)\n\ngreet()', fix: 'def greet(name):\n    print("안녕,", name)\n\ngreet("지민")', bad: [4],
      out: '안녕, 지민', hint: '함수를 만들 때 괄호 안에 받기로 한 것이 있었나요?', why: 'greet 는 name 을 하나 받기로 만들었는데, 부를 때 아무것도 넣지 않아서 오류가 났어요.' },
    { t: '할인가가 엉뚱해요', q: '5000원짜리를 10% 할인한 값 4500원을 함수로 구하려고 했어요.', kind: 'logic',
      code: 'price = 1000\ndef discount(p):\n    return price * 0.9\n\nprint(discount(5000))', fix: 'price = 1000\ndef discount(p):\n    return p * 0.9\n\nprint(discount(5000))', bad: [3],
      out: '4500.0', hint: '함수에 넣어 준 5000은 함수 안에서 어떤 이름으로 받았나요?', why: '함수는 받은 값 p 로 계산해야 하는데 밖에 있던 price(1000)를 썼어요. 그래서 넣은 값과 상관없이 900이 나왔어요.' }
  ],
  u7: [
    { t: '글자와 수를 못 붙여요', q: '「지민은 14살」이라는 한 문장을 만들어 찍으려고 했어요.', kind: 'error',
      code: 'name = "지민"\nage = 14\nprint(name + "은 " + age + "살")', fix: 'name = "지민"\nage = 14\nprint(name + "은 " + str(age) + "살")', bad: [3],
      out: '지민은 14살', hint: '+ 로 이어 붙일 수 있는 것은 같은 종류끼리예요.', why: '글자와 수는 + 로 붙일 수 없어요. str(age)로 수를 글자로 바꾸면 이어 붙일 수 있어요.' },
    { t: '앞 세 글자가 두 글자예요', q: '「programming」에서 앞 세 글자 「pro」를 꺼내려고 했어요.', kind: 'logic',
      code: 'word = "programming"\nfirst = word[0:2]\nprint("앞 세 글자:", first)', fix: 'word = "programming"\nfirst = word[0:3]\nprint("앞 세 글자:", first)', bad: [2],
      out: '앞 세 글자: pro', hint: '자르기 [시작:끝]에서 끝 번호의 글자도 들어갈까요?', why: '[0:2]는 0번과 1번 글자만 꺼내요. 끝 번호 글자는 빠지니 세 글자를 원하면 [0:3]으로 써요.' },
    { t: '바꿨는데 그대로예요', q: '「나는 사과가 좋아」에서 사과를 포도로 바꿔 찍으려고 했어요.', kind: 'logic',
      code: 's = "나는 사과가 좋아"\ns.replace("사과", "포도")\nprint(s)', fix: 's = "나는 사과가 좋아"\ns = s.replace("사과", "포도")\nprint(s)', bad: [2],
      out: '나는 포도가 좋아', hint: 'replace 가 만든 새 글자는 어디에 담겼나요?', why: 'replace 는 원래 글자를 고치지 않고 바뀐 새 글자를 돌려줘요. s = 로 다시 담아야 바뀐 글자가 남아요.' }
  ],
  u8: [
    { t: '첫 번째만 찾고 싶었어요', q: '목록에서 10보다 큰 수 중 처음 나오는 12 하나만 찍고 멈추려고 했어요.', kind: 'logic',
      code: 'nums = [3, 8, 12, 5, 20]\nfor n in nums:\n    if n > 10:\n        print("처음으로 10보다 큰 수:", n)\n        continue', fix: 'nums = [3, 8, 12, 5, 20]\nfor n in nums:\n    if n > 10:\n        print("처음으로 10보다 큰 수:", n)\n        break', bad: [5],
      out: '처음으로 10보다 큰 수: 12', hint: '「건너뛰기」와 「멈추기」는 서로 다른 말이에요.', why: 'continue 는 이번 차례만 건너뛰고 반복을 계속해서 20까지 찍었어요. 반복을 완전히 멈추려면 break 를 써요.' },
    { t: '약수가 하나 모자라요', q: '12의 약수 1, 2, 3, 4, 6, 12를 세어 6개라고 알려 주려고 했어요.', kind: 'logic',
      code: 'n = 12\ncount = 0\nfor d in range(1, n):\n    if n % d == 0:\n        count = count + 1\nprint("약수 개수:", count)', fix: 'n = 12\ncount = 0\nfor d in range(1, n + 1):\n    if n % d == 0:\n        count = count + 1\nprint("약수 개수:", count)', bad: [3],
      out: '약수 개수: 6', hint: 'd 가 12까지 가 보나요?', why: 'range(1, n)은 n 바로 앞에서 멈춰서 12 자신은 검사하지 않았어요. n + 1 까지 써야 12도 들어가요.' },
    { t: '안쪽 반복이 비었어요', q: '2단과 3단을 2까지만 찍는 작은 구구단 표를 만들려고 했어요.', kind: 'error',
      code: 'for dan in range(2, 4):\n    for i in range(1, 3):\n    print(dan, "x", i, "=", dan * i)', fix: 'for dan in range(2, 4):\n    for i in range(1, 3):\n        print(dan, "x", i, "=", dan * i)', bad: [3],
      out: '2 x 1 = 2\n2 x 2 = 4\n3 x 1 = 3\n3 x 2 = 6', hint: '안쪽 for 에서 반복할 일은 바깥 for 보다 한 번 더 들여 써야 해요.', why: '안쪽 for 아래 줄이 같은 깊이에 있어서 안쪽 반복이 할 일이 비어 버렸어요. 한 단계 더 들여 쓰면 돼요.' }
  ],
  u9: [
    { t: '넷째 줄은 없어요', q: '점수표의 셋째 줄 첫 칸에 있는 85를 꺼내려고 했어요.', kind: 'error',
      code: 'scores = [[90, 80],\n          [70, 60],\n          [85, 95]]\nprint("셋째 줄 첫 칸:", scores[3][0])', fix: 'scores = [[90, 80],\n          [70, 60],\n          [85, 95]]\nprint("셋째 줄 첫 칸:", scores[2][0])', bad: [4],
      out: '셋째 줄 첫 칸: 85', hint: '줄 번호도 0부터 세요. 셋째 줄의 번호는요?', why: '줄 번호는 0, 1, 2라서 셋째 줄은 scores[2]예요. scores[3]은 없는 줄이라 오류가 났어요.' },
    { t: '세로 합이 다 똑같아요', q: '표의 세로 칸마다 합계 5, 7, 9를 찍으려고 했는데 5만 세 번 나와요.', kind: 'logic',
      code: 'table = [[1, 2, 3],\n         [4, 5, 6]]\nfor c in range(3):\n    total = 0\n    for row in table:\n        total = total + row[0]\n    print(total)', fix: 'table = [[1, 2, 3],\n         [4, 5, 6]]\nfor c in range(3):\n    total = 0\n    for row in table:\n        total = total + row[c]\n    print(total)', bad: [6],
      out: '5\n7\n9', hint: '바깥 반복이 돌 때마다 바뀌는 칸 번호는 어떤 이름에 들어 있나요?', why: 'row[0]은 언제나 첫 칸만 꺼내요. 칸 번호를 담은 c 를 써서 row[c]로 해야 칸마다 다른 값을 더해요.' },
    { t: '칸 수가 줄 수와 같대요', q: '좌석표가 몇 줄, 몇 칸인지(2줄 3칸) 알려 주려고 했어요.', kind: 'logic',
      code: 'seats = [["O", "X", "O"],\n         ["X", "X", "O"]]\nprint(f"{len(seats)}줄")\nprint(f"{len(seats)}칸")', fix: 'seats = [["O", "X", "O"],\n         ["X", "X", "O"]]\nprint(f"{len(seats)}줄")\nprint(f"{len(seats[0])}칸")', bad: [4],
      out: '2줄\n3칸', hint: '한 줄 안에 몇 칸이 있는지 세려면 무엇의 길이를 재야 할까요?', why: 'len(seats)는 줄의 개수예요. 칸 수는 한 줄을 꺼낸 seats[0]의 길이로 재요.' }
  ],
  u10: [
    { t: '정렬했는데 None 이래요', q: '수를 작은 것부터 줄 세운 뒤 가장 작은 수 1을 찍으려고 했어요.', kind: 'error',
      code: 'nums = [5, 2, 8, 1]\nresult = nums.sort()\nprint("가장 작은 수:", result[0])', fix: 'nums = [5, 2, 8, 1]\nresult = sorted(nums)\nprint("가장 작은 수:", result[0])', bad: [2],
      out: '가장 작은 수: 1', hint: '.sort()는 줄 세운 새 목록을 돌려줄까요, 원래 목록을 고칠까요?', why: '.sort()는 원래 목록을 그 자리에서 고치고 None 을 돌려줘요. 줄 세운 새 목록이 필요하면 sorted(nums)를 써요.' },
    { t: '가장 큰 값을 찾았어요', q: '목록에서 가장 작은 값과 그 자리 번호(1, 3번)를 찾으려고 했어요.', kind: 'logic',
      code: 'nums = [7, 3, 9, 1, 5]\npos = 0\nfor i in range(len(nums)):\n    if nums[i] > nums[pos]:\n        pos = i\nprint(f"가장 작은 값 {nums[pos]}, 자리 번호 {pos}")', fix: 'nums = [7, 3, 9, 1, 5]\npos = 0\nfor i in range(len(nums)):\n    if nums[i] < nums[pos]:\n        pos = i\nprint(f"가장 작은 값 {nums[pos]}, 자리 번호 {pos}")', bad: [4],
      out: '가장 작은 값 1, 자리 번호 3', hint: '지금까지 찾은 값보다 어떤 값을 만나야 자리를 바꿔야 할까요?', why: '> 로 비교하면 더 큰 값을 만날 때마다 자리를 바꿔서 가장 큰 값을 찾게 돼요. 작은 값을 찾으려면 < 로 비교해요.' },
    { t: '맞바꿨더니 둘 다 3', q: '두 값을 맞바꿔서 [5, 3]을 [3, 5]로 만들려고 했어요.', kind: 'logic',
      code: 'nums = [5, 3]\na = nums[0]\nnums[0] = nums[1]\nnums[1] = nums[0]\nprint(nums)', fix: 'nums = [5, 3]\na = nums[0]\nnums[0] = nums[1]\nnums[1] = a\nprint(nums)', bad: [4],
      out: '[3, 5]', hint: '3번째 줄이 끝난 뒤 nums[0]에는 무엇이 들어 있을까요?', why: 'nums[0]은 이미 3으로 바뀌어서 그 값을 다시 넣으면 둘 다 3이 돼요. 미리 a 에 챙겨 둔 5를 넣어야 해요.' }
  ],
  u11: [
    { t: '없는 이름표를 꺼냈어요', q: '과일 값 사전에서 사과 값을 찍고, 없는 귤은 0원으로 보여 주려고 했어요.', kind: 'error',
      code: 'price = {"사과": 1000, "배": 2000}\nprint("사과 값:", price["사과"])\nprint("귤 값:", price["귤"])', fix: 'price = {"사과": 1000, "배": 2000}\nprint("사과 값:", price["사과"])\nprint("귤 값:", price.get("귤", 0))', bad: [3],
      out: '사과 값: 1000\n귤 값: 0', hint: '이름표가 없을 때 대신 쓸 값을 정해 줄 수 있는 방법이 있었어요.', why: '사전에 없는 이름표를 [ ]로 꺼내면 오류가 나요. .get(이름표, 기본값)을 쓰면 없을 때 기본값을 돌려줘요.' },
    { t: '사과가 한 번만 나왔대요', q: '단어 목록에서 「사과」가 몇 번 나왔는지(3번) 세려고 했어요.', kind: 'logic',
      code: 'words = ["사과", "배", "사과", "귤", "사과"]\ncount = {}\nfor w in words:\n    count[w] = 1\nprint(count["사과"])', fix: 'words = ["사과", "배", "사과", "귤", "사과"]\ncount = {}\nfor w in words:\n    count[w] = count.get(w, 0) + 1\nprint(count["사과"])', bad: [4],
      out: '3', hint: '단어를 또 만났을 때, 지금까지 센 수는 어떻게 되나요?', why: '매번 1을 새로 넣어서 앞에서 센 수가 지워졌어요. 지금까지 센 수에 1을 더해야 해요.' },
    { t: '사과가 오히려 줄었어요', q: '사과 5개가 있는 가게에 3개가 더 들어와서 8개로 늘리려고 했어요.', kind: 'logic',
      code: 'stock = {"사과": 5, "배": 2}\nstock["사과"] = 3\nprint("사과:", stock["사과"])', fix: 'stock = {"사과": 5, "배": 2}\nstock["사과"] = stock["사과"] + 3\nprint("사과:", stock["사과"])', bad: [2],
      out: '사과: 8', hint: '「3으로 바꾸기」와 「3 늘리기」는 어떻게 다를까요?', why: '이름표에 값을 넣으면 원래 값은 지워지고 새 값으로 바뀌어요. 늘리려면 원래 값에 3을 더해서 넣어야 해요.' }
  ],
  p: [
    { t: '마지막 점수만 남았어요', q: '점수 세 개를 입력받아 평균 80.0과 최고 점수 90을 보여 주려고 했어요.', kind: 'logic',
      code: 'scores = []\nfor i in range(3):\n    s = int(input())\nscores.append(s)\navg = sum(scores) / len(scores)\nprint("평균:", avg)\nprint("최고:", max(scores))', fix: 'scores = []\nfor i in range(3):\n    s = int(input())\n    scores.append(s)\navg = sum(scores) / len(scores)\nprint("평균:", avg)\nprint("최고:", max(scores))', bad: [4],
      out: '평균: 80.0\n최고: 90', stdin: ['80', '90', '70'], hint: '목록에 점수를 넣는 줄은 반복 안에 있나요, 밖에 있나요?', why: 'append 줄이 반복 밖에 있어서 반복이 끝난 뒤 마지막 점수 70 하나만 들어갔어요. 들여 써서 반복 안에 넣어야 해요.' },
    { t: '등급 함수가 멈췄어요', q: '점수를 입력받아 등급 함수로 등급을 알려 주려고 했어요. 85를 넣으면 B 등급이에요.', kind: 'error',
      code: 'def grade(score):\n    if score >= 90:\n        return "A"\n    elif score >= 80:\n        return "B"\n    else:\n        return "C"\n\nscore = input()\nprint(score, "점은", grade(score), "등급")', fix: 'def grade(score):\n    if score >= 90:\n        return "A"\n    elif score >= 80:\n        return "B"\n    else:\n        return "C"\n\nscore = int(input())\nprint(score, "점은", grade(score), "등급")', bad: [9],
      out: '85 점은 B 등급', stdin: ['85'], hint: '함수 안에서 score 를 90과 크기 비교해요. 그런데 score 는 어떤 종류의 값인가요?', why: 'input()이 준 글자 "85"는 수 90과 크기를 비교할 수 없어요. int()로 수로 바꿔서 넘겨야 해요.' },
    { t: '1등이 아무도 없대요', q: '성적 사전에서 가장 점수가 높은 학생(지민, 92점)을 찾아 1등으로 보여 주려고 했어요.', kind: 'logic',
      code: 'report = {"지민": 92, "민수": 78, "서연": 85}\nbest = ""\nbest_score = 0\nfor name, s in report.items():\n    if s < best_score:\n        best = name\n        best_score = s\nprint("1등:", best, best_score)', fix: 'report = {"지민": 92, "민수": 78, "서연": 85}\nbest = ""\nbest_score = 0\nfor name, s in report.items():\n    if s > best_score:\n        best = name\n        best_score = s\nprint("1등:", best, best_score)', bad: [5],
      out: '1등: 지민 92', hint: '지금까지의 최고 점수보다 어떤 점수를 만나야 1등을 바꿔야 할까요?', why: '처음 최고 점수가 0이라 < 로 비교하면 한 번도 참이 되지 않아요. 더 높은 점수를 만날 때 바꾸려면 > 로 비교해요.' }
  ]
};
