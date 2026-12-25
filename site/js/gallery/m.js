// 예제 갤러리 — MATLAB 작품 40개(글자 그림·생활 도구·놀이·암호·수학·과학 각 10개).
// 자료 모양은 ./index.js 맨 위 주석, 형식 규칙은 ../gallery-check.js 의 galleryProblems.
// 이 사이트에는 MATLAB 실행기가 없어 out 은 최근 MATLAB(R2023 이후)에서 돌렸을 때의 모양을 손으로 적었다.
// 그래서 세미콜론 없는 자동 표시는 쓰지 않고, 출력은 fprintf·disp(글자 한 줄)만 쓴다. 무작위(rand)도 쓰지 않는다.
// 주의: fprintf 에 빈 글자('')를 넘기면 그 자리에서 멈춰 줄바꿈이 빠지므로, 빈칸이 0개일 수 있는 줄은 disp([…]) 로 찍는다.
export const works = [
  // ───────── 🎨 글자 그림 ─────────
  {
    id: 'g-pyramid', cat: 'art', t: '별 피라미드', lv: 1, unit: 'u4',
    d: '별(*)을 한 줄씩 늘려 쌓은 피라미드예요. blanks 로 앞 빈칸을, repmat 으로 별 줄을 만들어 이어 붙여요.',
    code: String.raw`n = 5;   % 층 수
for i = 1:n
    % 빈칸은 하나씩 줄고, 별은 2개씩 늘어나요
    disp([blanks(n - i), repmat('*', 1, 2*i - 1)])
end`,
    out: "    *\n   ***\n  *****\n *******\n*********\n",
    tr: ['n 을 8로 바꿔 더 높은 피라미드를 만들어 봐요.', "repmat('*', ...) 의 '*' 를 '#' 이나 'A' 로 바꿔 봐요.", '별 개수 2*i - 1 을 i 로 바꾸면 모양이 어떻게 달라지는지 확인해 봐요.']
  },
  {
    id: 'g-diamond', cat: 'art', t: '다이아몬드', lv: 2, unit: 'u4',
    d: '1 2 3 4 5 4 3 2 1 처럼 커졌다 작아지는 수 목록을 대괄호로 이어 붙여 만들고, 반복 한 번으로 다이아몬드를 그려요.',
    code: String.raw`n = 5;
for i = [1:n, n-1:-1:1]   % 1 2 3 4 5 4 3 2 1 을 차례로
    disp([blanks(n - i), repmat('*', 1, 2*i - 1)])
end`,
    out: "    *\n   ***\n  *****\n *******\n*********\n *******\n  *****\n   ***\n    *\n",
    tr: ['n 을 3으로 바꿔 작은 다이아몬드를 만들어 봐요.', 'for 뒤의 목록을 [1:n] 만 남기면 어떤 모양이 되는지 예상하고 확인해 봐요.', 'disp 앞에 fprintf(\'%d \', i) 를 넣어 i 가 어떤 차례로 바뀌는지 함께 찍어 봐요.']
  },
  {
    id: 'g-hourglass', cat: 'art', t: '모래시계', lv: 2, unit: 'u4',
    d: '넓은 줄에서 시작해 가운데까지 좁아졌다가 다시 넓어지는 모래시계예요. n:-1:1 처럼 거꾸로 세는 콜론을 써요.',
    code: String.raw`n = 5;
% 위: 5 4 3 2 1 로 좁아지고, 아래: 2 3 4 5 로 넓어지기
for i = [n:-1:1, 2:n]
    disp([blanks(n - i), repmat('#', 1, 2*i - 1)])
end`,
    out: "#########\n #######\n  #####\n   ###\n    #\n   ###\n  #####\n #######\n#########\n",
    tr: ['n 을 7로 바꿔 더 큰 모래시계를 만들어 봐요.', '목록의 2:n 을 1:n 으로 바꾸면 가운데가 어떻게 되는지 봐요.', "아래쪽 반만 '.' 으로 찍고 싶다면 반복을 두 개로 나눠 봐요."]
  },
  {
    id: 'g-checker', cat: 'art', t: '체크무늬 판', lv: 1, unit: 'u9',
    d: '판 전체를 글자 행렬 하나로 만들고, 줄 번호와 칸 번호의 합이 짝수인 칸만 한꺼번에 # 으로 바꿔요. 반복 없이 판을 칠해요.',
    code: String.raw`n = 6;
[c, r] = meshgrid(1:n);          % 칸마다 칸 번호 c, 줄 번호 r
pic = repmat('.', n, n);         % 처음엔 모두 흰 칸(.)
pic(mod(r + c, 2) == 0) = '#';   % 합이 짝수인 칸만 검은 칸으로
for k = 1:n
    disp(pic(k, :))
end`,
    out: "#.#.#.\n.#.#.#\n#.#.#.\n.#.#.#\n#.#.#.\n.#.#.#\n",
    tr: ['n 을 8로 바꿔 진짜 체스판 크기로 만들어 봐요.', "'#' 와 '.' 를 서로 바꿔 시작 색을 바꿔 봐요.", 'mod(r + c, 2) 를 mod(r + c, 3) 으로 바꾸면 무늬가 어떻게 바뀌는지 봐요.']
  },
  {
    id: 'g-numtri', cat: 'art', t: '숫자 삼각형', lv: 1, unit: 'u4',
    d: '첫 줄엔 1, 둘째 줄엔 1 2, … 처럼 숫자가 늘어나는 삼각형이에요. fprintf 에 1:i 를 통째로 주면 형식을 되풀이해 한 줄을 찍어요.',
    code: String.raw`for i = 1:5
    fprintf('%d ', 1:i)   % 1부터 i 까지를 한꺼번에
    fprintf('\n')         % 한 줄 끝나면 줄 바꾸기
end`,
    out: "1 \n1 2 \n1 2 3 \n1 2 3 4 \n1 2 3 4 5 \n",
    tr: ['1:5 를 1:9 로 바꿔 9줄까지 만들어 봐요.', "fprintf('%d ', 1:i) 를 fprintf('%d ', (1:i).^2) 로 바꿔 제곱수 삼각형을 만들어 봐요.", '1:i 를 i:-1:1 로 바꾸면 무엇이 찍히는지 봐요.']
  },
  {
    id: 'g-heart', cat: 'art', t: '수학으로 그린 하트', lv: 3, unit: 'u9',
    d: 'meshgrid 로 모든 칸의 좌표를 한꺼번에 만들고, 하트 곡선 식을 원소별 연산(.^ .*)으로 한 번에 계산해 안쪽 칸에 별을 찍어요.',
    code: String.raw`[x, y] = meshgrid((-15:15) * 0.1, (6:-1:-5) * 0.2);  % 칸마다 좌표
% 하트 곡선 식의 값이 0 이하이면 하트 안쪽(모든 칸을 한꺼번에)
inside = (x.^2 + y.^2 - 1).^3 - x.^2 .* y.^3 <= 0;
pic = repmat(' ', size(inside));
pic(inside) = '*';
for k = 1:size(pic, 1)
    disp(pic(k, :))
end`,
    out: "        *****     *****        \n     *********************     \n    ***********************    \n    ***********************    \n    ***********************    \n     *********************     \n     *********************     \n       *****************       \n        ***************        \n          ***********          \n             *****             \n               *               \n",
    tr: ["pic(inside) = '*' 를 '@' 로 바꿔 다른 느낌의 하트를 만들어 봐요.", "repmat(' ', ...) 을 repmat('.', ...) 으로 바꿔 하트 바깥도 보이게 해 봐요.", '(-15:15) * 0.1 을 (-15:15) * 0.07 로 바꿔 하트를 옆으로 넓혀 봐요.']
  },
  {
    id: 'g-banner', cat: 'art', t: '큰 글자 배너', lv: 3, unit: 'u11',
    d: '구조체에 글자마다 5줄짜리 그림(글자 행렬)을 이름표로 넣어 두고, 같은 줄끼리 이어 붙여 큰 글자를 찍어요.',
    code: String.raw`font.C = [' ###'; '#   '; '#   '; '#   '; ' ###'];
font.O = [' ## '; '#  #'; '#  #'; '#  #'; ' ## '];
font.D = ['### '; '#  #'; '#  #'; '#  #'; '### '];
font.E = ['####'; '#   '; '### '; '#   '; '####'];
word = 'CODE';
for row = 1:5                  % 5줄을 차례로
    txt = '';
    for ch = word              % 글자를 하나씩 꺼내기
        txt = [txt, font.(ch)(row, :), '  '];  % 이름표로 그림을 찾아 이어 붙이기
    end
    disp(txt)
end`,
    out: " ###   ##   ###   ####  \n#     #  #  #  #  #     \n#     #  #  #  #  ###   \n#     #  #  #  #  #     \n ###   ##   ###   ####  \n",
    tr: ["word 를 'DOC' 이나 'ODE' 로 바꿔 다른 낱말을 찍어 봐요.", "이어 붙이는 '  ' 를 ' ' 로 바꿔 글자 사이를 좁혀 봐요.", "font.L 을 새로 그려 넣고 word 를 'COLD' 로 바꿔 봐요."]
  },
  {
    id: 'g-bars', cat: 'art', t: '막대그래프', lv: 2, unit: 'u5',
    d: '요일마다 읽은 책 수를 = 막대로 그려요. 요일 이름은 글자 행렬의 줄로, 책 수는 행렬로 담았어요. 책 1권은 막대 2칸이에요.',
    code: String.raw`days = ['Mon'; 'Tue'; 'Wed'; 'Thu'; 'Fri'];   % 줄마다 요일 하나
books = [3 5 2 7 4];
for i = 1:numel(books)
    stick = repmat('=', 1, books(i) * 2);   % 책 1권 = 막대 2칸
    fprintf('%s |%s %d\n', days(i, :), stick, books(i))
end
fprintf('total: %d books\n', sum(books))`,
    out: "Mon |====== 3\nTue |========== 5\nWed |==== 2\nThu |============== 7\nFri |======== 4\ntotal: 21 books\n",
    tr: ['books 의 숫자를 내 기록으로 바꿔 봐요.', "days 에 'Sat' 줄을, books 에 숫자 하나를 더 넣어 막대를 하나 늘려 봐요.", 'books(i) * 2 를 books(i) * 3 으로 바꿔 막대를 더 길게 그려 봐요.']
  },
  {
    id: 'g-wave', cat: 'art', t: '물결 무늬', lv: 2, unit: 'u5',
    d: '사인(sin) 값 18개를 행렬로 한꺼번에 계산해 빈칸 수를 정하고, 그만큼 띄워 물결(~)을 찍으면 출렁이는 물결이 나와요.',
    code: String.raw`x = floor(10 + 9 * sin((0:17) * 0.5));  % 18줄의 위치를 한꺼번에
for k = 1:numel(x)
    disp([blanks(x(k)), '~~~'])
end`,
    out: "          ~~~\n              ~~~\n                 ~~~\n                  ~~~\n                  ~~~\n               ~~~\n           ~~~\n      ~~~\n   ~~~\n ~~~\n ~~~\n   ~~~\n       ~~~\n           ~~~\n               ~~~\n                  ~~~\n                  ~~~\n                 ~~~\n",
    tr: ['9 * sin 의 9 를 4 로 바꿔 물결 폭을 줄여 봐요.', '(0:17) * 0.5 를 (0:17) * 0.3 으로 바꿔 더 느린 물결을 만들어 봐요.', "'~~~' 대신 '><>' 를 찍어 물결 따라 헤엄치는 물고기를 만들어 봐요."]
  },
  {
    id: 'g-spiral', cat: 'art', t: '나선 숫자표', lv: 3, unit: 'u9',
    d: '1부터 25까지를 바깥쪽부터 시계 방향으로 빙글빙글 채운 행렬이에요. 앞이 막히면 오른쪽으로 꺾는 규칙 하나로 만들어요.',
    code: String.raw`n = 5;
M = zeros(n);                       % 0으로 채운 5x5 판
dr = [0 1 0 -1];  dc = [1 0 -1 0];  % 오른쪽, 아래, 왼쪽, 위
r = 1; c = 1; d = 1;
for num = 1:n^2
    M(r, c) = num;
    nr = r + dr(d);  nc = c + dc(d);
    if nr < 1 || nr > n || nc < 1 || nc > n || M(nr, nc) ~= 0
        d = mod(d, 4) + 1;          % 막히면 방향 꺾기
        nr = r + dr(d);  nc = c + dc(d);
    end
    r = nr;  c = nc;
end
fprintf([repmat('%3d', 1, n), '\n'], M')   % 한 줄에 n 개씩`,
    out: "  1  2  3  4  5\n 16 17 18 19  6\n 15 24 25 20  7\n 14 23 22 21  8\n 13 12 11 10  9\n",
    tr: ['n 을 4나 6으로 바꿔 다른 크기의 나선을 만들어 봐요.', "n 을 10 이상으로 바꾸면 줄이 흐트러져요. '%3d' 를 '%4d' 로 고쳐 맞춰 봐요.", "마지막 줄의 M' 를 M 으로 바꾸면 표가 어떻게 바뀌는지 보고, 왜 그런지 생각해 봐요."]
  },

  // ───────── 🧰 생활 도구 ─────────
  {
    id: 'g-calendar', cat: 'life', t: '2027년 1월 달력', lv: 2, unit: 'u4',
    d: '2027년 1월 1일은 금요일이에요. 앞 빈칸 5개를 0으로 두고 날짜 목록에 이어 붙인 뒤, 7칸마다 줄을 바꿔 달력을 만들어요.',
    code: String.raw`disp('     2027 January')
disp(' Su Mo Tu We Th Fr Sa')
start = 5;    % 1일이 금요일(일요일을 0으로 세면 5)
days = 31;
cells = [zeros(1, start), 1:days];   % 앞 빈칸은 0으로
for k = 1:numel(cells)
    if cells(k) == 0
        fprintf('   ')
    else
        fprintf('%3d', cells(k))
    end
    if mod(k, 7) == 0 || k == numel(cells)   % 토요일이거나 마지막 날
        fprintf('\n')
    end
end`,
    out: "     2027 January\n Su Mo Tu We Th Fr Sa\n                 1  2\n  3  4  5  6  7  8  9\n 10 11 12 13 14 15 16\n 17 18 19 20 21 22 23\n 24 25 26 27 28 29 30\n 31\n",
    tr: ['2027년 2월은 월요일에 시작하고 28일까지 있어요. start 와 days 를 고쳐 2월 달력을 만들어 봐요.', '첫 줄 제목도 February 로 바꿔 봐요.', "빈칸 자리에 '   ' 대신 '  .' 을 찍어 빈 날이 보이게 해 봐요."]
  },
  {
    id: 'g-report', cat: 'life', t: '성적표', lv: 2, unit: 'u9',
    d: '줄은 학생, 칸은 과목인 점수 행렬을 만들고 mean(S, 2) 로 줄마다(가로로) 평균을 한꺼번에 구해 성적표를 찍어요.',
    code: String.raw`names = ['Mina'; 'Joon'; 'Sora'];
S = [92 85 88;      % 줄 = 학생, 칸 = 국어·영어·수학
     75 90 82;
     88 94 97];
avg = mean(S, 2);   % 줄마다 평균(2 = 가로 방향)
disp('name   kor eng math   avg')
for i = 1:3
    fprintf('%-5s %4d%4d%5d %6.1f\n', names(i, :), S(i, :), avg(i))
end`,
    out: "name   kor eng math   avg\nMina    92  85   88   88.3\nJoon    75  90   82   82.3\nSora    88  94   97   93.0\n",
    tr: ["names 에 'Hana' 줄을, S 에 [80 77 95] 줄을 더해 학생을 한 명 늘리고 1:3 도 고쳐 봐요.", 'mean(S, 2) 를 mean(S) 로 바꾸면 무엇의 평균이 나오는지 따로 찍어 봐요.', '평균이 90 이상인 학생 줄 끝에 * 표시가 붙게 if 를 넣어 봐요.']
  },
  {
    id: 'g-allowance', cat: 'life', t: '용돈 기록장', lv: 1, unit: 'u5',
    d: '들어오고 나간 돈을 행렬로 적고 cumsum 으로 차례로 더한 합을 구하면, 그때마다 남은 돈이 한꺼번에 나와요.',
    code: String.raw`names = ['snack'; 'book '; 'gift '; 'bus  '];
amount = [-1500 -8000 5000 -1250];   % 나간 돈은 빼기(-)로
left = 20000 + cumsum(amount);       % 차례로 더한 합 = 남은 돈
for k = 1:4
    fprintf('%s  %+6d  left %d\n', names(k, :), amount(k), left(k))
end
fprintf('final: %d won\n', left(end))`,
    out: "snack   -1500  left 18500\nbook    -8000  left 10500\ngift    +5000  left 15500\nbus     -1250  left 14250\nfinal: 14250 won\n",
    tr: ['처음 용돈 20000 을 30000 으로 바꿔 봐요.', "names 에 'movie' 줄을, amount 에 -9000 을 더하고 1:4 를 1:5 로 고쳐 봐요.", 'fprintf 로 cumsum(amount) 를 그대로 찍어 보면 무엇이 나오는지 확인해 봐요.']
  },
  {
    id: 'g-convert', cat: 'life', t: '단위 바꾸기', lv: 1, unit: 'u2',
    d: '키(cm)를 인치로, 몸무게(kg)를 파운드로, 섭씨온도를 화씨로 바꿔요. 바꾸는 공식을 그대로 계산식으로 쓰면 돼요.',
    code: String.raw`cm = 170;  kg = 55;  c = 25;
fprintf('%d cm = %.1f inch\n', cm, cm / 2.54)    % 1인치 = 2.54cm
fprintf('%d kg = %.1f lb\n', kg, kg * 2.2046)
fprintf('%d C = %.1f F\n', c, c * 9 / 5 + 32)   % 섭씨 → 화씨`,
    out: "170 cm = 66.9 inch\n55 kg = 121.3 lb\n25 C = 77.0 F\n",
    tr: ['cm, kg, c 에 내 키·몸무게·오늘 기온을 넣어 봐요.', '%.1f 를 %.0f 나 %.3f 로 바꾸면 결과가 어떻게 달라지는지 봐요.', 'km 를 마일(1마일은 약 1.609km)로 바꾸는 줄을 하나 더 만들어 봐요.']
  },
  {
    id: 'g-discount', cat: 'life', t: '할인 계산기', lv: 1, unit: 'u5',
    d: '할인율 세 가지를 행렬 하나에 담으면 깎이는 돈과 내야 할 돈도 한꺼번에 계산돼요. fprintf 는 행렬을 칸 차례로 읽어 줄마다 찍어요.',
    code: String.raw`price = 32000;
rate = [10 15 30];            % 할인율(%) 세 가지
sale = price * rate / 100;    % 깎이는 돈도 한꺼번에
pay = price - sale;
fprintf('price: %d\n', price)
fprintf('rate %2d%%  sale %5d  pay %5d\n', [rate; sale; pay])`,
    out: "price: 32000\nrate 10%  sale  3200  pay 28800\nrate 15%  sale  4800  pay 27200\nrate 30%  sale  9600  pay 22400\n",
    tr: ['rate 에 50 을 더해 반값 할인도 계산해 봐요.', 'price 에 갖고 싶은 물건 값을 넣어 봐요.', '할인 뒤에 2000원 쿠폰을 한 번 더 빼도록 pay 계산을 고쳐 봐요.']
  },
  {
    id: 'g-dutch', cat: 'life', t: '더치페이 계산', lv: 2, unit: 'u3',
    d: '전체 금액을 사람 수로 나누되 floor 로 100원 아래는 버려서 한 사람 몫을 정해요. 남는 돈은 계산한 사람이 내요.',
    code: String.raw`total = 50000;
people = 3;
each = floor(total / people / 100) * 100;   % 100원 아래는 버리기
rest = total - each * people;
fprintf('total    : %d\n', total)
fprintf('each pays: %d\n', each)
if rest > 0
    fprintf('leftover : %d -> host pays\n', rest)
end`,
    out: "total    : 50000\neach pays: 16600\nleftover : 200 -> host pays\n",
    tr: ['people 을 4로 바꿔 네 명이 나눠 봐요.', '/ 100) * 100 을 / 1000) * 1000 으로 바꿔 1000원 단위로 맞춰 봐요.', "rest 가 0 이면 'no leftover' 가 찍히도록 else 를 붙여 봐요."]
  },
  {
    id: 'g-clock', cat: 'life', t: '몇 분 뒤 몇 시?', lv: 2, unit: 'u2',
    d: '시각을 모두 분으로 바꿔 더한 뒤, 60으로 나눈 몫은 시, 나머지(mod)는 분으로 되돌려요. 24시가 넘으면 다시 0시부터 세요.',
    code: String.raw`h = 14;  m = 35;          % 지금 시각
for after = [45 150 600]
    total = h * 60 + m + after;        % 모두 분으로 바꿔 더하기
    hh = mod(floor(total / 60), 24);   % 몫은 시(24시가 넘으면 0시부터)
    mm = mod(total, 60);               % 나머지는 분
    fprintf('%d:%02d + %3d min = %d:%02d\n', h, m, after, hh, mm)
end`,
    out: "14:35 +  45 min = 15:20\n14:35 + 150 min = 17:05\n14:35 + 600 min = 0:35\n",
    tr: ['h, m 을 지금 시각으로 바꿔 봐요.', '[45 150 600] 에 1440(하루)을 넣으면 어떻게 나오는지 봐요.', '%02d 의 02 를 지우면 시각이 어떻게 보이는지 확인해 봐요.']
  },
  {
    id: 'g-receipt', cat: 'life', t: '분식집 영수증', lv: 3, unit: 'u11',
    d: '메뉴마다 이름·값·개수를 이름표로 담은 구조체 배열을 만들고, 하나씩 꺼내 계산해 영수증을 찍어요. %-12s 는 왼쪽 맞춤이에요.',
    code: String.raw`menu = struct('name', {'tteokbokki', 'gimbap', 'soda'}, ...
              'price', {4500, 3000, 1500}, ...
              'qty', {2, 1, 3});
disp(repmat('=', 1, 26))
total = 0;
for k = 1:numel(menu)
    cost = menu(k).price * menu(k).qty;   % 값 x 개수
    total = total + cost;
    fprintf('%-12s%3d %10d\n', menu(k).name, menu(k).qty, cost)
end
disp(repmat('-', 1, 26))
fprintf('%-15s %10d\n', 'TOTAL', total)
disp(repmat('=', 1, 26))`,
    out: "==========================\ntteokbokki    2       9000\ngimbap        1       3000\nsoda          3       4500\n--------------------------\nTOTAL                16500\n==========================\n",
    tr: ["{2, 1, 3} 의 soda 개수를 5로 바꿔 봐요.", "세 목록 끝에 'ramen', 4000, 1 을 하나씩 더해 메뉴를 늘려 봐요.", '합계가 15000원 이상이면 1000원을 깎아 주는 줄을 TOTAL 앞에 넣어 봐요.']
  },
  {
    id: 'g-timetable', cat: 'life', t: '우리 반 시간표', lv: 3, unit: 'u9',
    d: '과목 이름을 셀 배열 표에 담아 찍고, strcmp 로 표 전체를 한꺼번에 비교해 수학 시간이 몇 번인지 세어요.',
    code: String.raw`days = {'Mon', 'Tue', 'Wed', 'Thu', 'Fri'};
T = {'Math', 'Eng',   'Sci',  'Kor',  'PE';
     'Kor',  'Math',  'Art',  'Eng',  'Math';
     'Sci',  'Music', 'Math', 'Soc',  'Eng';
     'Eng',  'Kor',   'PE',   'Math', 'Sci'};
fprintf('  |');  fprintf(' %-5s|', days{:});  fprintf('\n')
disp(repmat('-', 1, 38))
for i = 1:size(T, 1)
    fprintf('%d |', i);  fprintf(' %-5s|', T{i, :});  fprintf('\n')
end
count = nnz(strcmp(T, 'Math'));   % 표 전체에서 'Math' 인 칸 세기
fprintf('Math classes: %d\n', count)`,
    out: "  | Mon  | Tue  | Wed  | Thu  | Fri  |\n--------------------------------------\n1 | Math | Eng  | Sci  | Kor  | PE   |\n2 | Kor  | Math | Art  | Eng  | Math |\n3 | Sci  | Music| Math | Soc  | Eng  |\n4 | Eng  | Kor  | PE   | Math | Sci  |\nMath classes: 5\n",
    tr: ['T 의 과목을 우리 반 시간표로 바꿔 봐요.', "T 에 5교시 줄을 하나 더 넣어 봐요(예: 'Art', 'Sci', 'Kor', 'Music', 'Soc').", "sum(strcmp(T, 'Math')) 를 찍어 요일마다 수학이 몇 번인지 알아봐요."]
  },
  {
    id: 'g-steps', cat: 'life', t: '걸음 수 기록', lv: 3, unit: 'u10',
    d: '한 주 동안의 걸음 수를 막대로 그리고, 논리 인덱싱으로 목표를 넘은 날에 한꺼번에 O 를 붙여요. max 로 가장 많이 걸은 날도 찾아요.',
    code: String.raw`days = ['Mon'; 'Tue'; 'Wed'; 'Thu'; 'Fri'; 'Sat'; 'Sun'];
steps = [6200 8400 10300 5100 12000 9700 7600];
goal = 8000;
mark = repmat('.', 1, 7);
mark(steps >= goal) = 'O';             % 목표를 넘은 날만 O
for k = 1:7
    stick = repmat('#', 1, floor(steps(k) / 1000));   % 1000걸음 = 1칸
    fprintf('%s %6d %-12s %s\n', days(k, :), steps(k), stick, mark(k))
end
[best, where] = max(steps);            % 가장 큰 값과 그 자리
fprintf('average : %d\n', floor(mean(steps)))
fprintf('best day: %s (%d)\n', days(where, :), best)
fprintf('goal days: %d\n', sum(steps >= goal))`,
    out: "Mon   6200 ######       .\nTue   8400 ########     O\nWed  10300 ##########   O\nThu   5100 #####        .\nFri  12000 ############ O\nSat   9700 #########    O\nSun   7600 #######      .\naverage : 8471\nbest day: Fri (12000)\ngoal days: 4\n",
    tr: ['goal 을 10000 으로 올려 O 가 몇 개 남는지 봐요.', 'max 를 min 으로 바꾸고 글도 worst day 로 고쳐 가장 적게 걸은 날을 찾아 봐요.', "find(steps >= goal) 을 찍어 목표를 넘은 날이 몇 번째 날인지 알아봐요."]
  },

  // ───────── 🎲 놀이·암호 ─────────
  {
    id: 'g-caesar', cat: 'game', t: '시저 암호', lv: 2, unit: 'u7',
    d: '알파벳을 정해진 칸 수만큼 뒤로 밀어 비밀 글을 만들어요. MATLAB 에서는 글자에서 바로 빼고 더할 수 있어서 반복 없이 한 줄로 바꿔요.',
    code: String.raw`text = 'HELLO CODING';
key = 3;
secret = text;
abc = isletter(text);    % 알파벳인 칸만 고르기(빈칸은 그대로)
% 글자를 0~25 번호로 바꿔 key 칸 밀고 다시 글자로
secret(abc) = char(mod(text(abc) - 'A' + key, 26) + 'A');
fprintf('plain : %s\n', text)
fprintf('secret: %s\n', secret)`,
    out: "plain : HELLO CODING\nsecret: KHOOR FRGLQJ\n",
    tr: ['key 를 1이나 13으로 바꿔 봐요.', 'text 에 내 이름을 영어 대문자로 넣어 암호로 바꿔 봐요.', "text 에 암호문 'KHOOR' 를 넣고 key 를 -3 으로 하면 원래 글이 나오는지 확인해 봐요."]
  },
  {
    id: 'g-guess', cat: 'game', t: '숫자 맞히기', lv: 2, unit: 'u3',
    d: '정답보다 작으면 UP, 크면 DOWN 을 알려 주는 숫자 맞히기예요. 입력을 받는 대신 미리 정해 둔 추측 목록을 하나씩 넣어 봐요.',
    code: String.raw`answer = 37;
guesses = [50 25 40 37];   % 미리 정해 둔 추측
tries = 0;
for g = guesses
    tries = tries + 1;
    if g < answer          % 정답보다 작으면
        fprintf('guess %d: UP\n', g)
    elseif g > answer      % 정답보다 크면
        fprintf('guess %d: DOWN\n', g)
    else
        fprintf('guess %d: correct! %d tries\n', g, tries)
        break
    end
end`,
    out: "guess 50: DOWN\nguess 25: UP\nguess 40: DOWN\nguess 37: correct! 4 tries\n",
    tr: ['answer 를 바꾸고 guesses 의 숫자도 그에 맞게 바꿔 봐요.', "tries 가 3 이하로 맞히면 'genius!' 가 함께 찍히게 해 봐요.", '정답과 차이가 5 이하일 때 close! 를 함께 알려 주게 고쳐 봐요(abs 를 써요).']
  },
  {
    id: 'g-rps', cat: 'game', t: '가위바위보 다섯 판', lv: 1, unit: 'u3',
    d: '바위 1, 보 2, 가위 3 으로 번호를 붙이면 (내 손 − 친구 손)을 3으로 나눈 나머지만 봐도 이겼는지 알 수 있어요.',
    code: String.raw`hand = {'rock', 'paper', 'scissors'};
res = {'draw', 'win', 'lose'};
me  = [1 2 3 1 2];   % 1 바위, 2 보, 3 가위
you = [3 2 1 2 1];
for i = 1:5
    d = mod(me(i) - you(i), 3);   % 0 비김, 1 이김, 2 짐
    fprintf('%-8s vs %-8s -> %s\n', hand{me(i)}, hand{you(i)}, res{d + 1})
end
fprintf('my wins: %d\n', sum(mod(me - you, 3) == 1))`,
    out: "rock     vs scissors -> win\npaper    vs paper    -> draw\nscissors vs rock     -> lose\nrock     vs paper    -> lose\npaper    vs rock     -> win\nmy wins: 2\n",
    tr: ['me 의 숫자를 바꿔서 다섯 판을 모두 이기게 만들어 봐요.', '진 판의 수도 세어서(== 2) 마지막에 함께 찍어 봐요.', '여섯 번째 판을 me 와 you 에 더하고 1:5 를 1:numel(me) 로 고쳐 봐요.']
  },
  {
    id: 'g-bingo', cat: 'game', t: '빙고 판정', lv: 3, unit: 'u9',
    d: 'ismember 로 부른 수인 칸을 한꺼번에 찾고, all 과 diag 로 가로·세로·대각선 가운데 다 지워진 줄이 몇 개인지 세어요.',
    code: String.raw`B = [ 7 12  3 21  9;
     15  1 18  4 25;
     11 20  8 14  2;
      6 23 16 10 19;
     24  5 13 22 17];
called = [7 1 8 10 17 12 20 23 5 3];
X = ismember(B, called);          % 부른 수인 칸은 1(참)
for r = 1:5
    for c = 1:5
        if X(r, c), fprintf('  X'), else, fprintf('%3d', B(r, c)), end
    end
    fprintf('\n')
end
% 가로줄 + 세로줄 + 대각선 두 개
lines = sum(all(X, 2)) + sum(all(X, 1)) + all(diag(X)) + all(diag(fliplr(X)));
fprintf('BINGO lines: %d\n', lines)`,
    out: "  X  X  X 21  9\n 15  X 18  4 25\n 11  X  X 14  2\n  6  X 16  X 19\n 24  X 13 22  X\nBINGO lines: 2\n",
    tr: ['called 에 21 과 9 를 더하면 몇 줄이 되는지 예상하고 실행해 봐요.', 'lines 가 3 이상이면 BINGO!! 가 찍히게 해 봐요.', "'  X' 대신 '  @' 로 지운 칸 표시를 바꿔 봐요."]
  },
  {
    id: 'g-dice', cat: 'game', t: '주사위 30번 통계', lv: 3, unit: 'u5',
    d: '미리 적어 둔 주사위 결과 30개를 rolls(:) == 1:6 으로 한꺼번에 비교해 눈마다 몇 번 나왔는지 세고 막대로 그려요.',
    code: String.raw`rolls = [3 6 1 4 6 2 5 6 3 1 6 4 2 6 5 ...
         3 6 1 4 2 6 5 3 3 1 6 2 4 6 5];
count = sum(rolls(:) == 1:6);   % 세로 30개 x 가로 6개를 비교해 세기
for face = 1:6
    fprintf('%d |%s %d\n', face, repmat('#', 1, count(face)), count(face))
end
[most, face] = max(count);      % 가장 많이 나온 눈
fprintf('most: %d (%d times)\n', face, most)
fprintf('average: %.2f\n', mean(rolls))`,
    out: "1 |#### 4\n2 |#### 4\n3 |##### 5\n4 |#### 4\n5 |#### 4\n6 |######### 9\nmost: 6 (9 times)\naverage: 3.90\n",
    tr: ['rolls 의 숫자 몇 개를 바꿔 막대가 어떻게 달라지는지 봐요.', 'rolls 끝에 6 을 몇 개 더 붙이면 평균이 어떻게 바뀌는지 봐요.', 'count / numel(rolls) 로 눈마다 나온 비율을 %.2f 로 찍어 봐요.']
  },
  {
    id: 'g-wordchain', cat: 'game', t: '끝말잇기 검사', lv: 2, unit: 'u7',
    d: '셀 배열에 낱말을 담고, 앞 낱말의 끝 글자(end)와 다음 낱말의 첫 글자가 같은지 하나씩 검사해요. 틀리면 거기서 멈춰요.',
    code: String.raw`words = {'기차', '차표', '표범', '범인', '인형', '형광등', '등대', '대추', '사과'};
ok = true;
for i = 1:numel(words)
    w = words{i};
    if i > 1 && words{i-1}(end) ~= w(1)   % 앞 낱말 끝 글자와 비교
        fprintf('%s <- 틀렸어요! %s (으)로 시작해야 해요\n', w, words{i-1}(end))
        ok = false;
        break
    end
    fprintf('%d %s\n', i, w)
end
if ok
    disp('모두 잘 이어졌어요!')
end`,
    out: "1 기차\n2 차표\n3 표범\n4 범인\n5 인형\n6 형광등\n7 등대\n8 대추\n사과 <- 틀렸어요! 추 (으)로 시작해야 해요\n",
    tr: ["'사과' 를 '추석' 으로 바꿔 끝까지 이어지게 해 봐요.", '낱말을 세 개 더 이어 붙여 봐요.', '같은 낱말이 두 번 나오면 멈추도록 검사를 하나 더 넣어 봐요(ismember 를 써 봐요).']
  },
  {
    id: 'g-palindrome', cat: 'game', t: '회문 찾기', lv: 1, unit: 'u7',
    d: '앞에서 읽으나 뒤에서 읽으나 같은 말을 회문이라고 해요. fliplr 로 글자를 거꾸로 뒤집고 strcmp 로 원래 글과 비교해요.',
    code: String.raw`words = {'level', 'matlab', 'racecar', 'noon', 'coding', '기러기', '토마토', '사과'};
for k = 1:numel(words)
    w = words{k};
    if strcmp(w, fliplr(w))   % 거꾸로 뒤집어도 같으면 회문
        fprintf('%s -> 회문이에요\n', w)
    else
        fprintf('%s -> 아니에요\n', w)
    end
end`,
    out: "level -> 회문이에요\nmatlab -> 아니에요\nracecar -> 회문이에요\nnoon -> 회문이에요\ncoding -> 아니에요\n기러기 -> 회문이에요\n토마토 -> 회문이에요\n사과 -> 아니에요\n",
    tr: ["words 에 '스위스' 와 '우영우' 를 더해 봐요.", '회문인 낱말의 수를 세어 마지막에 찍어 봐요.', "'Level' 처럼 대문자가 섞여도 회문으로 알아보게 lower(w) 를 써 봐요."]
  },
  {
    id: 'g-morse', cat: 'game', t: '모스 부호', lv: 2, unit: 'u11',
    d: '점(.)과 줄(-)로 글자를 나타내는 모스 부호예요. 구조체의 이름표를 글자로 붙여 두고 morse.(ch) 로 부호를 꺼내 이어 붙여요.',
    code: String.raw`morse = struct('C', '-.-.', 'D', '-..', 'E', '.', 'G', '--.', ...
               'I', '..', 'N', '-.', 'O', '---', 'S', '...');
word = 'SOS CODING';
code = '';
for ch = word
    if ch == ' '
        code = [code, '/ '];            % 낱말 사이
    else
        code = [code, morse.(ch), ' '];  % 이름표로 부호 찾기
    end
end
disp(word)
disp(strtrim(code))   % 끝 빈칸 지우기`,
    out: "SOS CODING\n... --- ... / -.-. --- -.. .. -. --.\n",
    tr: ["word 를 'DOG' 나 'NICE' 로 바꿔 봐요(이름표가 있는 글자만 써요).", "struct 안에 'A', '.-' 와 'T', '-' 를 더해 'CAT' 을 바꿔 봐요.", "isfield(morse, ch) 로 이름표가 없는 글자는 '?' 로 바꾸게 해 봐요."]
  },
  {
    id: 'g-tictactoe', cat: 'game', t: '틱택토 승자 판정', lv: 3, unit: 'u9',
    d: '3×3 글자 행렬에서 B == p 로 한 기호의 칸만 1로 만든 뒤, all 과 diag 로 세 칸이 모두 같은 줄이 있는지 한꺼번에 검사해요.',
    code: String.raw`B = ['XOX';
     'OXO';
     'OOX'];
for r = 1:3
    disp([' ', B(r, 1), ' | ', B(r, 2), ' | ', B(r, 3)])
end
winner = 'nobody';
for p = 'XO'
    M = (B == p);   % 그 기호가 있는 칸만 1
    if any(all(M, 2)) || any(all(M, 1)) || all(diag(M)) || all(diag(fliplr(M)))
        winner = p;
    end
end
fprintf('winner: %s\n', winner)`,
    out: " X | O | X\n O | X | O\n O | O | X\nwinner: X\n",
    tr: ["B 의 셋째 줄을 'OOO' 로 바꿔 O 가 이기게 해 봐요.", '아무도 이기지 않는 판을 만들어 nobody 가 나오게 해 봐요.', "sum(B(:) == 'X') 로 X 가 몇 개인지도 세어서 찍어 봐요."]
  },
  {
    id: 'g-lotto', cat: 'game', t: '로또 번호 맞춰 보기', lv: 1, unit: 'u5',
    d: '당첨 번호와 내 표 세 장을 행렬로 적고, ismember 로 같은 번호가 몇 개인지 한꺼번에 세어요. 줄마다 표 한 장이에요.',
    code: String.raw`win = [3 11 19 27 34 42];
tickets = [1 11 19 20 34 45;    % 줄마다 표 한 장
           3 11 19 27 34 40;
           5  8 13 21 30 44];
fprintf('win     :');  fprintf('%3d', win);  fprintf('\n')
for k = 1:3
    hit = ismember(tickets(k, :), win);   % 당첨 번호와 같은 칸은 1
    fprintf('ticket %d:', k);  fprintf('%3d', tickets(k, :));
    fprintf('  -> %d match\n', sum(hit))
end`,
    out: "win     :  3 11 19 27 34 42\nticket 1:  1 11 19 20 34 45  -> 3 match\nticket 2:  3 11 19 27 34 40  -> 5 match\nticket 3:  5  8 13 21 30 44  -> 0 match\n",
    tr: ['tickets 에 내가 고른 번호 줄을 하나 더 넣고 1:3 을 1:4 로 고쳐 봐요.', 'win 을 바꿔 ticket 3 도 맞는 번호가 생기게 해 봐요.', 'tickets(k, hit) 를 찍어 맞힌 번호가 무엇인지도 보여 줘요.']
  },

  // ───────── 🔭 수학·과학 ─────────
  {
    id: 'g-gugudan', cat: 'sci', t: '구구단 표', lv: 2, unit: 'u9',
    d: "(1:9)' 의 작은따옴표(')는 가로 1~9 를 세로로 세워요(뒤집기, 전치). 점 없는 * 는 행렬 곱셈이라서, 세로 묶음 × 가로 묶음을 하면 세로 i 번째와 가로 j 번째를 곱한 값이 i 줄 j 칸에 들어간 9×9 곱셈표가 통째로 만들어져요. 그다음 줄마다 찍기만 하면 돼요.",
    code: String.raw`T = (1:9)' * (1:9);   % 세로 x 가로 = 곱셈표 한 번에
fprintf('  x|');  fprintf('%3d', 1:9);  fprintf('\n')
disp(['---+', repmat('-', 1, 27)])
for i = 1:9
    fprintf('%3d|', i);  fprintf('%3d', T(i, :));  fprintf('\n')
end`,
    out: "  x|  1  2  3  4  5  6  7  8  9\n---+---------------------------\n  1|  1  2  3  4  5  6  7  8  9\n  2|  2  4  6  8 10 12 14 16 18\n  3|  3  6  9 12 15 18 21 24 27\n  4|  4  8 12 16 20 24 28 32 36\n  5|  5 10 15 20 25 30 35 40 45\n  6|  6 12 18 24 30 36 42 48 54\n  7|  7 14 21 28 35 42 49 56 63\n  8|  8 16 24 32 40 48 56 64 72\n  9|  9 18 27 36 45 54 63 72 81\n",
    tr: ["(1:9)' * (1:9) 를 (1:9)' + (1:9) 로 바꿔 덧셈표를 만들어 봐요.", "1:9 를 모두 1:12 로, 27 을 36 으로, '%3d' 를 '%4d' 로 바꿔 12단까지 만들어 봐요.", 'T(mod(T, 2) == 1) = 0; 을 넣어 홀수 칸을 0 으로 지우고 무늬를 찾아봐요.']
  },
  {
    id: 'g-pascal', cat: 'sci', t: '파스칼 삼각형', lv: 2, unit: 'u5',
    d: '양 끝은 1이고, 나머지는 바로 위 두 수를 더해 만드는 수 삼각형이에요. [row 0] + [0 row] 한 줄이면 다음 줄이 나와요.',
    code: String.raw`row = 1;
for n = 0:7
    disp([blanks(2 * (7 - n)), sprintf('%4d', row)])
    row = [row 0] + [0 row];   % 한 칸 밀어 더하기 = 위 두 수의 합
end`,
    out: "                 1\n               1   1\n             1   2   1\n           1   3   3   1\n         1   4   6   4   1\n       1   5  10  10   5   1\n     1   6  15  20  15   6   1\n   1   7  21  35  35  21   7   1\n",
    tr: ["disp 뒤에 fprintf('sum %d\\n', sum(row)) 를 넣어 줄마다 합을 찍어 봐요. 어떤 규칙이 보이나요?", '0:7 을 0:5 로 바꾸고 빈칸 계산의 7 도 5 로 고쳐 봐요.', '[row 0] + [0 row] 를 [row 0] - [0 row] 로 바꾸면 어떤 수가 나오는지 봐요.']
  },
  {
    id: 'g-sieve', cat: 'sci', t: '에라토스테네스의 체', lv: 3, unit: 'u8',
    d: '참·거짓 행렬을 체로 삼아, 소수 i 의 배수를 i*i : i : N 으로 한꺼번에 지워 나가요. 남는 수가 모두 소수예요.',
    code: String.raw`N = 60;
isP = true(1, N);
isP(1) = false;
for i = 2:floor(sqrt(N))
    if isP(i)
        isP(i*i : i : N) = false;   % i 의 배수를 한꺼번에 지우기
    end
end
for n = 1:N
    if isP(n), fprintf('%3d', n), else, fprintf('  .'), end
    if mod(n, 10) == 0, fprintf('\n'), end
end
fprintf('primes: %d\n', sum(isP))`,
    out: "  .  2  3  .  5  .  7  .  .  .\n 11  . 13  .  .  . 17  . 19  .\n  .  . 23  .  .  .  .  . 29  .\n 31  .  .  .  .  . 37  .  .  .\n 41  . 43  .  .  . 47  .  .  .\n  .  . 53  .  .  .  .  . 59  .\nprimes: 17\n",
    tr: ['N 을 100 으로 바꿔 100까지의 소수를 찾아봐요.', "fprintf('%d ', find(isP)) 를 끝에 넣어 소수만 한 줄로 찍어 봐요.", 'mod(n, 10) 을 mod(n, 6) 으로 바꿔 한 줄에 6개씩 놓으면 소수가 어느 세로줄에 몰리는지 봐요.']
  },
  {
    id: 'g-collatz', cat: 'sci', t: '콜라츠 추측', lv: 2, unit: 'u4',
    d: '짝수면 반으로, 홀수면 3배 하고 1을 더해요. 어떤 수로 시작해도 결국 1에 닿는다는 추측인데, 아직 아무도 증명하지 못했어요.',
    code: String.raw`n = 7;
step = 0;
while n ~= 1
    fprintf('%3d %s\n', n, repmat('*', 1, floor(n / 2)))
    if mod(n, 2) == 0
        n = n / 2;       % 짝수면 반으로
    else
        n = 3 * n + 1;   % 홀수면 3배 더하기 1
    end
    step = step + 1;
end
fprintf('%3d\n', n)
fprintf('steps: %d\n', step)`,
    out: "  7 ***\n 22 ***********\n 11 *****\n 34 *****************\n 17 ********\n 52 **************************\n 26 *************\n 13 ******\n 40 ********************\n 20 **********\n 10 *****\n  5 **\n 16 ********\n  8 ****\n  4 **\n  2 *\n  1\nsteps: 16\n",
    tr: ['n 을 6이나 12로 바꿔 몇 번 만에 1이 되는지 봐요.', '지나는 동안 가장 큰 수가 얼마였는지 max 로 찾아 마지막에 찍어 봐요.', 'n 을 27로 바꾸면 아주 길어져요. 막대 줄은 지우고 steps 만 찍어 봐요.']
  },
  {
    id: 'g-fibonacci', cat: 'sci', t: '피보나치 수열', lv: 1, unit: 'u5',
    d: '앞의 두 수를 더해 다음 수를 만드는 수열을 행렬 f 에 차곡차곡 채워요. 뒤로 갈수록 이웃한 두 수의 비가 황금비(약 1.618)에 가까워져요.',
    code: String.raw`f = zeros(1, 15);
f(1) = 1;  f(2) = 1;
for k = 3:15
    f(k) = f(k-1) + f(k-2);   % 앞의 두 수를 더해 다음 수
end
fprintf('%2d: %d\n', [1:15; f])   % 번호와 값을 짝지어 찍기
fprintf('ratio: %.4f\n', f(end) / f(end-1))`,
    out: " 1: 1\n 2: 1\n 3: 2\n 4: 3\n 5: 5\n 6: 8\n 7: 13\n 8: 21\n 9: 34\n10: 55\n11: 89\n12: 144\n13: 233\n14: 377\n15: 610\nratio: 1.6180\n",
    tr: ['15 를 모두 20 으로 바꿔 20번째 수까지 보여 줘요.', 'f(1) = 2 로 바꾸면(루카스 수열) 어떻게 되는지 봐요.', 'cumsum(f) 를 써서 줄마다 지금까지의 합을 함께 찍어 봐요.']
  },
  {
    id: 'g-life', cat: 'sci', t: '생명 게임', lv: 3, unit: 'u9',
    d: '이웃이 3이면 태어나고, 2나 3이면 살아남아요. conv2 로 모든 칸의 이웃 수를 한꺼번에 세면, 글라이더가 대각선으로 걸어가요.',
    code: String.raw`start = ['......'; '..#...'; '...#..'; '.###..'; '......'; '......'];
G = (start == '#');               % 살아 있는 칸은 1
K = [1 1 1; 1 0 1; 1 1 1];        % 둘레 8칸
pics = start;
for gen = 1:4
    near = conv2(double(G), K, 'same');   % 칸마다 이웃 수를 한꺼번에
    G = near == 3 | (G & near == 2);      % 태어나거나 살아남기
    pic = repmat('.', 6, 6);
    pic(G) = '#';
    pics = [pics, repmat(' ', 6, 3), pic];   % 옆에 이어 붙이기
end
disp('gen 0    gen 1    gen 2    gen 3    gen 4')
for r = 1:6
    disp(pics(r, :))
end`,
    out: "gen 0    gen 1    gen 2    gen 3    gen 4\n......   ......   ......   ......   ......\n..#...   ......   ......   ......   ......\n...#..   .#.#..   ...#..   ..#...   ...#..\n.###..   ..##..   .#.#..   ...##.   ....#.\n......   ..#...   ..##..   ..##..   ..###.\n......   ......   ......   ......   ......\n",
    tr: ["start 의 넷째 줄만 '..###.' 로 두고 나머지 # 를 지워 깜빡이(blinker)를 만들어 봐요.", "'#' 와 '.' 대신 'O' 와 ' ' 로 찍어 봐요.", 'near == 3 을 near == 3 | near == 6 으로 바꾸면 어떻게 달라지는지 봐요.']
  },
  {
    id: 'g-sierpinski', cat: 'sci', t: '시에르핀스키 삼각형', lv: 3, unit: 'u8',
    d: '파스칼 삼각형을 2로 나눈 나머지(홀짝)만 남겨 홀수 자리에 별을 찍으면, 삼각형 안에 삼각형이 끝없이 들어 있는 무늬가 나타나요.',
    code: String.raw`row = 1;
for y = 0:15
    s = blanks(2 * numel(row) - 1);
    star = repmat(' ', 1, numel(row));
    star(row == 1) = '*';         % 홀수 자리만 별
    s(1:2:end) = star;            % 한 칸씩 띄워 놓기
    disp([blanks(15 - y), s])
    row = mod([row 0] + [0 row], 2);   % 다음 줄의 홀짝
end`,
    out: "               *\n              * *\n             *   *\n            * * * *\n           *       *\n          * *     * *\n         *   *   *   *\n        * * * * * * * *\n       *               *\n      * *             * *\n     *   *           *   *\n    * * * *         * * * *\n   *       *       *       *\n  * *     * *     * *     * *\n *   *   *   *   *   *   *   *\n* * * * * * * * * * * * * * * *\n",
    tr: ['0:15 를 0:7 로, 15 - y 를 7 - y 로 바꿔 작은 삼각형을 만들어 봐요.', "star(row == 1) = '*' 의 '*' 를 '^' 나 'A' 로 바꿔 산맥처럼 꾸며 봐요.", 'mod(…, 2) 를 mod(…, 3) 으로, row == 1 을 row ~= 0 으로 바꾸면 어떤 무늬가 나오는지 봐요.']
  },
  {
    id: 'g-binclock', cat: 'sci', t: '2진수 시계', lv: 2, unit: 'u7',
    d: '시·분·초를 dec2bin 으로 0과 1만 쓰는 2진수 글자로 바꾸고, 1인 칸만 불빛(O)으로 바꿔 보여 줘요.',
    code: String.raw`t = [13 45 27];
names = ['hour'; 'min '; 'sec '];
for k = 1:3
    bits = dec2bin(t(k), 6);    % 6자리 2진수 글자로
    lamp = repmat('.', 1, 6);
    lamp(bits == '1') = 'O';    % 1은 켜진 불, 0은 꺼진 불
    fprintf('%s %2d = %s  %s\n', names(k, :), t(k), bits, lamp)
end`,
    out: "hour 13 = 001101  ..OO.O\nmin  45 = 101101  O.OO.O\nsec  27 = 011011  .OO.OO\n",
    tr: ['t 를 지금 시각으로 바꿔 봐요.', 'dec2bin(t(k), 6) 의 6 을 8 로 바꾸면 무엇이 달라지는지 봐요.', "dec2hex(t(k)) 로 16진수도 함께 찍어 봐요."]
  },
  {
    id: 'g-tempgraph', cat: 'sci', t: '월평균 기온 그래프', lv: 2, unit: 'u5',
    d: '서울의 달마다 평균 기온(대략)을 막대로 그려요. 영하는 기준선(|) 왼쪽으로, 영상은 오른쪽으로 뻗어요. max·min 으로 가장 덥고 추운 달도 찾아요.',
    code: String.raw`months = ['Jan'; 'Feb'; 'Mar'; 'Apr'; 'May'; 'Jun'; ...
          'Jul'; 'Aug'; 'Sep'; 'Oct'; 'Nov'; 'Dec'];
temps = [-2 1 6 13 18 23 26 26 22 15 8 1];
for k = 1:12
    t = temps(k);
    if t >= 0
        stick = ['   |', repmat('#', 1, t)];
    else
        stick = [blanks(3 + t), repmat('#', 1, -t), '|'];   % 영하는 왼쪽으로
    end
    fprintf('%s %3dC %s\n', months(k, :), t, stick)
end
[hi, ih] = max(temps);  [lo, il] = min(temps);
fprintf('hottest: %s %dC\n', months(ih, :), hi)
fprintf('coldest: %s %dC\n', months(il, :), lo)`,
    out: "Jan  -2C  ##|\nFeb   1C    |#\nMar   6C    |######\nApr  13C    |#############\nMay  18C    |##################\nJun  23C    |#######################\nJul  26C    |##########################\nAug  26C    |##########################\nSep  22C    |######################\nOct  15C    |###############\nNov   8C    |########\nDec   1C    |#\nhottest: Jul 26C\ncoldest: Jan -2C\n",
    tr: ['temps 의 1월 값을 -3 으로 바꿔 봐요.', 'mean(temps) 로 한 해 평균 기온을 %.1f 로 찍어 봐요.', "25도 이상인 달은 '#' 대신 '!' 로 막대를 그려 봐요."]
  },
  {
    id: 'g-planet', cat: 'sci', t: '다른 행성에서 내 몸무게', lv: 1, unit: 'u5',
    d: '행성마다 끌어당기는 힘(중력)이 달라서 같은 몸도 무게가 달라져요. 중력 행렬에 몸무게를 곱하면 여섯 행성이 한 번에 계산돼요.',
    code: String.raw`weight = 50;   % 지구에서 내 몸무게(kg)
names = ['Mercury'; 'Venus  '; 'Moon   '; 'Mars   '; 'Jupiter'; 'Saturn '];
gravity = [0.38 0.91 0.17 0.38 2.53 1.07];   % 지구를 1로 볼 때 중력
w = weight * gravity;                        % 한꺼번에 곱하기
for k = 1:6
    fprintf('%s %6.1f kg\n', names(k, :), w(k))
end`,
    out: "Mercury   19.0 kg\nVenus     45.5 kg\nMoon       8.5 kg\nMars      19.0 kg\nJupiter  126.5 kg\nSaturn    53.5 kg\n",
    tr: ['weight 에 내 몸무게를 넣어 봐요.', "names 에 'Neptune' 줄을, gravity 에 1.14 를 더하고 1:6 을 1:7 로 고쳐 봐요.", '지구보다 무거워지는 행성의 이름만 names(gravity > 1, :) 로 골라 찍어 봐요.']
  }
];
