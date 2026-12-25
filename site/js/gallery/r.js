// 예제 갤러리 — R 작품 40개(글자 그림·생활 도구·놀이·암호·수학·과학 각 10개).
// 자료 모양은 ./index.js 맨 위 주석, 형식 규칙은 ../gallery-check.js 의 galleryProblems.
// out 은 진짜 R(webR)로 돌린 결과 그대로다(node tools/check-gallery.mjs r 로 확인).
// R 다운 방법: 벡터로 한꺼번에 계산하고, strrep·paste·sprintf 로 줄을 만들어 cat·writeLines 로 찍는다.
export const works = [
  // ───────── 🎨 글자 그림 ─────────
  {
    id: 'g-pyramid', cat: 'art', t: '별 피라미드', lv: 1, unit: 'u5',
    d: '별(*)을 한 줄씩 늘려 쌓은 피라미드예요. 반복 없이 층 번호 벡터 1:n 으로 모든 줄을 한꺼번에 만들어요.',
    code: String.raw`n <- 5          # 층 수
i <- 1:n        # 층 번호 1, 2, 3, 4, 5 를 한꺼번에
# 빈칸은 줄어들고, 별은 2개씩 늘어나요
writeLines(paste0(strrep(' ', n - i), strrep('*', 2 * i - 1)))`,
    out: "    *\n   ***\n  *****\n *******\n*********\n",
    tr: ['n 을 8로 바꿔 더 높은 피라미드를 만들어 봐요.', "'*' 를 '#' 이나 'A' 같은 다른 글자로 바꿔 봐요.", '별 개수 2 * i - 1 을 i 로 바꾸면 모양이 어떻게 달라지는지 확인해 봐요.']
  },
  {
    id: 'g-diamond', cat: 'art', t: '다이아몬드', lv: 2, unit: 'u5',
    d: '층 번호를 1, 2, 3, 4, 5, 4, 3, 2, 1 처럼 올라갔다 내려오게 이어 붙이면 피라미드 식 한 줄로 다이아몬드가 돼요.',
    code: String.raw`n <- 5
i <- c(1:n, (n - 1):1)   # 올라갔다 내려오는 층 번호
writeLines(paste0(strrep(' ', n - i), strrep('*', 2 * i - 1)))`,
    out: "    *\n   ***\n  *****\n *******\n*********\n *******\n  *****\n   ***\n    *\n",
    tr: ['n 을 3으로 바꿔 작은 다이아몬드를 만들어 봐요.', 'i 를 c(1:n, 1:n) 으로 바꾸면 어떤 모양이 되는지 예상하고 실행해 봐요.', "strrep('*', …) 를 strrep('o', …) 로 바꿔 구슬 다이아몬드를 만들어 봐요."]
  },
  {
    id: 'g-hourglass', cat: 'art', t: '모래시계', lv: 2, unit: 'u5',
    d: '층 번호를 5, 4, 3, 2, 1, 2, 3, 4, 5 처럼 내려갔다 올라오게 만들면 가운데가 잘록한 모래시계가 돼요.',
    code: String.raw`n <- 5
i <- c(n:1, 2:n)   # 줄어들었다 다시 늘어나는 층 번호
# 가운데 한 칸은 이미 n:1 에서 찍었으니 2부터 시작해요
writeLines(paste0(strrep(' ', n - i), strrep('#', 2 * i - 1)))`,
    out: "#########\n #######\n  #####\n   ###\n    #\n   ###\n  #####\n #######\n#########\n",
    tr: ['n 을 7로 바꿔 더 큰 모래시계를 만들어 봐요.', 'c(n:1, 2:n) 을 c(n:1, 1:n) 으로 바꾸면 가운데가 어떻게 되는지 봐요.', "'#' 대신 ':' 을 넣어 모래알처럼 꾸며 봐요."]
  },
  {
    id: 'g-checker', cat: 'art', t: '체크무늬 판', lv: 1, unit: 'u4',
    d: '줄 번호와 칸 번호를 더해 짝수면 검은 칸(##), 홀수면 빈칸으로 칠해요. 한 줄의 칸 8개는 ifelse 로 한꺼번에 정해요.',
    code: String.raw`rows <- 6
cols <- 8
for (r in 1:rows) {
  # 줄 번호 + 칸 번호가 짝수면 검은 칸
  cell <- ifelse((r + 1:cols) %% 2 == 0, '##', '  ')
  cat(cell, '\n', sep = '')
}`,
    out: "##  ##  ##  ##  \n  ##  ##  ##  ##\n##  ##  ##  ##  \n  ##  ##  ##  ##\n##  ##  ##  ##  \n  ##  ##  ##  ##\n",
    tr: ['rows 와 cols 를 8로 바꿔 진짜 체스판 크기로 만들어 봐요.', "'##' 를 '[]' 로 바꿔 다른 무늬를 만들어 봐요.", '%% 2 를 %% 3 으로 바꾸면 줄무늬가 어떻게 바뀌는지 봐요.']
  },
  {
    id: 'g-numtri', cat: 'art', t: '숫자 삼각형', lv: 1, unit: 'u4',
    d: '줄마다 1부터 그 줄 번호까지의 수를 찍어 숫자로 된 삼각형을 만들어요. 1:i 하나로 한 줄이 통째로 나와요.',
    code: String.raw`n <- 6
for (i in 1:n) {
  cat(1:i, '\n')   # 1부터 i 까지를 한 줄에
}`,
    out: "1 \n1 2 \n1 2 3 \n1 2 3 4 \n1 2 3 4 5 \n1 2 3 4 5 6 \n",
    tr: ['n 을 9로 바꿔 더 큰 삼각형을 만들어 봐요.', '1:i 를 i:1 로 바꿔 거꾸로 세는 삼각형을 만들어 봐요.', '1:i 를 rep(i, i) 로 바꾸면 어떤 무늬가 나오는지 봐요.']
  },
  {
    id: 'g-heart', cat: 'art', t: '수학으로 그린 하트', lv: 3, unit: 'u8',
    d: '하트 곡선의 식 (x² + y² − 1)³ − x²y³ ≤ 0 을 만족하는 점에만 별을 찍어요. 한 줄의 x 41개를 벡터로 한꺼번에 검사해요.',
    code: String.raw`xs <- seq(-1.4, 1.4, by = 0.07)   # 한 줄에 놓일 x 값 41개
for (y in seq(1.2, -0.9, by = -0.15)) {
  # 하트 식을 x 41개에 한꺼번에 계산해요
  inside <- (xs^2 + y^2 - 1)^3 - xs^2 * y^3 <= 0
  cat(ifelse(inside, '*', ' '), '\n', sep = '')
}`,
    out: "          ******         ******          \n       ************* *************       \n     *******************************     \n     *******************************     \n    *********************************    \n    *********************************    \n     *******************************     \n     *******************************     \n      *****************************      \n       ***************************       \n         ***********************         \n           *******************           \n             ***************             \n                *********                \n                   ***                   \n",
    tr: ["'*' 대신 '@' 나 'v' 로 하트를 칠해 봐요.", 'by = 0.07 을 by = 0.05 로 바꿔 하트를 가로로 늘려 봐요.', "ifelse 의 ' ' 를 '.' 으로 바꿔 하트 바깥도 채워 봐요."]
  },
  {
    id: 'g-banner', cat: 'art', t: '큰 글자 배너', lv: 3, unit: 'u11',
    d: '글자마다 5줄짜리 모양을 이름 붙은 리스트에 담아 두고, 낱말의 글자 모양을 줄별로 옆으로 이어 붙여 큰 배너를 찍어요.',
    code: String.raw`font <- list(
  C = c(' ####', '#    ', '#    ', '#    ', ' ####'),
  O = c(' ### ', '#   #', '#   #', '#   #', ' ### '),
  D = c('#### ', '#   #', '#   #', '#   #', '#### '),
  E = c('#####', '#    ', '#### ', '#    ', '#####'))
chars <- strsplit('CODE', '')[[1]]   # 낱말을 글자로 나누기
for (row in 1:5) {
  # 글자마다 row 번째 줄을 꺼내 옆으로 이어 붙여요
  parts <- sapply(chars, function(ch) font[[ch]][row])
  cat(paste(parts, collapse = '  '), '\n')
}`,
    out: " ####   ###   ####   ##### \n#      #   #  #   #  #     \n#      #   #  #   #  ####  \n#      #   #  #   #  #     \n ####   ###   ####   ##### \n",
    tr: ["'CODE' 를 'DOC' 나 'ODE' 로 바꿔 봐요(font 에 있는 글자만 써요).", "collapse = '  ' 를 collapse = ' | ' 로 바꿔 글자 사이를 꾸며 봐요.", "font 에 L = c('#    ', '#    ', '#    ', '#    ', '#####') 를 더해 'COLD' 를 찍어 봐요."]
  },
  {
    id: 'g-bars', cat: 'art', t: '막대그래프', lv: 2, unit: 'u5',
    d: '좋아하는 과일 투표 결과를 이름 붙은 벡터에 담고, 표 수만큼 # 를 늘어놓아 막대그래프를 그려요. 다섯 줄을 한 번에 만들어요.',
    code: String.raw`votes <- c(apple = 7, banana = 4, grape = 9, melon = 2, peach = 6)
# 이름, 막대, 표 수를 다섯 줄 한꺼번에
writeLines(sprintf('%-7s|%s %d', names(votes), strrep('#', votes), votes))
cat('total:', sum(votes), ' top:', names(which.max(votes)), '\n')`,
    out: "apple  |####### 7\nbanana |#### 4\ngrape  |######### 9\nmelon  |## 2\npeach  |###### 6\ntotal: 28  top: grape \n",
    tr: ['votes 에 kiwi = 5 를 더해 막대를 하나 늘려 봐요.', "strrep('#', votes) 를 strrep('=', votes * 2) 로 바꿔 막대를 두 배로 늘려 봐요.", 'votes 를 sort(votes) 로 정렬한 뒤 그려서 작은 막대부터 나오게 해 봐요.']
  },
  {
    id: 'g-wave', cat: 'art', t: '사인 물결', lv: 2, unit: 'u5',
    d: 'sin 값을 0부터 2π 까지 17개 한꺼번에 구해 빈칸 수로 바꾸면, 별이 오른쪽 왼쪽으로 출렁이는 물결이 그려져요.',
    code: String.raw`t <- seq(0, 2 * pi, length.out = 17)   # 한 바퀴를 17조각으로
pos <- round(10 + 9 * sin(t))           # sin 값을 빈칸 수(1~19)로
writeLines(paste0(strrep(' ', pos), '*'))`,
    out: "          *\n             *\n                *\n                  *\n                   *\n                  *\n                *\n             *\n          *\n       *\n    *\n  *\n *\n  *\n    *\n       *\n          *\n",
    tr: ['length.out = 17 을 33 으로 바꿔 물결을 더 촘촘하게 그려 봐요.', 'sin(t) 를 cos(t) 로 바꾸면 물결이 어디서 시작하는지 봐요.', 'seq 의 2 * pi 를 4 * pi 로 바꿔 물결을 두 번 출렁이게 해 봐요.']
  },
  {
    id: 'g-spiral', cat: 'art', t: '나선 숫자표', lv: 3, unit: 'u9',
    d: '빈 행렬에 1부터 차례로 수를 채우며 오른쪽 → 아래 → 왼쪽 → 위로 돌아요. 벽이나 이미 채운 칸을 만나면 방향을 바꿔요.',
    code: String.raw`n <- 5
m <- matrix(0, n, n)
dr <- c(0, 1, 0, -1); dc <- c(1, 0, -1, 0)   # 오른쪽, 아래, 왼쪽, 위
r <- 1; col <- 1; d <- 1
for (k in 1:(n * n)) {
  m[r, col] <- k
  nr <- r + dr[d]; nc <- col + dc[d]
  # 판 밖이거나 이미 채운 칸이면 방향 바꾸기
  if (nr < 1 || nr > n || nc < 1 || nc > n || m[nr, nc] != 0) {
    d <- d %% 4 + 1
    nr <- r + dr[d]; nc <- col + dc[d]
  }
  r <- nr; col <- nc
}
for (i in 1:n) cat(sprintf('%2d', m[i, ]), '\n')`,
    out: " 1  2  3  4  5 \n16 17 18 19  6 \n15 24 25 20  7 \n14 23 22 21  8 \n13 12 11 10  9 \n",
    tr: ['n 을 4나 6으로 바꿔 다른 크기의 나선을 만들어 봐요.', "n 을 10 으로 바꾸면 줄이 흐트러져요. '%2d' 를 '%3d' 로 고쳐 맞춰 봐요.", 'dr 과 dc 를 서로 바꿔 넣어 아래부터 도는 나선을 만들어 봐요.']
  },

  // ───────── 🧰 생활 도구 ─────────
  {
    id: 'g-calendar', cat: 'life', t: '2027년 1월 달력', lv: 2, unit: 'u9',
    d: 'as.Date 로 1일이 무슨 요일인지 알아낸 뒤, 앞 빈칸과 날짜 31개를 7칸짜리 행렬에 줄줄이 채워 달력을 만들어요.',
    code: String.raw`first <- as.Date('2027-01-01')
start <- as.numeric(format(first, '%w'))   # 요일 번호(일요일 = 0)
cat('Jan 1 is', weekdays(first), '\n')
cat(' Su Mo Tu We Th Fr Sa\n')
cells <- c(rep('', start), 1:31)              # 앞 빈칸 + 날짜
cells <- c(cells, rep('', -length(cells) %% 7)) # 7칸씩 딱 맞게 채우기
week <- matrix(sprintf('%3s', cells), ncol = 7, byrow = TRUE)
for (i in 1:nrow(week)) cat(week[i, ], '\n', sep = '')`,
    out: "Jan 1 is Friday \n Su Mo Tu We Th Fr Sa\n                 1  2\n  3  4  5  6  7  8  9\n 10 11 12 13 14 15 16\n 17 18 19 20 21 22 23\n 24 25 26 27 28 29 30\n 31                  \n",
    tr: ["'2027-01-01' 을 '2027-02-01' 로, 1:31 을 1:28 로 바꿔 2월 달력을 만들어 봐요.", '내 생일이 있는 달의 1일 날짜를 넣어 그 달 달력을 만들어 봐요.', "cat(' Su Mo …') 줄을 지우고, 첫 줄을 cat(format(first, '%Y %B'), '\\n') 로 바꿔 봐요."]
  },
  {
    id: 'g-report', cat: 'life', t: '성적표', lv: 2, unit: 'u9',
    d: '세 학생의 국어·영어·수학 점수를 이름표 달린 행렬에 담아요. rowMeans 는 학생별, colMeans 는 과목별 평균을 한 번에 구해요.',
    code: String.raw`scores <- matrix(c(92, 85, 88,
                   75, 90, 82,
                   88, 94, 97), nrow = 3, byrow = TRUE,
                 dimnames = list(c('Mina', 'Joon', 'Sora'), c('kor', 'eng', 'math')))
avg <- rowMeans(scores)   # 학생마다 평균을 한꺼번에
cat('name   kor eng math   avg\n')
writeLines(sprintf('%-5s %4d%4d%5d %6.1f', rownames(scores),
                   scores[, 1], scores[, 2], scores[, 3], avg))
cat('class avg:', round(colMeans(scores), 1), '\n')   # 과목마다 평균`,
    out: "name   kor eng math   avg\nMina    92  85   88   88.3\nJoon    75  90   82   82.3\nSora    88  94   97   93.0\nclass avg: 85 89.7 89 \n",
    tr: ["matrix 에 80, 77, 95 를 더하고 nrow 를 4, 이름에 'Hana' 를 넣어 학생을 늘려 봐요.", "%6.1f 를 %6.2f 로 바꿔 소수 둘째 자리까지 보여 봐요.", "평균이 90 이상인 학생 이름만 찍어 봐요(힌트: rownames(scores)[avg >= 90])."]
  },
  {
    id: 'g-allowance', cat: 'life', t: '용돈 기록장', lv: 1, unit: 'u5',
    d: '들어온 돈은 +, 나간 돈은 − 로 적어 두고 cumsum(누적 합)을 쓰면 기록마다 남은 돈이 한꺼번에 계산돼요.',
    code: String.raw`start <- 20000                            # 처음 용돈
item <- c('snack', 'book', 'gift', 'bus')
amount <- c(-1500, -8000, 5000, -1250)    # 들어오면 +, 나가면 -
left <- start + cumsum(amount)            # 차례로 더한 값을 한꺼번에
writeLines(sprintf('%-6s %+6d  left %d', item, amount, left))
cat('final:', left[length(left)], 'won\n')`,
    out: "snack   -1500  left 18500\nbook    -8000  left 10500\ngift    +5000  left 15500\nbus     -1250  left 14250\nfinal: 14250 won\n",
    tr: ['처음 용돈 start 를 30000 으로 바꿔 봐요.', "item 에 'movie', amount 에 -9000 을 더해 기록을 하나 늘려 봐요.", '남은 돈이 가장 적었던 때를 min(left) 로 찾아 찍어 봐요.']
  },
  {
    id: 'g-convert', cat: 'life', t: '단위 바꾸기', lv: 1, unit: 'u5',
    d: '키 여러 개를 인치로, 온도 여러 개를 화씨로 바꿔요. 벡터에 공식을 한 번만 쓰면 모든 값이 한꺼번에 바뀌어요.',
    code: String.raw`cm <- c(150, 160, 170, 180)
inch <- cm / 2.54                 # 1인치 = 2.54cm, 네 개를 한꺼번에
writeLines(sprintf('%d cm = %.1f inch', cm, inch))
c_deg <- c(-10, 0, 25, 100)
f_deg <- c_deg * 9 / 5 + 32       # 섭씨 → 화씨
writeLines(sprintf('%4d C = %5.1f F', c_deg, f_deg))`,
    out: "150 cm = 59.1 inch\n160 cm = 63.0 inch\n170 cm = 66.9 inch\n180 cm = 70.9 inch\n -10 C =  14.0 F\n   0 C =  32.0 F\n  25 C =  77.0 F\n 100 C = 212.0 F\n",
    tr: ['cm 에 우리 가족의 키를 넣어 봐요.', '%.1f 를 %.0f 로 바꾸면 결과가 어떻게 달라지는지 봐요.', 'km 벡터 c(1, 5, 10) 을 마일(1마일은 약 1.609km)로 바꾸는 줄을 더 만들어 봐요.']
  },
  {
    id: 'g-discount', cat: 'life', t: '할인 계산기', lv: 1, unit: 'u2',
    d: '할인율을 여러 개 벡터로 넣으면 깎이는 돈과 내야 할 돈이 할인율마다 한꺼번에 계산돼요. 할인 금액은 값 × 할인율 ÷ 100 이에요.',
    code: String.raw`price <- 32000
rate <- c(10, 15, 30)          # 할인율(%) 세 가지
sale <- price * rate / 100     # 깎이는 돈
writeLines(sprintf('%2d%% off: -%d won, pay %d won', rate, sale, price - sale))`,
    out: "10% off: -3200 won, pay 28800 won\n15% off: -4800 won, pay 27200 won\n30% off: -9600 won, pay 22400 won\n",
    tr: ['rate 에 50 을 더해 반값 할인도 계산해 봐요.', 'price 에 갖고 싶은 물건 값을 넣어 봐요.', '할인 뒤에 2000원 쿠폰을 한 번 더 빼도록 price - sale - 2000 으로 고쳐 봐요.']
  },
  {
    id: 'g-dutch', cat: 'life', t: '더치페이 계산', lv: 2, unit: 'u3',
    d: '전체 금액을 사람 수로 나누되 100원 아래는 버려서 한 사람 몫을 정해요. 남는 돈은 계산한 사람이 내요. %/% 는 몫만 구해요.',
    code: String.raw`total <- 50000
people <- 3
each <- total %/% people %/% 100 * 100   # 100원 아래는 버리기
rest <- total - each * people
won <- function(x) format(x, big.mark = ',')   # 50,000 처럼 쉼표 넣기
cat('total    :', won(total), '\n')
cat('each pays:', won(each), '\n')
if (rest > 0) {
  cat('leftover :', won(rest), '-> host pays\n')
}`,
    out: "total    : 50,000 \neach pays: 16,600 \nleftover : 200 -> host pays\n",
    tr: ['people 을 4로 바꿔 네 명이 나눠 봐요.', '%/% 100 * 100 을 %/% 1000 * 1000 으로 바꿔 1000원 단위로 맞춰 봐요.', "rest 가 0 이면 'no leftover' 가 찍히도록 else 를 붙여 봐요."]
  },
  {
    id: 'g-clock', cat: 'life', t: '몇 분 뒤 몇 시?', lv: 2, unit: 'u2',
    d: '시각을 모두 분으로 바꿔 더한 뒤, 60으로 나눈 몫은 시, 나머지는 분으로 되돌려요. 여러 경우를 벡터로 한꺼번에 계산해요.',
    code: String.raw`h <- 14; m <- 35                 # 지금 시각
after <- c(45, 150, 600)          # 몇 분 뒤
total <- h * 60 + m + after       # 모두 분으로 바꿔 더하기
hh <- total %/% 60 %% 24          # 몫은 시(24시가 넘으면 0시부터)
mm <- total %% 60                 # 나머지는 분
writeLines(sprintf('%d:%02d + %3d min = %d:%02d', h, m, after, hh, mm))`,
    out: "14:35 +  45 min = 15:20\n14:35 + 150 min = 17:05\n14:35 + 600 min = 0:35\n",
    tr: ['h, m 을 지금 시각으로 바꿔 봐요.', 'after 에 1440(하루)을 더하면 어떻게 나오는지 봐요.', '%02d 를 %d 로 바꾸면 시각이 어떻게 보이는지 확인해 봐요.']
  },
  {
    id: 'g-receipt', cat: 'life', t: '분식집 영수증', lv: 3, unit: 'u11',
    d: '메뉴 값과 주문 개수를 이름표 달린 벡터에 넣고, 이름으로 짝지어 한꺼번에 곱해요. formatC 로 오른쪽 맞춤과 천 단위 쉼표를 넣어요.',
    code: String.raw`menu  <- c(tteokbokki = 4500, gimbap = 3000, soda = 1500)
order <- c(tteokbokki = 2, gimbap = 1, soda = 3)
cost <- menu[names(order)] * order     # 이름표로 짝지어 곱하기
won <- function(x) formatC(x, format = 'd', big.mark = ',', width = 10)
line <- function(ch) cat(strrep(ch, 26), '\n', sep = '')
line('=')
writeLines(sprintf('%-12s%3d %s', names(order), order, won(cost)))
line('-')
cat(sprintf('%-15s %s', 'TOTAL', won(sum(cost))), '\n')
line('=')`,
    out: "==========================\ntteokbokki    2      9,000\ngimbap        1      3,000\nsoda          3      4,500\n--------------------------\nTOTAL               16,500 \n==========================\n",
    tr: ['order 의 soda 개수를 5로 바꿔 봐요.', 'menu 에 ramen = 4000 을, order 에도 ramen = 1 을 넣어 봐요.', '합계가 15000원 이상이면 1000원을 깎아 주는 줄을 TOTAL 앞에 넣어 봐요.']
  },
  {
    id: 'g-timetable', cat: 'life', t: '우리 반 시간표', lv: 3, unit: 'u9',
    d: '교시 × 요일 행렬에 과목을 담아 표로 찍어요. tt == "Math" 처럼 표 전체를 한 번에 비교하면 수학 시간을 바로 셀 수 있어요.',
    code: String.raw`tt <- matrix(c('Math', 'Eng',   'Sci',  'Kor',  'PE',
               'Kor',  'Math',  'Art',  'Eng',  'Math',
               'Sci',  'Music', 'Math', 'Soc',  'Eng',
               'Eng',  'Kor',   'PE',   'Math', 'Sci'), nrow = 4, byrow = TRUE)
colnames(tt) <- c('Mon', 'Tue', 'Wed', 'Thu', 'Fri')
cat('  |', paste(sprintf('%-6s', colnames(tt)), collapse = '|'), '\n', sep = '')
cat(strrep('-', 37), '\n', sep = '')
for (i in 1:nrow(tt)) {
  cat(i, ' |', paste(sprintf('%-6s', tt[i, ]), collapse = '|'), '\n', sep = '')
}
cat('Math classes:', sum(tt == 'Math'), '\n')     # 표 전체에서 세기
cat('Math per day:', colSums(tt == 'Math'), '\n') # 요일마다 세기`,
    out: "  |Mon   |Tue   |Wed   |Thu   |Fri   \n-------------------------------------\n1 |Math  |Eng   |Sci   |Kor   |PE    \n2 |Kor   |Math  |Art   |Eng   |Math  \n3 |Sci   |Music |Math  |Soc   |Eng   \n4 |Eng   |Kor   |PE    |Math  |Sci   \nMath classes: 5 \nMath per day: 1 1 1 1 1 \n",
    tr: ['tt 의 과목을 우리 반 시간표로 바꿔 봐요.', "'Math' 를 'Eng' 로 바꿔 영어 시간을 세어 봐요.", "5교시 과목 5개를 더하고 nrow 를 5로 바꿔 줄을 하나 늘려 봐요."]
  },
  {
    id: 'g-steps', cat: 'life', t: '걸음 수 기록', lv: 3, unit: 'u10',
    d: '한 주의 걸음 수를 막대로 그리고 목표를 넘은 날에 O 를 붙여요. which.max 로 가장 많이 걸은 날을, sort 로 1~3등을 찾아요.',
    code: String.raw`steps <- c(Mon = 6200, Tue = 8400, Wed = 10300, Thu = 5100,
           Fri = 12000, Sat = 9700, Sun = 7600)
goal <- 8000
mark <- ifelse(steps >= goal, 'O', '.')   # 목표를 넘으면 O
bar <- strrep('#', steps %/% 1000)         # 1000걸음 = 막대 1칸
writeLines(sprintf('%s %6d %-12s %s', names(steps), steps, bar, mark))
cat('average :', round(mean(steps)), '\n')
cat('best day:', names(which.max(steps)), '\n')
cat('top 3   :', names(sort(steps, decreasing = TRUE))[1:3], '\n')`,
    out: "Mon   6200 ######       .\nTue   8400 ########     O\nWed  10300 ##########   O\nThu   5100 #####        .\nFri  12000 ############ O\nSat   9700 #########    O\nSun   7600 #######      .\naverage : 8471 \nbest day: Fri \ntop 3   : Fri Wed Sat \n",
    tr: ['goal 을 10000 으로 올려 O 가 몇 개 남는지 봐요.', 'which.max 를 which.min 으로 바꾸고 글도 worst day 로 고쳐 봐요.', '목표를 넘은 날이 며칠인지 sum(steps >= goal) 로 세어 찍어 봐요.']
  },

  // ───────── 🎲 놀이·암호 ─────────
  {
    id: 'g-caesar', cat: 'game', t: '시저 암호', lv: 2, unit: 'u7',
    d: '알파벳을 정해진 칸 수만큼 밀어 비밀 글을 만들어요. chartr 는 글자 짝 목록대로 모든 글자를 한꺼번에 바꿔 줘요.',
    code: String.raw`text <- 'HELLO CODING'
key <- 3
from <- paste(LETTERS, collapse = '')                         # ABC...Z
to <- paste(LETTERS[(0:25 + key) %% 26 + 1], collapse = '')   # key 칸 민 알파벳
secret <- chartr(from, to, text)   # 글자를 한꺼번에 바꾸기
cat('plain :', text, '\n')
cat('key   :', to, '\n')
cat('secret:', secret, '\n')
cat('back  :', chartr(to, from, secret), '\n')   # 거꾸로 바꾸면 원래 글`,
    out: "plain : HELLO CODING \nkey   : DEFGHIJKLMNOPQRSTUVWXYZABC \nsecret: KHOOR FRGLQJ \nback  : HELLO CODING \n",
    tr: ['key 를 1이나 13으로 바꿔 봐요.', 'text 에 내 이름을 영어 대문자로 넣어 암호로 바꿔 봐요.', "text 를 'hello' 처럼 소문자로 쓰면 왜 안 바뀌는지 보고, toupper(text) 로 고쳐 봐요."]
  },
  {
    id: 'g-guess', cat: 'game', t: '숫자 맞히기', lv: 2, unit: 'u3',
    d: '정답보다 작으면 UP, 크면 DOWN 을 알려 주는 숫자 맞히기 놀이예요. readline 으로 미리 정해 둔 50, 25, 40, 37 을 읽어요.',
    code: String.raw`answer <- 37
tries <- 0
repeat {
  guess <- as.integer(readline())   # 한 줄 읽어 숫자로
  tries <- tries + 1
  if (guess < answer) {
    cat('guess ', guess, ': UP\n', sep = '')
  } else if (guess > answer) {
    cat('guess ', guess, ': DOWN\n', sep = '')
  } else {
    cat('guess ', guess, ': correct! ', tries, ' tries\n', sep = '')
    break   # 맞히면 반복 끝
  }
}`,
    stdin: ['50', '25', '40', '37'],
    out: "guess 50: DOWN\nguess 25: UP\nguess 40: DOWN\nguess 37: correct! 4 tries\n",
    tr: ['answer 를 바꾸고 입력 칸의 숫자도 그에 맞게 바꿔 봐요.', "tries 가 3 이하로 맞히면 'genius!' 가 함께 찍히게 해 봐요.", '정답과 차이가 5 이하일 때 close! 를 함께 알려 주게 abs(guess - answer) 를 써 봐요.']
  },
  {
    id: 'g-rps', cat: 'game', t: '가위바위보 다섯 판', lv: 1, unit: 'u3',
    d: '나와 친구가 낸 손을 벡터로 정해 두고, ifelse 로 다섯 판의 승부를 한꺼번에 가려요. 무엇이 무엇을 이기는지는 이름표로 적어 두었어요.',
    code: String.raw`me  <- c('rock', 'paper', 'scissors', 'rock', 'paper')
you <- c('scissors', 'paper', 'rock', 'paper', 'rock')
beats <- c(rock = 'scissors', paper = 'rock', scissors = 'paper')  # 이름이 값을 이겨요
result <- ifelse(me == you, 'draw', ifelse(beats[me] == you, 'win', 'lose'))
writeLines(sprintf('%-8s vs %-8s -> %s', me, you, result))
cat('my wins:', sum(result == 'win'), '\n')`,
    out: "rock     vs scissors -> win\npaper    vs paper    -> draw\nscissors vs rock     -> lose\nrock     vs paper    -> lose\npaper    vs rock     -> win\nmy wins: 2 \n",
    tr: ['me 의 손을 바꿔서 다섯 판을 모두 이기게 만들어 봐요.', "진 판의 수도 sum(result == 'lose') 로 세어 찍어 봐요.", '두 벡터에 여섯 번째 판을 더해 봐요. 다른 곳은 고치지 않아도 될까요?']
  },
  {
    id: 'g-bingo', cat: 'game', t: '빙고 판정', lv: 3, unit: 'u9',
    d: '5×5 빙고판 행렬에서 부른 수를 X 로 지우고, rowSums·colSums·diag 로 다 지워진 가로·세로·대각선 줄을 한꺼번에 세어요.',
    code: String.raw`board <- matrix(c( 7, 12,  3, 21,  9,
                  15,  1, 18,  4, 25,
                  11, 20,  8, 14,  2,
                   6, 23, 16, 10, 19,
                  24,  5, 13, 22, 17), nrow = 5, byrow = TRUE)
called <- c(7, 1, 8, 10, 17, 12, 20, 23, 5, 3)
mark <- matrix(board %in% called, nrow = 5)   # 부른 수면 TRUE
show <- ifelse(mark, ' X', sprintf('%2d', board))
for (r in 1:5) cat(show[r, ], '\n')
lines <- sum(rowSums(mark) == 5) + sum(colSums(mark) == 5) +
         all(diag(mark)) + all(diag(mark[, 5:1]))   # 가로 + 세로 + 대각선 둘
cat('BINGO lines:', lines, '\n')`,
    out: " X  X  X 21  9 \n15  X 18  4 25 \n11  X  X 14  2 \n 6  X 16  X 19 \n24  X 13 22  X \nBINGO lines: 2 \n",
    tr: ['called 에 21 과 9 를 더하면 몇 줄이 되는지 예상하고 실행해 봐요.', 'lines 가 3 이상이면 BINGO!! 가 찍히게 해 봐요.', "' X' 대신 ' @' 로 지운 칸 표시를 바꿔 봐요."]
  },
  {
    id: 'g-dice', cat: 'game', t: '주사위 60번 통계', lv: 3, unit: 'u5',
    d: 'sample 로 주사위 60번을 한꺼번에 던지고 table 로 눈마다 세어 막대로 그려요. set.seed 로 결과를 고정해 두었어요.',
    code: String.raw`set.seed(7)                               # 씨앗 수를 고정하면 늘 같은 결과
rolls <- sample(1:6, 60, replace = TRUE)  # 60번을 한꺼번에
count <- as.vector(table(factor(rolls, levels = 1:6)))   # 눈마다 세기
writeLines(sprintf('%d |%s %d', 1:6, strrep('#', count), count))
cat('most:', which.max(count), '\n')
cat('mean:', mean(rolls), '\n')`,
    out: "1 |##### 5\n2 |############## 14\n3 |########### 11\n4 |######### 9\n5 |######### 9\n6 |############ 12\nmost: 2 \nmean: 3.65 \n",
    tr: ['set.seed(7) 의 7 을 다른 수로 바꿔 결과가 달라지는지 봐요.', "60 을 600 으로 바꾸면 막대가 너무 길어져요. strrep('#', count %/% 10) 으로 줄여 봐요.", '주사위 두 개의 합을 세도록 sample(1:6, 60, replace = TRUE) 를 하나 더 더하고, levels 와 sprintf 의 1:6 을 모두 2:12 로 바꿔 봐요.']
  },
  {
    id: 'g-wordchain', cat: 'game', t: '끝말잇기 검사', lv: 2, unit: 'u7',
    d: '모든 낱말의 끝 글자와 첫 글자를 substr 로 한꺼번에 뽑아 이웃끼리 비교해요. 처음으로 이어지지 않는 곳을 which 로 찾아요.',
    code: String.raw`words <- c('기차', '차표', '표범', '범인', '인형', '형광등', '등대', '대추', '사과')
n <- length(words)
last_ch  <- substr(words, nchar(words), nchar(words))   # 끝 글자들
first_ch <- substr(words, 1, 1)                          # 첫 글자들
ok <- last_ch[-n] == first_ch[-1]    # 이웃끼리 한꺼번에 비교
bad <- which(!ok)[1]                 # 처음으로 끊긴 곳
if (is.na(bad)) {
  cat('all', n, 'words linked!\n')
} else {
  cat(paste(words[1:bad], collapse = ' -> '), '\n')
  cat('stop:', words[bad], '->', words[bad + 1], '\n')
}`,
    out: "기차 -> 차표 -> 표범 -> 범인 -> 인형 -> 형광등 -> 등대 -> 대추 \nstop: 대추 -> 사과 \n",
    tr: ["마지막 '사과' 를 '추석' 으로 바꿔 모두 이어지게 해 봐요.", '낱말을 두세 개 더 이어 붙여 봐요.', "끊긴 곳이 모두 몇 군데인지 sum(!ok) 로 세어 찍어 봐요."]
  },
  {
    id: 'g-palindrome', cat: 'game', t: '회문 찾기', lv: 1, unit: 'u7',
    d: '앞에서 읽으나 뒤에서 읽으나 같은 말을 회문이라고 해요. 낱말을 글자로 쪼개 rev 로 뒤집어 다시 붙인 뒤 원래 낱말과 비교해요.',
    code: String.raw`words <- c('level', 'radar', 'hello', 'noon', 'coding', 'racecar')
# 글자로 쪼개 → 뒤집어 → 다시 붙이기
back <- sapply(strsplit(words, ''), function(ch) paste(rev(ch), collapse = ''))
writeLines(sprintf('%-8s %-8s %s', words, back, ifelse(words == back, 'YES', 'no')))`,
    out: "level    level    YES\nradar    radar    YES\nhello    olleh    no\nnoon     noon     YES\ncoding   gnidoc   no\nracecar  racecar  YES\n",
    tr: ["words 에 'stats' 와 'refer' 를 더해 봐요.", "회문인 낱말의 수를 sum(words == back) 으로 세어 찍어 봐요.", "'Level' 처럼 대문자가 섞여도 회문으로 알아보게 tolower(words) 를 써 봐요."]
  },
  {
    id: 'g-morse', cat: 'game', t: '모스 부호', lv: 2, unit: 'u11',
    d: '점(.)과 줄(-)로 글자를 나타내는 모스 부호예요. 부호 26개에 LETTERS 로 이름표를 붙이면 morse[글자들] 로 한꺼번에 바꿀 수 있어요.',
    code: String.raw`morse <- c('.-', '-...', '-.-.', '-..', '.', '..-.', '--.', '....', '..',
           '.---', '-.-', '.-..', '--', '-.', '---', '.--.', '--.-', '.-.',
           '...', '-', '..-', '...-', '.--', '-..-', '-.--', '--..')
names(morse) <- LETTERS                # A~Z 이름표 붙이기
for (w in c('SOS', 'HELLO', 'CODE')) {
  ch <- strsplit(w, '')[[1]]
  cat(sprintf('%-6s', w), paste(morse[ch], collapse = ' '), '\n')
}
signal <- c('.-.', '..-', '-.')         # 거꾸로 풀기
cat('decode:', paste(names(morse)[match(signal, morse)], collapse = ''), '\n')`,
    out: "SOS    ... --- ... \nHELLO  .... . .-.. .-.. --- \nCODE   -.-. --- -.. . \ndecode: RUN \n",
    tr: ["c('SOS', 'HELLO', 'CODE') 에 내 영어 이름을 대문자로 더해 봐요.", "signal 을 c('-.-.', '.-', '-') 로 바꿔 무슨 낱말인지 풀어 봐요.", "collapse = ' ' 를 collapse = ' / ' 로 바꿔 글자 사이를 더 잘 보이게 해 봐요."]
  },
  {
    id: 'g-tictactoe', cat: 'game', t: '틱택토 승자 판정', lv: 3, unit: 'u9',
    d: '3×3 판 행렬에서 split 으로 가로 3줄·세로 3줄을, diag 로 대각선 2줄을 모아 같은 기호 세 개가 있는 줄을 찾아요.',
    code: String.raw`b <- matrix(c('X', 'O', 'X',
              'O', 'X', 'O',
              'O', 'X', 'X'), nrow = 3, byrow = TRUE)
for (r in 1:3) {
  cat('', paste(b[r, ], collapse = ' | '), '\n')
  if (r < 3) cat('---+---+---\n')
}
# 가로 3줄 + 세로 3줄 + 대각선 2줄을 한 목록에
lines <- c(split(b, row(b)), split(b, col(b)), list(diag(b), diag(b[, 3:1])))
winner <- 'nobody'
for (ln in lines) {
  if (ln[1] != '.' && all(ln == ln[1])) winner <- ln[1]
}
cat('winner:', winner, '\n')`,
    out: " X | O | X \n---+---+---\n O | X | O \n---+---+---\n O | X | X \nwinner: X \n",
    tr: ["b 의 셋째 줄을 'O', 'O', 'O' 로 바꿔 보고 누가 이기는지 봐요.", "빈칸을 '.' 으로 두고 아무도 이기지 않는 판을 만들어 nobody 가 나오게 해 봐요.", '이긴 줄이 몇 개인지도 세어서 찍어 봐요.']
  },
  {
    id: 'g-lotto', cat: 'game', t: '로또 번호 뽑기', lv: 1, unit: 'u5',
    d: 'sample(1:45, 6) 은 1부터 45까지에서 겹치지 않게 6개를 뽑아요. sort 로 작은 수부터 늘어놓고, set.seed 로 늘 같은 번호가 나와요.',
    code: String.raw`set.seed(2027)   # 씨앗 수를 고정
for (game in 1:5) {
  nums <- sort(sample(1:45, 6))   # 겹치지 않게 6개 뽑아 정렬
  cat('game', game, ':', sprintf('%2d', nums), '\n')
}`,
    out: "game 1 :  7  8 15 22 27 42 \ngame 2 :  3  9 14 20 40 43 \ngame 3 :  9 18 21 22 28 33 \ngame 4 :  2  7 22 32 33 40 \ngame 5 :  3  7 14 19 23 32 \n",
    tr: ['1:5 를 1:3 으로 바꿔 세 게임만 뽑아 봐요.', 'set.seed 의 수를 내 생일(예: 20120315)로 바꿔 봐요.', 'sort( ) 를 빼면 번호가 어떻게 달라지는지 확인해 봐요.']
  },

  // ───────── 🔭 수학·과학 ─────────
  {
    id: 'g-gugudan', cat: 'sci', t: '구구단 표', lv: 1, unit: 'u9',
    d: 'outer 는 두 벡터의 모든 짝을 곱해 표(행렬)를 한 번에 만들어 줘요. 2단부터 9단까지 곱셈표를 반복 하나로 찍어요.',
    code: String.raw`gugu <- outer(1:9, 2:9)   # 1~9 와 2~9 의 모든 짝을 곱한 표
cat('  x', sprintf('%3d', 2:9), '\n')
for (i in 1:9) {
  cat(sprintf('%3d', i), sprintf('%3d', gugu[i, ]), '\n')
}`,
    out: "  x   2   3   4   5   6   7   8   9 \n  1   2   3   4   5   6   7   8   9 \n  2   4   6   8  10  12  14  16  18 \n  3   6   9  12  15  18  21  24  27 \n  4   8  12  16  20  24  28  32  36 \n  5  10  15  20  25  30  35  40  45 \n  6  12  18  24  30  36  42  48  54 \n  7  14  21  28  35  42  49  56  63 \n  8  16  24  32  40  48  56  64  72 \n  9  18  27  36  45  54  63  72  81 \n",
    tr: ['outer(1:9, 2:9) 를 outer(1:9, 2:9, "+") 로 바꿔 덧셈표를 만들어 봐요.', '1:9 를 1:12 로 모두 바꿔 12줄까지 늘려 봐요.', "짝수 칸만 보이게 ifelse(gugu[i, ] %% 2 == 0, gugu[i, ], 0) 을 써 봐요."]
  },
  {
    id: 'g-pascal', cat: 'sci', t: '파스칼 삼각형', lv: 2, unit: 'u5',
    d: '윗줄 벡터 뒤에 0 을 붙인 것과 앞에 0 을 붙인 것을 더하면 바로 다음 줄이 돼요. 벡터 덧셈 한 번으로 한 줄씩 자라요.',
    code: String.raw`row <- 1
for (n in 1:8) {
  line <- paste(row, collapse = ' ')
  cat(strrep(' ', 14 - nchar(line) %/% 2), line, '\n', sep = '')   # 가운데 맞추기
  row <- c(row, 0) + c(0, row)   # 한 칸 밀어 더하면 다음 줄
}`,
    out: "              1\n             1 1\n            1 2 1\n           1 3 3 1\n          1 4 6 4 1\n        1 5 10 10 5 1\n      1 6 15 20 15 6 1\n     1 7 21 35 35 21 7 1\n",
    tr: ['줄마다 sum(row) 를 함께 찍어 봐요. 어떤 규칙이 보이나요?', '1:8 을 1:6 으로 바꿔 작은 삼각형을 만들어 봐요.', "paste(row, …) 를 paste(ifelse(row %% 2 == 1, '*', ' '), …) 로 바꿔 숨은 그림을 찾아봐요."]
  },
  {
    id: 'g-sieve', cat: 'sci', t: '에라토스테네스의 체', lv: 3, unit: 'u8',
    d: '2부터 시작해 소수의 배수를 차례로 지워 나가면 남는 수가 모두 소수예요. seq 로 배수를 한꺼번에 골라 FALSE 로 지워요.',
    code: String.raw`n <- 100
is_prime <- rep(TRUE, n)
is_prime[1] <- FALSE
for (p in 2:floor(sqrt(n))) {
  if (is_prime[p]) is_prime[seq(p * p, n, by = p)] <- FALSE   # p 의 배수를 한꺼번에 지우기
}
show <- ifelse(is_prime, sprintf('%3d', 1:n), '  .')
grid <- matrix(show, ncol = 10, byrow = TRUE)   # 10개씩 한 줄
for (r in 1:nrow(grid)) cat(grid[r, ], '\n', sep = '')
cat('primes:', sum(is_prime), '\n')`,
    out: "  .  2  3  .  5  .  7  .  .  .\n 11  . 13  .  .  . 17  . 19  .\n  .  . 23  .  .  .  .  . 29  .\n 31  .  .  .  .  . 37  .  .  .\n 41  . 43  .  .  . 47  .  .  .\n  .  . 53  .  .  .  .  . 59  .\n 61  .  .  .  .  . 67  .  .  .\n 71  . 73  .  .  .  .  . 79  .\n  .  . 83  .  .  .  .  . 89  .\n  .  .  .  .  .  . 97  .  .  .\nprimes: 25 \n",
    tr: ['n 을 50 으로 바꿔 50까지의 소수를 찾아봐요.', "지워진 수를 '  .' 대신 '  -' 로 찍어 봐요.", 'ncol = 10 을 ncol = 6 으로 바꿔 한 줄에 6개씩 놓으면 소수가 어느 세로줄에 몰리는지 봐요(n 은 96 으로).']
  },
  {
    id: 'g-collatz', cat: 'sci', t: '콜라츠 추측', lv: 2, unit: 'u4',
    d: '짝수면 반으로, 홀수면 3배 하고 1을 더해요. 어떤 수로 시작해도 결국 1에 닿는다는 추측인데, 아직 아무도 증명하지 못했어요.',
    code: String.raw`n <- 6
path <- n
while (n != 1) {
  n <- if (n %% 2 == 0) n / 2 else 3 * n + 1   # 짝수면 반, 홀수면 3n+1
  path <- c(path, n)                           # 지나간 수를 벡터에 붙이기
}
cat(path, sep = ' -> ')
cat('\n')
cat('steps:', length(path) - 1, ' max:', max(path), '\n')`,
    out: "6 -> 3 -> 10 -> 5 -> 16 -> 8 -> 4 -> 2 -> 1\nsteps: 8  max: 16 \n",
    tr: ['n 을 7이나 12로 바꿔 몇 번 만에 1이 되는지 봐요.', "n 을 27로 바꾸면 아주 길어져요. cat(path, …) 줄을 지우고 steps 와 max 만 찍어 봐요.", "sep = ' -> ' 를 sep = ' ' 로 바꿔 짧게 찍어 봐요."]
  },
  {
    id: 'g-fibonacci', cat: 'sci', t: '피보나치 수열', lv: 1, unit: 'u4',
    d: '앞의 두 수를 더해 다음 수를 만드는 수열이에요. 이웃한 두 수의 비를 벡터 나눗셈으로 한꺼번에 구하면 황금비(약 1.618)에 가까워져요.',
    code: String.raw`n <- 15
fib <- numeric(n)
fib[1:2] <- 1
for (i in 3:n) {
  fib[i] <- fib[i - 1] + fib[i - 2]   # 앞의 두 수를 더하기
}
cat('fib  :', fib, '\n')
ratio <- fib[-1] / fib[-n]   # 뒤 수 나누기 앞 수, 한꺼번에
cat('ratio:', round(tail(ratio, 5), 4), '\n')`,
    out: "fib  : 1 1 2 3 5 8 13 21 34 55 89 144 233 377 610 \nratio: 1.6182 1.618 1.6181 1.618 1.618 \n",
    tr: ['n 을 20 으로 바꿔 20번째 수까지 보여 줘요.', 'fib[1:2] <- 1 을 fib[1:2] <- c(2, 1) 로 바꾸면(루카스 수열) 어떻게 되는지 봐요.', 'cumsum(fib) 로 지금까지의 합을 함께 찍어 봐요.']
  },
  {
    id: 'g-life', cat: 'sci', t: '생명 게임', lv: 3, unit: 'u9',
    d: '이웃이 3이면 태어나고, 2나 3이면 살아남고, 나머지는 사라져요. 판을 여덟 방향으로 밀어 더하면 모든 칸의 이웃 수가 한꺼번에 나와요.',
    code: String.raw`g <- matrix(0, 6, 6)
g[2, 3] <- 1; g[3, 4] <- 1; g[4, 2:4] <- 1   # 글라이더
show <- function(g) for (r in 1:nrow(g)) cat(ifelse(g[r, ] == 1, '#', '.'), '\n', sep = '')
step <- function(g) {
  n <- nrow(g); m <- ncol(g)
  pad <- matrix(0, n + 2, m + 2)            # 테두리에 0 을 두른 판
  pad[2:(n + 1), 2:(m + 1)] <- g
  near <- matrix(0, n, m)
  for (dr in 0:2) for (dc in 0:2) {
    if (dr != 1 || dc != 1) near <- near + pad[1:n + dr, 1:m + dc]   # 여덟 이웃 더하기
  }
  (near == 3 | (g == 1 & near == 2)) * 1
}
for (gen in 0:2) {
  cat('gen', gen, '\n')
  show(g)
  g <- step(g)
}`,
    out: "gen 0 \n......\n..#...\n...#..\n.###..\n......\n......\ngen 1 \n......\n......\n.#.#..\n..##..\n..#...\n......\ngen 2 \n......\n......\n...#..\n.#.#..\n..##..\n......\n",
    tr: ['글라이더 세 줄을 지우고 g[3, 2:4] <- 1 만 넣어 깜빡이(blinker)를 만들어 봐요.', "'#' 와 '.' 대신 'O' 와 ' ' 로 찍어 봐요.", '0:2 를 0:4 로 바꿔 다섯 세대까지 지켜봐요.']
  },
  {
    id: 'g-sierpinski', cat: 'sci', t: '시에르핀스키 삼각형', lv: 3, unit: 'u8',
    d: '파스칼 삼각형의 홀수 자리에만 별을 찍으면 삼각형 안에 삼각형이 끝없이 들어 있어요. 홀수인지는 2진수 비트 비교(bitwAnd)로 바로 알 수 있어요.',
    code: String.raw`n <- 16
for (i in 0:(n - 1)) {
  j <- 0:i
  # j 의 1인 비트가 모두 i 에도 있으면 그 자리 수는 홀수예요
  odd <- bitwAnd(i, j) == j
  cat(strrep(' ', n - 1 - i), paste(ifelse(odd, '*', ' '), collapse = ' '), '\n', sep = '')
}`,
    out: "               *\n              * *\n             *   *\n            * * * *\n           *       *\n          * *     * *\n         *   *   *   *\n        * * * * * * * *\n       *               *\n      * *             * *\n     *   *           *   *\n    * * * *         * * * *\n   *       *       *       *\n  * *     * *     * *     * *\n *   *   *   *   *   *   *   *\n* * * * * * * * * * * * * * * *\n",
    tr: ['n 을 8 로 바꿔 작은 삼각형을 만들어 봐요.', "'*' 를 '^' 나 'A' 로 바꿔 산맥처럼 꾸며 봐요.", 'n 을 32 로 바꾸면 무늬가 얼마나 더 깊어지는지 봐요(줄이 길어요).']
  },
  {
    id: 'g-binclock', cat: 'sci', t: '2진수 시계', lv: 2, unit: 'u7',
    d: '시·분·초를 0과 1만 쓰는 2진수로 바꾸고, chartr 로 1은 불빛(@), 0은 꺼짐(.)으로 바꿔 보여 줘요. 컴퓨터는 모든 수를 이렇게 기억해요.',
    code: String.raw`to_bin <- function(x, width) {
  bits <- as.integer(intToBits(x))[1:width]   # 작은 자리부터 나온 비트
  paste(rev(bits), collapse = '')             # 뒤집어 큰 자리부터
}
label <- c('hour', 'min', 'sec')
value <- c(14, 35, 9)
bin <- sapply(value, to_bin, width = 6)
writeLines(sprintf('%-4s %2d  %s  %s', label, value, bin, chartr('01', '.@', bin)))`,
    out: "hour 14  001110  ..@@@.\nmin  35  100011  @...@@\nsec   9  001001  ..@..@\n",
    tr: ['value 를 지금 시각으로 바꿔 봐요.', 'width = 6 을 width = 8 로 바꾸면 무엇이 달라지는지 봐요.', "chartr('01', '.@', bin) 의 '.@' 를 '-*' 로 바꿔 불빛 모양을 바꿔 봐요."]
  },
  {
    id: 'g-tempgraph', cat: 'sci', t: '월평균 기온 그래프', lv: 2, unit: 'u5',
    d: '서울의 달마다 평균 기온(대략)을 막대로 그려요. 영하는 - 로, 영상은 # 로 그리고, R 에 들어 있는 달 이름 month.abb 를 써요.',
    code: String.raw`temp <- c(-2.4, 0.4, 5.7, 12.5, 17.8, 22.2, 24.9, 25.7, 21.2, 14.8, 7.2, 0.4)
# 영하는 '-', 영상은 '#' 막대(1도 = 1칸)
bar <- strrep(ifelse(temp < 0, '-', '#'), round(abs(temp)))
writeLines(sprintf('%s %5.1f %s', month.abb, temp, bar))
cat('hottest:', month.abb[which.max(temp)], ' coldest:', month.abb[which.min(temp)], '\n')`,
    out: "Jan  -2.4 --\nFeb   0.4 \nMar   5.7 ######\nApr  12.5 ############\nMay  17.8 ##################\nJun  22.2 ######################\nJul  24.9 #########################\nAug  25.7 ##########################\nSep  21.2 #####################\nOct  14.8 ###############\nNov   7.2 #######\nDec   0.4 \nhottest: Aug  coldest: Jan \n",
    tr: ['temp 의 1월 값을 -6 으로 바꿔 봐요.', "25도 이상인 달은 '#' 대신 '!' 로 막대를 그려 봐요.", '한 해 평균 기온을 mean(temp) 로 구해 찍어 봐요.']
  },
  {
    id: 'g-planet', cat: 'sci', t: '다른 행성에서 내 몸무게', lv: 1, unit: 'u5',
    d: '행성마다 끌어당기는 힘(중력)이 달라서 같은 몸도 무게가 달라져요. 지구 중력을 1로 놓은 벡터에 몸무게를 한 번 곱하면 끝이에요.',
    code: String.raw`weight <- 50   # 지구에서 몸무게(kg)
g <- c(Mercury = 0.38, Venus = 0.91, Earth = 1, Moon = 0.17,
       Mars = 0.38, Jupiter = 2.53, Saturn = 1.07)
writeLines(sprintf('%-8s %6.1f kg', names(g), weight * g))   # 한꺼번에 곱하기
cat('heaviest on', names(which.max(g)), '\n')`,
    out: "Mercury    19.0 kg\nVenus      45.5 kg\nEarth      50.0 kg\nMoon        8.5 kg\nMars       19.0 kg\nJupiter   126.5 kg\nSaturn     53.5 kg\nheaviest on Jupiter \n",
    tr: ['weight 에 내 몸무게를 넣어 봐요.', 'g 에 Neptune = 1.14 를 더해 봐요.', "지구보다 무거워지는 곳에 heavy! 가 붙도록 ifelse(g > 1, 'heavy!', '') 를 sprintf 에 더해 봐요."]
  }
];
