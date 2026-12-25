// R 과정 2부(확인-100개-설계.html, 2026-12-08 승인): 기존 6단원에 2개씩 + 새 단원 5개 + 프로젝트 3개 = 61개.
// r.js 가 이 실습들을 가져와 단원 차례대로 합친다. 제목·종류는 Python 2부와 같고, R 다운 방식(1부터 세기·벡터 한꺼번에 계산)으로 쓴다.
// 출력은 cat(…, "\n") 으로 한다. 큰 수(100000 이상)를 cat 으로 찍으면 1e+05 처럼 나오니 피하고, 이어 붙일 때는 paste0 를 쓴다.
// R 은 80.0 을 80 으로 찍는다(round 결과도 같다).
export default [
  // ---------- 1단원 출력과 값 (+2) ----------
  {
    id: 'r-u1-07', unit: 'u1', kind: 'blank', title: '여러 값을 한 줄에 보여 주기', time: 5,
    lead: 'cat()에 값을 쉼표로 여러 개 넣으면 한 줄에 빈칸을 두고 이어 보여 줘요. 사이에 빈칸 대신 다른 글자를 넣고 싶으면 sep = "…"을 적어요. sep는 "사이에 넣을 글자"라는 뜻이에요.',
    task: '빈칸을 채워 과일 이름 사이에 쉼표와 빈칸이 들어간 "사과, 배, 귤"이 나오게 하세요.',
    hints: ['sep = 뒤에는 사이에 넣을 글자를 따옴표로 감싸 적어요.', '쉼표 다음에 빈칸 하나가 있어요.', 'cat("사과", "배", "귤", sep = ", ")'],
    starter: 'cat("사과", "배", "귤", sep = ___)\ncat("\\n")',
    solution: 'cat("사과", "배", "귤", sep = ", ")\ncat("\\n")',
    cases: [{ stdin: [], expected: '사과, 배, 귤' }],
    note: 'cat(값, 값, sep = "사이 글자") — 기본은 빈칸 하나예요. 줄바꿈은 따로 cat("\\n")'
  },
  {
    id: 'r-u1-08', unit: 'u1', kind: 'write', title: '소수점 자리 맞춰 가격표 만들기', time: 7,
    lead: '나눗셈 결과는 10000 / 3 = 3333.333…처럼 길어질 수 있어요. round(값, 1)은 소수 첫째 자리까지 반올림해 줘요.',
    task: '3개 묶음이 10000원, 7개 묶음이 25000원이에요. 한 개당 가격을 소수 첫째 자리까지 보여 주세요.\n3개 묶음 1개당 3333.3\n7개 묶음 1개당 3571.4',
    hints: ['한 개당 가격은 묶음 값 / 개수예요.', 'round(10000 / 3, 1) 은 3333.3이에요.', 'cat("3개 묶음 1개당", round(10000 / 3, 1), "\\n")\ncat("7개 묶음 1개당", round(25000 / 7, 1), "\\n")'],
    starter: '# 한 개당 가격을 소수 첫째 자리까지 보여 주세요\n',
    solution: 'cat("3개 묶음 1개당", round(10000 / 3, 1), "\\n")\ncat("7개 묶음 1개당", round(25000 / 7, 1), "\\n")',
    cases: [{ stdin: [], expected: '3개 묶음 1개당 3333.3\n7개 묶음 1개당 3571.4' }],
    note: 'round(값, 자리 수) — 반올림'
  },

  // ---------- 2단원 변수와 계산 (+2) ----------
  {
    id: 'r-u2-07', unit: 'u2', kind: 'blank', title: '거스름돈을 동전으로 나누기', time: 6,
    lead: 'R에서 %/% 는 나눗셈의 몫, %% 는 나머지예요. 780원을 500원짜리로 바꾸면 780 %/% 500 = 1개, 남는 돈은 780 %% 500 = 280원이에요. 큰 동전부터 차례로 바꿔 나가요.',
    task: '빈칸을 채워 780원이 500원 1개, 100원 2개, 10원 8개로 나뉘게 하세요.',
    hints: ['100원짜리 개수는 남은 돈을 100으로 나눈 몫이에요.', '몫을 구하는 기호는 %/% 예요.', 'c100 <- money %/% 100'],
    starter: 'money <- 780\nc500 <- money %/% 500\nmoney <- money %% 500\nc100 <- money ___ 100\nmoney <- money %% 100\nc10 <- money %/% 10\ncat("500원", paste0(c500, "개"), "\\n")\ncat("100원", paste0(c100, "개"), "\\n")\ncat("10원", paste0(c10, "개"), "\\n")',
    solution: 'money <- 780\nc500 <- money %/% 500\nmoney <- money %% 500\nc100 <- money %/% 100\nmoney <- money %% 100\nc10 <- money %/% 10\ncat("500원", paste0(c500, "개"), "\\n")\ncat("100원", paste0(c100, "개"), "\\n")\ncat("10원", paste0(c10, "개"), "\\n")',
    cases: [{ stdin: [], expected: '500원 1개\n100원 2개\n10원 8개' }],
    note: 'a %/% b 몫 · a %% b 나머지'
  },
  {
    id: 'r-u2-08', unit: 'u2', kind: 'write', title: '분을 시간과 분으로 바꾸기', time: 7,
    lead: '1시간은 60분이에요. 분을 60으로 나눈 몫이 시간, 나머지가 남는 분이에요.',
    task: '분을 입력받아 "2시간 5분"처럼 보여 주세요. 125를 넣으면 2시간 5분, 59를 넣으면 0시간 59분이에요.',
    hints: ['m <- as.numeric(readline()) 으로 분을 받아요.', '시간은 m %/% 60, 남는 분은 m %% 60 이에요.', 'm <- as.numeric(readline())\ncat(paste0(m %/% 60, "시간"), paste0(m %% 60, "분"), "\\n")'],
    starter: '# 분을 입력받아 시간과 분으로 바꿔 보여 주세요\n',
    solution: 'm <- as.numeric(readline())\ncat(paste0(m %/% 60, "시간"), paste0(m %% 60, "분"), "\\n")',
    cases: [{ stdin: ['125'], expected: '2시간 5분' }, { stdin: ['59'], expected: '0시간 59분' }, { stdin: ['60'], expected: '1시간 0분' }],
    note: '몫과 나머지로 단위를 바꿔요(분→시간, 초→분, 원→동전).'
  },

  // ---------- 3단원 조건 (+2) ----------
  {
    id: 'r-u3-07', unit: 'u3', kind: 'blank', title: '짝수 홀수 알려 주기', time: 5,
    lead: '2로 나눈 나머지가 0이면 짝수, 1이면 홀수예요. n %% 2 로 나머지를 구해 if로 가르면 돼요.',
    task: '빈칸을 채워 입력한 수가 짝수인지 홀수인지 알려 주세요. 7을 넣으면 홀수, 10을 넣으면 짝수예요.',
    hints: ['짝수는 2로 나눈 나머지가 몇일까요?', 'n %% 2 == 0 이면 짝수예요.', 'if (n %% 2 == 0) {'],
    starter: 'n <- as.numeric(readline())\nif (n %% 2 == ___) {\n  cat("짝수\\n")\n} else {\n  cat("홀수\\n")\n}',
    solution: 'n <- as.numeric(readline())\nif (n %% 2 == 0) {\n  cat("짝수\\n")\n} else {\n  cat("홀수\\n")\n}',
    cases: [{ stdin: ['7'], expected: '홀수' }, { stdin: ['10'], expected: '짝수' }, { stdin: ['0'], expected: '짝수' }],
    note: 'n %% 2 == 0 → 짝수'
  },
  {
    id: 'r-u3-08', unit: 'u3', kind: 'write', title: '윤년 판별하기', time: 8,
    lead: '2월이 29일까지 있는 해를 윤년이라고 해요. 4로 나누어떨어지면 윤년인데, 100으로 나누어떨어지면 평년이에요. 그래도 400으로 나누어떨어지면 다시 윤년이에요. & (그리고)와 | (또는)로 조건을 이어 써요.',
    task: '연도를 입력받아 "윤년" 또는 "평년"을 보여 주세요. 2024는 윤년, 1900은 평년, 2000은 윤년이에요.',
    hints: ['y <- as.numeric(readline()) 으로 받아요.', '(4로 나누어떨어지고 100으로는 안 나누어떨어짐) 또는 (400으로 나누어떨어짐)', 'y <- as.numeric(readline())\nif ((y %% 4 == 0 & y %% 100 != 0) | y %% 400 == 0) {\n  cat("윤년\\n")\n} else {\n  cat("평년\\n")\n}'],
    starter: '# 연도를 입력받아 윤년인지 알려 주세요\n',
    solution: 'y <- as.numeric(readline())\nif ((y %% 4 == 0 & y %% 100 != 0) | y %% 400 == 0) {\n  cat("윤년\\n")\n} else {\n  cat("평년\\n")\n}',
    cases: [{ stdin: ['2024'], expected: '윤년' }, { stdin: ['1900'], expected: '평년' }, { stdin: ['2000'], expected: '윤년' }, { stdin: ['2023'], expected: '평년' }],
    note: '!= 는 "같지 않다", 괄호로 먼저 따질 조건을 묶어요.'
  },

  // ---------- 4단원 반복 (+2) ----------
  {
    id: 'r-u4-07', unit: 'u4', kind: 'blank', title: '10부터 거꾸로 세기', time: 5,
    lead: 'seq(시작, 끝, by = 간격)은 간격만큼 건너뛰며 수를 만들어요. by를 -1로 하면 거꾸로 세요. R에서는 seq(10, 1, by = -1)과 10:1이 같아요. 끝 수 1도 들어가요.',
    task: '빈칸을 채워 10부터 1까지 거꾸로 센 뒤 "발사!"가 나오게 하세요.',
    hints: ['by 에는 한 번에 얼마씩 움직일지를 적어요.', '하나씩 줄어들어야 해요.', 'for (i in seq(10, 1, by = -1)) {'],
    starter: 'for (i in seq(10, 1, by = ___)) {\n  cat(i, "\\n")\n}\ncat("발사!\\n")',
    solution: 'for (i in seq(10, 1, by = -1)) {\n  cat(i, "\\n")\n}\ncat("발사!\\n")',
    cases: [{ stdin: [], expected: '10\n9\n8\n7\n6\n5\n4\n3\n2\n1\n발사!' }],
    note: 'seq(시작, 끝, by = 간격) — 끝도 들어가요.'
  },
  {
    id: 'r-u4-08', unit: 'u4', kind: 'write', title: '0을 넣을 때까지 더하기', time: 8,
    lead: '몇 개를 입력할지 모를 때는 "끝 표시"를 정해요. 여기서는 0을 넣으면 끝이에요. 먼저 하나를 받고, 0이 아닌 동안 더한 뒤 다음 수를 받아요.',
    task: '수를 한 줄에 하나씩 입력받다가 0이 나오면 멈추고 "합계 10"처럼 보여 주세요. 5, 3, 2, 0을 넣으면 합계 10이에요.',
    hints: ['total <- 0 으로 시작하고, n <- as.numeric(readline()) 으로 첫 수를 받아요.', 'while (n != 0) { … } 안에서 total에 더하고 다음 수를 다시 받아요.', 'total <- 0\nn <- as.numeric(readline())\nwhile (n != 0) {\n  total <- total + n\n  n <- as.numeric(readline())\n}\ncat("합계", total, "\\n")'],
    starter: '# 0이 나올 때까지 더해 보세요\n',
    solution: 'total <- 0\nn <- as.numeric(readline())\nwhile (n != 0) {\n  total <- total + n\n  n <- as.numeric(readline())\n}\ncat("합계", total, "\\n")',
    cases: [{ stdin: ['5', '3', '2', '0'], expected: '합계 10' }, { stdin: ['0'], expected: '합계 0' }, { stdin: ['100', '-30', '0'], expected: '합계 70' }],
    note: '끝 표시(0)를 정해 두면 몇 개든 입력받을 수 있어요.'
  },

  // ---------- 5단원 묶음 자료 (+2) ----------
  {
    id: 'r-u5-07', unit: 'u5', kind: 'blank', title: '목록을 거꾸로 보여 주기', time: 5,
    lead: 'rev(벡터)는 벡터를 거꾸로 뒤집은 새 벡터를 돌려줘요. 원래 벡터는 바뀌지 않아요.',
    task: '빈칸을 채워 장보기 목록을 마지막 것부터 보여 주세요.',
    hints: ['빈칸에는 "거꾸로(reverse)"를 줄인 함수 이름이 들어가요.', '세 글자예요.', 'for (item in rev(items)) {'],
    starter: 'items <- c("우유", "빵", "달걀")\nfor (item in ___(items)) {\n  cat(item, "\\n")\n}',
    solution: 'items <- c("우유", "빵", "달걀")\nfor (item in rev(items)) {\n  cat(item, "\\n")\n}',
    cases: [{ stdin: [], expected: '달걀\n빵\n우유' }],
    note: 'rev(벡터) — 거꾸로 뒤집기'
  },
  {
    id: 'r-u5-08', unit: 'u5', kind: 'write', title: '두 목록 짝지어 보여 주기', time: 7,
    lead: 'paste0()에 벡터를 넣으면 같은 자리끼리 짝지어 한꺼번에 이어 붙여 줘요. 그 결과를 cat(…, sep = "\\n")으로 찍으면 한 줄에 하나씩 나와요. 반복 없이 끝나는 R다운 방법이에요.',
    task: 'subjects <- c("국어", "수학", "영어"), scores <- c(90, 85, 77)을 짝지어 "국어: 90점"처럼 세 줄로 보여 주세요.',
    hints: ['두 벡터를 먼저 만들어요.', 'paste0(subjects, ": ", scores, "점") 은 세 줄짜리 글자 벡터가 돼요.', 'subjects <- c("국어", "수학", "영어")\nscores <- c(90, 85, 77)\ncat(paste0(subjects, ": ", scores, "점"), sep = "\\n")'],
    starter: '# 두 벡터를 짝지어 보여 주세요\n',
    solution: 'subjects <- c("국어", "수학", "영어")\nscores <- c(90, 85, 77)\ncat(paste0(subjects, ": ", scores, "점"), sep = "\\n")',
    cases: [{ stdin: [], expected: '국어: 90점\n수학: 85점\n영어: 77점' }],
    note: '벡터끼리 계산·이어 붙이기는 같은 자리끼리 한꺼번에 돼요. for (i in 1:3) 으로 하나씩 해도 돼요.'
  },

  // ---------- 6단원 함수 (+2) ----------
  {
    id: 'r-u6-07', unit: 'u6', kind: 'blank', title: '참·거짓을 돌려주는 함수', time: 6,
    lead: '함수는 TRUE(참)나 FALSE(거짓)를 돌려줄 수도 있어요. 이런 함수는 if 안에 바로 써서 "짝수이면"처럼 읽기 좋은 코드를 만들어요.',
    task: '빈칸을 채워 is_even(4)는 TRUE, is_even(7)은 FALSE가 되게 하세요.',
    hints: ['짝수는 2로 나눈 나머지가 0이에요.', '"같다"를 묻는 기호는 = 두 개예요.', 'n %% 2 == 0'],
    starter: 'is_even <- function(n) {\n  n %% 2 ___ 0\n}\n\ncat(is_even(4), "\\n")\ncat(is_even(7), "\\n")\nif (is_even(10)) {\n  cat("10은 짝수\\n")\n}',
    solution: 'is_even <- function(n) {\n  n %% 2 == 0\n}\n\ncat(is_even(4), "\\n")\ncat(is_even(7), "\\n")\nif (is_even(10)) {\n  cat("10은 짝수\\n")\n}',
    cases: [{ stdin: [], expected: 'TRUE\nFALSE\n10은 짝수' }],
    note: '함수의 마지막 값이 조건이면 TRUE나 FALSE를 돌려줘요.'
  },
  {
    id: 'r-u6-08', unit: 'u6', kind: 'write', title: '함수 안에서 함수 부르기', time: 8,
    lead: '함수 안에서 다른 함수를 부를 수 있어요. 작은 함수를 먼저 만들고, 그것을 써서 큰 함수를 만들면 코드가 읽기 쉬워져요.',
    task: '제곱을 돌려주는 square(x)를 만들고, 그것을 써서 두 수의 제곱의 합을 돌려주는 sum_squares(a, b)를 만드세요. 두 수를 입력받아 결과를 보여 주세요. 3과 4를 넣으면 25예요.',
    hints: ['square <- function(x) { x * x }', 'sum_squares <- function(a, b) { square(a) + square(b) }', 'square <- function(x) {\n  x * x\n}\nsum_squares <- function(a, b) {\n  square(a) + square(b)\n}\na <- as.numeric(readline())\nb <- as.numeric(readline())\ncat(sum_squares(a, b), "\\n")'],
    starter: '# square 와 sum_squares 함수를 만들어 보세요\n',
    solution: 'square <- function(x) {\n  x * x\n}\nsum_squares <- function(a, b) {\n  square(a) + square(b)\n}\na <- as.numeric(readline())\nb <- as.numeric(readline())\ncat(sum_squares(a, b), "\\n")',
    cases: [{ stdin: ['3', '4'], expected: '25' }, { stdin: ['1', '2'], expected: '5' }, { stdin: ['0', '7'], expected: '49' }],
    note: '작은 함수를 모아 큰 함수를 만들어요.'
  },

  // ---------- 7단원 글자 다루기(문자열) ----------
  {
    id: 'r-u7-01', unit: 'u7', kind: 'read', title: '글자 수 세기', time: 4,
    lead: 'R에서 length()는 벡터의 칸 수를 세요. 글자 수는 nchar()로 세요. 빈칸도 한 글자로 세요.',
    task: '실행해 보고, "안녕 코딩랩"이 왜 6글자인지 생각해 보세요.',
    hints: ['nchar("코딩랩")은 3이에요.', '빈칸도 한 글자예요.', '그대로 실행하면 완료돼요.'],
    starter: 'word <- "코딩랩"\ncat(nchar(word), "\\n")\nsentence <- "안녕 코딩랩"\ncat(nchar(sentence), "\\n")',
    solution: 'word <- "코딩랩"\ncat(nchar(word), "\\n")\nsentence <- "안녕 코딩랩"\ncat(nchar(sentence), "\\n")',
    cases: [{ stdin: [], expected: '3\n6' }],
    note: 'nchar(글자) — 글자 수(빈칸 포함). length("코딩랩")은 칸이 하나라서 1이에요.'
  },
  {
    id: 'r-u7-02', unit: 'u7', kind: 'follow', title: '이름 붙여 인사말 만들기', time: 4,
    lead: 'paste0()은 글자를 빈칸 없이 이어 붙여요. strrep(글자, 3)은 같은 글자를 세 번 이어 붙여요.',
    task: '예제를 그대로 실행하고, name을 내 이름으로 바꿔 봐도 좋아요.',
    hints: ['paste0("안녕, ", name, "!") 은 세 조각을 이어 붙여요.', 'strrep(name, 3) 은 이름을 세 번 붙여요.', '그대로 실행하면 완료돼요.'],
    starter: 'name <- "지민"\ngreeting <- paste0("안녕, ", name, "!")\ncat(greeting, "\\n")\ncat(strrep(name, 3), "\\n")',
    solution: 'name <- "지민"\ngreeting <- paste0("안녕, ", name, "!")\ncat(greeting, "\\n")\ncat(strrep(name, 3), "\\n")',
    cases: [{ stdin: [], expected: '안녕, 지민!\n지민지민지민' }],
    note: 'paste0 → 이어 붙이기 · strrep → 되풀이'
  },
  {
    id: 'r-u7-03', unit: 'u7', kind: 'change', title: '앞 세 글자만 꺼내기', time: 5,
    lead: 'substr(글자, 시작, 끝)은 시작부터 끝까지 잘라 줘요. R은 1부터 세고 끝 번호도 들어가요. 뒤에서 세 글자는 nchar()로 길이를 구해 잘라요.',
    task: '지금은 앞 두 글자 "pr"만 나와요. 한 곳을 고쳐 앞 세 글자 "pro"가 나오게 하세요.',
    hints: ['끝 번호도 들어가요.', 'substr(word, 1, 2)는 1, 2번 두 글자예요.', 'cat(substr(word, 1, 3), "\\n")'],
    starter: 'word <- "programming"\ncat(substr(word, 1, 2), "\\n")\nn <- nchar(word)\ncat(substr(word, n - 2, n), "\\n")',
    solution: 'word <- "programming"\ncat(substr(word, 1, 3), "\\n")\nn <- nchar(word)\ncat(substr(word, n - 2, n), "\\n")',
    cases: [{ stdin: [], expected: 'pro\ning' }],
    note: 'substr(글자, 시작, 끝) — 1부터, 끝도 포함'
  },
  {
    id: 'r-u7-04', unit: 'u7', kind: 'blank', title: '글자 바꾸기', time: 5,
    lead: 'gsub(찾을 글자, 바꿀 글자, 대상)은 찾은 곳을 모두 바꾼 새 글자를 돌려줘요. 대상이 맨 뒤에 오는 것을 조심하세요.',
    task: '빈칸을 채워 "나는 바나나가 좋아"가 나오게 하세요.',
    hints: ['두 번째 칸에는 바꿔 넣을 글자가 들어가요.', '따옴표로 감싸야 해요.', 'cat(gsub("사과", "바나나", s), "\\n")'],
    starter: 's <- "나는 사과가 좋아"\ncat(gsub("사과", ___, s), "\\n")',
    solution: 's <- "나는 사과가 좋아"\ncat(gsub("사과", "바나나", s), "\\n")',
    cases: [{ stdin: [], expected: '나는 바나나가 좋아' }],
    note: 'gsub(옛것, 새것, 글자)'
  },
  {
    id: 'r-u7-05', unit: 'u7', kind: 'change', title: '대문자로 바꾸기', time: 5,
    lead: '영어 글자는 toupper()로 모두 대문자, tolower()로 모두 소문자로 바꿀 수 있어요.',
    task: '지금은 소문자로 나와요. 한 곳을 고쳐 "HELLO R"이 나오게 하세요.',
    hints: ['고칠 곳은 tolower 부분이에요.', '대문자는 영어로 upper case예요.', 'cat(toupper(word), "\\n")'],
    starter: 'word <- "Hello R"\ncat(tolower(word), "\\n")',
    solution: 'word <- "Hello R"\ncat(toupper(word), "\\n")',
    cases: [{ stdin: [], expected: 'HELLO R' }],
    note: 'toupper() 대문자 · tolower() 소문자'
  },
  {
    id: 'r-u7-06', unit: 'u7', kind: 'blank', title: '한 글자씩 꺼내 보기', time: 6,
    lead: 'R의 글자는 통째로 한 칸이에요. strsplit(word, "")[[1]]로 한 글자씩 잘라 벡터로 만들면 for로 하나씩 꺼낼 수 있어요. [[1]]은 "결과의 첫 묶음"이라는 뜻이에요.',
    task: '빈칸을 채워 "코딩랩"을 한 글자씩 한 줄에 하나씩 보여 주세요.',
    hints: ['빈칸에는 잘라 둔 글자 벡터의 이름이 들어가요.', '둘째 줄에서 만든 변수예요.', 'for (ch in chars) {'],
    starter: 'word <- "코딩랩"\nchars <- strsplit(word, "")[[1]]\nfor (ch in ___) {\n  cat(ch, "\\n")\n}',
    solution: 'word <- "코딩랩"\nchars <- strsplit(word, "")[[1]]\nfor (ch in chars) {\n  cat(ch, "\\n")\n}',
    cases: [{ stdin: [], expected: '코\n딩\n랩' }],
    note: 'strsplit(글자, "")[[1]] — 한 글자씩 자른 벡터'
  },
  {
    id: 'r-u7-07', unit: 'u7', kind: 'write', title: '특정 글자 몇 번 나오나', time: 8,
    lead: '글자를 한 글자씩 벡터로 자르면, 벡터 == 찾을 글자 가 칸마다 TRUE/FALSE를 만들어요. sum()으로 더하면 TRUE의 개수, 곧 나온 횟수가 돼요. 반복 없이 셀 수 있어요.',
    task: '첫 줄에 문장, 둘째 줄에 찾을 글자를 입력받아 "a 3번"처럼 보여 주세요. banana에서 a를 찾으면 a 3번이에요.',
    hints: ['s <- readline(), ch <- readline() 으로 받아요.', 'chars <- strsplit(s, "")[[1]] 로 자르고 sum(chars == ch)', 's <- readline()\nch <- readline()\ncount <- sum(strsplit(s, "")[[1]] == ch)\ncat(paste0(ch, " ", count, "번"), "\\n")'],
    starter: '# 문장과 글자를 입력받아 몇 번 나오는지 세어 보세요\n',
    solution: 's <- readline()\nch <- readline()\ncount <- sum(strsplit(s, "")[[1]] == ch)\ncat(paste0(ch, " ", count, "번"), "\\n")',
    cases: [{ stdin: ['banana', 'a'], expected: 'a 3번' }, { stdin: ['사과 사과 바나나', '사'], expected: '사 2번' }, { stdin: ['hello', 'z'], expected: 'z 0번' }],
    note: 'sum(TRUE/FALSE 벡터) — TRUE의 개수'
  },
  {
    id: 'r-u7-08', unit: 'u7', kind: 'write', title: '거꾸로 읽어도 같은 말인가', time: 8,
    lead: '한 글자씩 자른 벡터를 rev()로 뒤집고 paste(…, collapse = "")로 다시 붙이면 거꾸로 된 글자가 돼요. "기러기"처럼 거꾸로 읽어도 같은 말은 뒤집은 것과 원래 것이 같아요.',
    task: '단어를 입력받아 첫 줄에 뒤집은 단어, 둘째 줄에 "같아요" 또는 "달라요"를 보여 주세요.',
    hints: ['s <- readline() 으로 받고 r <- paste(rev(strsplit(s, "")[[1]]), collapse = "")', 'if (s == r) 로 견줘요.', 's <- readline()\nr <- paste(rev(strsplit(s, "")[[1]]), collapse = "")\ncat(r, "\\n")\nif (s == r) {\n  cat("같아요\\n")\n} else {\n  cat("달라요\\n")\n}'],
    starter: '# 거꾸로 읽어도 같은지 알아보세요\n',
    solution: 's <- readline()\nr <- paste(rev(strsplit(s, "")[[1]]), collapse = "")\ncat(r, "\\n")\nif (s == r) {\n  cat("같아요\\n")\n} else {\n  cat("달라요\\n")\n}',
    cases: [{ stdin: ['토마토'], expected: '토마토\n같아요' }, { stdin: ['파이썬'], expected: '썬이파\n달라요' }, { stdin: ['level'], expected: 'level\n같아요' }],
    note: 'paste(벡터, collapse = "") — 칸들을 한 글자로 붙이기'
  },

  // ---------- 8단원 반복 더 깊게 ----------
  {
    id: 'r-u8-01', unit: 'u8', kind: 'read', title: '반복 안의 반복: 구구단 표', time: 5,
    lead: 'for 안에 for를 넣으면, 바깥이 한 번 돌 때마다 안쪽이 처음부터 끝까지 다 돌아요. 바깥은 단, 안쪽은 곱하는 수예요.',
    task: '실행해 보고, 줄이 모두 몇 개 나오는지(2 × 3) 확인해 보세요.',
    hints: ['바깥 for는 2, 3 두 번 돌아요.', '안쪽 for는 매번 1, 2, 3 세 번 돌아요.', '그대로 실행하면 완료돼요. 한 줄씩 보기로 돌아가는 순서를 봐도 좋아요.'],
    starter: 'for (dan in 2:3) {\n  for (i in 1:3) {\n    cat(dan, "x", i, "=", dan * i, "\\n")\n  }\n}',
    solution: 'for (dan in 2:3) {\n  for (i in 1:3) {\n    cat(dan, "x", i, "=", dan * i, "\\n")\n  }\n}',
    cases: [{ stdin: [], expected: '2 x 1 = 2\n2 x 2 = 4\n2 x 3 = 6\n3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9' }],
    note: '반복 안의 반복 — 안쪽이 먼저 다 돌아요.'
  },
  {
    id: 'r-u8-02', unit: 'u8', kind: 'follow', title: '별로 삼각형 그리기', time: 4,
    lead: 'strrep("*", i)는 별을 i개 이어 붙여요. i를 1부터 늘려 가면 계단 모양이 돼요.',
    task: '예제를 그대로 실행해 보고, 1:4를 바꾸면 어떻게 될지 생각해 봐요.',
    hints: ['i가 1, 2, 3, 4로 바뀌어요.', 'strrep("*", 3) 은 "***" 예요.', '그대로 실행하면 완료돼요.'],
    starter: 'for (i in 1:4) {\n  cat(strrep("*", i), "\\n")\n}',
    solution: 'for (i in 1:4) {\n  cat(strrep("*", i), "\\n")\n}',
    cases: [{ stdin: [], expected: '*\n**\n***\n****' }],
    note: 'strrep(글자, 수) 로 모양을 그려요.'
  },
  {
    id: 'r-u8-03', unit: 'u8', kind: 'change', title: '찾으면 바로 멈추기(break)', time: 6,
    lead: 'break는 반복을 그 자리에서 끝내요. 처음 찾은 것 하나만 필요할 때 써요. 지금 코드는 break가 없어서 10보다 큰 수를 모두 보여 줘요.',
    task: 'cat 줄 아래에 break 한 줄을 넣어 처음 찾은 12만 나오게 하세요.',
    hints: ['break는 if의 { } 안, cat 바로 아래에 넣어요.', 'break가 실행되면 for가 바로 끝나요.', '    cat("처음으로 10보다 큰 수:", n, "\\n")\n    break'],
    starter: 'nums <- c(3, 8, 12, 5, 20)\nfor (n in nums) {\n  if (n > 10) {\n    cat("처음으로 10보다 큰 수:", n, "\\n")\n  }\n}',
    solution: 'nums <- c(3, 8, 12, 5, 20)\nfor (n in nums) {\n  if (n > 10) {\n    cat("처음으로 10보다 큰 수:", n, "\\n")\n    break\n  }\n}',
    cases: [{ stdin: [], expected: '처음으로 10보다 큰 수: 12' }],
    note: 'break — 반복을 바로 끝내기'
  },
  {
    id: 'r-u8-04', unit: 'u8', kind: 'blank', title: '건너뛰기(next)', time: 5,
    lead: 'R의 next는 이번 차례의 나머지를 건너뛰고 다음 차례로 넘어가요. 반복을 끝내는 break와 달라요. (다른 언어를 배운 적 있다면: Python의 continue와 같은 일이에요.)',
    task: '빈칸을 채워 1부터 10까지 중 3의 배수만 빼고 보여 주세요.',
    hints: ['3의 배수일 때 cat을 건너뛰어야 해요.', '"다음"이라는 뜻의 영어 단어예요.', 'next'],
    starter: 'for (i in 1:10) {\n  if (i %% 3 == 0) {\n    ___\n  }\n  cat(i, "\\n")\n}',
    solution: 'for (i in 1:10) {\n  if (i %% 3 == 0) {\n    next\n  }\n  cat(i, "\\n")\n}',
    cases: [{ stdin: [], expected: '1\n2\n4\n5\n7\n8\n10' }],
    note: 'next — 이번 차례만 건너뛰기'
  },
  {
    id: 'r-u8-05', unit: 'u8', kind: 'change', title: '약수 모두 찾기', time: 6,
    lead: 'n을 d로 나눈 나머지가 0이면 d는 n의 약수예요. 1부터 n까지 하나씩 나눠 보면 약수를 모두 찾을 수 있어요. 그런데 지금 코드는 n - 1까지만 돌아서 n 자신을 빼먹어요.',
    task: '한 곳을 고쳐 12의 약수 1, 2, 3, 4, 6, 12가 모두 나오게 하세요.',
    hints: ['1:(n - 1) 은 1부터 11까지예요.', 'R의 1:n 은 n까지 들어가요.', 'for (d in 1:n) {'],
    starter: 'n <- 12\nfor (d in 1:(n - 1)) {\n  if (n %% d == 0) {\n    cat(d, "\\n")\n  }\n}',
    solution: 'n <- 12\nfor (d in 1:n) {\n  if (n %% d == 0) {\n    cat(d, "\\n")\n  }\n}',
    cases: [{ stdin: [], expected: '1\n2\n3\n4\n6\n12' }],
    note: 'n %% d == 0 → d는 n의 약수. R다운 한 줄: which(n %% 1:n == 0)'
  },
  {
    id: 'r-u8-06', unit: 'u8', kind: 'blank', title: '소수인지 알아보기', time: 7,
    lead: '약수가 1과 자기 자신, 딱 두 개뿐인 수를 소수라고 해요(2, 3, 5, 7…). 약수의 개수를 세서 2개인지 보면 돼요. 1은 약수가 하나라서 소수가 아니에요.',
    task: '빈칸을 채워 7은 "소수", 12는 "소수 아님"이 나오게 하세요.',
    hints: ['소수는 약수가 몇 개일까요?', '1과 자기 자신, 두 개예요.', 'if (count == 2) {'],
    starter: 'n <- as.numeric(readline())\ncount <- 0\nfor (d in 1:n) {\n  if (n %% d == 0) {\n    count <- count + 1\n  }\n}\nif (count == ___) {\n  cat("소수\\n")\n} else {\n  cat("소수 아님\\n")\n}',
    solution: 'n <- as.numeric(readline())\ncount <- 0\nfor (d in 1:n) {\n  if (n %% d == 0) {\n    count <- count + 1\n  }\n}\nif (count == 2) {\n  cat("소수\\n")\n} else {\n  cat("소수 아님\\n")\n}',
    cases: [{ stdin: ['7'], expected: '소수' }, { stdin: ['12'], expected: '소수 아님' }, { stdin: ['1'], expected: '소수 아님' }, { stdin: ['2'], expected: '소수' }],
    note: '약수가 정확히 2개 → 소수'
  },
  {
    id: 'r-u8-07', unit: 'u8', kind: 'write', title: '최대공약수 구하기', time: 8,
    lead: '두 수를 모두 나누어떨어지게 하는 수 가운데 가장 큰 것이 최대공약수예요. 1부터 작은 수까지 차례로 나눠 보며, 둘 다 나누어떨어질 때마다 기억해 두면 마지막에 남은 것이 가장 커요.',
    task: '두 수를 입력받아 "최대공약수 6"처럼 보여 주세요. 12와 18이면 6이에요.',
    hints: ['a, b를 받고 g <- 1 로 시작해요.', 'for (d in 1:min(a, b)) 안에서 a %% d == 0 & b %% d == 0 이면 g <- d', 'a <- as.numeric(readline())\nb <- as.numeric(readline())\ng <- 1\nfor (d in 1:min(a, b)) {\n  if (a %% d == 0 & b %% d == 0) {\n    g <- d\n  }\n}\ncat("최대공약수", g, "\\n")'],
    starter: '# 두 수의 최대공약수를 구해 보세요\n',
    solution: 'a <- as.numeric(readline())\nb <- as.numeric(readline())\ng <- 1\nfor (d in 1:min(a, b)) {\n  if (a %% d == 0 & b %% d == 0) {\n    g <- d\n  }\n}\ncat("최대공약수", g, "\\n")',
    cases: [{ stdin: ['12', '18'], expected: '최대공약수 6' }, { stdin: ['7', '5'], expected: '최대공약수 1' }, { stdin: ['20', '20'], expected: '최대공약수 20' }],
    note: 'min(a, b) — 둘 중 작은 수'
  },
  {
    id: 'r-u8-08', unit: 'u8', kind: 'write', title: '1부터 n까지 곱하기', time: 7,
    lead: '1부터 n까지 모두 곱한 값을 n의 계승이라 하고 n!로 써요. 5! = 1 × 2 × 3 × 4 × 5 = 120이에요. 곱하기는 1에서 시작해요(0에서 시작하면 계속 0이에요). 「5! = 120」처럼 수와 기호를 빈칸 없이 붙이려고 paste0를 써요.',
    task: 'n을 입력받아 "5! = 120"처럼 보여 주세요.',
    hints: ['result <- 1 로 시작해요.', 'for (i in 1:n) { result <- result * i }', 'n <- as.numeric(readline())\nresult <- 1\nfor (i in 1:n) {\n  result <- result * i\n}\ncat(paste0(n, "! = ", result), "\\n")'],
    starter: '# 1부터 n까지 곱해 보세요\n',
    solution: 'n <- as.numeric(readline())\nresult <- 1\nfor (i in 1:n) {\n  result <- result * i\n}\ncat(paste0(n, "! = ", result), "\\n")',
    cases: [{ stdin: ['5'], expected: '5! = 120' }, { stdin: ['1'], expected: '1! = 1' }, { stdin: ['10'], expected: '10! = 3628800' }],
    note: '곱해 나갈 때는 1에서 시작. R에는 factorial(n) 함수도 있어요.'
  },

  // ---------- 9단원 표 자료(행렬) ----------
  {
    id: 'r-u9-01', unit: 'u9', kind: 'read', title: '좌석표 만들기', time: 5,
    lead: 'matrix(값들, nrow = 줄 수, byrow = TRUE)는 값을 줄과 칸이 있는 표(행렬)로 만들어요. byrow = TRUE는 "한 줄씩 채워요"라는 뜻이에요. 표[1, ]은 첫째 줄 전체예요. 여기서 "O"는 빈 좌석, "X"는 찬 좌석이에요.',
    task: '실행해 보고 줄 수와 칸 수가 어떻게 나왔는지 확인해 보세요.',
    hints: ['seats[1, ]은 첫째 줄 전체예요(쉼표 뒤를 비우면 "모든 칸").', 'nrow()는 줄 수, ncol()은 칸 수예요.', '그대로 실행하면 완료돼요.'],
    starter: 'seats <- matrix(c("O", "X", "O",\n                  "X", "X", "O"), nrow = 2, byrow = TRUE)\ncat(seats[1, ], "\\n")\ncat(seats[2, ], "\\n")\ncat(nrow(seats), "줄", ncol(seats), "칸\\n")',
    solution: 'seats <- matrix(c("O", "X", "O",\n                  "X", "X", "O"), nrow = 2, byrow = TRUE)\ncat(seats[1, ], "\\n")\ncat(seats[2, ], "\\n")\ncat(nrow(seats), "줄", ncol(seats), "칸\\n")',
    cases: [{ stdin: [], expected: 'O X O\nX X O\n2 줄 3 칸' }],
    note: '표[줄, ] — 가로줄 하나 전체 · 표[, 칸] — 세로 칸 하나 전체'
  },
  {
    id: 'r-u9-02', unit: 'u9', kind: 'follow', title: '칸 하나 꺼내기', time: 4,
    lead: '표[줄, 칸]으로 값 하나를 꺼내요. 앞의 줄은 가로줄 번호, 뒤의 칸은 세로 칸 번호예요. 줄 번호도 칸 번호도 1부터 세요.',
    task: '예제를 그대로 실행하고, 70과 95가 어느 줄 어느 칸에 있는지 짚어 보세요.',
    hints: ['scores[2, ]는 둘째 줄 70 60이에요.', 'scores[2, 1]은 그 줄의 첫 칸 70이에요.', '그대로 실행하면 완료돼요.'],
    starter: 'scores <- matrix(c(90, 80,\n                   70, 60,\n                   85, 95), nrow = 3, byrow = TRUE)\ncat(scores[2, 1], "\\n")\ncat(scores[3, 2], "\\n")',
    solution: 'scores <- matrix(c(90, 80,\n                   70, 60,\n                   85, 95), nrow = 3, byrow = TRUE)\ncat(scores[2, 1], "\\n")\ncat(scores[3, 2], "\\n")',
    cases: [{ stdin: [], expected: '70\n95' }],
    note: '표[줄, 칸] — 둘 다 1부터'
  },
  {
    id: 'r-u9-03', unit: 'u9', kind: 'change', title: '줄마다 합계', time: 5,
    lead: 'for (r in 1:nrow(tab))로 줄 번호를 돌며 tab[r, ]로 한 줄씩 꺼내요. 꺼낸 줄은 벡터라서 sum, max를 그대로 쓸 수 있어요.',
    task: '지금은 줄마다 가장 큰 값을 보여 줘요. 한 곳을 고쳐 줄마다 합계가 나오게 하세요.',
    hints: ['고칠 곳은 cat 안의 함수 이름이에요.', '모두 더하는 함수는 sum이에요.', 'cat(sum(tab[r, ]), "\\n")'],
    starter: 'tab <- matrix(1:6, nrow = 2, byrow = TRUE)\nfor (r in 1:nrow(tab)) {\n  cat(max(tab[r, ]), "\\n")\n}',
    solution: 'tab <- matrix(1:6, nrow = 2, byrow = TRUE)\nfor (r in 1:nrow(tab)) {\n  cat(sum(tab[r, ]), "\\n")\n}',
    cases: [{ stdin: [], expected: '6\n15' }],
    note: 'R다운 한 줄: rowSums(tab) — 줄마다 합계'
  },
  {
    id: 'r-u9-04', unit: 'u9', kind: 'blank', title: '세로 칸마다 합계', time: 5,
    lead: 'rowSums(표)는 줄마다, colSums(표)는 세로 칸마다 합계를 한꺼번에 구해 줘요. 반복을 쓰지 않아도 돼요(col은 column, 세로 칸이라는 뜻).',
    task: '빈칸을 채워 세로 칸마다 합계 5, 7, 9가 한 줄에 하나씩 나오게 하세요.',
    hints: ['세로 칸은 영어로 column이에요.', '줄마다 합계는 rowSums, 세로 칸마다는…', 'cat(colSums(tab), sep = "\\n")'],
    starter: 'tab <- matrix(1:6, nrow = 2, byrow = TRUE)\ncat(___(tab), sep = "\\n")',
    solution: 'tab <- matrix(1:6, nrow = 2, byrow = TRUE)\ncat(colSums(tab), sep = "\\n")',
    cases: [{ stdin: [], expected: '5\n7\n9' }],
    note: 'rowSums 줄마다 · colSums 세로 칸마다'
  },
  {
    id: 'r-u9-05', unit: 'u9', kind: 'change', title: '표를 보기 좋게 출력', time: 5,
    lead: 'cat(…, sep = "")는 값 사이에 아무것도 넣지 않아서 1 2 3이 123으로 붙어 버려요. sep에 빈칸을 주면 띄어 써 줘요.',
    task: '한 곳을 고쳐 표가 "1 2 3", "4 5 6"으로 띄어져 나오게 하세요.',
    hints: ['고칠 곳은 sep = "" 예요.', '따옴표 안에 빈칸 하나를 넣어요.', 'cat(tab[r, ], sep = " ")'],
    starter: 'tab <- matrix(1:6, nrow = 2, byrow = TRUE)\nfor (r in 1:nrow(tab)) {\n  cat(tab[r, ], sep = "")\n  cat("\\n")\n}',
    solution: 'tab <- matrix(1:6, nrow = 2, byrow = TRUE)\nfor (r in 1:nrow(tab)) {\n  cat(tab[r, ], sep = " ")\n  cat("\\n")\n}',
    cases: [{ stdin: [], expected: '1 2 3\n4 5 6' }],
    note: 'print(tab)로 찍으면 [1,] [,1] 같은 줄·칸 번호가 함께 나와요.'
  },
  {
    id: 'r-u9-06', unit: 'u9', kind: 'blank', title: '빈 좌석 세기', time: 5,
    lead: '표 == 값 은 칸마다 TRUE/FALSE가 든 표를 만들어요. sum()으로 더하면 TRUE인 칸의 개수가 나와요. "O"가 빈 좌석이에요.',
    task: '빈칸을 채워 "빈 좌석 5개"가 나오게 하세요.',
    hints: ['세고 싶은 것은 빈 좌석 표시예요.', '글자이니 따옴표로 감싸요.', 'count <- sum(seats == "O")'],
    starter: 'seats <- matrix(c("O", "X", "O",\n                  "X", "X", "O",\n                  "O", "O", "X"), nrow = 3, byrow = TRUE)\ncount <- sum(seats == ___)\ncat(paste0("빈 좌석 ", count, "개"), "\\n")',
    solution: 'seats <- matrix(c("O", "X", "O",\n                  "X", "X", "O",\n                  "O", "O", "X"), nrow = 3, byrow = TRUE)\ncount <- sum(seats == "O")\ncat(paste0("빈 좌석 ", count, "개"), "\\n")',
    cases: [{ stdin: [], expected: '빈 좌석 5개' }],
    note: 'sum(표 == 값) — 그 값이 든 칸의 개수'
  },
  {
    id: 'r-u9-07', unit: 'u9', kind: 'write', title: '반별 평균 점수', time: 8,
    lead: '한 줄이 한 반, 한 칸이 학생 한 명인 점수표가 있어요. rowMeans(표)는 줄마다 평균을 한꺼번에 구해 줘요. R은 80.0을 80으로 보여 줘요.',
    task: '반마다 학생 3명의 점수 (80, 90, 70), (60, 75, 90), (100, 80, 90)을 행렬로 담고 "1반 평균 80"처럼 보여 주세요.',
    hints: ['classes <- matrix(c(80, 90, 70, 60, 75, 90, 100, 80, 90), nrow = 3, byrow = TRUE)', 'avg <- rowMeans(classes) 후 for (i in 1:3)', 'classes <- matrix(c(80, 90, 70,\n                    60, 75, 90,\n                    100, 80, 90), nrow = 3, byrow = TRUE)\navg <- rowMeans(classes)\nfor (i in 1:nrow(classes)) {\n  cat(paste0(i, "반 평균 ", round(avg[i], 1)), "\\n")\n}'],
    starter: '# 반별 평균 점수를 보여 주세요\n',
    solution: 'classes <- matrix(c(80, 90, 70,\n                    60, 75, 90,\n                    100, 80, 90), nrow = 3, byrow = TRUE)\navg <- rowMeans(classes)\nfor (i in 1:nrow(classes)) {\n  cat(paste0(i, "반 평균 ", round(avg[i], 1)), "\\n")\n}',
    cases: [{ stdin: [], expected: '1반 평균 80\n2반 평균 75\n3반 평균 90' }],
    note: 'rowMeans 줄마다 평균 · colMeans 세로 칸마다 평균'
  },
  {
    id: 'r-u9-08', unit: 'u9', kind: 'write', title: '가장 큰 값은 몇 줄 몇 칸?', time: 9,
    lead: 'which(표 == max(표), arr.ind = TRUE)는 가장 큰 값이 있는 줄 번호와 칸 번호를 함께 알려 줘요. arr.ind = TRUE는 "줄·칸 번호로 알려 줘요"라는 뜻이에요. 결과도 표라서 [1, 1]이 줄, [1, 2]가 칸이에요.',
    task: '3줄 3칸 표 (3, 8, 1 / 9, 2, 7 / 4, 6, 5)에서 가장 큰 값과 자리를 "가장 큰 값 9: 2줄 1칸"처럼 보여 주세요.',
    hints: ['tab <- matrix(c(3, 8, 1, 9, 2, 7, 4, 6, 5), nrow = 3, byrow = TRUE)', 'pos <- which(tab == max(tab), arr.ind = TRUE) 후 pos[1, 1], pos[1, 2]', 'tab <- matrix(c(3, 8, 1,\n                9, 2, 7,\n                4, 6, 5), nrow = 3, byrow = TRUE)\npos <- which(tab == max(tab), arr.ind = TRUE)\ncat(paste0("가장 큰 값 ", max(tab), ": ", pos[1, 1], "줄 ", pos[1, 2], "칸"), "\\n")'],
    starter: '# 표에서 가장 큰 값과 그 자리를 찾아보세요\n',
    solution: 'tab <- matrix(c(3, 8, 1,\n                9, 2, 7,\n                4, 6, 5), nrow = 3, byrow = TRUE)\npos <- which(tab == max(tab), arr.ind = TRUE)\ncat(paste0("가장 큰 값 ", max(tab), ": ", pos[1, 1], "줄 ", pos[1, 2], "칸"), "\\n")',
    cases: [{ stdin: [], expected: '가장 큰 값 9: 2줄 1칸' }],
    note: '두 겹 for로 줄과 칸을 모두 돌며 찾아도 같은 답이 나와요.'
  },

  // ---------- 10단원 찾기와 줄 세우기 ----------
  {
    id: 'r-u10-01', unit: 'u10', kind: 'read', title: '목록에서 이름 찾기', time: 4,
    lead: '값 %in% 벡터 는 그 값이 벡터에 있으면 TRUE, 없으면 FALSE예요. if 와 함께 "있으면"을 쉽게 쓸 수 있어요.',
    task: '실행해 보고, 하늘이 왜 FALSE인지 확인해 보세요.',
    hints: ['"민수" %in% friends 는 TRUE예요.', 'friends에 "하늘"은 없어요.', '그대로 실행하면 완료돼요.'],
    starter: 'friends <- c("지민", "민수", "서연")\ncat("민수" %in% friends, "\\n")\ncat("하늘" %in% friends, "\\n")',
    solution: 'friends <- c("지민", "민수", "서연")\ncat("민수" %in% friends, "\\n")\ncat("하늘" %in% friends, "\\n")',
    cases: [{ stdin: [], expected: 'TRUE\nFALSE' }],
    note: '값 %in% 벡터 → TRUE / FALSE'
  },
  {
    id: 'r-u10-02', unit: 'u10', kind: 'follow', title: '몇 번째에 있나', time: 4,
    lead: 'which(벡터 == 값)은 그 값이 있는 칸 번호를 알려 줘요. R은 1부터 세니까 사람이 세는 번호와 같아요.',
    task: '예제를 그대로 실행해 보세요.',
    hints: ['fruits == "귤" 은 FALSE FALSE TRUE FALSE 예요.', 'which()는 TRUE인 칸 번호 3을 돌려줘요.', '그대로 실행하면 완료돼요.'],
    starter: 'fruits <- c("사과", "배", "귤", "포도")\ncat(which(fruits == "귤"), "번째\\n")',
    solution: 'fruits <- c("사과", "배", "귤", "포도")\ncat(which(fruits == "귤"), "번째\\n")',
    cases: [{ stdin: [], expected: '3 번째' }],
    note: 'which(TRUE/FALSE 벡터) — TRUE인 칸 번호들'
  },
  {
    id: 'r-u10-03', unit: 'u10', kind: 'change', title: '조건에 맞는 것만 고르기', time: 5,
    lead: '벡터[조건]은 조건이 TRUE인 칸만 골라 줘요. prices[prices < 1000]은 1000보다 싼 것만 남겨요. 반복 없이 한 줄이에요.',
    task: '지금은 1000원보다 싼 것만 골라요. 한 곳을 고쳐 3000원 이하인 것을 모두 고르세요.',
    hints: ['고칠 곳은 대괄호 안의 조건이에요.', '"이하"는 같은 것도 들어가요. 기호는 <= 예요.', 'cheap <- prices[prices <= 3000]'],
    starter: 'prices <- c(1200, 5000, 800, 3000, 450)\ncheap <- prices[prices < 1000]\ncat(cheap, "\\n")',
    solution: 'prices <- c(1200, 5000, 800, 3000, 450)\ncheap <- prices[prices <= 3000]\ncat(cheap, "\\n")',
    cases: [{ stdin: [], expected: '1200 800 3000 450' }],
    note: '벡터[조건] — 골라내기'
  },
  {
    id: 'r-u10-04', unit: 'u10', kind: 'blank', title: '가장 작은 값의 자리', time: 6,
    lead: '가장 작은 값의 자리를 찾을 때는 "지금까지 가장 작은 자리" pos를 1로 두고, 더 작은 값을 만나면 pos를 바꿔요. (R에는 which.min()이라는 함수도 있어요.)',
    task: '빈칸을 채워 "가장 작은 값 1, 자리 4"가 나오게 하세요.',
    hints: ['지금 칸이 지금까지의 최소보다 "작으면" 바꿔요.', '"작다"를 나타내는 기호예요.', 'if (nums[i] < nums[pos]) {'],
    starter: 'nums <- c(7, 3, 9, 1, 5)\npos <- 1\nfor (i in 1:length(nums)) {\n  if (nums[i] ___ nums[pos]) {\n    pos <- i\n  }\n}\ncat(paste0("가장 작은 값 ", nums[pos], ", 자리 ", pos), "\\n")',
    solution: 'nums <- c(7, 3, 9, 1, 5)\npos <- 1\nfor (i in 1:length(nums)) {\n  if (nums[i] < nums[pos]) {\n    pos <- i\n  }\n}\ncat(paste0("가장 작은 값 ", nums[pos], ", 자리 ", pos), "\\n")',
    cases: [{ stdin: [], expected: '가장 작은 값 1, 자리 4' }],
    note: '값 대신 자리를 기억하면 값도 자리도 알 수 있어요.'
  },
  {
    id: 'r-u10-05', unit: 'u10', kind: 'change', title: '두 값 맞바꾸기', time: 5,
    lead: 'a <- b 를 하면 a에 있던 값은 사라져요. 그래서 b <- a 를 해도 원래 a 값이 돌아오지 않아요. 맞바꾸려면 a 값을 임시 상자 tmp에 먼저 옮겨 두고, 마지막에 tmp에서 꺼내요.',
    task: '지금은 7 7이 나와요. a <- b 줄 바로 위에 tmp <- a 를 넣고, 마지막 b <- a 를 b <- tmp 로 고쳐 "7 3"이 나오게 하세요.',
    hints: ['a <- b 보다 먼저 tmp <- a 로 3을 보관해요.', '마지막 줄은 보관해 둔 tmp를 b에 넣어요.', 'a <- 3\nb <- 7\ntmp <- a\na <- b\nb <- tmp\ncat(a, b, "\\n")'],
    starter: 'a <- 3\nb <- 7\na <- b\nb <- a\ncat(a, b, "\\n")',
    solution: 'a <- 3\nb <- 7\ntmp <- a\na <- b\nb <- tmp\ncat(a, b, "\\n")',
    cases: [{ stdin: [], expected: '7 3' }],
    note: '임시 상자로 맞바꾸기 — 정렬할 때 많이 써요.'
  },
  {
    id: 'r-u10-06', unit: 'u10', kind: 'blank', title: '거품 정렬', time: 8,
    lead: '거품 정렬(버블 정렬)은 이웃한 두 수를 견주어 앞이 더 크면 맞바꾸는 일을 되풀이해요. 한 바퀴 돌 때마다 가장 큰 수가 거품처럼 맨 뒤로 올라가요.',
    task: '빈칸을 채워 5 2 4 1 3이 1 2 3 4 5로 정렬되게 하세요.',
    hints: ['맞바꾸기의 마지막 단계예요.', '임시 상자에 보관해 둔 값을 넣어요.', 'nums[j + 1] <- tmp'],
    starter: 'nums <- c(5, 2, 4, 1, 3)\nn <- length(nums)\nfor (i in 1:(n - 1)) {\n  for (j in 1:(n - i)) {\n    if (nums[j] > nums[j + 1]) {\n      tmp <- nums[j]\n      nums[j] <- nums[j + 1]\n      nums[j + 1] <- ___\n    }\n  }\n}\ncat(nums, "\\n")',
    solution: 'nums <- c(5, 2, 4, 1, 3)\nn <- length(nums)\nfor (i in 1:(n - 1)) {\n  for (j in 1:(n - i)) {\n    if (nums[j] > nums[j + 1]) {\n      tmp <- nums[j]\n      nums[j] <- nums[j + 1]\n      nums[j + 1] <- tmp\n    }\n  }\n}\ncat(nums, "\\n")',
    cases: [{ stdin: [], expected: '1 2 3 4 5' }],
    note: '한 줄씩 보기로 수가 자리를 바꾸는 모습을 봐 보세요.'
  },
  {
    id: 'r-u10-07', unit: 'u10', kind: 'write', title: '선택 정렬', time: 10,
    lead: '선택 정렬은 남은 수 가운데 가장 작은 것을 골라 맨 앞과 맞바꾸는 일을 되풀이해요. 앞에서 배운 "가장 작은 값의 자리"와 "맞바꾸기"를 합친 거예요. sort()는 쓰지 말고 직접 짜 보세요. 조심할 점이 하나 있어요. n이 1이면 1:(n - 1)은 1:0이 되어, 1과 0으로 두 번이나 돌아 버려요. 그래서 바깥 반복은 seq_len(n - 1)로 써요. seq_len(0)은 한 번도 돌지 않아요.',
    task: '첫 줄에 개수, 그다음 줄부터 수를 입력받아 작은 수부터 한 줄에 띄어 써서 보여 주세요. 5, 4, 1, 3, 9, 2를 넣으면 "1 2 3 4 9"예요.',
    hints: ['for (i in seq_len(n - 1)) 마다 pos <- i 로 두고, j를 (i + 1):n 으로 돌며 더 작은 자리를 찾아요.', '찾은 뒤 tmp <- nums[i]; nums[i] <- nums[pos]; nums[pos] <- tmp', 'n <- as.numeric(readline())\nnums <- c()\nfor (k in 1:n) {\n  nums <- c(nums, as.numeric(readline()))\n}\nfor (i in seq_len(n - 1)) {\n  pos <- i\n  for (j in (i + 1):n) {\n    if (nums[j] < nums[pos]) {\n      pos <- j\n    }\n  }\n  tmp <- nums[i]\n  nums[i] <- nums[pos]\n  nums[pos] <- tmp\n}\ncat(nums, "\\n")'],
    starter: '# 선택 정렬을 직접 짜 보세요\n',
    solution: 'n <- as.numeric(readline())\nnums <- c()\nfor (k in 1:n) {\n  nums <- c(nums, as.numeric(readline()))\n}\nfor (i in seq_len(n - 1)) {\n  pos <- i\n  for (j in (i + 1):n) {\n    if (nums[j] < nums[pos]) {\n      pos <- j\n    }\n  }\n  tmp <- nums[i]\n  nums[i] <- nums[pos]\n  nums[pos] <- tmp\n}\ncat(nums, "\\n")',
    cases: [{ stdin: ['5', '4', '1', '3', '9', '2'], expected: '1 2 3 4 9' }, { stdin: ['3', '10', '-2', '7'], expected: '-2 7 10' }, { stdin: ['1', '5'], expected: '5' }],
    note: '가장 작은 것 고르기 + 맞바꾸기 = 선택 정렬'
  },
  {
    id: 'r-u10-08', unit: 'u10', kind: 'write', title: '점수 순위표 만들기', time: 10,
    lead: 'order(점수, decreasing = TRUE)는 점수가 큰 순서대로 "몇 번째 칸인지"를 알려 줘요. 이 순서로 이름 벡터와 점수 벡터를 함께 꺼내면 순위표가 돼요. 이번에는 R에 들어 있는 정렬을 써요.',
    task: '첫 줄에 학생 수, 그다음에는 학생마다 이름 한 줄, 점수 한 줄을 입력받아 점수가 높은 순서로 "1등 민수 95"처럼 보여 주세요.',
    hints: ['students, scores 두 벡터에 모아요.', 'idx <- order(scores, decreasing = TRUE) 후 for (k in 1:n) 에서 students[idx[k]], scores[idx[k]]', 'n <- as.numeric(readline())\nstudents <- c()\nscores <- c()\nfor (i in 1:n) {\n  students <- c(students, readline())\n  scores <- c(scores, as.numeric(readline()))\n}\nidx <- order(scores, decreasing = TRUE)\nfor (k in 1:n) {\n  cat(paste0(k, "등 ", students[idx[k]], " ", scores[idx[k]]), "\\n")\n}'],
    starter: '# 점수 순위표를 만들어 보세요\n',
    solution: 'n <- as.numeric(readline())\nstudents <- c()\nscores <- c()\nfor (i in 1:n) {\n  students <- c(students, readline())\n  scores <- c(scores, as.numeric(readline()))\n}\nidx <- order(scores, decreasing = TRUE)\nfor (k in 1:n) {\n  cat(paste0(k, "등 ", students[idx[k]], " ", scores[idx[k]]), "\\n")\n}',
    cases: [{ stdin: ['3', '지민', '82', '민수', '95', '서연', '77'], expected: '1등 민수 95\n2등 지민 82\n3등 서연 77' }, { stdin: ['2', '하늘', '60', '바다', '100'], expected: '1등 바다 100\n2등 하늘 60' }],
    note: 'sort(벡터)는 값을, order(벡터)는 칸 번호를 줄 세워 줘요.'
  },

  // ---------- 11단원 이름표 자료(이름 붙은 리스트) ----------
  {
    id: 'r-u11-01', unit: 'u11', kind: 'read', title: '이름표 붙여 담기', time: 4,
    lead: 'list("이름표" = 값, …)로 값마다 이름표를 붙여 담을 수 있어요. names()는 이름표들을, length()는 몇 개인지 알려 줘요. 벡터는 1, 2, 3 칸 번호로 찾지만, 이름 붙은 리스트는 이름표로 찾아요.',
    task: '실행해 보고 이름표와 개수가 어떻게 나오는지 확인해 보세요.',
    hints: ['"사과" = 1200 은 "사과라는 이름표에 1200"이에요.', 'names(prices)는 이름표 벡터예요.', '그대로 실행하면 완료돼요.'],
    starter: 'prices <- list("사과" = 1200, "배" = 3000)\ncat(names(prices), "\\n")\ncat(length(prices), "\\n")',
    solution: 'prices <- list("사과" = 1200, "배" = 3000)\ncat(names(prices), "\\n")\ncat(length(prices), "\\n")',
    cases: [{ stdin: [], expected: '사과 배\n2' }],
    note: 'list("이름표" = 값) — 이름 붙은 리스트 만들기'
  },
  {
    id: 'r-u11-02', unit: 'u11', kind: 'follow', title: '이름으로 꺼내기', time: 4,
    lead: '리스트[["이름표"]]로 값을 꺼내요. 대괄호가 두 겹이에요. 이름표가 있는지는 "이름표" %in% names(리스트)로 물어요.',
    task: '예제를 그대로 실행해 보세요.',
    hints: ['ages[["민수"]]는 17이에요.', '"서연"이라는 이름표는 없어요.', '그대로 실행하면 완료돼요.'],
    starter: 'ages <- list("지민" = 15, "민수" = 17)\ncat(ages[["민수"]], "\\n")\ncat("서연" %in% names(ages), "\\n")',
    solution: 'ages <- list("지민" = 15, "민수" = 17)\ncat(ages[["민수"]], "\\n")\ncat("서연" %in% names(ages), "\\n")',
    cases: [{ stdin: [], expected: '17\nFALSE' }],
    note: '리스트[["이름표"]] — 꺼내기 · 이름표가 영어 낱말이면 리스트$이름표 로도 꺼낼 수 있어요(예: s$name).'
  },
  {
    id: 'r-u11-03', unit: 'u11', kind: 'change', title: '값 고치기', time: 5,
    lead: '리스트[["이름표"]] <- 새 값 으로 값을 바꿔요. 지금 값에서 빼거나 더하려면 오른쪽에 지금 값을 써요.',
    task: '연필이 3개 팔렸는데 코드는 3개를 더하고 있어요. 한 곳을 고쳐 연필이 7개가 되게 하세요.',
    hints: ['고칠 곳은 + 3 부분이에요.', '팔렸으니 빼야 해요.', 'stock[["연필"]] <- stock[["연필"]] - 3'],
    starter: 'stock <- list("연필" = 10, "지우개" = 5)\nstock[["연필"]] <- stock[["연필"]] + 3\nfor (k in names(stock)) {\n  cat(k, stock[[k]], "\\n")\n}',
    solution: 'stock <- list("연필" = 10, "지우개" = 5)\nstock[["연필"]] <- stock[["연필"]] - 3\nfor (k in names(stock)) {\n  cat(k, stock[[k]], "\\n")\n}',
    cases: [{ stdin: [], expected: '연필 7\n지우개 5' }],
    note: '리스트[["이름표"]] <- 새 값'
  },
  {
    id: 'r-u11-04', unit: 'u11', kind: 'blank', title: '새 이름표 더하기', time: 5,
    lead: '없는 이름표에 값을 넣으면 새 이름표가 뒤에 생겨요. 따로 함수를 부를 필요가 없어요.',
    task: '빈칸을 채워 메뉴에 라면 4000원을 더하세요.',
    hints: ['빈칸에는 새 이름표가 들어가요.', '글자라서 따옴표로 감싸요.', 'menu[["라면"]] <- 4000'],
    starter: 'menu <- list("김밥" = 3000)\nmenu[[___]] <- 4000\nfor (k in names(menu)) {\n  cat(k, menu[[k]], "\\n")\n}',
    solution: 'menu <- list("김밥" = 3000)\nmenu[["라면"]] <- 4000\nfor (k in names(menu)) {\n  cat(k, menu[[k]], "\\n")\n}',
    cases: [{ stdin: [], expected: '김밥 3000\n라면 4000' }],
    note: '리스트[["새 이름표"]] <- 값 → 더하기'
  },
  {
    id: 'r-u11-05', unit: 'u11', kind: 'change', title: '모든 이름표 훑기', time: 5,
    lead: 'for (k in names(리스트))는 이름표를 하나씩 꺼내 줘요. 값까지 보려면 리스트[[k]]로 꺼내요.',
    task: '지금은 과목 이름만 나와요. 한 곳을 고쳐 "국어 90"처럼 이름표와 값이 함께 나오게 하세요.',
    hints: ['고칠 곳은 cat 줄이에요.', '값은 scores[[k]] 로 꺼내요.', 'cat(k, scores[[k]], "\\n")'],
    starter: 'scores <- list("국어" = 90, "수학" = 85)\nfor (k in names(scores)) {\n  cat(k, "\\n")\n}',
    solution: 'scores <- list("국어" = 90, "수학" = 85)\nfor (k in names(scores)) {\n  cat(k, scores[[k]], "\\n")\n}',
    cases: [{ stdin: [], expected: '국어 90\n수학 85' }],
    note: 'for (k in names(리스트)) — 이름표 하나씩'
  },
  {
    id: 'r-u11-06', unit: 'u11', kind: 'blank', title: '단어마다 몇 번 나왔나', time: 7,
    lead: 'strsplit(글자, " ")[[1]]은 빈칸을 기준으로 잘라 벡터로 만들어 줘요. 리스트에 없는 이름표를 꺼내면 NULL(비어 있음)이 나와서, is.null()로 "처음 나온 단어인지" 알 수 있어요. 처음이면 0에서 시작해요.',
    task: '빈칸을 채워 단어마다 몇 번 나왔는지 세어 보세요.',
    hints: ['코드는 ① 단어를 자르고 ② 처음 나온 단어면 0을 넣고 ③ 1을 더하는 순서예요. 처음 나온 단어는 몇 번에서 시작할까요?', '아직 한 번도 안 셌으니 0이에요.', 'count[[w]] <- 0'],
    starter: 'words <- strsplit("사과 배 사과 귤 배 사과", " ")[[1]]\ncount <- list()\nfor (w in words) {\n  if (is.null(count[[w]])) {\n    count[[w]] <- ___\n  }\n  count[[w]] <- count[[w]] + 1\n}\nfor (k in names(count)) {\n  cat(k, count[[k]], "\\n")\n}',
    solution: 'words <- strsplit("사과 배 사과 귤 배 사과", " ")[[1]]\ncount <- list()\nfor (w in words) {\n  if (is.null(count[[w]])) {\n    count[[w]] <- 0\n  }\n  count[[w]] <- count[[w]] + 1\n}\nfor (k in names(count)) {\n  cat(k, count[[k]], "\\n")\n}',
    cases: [{ stdin: [], expected: '사과 3\n배 2\n귤 1' }],
    note: 'R다운 한 줄: table(words) 도 단어마다 개수를 세어 줘요.'
  },
  {
    id: 'r-u11-07', unit: 'u11', kind: 'write', title: '학생 기록 하나 묶기', time: 7,
    lead: '한 사람의 여러 정보를 리스트 하나에 묶으면 "이름", "나이"처럼 뜻이 분명한 이름표로 꺼낼 수 있어요.',
    task: '이름, 나이, 점수를 차례로 입력받아 리스트에 묶은 뒤 "이름: 지민"처럼 세 줄로 보여 주세요.',
    hints: ['student <- list("이름" = readline(), "나이" = as.numeric(readline()), "점수" = as.numeric(readline()))', 'for (k in names(student)) 로 하나씩 꺼내요.', 'student <- list("이름" = readline(), "나이" = as.numeric(readline()), "점수" = as.numeric(readline()))\nfor (k in names(student)) {\n  cat(paste0(k, ": ", student[[k]]), "\\n")\n}'],
    starter: '# 학생 한 명의 기록을 리스트에 묶어 보세요\n',
    solution: 'student <- list("이름" = readline(), "나이" = as.numeric(readline()), "점수" = as.numeric(readline()))\nfor (k in names(student)) {\n  cat(paste0(k, ": ", student[[k]]), "\\n")\n}',
    cases: [{ stdin: ['지민', '15', '90'], expected: '이름: 지민\n나이: 15\n점수: 90' }, { stdin: ['민수', '17', '75'], expected: '이름: 민수\n나이: 17\n점수: 75' }],
    note: '리스트에는 글자와 수를 함께 담을 수 있어요(벡터는 한 종류만).'
  },
  {
    id: 'r-u11-08', unit: 'u11', kind: 'write', title: '기록 여러 개 다루기', time: 9,
    lead: '리스트 안에 리스트를 여러 개 담으면 학생 명단처럼 쓸 수 있어요. students[[i]]로 한 명을 꺼내고, 그 안에서 [["이름"]]으로 정보를 꺼내요.',
    task: '첫 줄에 학생 수, 그다음 학생마다 이름과 점수를 입력받아요. 입력을 받아 명단에 담는 부분은 처음 코드에 만들어 두었어요. 80점 이상인 학생 이름을 차례로 보여 주고, 마지막에 "합격 2명"처럼 보여 주세요.',
    hints: ['처음 코드에서 students[[i]] <- list("이름" = name, "점수" = score) 로 한 명씩 모아 두었어요. 이제 명단을 훑으면 돼요.', 'for (s in students) 안에서 s[["점수"]] >= 80 이면 이름을 출력하고 세요.', 'n <- as.numeric(readline())\nstudents <- list()\nfor (i in 1:n) {\n  name <- readline()\n  score <- as.numeric(readline())\n  students[[i]] <- list("이름" = name, "점수" = score)\n}\npassed <- 0\nfor (s in students) {\n  if (s[["점수"]] >= 80) {\n    cat(s[["이름"]], "\\n")\n    passed <- passed + 1\n  }\n}\ncat(paste0("합격 ", passed, "명"), "\\n")'],
    starter: 'n <- as.numeric(readline())\nstudents <- list()\nfor (i in 1:n) {\n  name <- readline()\n  score <- as.numeric(readline())\n  students[[i]] <- list("이름" = name, "점수" = score)\n}\n# ① 합격한 사람 수 passed 를 0으로 두세요\n# ② for (s in students) 로 한 명씩 보며, s[["점수"]] 가 80 이상이면 이름을 찍고 passed 를 1 늘려요\n# ③ 마지막에 "합격 2명"처럼 보여 주세요\n',
    solution: 'n <- as.numeric(readline())\nstudents <- list()\nfor (i in 1:n) {\n  name <- readline()\n  score <- as.numeric(readline())\n  students[[i]] <- list("이름" = name, "점수" = score)\n}\npassed <- 0\nfor (s in students) {\n  if (s[["점수"]] >= 80) {\n    cat(s[["이름"]], "\\n")\n    passed <- passed + 1\n  }\n}\ncat(paste0("합격 ", passed, "명"), "\\n")',
    cases: [{ stdin: ['3', '지민', '90', '민수', '75', '서연', '82'], expected: '지민\n서연\n합격 2명' }, { stdin: ['2', '하늘', '60', '바다', '70'], expected: '합격 0명' }],
    note: '리스트가 든 리스트 = 기록 명단'
  },

  // ---------- 프로젝트 2 용돈 기록장 ----------
  {
    id: 'r-p-04', unit: 'p', kind: 'write', title: '용돈 기록장 ① 들어온 돈·나간 돈 입력받기', time: 10,
    lead: '두 번째 프로젝트는 용돈 기록장이에요. 1단계에서는 돈 기록을 입력받아요. 들어온 돈은 양수(10000), 나간 돈은 음수(-3000)로 적어요.',
    task: '첫 줄에 기록 수, 그다음 줄부터 금액을 입력받아 들어온 돈과 나간 돈의 합을 보여 주세요. 4, 10000, -3000, -1500, 2000이면 이렇게 나와요.\n들어온 돈 12000원\n나간 돈 4500원',
    hints: ['income <- 0, spend <- 0 으로 시작해요.', '금액이 0보다 크면 income에 더하고, 아니면 spend에 -금액을 더해요.', 'n <- as.numeric(readline())\nincome <- 0\nspend <- 0\nfor (i in 1:n) {\n  money <- as.numeric(readline())\n  if (money > 0) {\n    income <- income + money\n  } else {\n    spend <- spend - money\n  }\n}\ncat(paste0("들어온 돈 ", income, "원"), "\\n")\ncat(paste0("나간 돈 ", spend, "원"), "\\n")'],
    starter: '# 용돈 기록장 1단계: 들어온 돈과 나간 돈을 나눠 더해 보세요\n',
    solution: 'n <- as.numeric(readline())\nincome <- 0\nspend <- 0\nfor (i in 1:n) {\n  money <- as.numeric(readline())\n  if (money > 0) {\n    income <- income + money\n  } else {\n    spend <- spend - money\n  }\n}\ncat(paste0("들어온 돈 ", income, "원"), "\\n")\ncat(paste0("나간 돈 ", spend, "원"), "\\n")',
    cases: [{ stdin: ['4', '10000', '-3000', '-1500', '2000'], expected: '들어온 돈 12000원\n나간 돈 4500원' }, { stdin: ['2', '-500', '-700'], expected: '들어온 돈 0원\n나간 돈 1200원' }],
    note: '- 음수 = 양수(빼기 빼기는 더하기)'
  },
  {
    id: 'r-p-05', unit: 'p', kind: 'write', title: '용돈 기록장 ② 남은 돈과 가장 큰 지출', time: 10,
    lead: '2단계에서는 1단계에 이어 남은 돈과 가장 크게 쓴 금액을 더해요. 한 번도 안 썼으면 "없음"이라고 보여 줘요.',
    task: '1단계 두 줄 뒤에 "남은 돈 7500원", "가장 큰 지출 3000원"을 보여 주세요. 지출이 없으면 "가장 큰 지출 없음"이에요.',
    hints: ['남은 돈은 income - spend 예요.', 'biggest <- 0 으로 두고, 나간 돈이 biggest보다 크면 바꿔요.', 'if (biggest > 0) {\n  cat(paste0("가장 큰 지출 ", biggest, "원"), "\\n")\n} else {\n  cat("가장 큰 지출 없음\\n")\n}'],
    starter: 'n <- as.numeric(readline())\nincome <- 0\nspend <- 0\nfor (i in 1:n) {\n  money <- as.numeric(readline())\n  if (money > 0) {\n    income <- income + money\n  } else {\n    spend <- spend - money\n  }\n}\ncat(paste0("들어온 돈 ", income, "원"), "\\n")\ncat(paste0("나간 돈 ", spend, "원"), "\\n")\n\n# 2단계: 남은 돈과 가장 큰 지출을 더해 보세요\n',
    solution: 'n <- as.numeric(readline())\nincome <- 0\nspend <- 0\nbiggest <- 0\nfor (i in 1:n) {\n  money <- as.numeric(readline())\n  if (money > 0) {\n    income <- income + money\n  } else {\n    spend <- spend - money\n    if (-money > biggest) {\n      biggest <- -money\n    }\n  }\n}\ncat(paste0("들어온 돈 ", income, "원"), "\\n")\ncat(paste0("나간 돈 ", spend, "원"), "\\n")\ncat(paste0("남은 돈 ", income - spend, "원"), "\\n")\nif (biggest > 0) {\n  cat(paste0("가장 큰 지출 ", biggest, "원"), "\\n")\n} else {\n  cat("가장 큰 지출 없음\\n")\n}',
    cases: [{ stdin: ['4', '10000', '-3000', '-1500', '2000'], expected: '들어온 돈 12000원\n나간 돈 4500원\n남은 돈 7500원\n가장 큰 지출 3000원' }, { stdin: ['3', '5000', '1000', '2000'], expected: '들어온 돈 8000원\n나간 돈 0원\n남은 돈 8000원\n가장 큰 지출 없음' }],
    note: '"없을 수도 있는 값"은 따로 알려 줘요.'
  },
  {
    id: 'r-p-06', unit: 'p', kind: 'write', title: '용돈 기록장 ③ 항목별 합계 보고서', time: 12,
    lead: '마지막 3단계예요. 이번에는 쓴 돈마다 항목(간식, 교통…)을 함께 적어요. 이름 붙은 리스트에 항목별로 더해 두면 보고서를 만들 수 있어요. 리스트는 처음 넣은 차례대로 꺼내져요.',
    task: '첫 줄에 기록 수, 그다음 기록마다 항목 한 줄, 금액 한 줄을 입력받아 아래 모양으로 보여 주세요.\n=== 지출 보고서 ===\n간식 3500원\n교통 1250원\n책 9000원\n합계 13750원',
    hints: ['total <- list() 에서 is.null(total[[item]]) 이면 0으로 시작한 뒤 더해요.', 'for (item in names(total)) 로 줄마다 출력하고, 합계는 sum(unlist(total))', 'n <- as.numeric(readline())\ntotal <- list()\nfor (i in 1:n) {\n  item <- readline()\n  money <- as.numeric(readline())\n  if (is.null(total[[item]])) {\n    total[[item]] <- 0\n  }\n  total[[item]] <- total[[item]] + money\n}\ncat("=== 지출 보고서 ===\\n")\nfor (item in names(total)) {\n  cat(paste0(item, " ", total[[item]], "원"), "\\n")\n}\ncat(paste0("합계 ", sum(unlist(total)), "원"), "\\n")'],
    starter: '# 용돈 기록장 3단계: 항목별 합계 보고서를 만들어 보세요\n',
    solution: 'n <- as.numeric(readline())\ntotal <- list()\nfor (i in 1:n) {\n  item <- readline()\n  money <- as.numeric(readline())\n  if (is.null(total[[item]])) {\n    total[[item]] <- 0\n  }\n  total[[item]] <- total[[item]] + money\n}\ncat("=== 지출 보고서 ===\\n")\nfor (item in names(total)) {\n  cat(paste0(item, " ", total[[item]], "원"), "\\n")\n}\ncat(paste0("합계 ", sum(unlist(total)), "원"), "\\n")',
    cases: [{ stdin: ['4', '간식', '1500', '교통', '1250', '간식', '2000', '책', '9000'], expected: '=== 지출 보고서 ===\n간식 3500원\n교통 1250원\n책 9000원\n합계 13750원' }, { stdin: ['1', '교통', '1250'], expected: '=== 지출 보고서 ===\n교통 1250원\n합계 1250원' }],
    note: 'unlist(리스트) — 값만 모아 벡터로'
  },

  // ---------- 프로젝트 3 단어 퀴즈 ----------
  {
    id: 'r-p-07', unit: 'p', kind: 'write', title: '단어 퀴즈 ① 단어장 만들기', time: 8,
    lead: '세 번째 프로젝트는 영어 단어 퀴즈예요. 1단계에서는 영어 단어를 이름표로, 뜻을 값으로 하는 이름 붙은 리스트로 단어장을 만들어요.',
    task: 'apple-사과, book-책, cat-고양이를 리스트에 담고, 아래처럼 보여 주세요.\n단어 3개\napple - 사과\nbook - 책\ncat - 고양이',
    hints: ['words <- list("apple" = "사과", "book" = "책", "cat" = "고양이")', '개수는 length(words), 줄마다 for (eng in names(words))', 'words <- list("apple" = "사과", "book" = "책", "cat" = "고양이")\ncat(paste0("단어 ", length(words), "개"), "\\n")\nfor (eng in names(words)) {\n  cat(eng, "-", words[[eng]], "\\n")\n}'],
    starter: '# 단어 퀴즈 1단계: 단어장을 만들어 보세요\n',
    solution: 'words <- list("apple" = "사과", "book" = "책", "cat" = "고양이")\ncat(paste0("단어 ", length(words), "개"), "\\n")\nfor (eng in names(words)) {\n  cat(eng, "-", words[[eng]], "\\n")\n}',
    cases: [{ stdin: [], expected: '단어 3개\napple - 사과\nbook - 책\ncat - 고양이' }],
    note: '이름표 = 문제, 값 = 정답'
  },
  {
    id: 'r-p-08', unit: 'p', kind: 'write', title: '단어 퀴즈 ② 문제 내고 답 입력받기', time: 10,
    lead: '2단계에서는 단어마다 "apple의 뜻은?"이라고 묻고 답을 입력받아요. 맞으면 "정답!", 틀리면 "땡! 정답은 사과"라고 알려 줘요.',
    task: '같은 단어장으로 퀴즈를 내세요. 답이 사과, 책, 강아지면 이렇게 나와요.\napple의 뜻은?\n정답!\nbook의 뜻은?\n정답!\ncat의 뜻은?\n땡! 정답은 고양이',
    hints: ['for (eng in names(words)) 마다 질문을 출력하고 answer <- readline()', 'answer == words[[eng]] 이면 "정답!", 아니면 paste0("땡! 정답은 ", words[[eng]])', 'words <- list("apple" = "사과", "book" = "책", "cat" = "고양이")\nfor (eng in names(words)) {\n  cat(paste0(eng, "의 뜻은?"), "\\n")\n  answer <- readline()\n  if (answer == words[[eng]]) {\n    cat("정답!\\n")\n  } else {\n    cat(paste0("땡! 정답은 ", words[[eng]]), "\\n")\n  }\n}'],
    starter: 'words <- list("apple" = "사과", "book" = "책", "cat" = "고양이")\n\n# 단어 퀴즈 2단계: 문제를 내고 답을 입력받아 보세요\n',
    solution: 'words <- list("apple" = "사과", "book" = "책", "cat" = "고양이")\nfor (eng in names(words)) {\n  cat(paste0(eng, "의 뜻은?"), "\\n")\n  answer <- readline()\n  if (answer == words[[eng]]) {\n    cat("정답!\\n")\n  } else {\n    cat(paste0("땡! 정답은 ", words[[eng]]), "\\n")\n  }\n}',
    cases: [{ stdin: ['사과', '책', '강아지'], expected: 'apple의 뜻은?\n정답!\nbook의 뜻은?\n정답!\ncat의 뜻은?\n땡! 정답은 고양이' }, { stdin: ['배', '공책', '고양이'], expected: 'apple의 뜻은?\n땡! 정답은 사과\nbook의 뜻은?\n땡! 정답은 책\ncat의 뜻은?\n정답!' }],
    note: '입력칸에 답을 한 줄에 하나씩 미리 적어 두고 실행해요.'
  },
  {
    id: 'r-p-09', unit: 'p', kind: 'write', title: '단어 퀴즈 ③ 점수와 틀린 단어 보여 주기', time: 12,
    lead: '마지막 3단계예요. 맞힌 개수를 세고, 틀린 단어를 벡터에 모아 마지막에 보여 줘요. paste(벡터, collapse = ", ")는 벡터의 글자들을 쉼표로 이어 한 줄로 만들어요.',
    task: '2단계 퀴즈 뒤에 "점수 2/3"과 "틀린 단어: cat"을 보여 주세요. 모두 맞히면 "틀린 단어 없음"이에요.',
    hints: ['score <- 0, wrong <- c() 로 시작해요. 맞으면 score를 늘리고, 틀리면 wrong <- c(wrong, eng)', '끝나고 cat(paste0("점수 ", score, "/", length(words)), "\\n")', 'if (length(wrong) > 0) {\n  cat(paste0("틀린 단어: ", paste(wrong, collapse = ", ")), "\\n")\n} else {\n  cat("틀린 단어 없음\\n")\n}'],
    starter: 'words <- list("apple" = "사과", "book" = "책", "cat" = "고양이")\nfor (eng in names(words)) {\n  cat(paste0(eng, "의 뜻은?"), "\\n")\n  answer <- readline()\n  if (answer == words[[eng]]) {\n    cat("정답!\\n")\n  } else {\n    cat(paste0("땡! 정답은 ", words[[eng]]), "\\n")\n  }\n}\n\n# 단어 퀴즈 3단계: 점수와 틀린 단어를 보여 주세요\n',
    solution: 'words <- list("apple" = "사과", "book" = "책", "cat" = "고양이")\nscore <- 0\nwrong <- c()\nfor (eng in names(words)) {\n  cat(paste0(eng, "의 뜻은?"), "\\n")\n  answer <- readline()\n  if (answer == words[[eng]]) {\n    cat("정답!\\n")\n    score <- score + 1\n  } else {\n    cat(paste0("땡! 정답은 ", words[[eng]]), "\\n")\n    wrong <- c(wrong, eng)\n  }\n}\ncat(paste0("점수 ", score, "/", length(words)), "\\n")\nif (length(wrong) > 0) {\n  cat(paste0("틀린 단어: ", paste(wrong, collapse = ", ")), "\\n")\n} else {\n  cat("틀린 단어 없음\\n")\n}',
    cases: [{ stdin: ['사과', '책', '강아지'], expected: 'apple의 뜻은?\n정답!\nbook의 뜻은?\n정답!\ncat의 뜻은?\n땡! 정답은 고양이\n점수 2/3\n틀린 단어: cat' }, { stdin: ['사과', '책', '고양이'], expected: 'apple의 뜻은?\n정답!\nbook의 뜻은?\n정답!\ncat의 뜻은?\n정답!\n점수 3/3\n틀린 단어 없음' }, { stdin: ['배', '공책', '개'], expected: 'apple의 뜻은?\n땡! 정답은 사과\nbook의 뜻은?\n땡! 정답은 책\ncat의 뜻은?\n땡! 정답은 고양이\n점수 0/3\n틀린 단어: apple, book, cat' }],
    note: 'paste(벡터, collapse = ", ") — 쉼표로 이어 붙이기'
  },

  // ---------- 프로젝트 4 가게 재고 관리 ----------
  {
    id: 'r-p-10', unit: 'p', kind: 'write', title: '가게 재고 관리 ① 물건과 개수 담기', time: 10,
    lead: '마지막 프로젝트는 문구점 재고 관리예요. 1단계에서는 물건 이름과 개수를 입력받아 이름 붙은 리스트에 담아요.',
    task: '첫 줄에 물건 수, 그다음 물건마다 이름 한 줄, 개수 한 줄을 입력받아 "연필 10개"처럼 보여 주고 마지막에 "물건 3가지"를 보여 주세요.',
    hints: ['stock <- list() 에 stock[[name]] <- count 로 담아요.', 'for (name in names(stock)) 로 출력해요.', 'n <- as.numeric(readline())\nstock <- list()\nfor (i in 1:n) {\n  name <- readline()\n  count <- as.numeric(readline())\n  stock[[name]] <- count\n}\nfor (name in names(stock)) {\n  cat(paste0(name, " ", stock[[name]], "개"), "\\n")\n}\ncat(paste0("물건 ", length(stock), "가지"), "\\n")'],
    starter: '# 가게 재고 관리 1단계: 물건과 개수를 리스트에 담아 보세요\n',
    solution: 'n <- as.numeric(readline())\nstock <- list()\nfor (i in 1:n) {\n  name <- readline()\n  count <- as.numeric(readline())\n  stock[[name]] <- count\n}\nfor (name in names(stock)) {\n  cat(paste0(name, " ", stock[[name]], "개"), "\\n")\n}\ncat(paste0("물건 ", length(stock), "가지"), "\\n")',
    cases: [{ stdin: ['3', '연필', '10', '지우개', '5', '공책', '3'], expected: '연필 10개\n지우개 5개\n공책 3개\n물건 3가지' }, { stdin: ['1', '풀', '7'], expected: '풀 7개\n물건 1가지' }],
    note: '이름표 = 물건, 값 = 개수'
  },
  {
    id: 'r-p-11', unit: 'p', kind: 'write', title: '가게 재고 관리 ② 팔고 채우기', time: 12,
    lead: '2단계에서는 "팔기 연필 3", "채우기 공책 5" 같은 명령을 한 줄씩 받아 재고를 바꿔요. strsplit(명령, " ")[[1]]로 세 조각으로 나눠 쓰면 돼요. 가진 것보다 많이 팔 수는 없어요.',
    task: '처음 재고는 연필 10, 지우개 5, 공책 3이에요. 첫 줄에 명령 수, 그다음 줄부터 명령을 받아 처리하고 마지막에 재고를 보여 주세요. 모자라면 "공책 재고가 모자라요"를 보여 주고 그 명령은 건너뛰어요.',
    hints: ['parts <- strsplit(readline(), " ")[[1]] 후 cmd <- parts[1], name <- parts[2], num <- as.numeric(parts[3])', 'cmd == "팔기" 이면 stock[[name]] < num 인지 먼저 보고, 아니면 빼요. "채우기"면 더해요.', 'stock <- list("연필" = 10, "지우개" = 5, "공책" = 3)\nn <- as.numeric(readline())\nfor (i in 1:n) {\n  parts <- strsplit(readline(), " ")[[1]]\n  cmd <- parts[1]\n  name <- parts[2]\n  num <- as.numeric(parts[3])\n  if (cmd == "팔기") {\n    if (stock[[name]] < num) {\n      cat(paste0(name, " 재고가 모자라요"), "\\n")\n    } else {\n      stock[[name]] <- stock[[name]] - num\n    }\n  } else if (cmd == "채우기") {\n    stock[[name]] <- stock[[name]] + num\n  }\n}\nfor (name in names(stock)) {\n  cat(paste0(name, " ", stock[[name]], "개"), "\\n")\n}'],
    starter: 'stock <- list("연필" = 10, "지우개" = 5, "공책" = 3)\n\n# 가게 재고 관리 2단계: 팔기·채우기 명령을 처리해 보세요\n',
    solution: 'stock <- list("연필" = 10, "지우개" = 5, "공책" = 3)\nn <- as.numeric(readline())\nfor (i in 1:n) {\n  parts <- strsplit(readline(), " ")[[1]]\n  cmd <- parts[1]\n  name <- parts[2]\n  num <- as.numeric(parts[3])\n  if (cmd == "팔기") {\n    if (stock[[name]] < num) {\n      cat(paste0(name, " 재고가 모자라요"), "\\n")\n    } else {\n      stock[[name]] <- stock[[name]] - num\n    }\n  } else if (cmd == "채우기") {\n    stock[[name]] <- stock[[name]] + num\n  }\n}\nfor (name in names(stock)) {\n  cat(paste0(name, " ", stock[[name]], "개"), "\\n")\n}',
    cases: [{ stdin: ['3', '팔기 연필 3', '팔기 공책 5', '채우기 공책 5'], expected: '공책 재고가 모자라요\n연필 7개\n지우개 5개\n공책 8개' }, { stdin: ['1', '팔기 지우개 5'], expected: '연필 10개\n지우개 0개\n공책 3개' }],
    note: 'strsplit(글자, " ")[[1]] — 빈칸으로 잘라 조각 벡터로'
  },
  {
    id: 'r-p-12', unit: 'p', kind: 'write', title: '가게 재고 관리 ③ 모자란 물건 알림 보고서', time: 12,
    lead: '마지막 단계예요. 2단계에 이어 보고서 머리줄을 붙이고, 3개보다 적게 남은 물건을 모아 "채워야 할 물건"으로 알려 줘요. 이것까지 끝내면 100개 실습을 모두 마친 거예요!',
    task: '명령을 처리한 뒤 아래 모양으로 보여 주세요(남은 게 3개보다 적으면 채워야 할 물건). 없으면 "채워야 할 물건 없음"이에요.\n=== 재고 보고서 ===\n연필 7개\n지우개 1개\n공책 3개\n채워야 할 물건: 지우개',
    hints: ['2단계 코드 뒤에 cat("=== 재고 보고서 ===\\n") 를 넣고 재고를 출력해요.', 'low <- c() 에 stock[[name]] < 3 인 name을 모아요.', 'if (length(low) > 0) {\n  cat(paste0("채워야 할 물건: ", paste(low, collapse = ", ")), "\\n")\n} else {\n  cat("채워야 할 물건 없음\\n")\n}'],
    starter: 'stock <- list("연필" = 10, "지우개" = 5, "공책" = 3)\nn <- as.numeric(readline())\nfor (i in 1:n) {\n  parts <- strsplit(readline(), " ")[[1]]\n  cmd <- parts[1]\n  name <- parts[2]\n  num <- as.numeric(parts[3])\n  if (cmd == "팔기") {\n    if (stock[[name]] < num) {\n      cat(paste0(name, " 재고가 모자라요"), "\\n")\n    } else {\n      stock[[name]] <- stock[[name]] - num\n    }\n  } else if (cmd == "채우기") {\n    stock[[name]] <- stock[[name]] + num\n  }\n}\n\n# 가게 재고 관리 3단계: 보고서와 모자란 물건 알림을 만들어 보세요\n',
    solution: 'stock <- list("연필" = 10, "지우개" = 5, "공책" = 3)\nn <- as.numeric(readline())\nfor (i in 1:n) {\n  parts <- strsplit(readline(), " ")[[1]]\n  cmd <- parts[1]\n  name <- parts[2]\n  num <- as.numeric(parts[3])\n  if (cmd == "팔기") {\n    if (stock[[name]] < num) {\n      cat(paste0(name, " 재고가 모자라요"), "\\n")\n    } else {\n      stock[[name]] <- stock[[name]] - num\n    }\n  } else if (cmd == "채우기") {\n    stock[[name]] <- stock[[name]] + num\n  }\n}\ncat("=== 재고 보고서 ===\\n")\nlow <- c()\nfor (name in names(stock)) {\n  cat(paste0(name, " ", stock[[name]], "개"), "\\n")\n  if (stock[[name]] < 3) {\n    low <- c(low, name)\n  }\n}\nif (length(low) > 0) {\n  cat(paste0("채워야 할 물건: ", paste(low, collapse = ", ")), "\\n")\n} else {\n  cat("채워야 할 물건 없음\\n")\n}',
    cases: [{ stdin: ['2', '팔기 연필 3', '팔기 지우개 4'], expected: '=== 재고 보고서 ===\n연필 7개\n지우개 1개\n공책 3개\n채워야 할 물건: 지우개' }, { stdin: ['2', '팔기 연필 9', '팔기 공책 3'], expected: '=== 재고 보고서 ===\n연필 1개\n지우개 5개\n공책 0개\n채워야 할 물건: 연필, 공책' }, { stdin: ['1', '채우기 공책 2'], expected: '=== 재고 보고서 ===\n연필 10개\n지우개 5개\n공책 5개\n채워야 할 물건 없음' }],
    note: '축하해요! 100개 실습을 모두 마쳤어요. 이제 혼자서도 작은 R 프로그램을 만들 수 있어요.'
  }
];
