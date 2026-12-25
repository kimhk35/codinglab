// 코드 조각 맞추기(R-1) — MATLAB. 모양은 index.js 주석.
export default {
  u1: [
    { t: '세 줄 인사', q: '「안녕하세요」, 「저는 MATLAB을 배워요」, 「잘 부탁해요」를 차례로 보여 줘요.', lines: ["disp('안녕하세요');", "disp('저는 MATLAB을 배워요');", "disp('잘 부탁해요');"],
      out: '안녕하세요\n저는 MATLAB을 배워요\n잘 부탁해요', why: 'disp는 한 번에 한 줄씩 보여 줘요. 결과의 줄 순서가 곧 코드의 줄 순서예요.' },
    { t: '계산 결과 찍기', q: '「덧셈」을 먼저 보여 주고, 그다음 3 + 4의 값을, 마지막에 「끝」을 보여 줘요.', lines: ["disp('덧셈');", "fprintf('%d\\n', 3 + 4);", "disp('끝');"],
      extra: ["disp('3 + 4');"], out: '덧셈\n7\n끝', why: '따옴표 없이 3 + 4를 넣으면 MATLAB이 계산해서 7을 보여 줘요. 작은따옴표로 감싸면 글자 3 + 4가 그대로 나와요.' },
    { t: '한 줄에 이어 찍기', q: '「수학 과학 영어」가 한 줄에 나오게 fprintf 세 번으로 찍어요. 맨 끝에서만 줄을 바꿔요.', lines: ["fprintf('수학 ');", "fprintf('과학 ');", "fprintf('영어\\n');"],
      out: '수학 과학 영어', why: 'fprintf는 \\n 이 없으면 줄을 바꾸지 않아요. 그래서 줄바꿈 \\n 이 든 조각이 맨 마지막에 와야 한 줄로 이어져요.' },
    { t: '분식집 영수증', q: '떡볶이 3000원, 김밥 2500원을 한 줄씩 보여 준 뒤 합계와 평균(소수 첫째 자리까지)을 보여 줘요.', lines: ["fprintf('%s: %d원\\n', '떡볶이', 3000);", "fprintf('%s: %d원\\n', '김밥', 2500);", "fprintf('합계: %d원\\n', 3000 + 2500);", "fprintf('평균: %.1f원\\n', (3000 + 2500) / 2);"],
      extra: ["fprintf('평균: %.2f원\\n', (3000 + 2500) / 2);"], out: '떡볶이: 3000원\n김밥: 2500원\n합계: 5500원\n평균: 2750.0원', why: '%s 자리에는 글자, %d 자리에는 정수, %.1f 자리에는 소수 첫째 자리까지의 수가 들어가요. %.2f 를 쓰면 2750.00원이 돼요.' }
  ],
  u2: [
    { t: '용돈 늘리기', q: '용돈 5000원을 변수에 담고, 2000원을 더 받은 뒤 남은 용돈을 보여 줘요.', lines: ['money = 5000;', 'money = money + 2000;', "fprintf('용돈: %d원\\n', money);"],
      out: '용돈: 7000원', why: '변수는 먼저 만들어야 쓸 수 있어요. money = money + 2000; 은 「지금 값에 2000을 더해 다시 담기」예요.' },
    { t: '할인가 계산', q: '8000원짜리 물건을 25% 할인해요. 할인가를 먼저, 아낀 돈을 그다음에 보여 줘요.', lines: ['price = 8000;', 'sale = price * 0.75;', "fprintf('할인가: %d원\\n', sale);", "fprintf('아낀 돈: %d원\\n', price - sale);"],
      extra: ['sale = price * 0.25;'], out: '할인가: 6000원\n아낀 돈: 2000원', why: '25% 할인하면 원래 값의 75%를 내요. 그래서 price * 0.75 예요. price * 0.25 는 아낀 돈이라 가짜 조각이에요.' },
    { t: '사탕 똑같이 나누기', q: '사탕 23개를 5명에게 똑같이 나눠요. 한 명이 받는 개수와 남는 개수를 보여 줘요.', lines: ['candy = 23;', 'each = floor(candy / 5);', 'left = candy - each * 5;', "fprintf('한 명에 %d개, 남는 사탕 %d개\\n', each, left);"],
      out: '한 명에 4개, 남는 사탕 3개', why: 'floor는 소수 부분을 버려 몫을 만들어요. 남는 개수는 몫(each)을 알아야 구할 수 있으니 each 줄이 먼저예요.' },
    { t: '분을 시간과 분으로', q: '135분에 50분을 더한 뒤, 모두 몇 시간 몇 분인지 보여 줘요.', lines: ['t = 135;', 't = t + 50;', 'h = floor(t / 60);', 'm = t - h * 60;', "fprintf('%d분은 %d시간 %d분\\n', t, h, m);"],
      extra: ['h = t / 60;'], out: '185분은 3시간 5분', why: '185를 60으로 나눈 몫 3이 시간, 나머지 5가 분이에요. floor 없이 t / 60 만 하면 3.0833… 처럼 소수가 남아요.' }
  ],
  u3: [
    { t: '비 오면 우산', q: '비가 오면(rain이 1이면) 「우산을 챙겨요」를 보여 주고, 비와 상관없이 마지막에 「학교에 가요」를 보여 줘요.', lines: ['rain = 1;', 'if rain == 1', "  disp('우산을 챙겨요');", 'end', "disp('학교에 가요');"],
      out: '우산을 챙겨요\n학교에 가요', why: 'if 와 end 사이의 줄만 조건에 따라 실행돼요. 「학교에 가요」는 늘 나와야 하니 end 바깥, 맨 뒤에 둬요.' },
    { t: '통과 또는 재도전', q: '점수가 60점 이상이면 「통과」, 아니면 「재도전」을 보여 줘요. 점수는 72점이에요.', lines: ['score = 72;', 'if score >= 60', "  disp('통과');", 'else', "  disp('재도전');", 'end'],
      extra: ['if score > 72'], out: '통과', why: 'else 아래는 조건이 거짓일 때만 실행돼요. 72 >= 60 은 참이라 「통과」가 나와요.' },
    { t: '점수로 등급', q: '90점 이상 A, 80점 이상 B, 그 밖은 C예요. 85점의 등급을 보여 줘요.', lines: ['s = 85;', 'if s >= 90', "  g = 'A';", 'elseif s >= 80', "  g = 'B';", 'else', "  g = 'C';", 'end', "fprintf('등급: %s\\n', g);"],
      out: '등급: B', why: 'if 부터 위에서 차례로 따지다가 처음 참인 곳에서 멈춰요. 그래서 높은 기준(90)을 먼저 물어야 해요. 85는 90 이상은 아니고 80 이상이라 B예요.' },
    { t: '윤년 판별', q: '4로 나누어떨어지고 100으로는 나누어떨어지지 않거나, 400으로 나누어떨어지면 윤년이에요. 1900년이 윤년인지 보여 줘요.', lines: ['y = 1900;', 'if (mod(y, 4) == 0 && mod(y, 100) ~= 0) || mod(y, 400) == 0', "  fprintf('%d년은 윤년이에요\\n', y);", 'else', "  fprintf('%d년은 평년이에요\\n', y);", 'end'],
      extra: ['if mod(y, 4) == 0 || mod(y, 100) ~= 0'], out: '1900년은 평년이에요', why: '1900은 4로도 100으로도 나누어떨어지지만 400으로는 안 나누어떨어져서 평년이에요. ~= 는 「같지 않다」, 괄호는 먼저 따질 조건을 묶어요.' }
  ],
  u4: [
    { t: '응원 세 번', q: '「1번째 화이팅!」부터 「3번째 화이팅!」까지 보여 준 뒤 「끝!」을 보여 줘요.', lines: ['for i = 1:3', "  fprintf('%d번째 화이팅!\\n', i);", 'end', "disp('끝!');"],
      out: '1번째 화이팅!\n2번째 화이팅!\n3번째 화이팅!\n끝!', why: 'for 와 end 사이의 줄이 i = 1, 2, 3 으로 세 번 되풀이돼요. 「끝!」은 한 번만 나와야 하니 end 뒤에 둬요.' },
    { t: '구구단 3단', q: '3단을 3 x 1 = 3 부터 3 x 5 = 15 까지 보여 줘요.', lines: ['dan = 3;', 'for k = 1:5', "  fprintf('%d x %d = %d\\n', dan, k, dan * k);", 'end'],
      extra: ['for k = 1:3'], out: '3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15', why: '1:5 는 1, 2, 3, 4, 5 예요. MATLAB은 끝 수 5도 들어가요. 단(dan)은 반복 전에 한 번만 정해 두면 돼요.' },
    { t: '목표까지 저금', q: '1000원에서 시작해 5000원이 넘을 때까지 1500원씩 저금하고, 저금할 때마다 모인 돈을 보여 줘요. 다 모으면 「목표 달성!」을 보여 줘요.', lines: ['money = 1000;', 'while money < 5000', '  money = money + 1500;', "  fprintf('모인 돈: %d원\\n', money);", 'end', "disp('목표 달성!');"],
      out: '모인 돈: 2500원\n모인 돈: 4000원\n모인 돈: 5500원\n목표 달성!', why: 'while 은 조건이 참인 동안 되풀이해요. 먼저 더하고 나서 보여 줘야 2500원부터 나와요. 5500원이 되면 조건이 거짓이 되어 멈춰요.' },
    { t: '3의 배수 세기', q: '1부터 20까지 수 가운데 3의 배수가 몇 개인지 세어 보여 줘요.', lines: ['count = 0;', 'for k = 1:20', '  if mod(k, 3) == 0', '    count = count + 1;', '  end', 'end', "fprintf('3의 배수: %d개\\n', count);"],
      extra: ['  if mod(3, k) == 0'], out: '3의 배수: 6개', why: 'mod(k, 3) 은 k를 3으로 나눈 나머지예요. 나머지가 0이면 3의 배수라서 count를 하나 늘려요. 3, 6, 9, 12, 15, 18 해서 6개예요.' }
  ],
  u5: [
    { t: '기온 꺼내기', q: '기온 묶음 [3 5 2 7]에서 첫날 기온, 마지막 날 기온, 모두 며칠인지를 차례로 보여 줘요.', lines: ['temps = [3 5 2 7];', "fprintf('첫날: %d도\\n', temps(1));", "fprintf('마지막 날: %d도\\n', temps(end));", "fprintf('날수: %d일\\n', length(temps));"],
      out: '첫날: 3도\n마지막 날: 7도\n날수: 4일', why: 'MATLAB의 칸 번호는 1부터 시작해요. temps(0)은 오류가 나요. end 는 마지막 칸, length 는 칸 수예요.' },
    { t: '기록 하나 더 붙이기', q: '기록 [10 12] 뒤에 15를 붙인 다음, 기록 수와 합계를 보여 줘요.', lines: ['rec = [10 12];', 'rec(end + 1) = 15;', "fprintf('기록 수: %d\\n', length(rec));", "fprintf('합계: %d\\n', sum(rec));"],
      extra: ['rec(end) = 15;'], out: '기록 수: 3\n합계: 37', why: 'rec(end + 1)은 마지막 칸 바로 다음 칸이라 새 칸이 붙어요. rec(end) = 15; 는 마지막 칸 12를 15로 바꿔 버려요.' },
    { t: '장보기 수량 하나씩', q: '수량 묶음 [2 1 3]을 「1번 물건: 2개」처럼 하나씩 보여 주고, 마지막에 모두 몇 개인지 보여 줘요.', lines: ['items = [2 1 3];', 'for i = 1:length(items)', "  fprintf('%d번 물건: %d개\\n', i, items(i));", 'end', "fprintf('모두 %d개\\n', sum(items));"],
      out: '1번 물건: 2개\n2번 물건: 1개\n3번 물건: 3개\n모두 6개', why: 'for i = 1:length(items) 는 칸 번호 1, 2, 3 을 차례로 돌아요. items(i)로 그 칸의 값을 꺼내요. 합계는 반복이 끝난 뒤 한 번만 보여 줘요.' },
    { t: '평균보다 높은 점수', q: '점수 [70 85 90 65]의 평균을 먼저 보여 주고, 평균보다 높은 점수만 한 줄씩 보여 줘요.', lines: ['s = [70 85 90 65];', 'avg = mean(s);', "fprintf('평균: %.1f점\\n', avg);", 'for i = 1:length(s)', '  if s(i) > avg', "    fprintf('%d점\\n', s(i));", '  end', 'end'],
      extra: ['  if s(i) > s'], out: '평균: 77.5점\n85점\n90점', why: 'mean(s)로 평균 77.5를 한 번 구해 avg에 담고, 반복하며 칸마다 avg와 견줘요. 평균을 알아야 견줄 수 있으니 avg 줄이 반복보다 먼저예요.' }
  ],
  u6: [
    { t: '인사 함수', q: '이름을 받아 「안녕, 이름!」을 보여 주는 함수 greet를 만들어 지민, 서준 순서로 불러요. 함수는 맨 아래에 적어요.', lines: ["greet('지민');", "greet('서준');", 'function greet(name)', "  fprintf('안녕, %s!\\n', name);", 'end'],
      out: '안녕, 지민!\n안녕, 서준!', why: 'MATLAB 스크립트에서는 함수를 파일 맨 아래에 적어요. 위의 부르는 줄이 먼저 실행되고, 부를 때마다 함수 안의 줄이 돌아요.' },
    { t: '넓이 돌려주기', q: '가로·세로를 받아 넓이를 돌려주는 함수 area를 만들고, 3과 4로 불러 넓이를 보여 줘요.', lines: ['w = area(3, 4);', "fprintf('넓이: %d\\n', w);", 'function a = area(x, y)', '  a = x * y;', 'end'],
      out: '넓이: 12', why: 'function a = area(x, y) 는 「끝날 때 a에 든 값을 돌려준다」는 뜻이에요. 그래서 함수 안에서 꼭 a에 값을 담아야 해요.' },
    { t: '섭씨를 화씨로', q: '섭씨를 화씨로 바꾸는 함수 c2f를 만들고, 0도, 25도, 100도를 차례로 바꿔 보여 줘요.', lines: ['for c = [0 25 100]', "  fprintf('%d도 → %.1f도\\n', c, c2f(c));", 'end', 'function f = c2f(c)', '  f = c * 9 / 5 + 32;', 'end'],
      extra: ['  f = (c - 32) * 5 / 9;'], out: '0도 → 32.0도\n25도 → 77.0도\n100도 → 212.0도', why: '화씨 = 섭씨 × 9 ÷ 5 + 32 예요. 가짜 조각은 반대로 화씨를 섭씨로 바꾸는 식이에요. 함수 안의 c와 반복의 c는 서로 다른 상자예요.' },
    { t: '짝수인지 묻는 함수', q: '짝수면 참(1)을 돌려주는 함수 isEven을 만들어 3, 8, 11이 짝수인지 홀수인지 보여 줘요.', lines: ['for n = [3 8 11]', '  if isEven(n)', "    fprintf('%d은 짝수\\n', n);", '  else', "    fprintf('%d은 홀수\\n', n);", '  end', 'end', 'function r = isEven(n)', '  r = mod(n, 2) == 0;', 'end'],
      extra: ['  r = mod(n, 2) == 1;'], out: '3은 홀수\n8은 짝수\n11은 홀수', why: 'mod(n, 2) == 0 처럼 견준 결과는 참이면 1, 거짓이면 0이에요. 이 값을 돌려주면 if 에서 바로 쓸 수 있어요.' }
  ],
  u7: [
    { t: '글자 살펴보기', q: '단어 apple의 글자 수, 앞 세 글자, 대문자로 바꾼 모양을 차례로 보여 줘요.', lines: ["word = 'apple';", "fprintf('글자 수: %d\\n', length(word));", "fprintf('앞 세 글자: %s\\n', word(1:3));", "fprintf('대문자: %s\\n', upper(word));"],
      out: '글자 수: 5\n앞 세 글자: app\n대문자: APPLE', why: 'word(1:3)은 1번부터 3번 글자까지예요(끝도 들어가요). 글자 번호도 1부터라 word(0:3)은 오류예요.' },
    { t: '인사말과 밑줄', q: '이름 Mina를 넣어 「Hello, Mina!」를 만들어 보여 주고, 그 아래에 인사말 길이만큼 * 를 이어 그려요.', lines: ["name = 'Mina';", "msg = ['Hello, ' name '!'];", 'disp(msg);', "disp(repmat('*', 1, length(msg)));"],
      out: 'Hello, Mina!\n************', why: '[글자 글자 글자]처럼 대괄호로 묶으면 글자가 이어 붙어요. repmat은 같은 글자를 정한 수만큼 되풀이하고, 「Hello, Mina!」는 12글자라 별도 12개예요.' },
    { t: '바꾸고 대문자로', q: '문장 I like cats에서 cats를 dogs로 바꾼 뒤, 전체를 대문자로 바꿔 보여 줘요.', lines: ["s = 'I like cats';", "s = strrep(s, 'cats', 'dogs');", 's = upper(s);', 'disp(s);'],
      extra: ["s = strrep(s, 'dogs', 'cats');"], out: 'I LIKE DOGS', why: '대문자로 먼저 바꾸면 CATS가 되어 strrep이 소문자 cats를 찾지 못해요. 그래서 strrep 줄이 upper 줄보다 먼저예요.' },
    { t: '거꾸로 읽어도 같은 말', q: '단어 level을 거꾸로 뒤집어, 원래 단어와 같은지 알려 줘요.', lines: ["w = 'level';", 'r = fliplr(w);', 'if strcmp(w, r)', "  fprintf('%s: 거꾸로 해도 같아요\\n', w);", 'else', "  fprintf('%s: 거꾸로 하면 달라요\\n', w);", 'end'],
      extra: ['if w == r'], out: 'level: 거꾸로 해도 같아요', why: 'fliplr은 글자 순서를 뒤집어요. 글자끼리 같은지는 strcmp로 물어요. == 는 글자를 한 칸씩 견줘서 길이가 다르면 오류가 나요.' }
  ],
  u8: [
    { t: '별 삼각형', q: '「별 삼각형」이라는 제목을 보여 준 뒤, 별을 한 줄에 1개부터 4개까지 늘려 가며 그려요.', lines: ["disp('별 삼각형');", 'for i = 1:4', "  disp(repmat('*', 1, i));", 'end'],
      out: '별 삼각형\n*\n**\n***\n****', why: 'repmat의 개수 자리에 i를 넣으면 줄마다 1, 2, 3, 4개로 늘어나요. 4를 넣으면 모든 줄이 별 4개가 돼요.' },
    { t: '작은 곱셈표', q: '1줄에는 1 × 1, 1 × 2, 1 × 3을, 2줄에는 2 × 1, 2 × 2, 2 × 3을 한 줄에 빈칸으로 띄워 보여 줘요.', lines: ['for i = 1:2', '  for j = 1:3', "    fprintf('%d ', i * j);", '  end', "  fprintf('\\n');", 'end'],
      out: '1 2 3 \n2 4 6 ', why: '안쪽 반복(j)이 한 바퀴를 다 돌아야 바깥 반복(i)이 한 칸 나아가요. 줄 바꾸기는 안쪽 반복이 끝난 뒤, 바깥 반복 안에서 해요.' },
    { t: '찾으면 바로 멈추기', q: '묶음 [3 8 5 12 7]에서 10보다 큰 첫 수를 찾으면 몇 번째인지 보여 주고 바로 멈춰요. 마지막에 「끝」을 보여 줘요.', lines: ['nums = [3 8 5 12 7];', 'for i = 1:length(nums)', '  if nums(i) > 10', "    fprintf('%d번째에서 찾음: %d\\n', i, nums(i));", '    break;', '  end', 'end', "disp('끝');"],
      extra: ['    continue;'], out: '4번째에서 찾음: 12\n끝', why: 'break 는 반복을 바로 끝내요. 그래서 보여 주는 줄이 break 보다 먼저 와야 해요. break 뒤의 줄은 실행되지 않아요.' },
    { t: '3의 배수 건너뛰기', q: '1부터 10까지 더하되, 3의 배수는 건너뛰고 합을 보여 줘요.', lines: ['total = 0;', 'for k = 1:10', '  if mod(k, 3) == 0', '    continue;', '  end', '  total = total + k;', 'end', "fprintf('합: %d\\n', total);"],
      extra: ['    break;'], out: '합: 37', why: 'continue 는 이번 차례의 남은 줄만 건너뛰고 다음 차례로 가요. 1부터 10까지의 합 55에서 3, 6, 9를 뺀 37이에요. break 를 쓰면 3에서 아예 멈춰요.' }
  ],
  u9: [
    { t: '좌석표 크기', q: '좌석표 [1 0 1; 0 1 1]의 줄 수, 칸 수, 1줄 2칸의 값을 차례로 보여 줘요.', lines: ['seat = [1 0 1; 0 1 1];', "fprintf('줄 수: %d\\n', size(seat, 1));", "fprintf('칸 수: %d\\n', size(seat, 2));", "fprintf('1줄 2칸: %d\\n', seat(1, 2));"],
      out: '줄 수: 2\n칸 수: 3\n1줄 2칸: 0', why: '세미콜론 ; 은 표의 줄을 나눠요. 표(줄, 칸)으로 꺼내니 1줄 2칸은 seat(1, 2)예요. seat(2, 1)은 2줄 1칸이에요.' },
    { t: '줄마다 합계', q: '표 [1 2 3; 4 5 6]의 줄마다 합계를 보여 준 뒤, 표 전체의 합을 보여 줘요.', lines: ['A = [1 2 3; 4 5 6];', 'for r = 1:2', "  fprintf('%d줄 합: %d\\n', r, sum(A(r, :)));", 'end', "fprintf('전체 합: %d\\n', sum(A(:)));"],
      extra: ["  fprintf('%d줄 합: %d\\n', r, sum(A(:, r)));"], out: '1줄 합: 6\n2줄 합: 15\n전체 합: 21', why: 'A(r, :)는 r줄 전체, A(:, r)는 r번째 세로 칸 전체예요. A(:)는 모든 칸을 한 줄로 늘어놓아요.' },
    { t: '칸 고치고 보여 주기', q: '표 [1 2; 3 4]에서 2줄 1칸을 9로 고친 다음, 표를 한 줄씩 보여 줘요.', lines: ['M = [1 2; 3 4];', 'M(2, 1) = 9;', 'for r = 1:size(M, 1)', "  fprintf('%d %d\\n', M(r, 1), M(r, 2));", 'end'],
      out: '1 2\n9 4', why: '고치는 줄이 보여 주는 반복보다 먼저 와야 바뀐 표가 나와요. M(2, 1)은 2줄 1칸, M(1, 2)는 1줄 2칸이에요.' },
    { t: '반별 평균', q: '세 반의 점수표 [80 90; 70 60; 100 90](한 줄이 한 반)로 반마다 평균을 보여 주고, 가장 높은 반 평균을 마지막에 보여 줘요.', lines: ['score = [80 90; 70 60; 100 90];', 'avg = mean(score, 2);', 'for i = 1:length(avg)', "  fprintf('%d반 평균: %.1f\\n', i, avg(i));", 'end', "fprintf('가장 높은 반 평균: %.1f\\n', max(avg));"],
      extra: ['avg = mean(score, 1);'], out: '1반 평균: 85.0\n2반 평균: 65.0\n3반 평균: 95.0\n가장 높은 반 평균: 95.0', why: 'mean(표, 2)는 줄마다(가로로) 평균을 내요. mean(표, 1)은 세로 칸마다 평균이라 반별 평균이 아니에요.' }
  ],
  u10: [
    { t: '있나 보고 자리 찾기', q: '묶음 [4 7 2 9]에 7이 있으면 「7이 있어요」를 보여 주고, 몇 번째 칸인지도 보여 줘요.', lines: ['nums = [4 7 2 9];', 'if any(nums == 7)', "  disp('7이 있어요');", "  fprintf('%d번째 칸\\n', find(nums == 7));", 'end'],
      out: '7이 있어요\n2번째 칸', why: 'nums == 7 은 칸마다 참 거짓을 담은 묶음 [0 1 0 0]이에요. any는 참이 하나라도 있는지, find는 참인 칸 번호를 알려 줘요.' },
    { t: '통과한 점수만', q: '점수 [55 82 91 47 76]에서 60점 이상만 골라, 몇 명인지와 그 점수들을 한 줄에 보여 줘요.', lines: ['s = [55 82 91 47 76];', 'pass = s(s >= 60);', "fprintf('통과 %d명: ', length(pass));", "fprintf('%d ', pass);", "fprintf('\\n');"],
      extra: ['pass = s >= 60;'], out: '통과 3명: 82 91 76 ', why: 's(조건)처럼 묶음 괄호 안에 조건을 넣으면 참인 칸만 골라내요. s >= 60 만 담으면 점수가 아니라 1과 0이 담겨요.' },
    { t: '두 값 맞바꾸기', q: 'a에 3, b에 8을 차례로 담은 뒤, 임시 상자 tmp로 두 값을 맞바꿔 보여 줘요.', lines: ['a = 3;', 'b = 8;', 'tmp = a;', 'a = b;', 'b = tmp;', "fprintf('a = %d, b = %d\\n', a, b);"],
      out: 'a = 8, b = 3', why: 'a = b; 를 먼저 하면 a에 있던 3이 사라져요. 그래서 a를 tmp에 먼저 옮겨 두고, 마지막에 tmp를 b에 넣어요.' },
    { t: '점수 순위표', q: '점수 [70 95 80]을 큰 것부터 줄 세워 「1등: 2번 학생 95점」처럼 등수대로 보여 줘요.', lines: ['s = [70 95 80];', "[v, idx] = sort(s, 'descend');", 'for i = 1:length(v)', "  fprintf('%d등: %d번 학생 %d점\\n', i, idx(i), v(i));", 'end'],
      extra: ['[v, idx] = sort(s);'], out: '1등: 2번 학생 95점\n2등: 3번 학생 80점\n3등: 1번 학생 70점', why: "sort(s, 'descend')는 큰 것부터 줄 세워요. 두 번째로 돌려주는 idx는 그 값이 원래 몇 번째 칸에 있었는지예요. 'descend' 가 없으면 작은 것부터예요." }
  ],
  u11: [
    { t: '이름표 붙여 담기', q: '사과 값 1500원을 담고, 배 값은 사과 값의 두 배로 담아요. 그다음 사과 값만 500원 내린 뒤 두 값을 보여 줘요.', lines: ['price.apple = 1500;', 'price.pear = price.apple * 2;', 'price.apple = price.apple - 500;', "fprintf('사과 %d원, 배 %d원\\n', price.apple, price.pear);"],
      out: '사과 1000원, 배 3000원', why: '구조체.이름표 = 값 으로 담아요. 배 값은 사과 값을 내리기 전에 정해서 3000원이에요. 사과 값을 먼저 내리면 배 값이 2000원이 돼요.' },
    { t: '이름표가 있나 묻기', q: '책 구조체에 title만 담은 뒤, price 이름표가 있는지 물어 알려 줘요. 그다음 price를 더하고 값을 보여 줘요.', lines: ["book.title = 'MATLAB';", "if isfield(book, 'price')", "  disp('값이 있어요');", 'else', "  disp('값이 없어요');", 'end', 'book.price = 12000;', "fprintf('값: %d원\\n', book.price);"],
      out: '값이 없어요\n값: 12000원', why: "isfield(구조체, '이름표')는 그 이름표가 있으면 1, 없으면 0이에요. 묻는 때에는 아직 price가 없어서 「값이 없어요」가 나와요." },
    { t: '모든 이름표 훑기', q: '과목 점수를 kor 90, math 85, eng 70 순서로 담고, 이름표마다 「kor 90」처럼 한 줄씩 보여 줘요.', lines: ['scores.kor = 90;', 'scores.math = 85;', 'scores.eng = 70;', "for k = fieldnames(scores)'", '  name = char(k);', "  fprintf('%s %d\\n', name, scores.(name));", 'end'],
      out: 'kor 90\nmath 85\neng 70', why: 'fieldnames는 이름표를 처음 넣은 차례대로 돌려줘요. 그래서 결과 순서가 담은 순서와 같아요. scores.(name)은 글자로 고른 이름표의 값을 꺼내요.' },
    { t: '단어마다 몇 번', q: '문장 cat dog cat을 단어로 잘라, 단어마다 몇 번 나왔는지 세어 cat과 dog의 횟수를 보여 줘요.', lines: ['count = struct();', "for w = strsplit('cat dog cat')", '  word = char(w);', '  if isfield(count, word)', '    count.(word) = count.(word) + 1;', '  else', '    count.(word) = 1;', '  end', 'end', "fprintf('cat %d번, dog %d번\\n', count.cat, count.dog);"],
      extra: ['    count.(word) = 0;'], out: 'cat 2번, dog 1번', why: '처음 본 단어는 이름표가 없으니 1로 만들고, 이미 있으면 1을 더해요. 빈 구조체 struct()를 먼저 만들어 둬야 isfield로 물을 수 있어요.' }
  ],
  p: [
    { t: '성적 처리기', q: '점수 [90 75 62 85]의 평균(소수 첫째 자리까지), 최고, 최저를 차례로 보여 줘요.', lines: ['scores = [90 75 62 85];', "fprintf('평균: %.1f\\n', mean(scores));", "fprintf('최고: %d\\n', max(scores));", "fprintf('최저: %d\\n', min(scores));"],
      out: '평균: 78.0\n최고: 90\n최저: 62', why: 'mean·max·min은 묶음 하나를 받아 값 하나를 돌려줘요. 평균은 소수가 나올 수 있어 %.1f 자리로 찍어요.' },
    { t: '용돈 기록장', q: '용돈 기록 [5000 -3000 2000 -1500](들어온 돈은 양수, 나간 돈은 음수)을 처음부터 따라가며, 두 번째 기록부터 기록마다 남은 돈을 보여 줘요.', lines: ['money = [5000 -3000 2000 -1500];', 'bal = money(1);', 'for i = 2:length(money)', '  bal = bal + money(i);', "  fprintf('%d번째 뒤 남은 돈: %d원\\n', i, bal);", 'end'],
      extra: ['  bal = bal - money(i);'], out: '2번째 뒤 남은 돈: 2000원\n3번째 뒤 남은 돈: 4000원\n4번째 뒤 남은 돈: 2500원', why: '나간 돈은 음수라서 더하기만 해도 줄어들어요. 첫 기록으로 시작했으니 반복은 2번째부터 돌아요.' },
    { t: '단어장 보여 주기', q: '단어장에 apple 사과, cat 고양이를 차례로 담고, 단어가 몇 개인지 먼저 보여 준 뒤 「apple - 사과」처럼 한 줄씩 보여 줘요.', lines: ["words.apple = '사과';", "words.cat = '고양이';", "fprintf('단어 %d개\\n', numel(fieldnames(words)));", "for k = fieldnames(words)'", '  eng = char(k);', "  fprintf('%s - %s\\n', eng, words.(eng));", 'end'],
      extra: ["  fprintf('%s - %s\\n', words.(eng), eng);"], out: '단어 2개\napple - 사과\ncat - 고양이', why: '이름표가 문제(영어), 값이 정답(뜻)이에요. numel(fieldnames(words))는 이름표 수라서 단어 수가 돼요.' },
    { t: '재고 모자람 알림', q: '연필 10, 지우개 2, 공책 6을 차례로 담고 연필을 7자루 판 뒤, 5개보다 적은 물건만 알려 줘요.', lines: ['stock.pencil = 10;', 'stock.eraser = 2;', 'stock.note = 6;', 'stock.pencil = stock.pencil - 7;', "for k = fieldnames(stock)'", '  name = char(k);', '  if stock.(name) < 5', "    fprintf('%s 모자라요: %d개\\n', name, stock.(name));", '  end', 'end'],
      extra: ['stock.pencil = stock.pencil + 7;'], out: 'pencil 모자라요: 3개\neraser 모자라요: 2개', why: '판 다음에 훑어야 연필이 3자루로 줄어 알림에 들어가요. 이름표를 하나씩 꺼내 조건으로 견주는 것이 재고 보고서의 뼈대예요.' }
  ]
};
