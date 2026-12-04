// Python 과정 데이터. 계획서1에서는 1단원 견본 6개만 넣는다(나머지는 계획서2).
export default {
  lang: 'py', name: 'Python', ext: 'py',
  units: [
    { id: 'u1', title: '출력과 값', goal: '화면에 글자와 수를 보여 줄 수 있어요' },
    { id: 'u2', title: '변수와 계산', goal: '값에 이름을 붙여 저장하고 다시 쓸 수 있어요' },
    { id: 'u3', title: '조건', goal: '상황에 따라 다른 일을 하게 만들 수 있어요' }
  ],
  lessons: [
    {
      id: 'py-u1-01', unit: 'u1', kind: 'read', title: '첫 인사 출력하기', time: 3,
      lead: 'print()는 괄호 안의 값을 화면에 보여 주는 명령이에요. 글자는 따옴표로 감싸야 Python이 "이건 글자구나" 하고 알아봐요.',
      task: '실행 단추를 눌러 결과 창에 인사말이 나오는지 확인해 보세요.',
      hints: ['오른쪽 아래 ▶ 코드 실행 단추를 누르면 돼요.', 'Ctrl + Enter를 눌러도 실행돼요.', '코드를 바꾸지 않고 그대로 실행하면 완료돼요.'],
      starter: 'print("안녕하세요!")',
      solution: 'print("안녕하세요!")',
      cases: [{ stdin: [], expected: '안녕하세요!' }],
      note: 'print("글자") — 따옴표 안의 글자가 그대로 화면에 나와요.'
    },
    {
      id: 'py-u1-02', unit: 'u1', kind: 'follow', title: '자기소개 카드 만들기', time: 4,
      lead: 'print()를 여러 번 쓰면 한 줄씩 차례로 출력돼요. 위에서 아래로, 쓴 순서대로 실행된다는 것이 프로그램의 기본 규칙이에요.',
      task: '예제를 그대로 실행해 세 줄짜리 자기소개 카드를 확인하세요. 실행한 뒤에는 내 이야기로 바꿔 봐도 좋아요.',
      hints: ['print() 한 번이 한 줄을 만들어요.', '줄의 순서를 바꾸면 출력 순서도 바뀌어요.', '예제를 그대로 실행하면 완료돼요.'],
      starter: 'print("이름: 코딩이")\nprint("좋아하는 음식: 떡볶이")\nprint("오늘 기분: 맑음")',
      solution: 'print("이름: 코딩이")\nprint("좋아하는 음식: 떡볶이")\nprint("오늘 기분: 맑음")',
      cases: [{ stdin: [], expected: '이름: 코딩이\n좋아하는 음식: 떡볶이\n오늘 기분: 맑음' }],
      note: '프로그램은 위에서 아래로 한 줄씩 실행돼요.'
    },
    {
      id: 'py-u1-03', unit: 'u1', kind: 'change', title: '용돈 계산하기', time: 4,
      lead: '따옴표 없이 수를 쓰면 Python이 계산을 해 줘요. print(3000 + 1500)은 4500을 출력해요. 더하기 +, 빼기 -, 곱하기 *, 나누기 /를 쓸 수 있어요.',
      task: '간식값이 1500원에서 2500원으로 올랐어요. 계산식을 고쳐 5500이 출력되게 하세요.',
      hints: ['바꿀 곳은 + 뒤의 수 하나예요.', '1500을 2500으로 바꿔 보세요.', 'print(3000 + 2500)'],
      starter: 'print(3000 + 1500)',
      solution: 'print(3000 + 2500)',
      cases: [{ stdin: [], expected: '5500' }],
      note: '따옴표가 없는 수는 계산돼요. print(2 + 3) → 5'
    },
    {
      id: 'py-u1-04', unit: 'u1', kind: 'blank', title: '사과 값 계산하기', time: 5,
      lead: 'print()에 쉼표(,)로 여러 값을 나열하면 한 칸씩 띄어서 한 줄에 출력돼요. 글자와 계산 결과를 함께 보여 줄 때 편리해요.',
      task: '사과 한 개는 1200원이에요. 빈칸(___)을 채워 "사과 값: 3600"이 출력되게 하세요.',
      hints: ['빈칸에는 사과 한 개의 값이 들어가요.', '___ * 3 은 "한 개 값 × 3개"라는 뜻이에요.', 'print("사과 값:", 1200 * 3)'],
      starter: 'print("사과 값:", ___ * 3)',
      solution: 'print("사과 값:", 1200 * 3)',
      cases: [{ stdin: [], expected: '사과 값: 3600' }],
      note: 'print(값1, 값2) — 쉼표로 나열하면 사이에 빈칸 하나가 들어가요.'
    },
    {
      id: 'py-u1-05', unit: 'u1', kind: 'change', title: '글자 "2"와 수 2는 달라요', time: 5,
      lead: '따옴표로 감싼 "2"는 글자이고, 따옴표 없는 2는 수예요. 글자끼리 +를 하면 이어 붙이고, 수끼리 +를 하면 더해요. 그래서 "2" + "3"은 23이 돼요.',
      task: '코드를 고쳐 2와 3을 더한 값 5가 출력되게 하세요.',
      hints: ['지금은 글자 두 개를 이어 붙이고 있어요.', '따옴표를 지우면 수가 돼요.', 'print(2 + 3)'],
      starter: 'print("2" + "3")',
      solution: 'print(2 + 3)',
      cases: [{ stdin: [], expected: '5' }],
      note: '"2" + "3" → 23 (이어 붙이기), 2 + 3 → 5 (더하기)'
    },
    {
      id: 'py-u1-06', unit: 'u1', kind: 'write', title: '분식집 영수증 만들기', time: 7,
      lead: '이제 처음부터 직접 짜 볼 차례예요. 지금까지 배운 print(), 쉼표, 계산을 모두 써 보세요.',
      task: '김밥 3000원과 라면 4000원을 샀어요. 아래처럼 세 줄을 출력하세요. 합계는 직접 계산하지 말고 Python이 계산하게 하세요.\n김밥 3000\n라면 4000\n합계 7000',
      hints: ['print()를 세 번 쓰면 세 줄이 나와요.', '첫 줄은 print("김밥", 3000) 처럼 쓸 수 있어요.', 'print("김밥", 3000)\nprint("라면", 4000)\nprint("합계", 3000 + 4000)'],
      starter: '# 여기에 코드를 쓰세요\n',
      solution: 'print("김밥", 3000)\nprint("라면", 4000)\nprint("합계", 3000 + 4000)',
      cases: [{ stdin: [], expected: '김밥 3000\n라면 4000\n합계 7000' }],
      note: '# 뒤의 글은 설명(주석)이라 실행되지 않아요.'
    },

    // ---------- 2단원 변수와 계산 ----------
    {
      id: 'py-u2-01', unit: 'u2', kind: 'read', title: '변수에 용돈 담기', time: 3,
      lead: '변수는 값을 담아 두는 이름표 붙은 상자예요. money = 10000 은 "money라는 상자에 10000을 넣어라"라는 뜻이에요. 등호(=)는 "같다"가 아니라 "넣는다"예요.',
      task: '실행해서 상자에 담긴 값이 출력되는지 확인하세요. 「한 줄씩 보기」를 누르면 상자가 만들어지는 모습도 볼 수 있어요.',
      hints: ['▶ 코드 실행을 누르세요.', 'print(money)는 상자 money 안의 값을 보여 줘요.', '코드를 그대로 실행하면 완료돼요.'],
      starter: 'money = 10000\nprint(money)',
      solution: 'money = 10000\nprint(money)',
      cases: [{ stdin: [], expected: '10000' }],
      note: '이름 = 값 — 오른쪽 값을 왼쪽 이름의 상자에 넣어요.'
    },
    {
      id: 'py-u2-02', unit: 'u2', kind: 'follow', title: '장바구니 합계 구하기', time: 4,
      lead: '변수끼리 계산할 수도 있어요. 우유값과 빵값을 각각 상자에 넣고, 두 상자의 값을 더해 새 상자 total에 넣어요.',
      task: '예제를 실행해 합계가 나오는지 확인하세요. 그다음 「한 줄씩 보기」로 total 상자가 언제 생기는지 살펴보세요.',
      hints: ['total = milk + bread 는 두 상자의 값을 더해 total에 넣어요.', '계산은 오른쪽부터 해요: 2500 + 3000 = 5500', '그대로 실행하면 완료돼요.'],
      starter: 'milk = 2500\nbread = 3000\ntotal = milk + bread\nprint("합계:", total)',
      solution: 'milk = 2500\nbread = 3000\ntotal = milk + bread\nprint("합계:", total)',
      cases: [{ stdin: [], expected: '합계: 5500' }],
      note: '새 변수 = 변수1 + 변수2 — 계산한 결과를 새 상자에 담아요.'
    },
    {
      id: 'py-u2-03', unit: 'u2', kind: 'change', title: '할인가 계산하기', time: 4,
      lead: '변수를 쓰면 값 하나만 바꿔도 계산 결과가 따라 바뀌어요. 그래서 가격이나 할인 금액이 바뀌어도 식을 고칠 필요가 없어요.',
      task: '할인 쿠폰이 3000원에서 5000원으로 바뀌었어요. 한 곳만 고쳐 15000이 출력되게 하세요.',
      hints: ['바꿀 곳은 discount 상자에 넣는 값이에요.', 'discount = 5000', 'price = 20000\ndiscount = 5000\nprint(price - discount)'],
      starter: 'price = 20000\ndiscount = 3000\nprint(price - discount)',
      solution: 'price = 20000\ndiscount = 5000\nprint(price - discount)',
      cases: [{ stdin: [], expected: '15000' }],
      note: '값이 바뀌면 변수에 넣는 값만 고치면 돼요.'
    },
    {
      id: 'py-u2-04', unit: 'u2', kind: 'blank', title: '사탕을 똑같이 나누기', time: 5,
      lead: '나눗셈에는 세 가지가 있어요. / 는 소수까지 나누고, // 는 몫만, % 는 나머지만 구해요. 17 // 5 는 3, 17 % 5 는 2예요.',
      task: '사탕 17개를 5명에게 똑같이 나눠요. 빈칸을 채워 한 사람이 받는 개수 3과 남는 개수 2가 나오게 하세요.',
      hints: ['한 사람이 받는 개수는 "몫"이에요.', '몫을 구하는 기호는 // 예요.', 'print("한 사람:", candy // people)'],
      starter: 'candy = 17\npeople = 5\nprint("한 사람:", candy ___ people)\nprint("남은 사탕:", candy % people)',
      solution: 'candy = 17\npeople = 5\nprint("한 사람:", candy // people)\nprint("남은 사탕:", candy % people)',
      cases: [{ stdin: [], expected: '한 사람: 3\n남은 사탕: 2' }],
      note: '7 / 2 → 3.5, 7 // 2 → 3 (몫), 7 % 2 → 1 (나머지)'
    },
    {
      id: 'py-u2-05', unit: 'u2', kind: 'change', title: '이름을 물어보고 인사하기', time: 5,
      lead: 'input()은 사용자가 입력한 값을 읽어 와요. name = input() 이라고 쓰면 입력한 글자가 name 상자에 들어가요. 이 실습에서는 오른쪽 아래 입력칸에 이름을 적고 실행하세요.',
      task: '지금은 누가 입력해도 "손님"이라고 인사해요. 입력받은 이름으로 인사하도록 고치세요.',
      hints: ['입력받은 이름은 name 상자에 들어 있어요.', '"손님" 대신 따옴표 없이 name 을 쓰세요.', 'name = input()\nprint("안녕하세요,", name)'],
      starter: 'name = input()\nprint("안녕하세요,", "손님")',
      solution: 'name = input()\nprint("안녕하세요,", name)',
      cases: [{ stdin: ['지민'], expected: '안녕하세요, 지민' }, { stdin: ['민수'], expected: '안녕하세요, 민수' }],
      note: '"name"은 글자 name 이고, name 은 상자 안의 값이에요.'
    },
    {
      id: 'py-u2-06', unit: 'u2', kind: 'write', title: '두 과목 평균 구하기', time: 7,
      lead: 'input()으로 받은 값은 언제나 글자예요. 계산하려면 int()로 수로 바꿔야 해요. int(input())처럼 한 번에 쓸 수 있어요.',
      task: '국어 점수와 수학 점수를 차례로 입력받아 평균을 출력하세요. 입력이 90과 80이면 이렇게 나와야 해요.\n평균: 85.0',
      hints: ['점수 두 개를 int(input())으로 각각 받으세요.', '평균은 (점수1 + 점수2) / 2 예요. 괄호를 꼭 쓰세요.', 'kor = int(input())\nmath = int(input())\nprint("평균:", (kor + math) / 2)'],
      starter: '# 국어와 수학 점수를 input()으로 받아 보세요\n',
      solution: 'kor = int(input())\nmath = int(input())\nprint("평균:", (kor + math) / 2)',
      cases: [{ stdin: ['90', '80'], expected: '평균: 85.0' }, { stdin: ['70', '75'], expected: '평균: 72.5' }],
      note: 'int("90") → 90. 글자를 수로 바꿔야 계산할 수 있어요.'
    },

    // ---------- 3단원 조건 ----------
    {
      id: 'py-u3-01', unit: 'u3', kind: 'read', title: '비 오면 우산 챙기기', time: 4,
      lead: 'if 다음의 조건이 참(True)이면 아래에 들여 쓴 줄을 실행하고, 거짓(False)이면 건너뛰어요. 콜론(:)과 들여쓰기(공백 4칸)를 꼭 지켜야 해요.',
      task: '실행해 두 줄이 나오는지 확인하세요. rain = False 로 바꿔 실행하면 어떻게 달라지는지도 해 보세요(완료는 처음 코드 그대로 실행해야 돼요).',
      hints: ['들여 쓴 줄은 조건이 참일 때만 실행돼요.', '마지막 줄은 들여 쓰지 않아서 언제나 실행돼요.', '처음 코드 그대로 실행하면 완료돼요.'],
      starter: 'rain = True\nif rain:\n    print("우산을 챙기세요")\nprint("다녀오세요!")',
      solution: 'rain = True\nif rain:\n    print("우산을 챙기세요")\nprint("다녀오세요!")',
      cases: [{ stdin: [], expected: '우산을 챙기세요\n다녀오세요!' }],
      note: 'if 조건:  ← 콜론, 다음 줄은 공백 4칸 들여쓰기'
    },
    {
      id: 'py-u3-02', unit: 'u3', kind: 'follow', title: '통과 / 재도전 알려 주기', time: 4,
      lead: 'else는 "그렇지 않으면"이에요. 조건이 참이면 if 쪽을, 거짓이면 else 쪽을 실행해요. 두 길 중 꼭 하나만 가요.',
      task: '예제를 실행하세요. 「한 줄씩 보기」로 어느 길로 가는지 따라가 보세요.',
      hints: ['score >= 60 은 "score가 60 이상인가?"예요.', '75는 60 이상이라 if 쪽으로 가요.', '그대로 실행하면 완료돼요.'],
      starter: 'score = 75\nif score >= 60:\n    print("통과")\nelse:\n    print("재도전")',
      solution: 'score = 75\nif score >= 60:\n    print("통과")\nelse:\n    print("재도전")',
      cases: [{ stdin: [], expected: '통과' }],
      note: '>= 이상, <= 이하, > 초과, < 미만, == 같다, != 다르다'
    },
    {
      id: 'py-u3-03', unit: 'u3', kind: 'change', title: '놀이기구 키 제한', time: 4,
      lead: '비교 기호 하나 차이로 결과가 바뀌어요. > 는 "보다 크다"라서 같은 값은 포함하지 않아요. 같은 값도 포함하려면 >= 를 써요.',
      task: '키가 130cm 이상이면 탈 수 있어요. 지금은 딱 130cm인 사람이 못 타요. 기호를 고쳐 "탈 수 있어요"가 나오게 하세요.',
      hints: ['문제는 if 줄의 비교 기호예요.', '"이상"은 >= 예요.', 'if height >= 130:'],
      starter: 'height = 130\nif height > 130:\n    print("탈 수 있어요")\nelse:\n    print("다음에 타요")',
      solution: 'height = 130\nif height >= 130:\n    print("탈 수 있어요")\nelse:\n    print("다음에 타요")',
      cases: [{ stdin: [], expected: '탈 수 있어요' }],
      note: '경계값(딱 130)에서 맞게 동작하는지 늘 확인하세요.'
    },
    {
      id: 'py-u3-04', unit: 'u3', kind: 'blank', title: '점수로 등급 매기기', time: 6,
      lead: 'elif는 "아니면 혹시"예요. 위에서부터 차례로 조건을 확인하고, 처음 참인 곳 하나만 실행해요. 그래서 90 이상을 먼저 걸러 내면 elif에서는 90 미만만 남아요.',
      task: '입력한 점수가 90 이상이면 A, 80 이상이면 B, 나머지는 C가 나오게 빈칸을 채우세요. 입력칸에 점수를 적어 시험해 보세요.',
      hints: ['빈칸에는 B가 되는 조건이 들어가요.', '90 이상은 이미 위에서 걸렀으니 80 이상인지만 보면 돼요.', 'elif score >= 80:'],
      starter: 'score = int(input())\nif score >= 90:\n    print("A")\nelif ___:\n    print("B")\nelse:\n    print("C")',
      solution: 'score = int(input())\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelse:\n    print("C")',
      cases: [{ stdin: ['85'], expected: 'B' }, { stdin: ['95'], expected: 'A' }, { stdin: ['80'], expected: 'B' }, { stdin: ['70'], expected: 'C' }],
      note: 'if → elif → else 순서로 확인하고, 하나만 실행해요.'
    },
    {
      id: 'py-u3-05', unit: 'u3', kind: 'change', title: '청소년 요금 할인', time: 6,
      lead: 'and는 "둘 다 참", or는 "하나라도 참"이에요. 13살 이상이면서 18살 이하인 사람을 고르려면 and를 써야 해요.',
      task: '지금은 25살도 청소년 요금이 나와요. 한 단어를 고쳐 13~18살만 청소년 요금이 나오게 하세요.',
      hints: ['25 >= 13 이 참이라서 or 전체가 참이 돼요.', '두 조건이 모두 맞아야 하니 and가 필요해요.', 'if age >= 13 and age <= 18:'],
      starter: 'age = int(input())\nif age >= 13 or age <= 18:\n    print("청소년 요금 1000원")\nelse:\n    print("일반 요금 1500원")',
      solution: 'age = int(input())\nif age >= 13 and age <= 18:\n    print("청소년 요금 1000원")\nelse:\n    print("일반 요금 1500원")',
      cases: [{ stdin: ['25'], expected: '일반 요금 1500원' }, { stdin: ['15'], expected: '청소년 요금 1000원' }, { stdin: ['13'], expected: '청소년 요금 1000원' }, { stdin: ['10'], expected: '일반 요금 1500원' }],
      note: 'A and B → 둘 다 참일 때만 참, A or B → 하나만 참이어도 참'
    },
    {
      id: 'py-u3-06', unit: 'u3', kind: 'write', title: '택배비 계산기', time: 8,
      lead: '이제 조건문을 처음부터 짜 볼 차례예요. 무게에 따라 요금이 세 단계로 나뉘니 if, elif, else를 모두 써 보세요.',
      task: '택배 무게(kg)를 정수로 입력받아요. 5kg 이하는 3000, 10kg 이하는 5000, 그보다 무거우면 8000이에요. 입력이 7이면 이렇게 출력하세요.\n택배비 5000',
      hints: ['weight = int(input()) 으로 무게를 받으세요.', 'if weight <= 5: → elif weight <= 10: → else: 순서로 써요.', 'weight = int(input())\nif weight <= 5:\n    print("택배비", 3000)\nelif weight <= 10:\n    print("택배비", 5000)\nelse:\n    print("택배비", 8000)'],
      starter: '# 무게를 입력받아 택배비를 출력하세요\n',
      solution: 'weight = int(input())\nif weight <= 5:\n    print("택배비", 3000)\nelif weight <= 10:\n    print("택배비", 5000)\nelse:\n    print("택배비", 8000)',
      cases: [{ stdin: ['7'], expected: '택배비 5000' }, { stdin: ['3'], expected: '택배비 3000' }, { stdin: ['5'], expected: '택배비 3000' }, { stdin: ['10'], expected: '택배비 5000' }, { stdin: ['12'], expected: '택배비 8000' }],
      note: '경계값(5, 10)을 넣어 직접 시험해 보세요.'
    }
  ]
};
