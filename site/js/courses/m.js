// MATLAB 과정 데이터. 1부(39개, 확인-MATLAB-설계.html)는 이 파일, 2부(61개, 확인-100개-설계.html, 2026-12-08)는 m-more.js 에 있고 아래에서 단원 차례대로 합친다.
// MATLAB 은 브라우저에서 돌릴 수 없어 실행하지 않는다(selfCheck). 학습자가 "모범 답안과 비교"를 보고 스스로 완료한다.
// cases[0].expected 는 진짜 MATLAB 에서 모범 답안을 돌렸을 때 나오는 결과(입력은 타자 친 값까지 함께 적음),
// cases[0].stdin 은 그때 넣은 "입력 예"다.
// 수는 disp 대신 fprintf 로 찍는다(disp 는 수 앞에 빈칸을 붙여 결과를 알아보기 어렵다).
import more from './m-more.js';
import { orderLessons } from './order.js';

const L = (...lines) => lines.join('\n');

const course = {
  lang: 'm', name: 'MATLAB', josa: '을', ext: 'm', selfCheck: true,
  heroLead: 'MATLAB 코드를 직접 써 보고 모범 답안과 견주며 배우는 실습실이에요. 11단원과 프로젝트, 100개 실습을 차례로 풀어요.',
  units: [
    { id: 'u1', title: '출력과 값', goal: '화면에 글자와 수를 보여 줄 수 있어요' },
    { id: 'u2', title: '변수와 계산', goal: '값에 이름을 붙여 저장하고 다시 쓸 수 있어요' },
    { id: 'u3', title: '조건', goal: '상황에 따라 다른 일을 하게 만들 수 있어요' },
    { id: 'u4', title: '반복', goal: '같은 일을 여러 번 시킬 수 있어요' },
    { id: 'u5', title: '묶음 자료(행렬)', goal: '여러 값을 한 줄로 담아 한꺼번에 계산할 수 있어요' },
    { id: 'u6', title: '함수', goal: '자주 쓰는 일을 묶어 이름을 붙일 수 있어요' },
    { id: 'u7', title: '글자 다루기(문자열)', goal: '글자를 자르고 바꾸고 견줄 수 있어요' },
    { id: 'u8', title: '반복 더 깊게', goal: '반복을 겹치고 멈추고 건너뛸 수 있어요' },
    { id: 'u9', title: '표 자료(2차원 행렬)', goal: '줄과 칸이 있는 표를 만들고 계산할 수 있어요' },
    { id: 'u10', title: '찾기와 줄 세우기', goal: '값을 찾고 작은 것부터 줄 세울 수 있어요' },
    { id: 'u11', title: '이름표 자료(구조체)', goal: '값마다 이름표를 붙여 담고 꺼낼 수 있어요' },
    { id: 'p', title: '프로젝트 4개', goal: '배운 것을 모두 모아 작은 프로그램 네 개를 완성해요' }
  ],
  lessons: [
    // ---------- 1단원 출력과 값 ----------
    {
      id: 'm-u1-01', unit: 'u1', kind: 'read', title: '첫 인사 출력하기', time: 4,
      lead: "MATLAB은 이 사이트에서 실행되지 않아요. 대신 코드를 읽고 써 본 뒤, 아래 \"모범 답안과 비교\" 단추로 견주어 보며 배워요. disp()는 괄호 안의 것을 화면에 보여 줘요. 글자는 작은따옴표(' ')로 감싸요.",
      task: '코드를 읽고 아래 "실행하면 이렇게 나와요" 칸과 맞춰 본 뒤, 비교 단추를 눌러 완료하세요.',
      hints: ["disp('…') 한 줄이 한 줄을 출력해요.", '글자는 작은따옴표로 감싸요. 큰따옴표가 아니에요.', '코드를 바꾸지 않고 비교한 뒤 "맞게 썼어요"를 누르면 돼요.'],
      starter: "disp('안녕하세요!')",
      solution: "disp('안녕하세요!')",
      cases: [{ stdin: [], expected: '안녕하세요!' }],
      note: "disp('글자') — 글자를 한 줄 보여 줘요. 학교에 MATLAB이 있다면 코드 저장 단추로 .m 파일을 받아 돌려 볼 수 있어요."
    },
    {
      id: 'm-u1-02', unit: 'u1', kind: 'follow', title: '자기소개 카드 만들기', time: 4,
      lead: 'disp()를 여러 번 쓰면 한 줄씩 차례로 나와요. 프로그램은 위에서 아래로 한 줄씩 실행돼요.',
      task: '예제를 편집기에 그대로 따라 쳐 보고(지운 뒤 다시 써도 좋아요) 비교해 보세요.',
      hints: ['disp() 하나가 한 줄을 만들어요.', '작은따옴표를 닫는 것을 잊지 마세요.', '세 줄을 그대로 쓰면 돼요.'],
      starter: L("disp('이름: 코딩이')", "disp('좋아하는 음식: 떡볶이')", "disp('오늘 기분: 맑음')"),
      solution: L("disp('이름: 코딩이')", "disp('좋아하는 음식: 떡볶이')", "disp('오늘 기분: 맑음')"),
      cases: [{ stdin: [], expected: '이름: 코딩이\n좋아하는 음식: 떡볶이\n오늘 기분: 맑음' }],
      note: 'disp는 늘 줄을 바꿔 줘요.'
    },
    {
      id: 'm-u1-03', unit: 'u1', kind: 'change', title: '용돈 계산하기', time: 5,
      lead: "계산한 수를 보여 줄 때는 fprintf()를 써요. fprintf('%d\\n', 3000 + 1500)에서 %d는 \"여기에 정수가 들어가요\", \\n은 \"줄을 바꿔요\"라는 표시예요. 쉼표 뒤의 계산 결과 4500이 %d 자리에 들어가요.",
      task: '간식값이 1500원에서 2500원으로 올랐어요. 계산식을 고쳐 5500이 나오게 하세요.',
      hints: ['바꿀 곳은 + 뒤의 수 하나예요.', '1500을 2500으로 바꿔 보세요.', "fprintf('%d\\n', 3000 + 2500)"],
      starter: "fprintf('%d\\n', 3000 + 1500)",
      solution: "fprintf('%d\\n', 3000 + 2500)",
      cases: [{ stdin: [], expected: '5500' }],
      note: "fprintf('%d\\n', 값) — %d 자리에 값이 들어가고 \\n에서 줄이 바뀌어요."
    },
    {
      id: 'm-u1-04', unit: 'u1', kind: 'blank', title: '사과 값 계산하기', time: 5,
      lead: "fprintf()에서는 글자와 %d 자리를 섞어 쓸 수 있어요. fprintf('사과 값: %d\\n', 값)이면 \"사과 값: \" 뒤에 값이 들어가요. 곱하기는 * 예요.",
      task: '사과 한 개는 1200원이에요. 빈칸(___)을 채워 "사과 값: 3600"이 나오게 하세요.',
      hints: ['빈칸에는 사과 한 개의 값이 들어가요.', '___ * 3 은 "한 개 값 × 3개"라는 뜻이에요.', "fprintf('사과 값: %d\\n', 1200 * 3)"],
      starter: "fprintf('사과 값: %d\\n', ___ * 3)",
      solution: "fprintf('사과 값: %d\\n', 1200 * 3)",
      cases: [{ stdin: [], expected: '사과 값: 3600' }],
      note: "fprintf('글자 %d\\n', 값) — 글자와 값을 한 줄에 함께 보여 줘요."
    },
    {
      id: 'm-u1-05', unit: 'u1', kind: 'change', title: '세미콜론을 빼면 값이 보여요', time: 6,
      lead: 'MATLAB만의 특징이에요. 줄 끝의 세미콜론(;)은 "결과를 화면에 보이지 마세요"라는 뜻이에요. 세미콜론을 빼면 그 줄의 결과가 total = 처럼 이름과 함께 바로 보여요. 계산 중간값을 슬쩍 확인할 때 편해요. apples = 2; 처럼 값에 이름을 붙이는 변수는 다음 단원에서 자세히 배워요.',
      task: '마지막 줄의 세미콜론을 지워 total 값이 화면에 보이게 하세요.',
      hints: ['세 줄 모두 끝에 ; 가 있어서 지금은 아무것도 안 보여요.', '마지막 줄 total = apples + pears; 의 ; 만 지우면 돼요.', 'total = apples + pears'],
      starter: L('apples = 2;', 'pears = 3;', 'total = apples + pears;'),
      solution: L('apples = 2;', 'pears = 3;', 'total = apples + pears'),
      cases: [{ stdin: [], expected: 'total =\n\n     5\n' }],
      note: '줄 끝 ; 있음 = 조용히 계산만, 없음 = 결과도 보여 줌. MATLAB 판에 따라 빈 줄 모양은 조금 다를 수 있어요.'
    },
    {
      id: 'm-u1-06', unit: 'u1', kind: 'write', title: '분식집 영수증 만들기', time: 7,
      lead: '이제 직접 써 봐요. 줄마다 fprintf()를 하나씩 쓰고, 합계는 계산식으로 구해요.',
      task: '떡볶이 4000원, 김밥 3000원을 샀어요. "떡볶이: 4000원", "김밥: 3000원", "합계: 7000원" 세 줄이 나오게 쓰세요. 합계는 4000 + 3000으로 계산하세요.',
      hints: ['한 줄에 fprintf() 하나예요. 끝에 \\n을 잊지 마세요.', "fprintf('떡볶이: %d원\\n', 4000)", "마지막 줄은 fprintf('합계: %d원\\n', 4000 + 3000)"],
      starter: L('% 영수증 세 줄을 출력하세요', ''),
      solution: L("fprintf('떡볶이: %d원\\n', 4000)", "fprintf('김밥: %d원\\n', 3000)", "fprintf('합계: %d원\\n', 4000 + 3000)"),
      cases: [{ stdin: [], expected: '떡볶이: 4000원\n김밥: 3000원\n합계: 7000원' }],
      note: '% 로 시작하는 줄은 주석(설명 메모)이라 실행되지 않아요.'
    },

    // ---------- 2단원 변수와 계산 ----------
    {
      id: 'm-u2-01', unit: 'u2', kind: 'read', title: '변수에 용돈 담기', time: 4,
      lead: 'money = 10000; 은 "money라는 이름표를 붙인 상자에 10000을 넣어요"라는 뜻이에요. 그 뒤로는 money라고 쓰면 10000을 꺼내 써요. 줄 끝에 ;를 붙이면 값을 넣기만 하고 화면에는 보여 주지 않아요.',
      task: '코드를 읽고 예상 결과와 맞춰 본 뒤 비교해 완료하세요.',
      hints: ['= 는 "같다"가 아니라 "오른쪽 값을 왼쪽 상자에 넣는다"예요.', 'fprintf가 money 상자의 값을 %d 자리에 넣어요.', '그대로 비교하면 돼요.'],
      starter: L('money = 10000;', "fprintf('내 용돈: %d원\\n', money)"),
      solution: L('money = 10000;', "fprintf('내 용돈: %d원\\n', money)"),
      cases: [{ stdin: [], expected: '내 용돈: 10000원' }],
      note: '이름 = 값; — 변수에 값을 넣어요. 이름은 영어로 시작해요.'
    },
    {
      id: 'm-u2-02', unit: 'u2', kind: 'follow', title: '장바구니 합계 구하기', time: 4,
      lead: '변수끼리 더해 새 변수에 넣을 수 있어요. 값이 바뀌어도 맨 위 숫자만 고치면 돼요.',
      task: '예제를 따라 쳐 보고 비교해 보세요.',
      hints: ['우유·빵·달걀 값을 각각 변수에 넣어요.', 'total = milk + bread + egg; 로 더해요.', '네 줄과 출력 한 줄을 그대로 쓰면 돼요.'],
      starter: L('milk = 2500;', 'bread = 3000;', 'egg = 4500;', 'total = milk + bread + egg;', "fprintf('합계: %d원\\n', total)"),
      solution: L('milk = 2500;', 'bread = 3000;', 'egg = 4500;', 'total = milk + bread + egg;', "fprintf('합계: %d원\\n', total)"),
      cases: [{ stdin: [], expected: '합계: 10000원' }],
      note: '변수끼리도 + - * / 로 계산할 수 있어요.'
    },
    {
      id: 'm-u2-03', unit: 'u2', kind: 'change', title: '할인가 계산하기', time: 5,
      lead: '할인율을 변수 rate에 넣어 두면, 할인율이 바뀔 때 그 한 줄만 고치면 돼요. 20000원에서 10% 할인이면 20000 * 90 / 100 이에요.',
      task: '할인율이 30%로 바뀌었어요. 한 줄만 고쳐 "할인가: 14000원"이 나오게 하세요.',
      hints: ['고칠 곳은 rate 줄이에요.', 'rate = 10; 을 rate = 30; 으로 바꿔요.', '20000 * (100 - 30) / 100 = 14000'],
      starter: L('price = 20000;', 'rate = 10;', 'sale = price * (100 - rate) / 100;', "fprintf('할인가: %d원\\n', sale)"),
      solution: L('price = 20000;', 'rate = 30;', 'sale = price * (100 - rate) / 100;', "fprintf('할인가: %d원\\n', sale)"),
      cases: [{ stdin: [], expected: '할인가: 14000원' }],
      note: '자주 바뀌는 값은 변수로 빼 두면 고치기 쉬워요.'
    },
    {
      id: 'm-u2-04', unit: 'u2', kind: 'blank', title: '사탕을 똑같이 나누기', time: 5,
      lead: 'MATLAB에서 17 / 5는 3.4예요. 소수점 아래까지 그대로 계산해 줘요. 몫만 원하면 floor()로 소수점 아래를 버리고, 나머지는 mod(17, 5)로 구해요.',
      task: '사탕 17개를 5명이 똑같이 나눠요. 빈칸을 채워 "한 명에 3개", "남는 사탕 2개"가 나오게 하세요.',
      hints: ['빈칸에는 소수점 아래를 버리는 함수 이름이 들어가요.', '3.4를 3으로 만드는 함수는 floor예요.', 'each = floor(candy / kids);'],
      starter: L('candy = 17;', 'kids = 5;', 'each = ___(candy / kids);', 'left = mod(candy, kids);', "fprintf('한 명에 %d개\\n', each)", "fprintf('남는 사탕 %d개\\n', left)"),
      solution: L('candy = 17;', 'kids = 5;', 'each = floor(candy / kids);', 'left = mod(candy, kids);', "fprintf('한 명에 %d개\\n', each)", "fprintf('남는 사탕 %d개\\n', left)"),
      cases: [{ stdin: [], expected: '한 명에 3개\n남는 사탕 2개' }],
      note: 'floor(값) = 소수점 아래 버림, mod(a, b) = a를 b로 나눈 나머지'
    },
    {
      id: 'm-u2-05', unit: 'u2', kind: 'change', title: '나이를 입력받아 내년 나이 알려 주기', time: 6,
      lead: "input('나이: ')는 화면에 \"나이: \"를 보여 주고, 사람이 수를 쳐서 Enter를 누를 때까지 기다려요. 친 수가 age에 들어가요. 아래 예상 결과는 15를 입력했을 때예요.",
      task: '지금은 올해 나이를 그대로 보여 줘요. 한 곳을 고쳐 내년 나이(입력 + 1)가 나오게 하세요.',
      hints: ['fprintf의 쉼표 뒤 값을 바꿔요.', 'age 대신 age + 1 을 넣어요.', "fprintf('내년에는 %d살이에요.\\n', age + 1)"],
      starter: L("age = input('나이: ');", "fprintf('내년에는 %d살이에요.\\n', age)"),
      solution: L("age = input('나이: ');", "fprintf('내년에는 %d살이에요.\\n', age + 1)"),
      cases: [{ stdin: ['15'], expected: '나이: 15\n내년에는 16살이에요.' }],
      note: "input('안내 글') — 수를 입력받아요. 글자를 받을 때는 input('안내 글', 's')"
    },
    {
      id: 'm-u2-06', unit: 'u2', kind: 'write', title: '두 과목 평균 구하기', time: 7,
      lead: '두 점수를 입력받아 평균을 구해요. 평균은 소수일 수 있으니 %.1f(소수 첫째 자리까지)로 보여 줘요.',
      task: '국어 점수와 수학 점수를 차례로 입력받아 "평균: 87.5"처럼 보여 주세요. 입력 예는 90과 85예요.',
      hints: ["kor = input('국어: '); 처럼 두 번 입력받아요.", '평균은 (kor + math) / 2 예요. 괄호를 잊지 마세요.', "fprintf('평균: %.1f\\n', (kor + math) / 2)"],
      starter: L('% 국어, 수학 점수를 입력받아 평균을 보여 주세요', ''),
      solution: L("kor = input('국어: ');", "math = input('수학: ');", 'avg = (kor + math) / 2;', "fprintf('평균: %.1f\\n', avg)"),
      cases: [{ stdin: ['90', '85'], expected: '국어: 90\n수학: 85\n평균: 87.5' }],
      note: '%.1f = 소수 첫째 자리까지 보여 주는 자리'
    },

    // ---------- 3단원 조건 ----------
    {
      id: 'm-u3-01', unit: 'u3', kind: 'read', title: '비 오면 우산 챙기기', time: 4,
      lead: 'if 조건 … end 는 "조건이 참일 때만 안쪽을 실행해요"라는 뜻이에요. MATLAB은 end라는 낱말로 "여기까지"라고 끝을 닫아요. rain = true는 "비가 와요"예요.',
      task: '코드를 읽고, rain이 false라면 결과가 어떻게 달라질지 생각해 본 뒤 비교해 완료하세요.',
      hints: ['if와 end 사이가 조건이 참일 때만 실행돼요.', "end 아래 disp('출발!')는 언제나 실행돼요.", '그대로 비교하면 돼요.'],
      starter: L('rain = true;', 'if rain', "    disp('우산을 챙겨요')", 'end', "disp('출발!')"),
      solution: L('rain = true;', 'if rain', "    disp('우산을 챙겨요')", 'end', "disp('출발!')"),
      cases: [{ stdin: [], expected: '우산을 챙겨요\n출발!' }],
      note: 'if 조건 … end — 들여쓰기는 보기 좋으라고 하는 것이고, 끝은 end가 정해요.'
    },
    {
      id: 'm-u3-02', unit: 'u3', kind: 'follow', title: '통과 / 재도전 알려 주기', time: 4,
      lead: 'else는 "조건이 거짓이면 이쪽"이에요. >= 는 "크거나 같다"예요.',
      task: '예제를 따라 쳐 보고 비교해 보세요. score를 50으로 바꾸면 무엇이 나올지도 생각해 봐요.',
      hints: ['if 조건 / else / end 세 부분이에요.', '75 >= 60 은 참이에요.', '그대로 쓰면 돼요.'],
      starter: L('score = 75;', 'if score >= 60', "    disp('통과')", 'else', "    disp('재도전')", 'end'),
      solution: L('score = 75;', 'if score >= 60', "    disp('통과')", 'else', "    disp('재도전')", 'end'),
      cases: [{ stdin: [], expected: '통과' }],
      note: 'if … else … end — 둘 중 하나만 실행돼요.'
    },
    {
      id: 'm-u3-03', unit: 'u3', kind: 'change', title: '놀이기구 키 제한', time: 5,
      lead: '조건 속 기준값만 바꿔도 결과가 달라져요. 지금은 키 125cm인 사람이 130cm 기준에 걸려 못 타요.',
      task: '기준이 120cm로 낮아졌어요. 한 곳을 고쳐 "탈 수 있어요"가 나오게 하세요.',
      hints: ['바꿀 곳은 if 줄의 수예요.', '130을 120으로 바꿔요.', 'if height >= 120'],
      starter: L('height = 125;', 'if height >= 130', "    disp('탈 수 있어요')", 'else', "    disp('다음에 타요')", 'end'),
      solution: L('height = 125;', 'if height >= 120', "    disp('탈 수 있어요')", 'else', "    disp('다음에 타요')", 'end'),
      cases: [{ stdin: [], expected: '탈 수 있어요' }],
      note: '비교 기호: > < >= <= == (같다) ~= (같지 않다)'
    },
    {
      id: 'm-u3-04', unit: 'u3', kind: 'blank', title: '점수로 등급 매기기', time: 6,
      lead: '갈래가 셋 이상이면 elseif를 써요. 위에서부터 차례로 따져서 처음 참인 곳 하나만 실행해요. MATLAB의 elseif는 붙여 쓴 한 단어예요.',
      task: '빈칸을 채워 85점이 "B"가 되게 하세요.',
      hints: ['빈칸에는 "아니면, 만약"이라는 뜻의 한 단어가 들어가요.', 'else if 처럼 띄우지 않고 붙여 써요.', 'elseif score >= 80'],
      starter: L('score = 85;', 'if score >= 90', "    disp('A')", '___ score >= 80', "    disp('B')", 'else', "    disp('C')", 'end'),
      solution: L('score = 85;', 'if score >= 90', "    disp('A')", 'elseif score >= 80', "    disp('B')", 'else', "    disp('C')", 'end'),
      cases: [{ stdin: [], expected: 'B' }],
      note: 'if … elseif … else … end — end는 맨 끝에 하나만 써요.'
    },
    {
      id: 'm-u3-05', unit: 'u3', kind: 'change', title: '청소년 요금 할인', time: 6,
      lead: '두 조건이 모두 참이어야 할 때는 && ("그리고")로 이어요. age >= 13 && age <= 18 은 "13살 이상이고 18살 이하"예요. "또는"은 || 예요.',
      task: '청소년은 13살부터 18살까지예요. 조건을 고쳐 17살이 청소년 요금을 받게 하세요.',
      hints: ['지금 조건은 16살까지만 청소년으로 봐요.', 'age <= 16 의 16을 18로 바꿔요.', 'if age >= 13 && age <= 18'],
      starter: L('age = 17;', 'if age >= 13 && age <= 16', "    fprintf('청소년 요금: %d원\\n', 1000)", 'else', "    fprintf('일반 요금: %d원\\n', 1500)", 'end'),
      solution: L('age = 17;', 'if age >= 13 && age <= 18', "    fprintf('청소년 요금: %d원\\n', 1000)", 'else', "    fprintf('일반 요금: %d원\\n', 1500)", 'end'),
      cases: [{ stdin: [], expected: '청소년 요금: 1000원' }],
      note: '&& 그리고 · || 또는 · ~ 아니다'
    },
    {
      id: 'm-u3-06', unit: 'u3', kind: 'write', title: '택배비 계산기', time: 8,
      lead: '무게를 입력받아 택배비를 정해요. 2kg 이하는 3000원, 5kg 이하는 4000원, 그보다 무거우면 6000원이에요.',
      task: '무게를 입력받아 "택배비: 4000원"처럼 보여 주세요. 입력 예는 4예요.',
      hints: ["weight = input('무게(kg): '); 로 입력받아요.", 'if weight <= 2 / elseif weight <= 5 / else 로 fee를 정해요.', "마지막에 fprintf('택배비: %d원\\n', fee)"],
      starter: L('% 무게를 입력받아 택배비를 보여 주세요', ''),
      solution: L("weight = input('무게(kg): ');", 'if weight <= 2', '    fee = 3000;', 'elseif weight <= 5', '    fee = 4000;', 'else', '    fee = 6000;', 'end', "fprintf('택배비: %d원\\n', fee)"),
      cases: [{ stdin: ['4'], expected: '무게(kg): 4\n택배비: 4000원' }],
      note: '갈래마다 같은 변수(fee)에 값을 넣고, 출력은 end 뒤에 한 번만 해요.'
    },

    // ---------- 4단원 반복 ----------
    {
      id: 'm-u4-01', unit: 'u4', kind: 'read', title: '응원 문구 다섯 번', time: 5,
      lead: 'for i = 1:5 … end 는 i를 1, 2, 3, 4, 5로 바꿔 가며 안쪽을 다섯 번 실행해요. 1:5는 "1부터 5까지"라는 MATLAB의 줄임 표현이에요.',
      task: '코드를 읽고 몇 줄이 나올지 세어 본 뒤 비교해 완료하세요.',
      hints: ['1:5 는 [1 2 3 4 5] 와 같아요.', '안쪽 disp가 다섯 번 실행돼요.', '그대로 비교하면 돼요.'],
      starter: L('for i = 1:5', "    disp('힘내요!')", 'end'),
      solution: L('for i = 1:5', "    disp('힘내요!')", 'end'),
      cases: [{ stdin: [], expected: '힘내요!\n힘내요!\n힘내요!\n힘내요!\n힘내요!' }],
      note: 'for 변수 = 시작:끝 … end'
    },
    {
      id: 'm-u4-02', unit: 'u4', kind: 'follow', title: '구구단 한 단 출력', time: 4,
      lead: '반복할 때마다 바뀌는 i를 계산에 쓸 수 있어요. fprintf 하나에 %d 자리가 여러 개면 쉼표 뒤의 값이 차례로 들어가요.',
      task: '예제를 따라 쳐 보고 비교해 보세요. dan을 7로 바꾸면 7단이 돼요.',
      hints: ['%d 세 자리에 dan, i, dan * i 가 차례로 들어가요.', 'i는 1부터 9까지 바뀌어요.', '그대로 쓰면 돼요.'],
      starter: L('dan = 3;', 'for i = 1:9', "    fprintf('%d x %d = %d\\n', dan, i, dan * i)", 'end'),
      solution: L('dan = 3;', 'for i = 1:9', "    fprintf('%d x %d = %d\\n', dan, i, dan * i)", 'end'),
      cases: [{ stdin: [], expected: '3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15\n3 x 6 = 18\n3 x 7 = 21\n3 x 8 = 24\n3 x 9 = 27' }],
      note: '%d 자리가 여러 개면 값도 순서대로 여러 개 써요.'
    },
    {
      id: 'm-u4-03', unit: 'u4', kind: 'change', title: '1부터 100까지 더하기', time: 5,
      lead: 'total을 0에서 시작해 반복마다 i를 더해 가요. 지금 코드는 1부터 10까지 더해서 55가 나와요.',
      task: '한 곳을 고쳐 1부터 100까지 더한 값이 나오게 하세요.',
      hints: ['반복 범위를 정하는 곳은 for 줄이에요.', '1:10 을 1:100 으로 바꿔요.', 'for i = 1:100'],
      starter: L('total = 0;', 'for i = 1:10', '    total = total + i;', 'end', "fprintf('합계: %d\\n', total)"),
      solution: L('total = 0;', 'for i = 1:100', '    total = total + i;', 'end', "fprintf('합계: %d\\n', total)"),
      cases: [{ stdin: [], expected: '합계: 5050' }],
      note: 'MATLAB에서는 sum(1:100) 한 줄로도 같은 값을 구할 수 있어요.'
    },
    {
      id: 'm-u4-04', unit: 'u4', kind: 'blank', title: '목표 금액까지 저금하기', time: 6,
      lead: '몇 번 반복할지 모를 때는 while 조건 … end 를 써요. 조건이 참인 동안 계속 되풀이해요. 매주 3000원씩 모아 10000원이 넘을 때까지 몇 주 걸릴까요?',
      task: '빈칸을 채워 "4주 만에 12000원 모았어요"가 나오게 하세요.',
      hints: ['빈칸에는 "~인 동안 되풀이해요"라는 단어가 들어가요.', 'for가 아니라 조건으로 반복하는 단어예요.', 'while money < 10000'],
      starter: L('money = 0;', 'week = 0;', '___ money < 10000', '    money = money + 3000;', '    week = week + 1;', 'end', "fprintf('%d주 만에 %d원 모았어요\\n', week, money)"),
      solution: L('money = 0;', 'week = 0;', 'while money < 10000', '    money = money + 3000;', '    week = week + 1;', 'end', "fprintf('%d주 만에 %d원 모았어요\\n', week, money)"),
      cases: [{ stdin: [], expected: '4주 만에 12000원 모았어요' }],
      note: 'while 조건 … end — 조건이 끝내 거짓이 되지 않으면 영원히 돌아요. 그때는 Ctrl + C로 멈춰요.'
    },
    {
      id: 'm-u4-05', unit: 'u4', kind: 'change', title: '3의 배수만 세기', time: 6,
      lead: 'mod(i, 3) == 0 은 "i를 3으로 나눈 나머지가 0", 곧 "i가 3의 배수"라는 뜻이에요. 반복 안에 if를 넣어 조건에 맞을 때만 셀 수 있어요.',
      task: '지금은 2의 배수를 세고 있어요. 한 곳을 고쳐 1부터 30까지 3의 배수 개수를 세게 하세요.',
      hints: ['고칠 곳은 mod 안의 수예요.', 'mod(i, 2) 를 mod(i, 3) 으로 바꿔요.', 'if mod(i, 3) == 0'],
      starter: L('count = 0;', 'for i = 1:30', '    if mod(i, 2) == 0', '        count = count + 1;', '    end', 'end', "fprintf('3의 배수: %d개\\n', count)"),
      solution: L('count = 0;', 'for i = 1:30', '    if mod(i, 3) == 0', '        count = count + 1;', '    end', 'end', "fprintf('3의 배수: %d개\\n', count)"),
      cases: [{ stdin: [], expected: '3의 배수: 10개' }],
      note: '== 는 "같은가?"를 묻는 기호, = 는 값을 넣는 기호예요.'
    },
    {
      id: 'm-u4-06', unit: 'u4', kind: 'write', title: '걷기 기록 합계와 최고 기록', time: 8,
      lead: '사흘 동안의 걸음 수를 반복으로 입력받아 합계와 최고 기록을 구해요. 최고 기록은 0에서 시작해, 더 큰 값이 나오면 바꿔 넣어요.',
      task: '걸음 수를 세 번 입력받아 "합계: 22000", "최고: 8200"을 보여 주세요. 입력 예는 6500, 8200, 7300이에요.',
      hints: ['total = 0; best = 0; 으로 시작하고 for d = 1:3 으로 세 번 반복해요.', "안에서 s = input('걸음 수: '); total = total + s; 그리고 if s > best 이면 best = s;", "끝나고 fprintf('합계: %d\\n', total) 와 fprintf('최고: %d\\n', best)"],
      starter: L('% 걸음 수를 세 번 입력받아 합계와 최고 기록을 보여 주세요', ''),
      solution: L('total = 0;', 'best = 0;', 'for d = 1:3', "    s = input('걸음 수: ');", '    total = total + s;', '    if s > best', '        best = s;', '    end', 'end', "fprintf('합계: %d\\n', total)", "fprintf('최고: %d\\n', best)"),
      cases: [{ stdin: ['6500', '8200', '7300'], expected: '걸음 수: 6500\n걸음 수: 8200\n걸음 수: 7300\n합계: 22000\n최고: 8200' }],
      note: '"가장 큰 값 찾기"는 지금까지의 최고와 하나씩 견주는 방식이에요.'
    },

    // ---------- 5단원 묶음 자료(행렬) ----------
    {
      id: 'm-u5-01', unit: 'u5', kind: 'read', title: '일주일 기온 담기', time: 5,
      lead: 'MATLAB은 행렬(수를 줄지어 담은 묶음)을 다루는 데 강해요. t = [18 21 19 23 20 17 22]; 처럼 대괄호 안에 띄어 쓰면 한 줄짜리 묶음이 돼요. length(t)는 몇 개 들었는지 알려 줘요. fprintf에 묶음을 주면 칸마다 한 번씩 찍어 줘요.',
      task: '코드를 읽고 예상 결과와 맞춰 본 뒤 비교해 완료하세요.',
      hints: ['대괄호 [ ] 안 값 사이는 빈칸이나 쉼표로 띄워요.', "fprintf('%d ', t)는 칸 7개를 '%d '로 하나씩 찍어요.", '그대로 비교하면 돼요.'],
      starter: L('t = [18 21 19 23 20 17 22];', "fprintf('기록한 날: %d일\\n', length(t))", "fprintf('%d ', t)", "fprintf('\\n')"),
      solution: L('t = [18 21 19 23 20 17 22];', "fprintf('기록한 날: %d일\\n', length(t))", "fprintf('%d ', t)", "fprintf('\\n')"),
      cases: [{ stdin: [], expected: '기록한 날: 7일\n18 21 19 23 20 17 22 ' }],
      note: '[값 값 값] — 한 줄짜리 묶음(행 벡터)을 만들어요.'
    },
    {
      id: 'm-u5-02', unit: 'u5', kind: 'follow', title: '첫째·마지막 날 꺼내기', time: 5,
      lead: '묶음의 칸은 1부터 세요(Python·C는 0부터예요). t(1)은 첫째 칸, t(end)는 마지막 칸이에요. 칸 번호는 둥근 괄호에 써요.',
      task: '예제를 따라 쳐 보고 비교해 보세요.',
      hints: ['첫째 칸은 t(0)이 아니라 t(1)이에요.', 'end는 "마지막 칸 번호"를 뜻해요.', '그대로 쓰면 돼요.'],
      starter: L('t = [18 21 19 23 20 17 22];', "fprintf('첫날: %d도\\n', t(1))", "fprintf('마지막 날: %d도\\n', t(end))"),
      solution: L('t = [18 21 19 23 20 17 22];', "fprintf('첫날: %d도\\n', t(1))", "fprintf('마지막 날: %d도\\n', t(end))"),
      cases: [{ stdin: [], expected: '첫날: 18도\n마지막 날: 22도' }],
      note: 't(1) 첫째 칸 · t(end) 마지막 칸 · t(0)은 오류예요.'
    },
    {
      id: 'm-u5-03', unit: 'u5', kind: 'change', title: '기록 하나 더 붙이기', time: 6,
      lead: 't(end) = 25 는 마지막 칸을 25로 덮어써요. 새 칸을 뒤에 붙이려면 "마지막 다음 칸" t(end+1)에 넣어요.',
      task: '지금은 마지막 기록이 25로 덮어써져서 기록 수가 3이에요. 한 곳을 고쳐 25가 네 번째 칸으로 붙게 하세요.',
      hints: ['고칠 곳은 t(end) = 25; 줄이에요.', '마지막 다음 칸은 end + 1 이에요.', 't(end+1) = 25;'],
      starter: L('t = [18 21 19];', 't(end) = 25;', "fprintf('기록 수: %d\\n', length(t))", "fprintf('마지막 기록: %d\\n', t(end))"),
      solution: L('t = [18 21 19];', 't(end+1) = 25;', "fprintf('기록 수: %d\\n', length(t))", "fprintf('마지막 기록: %d\\n', t(end))"),
      cases: [{ stdin: [], expected: '기록 수: 4\n마지막 기록: 25' }],
      note: 't(end+1) = 값 — 뒤에 한 칸 붙이기'
    },
    {
      id: 'm-u5-04', unit: 'u5', kind: 'blank', title: '장보기 수량 하나씩 출력', time: 6,
      lead: 'for i = 1:length(qty) 로 칸 번호를 1부터 마지막까지 돌면 칸을 하나씩 꺼낼 수 있어요. 묶음 길이가 바뀌어도 고칠 필요가 없어요.',
      task: '빈칸을 채워 세 물건의 수량이 한 줄씩 나오게 하세요.',
      hints: ['빈칸에는 묶음에 든 개수를 알려 주는 함수가 들어가요.', '앞 실습에서 쓴 함수예요.', 'for i = 1:length(qty)'],
      starter: L('qty = [2 1 3];', 'for i = 1:___(qty)', "    fprintf('%d번 물건: %d개\\n', i, qty(i))", 'end'),
      solution: L('qty = [2 1 3];', 'for i = 1:length(qty)', "    fprintf('%d번 물건: %d개\\n', i, qty(i))", 'end'),
      cases: [{ stdin: [], expected: '1번 물건: 2개\n2번 물건: 1개\n3번 물건: 3개' }],
      note: 'qty(i) — i번째 칸의 값'
    },
    {
      id: 'm-u5-05', unit: 'u5', kind: 'change', title: '일주일 기온 평균', time: 6,
      lead: 'sum(t)는 묶음의 값을 모두 더해 줘요. 반복을 쓰지 않아도 돼요. 평균은 합을 개수로 나눈 값인데, 지금 코드는 개수를 5로 잘못 썼어요.',
      task: '한 곳을 고쳐 7일 평균 "평균 기온: 20.0도"가 나오게 하세요. 개수는 직접 세지 말고 length(t)로 구하세요.',
      hints: ['고칠 곳은 / 5 부분이에요.', '5 대신 묶음의 개수 length(t)를 써요.', 'avg = sum(t) / length(t);'],
      starter: L('t = [18 21 19 23 20 17 22];', 'avg = sum(t) / 5;', "fprintf('평균 기온: %.1f도\\n', avg)"),
      solution: L('t = [18 21 19 23 20 17 22];', 'avg = sum(t) / length(t);', "fprintf('평균 기온: %.1f도\\n', avg)"),
      cases: [{ stdin: [], expected: '평균 기온: 20.0도' }],
      note: 'sum(t) / length(t) 는 mean(t) 와 같아요.'
    },
    {
      id: 'm-u5-06', unit: 'u5', kind: 'write', title: '평균보다 높은 점수 세기', time: 9,
      lead: 'MATLAB은 묶음 전체에 한 번에 조건을 걸 수 있어요. s > 80 은 칸마다 참(1)·거짓(0)을 담은 묶음이 되고, sum()으로 더하면 참인 칸의 개수가 나와요. 반복 없이 한 줄이에요.',
      task: '점수 [72 88 95 64 81]의 평균과, 평균보다 높은 점수의 개수를 보여 주세요.',
      hints: ['s = [72 88 95 64 81]; 로 담고 avg = mean(s); 로 평균을 구해요.', '평균보다 높은 칸의 개수는 sum(s > avg) 예요.', "fprintf('평균: %.1f\\n', avg) 와 fprintf('평균보다 높은 점수: %d개\\n', sum(s > avg))"],
      starter: L('% 점수 묶음의 평균과, 평균보다 높은 점수의 개수를 보여 주세요', ''),
      solution: L('s = [72 88 95 64 81];', 'avg = mean(s);', "fprintf('평균: %.1f\\n', avg)", "fprintf('평균보다 높은 점수: %d개\\n', sum(s > avg))"),
      cases: [{ stdin: [], expected: '평균: 80.0\n평균보다 높은 점수: 3개' }],
      note: 'mean, sum, max, min 같은 이름을 변수 이름으로 쓰면 그 함수를 못 쓰게 돼요.'
    },

    // ---------- 6단원 함수 ----------
    {
      id: 'm-u6-01', unit: 'u6', kind: 'read', title: '인사 함수 만들기', time: 5,
      lead: 'function 이름() … end 로 자주 쓰는 일을 묶어 이름을 붙여요. MATLAB 스크립트에서는 함수를 파일 맨 아래에 두고, 위쪽에서 이름()으로 불러 써요.',
      task: '코드를 읽고 greet()를 두 번 부르면 몇 줄이 나올지 생각해 본 뒤 비교해 완료하세요.',
      hints: ['위 두 줄이 함수를 부르는 곳이에요.', 'function … end 는 만들어 두기만 하고, 부를 때 실행돼요.', '그대로 비교하면 돼요.'],
      starter: L('greet()', 'greet()', '', 'function greet()', "    disp('안녕하세요, 반가워요!')", 'end'),
      solution: L('greet()', 'greet()', '', 'function greet()', "    disp('안녕하세요, 반가워요!')", 'end'),
      cases: [{ stdin: [], expected: '안녕하세요, 반가워요!\n안녕하세요, 반가워요!' }],
      note: '스크립트 안의 함수는 맨 아래에. function 이름() … end'
    },
    {
      id: 'm-u6-02', unit: 'u6', kind: 'follow', title: '몇 번째 손님인지 인사하기', time: 5,
      lead: '함수 괄호 안에 받을 값의 이름(매개변수)을 적으면, 부를 때 넣은 값이 그 이름으로 들어가요.',
      task: '예제를 따라 쳐 보고 비교해 보세요.',
      hints: ['welcome(n)을 부를 때 n 값이 함수 안의 n으로 들어가요.', 'for가 n을 1, 2, 3으로 바꿔 가며 세 번 불러요.', '그대로 쓰면 돼요.'],
      starter: L('for n = 1:3', '    welcome(n)', 'end', '', 'function welcome(n)', "    fprintf('%d번째 손님, 어서 오세요!\\n', n)", 'end'),
      solution: L('for n = 1:3', '    welcome(n)', 'end', '', 'function welcome(n)', "    fprintf('%d번째 손님, 어서 오세요!\\n', n)", 'end'),
      cases: [{ stdin: [], expected: '1번째 손님, 어서 오세요!\n2번째 손님, 어서 오세요!\n3번째 손님, 어서 오세요!' }],
      note: 'function 이름(받을값) — 받을 값이 여러 개면 쉼표로 이어요.'
    },
    {
      id: 'm-u6-03', unit: 'u6', kind: 'change', title: '넓이 돌려주기', time: 5,
      lead: '계산 결과를 돌려주는 함수는 function a = area(w, h) 처럼 돌려줄 변수 이름을 맨 앞에 써요. 함수 안에서 a에 넣은 값이 부른 곳으로 돌아가요. 그런데 지금 코드는 곱하지 않고 더하고 있어요.',
      task: '한 곳을 고쳐 가로 4, 세로 5인 사각형의 넓이 20이 나오게 하세요.',
      hints: ['고칠 곳은 함수 안의 계산 줄이에요.', 'w + h 를 w * h 로 바꿔요.', 'a = w * h;'],
      starter: L('a = area(4, 5);', "fprintf('넓이: %d\\n', a)", '', 'function a = area(w, h)', '    a = w + h;', 'end'),
      solution: L('a = area(4, 5);', "fprintf('넓이: %d\\n', a)", '', 'function a = area(w, h)', '    a = w * h;', 'end'),
      cases: [{ stdin: [], expected: '넓이: 20' }],
      note: 'function 돌려줄값 = 이름(받을값) — return 없이 돌려줄 변수에 넣으면 돼요.'
    },
    {
      id: 'm-u6-04', unit: 'u6', kind: 'blank', title: '섭씨를 화씨로 바꾸는 함수', time: 6,
      lead: '화씨 온도는 섭씨 × 9 / 5 + 32 예요. 이 식을 함수로 묶어 두면 몇 번이든 불러 쓸 수 있어요.',
      task: '빈칸을 채워 "25도는 화씨 77.0도"가 나오게 하세요.',
      hints: ['빈칸에는 식의 마지막에 더하는 수가 들어가요.', '화씨 = 섭씨 × 9 / 5 + 32', 'f = c * 9 / 5 + 32;'],
      starter: L('f = c2f(25);', "fprintf('25도는 화씨 %.1f도\\n', f)", '', 'function f = c2f(c)', '    f = c * 9 / 5 + ___;', 'end'),
      solution: L('f = c2f(25);', "fprintf('25도는 화씨 %.1f도\\n', f)", '', 'function f = c2f(c)', '    f = c * 9 / 5 + 32;', 'end'),
      cases: [{ stdin: [], expected: '25도는 화씨 77.0도' }],
      note: '함수 안의 f와 밖의 f는 이름만 같을 뿐 서로 다른 상자예요.'
    },
    {
      id: 'm-u6-05', unit: 'u6', kind: 'change', title: '함수를 여러 번 부르기', time: 5,
      lead: '한 번 만든 함수는 값만 바꿔 여러 번 부를 수 있어요. cost(값, 개수)는 물건값 합계를 돌려줘요. 부른 결과를 fprintf 안에 바로 넣어도 돼요.',
      task: '공책을 1권이 아니라 4권 샀어요. 한 곳을 고쳐 "공책: 4800원"이 나오게 하세요.',
      hints: ['고칠 곳은 공책 줄의 cost(…) 안이에요.', '두 번째 값이 개수예요.', 'cost(1200, 4)'],
      starter: L("fprintf('연필: %d원\\n', cost(500, 3))", "fprintf('지우개: %d원\\n', cost(800, 2))", "fprintf('공책: %d원\\n', cost(1200, 1))", '', 'function t = cost(price, n)', '    t = price * n;', 'end'),
      solution: L("fprintf('연필: %d원\\n', cost(500, 3))", "fprintf('지우개: %d원\\n', cost(800, 2))", "fprintf('공책: %d원\\n', cost(1200, 4))", '', 'function t = cost(price, n)', '    t = price * n;', 'end'),
      cases: [{ stdin: [], expected: '연필: 1500원\n지우개: 1600원\n공책: 4800원' }],
      note: '함수는 한 번 만들고 여러 번 불러 써요.'
    },
    {
      id: 'm-u6-06', unit: 'u6', kind: 'write', title: '점수 → 등급 함수', time: 9,
      lead: '점수를 받아 등급 글자를 돌려주는 함수를 만들어요. 90점 이상 A, 80점 이상 B, 70점 이상 C, 그 밖은 D예요. 글자를 찍을 때는 %s 자리를 써요.',
      task: '함수 grade(s)를 만들고, 점수 [95 82 71 50]마다 "95점: A"처럼 한 줄씩 보여 주세요.',
      hints: ["function g = grade(s) 안에서 if s >= 90 / g = 'A'; / elseif … 로 나눠요.", '위쪽에서 scores = [95 82 71 50]; 을 for i = 1:length(scores) 로 돌아요.', "fprintf('%d점: %s\\n', scores(i), grade(scores(i)))"],
      starter: L('% 점수마다 등급을 보여 주세요', '', '% 아래에 function g = grade(s) … end 를 만드세요', ''),
      solution: L('scores = [95 82 71 50];', 'for i = 1:length(scores)', "    fprintf('%d점: %s\\n', scores(i), grade(scores(i)))", 'end', '', 'function g = grade(s)', '    if s >= 90', "        g = 'A';", '    elseif s >= 80', "        g = 'B';", '    elseif s >= 70', "        g = 'C';", '    else', "        g = 'D';", '    end', 'end'),
      cases: [{ stdin: [], expected: '95점: A\n82점: B\n71점: C\n50점: D' }],
      note: '%s = 글자가 들어가는 자리, %d = 정수가 들어가는 자리'
    },

    // ---------- 프로젝트 성적 처리기 ----------
    {
      id: 'm-p-01', unit: 'p', kind: 'write', title: '성적 처리기 ① 학생 수와 점수 입력받기', time: 10,
      lead: '첫 번째 프로젝트 성적 처리기의 첫 단계예요. 학생 수를 먼저 입력받고, 그 수만큼 점수를 입력받아 묶음에 담아요. zeros(1, n)은 0이 n칸 든 묶음을 미리 만들어요. sprintf()는 fprintf처럼 글자를 만들되 화면에 찍지 않고 돌려줘서, "1번 점수: " 같은 안내 글을 만들 때 써요.',
      task: '학생 수와 점수들을 입력받아 마지막에 "입력한 점수: 90 75 62 "처럼 보여 주세요. 입력 예는 3, 90, 75, 62예요.',
      hints: ["n = input('학생 수: '); scores = zeros(1, n);", "for i = 1:n 안에서 scores(i) = input(sprintf('%d번 점수: ', i));", "끝나고 fprintf('입력한 점수: '); fprintf('%d ', scores); fprintf('\\n')"],
      starter: L('% 1) 학생 수 입력', '% 2) 점수를 하나씩 입력받아 묶음에 담기', '% 3) 입력한 점수 보여 주기', ''),
      solution: L("n = input('학생 수: ');", 'scores = zeros(1, n);', 'for i = 1:n', "    scores(i) = input(sprintf('%d번 점수: ', i));", 'end', "fprintf('입력한 점수: ')", "fprintf('%d ', scores)", "fprintf('\\n')"),
      cases: [{ stdin: ['3', '90', '75', '62'], expected: '학생 수: 3\n1번 점수: 90\n2번 점수: 75\n3번 점수: 62\n입력한 점수: 90 75 62 ' }],
      note: 'zeros(1, n) 빈 묶음 만들기 · sprintf 글자 만들기'
    },
    {
      id: 'm-p-02', unit: 'p', kind: 'write', title: '성적 처리기 ② 평균·최고·최저 계산', time: 10,
      lead: '두 번째 단계예요. 이번에는 입력 대신 점수 묶음을 바로 적어 두고 계산에 집중해요. MATLAB에는 mean(평균), max(최고), min(최저) 함수가 있어요.',
      task: '점수 [90 75 62 85]의 평균·최고·최저를 "평균: 78.0", "최고: 90", "최저: 62" 세 줄로 보여 주세요.',
      hints: ['scores = [90 75 62 85]; 로 담아요.', 'mean(scores), max(scores), min(scores)', "평균은 %.1f, 최고·최저는 %d 자리로 찍어요."],
      starter: L('scores = [90 75 62 85];', '% 평균, 최고, 최저를 보여 주세요', ''),
      solution: L('scores = [90 75 62 85];', "fprintf('평균: %.1f\\n', mean(scores))", "fprintf('최고: %d\\n', max(scores))", "fprintf('최저: %d\\n', min(scores))"),
      cases: [{ stdin: [], expected: '평균: 78.0\n최고: 90\n최저: 62' }],
      note: 'mean · max · min — 묶음 하나를 넣으면 값 하나를 돌려줘요.'
    },
    {
      id: 'm-p-03', unit: 'p', kind: 'write', title: '성적 처리기 ③ 등급표 보고서 출력', time: 12,
      lead: '성적 처리기의 마지막 단계예요. 6단원에서 만든 grade 함수를 편집기 아래쪽에 옮겨 두었어요. 이 함수를 불러 학생마다 번호·점수·등급을 한 줄씩 보여 주고, 끝에 평균을 붙여요.',
      task: '점수 [90 75 62 85]로 "1번 90점 A"처럼 네 줄을 보여 주고, 마지막 줄에 "평균 78.0점"을 보여 주세요.',
      hints: ['grade 함수는 6단원 마지막 실습과 같아요(90 A, 80 B, 70 C, 그 밖 D).', "for i = 1:length(scores) 안에서 fprintf('%d번 %d점 %s\\n', i, scores(i), grade(scores(i)))", "반복이 끝난 뒤 fprintf('평균 %.1f점\\n', mean(scores))"],
      starter: L('scores = [90 75 62 85];', '% 학생마다 번호·점수·등급을 보여 주고 평균을 붙이세요', '', '', '% grade 함수는 6단원에서 만든 것을 그대로 옮겨 두었어요', 'function g = grade(s)', '    if s >= 90', "        g = 'A';", '    elseif s >= 80', "        g = 'B';", '    elseif s >= 70', "        g = 'C';", '    else', "        g = 'D';", '    end', 'end'),
      solution: L('scores = [90 75 62 85];', 'for i = 1:length(scores)', "    fprintf('%d번 %d점 %s\\n', i, scores(i), grade(scores(i)))", 'end', "fprintf('평균 %.1f점\\n', mean(scores))", '', 'function g = grade(s)', '    if s >= 90', "        g = 'A';", '    elseif s >= 80', "        g = 'B';", '    elseif s >= 70', "        g = 'C';", '    else', "        g = 'D';", '    end', 'end'),
      cases: [{ stdin: [], expected: '1번 90점 A\n2번 75점 C\n3번 62점 D\n4번 85점 B\n평균 78.0점' }],
      note: '첫 프로젝트 완성! 다음은 용돈 기록장이에요.'
    }
  ]
};

course.lessons = orderLessons(course.units, [...course.lessons, ...more]);
export default course;
