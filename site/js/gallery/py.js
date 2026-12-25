// 예제 갤러리 — Python 작품 40개(글자 그림·생활 도구·놀이·암호·수학·과학 각 10개).
// 자료 모양은 ./index.js 맨 위 주석, 형식 규칙은 ../gallery-check.js 의 galleryProblems.
// out 은 진짜 Python(Pyodide)으로 돌린 결과 그대로다(node tools/check-gallery.mjs py 로 확인).
export const works = [
  // ───────── 🎨 글자 그림 ─────────
  {
    id: 'g-pyramid', cat: 'art', t: '별 피라미드', lv: 1, unit: 'u4',
    d: '별(*)을 한 줄씩 늘려 쌓은 피라미드예요. 줄마다 앞 빈칸은 하나씩 줄고, 별은 두 개씩 늘어나요.',
    code: String.raw`n = 5  # 층 수
for i in range(1, n + 1):
    # 빈칸은 줄어들고, 별은 2개씩 늘어나요
    print(' ' * (n - i) + '*' * (2 * i - 1))`,
    out: "    *\n   ***\n  *****\n *******\n*********\n",
    tr: ['n 을 8로 바꿔 더 높은 피라미드를 만들어 봐요.', "'*' 를 '#' 이나 'A' 같은 다른 글자로 바꿔 봐요.", '별 개수를 2 * i - 1 대신 i 로 바꾸면 모양이 어떻게 달라지는지 확인해 봐요.']
  },
  {
    id: 'g-diamond', cat: 'art', t: '다이아몬드', lv: 2, unit: 'u4',
    d: '피라미드를 위로 쌓고, 거꾸로 된 피라미드를 아래에 붙여 다이아몬드를 만들어요. 반복을 두 번 쓰는 게 핵심이에요.',
    code: String.raw`n = 5
# 위쪽 절반: 점점 넓어지기
for i in range(1, n + 1):
    print(' ' * (n - i) + '*' * (2 * i - 1))
# 아래쪽 절반: 점점 좁아지기
for i in range(n - 1, 0, -1):
    print(' ' * (n - i) + '*' * (2 * i - 1))`,
    out: "    *\n   ***\n  *****\n *******\n*********\n *******\n  *****\n   ***\n    *\n",
    tr: ['n 을 3으로 바꿔 작은 다이아몬드를 만들어 봐요.', "아래쪽 절반만 '*' 대신 '.' 으로 바꿔 위아래를 다른 무늬로 만들어 봐요.", '두 번째 for 를 지우면 어떤 모양이 남는지 예상하고 실행해 봐요.']
  },
  {
    id: 'g-hourglass', cat: 'art', t: '모래시계', lv: 2, unit: 'u4',
    d: '넓은 줄에서 시작해 가운데까지 좁아졌다가 다시 넓어지는 모래시계예요. range 를 거꾸로 세는 법을 써요.',
    code: String.raw`n = 5
# 위: 넓은 줄부터 거꾸로 세기
for i in range(n, 0, -1):
    print(' ' * (n - i) + '#' * (2 * i - 1))
# 아래: 다시 넓어지기(가운데 한 칸은 이미 찍었어요)
for i in range(2, n + 1):
    print(' ' * (n - i) + '#' * (2 * i - 1))`,
    out: "#########\n #######\n  #####\n   ###\n    #\n   ###\n  #####\n #######\n#########\n",
    tr: ['n 을 7로 바꿔 더 큰 모래시계를 만들어 봐요.', "아래쪽 반은 '#' 대신 '.' 으로 찍어 모래가 쌓인 느낌을 내 봐요.", '두 번째 for 의 range(2, n + 1) 을 range(1, n + 1) 로 바꾸면 가운데가 어떻게 되는지 봐요.']
  },
  {
    id: 'g-checker', cat: 'art', t: '체크무늬 판', lv: 1, unit: 'u4',
    d: '검은 칸과 흰 칸이 번갈아 나오는 체크무늬예요. 줄 번호와 칸 번호를 더해 짝수인지 홀수인지로 색을 정해요.',
    code: String.raw`size = 6
for r in range(size):
    line = ''
    for c in range(size):
        if (r + c) % 2 == 0:  # 합이 짝수면 검은 칸
            line += '■'
        else:
            line += '□'
    print(line)`,
    out: "■□■□■□\n□■□■□■\n■□■□■□\n□■□■□■\n■□■□■□\n□■□■□■\n",
    tr: ['size 를 8로 바꿔 진짜 체스판 크기로 만들어 봐요.', "'■' 와 '□' 의 자리를 서로 바꿔 시작 색을 바꿔 봐요.", '(r + c) % 2 를 (r + c) % 3 으로 바꾸면 줄무늬가 어떻게 바뀌는지 봐요.']
  },
  {
    id: 'g-numtri', cat: 'art', t: '숫자 삼각형', lv: 1, unit: 'u4',
    d: '첫 줄엔 1, 둘째 줄엔 1 2, … 처럼 숫자가 하나씩 늘어나는 삼각형이에요. 반복 안에 반복을 넣어 만들어요.',
    code: String.raw`for i in range(1, 6):
    for j in range(1, i + 1):  # 1부터 i 까지
        print(j, end=' ')
    print()  # 한 줄 끝나면 줄 바꾸기`,
    out: "1 \n1 2 \n1 2 3 \n1 2 3 4 \n1 2 3 4 5 \n",
    tr: ['range(1, 6) 을 range(1, 10) 으로 바꿔 9줄까지 만들어 봐요.', 'print(j, ...) 를 print(i, ...) 로 바꾸면 무엇이 찍히는지 봐요.', 'print(j * j, end=\' \') 로 바꿔 제곱수 삼각형을 만들어 봐요.']
  },
  {
    id: 'g-heart', cat: 'art', t: '수학으로 그린 하트', lv: 3, unit: 'u8',
    d: '하트 모양 곡선의 식에 칸마다 좌표를 넣어 보고, 곡선 안쪽이면 별을 찍어요. 식 하나로 그림이 나오는 게 신기하죠.',
    code: String.raw`for row in range(6, -6, -1):
    y = row * 0.2          # 줄 번호를 좌표로
    line = ''
    for col in range(-15, 16):
        x = col * 0.1      # 칸 번호를 좌표로
        # 하트 곡선 식의 값이 0 이하이면 하트 안쪽
        if (x * x + y * y - 1) ** 3 - x * x * y ** 3 <= 0:
            line += '*'
        else:
            line += ' '
    print(line)`,
    out: "        *****     *****        \n     *********************     \n    ***********************    \n    ***********************    \n    ***********************    \n     *********************     \n     *********************     \n       *****************       \n        ***************        \n          ***********          \n             *****             \n               *               \n",
    tr: ["'*' 를 '@' 로 바꿔 다른 느낌의 하트를 만들어 봐요.", "else 쪽의 ' ' 를 '.' 으로 바꿔 하트 바깥도 보이게 해 봐요.", 'x = col * 0.1 을 x = col * 0.07 로 바꿔 하트를 옆으로 넓혀 봐요.']
  },
  {
    id: 'g-banner', cat: 'art', t: '큰 글자 배너', lv: 3, unit: 'u11',
    d: '글자마다 5줄짜리 그림을 사전에 넣어 두고, 같은 줄끼리 이어 붙여 큰 글자를 찍어요. 전광판이 이렇게 글자를 만들어요.',
    code: String.raw`font = {
    'C': [' ###', '#   ', '#   ', '#   ', ' ###'],
    'O': [' ## ', '#  #', '#  #', '#  #', ' ## '],
    'D': ['### ', '#  #', '#  #', '#  #', '### '],
    'E': ['####', '#   ', '### ', '#   ', '####'],
}
word = 'CODE'
for row in range(5):          # 5줄을 차례로
    line = ''
    for ch in word:
        line += font[ch][row] + '  '  # 글자마다 같은 줄을 이어 붙이기
    print(line)`,
    out: " ###   ##   ###   ####  \n#     #  #  #  #  #     \n#     #  #  #  #  ###   \n#     #  #  #  #  #     \n ###   ##   ###   ####  \n",
    tr: ["word 를 'DOC' 이나 'ODE' 로 바꿔 다른 낱말을 찍어 봐요.", "line += ... 뒤의 '  ' 를 ' ' 로 바꿔 글자 사이를 좁혀 봐요.", "사전에 'L' 을 새로 그려 넣고 word 를 'COLD' 로 바꿔 봐요."]
  },
  {
    id: 'g-bars', cat: 'art', t: '막대그래프', lv: 2, unit: 'u5',
    d: '요일마다 읽은 책 수를 = 막대로 그려요. 숫자 하나를 막대 두 칸으로 늘려서 길이를 비교하기 쉽게 했어요.',
    code: String.raw`days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
books = [3, 5, 2, 7, 4]
for i in range(len(days)):
    bar = '=' * (books[i] * 2)  # 책 1권 = 막대 2칸
    print(days[i], '|' + bar, books[i])`,
    out: "Mon |====== 3\nTue |========== 5\nWed |==== 2\nThu |============== 7\nFri |======== 4\n",
    tr: ['books 의 숫자를 내 기록으로 바꿔 봐요.', "days 에 'Sat' 을, books 에 숫자 하나를 더 넣어 막대를 하나 늘려 봐요.", '* 2 를 * 3 으로 바꿔 막대를 더 길게 그려 봐요.']
  },
  {
    id: 'g-wave', cat: 'art', t: '물결 무늬', lv: 2, unit: 'u4',
    d: '사인(sin) 함수는 올라갔다 내려가기를 되풀이해요. 그 값만큼 빈칸을 띄우고 물결(~)을 찍으면 출렁이는 물결이 나와요.',
    code: String.raw`import math
for i in range(18):
    x = int(10 + 9 * math.sin(i * 0.5))  # 사인 곡선으로 위치 정하기
    print(' ' * x + '~~~')`,
    out: "          ~~~\n              ~~~\n                 ~~~\n                  ~~~\n                  ~~~\n               ~~~\n           ~~~\n      ~~~\n   ~~~\n ~~~\n ~~~\n   ~~~\n       ~~~\n           ~~~\n               ~~~\n                  ~~~\n                  ~~~\n                 ~~~\n",
    tr: ['9 * math.sin 의 9 를 4 로 바꿔 물결 폭을 줄여 봐요.', 'i * 0.5 를 i * 0.3 으로 바꿔 더 느린 물결을 만들어 봐요.', "'~~~' 대신 '><>' 를 찍어 물결 따라 헤엄치는 물고기를 만들어 봐요."]
  },
  {
    id: 'g-spiral', cat: 'art', t: '나선 숫자표', lv: 3, unit: 'u9',
    d: '1부터 25까지를 바깥쪽부터 시계 방향으로 빙글빙글 채운 표예요. 앞이 막히면 오른쪽으로 꺾는 규칙 하나로 만들어요.',
    code: String.raw`n = 5
grid = [[0] * n for _ in range(n)]
dr = [0, 1, 0, -1]   # 오른쪽, 아래, 왼쪽, 위
dc = [1, 0, -1, 0]
r = c = d = 0
for num in range(1, n * n + 1):
    grid[r][c] = num
    nr, nc = r + dr[d], c + dc[d]
    if not (0 <= nr < n and 0 <= nc < n) or grid[nr][nc] != 0:
        d = (d + 1) % 4  # 막히면 방향 꺾기
        nr, nc = r + dr[d], c + dc[d]
    r, c = nr, nc
for row in grid:
    print(' '.join(f'{x:2}' for x in row))`,
    out: " 1  2  3  4  5\n16 17 18 19  6\n15 24 25 20  7\n14 23 22 21  8\n13 12 11 10  9\n",
    tr: ['n 을 4나 6으로 바꿔 다른 크기의 나선을 만들어 봐요.', 'n 을 7 이상으로 바꾸면 줄이 흐트러져요. {x:2} 를 {x:3} 으로 고쳐 맞춰 봐요.', 'dr 과 dc 의 순서를 바꿔 반시계 방향(아래부터)으로 돌게 해 봐요.']
  },

  // ───────── 🧰 생활 도구 ─────────
  {
    id: 'g-calendar', cat: 'life', t: '2027년 1월 달력', lv: 2, unit: 'u4',
    d: '2027년 1월 1일은 금요일이에요. 첫 주 앞을 빈칸으로 채운 뒤 날짜를 찍고, 토요일마다 줄을 바꿔 달력을 만들어요.',
    code: String.raw`print('     2027 January')
print(' Su Mo Tu We Th Fr Sa')
start = 5    # 1일이 금요일(일요일을 0으로 세면 5)
days = 31
line = '   ' * start
for day in range(1, days + 1):
    line += f'{day:3}'
    if (start + day) % 7 == 0:  # 토요일이면 줄 바꾸기
        print(line)
        line = ''
if line:
    print(line)`,
    out: "     2027 January\n Su Mo Tu We Th Fr Sa\n                 1  2\n  3  4  5  6  7  8  9\n 10 11 12 13 14 15 16\n 17 18 19 20 21 22 23\n 24 25 26 27 28 29 30\n 31\n",
    tr: ['2027년 2월은 월요일에 시작하고 28일까지 있어요. start 와 days 를 고쳐 2월 달력을 만들어 봐요.', '첫 줄 제목도 February 로 바꿔 봐요.', '내 생일이 있는 달의 시작 요일을 찾아 그 달 달력을 만들어 봐요.']
  },
  {
    id: 'g-report', cat: 'life', t: '성적표', lv: 2, unit: 'u9',
    d: '학생마다 [이름, 국어, 영어, 수학]을 한 줄로 묶은 표 자료로 평균을 구해 성적표를 찍어요.',
    code: String.raw`scores = [['Mina', 92, 85, 88],
          ['Joon', 75, 90, 82],
          ['Sora', 88, 94, 97]]
print('name   kor eng math   avg')
for s in scores:
    avg = sum(s[1:]) / 3   # 이름 뒤 세 과목의 평균
    print(f'{s[0]:5} {s[1]:4}{s[2]:4}{s[3]:5} {avg:6.1f}')`,
    out: "name   kor eng math   avg\nMina    92  85   88   88.3\nJoon    75  90   82   82.3\nSora    88  94   97   93.0\n",
    tr: ["['Hana', 80, 77, 95] 같은 줄을 더해 학생을 한 명 늘려 봐요.", '평균이 90 이상인 학생 줄 끝에 * 표시가 붙게 if 를 넣어 봐요.', '{avg:6.1f} 를 {avg:6.2f} 로 바꿔 소수 둘째 자리까지 보여 봐요.']
  },
  {
    id: 'g-allowance', cat: 'life', t: '용돈 기록장', lv: 2, unit: 'u10',
    d: '들어오고 나간 돈을 차례로 더해 가며 남은 돈을 적어요. 나간 돈은 빼기(-) 숫자로 적어 두면 더하기만으로 계산돼요.',
    code: String.raw`money = 20000   # 처음 용돈
records = [('snack', -1500), ('book', -8000), ('gift', 5000), ('bus', -1250)]
for name, amount in records:
    money += amount  # money = money + amount 를 줄여 쓴 것
    # {name:6} 은 6칸에 맞춰 쓰기, {amount:+6} 은 + 나 - 기호를 붙여 6칸에 맞춰 쓰기
    print(f'{name:6} {amount:+6}  left {money}')
print('final:', money, 'won')`,
    out: "snack   -1500  left 18500\nbook    -8000  left 10500\ngift    +5000  left 15500\nbus     -1250  left 14250\nfinal: 14250 won\n",
    tr: ['처음 용돈 money 를 30000 으로 바꿔 봐요.', "records 에 ('movie', -9000) 을 더해 기록을 하나 늘려 봐요.", '마지막에 남은 돈이 10000 보다 적으면 save money! 가 찍히도록 if 를 넣어 봐요.']
  },
  {
    id: 'g-convert', cat: 'life', t: '단위 바꾸기', lv: 1, unit: 'u2',
    d: '키(cm)를 인치로, 몸무게(kg)를 파운드로, 섭씨온도를 화씨로 바꿔요. 바꾸는 공식을 그대로 계산식으로 쓰면 돼요.',
    code: String.raw`cm = 170
print(cm, 'cm =', round(cm / 2.54, 1), 'inch')   # 1인치 = 2.54cm
kg = 55
print(kg, 'kg =', round(kg * 2.2046, 1), 'lb')
c = 25
print(c, 'C =', c * 9 / 5 + 32, 'F')   # 섭씨 → 화씨`,
    out: "170 cm = 66.9 inch\n55 kg = 121.3 lb\n25 C = 77.0 F\n",
    tr: ['cm, kg, c 에 내 키·몸무게·오늘 기온을 넣어 봐요.', 'round(…, 1) 의 1 을 0 으로 바꾸면 결과가 어떻게 달라지는지 봐요.', 'km 를 마일(1마일은 약 1.609km)로 바꾸는 줄을 하나 더 만들어 봐요.']
  },
  {
    id: 'g-discount', cat: 'life', t: '할인 계산기', lv: 1, unit: 'u2',
    d: '값과 할인율(%)을 넣으면 깎이는 돈과 내야 할 돈을 계산해요. 할인 금액은 값 × 할인율 ÷ 100 이에요.',
    code: String.raw`price = 32000
rate = 15                     # 할인율(%)
sale = price * rate // 100    # 깎이는 돈
print('price :', price)
print('sale  :', -sale)
print('pay   :', price - sale)`,
    out: "price : 32000\nsale  : -4800\npay   : 27200\n",
    tr: ['rate 를 30 으로 바꿔 30% 할인을 계산해 봐요.', 'price 에 갖고 싶은 물건 값을 넣어 봐요.', '할인 뒤에 2000원 쿠폰을 한 번 더 빼는 줄을 넣어 봐요.']
  },
  {
    id: 'g-dutch', cat: 'life', t: '더치페이 계산', lv: 2, unit: 'u3',
    d: '전체 금액을 사람 수로 나누되 100원 아래는 버려서 한 사람 몫을 정해요. 남는 돈은 계산한 사람이 내요.',
    code: String.raw`total = 50000
people = 3
each = total // people // 100 * 100   # 100원 아래는 버리기
rest = total - each * people
print('total    :', total)
print('each pays:', each)
if rest > 0:
    print('leftover :', rest, '-> host pays')`,
    out: "total    : 50000\neach pays: 16600\nleftover : 200 -> host pays\n",
    tr: ['people 을 4로 바꿔 네 명이 나눠 봐요.', '// 100 * 100 을 // 1000 * 1000 으로 바꿔 1000원 단위로 맞춰 봐요.', "rest 가 0 이면 'no leftover' 가 찍히도록 else 를 붙여 봐요."]
  },
  {
    id: 'g-clock', cat: 'life', t: '몇 분 뒤 몇 시?', lv: 2, unit: 'u2',
    d: '시각을 모두 분으로 바꿔 더한 뒤, 60으로 나눈 몫은 시, 나머지는 분으로 되돌려요. 24시가 넘으면 다시 0시부터 세요.',
    code: String.raw`h, m = 14, 35          # 지금 시각
for after in [45, 150, 600]:
    total = h * 60 + m + after   # 모두 분으로 바꿔 더하기
    hh = total // 60 % 24        # 몫은 시(24시가 넘으면 0시부터)
    mm = total % 60              # 나머지는 분
    print(f'{h}:{m:02} + {after:3} min = {hh}:{mm:02}')`,
    out: "14:35 +  45 min = 15:20\n14:35 + 150 min = 17:05\n14:35 + 600 min = 0:35\n",
    tr: ['h, m 을 지금 시각으로 바꿔 봐요.', '[45, 150, 600] 에 1440(하루)을 넣으면 어떻게 나오는지 봐요.', '{m:02} 의 02 를 지우면 시각이 어떻게 보이는지 확인해 봐요.']
  },
  {
    id: 'g-receipt', cat: 'life', t: '분식집 영수증', lv: 3, unit: 'u11',
    d: '메뉴 값은 사전 하나, 주문 개수는 또 다른 사전에 넣고 둘을 짝지어 영수증을 찍어요. 숫자 오른쪽 맞춤과 천 단위 쉼표도 써요.',
    code: String.raw`menu = {'tteokbokki': 4500, 'gimbap': 3000, 'soda': 1500}
order = {'tteokbokki': 2, 'gimbap': 1, 'soda': 3}
print('=' * 26)
total = 0
for item, qty in order.items():
    cost = menu[item] * qty   # 값 x 개수
    total += cost
    print(f'{item:12}{qty:>3} {cost:>10,}')
print('-' * 26)
print(f'{"TOTAL":15} {total:>10,}')
print('=' * 26)`,
    out: "==========================\ntteokbokki    2      9,000\ngimbap        1      3,000\nsoda          3      4,500\n--------------------------\nTOTAL               16,500\n==========================\n",
    tr: ["order 의 'soda' 개수를 5로 바꿔 봐요.", "menu 에 'ramen': 4000 을 넣고 order 에도 'ramen': 1 을 넣어 봐요.", '합계가 15000원 이상이면 1000원을 깎아 주는 줄을 TOTAL 앞에 넣어 봐요.']
  },
  {
    id: 'g-timetable', cat: 'life', t: '우리 반 시간표', lv: 3, unit: 'u9',
    d: '교시마다 요일별 과목을 리스트 안의 리스트에 담아 표로 찍고, 표 전체에서 수학 시간이 몇 번인지 세어요.',
    code: String.raw`days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
table = [['Math', 'Eng', 'Sci', 'Kor', 'PE'],
         ['Kor', 'Math', 'Art', 'Eng', 'Math'],
         ['Sci', 'Music', 'Math', 'Soc', 'Eng'],
         ['Eng', 'Kor', 'PE', 'Math', 'Sci']]
print('  |' + '|'.join(f'{d:^6}' for d in days))
print('-' * 37)
for i, row in enumerate(table):
    print(f'{i + 1} |' + '|'.join(f'{s:^6}' for s in row))
count = sum(row.count('Math') for row in table)  # 수학 시간 세기
print('Math classes:', count)`,
    out: "  | Mon  | Tue  | Wed  | Thu  | Fri  \n-------------------------------------\n1 | Math | Eng  | Sci  | Kor  |  PE  \n2 | Kor  | Math | Art  | Eng  | Math \n3 | Sci  |Music | Math | Soc  | Eng  \n4 | Eng  | Kor  |  PE  | Math | Sci  \nMath classes: 5\n",
    tr: ['table 의 과목을 우리 반 시간표로 바꿔 봐요.', "5교시 줄을 하나 더 넣어 봐요(예: ['Art', 'Sci', 'Kor', 'Music', 'Soc']).", "'Math' 대신 'Eng' 를 세도록 바꾸고, 출력 글도 고쳐 봐요."]
  },
  {
    id: 'g-steps', cat: 'life', t: '걸음 수 기록', lv: 3, unit: 'u10',
    d: '한 주 동안의 걸음 수를 막대로 그리고 목표를 넘은 날에 O 표시를 해요. 평균과 가장 많이 걸은 요일도 찾아요.',
    code: String.raw`days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
steps = [6200, 8400, 10300, 5100, 12000, 9700, 7600]
goal = 8000
for d, s in zip(days, steps):
    mark = 'O' if s >= goal else '.'   # 목표를 넘으면 O
    bar = '#' * (s // 1000)           # 1000걸음 = 막대 1칸
    print(f'{d} {s:6} {bar:12} {mark}')
print('average :', sum(steps) // len(steps))
print('best day:', days[steps.index(max(steps))])  # 가장 큰 값의 자리 찾기`,
    out: "Mon   6200 ######       .\nTue   8400 ########     O\nWed  10300 ##########   O\nThu   5100 #####        .\nFri  12000 ############ O\nSat   9700 #########    O\nSun   7600 #######      .\naverage : 8471\nbest day: Fri\n",
    tr: ['goal 을 10000 으로 올려 O 가 몇 개 남는지 봐요.', 'max 를 min 으로 바꾸고 글도 worst day 로 고쳐 가장 적게 걸은 날을 찾아 봐요.', '목표를 넘은 날이 며칠인지 세어서 마지막에 찍어 봐요.']
  },

  // ───────── 🎲 놀이·암호 ─────────
  {
    id: 'g-caesar', cat: 'game', t: '시저 암호', lv: 2, unit: 'u7',
    d: '알파벳을 정해진 칸 수만큼 뒤로 밀어 비밀 글을 만들어요. 2000년 전 로마의 카이사르가 썼다는 암호예요.',
    code: String.raw`text = 'HELLO CODING'
key = 3
secret = ''
for ch in text:
    if ch.isalpha():
        # 글자를 0~25 번호로 바꿔 key 칸 밀고 다시 글자로
        secret += chr((ord(ch) - 65 + key) % 26 + 65)
    else:
        secret += ch
print('plain :', text)
print('secret:', secret)`,
    out: "plain : HELLO CODING\nsecret: KHOOR FRGLQJ\n",
    tr: ['key 를 1이나 13으로 바꿔 봐요.', 'text 에 내 이름을 영어 대문자로 넣어 암호로 바꿔 봐요.', "text 에 암호문 'KHOOR' 를 넣고 key 를 -3 으로 하면 원래 글이 나오는지 확인해 봐요."]
  },
  {
    id: 'g-guess', cat: 'game', t: '숫자 맞히기', lv: 2, unit: 'u3',
    d: '정답보다 작으면 UP, 크면 DOWN 을 알려 주는 숫자 맞히기 놀이예요. 입력은 미리 정해 둔 50, 25, 40, 37 이에요.',
    code: String.raw`answer = 37
tries = 0
while True:
    guess = int(input())
    tries += 1
    print('guess', guess, end=': ')
    if guess < answer:      # 정답보다 작으면
        print('UP')
    elif guess > answer:    # 정답보다 크면
        print('DOWN')
    else:
        print('correct!', tries, 'tries')
        break`,
    stdin: ['50', '25', '40', '37'],
    out: "guess 50: DOWN\nguess 25: UP\nguess 40: DOWN\nguess 37: correct! 4 tries\n",
    tr: ['answer 를 바꾸고 입력 칸의 숫자도 그에 맞게 바꿔 봐요.', "tries 가 3 이하로 맞히면 'genius!' 가 함께 찍히게 해 봐요.", '정답과 차이가 5 이하일 때 close! 를 함께 알려 주게 고쳐 봐요.']
  },
  {
    id: 'g-rps', cat: 'game', t: '가위바위보 다섯 판', lv: 1, unit: 'u3',
    d: '나와 친구가 낸 손을 미리 정해 두고 다섯 판의 승부를 가려요. 무엇이 무엇을 이기는지는 사전에 적어 두었어요.',
    code: String.raw`me  = ['rock', 'paper', 'scissors', 'rock', 'paper']
you = ['scissors', 'paper', 'rock', 'paper', 'rock']
wins = {'rock': 'scissors', 'paper': 'rock', 'scissors': 'paper'}  # 왼쪽이 오른쪽을 이겨요
score = 0
for i in range(5):
    if me[i] == you[i]:
        result = 'draw'
    elif wins[me[i]] == you[i]:
        result = 'win'
        score += 1
    else:
        result = 'lose'
    print(f'{me[i]:8} vs {you[i]:8} -> {result}')
print('my wins:', score)`,
    out: "rock     vs scissors -> win\npaper    vs paper    -> draw\nscissors vs rock     -> lose\nrock     vs paper    -> lose\npaper    vs rock     -> win\nmy wins: 2\n",
    tr: ['me 의 손을 바꿔서 다섯 판을 모두 이기게 만들어 봐요.', '진 판의 수도 세어서 마지막에 함께 찍어 봐요.', '여섯 번째 판을 두 리스트에 더하고 range(5) 를 range(len(me)) 로 고쳐 봐요.']
  },
  {
    id: 'g-bingo', cat: 'game', t: '빙고 판정', lv: 3, unit: 'u9',
    d: '5×5 빙고판에서 부른 수를 X 로 지우고, 가로·세로·대각선 가운데 다 지워진 줄이 몇 개인지 세어요.',
    code: String.raw`board = [[ 7, 12,  3, 21,  9],
         [15,  1, 18,  4, 25],
         [11, 20,  8, 14,  2],
         [ 6, 23, 16, 10, 19],
         [24,  5, 13, 22, 17]]
called = [7, 1, 8, 10, 17, 12, 20, 23, 5, 3]
mark = [[n in called for n in row] for row in board]  # 부른 수면 True
for r in range(5):
    print(' '.join(' X' if mark[r][c] else f'{board[r][c]:2}' for c in range(5)))
lines = 0
for i in range(5):
    if all(mark[i]): lines += 1                        # 가로
    if all(mark[r][i] for r in range(5)): lines += 1   # 세로
if all(mark[i][i] for i in range(5)): lines += 1       # 대각선 ＼
if all(mark[i][4 - i] for i in range(5)): lines += 1   # 대각선 ／
print('BINGO lines:', lines)`,
    out: " X  X  X 21  9\n15  X 18  4 25\n11  X  X 14  2\n 6  X 16  X 19\n24  X 13 22  X\nBINGO lines: 2\n",
    tr: ['called 에 21 과 9 를 더하면 몇 줄이 되는지 예상하고 실행해 봐요.', 'lines 가 3 이상이면 BINGO!! 가 찍히게 해 봐요.', "' X' 대신 ' @' 로 지운 칸 표시를 바꿔 봐요."]
  },
  {
    id: 'g-dice', cat: 'game', t: '주사위 60번 통계', lv: 3, unit: 'u11',
    d: '주사위를 60번 던져 눈마다 몇 번 나왔는지 사전으로 세고 막대로 그려요. random.seed 로 결과를 고정해 두었어요.',
    code: String.raw`import random
random.seed(7)          # 시작값(seed)을 고정하면 늘 같은 결과
count = {}
for _ in range(60):
    n = random.randint(1, 6)
    count[n] = count.get(n, 0) + 1   # 나온 눈 세기
for face in range(1, 7):
    c = count.get(face, 0)
    print(face, '|' + '#' * c, c)
print('most:', max(count, key=count.get))`,
    out: "1 |################## 18\n2 |######### 9\n3 |##### 5\n4 |###### 6\n5 |################ 16\n6 |###### 6\nmost: 1\n",
    tr: ['random.seed(7) 의 7 을 다른 수로 바꿔 결과가 달라지는지 봐요.', '60 을 600 으로 바꾸면 막대가 너무 길어져요. 막대를 c // 10 칸으로 줄여 봐요.', '주사위 두 개를 던져 합(2~12)을 세도록 바꿔 봐요.']
  },
  {
    id: 'g-wordchain', cat: 'game', t: '끝말잇기 검사', lv: 2, unit: 'u7',
    d: '앞 낱말의 끝 글자와 다음 낱말의 첫 글자가 같은지 하나씩 검사해요. 이어지지 않는 낱말이 나오면 거기서 멈춰요.',
    code: String.raw`words = ['기차', '차표', '표범', '범인', '인형', '형광등', '등대', '대추', '사과']
for i in range(len(words)):
    w = words[i]
    if i > 0 and words[i - 1][-1] != w[0]:  # 앞 낱말 끝 글자와 비교
        print(w, '<- 틀렸어요!', words[i - 1][-1], '(으)로 시작해야 해요')
        break
    print(i + 1, w)
else:
    print('모두 잘 이어졌어요!')`,
    out: "1 기차\n2 차표\n3 표범\n4 범인\n5 인형\n6 형광등\n7 등대\n8 대추\n사과 <- 틀렸어요! 추 (으)로 시작해야 해요\n",
    tr: ["'사과' 를 '추석' 으로 바꿔 끝까지 이어지게 해 봐요.", '낱말을 세 개 더 이어 붙여 봐요.', '같은 낱말이 두 번 나오면 멈추도록 검사를 하나 더 넣어 봐요.']
  },
  {
    id: 'g-palindrome', cat: 'game', t: '회문 찾기', lv: 1, unit: 'u7',
    d: '앞에서 읽으나 뒤에서 읽으나 같은 말을 회문이라고 해요. 글자를 거꾸로 뒤집은 것과 원래 글이 같은지 비교해요.',
    code: String.raw`words = ['level', 'python', 'racecar', 'noon', 'coding', '기러기', '토마토', '사과']
for w in words:
    if w == w[::-1]:   # 거꾸로 뒤집어도 같으면 회문
        print(w, '-> 회문이에요')
    else:
        print(w, '-> 아니에요')`,
    out: "level -> 회문이에요\npython -> 아니에요\nracecar -> 회문이에요\nnoon -> 회문이에요\ncoding -> 아니에요\n기러기 -> 회문이에요\n토마토 -> 회문이에요\n사과 -> 아니에요\n",
    tr: ["words 에 '스위스' 와 '우영우' 를 더해 봐요.", '회문인 낱말의 수를 세어 마지막에 찍어 봐요.', "'Level' 처럼 대문자가 섞여도 회문으로 알아보게 w.lower() 를 써 봐요."]
  },
  {
    id: 'g-morse', cat: 'game', t: '모스 부호', lv: 2, unit: 'u11',
    d: '점(.)과 줄(-)로 글자를 나타내는 모스 부호예요. 사전에서 글자마다 부호를 찾아 이어 붙이고, 낱말 사이는 / 로 나눠요.',
    code: String.raw`morse = {'C': '-.-.', 'D': '-..', 'E': '.', 'G': '--.',
         'I': '..', 'N': '-.', 'O': '---', 'S': '...'}
word = 'SOS CODING'
code = []
for ch in word:
    if ch == ' ':
        code.append('/')         # 낱말 사이
    else:
        code.append(morse[ch])   # 사전에서 부호 찾기
print(word)
print(' '.join(code))`,
    out: "SOS CODING\n... --- ... / -.-. --- -.. .. -. --.\n",
    tr: ["word 를 'DOG' 나 'NICE' 로 바꿔 봐요(사전에 있는 글자만 써요).", "사전에 'A': '.-' 와 'T': '-' 를 더해 'CAT' 을 바꿔 봐요.", "사전에 없는 글자는 '?' 로 바꾸도록 morse.get(ch, '?') 를 써 봐요."]
  },
  {
    id: 'g-tictactoe', cat: 'game', t: '틱택토 승자 판정', lv: 3, unit: 'u9',
    d: '3×3 판에서 가로 3줄, 세로 3줄, 대각선 2줄을 모두 모아 같은 기호 세 개가 있는 줄을 찾아 이긴 쪽을 알려 줘요.',
    code: String.raw`board = ['XOX',
         'OXO',
         'OOX']
lines = []
for i in range(3):
    lines.append(board[i])                                  # 가로
    lines.append(board[0][i] + board[1][i] + board[2][i])  # 세로
lines.append(board[0][0] + board[1][1] + board[2][2])      # 대각선
lines.append(board[0][2] + board[1][1] + board[2][0])
for row in board:
    print(' ' + ' | '.join(row))
winner = 'nobody'
for line in lines:
    if line == 'XXX' or line == 'OOO':
        winner = line[0]
print('winner:', winner)`,
    out: " X | O | X\n O | X | O\n O | O | X\nwinner: X\n",
    tr: ["board 의 셋째 줄을 'OOO' 로 바꿔 O 가 이기게 해 봐요.", '아무도 이기지 않는 판을 만들어 nobody 가 나오게 해 봐요.', "이긴 줄이 몇 개인지도 세어서 찍어 봐요."]
  },
  {
    id: 'g-lotto', cat: 'game', t: '로또 번호 뽑기', lv: 1, unit: 'u5',
    d: '1부터 45까지에서 겹치지 않게 6개를 뽑아 작은 수부터 늘어놓아요. random.seed 로 씨앗을 고정해 늘 같은 번호가 나와요.',
    code: String.raw`import random
random.seed(2027)   # 씨앗 수를 고정하면 늘 같은 번호
for game in range(1, 4):
    nums = random.sample(range(1, 46), 6)   # 겹치지 않게 6개 뽑기
    nums.sort()
    print('game', game, ':', nums)`,
    out: "game 1 : [1, 6, 7, 21, 26, 30]\ngame 2 : [12, 23, 26, 39, 41, 44]\ngame 3 : [5, 12, 18, 19, 22, 40]\n",
    tr: ['range(1, 4) 를 range(1, 6) 으로 바꿔 다섯 게임을 뽑아 봐요.', 'random.seed 의 수를 내 생일로 바꿔 봐요.', 'nums.sort() 줄을 지우면 어떻게 달라지는지 확인해 봐요.']
  },

  // ───────── 🔭 수학·과학 ─────────
  {
    id: 'g-gugudan', cat: 'sci', t: '구구단 표', lv: 2, unit: 'u8',
    d: '1단부터 9단까지를 한 장의 곱셈표로 만들어요. 줄 번호와 칸 번호를 곱한 값을 3칸씩 맞춰 찍어요.',
    code: String.raw`print('  x|', end='')
for j in range(1, 10):
    print(f'{j:3}', end='')   # {j:3} 은 3칸에 맞춰 쓰기
print()
print('---+' + '-' * 27)
for i in range(1, 10):
    line = f'{i:3}|'
    for j in range(1, 10):
        line += f'{i * j:3}'   # line = line + … 을 줄여 쓴 것
    print(line)`,
    out: "  x|  1  2  3  4  5  6  7  8  9\n---+---------------------------\n  1|  1  2  3  4  5  6  7  8  9\n  2|  2  4  6  8 10 12 14 16 18\n  3|  3  6  9 12 15 18 21 24 27\n  4|  4  8 12 16 20 24 28 32 36\n  5|  5 10 15 20 25 30 35 40 45\n  6|  6 12 18 24 30 36 42 48 54\n  7|  7 14 21 28 35 42 49 56 63\n  8|  8 16 24 32 40 48 56 64 72\n  9|  9 18 27 36 45 54 63 72 81\n",
    tr: ['i * j 를 i + j 로 바꿔 덧셈표를 만들어 봐요.', 'range(1, 10) 을 모두 range(1, 13) 으로 바꾸고 {:3} 을 {:4} 로 넓혀 12단까지 만들어 봐요.', '짝수인 칸만 찍고 홀수는 . 으로 찍어 무늬를 찾아봐요.']
  },
  {
    id: 'g-pascal', cat: 'sci', t: '파스칼 삼각형', lv: 2, unit: 'u5',
    d: '양 끝은 1이고, 나머지는 바로 위 두 수를 더해 만드는 수 삼각형이에요. 위 줄 리스트로 다음 줄 리스트를 만들어요.',
    code: String.raw`row = [1]
for n in range(8):
    print(' ' * (2 * (7 - n)) + ''.join(f'{x:4}' for x in row))
    new = [1]
    for i in range(len(row) - 1):
        new.append(row[i] + row[i + 1])   # 위 두 수를 더하기
    new.append(1)
    row = new`,
    out: "                 1\n               1   1\n             1   2   1\n           1   3   3   1\n         1   4   6   4   1\n       1   5  10  10   5   1\n     1   6  15  20  15   6   1\n   1   7  21  35  35  21   7   1\n",
    tr: ['줄마다 수를 모두 더해 찍어 봐요. 어떤 규칙이 보이나요?', 'range(8) 을 range(6) 으로 바꾸고 빈칸 계산의 7 도 5 로 고쳐 봐요.', "홀수는 '*', 짝수는 ' ' 로 찍어 보면 어떤 그림이 숨어 있는지 찾아봐요."]
  },
  {
    id: 'g-sieve', cat: 'sci', t: '에라토스테네스의 체', lv: 3, unit: 'u8',
    d: '2부터 시작해 소수의 배수를 차례로 지워 나가면 남는 수가 모두 소수예요. 체로 걸러 내듯 소수를 찾는 옛 방법이에요.',
    code: String.raw`N = 60
is_prime = [True] * (N + 1)
is_prime[0] = is_prime[1] = False
for i in range(2, int(N ** 0.5) + 1):
    if is_prime[i]:
        for j in range(i * i, N + 1, i):
            is_prime[j] = False   # i 의 배수는 지우기
for n in range(1, N + 1):
    print(f'{n:3}' if is_prime[n] else '  .', end='')
    if n % 10 == 0:
        print()
print('primes:', is_prime.count(True))`,
    out: "  .  2  3  .  5  .  7  .  .  .\n 11  . 13  .  .  . 17  . 19  .\n  .  . 23  .  .  .  .  . 29  .\n 31  .  .  .  .  . 37  .  .  .\n 41  . 43  .  .  . 47  .  .  .\n  .  . 53  .  .  .  .  . 59  .\nprimes: 17\n",
    tr: ['N 을 100 으로 바꿔 100까지의 소수를 찾아봐요.', "지워진 수를 '  .' 대신 '  -' 로 찍어 봐요.", 'n % 10 을 n % 6 으로 바꿔 한 줄에 6개씩 놓으면 소수가 어느 세로줄에 몰리는지 봐요.']
  },
  {
    id: 'g-collatz', cat: 'sci', t: '콜라츠 추측', lv: 2, unit: 'u4',
    d: '짝수면 반으로, 홀수면 3배 하고 1을 더해요. 어떤 수로 시작해도 결국 1에 닿는다는 추측인데, 아직 아무도 증명하지 못했어요.',
    code: String.raw`n = 7
step = 0
while n != 1:
    print(f'{n:3} ' + '*' * (n // 2))
    if n % 2 == 0:
        n = n // 2      # 짝수면 반으로
    else:
        n = 3 * n + 1   # 홀수면 3배 더하기 1
    step += 1
print(f'{n:3}')
print('steps:', step)`,
    out: "  7 ***\n 22 ***********\n 11 *****\n 34 *****************\n 17 ********\n 52 **************************\n 26 *************\n 13 ******\n 40 ********************\n 20 **********\n 10 *****\n  5 **\n 16 ********\n  8 ****\n  4 **\n  2 *\n  1\nsteps: 16\n",
    tr: ['n 을 6이나 12로 바꿔 몇 번 만에 1이 되는지 봐요.', '지나는 동안 가장 큰 수가 얼마였는지 찾아 마지막에 찍어 봐요.', 'n 을 27로 바꾸면 아주 길어져요. 막대 줄은 지우고 steps 만 찍어 봐요.']
  },
  {
    id: 'g-fibonacci', cat: 'sci', t: '피보나치 수열', lv: 1, unit: 'u4',
    d: '앞의 두 수를 더해 다음 수를 만드는 수열이에요. 뒤로 갈수록 이웃한 두 수의 비가 황금비(약 1.618)에 가까워져요.',
    code: String.raw`a, b = 1, 1
for i in range(1, 16):
    print(f'{i:2}: {a}')
    a, b = b, a + b    # 앞의 두 수를 더해 다음 수
print('ratio:', round(b / a, 4))`,
    out: " 1: 1\n 2: 1\n 3: 2\n 4: 3\n 5: 5\n 6: 8\n 7: 13\n 8: 21\n 9: 34\n10: 55\n11: 89\n12: 144\n13: 233\n14: 377\n15: 610\nratio: 1.618\n",
    tr: ['range(1, 16) 을 range(1, 21) 로 바꿔 20번째 수까지 보여 줘요.', 'a, b = 1, 1 을 a, b = 2, 1 로 바꾸면(루카스 수열) 어떻게 되는지 봐요.', '줄마다 지금까지의 합을 함께 찍어 봐요.']
  },
  {
    id: 'g-life', cat: 'sci', t: '생명 게임', lv: 3, unit: 'u9',
    d: '이웃이 3이면 태어나고, 2나 3이면 살아남고, 나머지는 사라져요. 간단한 규칙만으로 글라이더가 대각선으로 걸어가요.',
    code: String.raw`N = 6
start = ['......', '..#...', '...#..', '.###..', '......', '......']
grid = [[1 if ch == '#' else 0 for ch in row] for row in start]
def step(g):
    new = [[0] * N for _ in range(N)]
    for r in range(N):
        for c in range(N):
            near = 0
            for dr in (-1, 0, 1):
                for dc in (-1, 0, 1):
                    rr, cc = r + dr, c + dc
                    if (dr or dc) and 0 <= rr < N and 0 <= cc < N:
                        near += g[rr][cc]
            if near == 3 or (g[r][c] and near == 2):  # 태어나거나 살아남기
                new[r][c] = 1
    return new
gens = [grid]
for _ in range(4):
    gens.append(step(gens[-1]))
print('   '.join(f'gen {i} ' for i in range(5)))
for r in range(N):
    print('   '.join(''.join('#' if g[r][c] else '.' for c in range(N)) for g in gens))`,
    out: "gen 0    gen 1    gen 2    gen 3    gen 4 \n......   ......   ......   ......   ......\n..#...   ......   ......   ......   ......\n...#..   .#.#..   ...#..   ..#...   ...#..\n.###..   ..##..   .#.#..   ...##.   ....#.\n......   ..#...   ..##..   ..##..   ..###.\n......   ......   ......   ......   ......\n",
    tr: ["start 를 '..###.' 한 줄만 있는 판으로 바꿔 깜빡이(blinker)를 만들어 봐요.", "'#' 와 '.' 대신 'O' 와 ' ' 로 찍어 봐요.", '태어나는 조건 near == 3 을 near == 3 or near == 6 으로 바꾸면 어떻게 달라지는지 봐요.']
  },
  {
    id: 'g-sierpinski', cat: 'sci', t: '시에르핀스키 삼각형', lv: 3, unit: 'u8',
    d: '파스칼 삼각형에서 값이 홀수인 칸에만 별을 찍으면 삼각형 안에 삼각형이 끝없이 들어 있는 무늬가 나타나요.',
    code: String.raw`row = [1]
for y in range(16):
    # 홀수면 '*', 짝수면 빈칸
    print(' ' * (15 - y) + ' '.join('*' if x % 2 else ' ' for x in row))
    new = [1]
    for i in range(len(row) - 1):
        new.append(row[i] + row[i + 1])   # 파스칼 삼각형 다음 줄
    new.append(1)
    row = new`,
    out: "               *\n              * *\n             *   *\n            * * * *\n           *       *\n          * *     * *\n         *   *   *   *\n        * * * * * * * *\n       *               *\n      * *             * *\n     *   *           *   *\n    * * * *         * * * *\n   *       *       *       *\n  * *     * *     * *     * *\n *   *   *   *   *   *   *   *\n* * * * * * * * * * * * * * * *\n",
    tr: ['range(16) 을 range(8) 로, 15 를 7 로 바꿔 작은 삼각형을 만들어 봐요.', "x % 2 를 x % 3 으로 바꾸면 어떤 무늬가 나오는지 봐요.", "'*' 를 '^' 나 'A' 로 바꿔 산맥처럼 꾸며 봐요."]
  },
  {
    id: 'g-binclock', cat: 'sci', t: '2진수 시계', lv: 2, unit: 'u7',
    d: '시·분·초를 0과 1만 쓰는 2진수로 바꿔 불빛(O)으로 보여 줘요. 컴퓨터는 모든 수를 이렇게 켜짐과 꺼짐으로 기억해요.',
    code: String.raw`h, m, s = 13, 45, 27
for name, v in [('hour', h), ('min', m), ('sec', s)]:
    bits = format(v, '06b')   # 6자리 2진수 글자로
    lamp = bits.replace('1', 'O').replace('0', '.')  # 1은 켜진 불, 0은 꺼진 불
    print(f'{name:4} {v:2} = {bits}  {lamp}')`,
    out: "hour 13 = 001101  ..OO.O\nmin  45 = 101101  O.OO.O\nsec  27 = 011011  .OO.OO\n",
    tr: ['h, m, s 를 지금 시각으로 바꿔 봐요.', "'06b' 를 '08b' 로 바꾸면 무엇이 달라지는지 봐요.", "format(v, '06b') 대신 format(v, 'x') 를 써서 16진수로도 찍어 봐요."]
  },
  {
    id: 'g-tempgraph', cat: 'sci', t: '월평균 기온 그래프', lv: 2, unit: 'u5',
    d: '서울의 달마다 평균 기온(대략)을 막대로 그려요. 영하는 기준선(|) 왼쪽으로, 영상은 오른쪽으로 뻗어요.',
    code: String.raw`months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
          'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
temps = [-2, 1, 6, 13, 18, 23, 26, 26, 22, 15, 8, 1]
for m, t in zip(months, temps):
    if t >= 0:
        bar = '   |' + '#' * t
    else:
        bar = ' ' * (3 + t) + '#' * (-t) + '|'   # 영하는 왼쪽으로
    print(f'{m} {t:3}C {bar}')`,
    out: "Jan  -2C  ##|\nFeb   1C    |#\nMar   6C    |######\nApr  13C    |#############\nMay  18C    |##################\nJun  23C    |#######################\nJul  26C    |##########################\nAug  26C    |##########################\nSep  22C    |######################\nOct  15C    |###############\nNov   8C    |########\nDec   1C    |#\n",
    tr: ['temps 의 1월 값을 -3 으로 바꿔 봐요.', '가장 더운 달과 가장 추운 달을 찾아 마지막에 찍어 봐요.', "25도 이상인 달은 '#' 대신 '!' 로 막대를 그려 봐요."]
  },
  {
    id: 'g-planet', cat: 'sci', t: '다른 행성에서 내 몸무게', lv: 1, unit: 'u5',
    d: '행성과 달마다 끌어당기는 힘(중력)이 달라서 같은 몸도 무게가 달라져요. 지구 중력을 1로 놓고 곱해서 구해요.',
    code: String.raw`weight = 50   # 지구에서 내 몸무게(kg)
planets = ['Mercury', 'Venus', 'Moon', 'Mars', 'Jupiter', 'Saturn']
gravity = [0.38, 0.91, 0.17, 0.38, 2.53, 1.07]  # 지구를 1로 볼 때 중력
for i in range(len(planets)):
    print(f'{planets[i]:8} {weight * gravity[i]:6.1f} kg')`,
    out: "Mercury    19.0 kg\nVenus      45.5 kg\nMoon        8.5 kg\nMars       19.0 kg\nJupiter   126.5 kg\nSaturn     53.5 kg\n",
    tr: ['weight 에 내 몸무게를 넣어 봐요.', "planets 에 'Neptune' 을, gravity 에 1.14 를 더해 봐요.", '무게가 지구보다 무거워지는 곳에는 heavy! 가 함께 찍히게 해 봐요.']
  }
];
