// 버그 잡기(R-2) — R. 모양은 index.js 주석.
export default {
  u1: [
    { t: '대문자 하나 때문에', q: '「안녕하세요!」를 화면에 보여 주려고 했어요.', kind: 'error',
      code: 'cat("첫 수업이에요\\n")\nPrint("안녕하세요!")\ncat("끝\\n")', fix: 'cat("첫 수업이에요\\n")\nprint("안녕하세요!")\ncat("끝\\n")', bad: [2],
      out: '첫 수업이에요\n[1] "안녕하세요!"\n끝', hint: 'R은 대문자와 소문자를 다른 글자로 봐요.', why: 'R에는 Print라는 함수가 없어서 「함수를 찾을 수 없다」는 오류가 났어요. 함수 이름은 print처럼 소문자로 정확히 써야 해요.' },
    { t: '쉼표가 빠졌어요', q: '「사과 값: 3600」을 찍으려고 했어요(1200원짜리 사과 3개).', kind: 'error',
      code: 'cat("사과 3개를 샀어요\\n")\ncat("사과 값:" 1200 * 3, "\\n")\ncat("감사합니다\\n")', fix: 'cat("사과 3개를 샀어요\\n")\ncat("사과 값:", 1200 * 3, "\\n")\ncat("감사합니다\\n")', bad: [2],
      out: '사과 3개를 샀어요\n사과 값: 3600\n감사합니다', hint: 'cat() 괄호 안에 여러 값을 넣을 때 값과 값 사이에 무엇이 있어야 할까요?', why: 'cat() 안의 값들은 쉼표로 나눠야 해요. 쉼표가 없으니 R이 글자 뒤에 갑자기 수가 나왔다며 오류를 냈어요.' },
    { t: '두 줄이 한 줄로 붙었어요', q: '이름, 학년, 좋아하는 것을 세 줄로 나눠 찍으려고 했어요.', kind: 'logic',
      code: 'cat("이름: 코딩이")\ncat("학년: 5학년\\n")\ncat("좋아하는 것: 수학\\n")', fix: 'cat("이름: 코딩이\\n")\ncat("학년: 5학년\\n")\ncat("좋아하는 것: 수학\\n")', bad: [1],
      out: '이름: 코딩이\n학년: 5학년\n좋아하는 것: 수학', hint: 'cat()은 줄을 저절로 바꿔 주지 않아요.', why: 'cat()은 print()와 달리 끝에서 줄을 바꾸지 않아요. 그래서 줄바꿈 표시 \\n을 직접 넣어야 다음 글이 새 줄에서 시작해요.' }
  ],
  u2: [
    { t: '입력은 글자로 들어와요', q: '사과 한 개 값을 입력받아 3개의 값을 계산하려고 했어요.', kind: 'error', stdin: ['1200'],
      code: 'price <- readline()\ncount <- 3\ntotal <- price * count\ncat("합계:", total, "\\n")', fix: 'price <- as.numeric(readline())\ncount <- 3\ntotal <- price * count\ncat("합계:", total, "\\n")', bad: [1],
      out: '합계: 3600', hint: 'readline()이 돌려주는 값은 수일까요, 글자일까요?', why: 'readline()은 입력을 늘 글자로 돌려줘요. 글자에는 곱셈을 할 수 없어서 오류가 났고, as.numeric()으로 수로 바꾸면 계산돼요.' },
    { t: '이름 뒤에 빈칸이 생겨요', q: '「지민님, 안녕하세요!」처럼 이름과 「님」을 붙여 찍으려고 했어요.', kind: 'logic',
      code: 'name <- "지민"\nmsg <- paste(name, "님, 안녕하세요!")\ncat(msg, "\\n")', fix: 'name <- "지민"\nmsg <- paste0(name, "님, 안녕하세요!")\ncat(msg, "\\n")', bad: [2],
      out: '지민님, 안녕하세요!', hint: '글자를 이을 때 빈칸을 넣는 함수와 안 넣는 함수가 따로 있어요.', why: 'paste()는 이어 붙이는 글자 사이에 빈칸을 하나 넣어요. 빈칸 없이 딱 붙이려면 paste0()을 써요.' },
    { t: '평균이 너무 커요', q: '국어 80점, 수학 90점의 평균 85를 구하려고 했어요.', kind: 'logic',
      code: 'kor <- 80\nmath <- 90\navg <- kor + math / 2\ncat("평균:", avg, "\\n")', fix: 'kor <- 80\nmath <- 90\navg <- (kor + math) / 2\ncat("평균:", avg, "\\n")', bad: [3],
      out: '평균: 85', hint: '덧셈과 나눗셈 중 무엇을 먼저 계산하는지 떠올려 봐요.', why: '나눗셈이 덧셈보다 먼저라서 math만 2로 나눈 뒤 kor를 더했어요. 두 점수를 괄호로 묶어야 합을 먼저 구해요.' }
  ],
  u3: [
    { t: '같은지 묻는 기호', q: '점수가 100점이면 「만점이에요!」를 찍으려고 했어요.', kind: 'error',
      code: 'score <- 100\nif (score = 100) {\n  cat("만점이에요!\\n")\n} else {\n  cat("다시 도전!\\n")\n}', fix: 'score <- 100\nif (score == 100) {\n  cat("만점이에요!\\n")\n} else {\n  cat("다시 도전!\\n")\n}', bad: [2],
      out: '만점이에요!', hint: '값을 넣는 기호와 같은지 묻는 기호는 서로 달라요.', why: '= 하나는 값을 넣는 기호라 if 괄호 안에 쓰면 R이 오류를 내요. 같은지 물을 때는 == 두 개를 써요.' },
    { t: '딱 140이면 못 타요', q: '키가 140 이상이면 「탈 수 있어요」를 찍으려고 했어요.', kind: 'logic', stdin: ['140'],
      code: 'height <- as.numeric(readline())\nif (height > 140) {\n  cat("탈 수 있어요\\n")\n} else {\n  cat("아직 못 타요\\n")\n}', fix: 'height <- as.numeric(readline())\nif (height >= 140) {\n  cat("탈 수 있어요\\n")\n} else {\n  cat("아직 못 타요\\n")\n}', bad: [2],
      out: '탈 수 있어요', hint: '「이상」은 그 수를 포함할까요?', why: '> 는 「보다 크다」라서 140은 빠져요. 「이상」은 140도 들어가야 하니 >= 를 써요.' },
    { t: '어른도 청소년 요금', q: '13살부터 18살까지만 청소년 요금을 받으려고 했는데 25살도 청소년 요금이 나와요.', kind: 'logic', stdin: ['25'],
      code: 'age <- as.numeric(readline())\nif (age >= 13 | age <= 18) {\n  cat("청소년 요금 1000\\n")\n} else {\n  cat("일반 요금 1500\\n")\n}', fix: 'age <- as.numeric(readline())\nif (age >= 13 & age <= 18) {\n  cat("청소년 요금 1000\\n")\n} else {\n  cat("일반 요금 1500\\n")\n}', bad: [2],
      out: '일반 요금 1500', hint: '두 조건이 「둘 다」 맞아야 하는지, 「하나만」 맞아도 되는지 생각해 봐요.', why: '| 는 「또는」이라 25살도 13 이상이어서 통과했어요. 두 조건이 모두 맞아야 하니 「그리고」인 & 를 써요.' }
  ],
  u4: [
    { t: '합이 아니라 마지막 수', q: '1부터 10까지 모두 더한 값 55를 구하려고 했어요.', kind: 'logic',
      code: 'total <- 0\nfor (i in 1:10) {\n  total <- i\n}\ncat("1부터 10까지 합:", total, "\\n")', fix: 'total <- 0\nfor (i in 1:10) {\n  total <- total + i\n}\ncat("1부터 10까지 합:", total, "\\n")', bad: [3],
      out: '1부터 10까지 합: 55', hint: '반복할 때마다 total에 무엇이 들어가는지 하나씩 따라가 봐요.', why: 'total <- i 는 앞의 값을 지우고 i만 넣어서 마지막 10만 남았어요. 지금까지의 합에 i를 더해야 쌓여요.' },
    { t: 'for 괄호 안에 빠진 말', q: '「힘내!」를 번호와 함께 다섯 번 찍으려고 했어요.', kind: 'error',
      code: 'for (i 1:5) {\n  cat(i, "번째 힘내!\\n")\n}', fix: 'for (i in 1:5) {\n  cat(i, "번째 힘내!\\n")\n}', bad: [1],
      out: '1 번째 힘내!\n2 번째 힘내!\n3 번째 힘내!\n4 번째 힘내!\n5 번째 힘내!', hint: '「i가 1:5 안의 값을 하나씩」이라는 뜻을 R 말로 바꿔 봐요.', why: 'for 괄호 안은 「변수 in 값들」 모양이어야 해요. in이 빠지면 R이 문장을 읽지 못해 오류를 내요.' },
    { t: '짝수 대신 홀수', q: '2, 4, 6, 8, 10처럼 짝수만 찍으려고 했어요.', kind: 'logic',
      code: 'for (i in seq(1, 10, by = 2)) {\n  cat(i, "")\n}\ncat("\\n")', fix: 'for (i in seq(2, 10, by = 2)) {\n  cat(i, "")\n}\ncat("\\n")', bad: [1],
      out: '2 4 6 8 10', hint: 'seq()의 첫 번째 값은 어디서 시작할지를 정해요.', why: 'seq(1, 10, by = 2)는 1에서 시작해 2씩 커져서 홀수가 나왔어요. 2에서 시작하면 짝수만 나와요.' }
  ],
  u5: [
    { t: '첫째가 비어 있어요', q: '할 일 목록의 첫째 「숙제」를 찍으려고 했어요.', kind: 'logic',
      code: 'todo <- c("숙제", "운동", "독서")\ncat("첫째:", todo[0], "\\n")\ncat("개수:", length(todo), "\\n")', fix: 'todo <- c("숙제", "운동", "독서")\ncat("첫째:", todo[1], "\\n")\ncat("개수:", length(todo), "\\n")', bad: [2],
      out: '첫째: 숙제\n개수: 3', hint: 'R은 벡터의 칸 번호를 몇부터 셀까요?', why: 'R은 칸 번호를 1부터 세요. 0번 칸은 없어서 아무것도 안 찍혔고, 첫째는 todo[1]이에요.' },
    { t: '묶는 함수가 빠졌어요', q: '세 점수를 하나로 묶어 최고 점수와 평균을 구하려고 했어요.', kind: 'error',
      code: 'scores <- (80, 90, 70)\ncat("최고 점수:", max(scores), "\\n")\ncat("평균:", mean(scores), "\\n")', fix: 'scores <- c(80, 90, 70)\ncat("최고 점수:", max(scores), "\\n")\ncat("평균:", mean(scores), "\\n")', bad: [1],
      out: '최고 점수: 90\n평균: 80', hint: '여러 값을 한 묶음으로 만들 때 괄호 앞에 붙이는 글자가 있어요.', why: '괄호만으로는 값을 묶을 수 없어서 R이 쉼표를 보고 오류를 냈어요. 벡터는 c( )로 묶어요.' },
    { t: '마지막이 마지막이 아니에요', q: '할 일을 하나 더한 뒤 맨 마지막 할 일 「청소」를 찍으려고 했어요.', kind: 'logic',
      code: 'todo <- c("숙제", "운동", "독서")\ntodo <- c(todo, "청소")\ncat("마지막 할 일:", todo[3], "\\n")', fix: 'todo <- c("숙제", "운동", "독서")\ntodo <- c(todo, "청소")\ncat("마지막 할 일:", todo[length(todo)], "\\n")', bad: [3],
      out: '마지막 할 일: 청소', hint: '할 일이 늘어나도 늘 마지막 칸을 가리키려면 무엇을 써야 할까요?', why: '할 일이 4개로 늘었는데 3번 칸을 고정해서 「독서」가 나왔어요. length(todo)를 쓰면 개수가 바뀌어도 늘 마지막 칸이에요.' }
  ],
  u6: [
    { t: '세로 길이를 안 줬어요', q: '가로 5, 세로 4인 사각형의 넓이 20을 구하려고 했어요.', kind: 'error',
      code: 'area <- function(w, h) {\n  w * h\n}\ncat("넓이:", area(5), "\\n")', fix: 'area <- function(w, h) {\n  w * h\n}\ncat("넓이:", area(5, 4), "\\n")', bad: [4],
      out: '넓이: 20', hint: '함수를 만들 때 받기로 한 값이 몇 개였는지 세어 봐요.', why: 'area는 w와 h 두 값을 받기로 했는데 하나만 줘서 「h가 없다」는 오류가 났어요. 부를 때도 두 값을 모두 넘겨요.' },
    { t: '넘겨준 값을 안 써요', q: '1200원짜리 3개의 값 3600을 함수로 구하려고 했어요.', kind: 'logic',
      code: 'price <- 1000\ntotal_price <- function(p, count) {\n  price * count\n}\ncat("합계:", total_price(1200, 3), "\\n")', fix: 'price <- 1000\ntotal_price <- function(p, count) {\n  p * count\n}\ncat("합계:", total_price(1200, 3), "\\n")', bad: [3],
      out: '합계: 3600', hint: '함수 안에서 쓴 이름이 괄호 안에서 받은 이름과 같은지 비교해 봐요.', why: '함수는 1200을 p로 받았는데 안에서는 바깥 변수 price(1000)를 썼어요. 받은 이름 p를 써야 넘겨준 값으로 계산해요.' },
    { t: '함수가 닫히지 않았어요', q: '수가 짝수인지 TRUE, FALSE로 알려 주는 함수를 만들려고 했어요.', kind: 'error',
      code: 'is_even <- function(n) {\n  n %% 2 == 0\n\ncat(is_even(4), "\\n")\ncat(is_even(7), "\\n")', fix: 'is_even <- function(n) {\n  n %% 2 == 0\n}\ncat(is_even(4), "\\n")\ncat(is_even(7), "\\n")', bad: [3],
      out: 'TRUE\nFALSE', hint: '여는 중괄호의 짝을 찾아봐요.', why: '함수의 몸통을 여는 { 만 있고 닫는 } 가 없어서 R이 코드가 덜 끝났다며 오류를 냈어요.' }
  ],
  u7: [
    { t: '글자 수가 1이래요', q: '「banana」가 몇 글자인지(6) 세려고 했어요.', kind: 'logic',
      code: 'word <- "banana"\nn <- length(word)\ncat("글자 수:", n, "\\n")', fix: 'word <- "banana"\nn <- nchar(word)\ncat("글자 수:", n, "\\n")', bad: [2],
      out: '글자 수: 6', hint: '「값이 몇 개인가」와 「글자가 몇 개인가」는 다른 질문이에요.', why: 'length()는 벡터 안 값의 개수라 글자 하나짜리 묶음은 1이에요. 글자 수는 nchar()로 세요.' },
    { t: '달 앞에 빼기 기호', q: '날짜 「2026-12-25」에서 달 「12」만 잘라 내려고 했어요.', kind: 'logic',
      code: 'day <- "2026-12-25"\nmonth <- substr(day, 5, 7)\ncat("달:", month, "\\n")', fix: 'day <- "2026-12-25"\nmonth <- substr(day, 6, 7)\ncat("달:", month, "\\n")', bad: [2],
      out: '달: 12', hint: '글자 위치를 1부터 하나씩 손가락으로 세어 봐요.', why: '5번째 글자는 「-」라서 「-12」가 나왔어요. R은 글자 위치도 1부터 세니 「1」은 6번째, 「2」는 7번째예요.' },
    { t: '글자는 더할 수 없어요', q: '「코딩」과 「랩」을 이어 「코딩랩」을 만들려고 했어요.', kind: 'error',
      code: 'first <- "코딩"\nlast <- "랩"\nname <- first + last\ncat(name, "\\n")', fix: 'first <- "코딩"\nlast <- "랩"\nname <- paste0(first, last)\ncat(name, "\\n")', bad: [3],
      out: '코딩랩', hint: 'R에서 + 는 수에만 쓸 수 있어요.', why: 'R은 글자에 + 를 쓰면 「수가 아닌 값」이라며 오류를 내요. 글자를 빈칸 없이 이을 때는 paste0()을 써요.' }
  ],
  u8: [
    { t: '3에서 다 멈춰요', q: '1부터 6까지 찍되 3만 빼고 찍으려고 했어요.', kind: 'logic',
      code: 'for (i in 1:6) {\n  if (i == 3) {\n    break\n  }\n  cat(i, "")\n}\ncat("\\n")', fix: 'for (i in 1:6) {\n  if (i == 3) {\n    next\n  }\n  cat(i, "")\n}\ncat("\\n")', bad: [3],
      out: '1 2 4 5 6', hint: '반복을 「통째로 끝내기」와 「이번만 건너뛰기」는 다른 말이에요.', why: 'break는 반복 전체를 끝내서 1, 2만 찍혔어요. 이번 차례만 건너뛰려면 next를 써요.' },
    { t: '나머지 기호가 반쪽', q: '1부터 10까지 중 짝수가 몇 개인지(5개) 세려고 했어요.', kind: 'error',
      code: 'count <- 0\nfor (i in 1:10) {\n  if (i % 2 == 0) {\n    count <- count + 1\n  }\n}\ncat("짝수 개수:", count, "\\n")', fix: 'count <- 0\nfor (i in 1:10) {\n  if (i %% 2 == 0) {\n    count <- count + 1\n  }\n}\ncat("짝수 개수:", count, "\\n")', bad: [3],
      out: '짝수 개수: 5', hint: 'R에서 나머지를 구하는 기호는 다른 언어와 모양이 조금 달라요.', why: 'R의 나머지 기호는 %% 처럼 두 개를 붙여 써요. % 하나만 쓰면 R이 읽지 못해 오류가 나요.' },
    { t: '구구단이 이상해요', q: '2단과 3단을 1부터 3까지만 찍으려고 했어요.', kind: 'logic',
      code: 'for (i in 2:3) {\n  for (j in 1:3) {\n    cat(i, "x", j, "=", i * i, "\\n")\n  }\n}', fix: 'for (i in 2:3) {\n  for (j in 1:3) {\n    cat(i, "x", j, "=", i * j, "\\n")\n  }\n}', bad: [3],
      out: '2 x 1 = 2\n2 x 2 = 4\n2 x 3 = 6\n3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9', hint: '찍히는 식과 실제로 곱하는 두 수가 같은지 봐요.', why: '안쪽 반복의 변수는 j인데 i * i를 계산해서 단의 제곱만 나왔어요. i * j로 바꿔야 해요.' }
  ],
  u9: [
    { t: '줄과 칸이 바뀌었어요', q: '표에서 1번 학생(첫째 줄)의 점수 합계 235를 구하려고 했어요.', kind: 'logic',
      code: 'm <- matrix(c(80, 90, 70, 60, 85, 95), nrow = 2)\ntotal <- sum(m[, 1])\ncat("1번 학생 합계:", total, "\\n")', fix: 'm <- matrix(c(80, 90, 70, 60, 85, 95), nrow = 2)\ntotal <- sum(m[1, ])\ncat("1번 학생 합계:", total, "\\n")', bad: [2],
      out: '1번 학생 합계: 235', hint: '대괄호 안 쉼표 앞은 줄, 뒤는 칸이에요.', why: 'm[, 1]은 첫째 칸(첫 과목) 전체라 두 학생의 첫 과목을 더했어요. 첫째 줄 전체는 m[1, ]이에요.' },
    { t: '없는 줄을 찾아요', q: '2번 학생(둘째 줄)의 3번째 과목(셋째 칸) 점수 95를 찍으려고 했어요.', kind: 'error',
      code: 'm <- matrix(c(80, 90, 70, 60, 85, 95), nrow = 2)\ncat("줄 수:", nrow(m), "\\n")\ncat("점수:", m[3, 2], "\\n")', fix: 'm <- matrix(c(80, 90, 70, 60, 85, 95), nrow = 2)\ncat("줄 수:", nrow(m), "\\n")\ncat("점수:", m[2, 3], "\\n")', bad: [3],
      out: '줄 수: 2\n점수: 95', hint: '이 표는 줄이 몇 개인지 먼저 확인해 봐요.', why: '표는 줄이 2개뿐인데 3번째 줄을 찾아서 「범위를 벗어났다」는 오류가 났어요. 대괄호는 [줄, 칸] 차례로 써요.' },
    { t: '과목별인데 학생별', q: '과목(칸)마다 점수 합계를 구하려고 했어요.', kind: 'logic',
      code: 'm <- matrix(c(80, 90, 70, 60, 85, 95), nrow = 2)\ntotal <- rowSums(m)\ncat("과목별 합계:", total, "\\n")', fix: 'm <- matrix(c(80, 90, 70, 60, 85, 95), nrow = 2)\ntotal <- colSums(m)\ncat("과목별 합계:", total, "\\n")', bad: [2],
      out: '과목별 합계: 170 130 180', hint: 'row는 줄, col은 칸이라는 뜻이에요.', why: 'rowSums()는 줄(학생)마다 더해서 값이 두 개 나왔어요. 칸(과목)마다 더하려면 colSums()를 써요.' }
  ],
  u10: [
    { t: '낮은 점수부터 나와요', q: '점수를 높은 것부터 차례로 찍으려고 했어요.', kind: 'logic',
      code: 'scores <- c(70, 95, 80, 60)\nbest <- sort(scores)\ncat("높은 점수부터:", best, "\\n")', fix: 'scores <- c(70, 95, 80, 60)\nbest <- sort(scores, decreasing = TRUE)\ncat("높은 점수부터:", best, "\\n")', bad: [2],
      out: '높은 점수부터: 95 80 70 60', hint: 'sort()가 아무 말 없이 정렬할 때의 기본 차례를 떠올려 봐요.', why: 'sort()는 기본으로 작은 수부터 정렬해요. 큰 수부터 보려면 decreasing = TRUE를 함께 넘겨요.' },
    { t: '칸 꺼내기 괄호', q: '가장 싼 물건의 이름 「우유」를 찍으려고 했어요.', kind: 'error',
      code: 'items <- c("우유", "빵", "달걀")\nprices <- c(1500, 2000, 3500)\ncheap <- which.min(prices)\ncat("가장 싼 것:", items(cheap), "\\n")', fix: 'items <- c("우유", "빵", "달걀")\nprices <- c(1500, 2000, 3500)\ncheap <- which.min(prices)\ncat("가장 싼 것:", items[cheap], "\\n")', bad: [4],
      out: '가장 싼 것: 우유', hint: '함수를 부를 때와 칸을 꺼낼 때 쓰는 괄호는 모양이 달라요.', why: '둥근 괄호를 쓰면 R은 items라는 함수를 부르는 줄 알고 「함수를 찾을 수 없다」고 해요. 벡터의 칸은 대괄호 [ ]로 꺼내요.' },
    { t: '이름이 모두 NA', q: '점수가 낮은 학생부터 이름을 차례로 찍으려고 했어요.', kind: 'logic',
      code: 'kids <- c("지민", "민수", "서연")\nscores <- c(70, 95, 80)\ncat("낮은 점수부터:", kids[sort(scores)], "\\n")', fix: 'kids <- c("지민", "민수", "서연")\nscores <- c(70, 95, 80)\ncat("낮은 점수부터:", kids[order(scores)], "\\n")', bad: [3],
      out: '낮은 점수부터: 지민 서연 민수', hint: '정렬한 「값」이 필요한지, 정렬한 「칸 번호」가 필요한지 생각해 봐요.', why: 'sort()는 점수 70, 80, 95를 돌려줘서 kids의 70번째 칸 같은 없는 칸을 찾아 NA가 나왔어요. order()는 칸 번호 1, 3, 2를 돌려줘요.' }
  ],
  u11: [
    { t: '이름이 안 나와요', q: '반려동물의 이름과 나이를 찍으려고 했는데 이름이 비어 있어요.', kind: 'logic',
      code: 'pet <- list(name = "초코", age = 3)\ncat("이름:", pet$nmae, "\\n")\ncat("나이:", pet$age, "\\n")', fix: 'pet <- list(name = "초코", age = 3)\ncat("이름:", pet$name, "\\n")\ncat("나이:", pet$age, "\\n")', bad: [2],
      out: '이름: 초코\n나이: 3', hint: '$ 뒤의 이름표를 리스트를 만들 때 쓴 이름표와 한 글자씩 비교해 봐요.', why: '없는 이름표를 $로 찾으면 R은 오류 없이 NULL(아무것도 없음)을 줘서 빈칸이 찍혔어요. 이름표 철자를 정확히 맞춰야 해요.' },
    { t: '꺼낸 것이 아직 리스트', q: '반려동물의 내년 나이 4를 계산하려고 했어요.', kind: 'error',
      code: 'pet <- list(name = "초코", age = 3)\nnext_age <- pet["age"] + 1\ncat("내년 나이:", next_age, "\\n")', fix: 'pet <- list(name = "초코", age = 3)\nnext_age <- pet[["age"]] + 1\ncat("내년 나이:", next_age, "\\n")', bad: [2],
      out: '내년 나이: 4', hint: '대괄호를 한 겹 쓸 때와 두 겹 쓸 때 꺼내지는 것이 달라요.', why: '대괄호 한 겹은 값을 담은 작은 리스트를 꺼내서 수처럼 더할 수 없었어요. 두 겹 [[ ]]를 써야 안의 값 3이 나와요.' },
    { t: '학년이 안 바뀌어요', q: '지민이의 학년을 6으로 바꾸려고 했는데 5가 그대로예요.', kind: 'logic',
      code: 'info <- list(name = "지민", grade = 5)\ninfo$grad <- 6\ncat("학년:", info$grade, "\\n")\ncat("항목 수:", length(info), "\\n")', fix: 'info <- list(name = "지민", grade = 5)\ninfo$grade <- 6\ncat("학년:", info$grade, "\\n")\ncat("항목 수:", length(info), "\\n")', bad: [2],
      out: '학년: 6\n항목 수: 2', hint: '항목 수가 왜 하나 늘었는지 살펴봐요.', why: '없는 이름표 grad에 값을 넣으면 R은 새 항목을 하나 더 만들어요. 그래서 grade는 그대로 5였고 항목이 3개가 됐어요.' }
  ],
  p: [
    { t: '없는 넷째 학생', q: '세 학생 중 60점 이상인 학생 수(2명)를 세려고 했어요.', kind: 'error',
      code: 'scores <- c(80, 55, 90)\npass <- 0\nfor (i in 1:4) {\n  if (scores[i] >= 60) {\n    pass <- pass + 1\n  }\n}\ncat("통과:", pass, "명\\n")', fix: 'scores <- c(80, 55, 90)\npass <- 0\nfor (i in 1:length(scores)) {\n  if (scores[i] >= 60) {\n    pass <- pass + 1\n  }\n}\ncat("통과:", pass, "명\\n")', bad: [3],
      out: '통과: 2 명', hint: '반복이 몇 번 도는지와 점수가 몇 개인지 비교해 봐요.', why: '점수는 3개인데 4번 돌아서 scores[4]가 NA가 됐고, if는 NA로 참과 거짓을 정할 수 없어 오류가 났어요. length(scores)까지만 돌아요.' },
    { t: '영수증 합계가 너무 커요', q: '분식 세 가지의 값과 개수로 영수증 합계 15500원을 구하려고 했어요.', kind: 'logic',
      code: 'price <- c(3000, 3500, 2000)\ncount <- c(2, 1, 3)\ntotal <- sum(price) * sum(count)\ncat("합계:", total, "원\\n")', fix: 'price <- c(3000, 3500, 2000)\ncount <- c(2, 1, 3)\ntotal <- sum(price * count)\ncat("합계:", total, "원\\n")', bad: [3],
      out: '합계: 15500 원', hint: '메뉴마다 「값 곱하기 개수」를 먼저 해야 하지 않을까요?', why: '값을 모두 더한 것과 개수를 모두 더한 것을 곱하면 엉뚱한 수가 나와요. price * count로 메뉴마다 곱한 뒤 더해야 해요.' },
    { t: '리스트는 바로 못 더해요', q: '장바구니 리스트에 든 값을 모두 더해 4700원을 구하려고 했어요.', kind: 'error',
      code: 'cart <- list(apple = 1200, milk = 1500, bread = 2000)\ntotal <- sum(cart)\ncat("장바구니 합계:", total, "\\n")', fix: 'cart <- list(apple = 1200, milk = 1500, bread = 2000)\ntotal <- sum(unlist(cart))\ncat("장바구니 합계:", total, "\\n")', bad: [2],
      out: '장바구니 합계: 4700', hint: '리스트를 수가 든 벡터로 먼저 펴 주는 함수가 있어요.', why: 'sum()은 리스트를 바로 더하지 못해 오류를 내요. unlist()로 리스트를 벡터로 편 뒤 더하면 돼요.' }
  ]
};
