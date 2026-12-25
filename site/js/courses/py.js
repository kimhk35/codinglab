// Python 과정 데이터. 1부(39개)는 이 파일, 2부(61개, 2026-12-08)는 py-more.js 에 있고 아래에서 단원 차례대로 합친다.
import more from './py-more.js';
import { orderLessons } from './order.js';

const course = {
  lang: 'py', name: 'Python', josa: '을', ext: 'py',
  units: [
    { id: 'u1', title: '출력과 값', goal: '화면에 글자와 수를 보여 줄 수 있어요' },
    { id: 'u2', title: '변수와 계산', goal: '값에 이름을 붙여 저장하고 다시 쓸 수 있어요' },
    { id: 'u3', title: '조건', goal: '상황에 따라 다른 일을 하게 만들 수 있어요' },
    { id: 'u4', title: '반복', goal: '같은 일을 여러 번 시킬 수 있어요' },
    { id: 'u5', title: '묶음 자료(리스트)', goal: '여러 값을 한 이름으로 묶어 다룰 수 있어요' },
    { id: 'u6', title: '함수', goal: '자주 쓰는 일을 묶어 이름을 붙일 수 있어요' },
    { id: 'u7', title: '글자 다루기(문자열)', goal: '글자를 세고 자르고 바꿀 수 있어요' },
    { id: 'u8', title: '반복 더 깊게', goal: '반복 안의 반복, 멈추기·건너뛰기로 더 어려운 문제를 풀어요' },
    { id: 'u9', title: '표 자료(리스트 안의 리스트)', goal: '줄과 칸이 있는 표를 만들고 계산할 수 있어요' },
    { id: 'u10', title: '찾기와 줄 세우기', goal: '원하는 값을 찾고, 값을 차례대로 정렬할 수 있어요' },
    { id: 'u11', title: '이름표 자료(사전)', goal: '값에 이름표를 붙여 담고 이름으로 꺼낼 수 있어요' },
    { id: 'p', title: '프로젝트 4개', goal: '배운 것을 모두 모아 작은 프로그램 네 개를 완성해요' }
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
      hints: ['total = milk + bread 는 두 상자의 값을 더해 total에 넣어요.', '= 오른쪽의 계산을 먼저 끝낸 뒤 그 값을 왼쪽 total 에 넣어요: 2500 + 3000 = 5500', '그대로 실행하면 완료돼요.'],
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
    },

    // ---------- 4단원 반복 ----------
    {
      id: 'py-u4-01', unit: 'u4', kind: 'read', title: '응원 문구 다섯 번', time: 4,
      lead: 'for 반복문은 들여 쓴 줄을 정해진 횟수만큼 되풀이해요. range(5)는 0, 1, 2, 3, 4 다섯 개의 수를 차례로 만들어 i에 넣어 줘요.',
      task: '실행해서 응원 문구가 다섯 번 나오는지 확인하세요. 「한 줄씩 보기」로 i가 0부터 4까지 바뀌는 것도 보세요.',
      hints: ['range(5)는 5번 반복해요.', '들여 쓴 print가 반복될 때마다 한 번씩 실행돼요.', '그대로 실행하면 완료돼요.'],
      starter: 'for i in range(5):\n    print("할 수 있어!")',
      solution: 'for i in range(5):\n    print("할 수 있어!")',
      cases: [{ stdin: [], expected: '할 수 있어!\n할 수 있어!\n할 수 있어!\n할 수 있어!\n할 수 있어!' }],
      note: 'range(n) → 0부터 n-1까지, 모두 n개'
    },
    {
      id: 'py-u4-02', unit: 'u4', kind: 'follow', title: '구구단 한 단 출력', time: 5,
      lead: '반복할 때마다 i 값이 바뀌니까, i를 계산에 쓰면 매번 다른 결과가 나와요. range(1, 10)은 1부터 9까지예요(끝 수 10은 빠져요).',
      task: '3단을 출력하는 예제를 실행하세요. 실행한 뒤 dan 값을 바꿔 다른 단도 출력해 보세요.',
      hints: ['range(1, 10)은 1, 2, …, 9예요.', 'dan * i 가 곱셈 결과예요.', '처음 코드 그대로 실행하면 완료돼요.'],
      starter: 'dan = 3\nfor i in range(1, 10):\n    print(dan, "x", i, "=", dan * i)',
      solution: 'dan = 3\nfor i in range(1, 10):\n    print(dan, "x", i, "=", dan * i)',
      cases: [{ stdin: [], expected: Array.from({ length: 9 }, (_, i) => `3 x ${i + 1} = ${3 * (i + 1)}`).join('\n') }],
      note: 'range(시작, 끝) → 시작부터 끝-1까지'
    },
    {
      id: 'py-u4-03', unit: 'u4', kind: 'change', title: '1부터 100까지 더하기', time: 5,
      lead: '반복하면서 값을 계속 더해 쌓는 것을 "누적"이라고 해요. total을 0으로 시작하고, 반복할 때마다 total = total + i 로 i를 더해요.',
      task: '1부터 100까지 더하면 5050이에요. 그런데 지금은 4950이 나와요. 한 곳을 고쳐 5050이 나오게 하세요.',
      hints: ['range의 끝 수는 포함되지 않아요.', 'range(1, 100)은 99에서 멈춰요.', 'for i in range(1, 101):'],
      starter: 'total = 0\nfor i in range(1, 100):\n    total = total + i\nprint(total)',
      solution: 'total = 0\nfor i in range(1, 101):\n    total = total + i\nprint(total)',
      cases: [{ stdin: [], expected: '5050' }],
      note: '누적 합: 반복 전에 total = 0, 반복 안에서 total = total + 값'
    },
    {
      id: 'py-u4-04', unit: 'u4', kind: 'blank', title: '목표 금액까지 저금하기', time: 6,
      lead: 'while은 조건이 참인 동안 계속 반복해요. 몇 번 반복할지 미리 모를 때 써요. f"{week}주"처럼 글자 앞에 f를 붙이면 중괄호 안에 변수 값을 넣을 수 있어요.',
      task: '매주 3000원씩 저금해요. 20000원을 모으려면 몇 주가 걸리는지 구하도록 빈칸을 채우세요.',
      hints: ['빈칸은 목표 금액이에요.', 'saved < 20000 인 동안 계속 저금해요.', 'while saved < 20000:'],
      starter: 'saved = 0\nweek = 0\nwhile saved < ___:\n    saved = saved + 3000\n    week = week + 1\nprint(f"{week}주 걸려요")',
      solution: 'saved = 0\nweek = 0\nwhile saved < 20000:\n    saved = saved + 3000\n    week = week + 1\nprint(f"{week}주 걸려요")',
      cases: [{ stdin: [], expected: '7주 걸려요' }],
      note: 'while 조건: — 조건이 거짓이 될 때까지 반복. 언젠가 거짓이 되는지 꼭 확인!'
    },
    {
      id: 'py-u4-05', unit: 'u4', kind: 'change', title: '3의 배수만 세기', time: 6,
      lead: '반복 안에 조건문을 넣으면 원하는 것만 골라 셀 수 있어요. i % 3 == 0 은 "i를 3으로 나눈 나머지가 0인가?", 곧 "3의 배수인가?"예요.',
      task: '1부터 30까지 중 3의 배수는 10개예요. 지금은 짝수를 세고 있어요. 고쳐서 10이 나오게 하세요.',
      hints: ['if 줄의 나누는 수를 보세요.', '% 2 는 짝수 검사, % 3 은 3의 배수 검사예요.', 'if i % 3 == 0:'],
      starter: 'count = 0\nfor i in range(1, 31):\n    if i % 2 == 0:\n        count = count + 1\nprint(count)',
      solution: 'count = 0\nfor i in range(1, 31):\n    if i % 3 == 0:\n        count = count + 1\nprint(count)',
      cases: [{ stdin: [], expected: '10' }],
      note: '반복 안의 if는 들여쓰기가 두 번(공백 8칸)이에요.'
    },
    {
      id: 'py-u4-06', unit: 'u4', kind: 'write', title: '걷기 기록 합계와 최고 기록', time: 9,
      lead: '반복과 조건을 함께 써서 합계와 최고 기록을 구해 봐요. 최고 기록은 best = 0 으로 시작해, 더 큰 값이 나올 때마다 바꿔 넣으면 돼요.',
      task: '첫 줄에 기록한 날 수, 그다음 줄부터 날마다 걸음 수를 입력받아요. 합계와 최고 기록을 출력하세요. 입력이 3, 5000, 8000, 6500이면 이렇게 나와요.\n합계 19500\n최고 8000',
      hints: ['n = int(input()) 으로 날 수를 받고 for i in range(n): 으로 반복하세요.', '반복 안에서 걸음 수를 받아 total에 더하고, best보다 크면 best에 넣으세요.', 'n = int(input())\ntotal = 0\nbest = 0\nfor i in range(n):\n    steps = int(input())\n    total = total + steps\n    if steps > best:\n        best = steps\nprint("합계", total)\nprint("최고", best)'],
      starter: '# 날 수와 걸음 수를 입력받아 합계와 최고 기록을 출력하세요\n',
      solution: 'n = int(input())\ntotal = 0\nbest = 0\nfor i in range(n):\n    steps = int(input())\n    total = total + steps\n    if steps > best:\n        best = steps\nprint("합계", total)\nprint("최고", best)',
      cases: [{ stdin: ['3', '5000', '8000', '6500'], expected: '합계 19500\n최고 8000' }, { stdin: ['2', '1000', '900'], expected: '합계 1900\n최고 1000' }, { stdin: ['1', '4200'], expected: '합계 4200\n최고 4200' }],
      note: '최댓값 찾기: 처음엔 작은 값으로 시작하고, 더 큰 값을 만나면 바꿔요.'
    },

    // ---------- 5단원 묶음 자료(리스트) ----------
    {
      id: 'py-u5-01', unit: 'u5', kind: 'read', title: '오늘 할 일 목록', time: 4,
      lead: '리스트는 여러 값을 대괄호 [ ] 안에 쉼표로 나열해 한 이름으로 묶은 것이에요. len()은 리스트에 든 값의 개수를 알려 줘요.',
      task: '실행해서 리스트 전체와 개수 3이 출력되는지 확인하세요.',
      hints: ['리스트를 print하면 대괄호째로 보여요.', 'len(todo)는 3이에요.', '그대로 실행하면 완료돼요.'],
      starter: 'todo = ["숙제", "운동", "독서"]\nprint(todo)\nprint(len(todo))',
      solution: 'todo = ["숙제", "운동", "독서"]\nprint(todo)\nprint(len(todo))',
      cases: [{ stdin: [], expected: "['숙제', '운동', '독서']\n3" }],
      note: '리스트 = [값1, 값2, 값3], len(리스트) → 개수'
    },
    {
      id: 'py-u5-02', unit: 'u5', kind: 'follow', title: '첫째·마지막 할 일 꺼내기', time: 4,
      lead: '리스트의 값마다 자리 번호(인덱스)가 있어요. 번호는 0부터 시작해서 첫째는 todo[0]이에요. -1은 맨 뒤를 뜻해서 todo[-1]은 마지막 값이에요.',
      task: '예제를 실행해 첫째와 마지막 할 일이 나오는지 확인하세요.',
      hints: ['첫째 값은 [0] 이에요. [1]이 아니에요!', '[-1]은 맨 마지막 값이에요.', '그대로 실행하면 완료돼요.'],
      starter: 'todo = ["숙제", "운동", "독서"]\nprint(todo[0])\nprint(todo[-1])',
      solution: 'todo = ["숙제", "운동", "독서"]\nprint(todo[0])\nprint(todo[-1])',
      cases: [{ stdin: [], expected: '숙제\n독서' }],
      note: '자리 번호: 0, 1, 2 … / 뒤에서부터: -1, -2 …'
    },
    {
      id: 'py-u5-03', unit: 'u5', kind: 'change', title: '할 일 추가하기', time: 4,
      lead: '리스트.append(값)은 리스트 맨 끝에 값을 하나 붙여요. 리스트는 만든 뒤에도 늘리거나 바꿀 수 있어요.',
      task: '할 일 목록 끝에 "청소"를 추가해야 하는데, 실수로 "독서"를 한 번 더 넣었어요. 고쳐서 4개짜리 목록이 나오게 하세요.',
      hints: ['고칠 곳은 append 괄호 안이에요.', '"독서"를 "청소"로 바꾸세요.', 'todo.append("청소")'],
      starter: 'todo = ["숙제", "운동", "독서"]\ntodo.append("독서")\nprint(todo)',
      solution: 'todo = ["숙제", "운동", "독서"]\ntodo.append("청소")\nprint(todo)',
      cases: [{ stdin: [], expected: "['숙제', '운동', '독서', '청소']" }],
      note: '리스트.append(값) → 맨 뒤에 추가'
    },
    {
      id: 'py-u5-04', unit: 'u5', kind: 'blank', title: '장보기 목록 하나씩 출력', time: 5,
      lead: 'for 변수 in 리스트: 라고 쓰면 리스트의 값을 앞에서부터 하나씩 꺼내 변수에 넣으며 반복해요. range 대신 리스트를 바로 쓸 수 있어요.',
      task: '장보기 목록을 한 줄에 하나씩 "- 우유"처럼 출력하도록 빈칸을 채우세요.',
      hints: ['빈칸에는 하나씩 꺼낼 리스트 이름이 들어가요.', '리스트 이름은 cart예요.', 'for item in cart:'],
      starter: 'cart = ["우유", "달걀", "사과"]\nfor item in ___:\n    print("-", item)',
      solution: 'cart = ["우유", "달걀", "사과"]\nfor item in cart:\n    print("-", item)',
      cases: [{ stdin: [], expected: '- 우유\n- 달걀\n- 사과' }],
      note: 'for 값 in 리스트: — 값을 하나씩 꺼내며 반복'
    },
    {
      id: 'py-u5-05', unit: 'u5', kind: 'change', title: '일주일 기온 평균', time: 5,
      lead: 'sum(리스트)는 합계, len(리스트)는 개수, max(리스트)는 가장 큰 값이에요. 평균은 sum(리스트) / len(리스트)로 구해요. 개수를 직접 세어 쓰는 것보다 len을 쓰는 게 안전해요.',
      task: '7일 기온의 평균은 5.0이에요. 그런데 나누는 수가 잘못돼서 7.0이 나와요. 고쳐 보세요.',
      hints: ['기온은 7개인데 5로 나누고 있어요.', '개수는 len(temps)로 구할 수 있어요.', 'print("평균", sum(temps) / len(temps))'],
      starter: 'temps = [3, 5, 2, 6, 4, 7, 8]\nprint("평균", sum(temps) / 5)',
      solution: 'temps = [3, 5, 2, 6, 4, 7, 8]\nprint("평균", sum(temps) / len(temps))',
      cases: [{ stdin: [], expected: '평균 5.0' }],
      note: 'sum · len · max · min — 리스트를 다루는 기본 함수'
    },
    {
      id: 'py-u5-06', unit: 'u5', kind: 'write', title: '평균보다 높은 점수 세기', time: 9,
      lead: '점수를 리스트에 모아 두면 평균을 구한 뒤 다시 하나씩 비교할 수 있어요. 빈 리스트 [ ]에서 시작해 append로 하나씩 넣어 보세요.',
      task: '첫 줄에 학생 수, 그다음 줄부터 점수를 입력받아요. 평균보다 높은 점수가 몇 개인지 출력하세요. 입력이 4, 70, 80, 90, 60이면(평균 75) 이렇게 나와요.\n평균보다 높은 점수 2개',
      hints: ['scores = [] 로 시작해 반복하며 scores.append(int(input()))을 하세요.', '평균을 구한 뒤 for s in scores: 로 다시 돌며 s > avg 인 것을 세세요.', 'n = int(input())\nscores = []\nfor i in range(n):\n    scores.append(int(input()))\navg = sum(scores) / len(scores)\ncount = 0\nfor s in scores:\n    if s > avg:\n        count = count + 1\nprint(f"평균보다 높은 점수 {count}개")'],
      starter: 'n = int(input())\nscores = []\n# ① n번 반복하며 점수를 하나씩 받아 scores에 append 하세요\n\n# ② 평균 avg = sum(scores) / len(scores) 를 구하세요\n\n# ③ count = 0 에서 시작해, scores를 다시 돌며 avg보다 큰 점수를 세세요\n\n# ④ "평균보다 높은 점수 2개" 모양으로 출력하세요\n',
      solution: 'n = int(input())\nscores = []\nfor i in range(n):\n    scores.append(int(input()))\navg = sum(scores) / len(scores)\ncount = 0\nfor s in scores:\n    if s > avg:\n        count = count + 1\nprint(f"평균보다 높은 점수 {count}개")',
      cases: [{ stdin: ['4', '70', '80', '90', '60'], expected: '평균보다 높은 점수 2개' }, { stdin: ['3', '50', '50', '80'], expected: '평균보다 높은 점수 1개' }, { stdin: ['2', '70', '70'], expected: '평균보다 높은 점수 0개' }],
      note: '빈 리스트 [ ] + append → 입력값 모으기'
    },

    // ---------- 6단원 함수 ----------
    {
      id: 'py-u6-01', unit: 'u6', kind: 'read', title: '인사 함수 만들기', time: 4,
      lead: 'def 이름(): 으로 함수를 만들면, 들여 쓴 줄들이 그 이름 아래 하나로 묶여요. 만들기만 해서는 실행되지 않고, 이름() 으로 불러야 실행돼요. 두 번 부르면 두 번 실행돼요.',
      task: '실행해서 인사가 두 번 나오는지 확인하세요. 「한 줄씩 보기」로 함수 안으로 들어갔다 나오는 모습도 보세요.',
      hints: ['def 줄은 함수를 만들기만 해요.', 'hello() 한 번에 함수 안 두 줄이 실행돼요.', '그대로 실행하면 완료돼요.'],
      starter: 'def hello():\n    print("안녕하세요!")\n    print("오늘도 화이팅!")\n\nhello()\nhello()',
      solution: 'def hello():\n    print("안녕하세요!")\n    print("오늘도 화이팅!")\n\nhello()\nhello()',
      cases: [{ stdin: [], expected: '안녕하세요!\n오늘도 화이팅!\n안녕하세요!\n오늘도 화이팅!' }],
      note: 'def 이름(): 로 만들고, 이름() 으로 불러요.'
    },
    {
      id: 'py-u6-02', unit: 'u6', kind: 'follow', title: '이름 넣어 인사하기', time: 5,
      lead: '괄호 안에 매개변수를 두면, 부를 때 넣은 값이 그 상자에 들어가요. greet("지민")을 부르면 함수 안의 name 상자에 "지민"이 들어가요.',
      task: '예제를 실행하세요. 「한 줄씩 보기」에서 greet 안의 상자에 이름이 들어가는 것을 확인해 보세요.',
      hints: ['greet("지민") → name = "지민"', '글자 + 글자는 이어 붙이기예요.', '그대로 실행하면 완료돼요.'],
      starter: 'def greet(name):\n    print(name + "님, 반가워요!")\n\ngreet("지민")\ngreet("민수")',
      solution: 'def greet(name):\n    print(name + "님, 반가워요!")\n\ngreet("지민")\ngreet("민수")',
      cases: [{ stdin: [], expected: '지민님, 반가워요!\n민수님, 반가워요!' }],
      note: 'def 함수(매개변수): — 부를 때 넣은 값이 매개변수에 들어가요.'
    },
    {
      id: 'py-u6-03', unit: 'u6', kind: 'change', title: '넓이 돌려주기', time: 6,
      lead: 'print는 화면에 보여 줄 뿐이고, return은 계산한 값을 부른 곳으로 돌려줘요. return이 없는 함수를 불러서 그 결과를 변수에 담으면, "없음"이라는 뜻의 None이 들어가요.',
      task: '지금은 20과 "넓이는 None" 두 줄이 나와요. 함수가 넓이를 돌려주도록 한 줄을 고쳐 "넓이는 20" 한 줄만 나오게 하세요.',
      hints: ['함수 안의 print 줄이 문제예요.', 'print(w * h) 대신 return w * h 를 쓰세요.', 'def area(w, h):\n    return w * h'],
      starter: 'def area(w, h):\n    print(w * h)\n\nresult = area(4, 5)\nprint("넓이는", result)',
      solution: 'def area(w, h):\n    return w * h\n\nresult = area(4, 5)\nprint("넓이는", result)',
      cases: [{ stdin: [], expected: '넓이는 20' }],
      note: 'return 값 — 값을 돌려주고 함수를 끝내요.'
    },
    {
      id: 'py-u6-04', unit: 'u6', kind: 'blank', title: '섭씨를 화씨로 바꾸는 함수', time: 5,
      lead: '공식을 함수로 만들어 두면 어떤 값이든 넣기만 하면 돼요. 화씨 = 섭씨 × 1.8 + 32 예요.',
      task: '빈칸에 공식을 넣어 0도는 32.0, 30도는 86.0이 나오게 하세요.',
      hints: ['빈칸에는 돌려줄 계산식이 들어가요.', '섭씨는 매개변수 c예요.', 'return c * 1.8 + 32'],
      starter: 'def to_f(c):\n    return ___\n\nprint(to_f(0))\nprint(to_f(30))',
      solution: 'def to_f(c):\n    return c * 1.8 + 32\n\nprint(to_f(0))\nprint(to_f(30))',
      cases: [{ stdin: [], expected: '32.0\n86.0' }],
      note: '공식 하나 = 함수 하나. 여러 번 다시 쓸 수 있어요.'
    },
    {
      id: 'py-u6-05', unit: 'u6', kind: 'change', title: '함수를 여러 번 부르기', time: 5,
      lead: '함수의 좋은 점은 다시 쓰기예요. 같은 함수에 다른 값을 넣어 부르면 다른 결과가 나와요.',
      task: '두 번째 줄은 연필(500원) 4개의 값이어야 해요. 두 번째 부르는 줄만 고쳐 3600과 2000이 나오게 하세요.',
      hints: ['고칠 곳은 마지막 줄 괄호 안의 값이에요.', '가격 500, 개수 4를 넣으세요.', 'print(total_price(500, 4))'],
      starter: 'def total_price(price, count):\n    return price * count\n\nprint(total_price(1200, 3))\nprint(total_price(1200, 3))',
      solution: 'def total_price(price, count):\n    return price * count\n\nprint(total_price(1200, 3))\nprint(total_price(500, 4))',
      cases: [{ stdin: [], expected: '3600\n2000' }],
      note: '같은 함수, 다른 값 → 다른 결과'
    },
    {
      id: 'py-u6-06', unit: 'u6', kind: 'write', title: '점수 → 등급 함수', time: 8,
      lead: '3단원에서 만든 등급 매기기를 함수로 묶어 봐요. 함수 안에서는 print 대신 return "A"처럼 등급을 돌려주세요.',
      task: '점수를 받아 90 이상 "A", 80 이상 "B", 나머지 "C"를 돌려주는 함수 grade를 만드세요. 그리고 점수 하나를 입력받아 이렇게 출력하세요(입력이 85일 때).\n등급: B',
      hints: ['def grade(score): 안에 if / elif / else 와 return을 쓰세요.', '입력받은 점수로 grade(점수)를 불러 print하세요.', 'def grade(score):\n    if score >= 90:\n        return "A"\n    elif score >= 80:\n        return "B"\n    else:\n        return "C"\n\ns = int(input())\nprint("등급:", grade(s))'],
      starter: '# 함수 grade를 만들고 입력받은 점수의 등급을 출력하세요\n',
      solution: 'def grade(score):\n    if score >= 90:\n        return "A"\n    elif score >= 80:\n        return "B"\n    else:\n        return "C"\n\ns = int(input())\nprint("등급:", grade(s))',
      cases: [{ stdin: ['85'], expected: '등급: B' }, { stdin: ['95'], expected: '등급: A' }, { stdin: ['60'], expected: '등급: C' }],
      note: '함수 안의 return은 값을 돌려주고 바로 함수를 끝내요.'
    },

    // ---------- 마무리 프로젝트: 성적 처리기 ----------
    {
      id: 'py-p-01', unit: 'p', kind: 'write', title: '성적 처리기 ① 이름과 점수 입력받기', time: 10,
      lead: '이제 배운 것을 모아 작은 프로젝트를 만들어요. 첫 번째는 성적 처리기예요. 3단계로 만들어요. 1단계에서는 학생 수와 학생마다 이름·점수를 입력받아 두 리스트에 모아요.',
      task: '첫 줄에 학생 수, 그다음에는 학생마다 이름 한 줄, 점수 한 줄을 입력받아요. 모두 받은 뒤 한 줄에 "이름 점수"씩 출력하세요. 입력이 3, 지민, 90, 민수, 75, 서연, 82이면 이렇게 나와요.\n지민 90\n민수 75\n서연 82',
      hints: ['names = [], scores = [] 두 리스트를 만들고 반복하며 append 하세요.', '출력은 for i in range(n): print(names[i], scores[i]) 처럼 같은 자리 번호로 꺼내요.', 'n = int(input())\nnames = []\nscores = []\nfor i in range(n):\n    names.append(input())\n    scores.append(int(input()))\nfor i in range(n):\n    print(names[i], scores[i])'],
      starter: '# 1단계: 이름과 점수를 입력받아 리스트에 모으세요\n',
      solution: 'n = int(input())\nnames = []\nscores = []\nfor i in range(n):\n    names.append(input())\n    scores.append(int(input()))\nfor i in range(n):\n    print(names[i], scores[i])',
      cases: [{ stdin: ['3', '지민', '90', '민수', '75', '서연', '82'], expected: '지민 90\n민수 75\n서연 82' }, { stdin: ['2', '하늘', '100', '바다', '58'], expected: '하늘 100\n바다 58' }],
      note: '같은 학생의 이름과 점수는 두 리스트에서 같은 자리 번호에 있어요.'
    },
    {
      id: 'py-p-02', unit: 'p', kind: 'write', title: '성적 처리기 ② 평균·최고·최저 계산', time: 10,
      lead: '2단계에서는 1단계 코드에 이어서 평균·최고·최저를 구해요. 평균은 함수 average로 만들고, round(값, 1)로 소수 첫째 자리까지 반올림해요.',
      task: '1단계 출력 뒤에 평균(소수 첫째 자리), 최고 점수, 최저 점수를 출력하세요. 같은 입력이면 이렇게 나와요.\n지민 90\n민수 75\n서연 82\n평균 82.3\n최고 90\n최저 75',
      hints: ['def average(lst): 안에서 round(sum(lst) / len(lst), 1)을 돌려주세요.', '최고·최저는 max(scores), min(scores)예요.', 'def average(lst):\n    return round(sum(lst) / len(lst), 1)\n…(1단계 코드)…\nprint("평균", average(scores))\nprint("최고", max(scores))\nprint("최저", min(scores))'],
      starter: 'n = int(input())\nnames = []\nscores = []\nfor i in range(n):\n    names.append(input())\n    scores.append(int(input()))\nfor i in range(n):\n    print(names[i], scores[i])\n\n# 2단계: 평균·최고·최저를 출력하세요\n',
      solution: 'def average(lst):\n    return round(sum(lst) / len(lst), 1)\n\nn = int(input())\nnames = []\nscores = []\nfor i in range(n):\n    names.append(input())\n    scores.append(int(input()))\nfor i in range(n):\n    print(names[i], scores[i])\n\nprint("평균", average(scores))\nprint("최고", max(scores))\nprint("최저", min(scores))',
      cases: [{ stdin: ['3', '지민', '90', '민수', '75', '서연', '82'], expected: '지민 90\n민수 75\n서연 82\n평균 82.3\n최고 90\n최저 75' }, { stdin: ['2', '하늘', '100', '바다', '58'], expected: '하늘 100\n바다 58\n평균 79.0\n최고 100\n최저 58' }],
      note: 'round(3.14159, 2) → 3.14'
    },
    {
      id: 'py-p-03', unit: 'p', kind: 'write', title: '성적 처리기 ③ 등급표 보고서 출력', time: 12,
      lead: '마지막 3단계예요. 등급 함수를 더해 보기 좋은 성적표를 출력해요. 90 이상 A, 80 이상 B, 70 이상 C, 나머지는 D예요.',
      task: '아래 모양 그대로 출력하세요(같은 입력일 때).\n=== 성적표 ===\n지민 90 A\n민수 75 C\n서연 82 B\n---\n평균 82.3\n최고 90\n최저 75',
      hints: ['def grade(score): 를 만들어 A·B·C·D를 돌려주세요.', '학생 줄은 print(names[i], scores[i], grade(scores[i])) 처럼 써요. 맨 위와 가운데에 "=== 성적표 ===", "---" 줄을 넣으세요.', 'def grade(score):\n    if score >= 90:\n        return "A"\n    elif score >= 80:\n        return "B"\n    elif score >= 70:\n        return "C"\n    else:\n        return "D"\n…\nprint("=== 성적표 ===")\nfor i in range(n):\n    print(names[i], scores[i], grade(scores[i]))\nprint("---")\n…'],
      starter: 'def average(lst):\n    return round(sum(lst) / len(lst), 1)\n\nn = int(input())\nnames = []\nscores = []\nfor i in range(n):\n    names.append(input())\n    scores.append(int(input()))\nfor i in range(n):\n    print(names[i], scores[i])\n\nprint("평균", average(scores))\nprint("최고", max(scores))\nprint("최저", min(scores))\n\n# 3단계: 등급 함수를 만들고 성적표 모양으로 바꿔 보세요\n',
      solution: 'def average(lst):\n    return round(sum(lst) / len(lst), 1)\n\ndef grade(score):\n    if score >= 90:\n        return "A"\n    elif score >= 80:\n        return "B"\n    elif score >= 70:\n        return "C"\n    else:\n        return "D"\n\nn = int(input())\nnames = []\nscores = []\nfor i in range(n):\n    names.append(input())\n    scores.append(int(input()))\n\nprint("=== 성적표 ===")\nfor i in range(n):\n    print(names[i], scores[i], grade(scores[i]))\nprint("---")\nprint("평균", average(scores))\nprint("최고", max(scores))\nprint("최저", min(scores))',
      cases: [{ stdin: ['3', '지민', '90', '민수', '75', '서연', '82'], expected: '=== 성적표 ===\n지민 90 A\n민수 75 C\n서연 82 B\n---\n평균 82.3\n최고 90\n최저 75' }, { stdin: ['2', '하늘', '100', '바다', '58'], expected: '=== 성적표 ===\n하늘 100 A\n바다 58 D\n---\n평균 79.0\n최고 100\n최저 58' }],
      note: '축하해요! 출력·변수·조건·반복·리스트·함수를 모두 써서 프로그램 하나를 완성했어요.'
    }
  ]
};
course.lessons = orderLessons(course.units, [...course.lessons, ...more]);
export default course;
