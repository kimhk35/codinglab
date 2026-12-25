// 코드 조각 맞추기(R-1) — R. 모양은 index.js 주석.
export default {
  u1: [
    { t: '자기소개 세 줄', q: '이름, 좋아하는 음식, 오늘 기분을 차례로 한 줄씩 찍어요.', lines: ['cat("이름: 코딩이\\n")', 'cat("좋아하는 음식: 떡볶이\\n")', 'cat("오늘 기분: 맑음\\n")'],
      out: '이름: 코딩이\n좋아하는 음식: 떡볶이\n오늘 기분: 맑음', why: 'cat()은 쓴 차례대로 찍어요. 끝에 붙인 \\n 이 줄을 바꿔 주어서 한 줄에 하나씩 나와요.' },
    { t: '계산 결과 찍기', q: '「덧셈」이라는 제목을 먼저 찍고, 그다음 3 + 4의 값을 찍고, 마지막에 「끝」을 찍어요.', lines: ['cat("덧셈\\n")', 'cat(3 + 4, "\\n")', 'cat("끝\\n")'],
      extra: ['cat("3 + 4", "\\n")'], out: '덧셈\n7\n끝', why: '따옴표 없이 3 + 4를 넣으면 계산한 값 7이 찍혀요. 따옴표로 감싸면 글자 "3 + 4"가 그대로 찍혀서 가짜 조각이에요.' },
    { t: 'print와 cat', q: 'print()로 글자 「안녕」을, 그다음 print()로 10 곱하기 3의 값을 찍고, 마지막에 cat()으로 「다 찍었어요」를 찍어요.', lines: ['print("안녕")', 'print(10 * 3)', 'cat("다 찍었어요\\n")'],
      out: '[1] "안녕"\n[1] 30\n다 찍었어요', why: 'print()는 앞에 [1]을 붙이고 글자에는 따옴표까지 보여 줘요. cat()은 값만 깔끔하게 찍어요.' },
    { t: '쉼표로 잇고 반올림하기', q: '과일 세 개를 쉼표로 이어 한 줄에 찍고 줄을 바꾼 다음, 만 원을 셋으로 나눈 값을 소수 첫째 자리까지 반올림해 찍어요.', lines: ['cat("사과", "배", "귤", sep = ", ")', 'cat("\\n")', 'cat("1개당", round(10000 / 3, 1), "\\n")'],
      extra: ['cat("1개당", 10000 / 3, "\\n")'], out: '사과, 배, 귤\n1개당 3333.3', why: 'sep = ", " 는 값 사이에 넣을 글자를 정해요. sep 을 바꾸면 줄바꿈이 따로 필요해서 cat("\\n")을 바로 뒤에 써요. round(값, 1)은 소수 첫째 자리까지 남겨요.' }
  ],
  u2: [
    { t: '장바구니 합계', q: '값 1200을 price 에, 그다음 개수 3을 count 에 담고, 둘을 곱한 합계를 찍어요.', lines: ['price <- 1200', 'count <- 3', 'cat("합계:", price * count, "\\n")'],
      out: '합계: 3600', why: '변수는 쓰기 전에 먼저 값을 담아 두어야 해요. 그래서 cat() 줄이 맨 마지막이에요.' },
    { t: '사탕 똑같이 나누기', q: '사탕 17개를 5명에게 똑같이 나눠요. 한 명당 개수를 먼저 찍고, 그다음 남는 사탕을 찍어요.', lines: ['candy <- 17', 'cat("한 명당", candy %/% 5, "개\\n")', 'cat("남는 사탕", candy %% 5, "개\\n")'],
      extra: ['cat("한 명당", candy / 5, "개\\n")'], out: '한 명당 3 개\n남는 사탕 2 개', why: '%/% 는 나눗셈의 몫, %% 는 나머지를 구해요. 그냥 나누기(/)를 쓰면 3.4처럼 소수가 나와서 가짜 조각이에요.' },
    { t: '이름 물어보고 인사하기', q: '이름을 입력받아 「안녕하세요,」 뒤에 붙인 인사말을 만들고 찍어요.', stdin: ['지민'], lines: ['name <- readline()', 'msg <- paste("안녕하세요,", name)', 'cat(msg, "\\n")'],
      extra: ['msg <- paste("안녕하세요,", "name")'], out: '안녕하세요, 지민', why: 'readline()으로 받은 이름이 name 에 들어가요. 따옴표로 감싼 "name"은 변수가 아니라 글자 name 그대로라서 가짜 조각이에요.' },
    { t: '분을 시간과 분으로', q: '분을 수로 입력받아, 먼저 시간(60으로 나눈 몫)을 구하고 그다음 남은 분(나머지)을 구해 「2시간 15분」처럼 찍어요.', stdin: ['135'], lines: ['m <- as.numeric(readline())', 'h <- m %/% 60', 'rest <- m %% 60', 'cat(paste0(h, "시간"), paste0(rest, "분"), "\\n")'],
      extra: ['m <- readline()'], out: '2시간 15분', why: 'readline()은 언제나 글자를 주므로 as.numeric()으로 수로 바꿔야 계산할 수 있어요. 바꾸지 않은 m <- readline() 은 계산에서 오류가 나요.' }
  ],
  u3: [
    { t: '비 오면 우산', q: '비가 오면(rain 이 TRUE) 「우산을 챙기세요」를 찍고, 비와 상관없이 마지막에 「다녀오겠습니다」를 찍어요.', lines: ['rain <- TRUE', 'if (rain) {', '  cat("우산을 챙기세요\\n")', '}', 'cat("다녀오겠습니다\\n")'],
      out: '우산을 챙기세요\n다녀오겠습니다', why: '중괄호 { } 안의 줄만 조건이 참일 때 실행돼요. 닫는 } 뒤의 줄은 조건과 상관없이 늘 실행돼요.' },
    { t: '짝수 홀수', q: '수를 입력받아 2로 나눈 나머지가 0이면 「짝수」, 아니면 「홀수」를 찍어요.', stdin: ['7'], lines: ['n <- as.numeric(readline())', 'if (n %% 2 == 0) {', '  cat("짝수\\n")', '} else {', '  cat("홀수\\n")', '}'],
      extra: ['if (n %% 2 = 0) {'], out: '홀수', why: '같은지 비교할 때는 == 를 써요. = 하나는 비교가 아니라서 오류가 나요. else 는 } 와 같은 줄에 붙여 써요.' },
    { t: '점수로 등급', q: '점수를 입력받아 90 이상이면 A, 80 이상이면 B, 나머지는 C를 찍어요. 높은 기준부터 차례로 따져요.', stdin: ['85'], lines: ['score <- as.numeric(readline())', 'if (score >= 90) {', '  cat("A\\n")', '} else if (score >= 80) {', '  cat("B\\n")', '} else {', '  cat("C\\n")', '}'],
      out: 'B', why: '조건은 위에서부터 차례로 따져서 처음 참이 된 곳만 실행해요. 85는 90 이상이 아니고 80 이상이라서 B예요.' },
    { t: '청소년 요금', q: '나이를 입력받아 13세 이상이면서 18세 이하면 요금을 1000, 아니면 1500으로 정한 뒤 요금을 찍어요.', stdin: ['20'], lines: ['age <- as.numeric(readline())', 'if (age >= 13 & age <= 18) {', '  fee <- 1000', '} else {', '  fee <- 1500', '}', 'cat("요금", fee, "\\n")'],
      extra: ['if (age >= 13 | age <= 18) {'], out: '요금 1500', why: '「이면서」는 두 조건이 모두 참이어야 하니 & 를 써요. | 는 하나만 참이어도 되어서 20세도 1000이 되어 버려요.' }
  ],
  u4: [
    { t: '박수 세 번', q: '「시작」을 찍고, 1부터 3까지 「1 번째 박수」처럼 세 번 찍은 뒤, 「끝」을 찍어요.', lines: ['cat("시작\\n")', 'for (i in 1:3) {', '  cat(i, "번째 박수\\n")', '}', 'cat("끝\\n")'],
      out: '시작\n1 번째 박수\n2 번째 박수\n3 번째 박수\n끝', why: 'for 의 중괄호 안에 있는 줄만 되풀이돼요. 「시작」과 「끝」은 반복 밖에 두어서 한 번씩만 찍혀요.' },
    { t: '1부터 10까지 더하기', q: '합계를 담을 total 을 0으로 시작해서 1부터 10까지 차례로 더한 뒤 합계를 찍어요.', lines: ['total <- 0', 'for (i in 1:10) {', '  total <- total + i', '}', 'cat("합계", total, "\\n")'],
      extra: ['  total <- total + 1'], out: '합계 55', why: '반복할 때마다 i 가 1, 2, …, 10으로 바뀌어서 total 에 i 를 더해요. 1을 더하면 횟수만 세게 되어 10이 나와요.' },
    { t: '목표까지 저금', q: '한 주에 3000원씩 모아 10000원이 될 때까지 몇 주 걸리는지 찍어요. 반복 안에서는 모은 돈(saved)을 먼저 늘리고 그다음 주(week)를 세요. 시작할 때도 saved, week 차례로 0을 담아요.', lines: ['saved <- 0', 'week <- 0', 'while (saved < 10000) {', '  saved <- saved + 3000', '  week <- week + 1', '}', 'cat(paste0(week, "주 걸려요"), "\\n")'],
      out: '4주 걸려요', why: 'while 은 조건이 참인 동안 되풀이해요. 3주에는 9000원이라 한 번 더 돌고, 4주에 12000원이 되어 멈춰요.' },
    { t: '가장 많이 걸은 날', q: '날 수를 먼저 입력받고, 그 날 수만큼 걸음 수를 하나씩 받아서 가장 큰 걸음 수를 찍어요.', stdin: ['3', '5000', '8000', '6500'], lines: ['n <- as.numeric(readline())', 'best <- 0', 'for (i in 1:n) {', '  steps <- as.numeric(readline())', '  if (steps > best) {', '    best <- steps', '  }', '}', 'cat("최고", best, "\\n")'],
      extra: ['  if (steps < best) {'], out: '최고 8000', why: '지금까지의 최고 기록 best 보다 큰 값이 나올 때만 best 를 바꿔요. 걸음 수는 반복 안에서 한 번에 하나씩 받아야 날마다 새 값이 들어와요.' }
  ],
  u5: [
    { t: '첫째와 마지막', q: '할 일 세 개를 묶음으로 만든 뒤, 첫째 할 일을 먼저 찍고 그다음 마지막 할 일을 찍어요.', lines: ['todo <- c("숙제", "운동", "독서")', 'cat("첫째:", todo[1], "\\n")', 'cat("마지막:", todo[length(todo)], "\\n")'],
      out: '첫째: 숙제\n마지막: 독서', why: 'R의 번호는 1부터 시작해요. 마지막 칸 번호는 개수와 같으니 todo[length(todo)]로 꺼내요. todo[0]은 아무것도 꺼내지 못해요.' },
    { t: '할 일 더하기', q: '할 일 세 개 뒤에 「청소」를 붙인 다음, 할 일을 모두 한 줄에 찍고 개수를 찍어요.', lines: ['todo <- c("숙제", "운동", "독서")', 'todo <- c(todo, "청소")', 'cat(todo, "\\n")', 'cat("할 일 개수:", length(todo), "\\n")'],
      out: '숙제 운동 독서 청소\n할 일 개수: 4', why: 'c(todo, "청소")는 원래 묶음 뒤에 새 값을 붙인 새 묶음이에요. 붙이기 전에 찍으면 「청소」가 빠져요.' },
    { t: '거꾸로 하나씩', q: '장보기 목록을 만들고, 뒤에서부터 하나씩 「- 달걀」처럼 찍어요.', lines: ['items <- c("우유", "빵", "달걀")', 'for (item in rev(items)) {', '  cat("-", item, "\\n")', '}'],
      extra: ['for (item in items) {'], out: '- 달걀\n- 빵\n- 우유', why: 'for (item in 묶음)은 묶음의 값을 하나씩 item 에 담아 돌아요. rev()로 뒤집어 두면 뒤에서부터 돌아요.' },
    { t: '평균보다 높은 점수', q: '점수 개수를 받고, 점수를 하나씩 받아 빈 묶음 scores 에 붙인 뒤, 평균보다 높은 점수가 몇 개인지 찍어요.', stdin: ['4', '70', '90', '80', '100'], lines: ['n <- as.numeric(readline())', 'scores <- c()', 'for (i in 1:n) {', '  scores <- c(scores, as.numeric(readline()))', '}', 'count <- sum(scores > mean(scores))', 'cat(paste0("평균보다 높은 점수 ", count, "개"), "\\n")'],
      extra: ['count <- length(scores > mean(scores))'], out: '평균보다 높은 점수 2개', why: 'scores > mean(scores)는 칸마다 TRUE·FALSE 를 돌려줘요. sum()은 TRUE 를 1로 세어서 참인 개수가 나와요. length()는 칸 수 전체(4)를 세요.' }
  ],
  u6: [
    { t: '인사 함수', q: '이름을 받아 「○○님, 반가워요!」를 찍는 함수 greet 를 만든 뒤, 지민에게 먼저 그다음 민수에게 인사해요.', lines: ['greet <- function(name) {', '  cat(paste0(name, "님, 반가워요!"), "\\n")', '}', 'greet("지민")', 'greet("민수")'],
      out: '지민님, 반가워요!\n민수님, 반가워요!', why: '함수는 먼저 만들어 두어야 부를 수 있어요. 부를 때 넣은 값이 name 자리에 들어가요.' },
    { t: '넓이 돌려주기', q: '가로와 세로를 곱해 돌려주는 함수 area 를 만들고, 가로 3, 세로 4인 넓이를 찍어요.', lines: ['area <- function(w, h) {', '  w * h', '}', 'cat(area(3, 4), "\\n")'],
      out: '12', why: 'R 함수는 마지막 줄의 값을 돌려줘요. 그래서 w * h 만 써도 곱한 값이 돌아와요.' },
    { t: '등급 함수', q: '점수를 받아 90 이상이면 "A", 80 이상이면 "B", 나머지는 "C"를 돌려주는 함수 grade 를 만들고, 85점의 등급을 찍어요.', lines: ['grade <- function(score) {', '  if (score >= 90) {', '    "A"', '  } else if (score >= 80) {', '    "B"', '  } else {', '    "C"', '  }', '}', 'cat("등급:", grade(85), "\\n")'],
      out: '등급: B', why: '함수 안의 if 도 마지막에 계산된 값이 돌아가요. 닫는 } 가 두 개인데 안쪽 것은 if 를, 바깥 것은 함수를 닫아요.' },
    { t: '함수 안에서 함수', q: '제곱하는 함수 square 를 먼저 만들고, 그것을 써서 두 수의 제곱을 더하는 함수 sum_squares 를 만든 뒤, 수 두 개를 차례로 받아 결과를 찍어요.', stdin: ['3', '4'], lines: ['square <- function(x) {', '  x * x', '}', 'sum_squares <- function(a, b) {', '  square(a) + square(b)', '}', 'a <- as.numeric(readline())', 'b <- as.numeric(readline())', 'cat(sum_squares(a, b), "\\n")'],
      extra: ['  square(a) + b'], out: '25', why: '3의 제곱 9와 4의 제곱 16을 더해 25예요. 함수 안에서도 미리 만들어 둔 다른 함수를 부를 수 있어요.' }
  ],
  u7: [
    { t: '글자 수와 되풀이', q: '"코딩랩"의 글자 수를 먼저 찍고, 그다음 그 낱말을 두 번 이어 붙여 찍어요.', lines: ['word <- "코딩랩"', 'cat(nchar(word), "\\n")', 'cat(strrep(word, 2), "\\n")'],
      out: '3\n코딩랩코딩랩', why: 'nchar()는 글자 수를 세요. length()는 값이 몇 개인지 세므로 글자 하나짜리 묶음이라 1이 나와요.' },
    { t: '앞 세 글자, 뒤 세 글자', q: '"programming"의 글자 수 n 을 먼저 구해 두고, 앞 세 글자를 찍은 다음 마지막 세 글자를 찍어요.', lines: ['word <- "programming"', 'n <- nchar(word)', 'cat(substr(word, 1, 3), "\\n")', 'cat(substr(word, n - 2, n), "\\n")'],
      extra: ['cat(substr(word, n - 3, n), "\\n")'], out: 'pro\ning', why: 'substr(글자, 시작, 끝)은 시작부터 끝 번호까지 잘라요. 마지막 세 글자는 n - 2부터 n까지예요. n - 3부터면 네 글자가 나와요.' },
    { t: '바꾸고 대문자로', q: '"i like apple"에서 apple 을 banana 로 바꾼 뒤, 모두 대문자로 찍어요.', lines: ['s <- "i like apple"', 's <- gsub("apple", "banana", s)', 'cat(toupper(s), "\\n")'],
      extra: ['s <- gsub("banana", "apple", s)'], out: 'I LIKE BANANA', why: 'gsub(찾을 것, 바꿀 것, 글자) 순서예요. 거꾸로 쓰면 banana 를 찾게 되어 아무것도 안 바뀌어요.' },
    { t: '거꾸로 읽기', q: '낱말을 받아 한 글자씩 쪼개고, 거꾸로 이어 붙여 찍은 뒤, 원래 낱말과 같으면 「같아요」, 다르면 「달라요」를 찍어요.', stdin: ['코딩랩'], lines: ['s <- readline()', 'chars <- strsplit(s, "")[[1]]', 'r <- paste(rev(chars), collapse = "")', 'cat(r, "\\n")', 'if (s == r) {', '  cat("같아요\\n")', '} else {', '  cat("달라요\\n")', '}'],
      extra: ['r <- paste(chars, collapse = "")'], out: '랩딩코\n달라요', why: 'strsplit(s, "")[[1]]로 한 글자씩 묶음을 만들고, rev()로 뒤집은 뒤 paste(collapse = "")로 다시 붙여요. 뒤집지 않고 붙이면 원래 낱말 그대로예요.' }
  ],
  u8: [
    { t: '구구단 조금', q: '2단과 3단을 차례로, 단마다 1과 2를 곱한 식을 찍어요.', lines: ['for (dan in 2:3) {', '  for (i in 1:2) {', '    cat(dan, "x", i, "=", dan * i, "\\n")', '  }', '}'],
      out: '2 x 1 = 2\n2 x 2 = 4\n3 x 1 = 3\n3 x 2 = 6', why: '바깥 반복이 한 번 돌 때 안쪽 반복은 처음부터 끝까지 다 돌아요. 그래서 2단을 다 찍고 나서 3단으로 가요.' },
    { t: '별 삼각형', q: '「별 삼각형」 제목을 찍고, 1줄부터 4줄까지 줄 번호만큼 별을 찍어요.', lines: ['cat("별 삼각형\\n")', 'for (i in 1:4) {', '  cat(strrep("*", i), "\\n")', '}'],
      out: '별 삼각형\n*\n**\n***\n****', why: 'strrep("*", i)는 별을 i 번 이어 붙여요. i 가 1, 2, 3, 4로 커지니 별도 한 개씩 늘어요.' },
    { t: '찾으면 멈추기', q: '수 묶음에서 처음으로 10보다 큰 수를 찾으면 찍고 반복을 바로 멈춰요.', lines: ['nums <- c(3, 8, 12, 5, 20)', 'for (n in nums) {', '  if (n > 10) {', '    cat("처음으로 10보다 큰 수:", n, "\\n")', '    break', '  }', '}'],
      extra: ['    next'], out: '처음으로 10보다 큰 수: 12', why: 'break 는 반복을 통째로 끝내요. next 를 쓰면 다음 수로 계속 가서 20도 찍혀요. 찍은 다음에 멈춰야 하니 break 가 cat 뒤에 와요.' },
    { t: '3의 배수 빼고 더하기', q: '1부터 10까지 더하되, 3의 배수는 건너뛰고 나머지만 더한 합계를 찍어요.', lines: ['total <- 0', 'for (i in 1:10) {', '  if (i %% 3 == 0) {', '    next', '  }', '  total <- total + i', '}', 'cat("합계", total, "\\n")'],
      extra: ['    break'], out: '합계 37', why: 'next 는 이번 바퀴의 남은 줄을 건너뛰고 다음 수로 가요. 그래서 3, 6, 9만 빠지고 55에서 18을 뺀 37이 돼요.' }
  ],
  u9: [
    { t: '좌석표', q: '좌석 여섯 칸을 줄 먼저 채우는 방식으로 2줄 표에 담고, 1줄, 2줄을 차례로 찍은 뒤 줄 수와 칸 수를 찍어요.', lines: ['seats <- matrix(c("O", "X", "O", "X", "X", "O"), nrow = 2, byrow = TRUE)', 'cat(seats[1, ], "\\n")', 'cat(seats[2, ], "\\n")', 'cat(nrow(seats), "줄", ncol(seats), "칸\\n")'],
      out: 'O X O\nX X O\n2 줄 3 칸', why: 'seats[1, ]처럼 칸 번호를 비우면 그 줄 전체를 꺼내요. nrow()는 줄 수, ncol()은 칸 수예요.' },
    { t: '칸 하나 꺼내기', q: '1부터 6까지를 줄 먼저 채우는 2줄 표로 만들고, 2줄 1칸 값을 먼저, 그다음 1줄 3칸 값을 찍어요.', lines: ['tab <- matrix(1:6, nrow = 2, byrow = TRUE)', 'cat(tab[2, 1], "\\n")', 'cat(tab[1, 3], "\\n")'],
      extra: ['tab <- matrix(1:6, nrow = 2)'], out: '4\n3', why: 'byrow = TRUE 면 1 2 3이 첫 줄, 4 5 6이 둘째 줄이에요. 빼면 세로 칸부터 채워져서 값 자리가 달라져요. [줄, 칸] 순서로 꺼내요.' },
    { t: '줄마다 합계', q: '1부터 6까지 담은 2줄 표에서 줄마다 「1줄 합계 6」처럼 찍고, 마지막에 표 전체의 합을 찍어요.', lines: ['tab <- matrix(1:6, nrow = 2, byrow = TRUE)', 'for (r in 1:nrow(tab)) {', '  cat(paste0(r, "줄 합계 ", sum(tab[r, ])), "\\n")', '}', 'cat("전체", sum(tab), "\\n")'],
      extra: ['  cat(paste0(r, "줄 합계 ", sum(tab[, r])), "\\n")'], out: '1줄 합계 6\n2줄 합계 15\n전체 21', why: 'tab[r, ]는 r 번째 줄, tab[, r]는 r 번째 세로 칸이에요. 줄마다 더하려면 쉼표 앞에 번호를 써요.' },
    { t: '반별 평균과 1등 반', q: '두 반의 점수표(줄 = 반)를 만들어 반별 평균을 구하고, 반마다 평균을 찍은 뒤 평균이 가장 높은 반을 찍어요.', lines: ['classes <- matrix(c(80, 90, 70, 60, 75, 90), nrow = 2, byrow = TRUE)', 'avg <- rowMeans(classes)', 'for (i in 1:nrow(classes)) {', '  cat(paste0(i, "반 평균 ", avg[i]), "\\n")', '}', 'best <- which(avg == max(avg))', 'cat(paste0("가장 높은 반 ", best, "반"), "\\n")'],
      extra: ['avg <- colMeans(classes)'], out: '1반 평균 80\n2반 평균 75\n가장 높은 반 1반', why: 'rowMeans()는 줄마다, colMeans()는 세로 칸마다 평균을 내요. which(avg == max(avg))는 가장 큰 값이 몇 번째인지 알려 줘요.' }
  ],
  u10: [
    { t: '목록에 있나', q: '친구 목록에 「민수」가 있는지 먼저 찍고, 그다음 「하늘」이 있는지 찍어요.', lines: ['friends <- c("지민", "민수", "서연")', 'cat("민수" %in% friends, "\\n")', 'cat("하늘" %in% friends, "\\n")'],
      out: 'TRUE\nFALSE', why: '값 %in% 묶음 은 그 값이 묶음 안에 있으면 TRUE, 없으면 FALSE 예요.' },
    { t: '싼 것만 고르기', q: '값 목록에서 3000원 이하인 것만 골라 찍고, 그다음 몇 개인지 찍어요.', lines: ['prices <- c(1200, 5000, 800, 3000, 450)', 'cheap <- prices[prices <= 3000]', 'cat(cheap, "\\n")', 'cat("개수", length(cheap), "\\n")'],
      extra: ['cheap <- prices[prices < 3000]'], out: '1200 800 3000 450\n개수 4', why: '대괄호 안에 조건을 쓰면 TRUE 인 칸만 골라 와요. 「이하」는 같은 값도 넣으니 <= 를 써요. < 면 3000이 빠져요.' },
    { t: '가장 작은 값의 자리', q: '처음엔 1번 자리를 가장 작다고 두고, 하나씩 비교해 더 작은 값을 만나면 자리를 바꾼 뒤, 가장 작은 값과 자리를 찍어요.', lines: ['nums <- c(7, 3, 9, 1, 5)', 'pos <- 1', 'for (i in 1:length(nums)) {', '  if (nums[i] < nums[pos]) {', '    pos <- i', '  }', '}', 'cat(paste0("가장 작은 값 ", nums[pos], ", 자리 ", pos), "\\n")'],
      extra: ['    pos <- nums[i]'], out: '가장 작은 값 1, 자리 4', why: 'pos 에는 값이 아니라 자리 번호를 담아요. 비교할 때는 nums[pos]로 그 자리의 값을 꺼내 써요.' },
    { t: '순위표', q: '이름과 점수를 묶음으로 만들고, 점수가 높은 차례의 자리 번호를 구한 뒤 「1등 민수 95」처럼 순위를 찍어요.', lines: ['students <- c("지민", "민수", "서연")', 'scores <- c(70, 95, 80)', 'idx <- order(scores, decreasing = TRUE)', 'for (k in 1:3) {', '  cat(paste0(k, "등 ", students[idx[k]], " ", scores[idx[k]]), "\\n")', '}'],
      extra: ['idx <- order(scores)'], out: '1등 민수 95\n2등 서연 80\n3등 지민 70', why: 'order()는 값이 아니라 줄 세운 차례의 자리 번호를 돌려줘요. decreasing = TRUE 를 빼면 낮은 점수부터 줄 서요. 같은 자리 번호로 이름과 점수를 함께 꺼내요.' }
  ],
  u11: [
    { t: '이름표 붙여 담기', q: '사과 1200, 배 3000을 이름표 리스트로 담고, 이름표들을 먼저 찍고 그다음 몇 개인지 찍어요.', lines: ['prices <- list("사과" = 1200, "배" = 3000)', 'cat(names(prices), "\\n")', 'cat(length(prices), "\\n")'],
      out: '사과 배\n2', why: 'list("이름" = 값)으로 값마다 이름표를 붙여요. names()는 이름표만 모아 돌려줘요.' },
    { t: '재고 고치기', q: '연필 10, 지우개 5를 담고, 연필을 3개 판 만큼 줄인 뒤, 물건마다 이름과 개수를 찍어요.', lines: ['stock <- list("연필" = 10, "지우개" = 5)', 'stock[["연필"]] <- stock[["연필"]] - 3', 'for (k in names(stock)) {', '  cat(k, stock[[k]], "\\n")', '}'],
      extra: ['stock[["연필"]] <- 3'], out: '연필 7\n지우개 5', why: 'stock[["연필"]]로 이름표의 값을 꺼내고, 같은 자리에 새 값을 담아 고쳐요. 3을 바로 넣으면 판 게 아니라 3개로 바뀌어 버려요.' },
    { t: '메뉴 더하고 합계', q: '김밥 3000을 담은 메뉴에 라면 4000을 새로 더한 뒤, 모든 메뉴 값을 더해 메뉴 수와 합계를 찍어요.', lines: ['menu <- list("김밥" = 3000)', 'menu[["라면"]] <- 4000', 'total <- 0', 'for (k in names(menu)) {', '  total <- total + menu[[k]]', '}', 'cat("메뉴", length(menu), "개, 합계", total, "\\n")'],
      out: '메뉴 2 개, 합계 7000', why: '없던 이름표에 값을 담으면 새 칸이 생겨요. 라면을 먼저 더해야 합계에 들어가요.' },
    { t: '낱말 세기', q: '문장을 빈칸으로 쪼개 낱말마다 몇 번 나왔는지 세고, 사과, 배, 귤 차례로 나온 횟수를 한 줄에 찍어요. 처음 보는 낱말은 0부터 시작해요.', lines: ['words <- strsplit("사과 배 사과 귤 배 사과", " ")[[1]]', 'count <- list()', 'for (w in words) {', '  if (is.null(count[[w]])) {', '    count[[w]] <- 0', '  }', '  count[[w]] <- count[[w]] + 1', '}', 'cat(count[["사과"]], count[["배"]], count[["귤"]], "\\n")'],
      out: '3 2 1', why: '처음 보는 낱말은 아직 이름표가 없어서 is.null()이 TRUE 예요. 그때 0을 먼저 담아 두고, 그다음 1을 더해요.' }
  ],
  p: [
    { t: '용돈 기록장: 나간 돈', q: '기록 개수를 받고, 금액을 하나씩 받아요(들어온 돈은 +, 나간 돈은 −). 나간 돈만 모두 더해 「나간 돈 2000원」처럼 찍어요.', stdin: ['4', '5000', '-1200', '-800', '3000'], lines: ['n <- as.numeric(readline())', 'spend <- 0', 'for (i in 1:n) {', '  money <- as.numeric(readline())', '  if (money < 0) {', '    spend <- spend - money', '  }', '}', 'cat(paste0("나간 돈 ", spend, "원"), "\\n")'],
      extra: ['    spend <- spend + money'], out: '나간 돈 2000원', why: '나간 돈은 음수로 들어오니 빼 주어야 양수로 쌓여요. 더하면 -2000원이 돼요.' },
    { t: '단어 퀴즈 채점', q: '영어 낱말 세 개와 뜻을 이름표 리스트로 담고, 낱말마다 답을 하나씩 받아 뜻과 같으면 1점씩 더한 뒤 점수를 찍어요.', stdin: ['사과', '책', '강아지'], lines: ['words <- list("apple" = "사과", "book" = "책", "cat" = "고양이")', 'score <- 0', 'for (eng in names(words)) {', '  answer <- readline()', '  if (answer == words[[eng]]) {', '    score <- score + 1', '  }', '}', 'cat(paste0("점수 ", score, "점"), "\\n")'],
      extra: ['  if (answer == eng) {'], out: '점수 2점', why: '이름표(eng)는 영어 낱말이고 값 words[[eng]]이 뜻이에요. 답은 뜻과 비교해야 해요. cat 은 영어 낱말이라 고양이가 아니라서 2점이에요.' },
    { t: '가게 재고 팔기', q: '연필 10, 공책 3을 담고, 판매 기록 수를 받은 뒤 「연필 3」처럼 이름과 개수를 한 줄씩 받아 재고를 줄여요. 마지막에 연필과 공책 재고를 찍어요.', stdin: ['2', '연필 3', '공책 1'], lines: ['stock <- list("연필" = 10, "공책" = 3)', 'n <- as.numeric(readline())', 'for (i in 1:n) {', '  parts <- strsplit(readline(), " ")[[1]]', '  name <- parts[1]', '  num <- as.numeric(parts[2])', '  stock[[name]] <- stock[[name]] - num', '}', 'cat(paste0("연필 ", stock[["연필"]], "개, 공책 ", stock[["공책"]], "개"), "\\n")'],
      extra: ['  num <- parts[2]'], out: '연필 7개, 공책 2개', why: '한 줄을 빈칸으로 쪼개면 이름과 개수가 따로 나와요. 쪼갠 조각은 글자라서 개수는 as.numeric()으로 바꿔야 뺄 수 있어요.' },
    { t: '성적 처리기', q: '학생 수를 받고 점수를 하나씩 받아 묶음에 모은 뒤, 평균, 최고, 최저, 평균보다 높은 사람 수를 차례로 찍어요.', stdin: ['3', '90', '80', '70'], lines: ['n <- as.numeric(readline())', 'scores <- c()', 'for (i in 1:n) {', '  scores <- c(scores, as.numeric(readline()))', '}', 'cat("평균", mean(scores), "\\n")', 'cat("최고", max(scores), "\\n")', 'cat("최저", min(scores), "\\n")', 'cat("평균보다 높은 사람", sum(scores > mean(scores)), "\\n")'],
      extra: ['  scores <- as.numeric(readline())'], out: '평균 80\n최고 90\n최저 70\n평균보다 높은 사람 1', why: 'c(scores, 새 값)으로 붙여야 점수가 쌓여요. scores 에 바로 담으면 마지막 점수 하나만 남아요. 모은 뒤에는 mean·max·min·sum 으로 한 번에 계산해요.' }
  ]
};
