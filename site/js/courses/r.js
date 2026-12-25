// R 과정 데이터(확인-R과C-오프라인-설계.html 「R 과정 39개」, 2026-12-06 승인)
// 단원·소재는 Python 과정과 같고, R 만의 특징(1부터 세기·벡터 한꺼번에 계산·<-)을 짚는 실습이 들어 있다.
// 2부(61개, 2026-12-08)는 r-more.js 에 있고 아래에서 단원 차례대로 합친다.
import more from './r-more.js';
import { orderLessons } from './order.js';

const course = {
  lang: 'r', name: 'R', josa: '을', ext: 'R',
  units: [
    { id: 'u1', title: '출력과 값', goal: '화면에 글자와 수를 보여 줄 수 있어요' },
    { id: 'u2', title: '변수와 계산', goal: '값에 이름을 붙여 저장하고 다시 쓸 수 있어요' },
    { id: 'u3', title: '조건', goal: '상황에 따라 다른 일을 하게 만들 수 있어요' },
    { id: 'u4', title: '반복', goal: '같은 일을 여러 번 시킬 수 있어요' },
    { id: 'u5', title: '묶음 자료(벡터)', goal: '여러 값을 한 이름으로 묶어 한꺼번에 다룰 수 있어요' },
    { id: 'u6', title: '함수', goal: '자주 쓰는 일을 묶어 이름을 붙일 수 있어요' },
    { id: 'u7', title: '글자 다루기(문자열)', goal: '글자를 세고 자르고 바꿀 수 있어요' },
    { id: 'u8', title: '반복 더 깊게', goal: '반복 안의 반복, 멈추기·건너뛰기로 더 어려운 문제를 풀어요' },
    { id: 'u9', title: '표 자료(행렬)', goal: '줄과 칸이 있는 표를 만들고 계산할 수 있어요' },
    { id: 'u10', title: '찾기와 줄 세우기', goal: '원하는 값을 찾고, 값을 차례대로 정렬할 수 있어요' },
    { id: 'u11', title: '이름표 자료(이름 붙은 리스트)', goal: '값에 이름표를 붙여 담고 이름으로 꺼낼 수 있어요' },
    { id: 'p', title: '프로젝트 4개', goal: '배운 것을 모두 모아 작은 프로그램 네 개를 완성해요' }
  ],
  lessons: [
    // ---------- 1단원 출력과 값 ----------
    {
      id: 'r-u1-01', unit: 'u1', kind: 'read', title: '첫 인사 출력하기', time: 3,
      lead: 'print()는 괄호 안의 값을 화면에 보여 줘요. 글자는 따옴표로 감싸야 R이 "이건 글자구나" 하고 알아봐요. 결과 앞의 [1]은 "첫 번째 값부터 보여 줄게요"라는 R의 표시예요.',
      task: '실행 단추를 눌러 결과 창에 [1] "안녕하세요!"가 나오는지 확인해 보세요.',
      hints: ['오른쪽 아래 ▶ 코드 실행 단추를 누르면 돼요.', 'Ctrl + Enter를 눌러도 실행돼요.', '코드를 바꾸지 않고 그대로 실행하면 완료돼요.'],
      starter: 'print("안녕하세요!")',
      solution: 'print("안녕하세요!")',
      cases: [{ stdin: [], expected: '[1] "안녕하세요!"' }],
      note: 'print("글자") → [1] "글자". [1]은 값의 순서 번호예요.'
    },
    {
      id: 'r-u1-02', unit: 'u1', kind: 'follow', title: '자기소개 카드 만들기', time: 4,
      lead: 'cat()은 [1]이나 따옴표 없이 글자만 깔끔하게 보여 줘요. 대신 줄을 바꾸려면 끝에 \\n(줄바꿈 표시)을 넣어야 해요. 프로그램은 위에서 아래로 한 줄씩 실행돼요.',
      task: '예제를 그대로 실행해 세 줄짜리 자기소개 카드를 확인하세요. 실행한 뒤에는 내 이야기로 바꿔 봐도 좋아요.',
      hints: ['cat() 한 번이 한 줄을 만들어요. 끝의 \\n이 줄바꿈이에요.', '\\n을 지우면 다음 글자가 같은 줄에 붙어 나와요.', '예제를 그대로 실행하면 완료돼요.'],
      starter: 'cat("이름: 코딩이\\n")\ncat("좋아하는 음식: 떡볶이\\n")\ncat("오늘 기분: 맑음\\n")',
      solution: 'cat("이름: 코딩이\\n")\ncat("좋아하는 음식: 떡볶이\\n")\ncat("오늘 기분: 맑음\\n")',
      cases: [{ stdin: [], expected: '이름: 코딩이\n좋아하는 음식: 떡볶이\n오늘 기분: 맑음' }],
      note: 'cat("글자\\n") — \\n은 "여기서 줄을 바꿔요"라는 표시예요.'
    },
    {
      id: 'r-u1-03', unit: 'u1', kind: 'change', title: '용돈 계산하기', time: 4,
      lead: '따옴표 없이 수를 쓰면 R이 계산해 줘요. cat(3000 + 1500, "\\n")은 4500을 보여 줘요. 더하기 +, 빼기 -, 곱하기 *, 나누기 /를 쓸 수 있어요.',
      task: '간식값이 1500원에서 2500원으로 올랐어요. 계산식을 고쳐 5500이 출력되게 하세요.',
      hints: ['바꿀 곳은 + 뒤의 수 하나예요.', '1500을 2500으로 바꿔 보세요.', 'cat(3000 + 2500, "\\n")'],
      starter: 'cat(3000 + 1500, "\\n")',
      solution: 'cat(3000 + 2500, "\\n")',
      cases: [{ stdin: [], expected: '5500' }],
      note: '따옴표가 없는 수는 계산돼요. cat(2 + 3) → 5'
    },
    {
      id: 'r-u1-04', unit: 'u1', kind: 'blank', title: '사과 값 계산하기', time: 5,
      lead: 'cat()에 쉼표(,)로 여러 값을 나열하면 사이에 빈칸을 하나씩 넣어 이어서 보여 줘요. 글자와 계산 결과를 함께 보여 줄 때 편리해요.',
      task: '사과 한 개는 1200원이에요. 빈칸(___)을 채워 "사과 값: 3600"이 출력되게 하세요.',
      hints: ['빈칸에는 사과 한 개의 값이 들어가요.', '___ * 3 은 "한 개 값 × 3개"라는 뜻이에요.', 'cat("사과 값:", 1200 * 3, "\\n")'],
      starter: 'cat("사과 값:", ___ * 3, "\\n")',
      solution: 'cat("사과 값:", 1200 * 3, "\\n")',
      cases: [{ stdin: [], expected: '사과 값: 3600' }],
      note: 'cat(값1, 값2) — 쉼표로 나열하면 사이에 빈칸 하나가 들어가요.'
    },
    {
      id: 'r-u1-05', unit: 'u1', kind: 'change', title: 'print와 cat은 달라요', time: 5,
      lead: 'print()는 값이 어떤 모양인지 보여 주는 명령이라 [1]과 따옴표가 붙어요. cat()은 사람이 읽기 좋게 글자만 내보내요. 결과를 깔끔하게 보여 줄 때는 cat()을 써요.',
      task: '지금은 [1] "안녕"이 나와요. cat()으로 바꿔 안녕만 깔끔하게 나오게 하세요.',
      hints: ['print를 cat으로 바꿔요.', 'cat은 줄을 저절로 바꾸지 않으니 \\n도 넣어요.', 'cat("안녕\\n")'],
      starter: 'print("안녕")',
      solution: 'cat("안녕\\n")',
      cases: [{ stdin: [], expected: '안녕' }],
      note: 'print("안녕") → [1] "안녕" · cat("안녕\\n") → 안녕'
    },
    {
      id: 'r-u1-06', unit: 'u1', kind: 'write', title: '분식집 영수증 만들기', time: 7,
      lead: '이제 처음부터 직접 써 볼 차례예요. 지금까지 배운 cat()과 계산만으로 충분해요.',
      task: '김밥 3000원과 라면 4000원을 샀어요. 아래처럼 세 줄을 출력하세요. 합계는 직접 계산하지 말고 R이 계산하게 하세요.\n김밥 3000\n라면 4000\n합계 7000',
      hints: ['cat()을 세 번 쓰고, 줄마다 끝에 "\\n"을 넣어요.', '합계 줄은 cat("합계", 3000 + 4000, "\\n")처럼 써요.', 'cat("김밥", 3000, "\\n")\ncat("라면", 4000, "\\n")\ncat("합계", 3000 + 4000, "\\n")'],
      starter: '# 영수증 세 줄을 출력해 보세요\n',
      solution: 'cat("김밥", 3000, "\\n")\ncat("라면", 4000, "\\n")\ncat("합계", 3000 + 4000, "\\n")',
      cases: [{ stdin: [], expected: '김밥 3000\n라면 4000\n합계 7000' }],
      note: '#으로 시작하는 줄은 설명(주석)이라 실행되지 않아요.'
    },

    // ---------- 2단원 변수와 계산 ----------
    {
      id: 'r-u2-01', unit: 'u2', kind: 'read', title: '변수에 용돈 담기', time: 3,
      lead: '변수는 값을 담아 두는 이름표 상자예요. R에서는 화살표 <-로 값을 넣어요. money <- 5000은 "money 상자에 5000을 넣어요"라는 뜻이에요. (= 를 써도 되지만 R에서는 <- 를 주로 써요.)',
      task: '실행해서 상자에 담은 값이 출력되는지 확인하세요. 「한 줄씩 보기」로 money 상자가 생기는 모습도 보세요.',
      hints: ['money <- 5000 줄이 상자를 만들어요.', 'cat()에 따옴표 없이 money 를 쓰면 상자 안의 값이 나와요.', '그대로 실행하면 완료돼요.'],
      starter: 'money <- 5000\ncat("용돈:", money, "\\n")',
      solution: 'money <- 5000\ncat("용돈:", money, "\\n")',
      cases: [{ stdin: [], expected: '용돈: 5000' }],
      note: '이름 <- 값. 화살표 방향으로 값이 상자에 들어가요.'
    },
    {
      id: 'r-u2-02', unit: 'u2', kind: 'follow', title: '장바구니 합계 구하기', time: 4,
      lead: '변수끼리도 계산할 수 있어요. 값마다 이름을 붙여 두면 코드를 읽기 쉽고, 값이 바뀌어도 한 곳만 고치면 돼요.',
      task: '예제를 실행해 장바구니 합계를 확인하세요.',
      hints: ['total 상자에는 세 상자의 값을 더한 결과가 들어가요.', '「한 줄씩 보기」로 상자가 하나씩 생기는 모습을 보세요.', '그대로 실행하면 완료돼요.'],
      starter: 'milk <- 1500\nbread <- 2800\negg <- 4200\ntotal <- milk + bread + egg\ncat("합계:", total, "\\n")',
      solution: 'milk <- 1500\nbread <- 2800\negg <- 4200\ntotal <- milk + bread + egg\ncat("합계:", total, "\\n")',
      cases: [{ stdin: [], expected: '합계: 8500' }],
      note: '변수끼리 계산한 결과도 다른 상자에 담을 수 있어요.'
    },
    {
      id: 'r-u2-03', unit: 'u2', kind: 'change', title: '할인가 계산하기', time: 4,
      lead: '0.9를 곱하면 10% 할인, 0.8을 곱하면 20% 할인이에요. 할인율이 바뀌면 곱하는 수만 바꾸면 돼요.',
      task: '할인이 10%에서 20%로 커졌어요. 코드를 고쳐 "할인가: 16000"이 나오게 하세요.',
      hints: ['바꿀 곳은 0.9 하나예요.', '20% 할인은 0.8을 곱해요.', 'sale <- price * 0.8'],
      starter: 'price <- 20000\nsale <- price * 0.9\ncat("할인가:", sale, "\\n")',
      solution: 'price <- 20000\nsale <- price * 0.8\ncat("할인가:", sale, "\\n")',
      cases: [{ stdin: [], expected: '할인가: 16000' }],
      note: '20000 * 0.8 → 16000'
    },
    {
      id: 'r-u2-04', unit: 'u2', kind: 'blank', title: '사탕을 똑같이 나누기', time: 5,
      lead: 'R에서 몫은 %/%, 나머지는 %%로 구해요. 17 %/% 5는 3, 17 %% 5는 2예요. (다른 언어를 배운 적 있다면: 이 기호는 언어마다 달라요.)',
      task: '사탕 17개를 5명에게 똑같이 나눠요. 빈칸을 채워 한 명당 개수와 남는 개수를 출력하세요.',
      hints: ['빈칸에는 몫을 구하는 기호가 들어가요.', '몫은 %/% 예요(퍼센트 두 개 사이에 /).', 'cat("한 명당", candy %/% kids, "개\\n")'],
      starter: 'candy <- 17\nkids <- 5\ncat("한 명당", candy ___ kids, "개\\n")\ncat("남는 사탕", candy %% kids, "개\\n")',
      solution: 'candy <- 17\nkids <- 5\ncat("한 명당", candy %/% kids, "개\\n")\ncat("남는 사탕", candy %% kids, "개\\n")',
      cases: [{ stdin: [], expected: '한 명당 3 개\n남는 사탕 2 개' }],
      note: '17 %/% 5 → 3 (몫) · 17 %% 5 → 2 (나머지)'
    },
    {
      id: 'r-u2-05', unit: 'u2', kind: 'change', title: '이름을 물어보고 인사하기', time: 5,
      lead: 'readline()은 사용자가 입력한 값을 읽어 와요. name <- readline() 이라고 쓰면 입력한 글자가 name 상자에 들어가요. paste()는 글자를 빈칸 하나로 이어 붙여요. 이 실습에서는 오른쪽 아래 입력칸에 이름을 적고 실행하세요.',
      task: '지금은 누가 입력해도 "손님"이라고 인사해요. 입력받은 이름으로 인사하도록 고치세요.',
      hints: ['입력받은 이름은 name 상자에 들어 있어요.', '"손님" 대신 따옴표 없이 name 을 쓰세요.', 'name <- readline()\nmsg <- paste("안녕하세요,", name)\ncat(msg, "\\n")'],
      starter: 'name <- readline()\nmsg <- paste("안녕하세요,", "손님")\ncat(msg, "\\n")',
      solution: 'name <- readline()\nmsg <- paste("안녕하세요,", name)\ncat(msg, "\\n")',
      cases: [{ stdin: ['지민'], expected: '안녕하세요, 지민' }, { stdin: ['민수'], expected: '안녕하세요, 민수' }],
      note: 'paste("a", "b") → "a b" · paste0("a", "b") → "ab" (빈칸 없이)'
    },
    {
      id: 'r-u2-06', unit: 'u2', kind: 'write', title: '두 과목 평균 구하기', time: 7,
      lead: 'readline()으로 받은 값은 언제나 글자예요. 계산하려면 as.numeric()으로 수로 바꿔야 해요. as.numeric(readline())처럼 한 번에 쓸 수 있어요.',
      task: '국어 점수와 수학 점수를 차례로 입력받아 평균을 출력하세요. 입력이 90과 80이면 이렇게 나와야 해요.\n평균: 85',
      hints: ['점수 두 개를 as.numeric(readline())으로 각각 받으세요.', '평균은 (점수1 + 점수2) / 2 예요. 괄호를 꼭 쓰세요.', 'kor <- as.numeric(readline())\nmath <- as.numeric(readline())\ncat("평균:", (kor + math) / 2, "\\n")'],
      starter: '# 국어와 수학 점수를 readline()으로 받아 보세요\n',
      solution: 'kor <- as.numeric(readline())\nmath <- as.numeric(readline())\ncat("평균:", (kor + math) / 2, "\\n")',
      cases: [{ stdin: ['90', '80'], expected: '평균: 85' }, { stdin: ['70', '75'], expected: '평균: 72.5' }],
      note: 'as.numeric("90") → 90. 글자를 수로 바꿔야 계산할 수 있어요.'
    },

    // ---------- 3단원 조건 ----------
    {
      id: 'r-u3-01', unit: 'u3', kind: 'read', title: '비 오면 우산 챙기기', time: 4,
      lead: 'if (조건) { … } 는 괄호 안의 조건이 참(TRUE)이면 중괄호 { } 안을 실행하고, 거짓(FALSE)이면 건너뛰어요. R에서는 참·거짓을 TRUE, FALSE로 써요.',
      task: '실행해 보고, rain 을 FALSE로 바꿔 다시 실행해 보세요. 어떤 줄이 사라지나요? 마지막에는 TRUE로 돌려놓고 실행하면 완료돼요.',
      hints: ['rain 이 TRUE면 우산 줄이 나와요.', 'FALSE로 바꾸면 { } 안의 줄은 건너뛰어요.', 'rain <- TRUE 로 두고 실행하면 완료돼요.'],
      starter: 'rain <- TRUE\nif (rain) {\n  cat("우산을 챙기세요\\n")\n}\ncat("다녀오겠습니다\\n")',
      solution: 'rain <- TRUE\nif (rain) {\n  cat("우산을 챙기세요\\n")\n}\ncat("다녀오겠습니다\\n")',
      cases: [{ stdin: [], expected: '우산을 챙기세요\n다녀오겠습니다' }],
      note: '{ } 밖의 줄은 조건과 상관없이 언제나 실행돼요.'
    },
    {
      id: 'r-u3-02', unit: 'u3', kind: 'follow', title: '통과 / 재도전 알려 주기', time: 4,
      lead: 'else { … } 는 조건이 거짓일 때 실행할 쪽이에요. R에서는 else를 앞 묶음의 닫는 중괄호 } 와 같은 줄에 써야 해요.',
      task: '예제를 실행해 75점이 "통과"인지 확인하세요. score 를 50으로 바꿔 보면 어떻게 될까요? 75로 두고 실행하면 완료돼요.',
      hints: ['score >= 60 은 "60 이상이에요?"라는 질문이에요.', '참이면 위쪽, 거짓이면 else 쪽만 실행돼요.', '그대로 실행하면 완료돼요.'],
      starter: 'score <- 75\nif (score >= 60) {\n  cat("통과\\n")\n} else {\n  cat("재도전\\n")\n}',
      solution: 'score <- 75\nif (score >= 60) {\n  cat("통과\\n")\n} else {\n  cat("재도전\\n")\n}',
      cases: [{ stdin: [], expected: '통과' }],
      note: '} else { — else는 닫는 중괄호와 같은 줄에 써요.'
    },
    {
      id: 'r-u3-03', unit: 'u3', kind: 'change', title: '놀이기구 키 제한', time: 4,
      lead: '비교 기호: 크다 >, 작다 <, 이상 >=, 이하 <=, 같다 ==, 다르다 !=. 키를 입력받아 놀이기구를 탈 수 있는지 알려 줘요.',
      task: '키 제한이 130cm에서 120cm로 바뀌었어요. 120cm 이상이면 탈 수 있게 고치세요.',
      hints: ['바꿀 곳은 130 하나예요.', '120cm도 탈 수 있어야 하니 >= 를 그대로 둬요.', 'if (height >= 120) {'],
      starter: 'height <- as.numeric(readline())\nif (height >= 130) {\n  cat("탈 수 있어요\\n")\n} else {\n  cat("조금 더 자라면 탈 수 있어요\\n")\n}',
      solution: 'height <- as.numeric(readline())\nif (height >= 120) {\n  cat("탈 수 있어요\\n")\n} else {\n  cat("조금 더 자라면 탈 수 있어요\\n")\n}',
      cases: [{ stdin: ['125'], expected: '탈 수 있어요' }, { stdin: ['120'], expected: '탈 수 있어요' }, { stdin: ['115'], expected: '조금 더 자라면 탈 수 있어요' }],
      note: '경계값(120)을 넣어 직접 시험해 보세요.'
    },
    {
      id: 'r-u3-04', unit: 'u3', kind: 'blank', title: '점수로 등급 매기기', time: 6,
      lead: '갈래가 셋 이상이면 } else if (조건) { 을 이어 써요. 위에서부터 차례로 확인해서 처음 참인 쪽 하나만 실행해요.',
      task: '90 이상 A, 80 이상 B, 나머지는 C예요. 빈칸을 채워 완성하세요.',
      hints: ['빈칸에는 비교 기호가 들어가요.', '80점도 B여야 하니 "이상"을 뜻하는 기호예요.', '} else if (score >= 80) {'],
      starter: 'score <- as.numeric(readline())\nif (score >= 90) {\n  cat("A\\n")\n} else if (score ___ 80) {\n  cat("B\\n")\n} else {\n  cat("C\\n")\n}',
      solution: 'score <- as.numeric(readline())\nif (score >= 90) {\n  cat("A\\n")\n} else if (score >= 80) {\n  cat("B\\n")\n} else {\n  cat("C\\n")\n}',
      cases: [{ stdin: ['85'], expected: 'B' }, { stdin: ['95'], expected: 'A' }, { stdin: ['80'], expected: 'B' }, { stdin: ['70'], expected: 'C' }],
      note: '위에서 참이 나오면 아래쪽 else if 는 확인하지 않아요.'
    },
    {
      id: 'r-u3-05', unit: 'u3', kind: 'change', title: '청소년 요금 할인', time: 6,
      lead: '조건 두 개를 함께 쓸 때 & 는 "둘 다 참", | 는 "하나라도 참"이에요. 13세 이상이면서 18세 이하인 사람은 age >= 13 & age <= 18 로 써요.',
      task: '지금은 모두가 할인을 받아요. 13~18세만 1000원, 나머지는 1500원이 되게 고치세요.',
      hints: ['| 는 둘 중 하나만 참이어도 참이라 모두 통과해요.', '"둘 다 참"을 뜻하는 기호로 바꾸세요.', 'if (age >= 13 & age <= 18) {'],
      starter: 'age <- as.numeric(readline())\nif (age >= 13 | age <= 18) {\n  cat("요금 1000\\n")\n} else {\n  cat("요금 1500\\n")\n}',
      solution: 'age <- as.numeric(readline())\nif (age >= 13 & age <= 18) {\n  cat("요금 1000\\n")\n} else {\n  cat("요금 1500\\n")\n}',
      cases: [{ stdin: ['20'], expected: '요금 1500' }, { stdin: ['15'], expected: '요금 1000' }, { stdin: ['10'], expected: '요금 1500' }, { stdin: ['18'], expected: '요금 1000' }],
      note: '& 그리고 · | 또는'
    },
    {
      id: 'r-u3-06', unit: 'u3', kind: 'write', title: '택배비 계산기', time: 8,
      lead: '이제 조건문을 처음부터 짜 볼 차례예요. 무게에 따라 요금이 세 단계로 나뉘니 if, else if, else를 모두 써 보세요.',
      task: '택배 무게(kg)를 입력받아요. 5kg 이하는 3000, 10kg 이하는 5000, 그보다 무거우면 8000이에요. 입력이 7이면 이렇게 출력하세요.\n택배비 5000',
      hints: ['weight <- as.numeric(readline()) 으로 무게를 받으세요.', 'if (weight <= 5) { … } else if (weight <= 10) { … } else { … } 순서로 써요.', 'weight <- as.numeric(readline())\nif (weight <= 5) {\n  cat("택배비", 3000, "\\n")\n} else if (weight <= 10) {\n  cat("택배비", 5000, "\\n")\n} else {\n  cat("택배비", 8000, "\\n")\n}'],
      starter: '# 무게를 입력받아 택배비를 출력하세요\n',
      solution: 'weight <- as.numeric(readline())\nif (weight <= 5) {\n  cat("택배비", 3000, "\\n")\n} else if (weight <= 10) {\n  cat("택배비", 5000, "\\n")\n} else {\n  cat("택배비", 8000, "\\n")\n}',
      cases: [{ stdin: ['7'], expected: '택배비 5000' }, { stdin: ['3'], expected: '택배비 3000' }, { stdin: ['5'], expected: '택배비 3000' }, { stdin: ['10'], expected: '택배비 5000' }, { stdin: ['12'], expected: '택배비 8000' }],
      note: '경계값(5, 10)을 넣어 직접 시험해 보세요.'
    },

    // ---------- 4단원 반복 ----------
    {
      id: 'r-u4-01', unit: 'u4', kind: 'read', title: '응원 문구 다섯 번', time: 4,
      lead: 'for (i in 1:5) { … } 는 i 에 1, 2, 3, 4, 5를 차례로 넣으며 { } 안을 다섯 번 실행해요. 1:5 는 "1부터 5까지의 수"를 뜻해요.',
      task: '실행해서 응원 문구가 다섯 번 나오는지 확인하세요. 「한 줄씩 보기」로 i 가 바뀌는 모습도 보세요.',
      hints: ['1:5 는 c(1, 2, 3, 4, 5)와 같아요.', '반복할 줄은 { } 안에 써요.', '그대로 실행하면 완료돼요.'],
      starter: 'for (i in 1:5) {\n  cat("힘내!\\n")\n}',
      solution: 'for (i in 1:5) {\n  cat("힘내!\\n")\n}',
      cases: [{ stdin: [], expected: '힘내!\n힘내!\n힘내!\n힘내!\n힘내!' }],
      note: 'R의 1:5 는 5까지 들어가요. (다른 언어를 배운 적 있다면: Python의 range(1, 5)는 4까지예요.)'
    },
    {
      id: 'r-u4-02', unit: 'u4', kind: 'follow', title: '구구단 한 단 출력', time: 4,
      lead: '반복하는 동안 i 값이 바뀌니, i 를 계산에 쓰면 줄마다 다른 결과가 나와요.',
      task: '예제를 실행해 3단이 나오는지 확인하세요.',
      hints: ['i 는 1부터 9까지 바뀌어요.', 'dan * i 가 줄마다 다른 값을 만들어요.', '그대로 실행하면 완료돼요.'],
      starter: 'dan <- 3\nfor (i in 1:9) {\n  cat(dan, "x", i, "=", dan * i, "\\n")\n}',
      solution: 'dan <- 3\nfor (i in 1:9) {\n  cat(dan, "x", i, "=", dan * i, "\\n")\n}',
      cases: [{ stdin: [], expected: Array.from({ length: 9 }, (_, i) => `3 x ${i + 1} = ${3 * (i + 1)}`).join('\n') }],
      note: 'dan 을 바꾸면 다른 단이 나와요.'
    },
    {
      id: 'r-u4-03', unit: 'u4', kind: 'change', title: '1부터 100까지 더하기', time: 5,
      lead: '합계 상자 total 을 0으로 만들고, 반복할 때마다 i 를 더해요. 그런데 R은 sum(1:100) 한 줄로도 같은 답을 구해요. 여러 수를 한꺼번에 계산하는 것이 R의 장점이에요(5단원 벡터에서 자세히 배워요).',
      task: '지금은 1부터 10까지만 더해요. 1부터 100까지 더하도록 고쳐 5050이 나오게 하세요.',
      hints: ['바꿀 곳은 1:10 이에요.', '1:100 으로 바꾸세요.', 'for (i in 1:100) {'],
      starter: 'total <- 0\nfor (i in 1:10) {\n  total <- total + i\n}\ncat(total, "\\n")',
      solution: 'total <- 0\nfor (i in 1:100) {\n  total <- total + i\n}\ncat(total, "\\n")',
      cases: [{ stdin: [], expected: '5050' }],
      note: 'sum(1:100) → 5050. 반복 없이 한 번에 구할 수도 있어요.'
    },
    {
      id: 'r-u4-04', unit: 'u4', kind: 'blank', title: '목표 금액까지 저금하기', time: 6,
      lead: 'while (조건) { … } 는 조건이 참인 동안 계속 반복해요. 몇 번 반복할지 모를 때 써요. 조건이 언젠가 거짓이 되어야 반복이 끝나요.',
      task: '매주 3000원씩 저금해요. 20000원을 모으려면 몇 주가 걸리는지 구하도록 빈칸을 채우세요.',
      hints: ['빈칸에는 비교 기호가 들어가요.', '"모은 돈이 20000보다 작은 동안" 반복해요.', 'while (saved < 20000) {'],
      starter: 'saved <- 0\nweek <- 0\nwhile (saved ___ 20000) {\n  saved <- saved + 3000\n  week <- week + 1\n}\ncat(paste0(week, "주 걸려요"), "\\n")',
      solution: 'saved <- 0\nweek <- 0\nwhile (saved < 20000) {\n  saved <- saved + 3000\n  week <- week + 1\n}\ncat(paste0(week, "주 걸려요"), "\\n")',
      cases: [{ stdin: [], expected: '7주 걸려요' }],
      note: '조건이 끝까지 참이면 반복이 끝나지 않아요. 그럴 땐 ■ 중지를 누르세요.'
    },
    {
      id: 'r-u4-05', unit: 'u4', kind: 'change', title: '3의 배수만 세기', time: 6,
      lead: 'i %% 3 == 0 은 "i 를 3으로 나눈 나머지가 0이에요?"라는 뜻이에요. 반복 안에 조건을 넣으면 원하는 것만 골라 셀 수 있어요.',
      task: '지금은 2의 배수를 세고 있어요. 1부터 30까지 중 3의 배수를 세도록 고쳐 "3의 배수: 10"이 나오게 하세요.',
      hints: ['바꿀 곳은 %% 뒤의 수예요.', 'i %% 3 == 0 이면 3의 배수예요.', 'if (i %% 3 == 0) {'],
      starter: 'count <- 0\nfor (i in 1:30) {\n  if (i %% 2 == 0) {\n    count <- count + 1\n  }\n}\ncat("3의 배수:", count, "\\n")',
      solution: 'count <- 0\nfor (i in 1:30) {\n  if (i %% 3 == 0) {\n    count <- count + 1\n  }\n}\ncat("3의 배수:", count, "\\n")',
      cases: [{ stdin: [], expected: '3의 배수: 10' }],
      note: 'sum(1:30 %% 3 == 0) 처럼 반복 없이 셀 수도 있어요(sum 은 TRUE 를 1로 세요 — 5단원에서 자세히 배워요).'
    },
    {
      id: 'r-u4-06', unit: 'u4', kind: 'write', title: '걷기 기록 합계와 최고 기록', time: 8,
      lead: '반복과 조건을 함께 써서 합계와 최고 기록을 구해 봐요. 최고 기록은 "지금까지의 최고보다 크면 바꾼다"로 구해요.',
      task: '첫 줄에 기록한 날 수, 그다음 줄부터 날마다 걸음 수를 입력받아요. 합계와 최고 기록을 출력하세요. 입력이 3, 5000, 8000, 6500이면 이렇게 나와요.\n합계 19500\n최고 8000',
      hints: ['n <- as.numeric(readline()) 로 날 수를 받고 for (i in 1:n) 으로 반복해요.', '반복 안에서 걸음 수를 받아 total 에 더하고, best 보다 크면 best 를 바꿔요.', 'n <- as.numeric(readline())\ntotal <- 0\nbest <- 0\nfor (i in 1:n) {\n  steps <- as.numeric(readline())\n  total <- total + steps\n  if (steps > best) {\n    best <- steps\n  }\n}\ncat("합계", total, "\\n")\ncat("최고", best, "\\n")'],
      starter: '# 날 수와 걸음 수를 입력받아 합계와 최고 기록을 출력하세요\n',
      solution: 'n <- as.numeric(readline())\ntotal <- 0\nbest <- 0\nfor (i in 1:n) {\n  steps <- as.numeric(readline())\n  total <- total + steps\n  if (steps > best) {\n    best <- steps\n  }\n}\ncat("합계", total, "\\n")\ncat("최고", best, "\\n")',
      cases: [{ stdin: ['3', '5000', '8000', '6500'], expected: '합계 19500\n최고 8000' }, { stdin: ['2', '1000', '900'], expected: '합계 1900\n최고 1000' }, { stdin: ['1', '4200'], expected: '합계 4200\n최고 4200' }],
      note: '5단원에서는 벡터와 sum(), max()로 더 짧게 써 봐요.'
    },

    // ---------- 5단원 묶음 자료(벡터) ----------
    {
      id: 'r-u5-01', unit: 'u5', kind: 'read', title: '오늘 할 일 목록', time: 4,
      lead: '벡터는 여러 값을 한 이름으로 묶은 것이에요. c( ) 안에 값을 쉼표로 나열해 만들어요. length()는 값이 몇 개인지 알려 줘요.',
      task: '실행해서 할 일 목록과 개수가 나오는지 확인하세요. 「한 줄씩 보기」로 칸이 붙은 상자를 보세요.',
      hints: ['c("숙제", "운동", "독서")는 값 세 개짜리 벡터예요.', 'print(todo)는 [1] 다음에 값을 차례로 보여 줘요.', '그대로 실행하면 완료돼요.'],
      starter: 'todo <- c("숙제", "운동", "독서")\nprint(todo)\ncat("할 일 개수:", length(todo), "\\n")',
      solution: 'todo <- c("숙제", "운동", "독서")\nprint(todo)\ncat("할 일 개수:", length(todo), "\\n")',
      cases: [{ stdin: [], expected: '[1] "숙제" "운동" "독서"\n할 일 개수: 3' }],
      note: 'c()의 c는 "묶다(combine)"의 첫 글자예요.'
    },
    {
      id: 'r-u5-02', unit: 'u5', kind: 'follow', title: '첫째·마지막 할 일 꺼내기', time: 4,
      lead: '벡터에서 값 하나를 꺼낼 때는 대괄호 [ ]에 자리 번호를 써요. R은 자리 번호를 1부터 세요. 첫째는 todo[1], 마지막은 todo[length(todo)]예요. (다른 언어를 배운 적 있다면: Python은 0부터 세요.)',
      task: '예제를 실행해 첫째와 마지막 할 일이 나오는지 확인하세요.',
      hints: ['todo[1]은 첫째 값이에요.', 'length(todo)는 3이니 todo[length(todo)]는 todo[3]이에요.', '그대로 실행하면 완료돼요.'],
      starter: 'todo <- c("숙제", "운동", "독서")\ncat("첫째:", todo[1], "\\n")\ncat("마지막:", todo[length(todo)], "\\n")',
      solution: 'todo <- c("숙제", "운동", "독서")\ncat("첫째:", todo[1], "\\n")\ncat("마지막:", todo[length(todo)], "\\n")',
      cases: [{ stdin: [], expected: '첫째: 숙제\n마지막: 독서' }],
      note: 'R은 1부터 세요: x[1]이 첫째 값이에요.'
    },
    {
      id: 'r-u5-03', unit: 'u5', kind: 'change', title: '할 일 추가하기', time: 5,
      lead: '벡터 끝에 값을 붙일 때는 c(원래 벡터, 새 값)으로 새 벡터를 만들어 같은 이름에 다시 넣어요.',
      task: '할 일 끝에 "게임" 대신 "청소"를 붙이도록 고치세요.',
      hints: ['바꿀 곳은 "게임" 하나예요.', 'todo <- c(todo, "청소")', 'todo <- c("숙제", "운동", "독서")\ntodo <- c(todo, "청소")\ncat(todo, "\\n")\ncat("할 일 개수:", length(todo), "\\n")'],
      starter: 'todo <- c("숙제", "운동", "독서")\ntodo <- c(todo, "게임")\ncat(todo, "\\n")\ncat("할 일 개수:", length(todo), "\\n")',
      solution: 'todo <- c("숙제", "운동", "독서")\ntodo <- c(todo, "청소")\ncat(todo, "\\n")\ncat("할 일 개수:", length(todo), "\\n")',
      cases: [{ stdin: [], expected: '숙제 운동 독서 청소\n할 일 개수: 4' }],
      note: 'cat(벡터)는 값을 빈칸으로 이어서 보여 줘요.'
    },
    {
      id: 'r-u5-04', unit: 'u5', kind: 'blank', title: '장보기 목록 하나씩 출력', time: 5,
      lead: 'for (item in 벡터) { … } 는 벡터의 값을 하나씩 꺼내 item 에 넣으며 반복해요. 자리 번호 없이 값을 바로 꺼낼 수 있어요.',
      task: '빈칸을 채워 장보기 목록을 한 줄에 하나씩 출력하세요.',
      hints: ['빈칸에는 값을 꺼낼 벡터의 이름이 들어가요.', '벡터 이름은 items 예요.', 'for (item in items) {'],
      starter: 'items <- c("우유", "빵", "달걀")\nfor (item in ___) {\n  cat("-", item, "\\n")\n}',
      solution: 'items <- c("우유", "빵", "달걀")\nfor (item in items) {\n  cat("-", item, "\\n")\n}',
      cases: [{ stdin: [], expected: '- 우유\n- 빵\n- 달걀' }],
      note: 'item 은 반복마다 다음 값으로 바뀌어요.'
    },
    {
      id: 'r-u5-05', unit: 'u5', kind: 'change', title: '일주일 기온 평균', time: 5,
      lead: 'R은 벡터 전체를 한 번에 계산해요. sum(x)는 합계, mean(x)는 평균, max(x)는 가장 큰 값이에요. 반복을 쓰지 않아도 돼요.',
      task: '지금은 합계가 나와요. 평균이 나오도록 고쳐 "평균: 5"가 출력되게 하세요.',
      hints: ['합계를 구하는 sum을 평균을 구하는 함수로 바꿔요.', '평균은 mean()이에요.', 'cat("평균:", mean(temps), "\\n")'],
      starter: 'temps <- c(3, 5, 2, 6, 8, 7, 4)\ncat("평균:", sum(temps), "\\n")',
      solution: 'temps <- c(3, 5, 2, 6, 8, 7, 4)\ncat("평균:", mean(temps), "\\n")',
      cases: [{ stdin: [], expected: '평균: 5' }],
      note: 'sum(x) 합계 · mean(x) 평균 · max(x) 최댓값 · min(x) 최솟값'
    },
    {
      id: 'r-u5-06', unit: 'u5', kind: 'write', title: '평균보다 높은 점수 세기', time: 8,
      lead: 'scores > 75 처럼 벡터에 비교를 하면 칸마다 TRUE·FALSE가 나와요. sum()은 TRUE를 1로 세니, sum(scores > mean(scores))가 평균보다 높은 점수의 개수예요.',
      task: '첫 줄에 학생 수, 그다음 줄부터 점수를 입력받아요. 평균보다 높은 점수가 몇 개인지 출력하세요. 입력이 4, 70, 80, 90, 60이면(평균 75) 이렇게 나와요.\n평균보다 높은 점수 2개',
      hints: ['scores <- c() 로 빈 벡터를 만들고, 반복하며 scores <- c(scores, 점수) 로 붙여요.', '개수는 sum(scores > mean(scores)) 예요.', 'n <- as.numeric(readline())\nscores <- c()\nfor (i in 1:n) {\n  scores <- c(scores, as.numeric(readline()))\n}\ncount <- sum(scores > mean(scores))\ncat(paste0("평균보다 높은 점수 ", count, "개"), "\\n")'],
      starter: '# 점수를 입력받아 평균보다 높은 점수의 개수를 출력하세요\n',
      solution: 'n <- as.numeric(readline())\nscores <- c()\nfor (i in 1:n) {\n  scores <- c(scores, as.numeric(readline()))\n}\ncount <- sum(scores > mean(scores))\ncat(paste0("평균보다 높은 점수 ", count, "개"), "\\n")',
      cases: [{ stdin: ['4', '70', '80', '90', '60'], expected: '평균보다 높은 점수 2개' }, { stdin: ['3', '50', '50', '80'], expected: '평균보다 높은 점수 1개' }, { stdin: ['2', '70', '70'], expected: '평균보다 높은 점수 0개' }],
      note: 'c(70, 80, 90) > 75 → FALSE TRUE TRUE → sum 하면 2'
    },

    // ---------- 6단원 함수 ----------
    {
      id: 'r-u6-01', unit: 'u6', kind: 'read', title: '인사 함수 만들기', time: 4,
      lead: '함수는 자주 하는 일을 묶어 이름을 붙인 것이에요. R에서는 이름 <- function() { … } 로 만들어요. 만든 뒤에는 hello() 처럼 이름과 괄호로 불러야 실행돼요.',
      task: '실행해서 인사가 두 번 나오는지 확인하세요. 함수를 만드는 줄에서는 아직 아무것도 출력되지 않아요.',
      hints: ['hello <- function() { … } 는 함수를 만들기만 해요.', 'hello() 를 쓸 때마다 { } 안이 실행돼요.', '그대로 실행하면 완료돼요.'],
      starter: 'hello <- function() {\n  cat("안녕하세요!\\n")\n}\nhello()\nhello()',
      solution: 'hello <- function() {\n  cat("안녕하세요!\\n")\n}\nhello()\nhello()',
      cases: [{ stdin: [], expected: '안녕하세요!\n안녕하세요!' }],
      note: '함수도 변수처럼 <- 로 이름을 붙여요.'
    },
    {
      id: 'r-u6-02', unit: 'u6', kind: 'follow', title: '이름 넣어 인사하기', time: 4,
      lead: '괄호 안에 받을 값의 이름(매개변수)을 쓰면, 부를 때마다 다른 값을 넘길 수 있어요. greet("지민")이라고 부르면 name 상자에 "지민"이 들어가요.',
      task: '예제를 실행하세요. 「한 줄씩 보기」에서 greet 안의 상자에 이름이 들어가는 것을 확인해 보세요.',
      hints: ['function(name) 의 name 이 받는 값의 이름이에요.', '부를 때 넘긴 값이 name 에 들어가요.', '그대로 실행하면 완료돼요.'],
      starter: 'greet <- function(name) {\n  cat(paste0(name, "님, 반가워요!"), "\\n")\n}\ngreet("지민")\ngreet("민수")',
      solution: 'greet <- function(name) {\n  cat(paste0(name, "님, 반가워요!"), "\\n")\n}\ngreet("지민")\ngreet("민수")',
      cases: [{ stdin: [], expected: '지민님, 반가워요!\n민수님, 반가워요!' }],
      note: '함수 안의 name 상자는 함수가 끝나면 사라져요.'
    },
    {
      id: 'r-u6-03', unit: 'u6', kind: 'change', title: '넓이 돌려주기', time: 5,
      lead: 'R 함수는 마지막에 계산한 값을 돌려줘요. return(값)으로 분명히 써도 돼요. 돌려받은 값은 변수에 담거나 바로 출력할 수 있어요.',
      task: '넓이는 가로 × 세로인데 지금은 더하고 있어요. 고쳐서 12가 나오게 하세요.',
      hints: ['함수 안의 계산식을 보세요.', '+ 를 * 로 바꿔요.', 'area <- function(w, h) {\n  w * h\n}'],
      starter: 'area <- function(w, h) {\n  w + h\n}\ncat(area(3, 4), "\\n")',
      solution: 'area <- function(w, h) {\n  w * h\n}\ncat(area(3, 4), "\\n")',
      cases: [{ stdin: [], expected: '12' }],
      note: '함수의 마지막 줄 값이 돌려주는 값이에요.'
    },
    {
      id: 'r-u6-04', unit: 'u6', kind: 'blank', title: '섭씨를 화씨로 바꾸는 함수', time: 6,
      lead: '화씨 = 섭씨 × 9 / 5 + 32 예요. R 함수에는 수 하나뿐 아니라 벡터를 넣어도 칸마다 한꺼번에 계산해 줘요.',
      task: '빈칸을 채워 100도와 0도·30도를 화씨로 바꾸세요.',
      hints: ['빈칸에는 공식의 마지막에 더하는 수가 들어가요.', '× 9 / 5 다음에 32를 더해요.', 'cel * 9 / 5 + 32'],
      starter: 'to_f <- function(cel) {\n  cel * 9 / 5 + ___\n}\ncat(to_f(100), "\\n")\ncat(to_f(c(0, 30)), "\\n")',
      solution: 'to_f <- function(cel) {\n  cel * 9 / 5 + 32\n}\ncat(to_f(100), "\\n")\ncat(to_f(c(0, 30)), "\\n")',
      cases: [{ stdin: [], expected: '212\n32 86' }],
      note: 'to_f(c(0, 30)) → c(32, 86). 벡터를 넣으면 벡터가 나와요.'
    },
    {
      id: 'r-u6-05', unit: 'u6', kind: 'change', title: '함수를 여러 번 부르기', time: 5,
      lead: '한 번 만든 함수는 몇 번이고 다른 값으로 부를 수 있어요. 같은 계산을 다시 쓰지 않아도 돼요.',
      task: '두 번째 줄은 연필(500원) 4개의 값이어야 해요. 두 번째 부르는 줄만 고쳐 3600과 2000이 나오게 하세요.',
      hints: ['고칠 곳은 마지막 줄의 괄호 안이에요.', 'total_price(500, 4)', 'cat(total_price(500, 4), "\\n")'],
      starter: 'total_price <- function(price, count) {\n  price * count\n}\ncat(total_price(1200, 3), "\\n")\ncat(total_price(1200, 3), "\\n")',
      solution: 'total_price <- function(price, count) {\n  price * count\n}\ncat(total_price(1200, 3), "\\n")\ncat(total_price(500, 4), "\\n")',
      cases: [{ stdin: [], expected: '3600\n2000' }],
      note: '부를 때 넘기는 값의 순서가 function(price, count)의 순서와 같아요.'
    },
    {
      id: 'r-u6-06', unit: 'u6', kind: 'write', title: '점수 → 등급 함수', time: 8,
      lead: '3단원에서 만든 등급 매기기를 함수로 묶어 봐요. 함수 안에서는 cat 대신 등급 글자를 돌려주세요.',
      task: '점수를 받아 90 이상 "A", 80 이상 "B", 나머지 "C"를 돌려주는 함수 grade를 만드세요. 그리고 점수 하나를 입력받아 이렇게 출력하세요(입력이 85일 때).\n등급: B',
      hints: ['grade <- function(score) { … } 안에 if / else if / else 를 쓰고, 각 쪽에서 "A"처럼 등급만 써요.', '입력받은 점수로 grade(점수)를 불러 cat 하세요.', 'grade <- function(score) {\n  if (score >= 90) {\n    "A"\n  } else if (score >= 80) {\n    "B"\n  } else {\n    "C"\n  }\n}\ns <- as.numeric(readline())\ncat("등급:", grade(s), "\\n")'],
      starter: '# 함수 grade를 만들고 입력받은 점수의 등급을 출력하세요\n',
      solution: 'grade <- function(score) {\n  if (score >= 90) {\n    "A"\n  } else if (score >= 80) {\n    "B"\n  } else {\n    "C"\n  }\n}\ns <- as.numeric(readline())\ncat("등급:", grade(s), "\\n")',
      cases: [{ stdin: ['85'], expected: '등급: B' }, { stdin: ['95'], expected: '등급: A' }, { stdin: ['60'], expected: '등급: C' }],
      note: 'if 문도 값을 돌려줘요. 실행된 쪽의 마지막 값이 결과예요.'
    },

    // ---------- 마무리 프로젝트: 성적 처리기 ----------
    {
      id: 'r-p-01', unit: 'p', kind: 'write', title: '성적 처리기 ① 이름과 점수 입력받기', time: 10,
      lead: '이제 배운 것을 모아 작은 프로젝트를 만들어요. 첫 번째는 성적 처리기예요. 3단계로 만들어요. 1단계에서는 학생 수와 학생마다 이름·점수를 입력받아 두 벡터에 모아요.',
      task: '첫 줄에 학생 수, 그다음에는 학생마다 이름 한 줄, 점수 한 줄을 입력받아요. 모두 받은 뒤 한 줄에 "이름 점수"씩 출력하세요. 입력이 3, 지민, 90, 민수, 75, 서연, 82이면 이렇게 나와요.\n지민 90\n민수 75\n서연 82',
      hints: ['students <- c(), scores <- c() 두 벡터를 만들고 반복하며 c()로 붙이세요.', '출력은 for (i in 1:n) cat(students[i], scores[i], "\\n") 처럼 같은 자리 번호로 꺼내요.', 'n <- as.numeric(readline())\nstudents <- c()\nscores <- c()\nfor (i in 1:n) {\n  students <- c(students, readline())\n  scores <- c(scores, as.numeric(readline()))\n}\nfor (i in 1:n) {\n  cat(students[i], scores[i], "\\n")\n}'],
      starter: '# 1단계: 이름과 점수를 입력받아 벡터에 모으세요\n',
      solution: 'n <- as.numeric(readline())\nstudents <- c()\nscores <- c()\nfor (i in 1:n) {\n  students <- c(students, readline())\n  scores <- c(scores, as.numeric(readline()))\n}\nfor (i in 1:n) {\n  cat(students[i], scores[i], "\\n")\n}',
      cases: [{ stdin: ['3', '지민', '90', '민수', '75', '서연', '82'], expected: '지민 90\n민수 75\n서연 82' }, { stdin: ['2', '하늘', '100', '바다', '58'], expected: '하늘 100\n바다 58' }],
      note: '같은 학생의 이름과 점수는 두 벡터에서 같은 자리 번호에 있어요.'
    },
    {
      id: 'r-p-02', unit: 'p', kind: 'write', title: '성적 처리기 ② 평균·최고·최저 계산', time: 10,
      lead: '2단계에서는 1단계 코드에 이어서 평균·최고·최저를 구해요. 벡터라서 mean, max, min 으로 한 번에 구해요. round(값, 1)은 소수 첫째 자리까지 반올림해요.',
      task: '1단계 출력 뒤에 평균(소수 첫째 자리), 최고 점수, 최저 점수를 출력하세요. 같은 입력이면 이렇게 나와요.\n지민 90\n민수 75\n서연 82\n평균 82.3\n최고 90\n최저 75',
      hints: ['평균은 round(mean(scores), 1) 이에요.', '최고·최저는 max(scores), min(scores)예요.', '…(1단계 코드)…\ncat("평균", round(mean(scores), 1), "\\n")\ncat("최고", max(scores), "\\n")\ncat("최저", min(scores), "\\n")'],
      starter: 'n <- as.numeric(readline())\nstudents <- c()\nscores <- c()\nfor (i in 1:n) {\n  students <- c(students, readline())\n  scores <- c(scores, as.numeric(readline()))\n}\nfor (i in 1:n) {\n  cat(students[i], scores[i], "\\n")\n}\n\n# 2단계: 평균·최고·최저를 출력하세요\n',
      solution: 'n <- as.numeric(readline())\nstudents <- c()\nscores <- c()\nfor (i in 1:n) {\n  students <- c(students, readline())\n  scores <- c(scores, as.numeric(readline()))\n}\nfor (i in 1:n) {\n  cat(students[i], scores[i], "\\n")\n}\n\ncat("평균", round(mean(scores), 1), "\\n")\ncat("최고", max(scores), "\\n")\ncat("최저", min(scores), "\\n")',
      cases: [{ stdin: ['3', '지민', '90', '민수', '75', '서연', '82'], expected: '지민 90\n민수 75\n서연 82\n평균 82.3\n최고 90\n최저 75' }, { stdin: ['2', '하늘', '100', '바다', '58'], expected: '하늘 100\n바다 58\n평균 79\n최고 100\n최저 58' }],
      note: 'round(3.14159, 2) → 3.14. R은 79.0을 79로 보여 줘요.'
    },
    {
      id: 'r-p-03', unit: 'p', kind: 'write', title: '성적 처리기 ③ 등급표 보고서 출력', time: 12,
      lead: '마지막 3단계예요. 등급 함수를 더해 보기 좋은 성적표를 출력해요. 90 이상 A, 80 이상 B, 70 이상 C, 나머지는 D예요.',
      task: '1단계에서 이름과 점수만 찍던 반복은 지우고, 성적표 모양으로 바꿔 출력하세요. 같은 입력이면 아래 모양 그대로 나와야 해요.\n=== 성적표 ===\n지민 90 A\n민수 75 C\n서연 82 B\n---\n평균 82.3\n최고 90\n최저 75',
      hints: ['grade <- function(score) { … } 를 만들어 A·B·C·D를 돌려주세요.', '학생 줄은 cat(students[i], scores[i], grade(scores[i]), "\\n") 처럼 써요. 맨 위와 가운데에 "=== 성적표 ===", "---" 줄을 넣으세요.', 'grade <- function(score) {\n  if (score >= 90) {\n    "A"\n  } else if (score >= 80) {\n    "B"\n  } else if (score >= 70) {\n    "C"\n  } else {\n    "D"\n  }\n}\n…\ncat("=== 성적표 ===\\n")\nfor (i in 1:n) {\n  cat(students[i], scores[i], grade(scores[i]), "\\n")\n}\ncat("---\\n")\n…'],
      starter: 'n <- as.numeric(readline())\nstudents <- c()\nscores <- c()\nfor (i in 1:n) {\n  students <- c(students, readline())\n  scores <- c(scores, as.numeric(readline()))\n}\nfor (i in 1:n) {\n  cat(students[i], scores[i], "\\n")\n}\n\ncat("평균", round(mean(scores), 1), "\\n")\ncat("최고", max(scores), "\\n")\ncat("최저", min(scores), "\\n")\n\n# 3단계: 등급 함수를 만들고 성적표 모양으로 바꿔 보세요\n',
      solution: 'grade <- function(score) {\n  if (score >= 90) {\n    "A"\n  } else if (score >= 80) {\n    "B"\n  } else if (score >= 70) {\n    "C"\n  } else {\n    "D"\n  }\n}\n\nn <- as.numeric(readline())\nstudents <- c()\nscores <- c()\nfor (i in 1:n) {\n  students <- c(students, readline())\n  scores <- c(scores, as.numeric(readline()))\n}\n\ncat("=== 성적표 ===\\n")\nfor (i in 1:n) {\n  cat(students[i], scores[i], grade(scores[i]), "\\n")\n}\ncat("---\\n")\ncat("평균", round(mean(scores), 1), "\\n")\ncat("최고", max(scores), "\\n")\ncat("최저", min(scores), "\\n")',
      cases: [{ stdin: ['3', '지민', '90', '민수', '75', '서연', '82'], expected: '=== 성적표 ===\n지민 90 A\n민수 75 C\n서연 82 B\n---\n평균 82.3\n최고 90\n최저 75' }, { stdin: ['2', '하늘', '100', '바다', '58'], expected: '=== 성적표 ===\n하늘 100 A\n바다 58 D\n---\n평균 79\n최고 100\n최저 58' }],
      note: '축하해요! 출력·변수·조건·반복·벡터·함수를 모두 써서 프로그램 하나를 완성했어요.'
    }
  ]
};
course.lessons = orderLessons(course.units, [...course.lessons, ...more]);
export default course;
