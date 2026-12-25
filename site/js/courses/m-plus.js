// MATLAB 🚀 도전 실습(C-4, 확인-실습더-시안.html 승인안): 5단원 × 10개 = 50개.
// 단원마다 follow 1 → change 2 → blank 3 → write 2 → 🔥 도전 2(challenge:true).
// MATLAB 은 브라우저에서 돌릴 수 없어 실행하지 않는다(selfCheck). cases 의 expected 는 모범 답안을 MATLAB 에서 돌렸을 때의 결과를
// 손으로 계산해 적은 것(input 은 물음과 친 값까지 함께 적음). 소수·무작위 흉내(LCG)가 나오는 것은 node 로 같은 계산을 해 맞춰 보았다.
// 재귀 함수는 스크립트 맨 아래의 함수(local function)로 쓴다. 무작위 대신 x = mod(75*x + 74, 65537) 로 정해진 수열을 만든다.
// 검사: node tools/check-course.mjs m-plus (형식만)
const L = (...lines) => lines.join('\n');

// ---------- 모범 답안(힌트에서도 쓰는 것) ----------
const S01 = L('for i = 1:5', "    fprintf('%d! = %d\\n', i, fact(i))", 'end', '', 'function r = fact(n)', '    if n == 1', '        r = 1;', '    else', '        r = n * fact(n - 1);', '    end', 'end');
const S07 = L("s = input('글자: ', 's');", "fprintf('거꾸로: %s\\n', rev(s))", '', 'function r = rev(s)', '    if length(s) <= 1', '        r = s;', '    else', '        r = [rev(s(2:end)) s(1)];', '    end', 'end');
const S08 = L("a = input('a: ');", "b = input('b: ');", "fprintf('최대공약수: %d\\n', g(a, b))", '', 'function r = g(a, b)', '    if b == 0', '        r = a;', '    else', '        r = g(b, mod(a, b));', '    end', 'end');
const S09 = L("n = input('원판 수: ');", "cnt = hanoi(n, 'A', 'B', 'C');", "fprintf('모두 %d번\\n', cnt)", '', 'function c = hanoi(n, from, via, to)', '    if n == 0', '        c = 0;', '        return', '    end', '    x = hanoi(n - 1, from, to, via);', "    fprintf('%s → %s\\n', from, to)", '    y = hanoi(n - 1, via, from, to);', '    c = x + 1 + y;', 'end');
const S10 = L("n = input('n: ');", 'cnt = perm([], 1:n, 0);', "fprintf('모두 %d가지\\n', cnt)", '', 'function cnt = perm(done, rest, cnt)', '    if isempty(rest)', "        fprintf('%d ', done)", "        fprintf('\\n')", '        cnt = cnt + 1;', '        return', '    end', '    for i = 1:length(rest)', '        cnt = perm([done rest(i)], rest([1:i-1 i+1:end]), cnt);', '    end', 'end');
const S11 = L('a = [29 10 14 37 13];', 'n = length(a);', 'for i = 1:n-1', '    [~, k] = min(a(i:n));', '    k = k + i - 1;', '    a([i k]) = a([k i]);', "    fprintf('%d단계: ', i)", "    fprintf('%d ', a)", "    fprintf('\\n')", 'end');
const S17 = L("cmd = input('명령: ', 's');", "q = '';", 'for c = cmd', "    if c == '-'", '        if isempty(q)', "            disp('줄이 비었어요')", '        else', "            fprintf('%s 나감\\n', q(1))", '            q(1) = [];', '        end', '    else', '        q(end + 1) = c;', '    end', 'end', 'if isempty(q)', "    disp('남은 줄: (없음)')", 'else', "    fprintf('남은 줄: %s\\n', q)", 'end');
const S18 = L("a = input('수들: ');", 'u = unique(a);', 'cnt = zeros(1, length(u));', 'for i = 1:length(u)', '    cnt(i) = sum(a == u(i));', 'end', "[cnt, idx] = sort(cnt, 'descend');", 'u = u(idx);', 'for i = 1:length(u)', "    fprintf('%d: %d번\\n', u(i), cnt(i))", 'end');
const S19 = L("iv = input('구간들: ');", 'iv = sortrows(iv);', 'cur = iv(1, :);', 'for i = 2:size(iv, 1)', '    if iv(i, 1) <= cur(2)', '        cur(2) = max(cur(2), iv(i, 2));', '    else', "        fprintf('%d~%d\\n', cur(1), cur(2))", '        cur = iv(i, :);', '    end', 'end', "fprintf('%d~%d\\n', cur(1), cur(2))");
const S20 = L("a = input('a: ');", "b = input('b: ');", 'c = [];', 'i = 1;', 'j = 1;', 'while i <= length(a) && j <= length(b)', '    if a(i) <= b(j)', '        c(end + 1) = a(i);', '        i = i + 1;', '    else', '        c(end + 1) = b(j);', '        j = j + 1;', '    end', 'end', 'c = [c a(i:end) b(j:end)];', "fprintf('%d ', c)", "fprintf('\\n')");
const S21 = L("s = '나는 코딩을 정말 좋아해요';", "words = strsplit(s, ' ');", "fprintf('단어 수: %d\\n', numel(words))", 'for i = 1:numel(words)', "    fprintf('%d. %s\\n', i, words{i})", 'end');
const S27 = L("s = input('문장: ', 's');", "words = strsplit(s, ' ');", 'best = words{1};', 'for i = 2:numel(words)', '    if length(words{i}) > length(best)', '        best = words{i};', '    end', 'end', "fprintf('가장 긴 단어: %s (%d글자)\\n', best, length(best))");
const S28 = L("s = input('식: ', 's');", "p = strsplit(s, ' ');", 'a = str2double(p{1});', 'op = p{2};', 'b = str2double(p{3});', 'switch op', "    case '+'", '        r = a + b;', "    case '-'", '        r = a - b;', "    case '*'", '        r = a * b;', "    case '/'", '        r = a / b;', 'end', "fprintf('= %g\\n', r)");
const S29 = L("s = input('압축: ', 's');", "out = '';", 'i = 1;', 'while i <= length(s)', '    ch = s(i);', '    j = i + 1;', "    while j <= length(s) && s(j) >= '0' && s(j) <= '9'", '        j = j + 1;', '    end', '    n = str2double(s(i + 1:j - 1));', '    out = [out repmat(ch, 1, n)];', '    i = j;', 'end', "fprintf('풀기: %s\\n', out)");
const S30 = L("s = lower(input('문장: ', 's'));", "words = strsplit(s, ' ');", "u = unique(words, 'stable');", 'cnt = zeros(1, numel(u));', 'for i = 1:numel(u)', '    cnt(i) = sum(strcmp(words, u{i}));', 'end', "[cnt, idx] = sort(cnt, 'descend');", 'u = u(idx);', 'for i = 1:numel(u)', "    fprintf('%s: %d\\n', u{i}, cnt(i))", 'end');
const S31 = L('secret = [3 7 1];', 'guesses = [1 7 4; 3 1 7; 3 7 1];', 'for k = 1:size(guesses, 1)', '    g = guesses(k, :);', '    s = sum(g == secret);', '    b = sum(ismember(g, secret)) - s;', "    fprintf('%d%d%d: %d스트라이크 %d볼\\n', g(1), g(2), g(3), s, b)", 'end');
const S37 = L("maze = ['S.#..'; '..#.#'; '#...#'; '#.#.G'];", "moves = input('움직임: ', 's');", 'r = 1;', 'c = 1;', 'for k = moves', '    nr = r;', '    nc = c;', '    switch k', "        case 'U'", '            nr = r - 1;', "        case 'D'", '            nr = r + 1;', "        case 'L'", '            nc = c - 1;', "        case 'R'", '            nc = c + 1;', '    end', "    if nr < 1 || nr > size(maze, 1) || nc < 1 || nc > size(maze, 2) || maze(nr, nc) == '#'", "        fprintf('%s: 막힘 (%d,%d)\\n', k, r, c)", '    else', '        r = nr;', '        c = nc;', "        fprintf('%s: (%d,%d)\\n', k, r, c)", '    end', 'end', "if maze(r, c) == 'G'", "    disp('도착!')", 'else', "    disp('아직 도착 못 했어요')", 'end');
const S38 = L("g = input('판: ');", '[R, C] = size(g);', 'nxt = zeros(R, C);', 'for r = 1:R', '    for c = 1:C', '        n = sum(sum(g(max(r-1, 1):min(r+1, R), max(c-1, 1):min(c+1, C)))) - g(r, c);', '        if g(r, c) == 1 && (n == 2 || n == 3)', '            nxt(r, c) = 1;', '        elseif g(r, c) == 0 && n == 3', '            nxt(r, c) = 1;', '        end', '    end', 'end', 'for r = 1:R', "    row = repmat('.', 1, C);", "    row(nxt(r, :) == 1) = '#';", "    fprintf('%s\\n', row)", 'end');
const S39 = L("row = input('줄: ');", 'n = length(row);', 'v = row(row ~= 0);', 'out = [];', 'i = 1;', 'while i <= length(v)', '    if i < length(v) && v(i) == v(i + 1)', '        out(end + 1) = 2 * v(i);', '        i = i + 2;', '    else', '        out(end + 1) = v(i);', '        i = i + 1;', '    end', 'end', 'out = [out zeros(1, n - length(out))];', "fprintf('%d ', out)", "fprintf('\\n')");
const S40 = L("R = input('줄 수: ');", 'm = [];', 'for i = 1:R', "    m = [m; input(sprintf('%d줄: ', i), 's')];", 'end', 'C = size(m, 2);', "[sr, sc] = find(m == 'S');", "[gr, gc] = find(m == 'G');", 'dist = -ones(R, C);', 'dist(sr, sc) = 0;', 'q = [sr sc];', 'head = 1;', 'dr = [-1 1 0 0];', 'dc = [0 0 -1 1];', 'while head <= size(q, 1)', '    r = q(head, 1);', '    c = q(head, 2);', '    head = head + 1;', '    for k = 1:4', '        nr = r + dr(k);', '        nc = c + dc(k);', "        if nr >= 1 && nr <= R && nc >= 1 && nc <= C && m(nr, nc) ~= '#' && dist(nr, nc) < 0", '            dist(nr, nc) = dist(r, c) + 1;', '            q(end + 1, :) = [nr nc];', '        end', '    end', 'end', 'if dist(gr, gc) < 0', "    disp('갈 수 없어요')", 'else', "    fprintf('최단 %d칸\\n', dist(gr, gc))", 'end');
const S41 = L('money = 1000000;', 'rate = 0.03;', 'for year = 1:5', '    money = money * (1 + rate);', "    fprintf('%d년 뒤: %.0f원\\n', year, money)", 'end', "fprintf('늘어난 돈: %.0f원\\n', money - 1000000)");
const S47 = L("h = input('처음 높이(m): ');", "r = input('튀어 오르는 비율(퍼센트): ');", 'n = 0;', 'while h >= 1', '    h = h * r / 100;', '    n = n + 1;', "    fprintf('%d번째: %.2f m\\n', n, h)", 'end', "fprintf('%d번 튀고 1 m 아래로 내려왔어요\\n', n)");
const S48 = L("x = input('시작값: ');", "n = input('몇 번: ');", "s = '';", 'heads = 0;', 'for i = 1:n', '    x = mod(75 * x + 74, 65537);', '    if x < 32768', "        s = [s '앞'];", '        heads = heads + 1;', '    else', "        s = [s '뒤'];", '    end', 'end', "fprintf('%s\\n', s)", "fprintf('앞면 %d번 (%.1f%%)\\n', heads, 100 * heads / n)");
const S49 = L("N = input('사람 수: ');", "I = input('처음 아픈 사람: ');", "b = input('옮기는 비율(퍼센트): ');", "g = input('낫는 비율(퍼센트): ');", "days = input('며칠: ');", 'S = N - I;', 'R = 0;', "fprintf('0일: S=%d I=%d R=%d\\n', S, I, R)", 'best = I;', 'bestDay = 0;', 'for d = 1:days', '    newI = floor(b * S * I / (100 * N));', '    newR = floor(g * I / 100);', '    S = S - newI;', '    I = I + newI - newR;', '    R = R + newR;', "    fprintf('%d일: S=%d I=%d R=%d\\n', d, S, I, R)", '    if I > best', '        best = I;', '        bestDay = d;', '    end', 'end', "fprintf('가장 많이 아팠던 날: %d일 (%d명)\\n', bestDay, best)");
const S50 = L("x = input('시작값: ');", "n = input('점 개수: ');", 'inside = 0;', 'for i = 1:n', '    x = mod(16807 * x, 2147483647);', '    px = x / 2147483647;', '    x = mod(16807 * x, 2147483647);', '    py = x / 2147483647;', '    if px^2 + py^2 <= 1', '        inside = inside + 1;', '    end', 'end', "fprintf('점 %d개 중 원 안 %d개\\n', n, inside)", "fprintf('원주율 어림: %.4f\\n', 4 * inside / n)");

const course = {
  lang: 'm', name: 'MATLAB', josa: '을', ext: 'm', plus: true, selfCheck: true,
  units: [
    { id: 'c1', title: '재귀와 나누어 풀기', goal: '큰 문제를 같은 모양의 작은 문제로 나누어 스스로를 부르는 함수로 풀 수 있어요' },
    { id: 'c2', title: '자료 다루기', goal: '정렬·탐색·스택·큐로 여러 자료를 빠르고 정확하게 다룰 수 있어요' },
    { id: 'c3', title: '글자 다루기 더', goal: '글자를 압축하고 비교하고 세어서 문장 속 정보를 뽑아낼 수 있어요' },
    { id: 'c4', title: '작은 게임', goal: '게임의 규칙을 행렬과 코드로 옮겨 판정하고 한 칸씩 움직이게 만들 수 있어요' },
    { id: 'c5', title: '시뮬레이션', goal: '시간에 따라 바뀌는 상황을 반복문으로 흉내 내어 결과를 미리 볼 수 있어요' }
  ],
  lessons: [
    // ---------- c1 재귀와 나누어 풀기 ----------
    {
      id: 'mp-c1-01', unit: 'c1', kind: 'follow', title: '팩토리얼 따라 하기', time: 4,
      lead: 'MATLAB은 이 사이트에서 실행되지 않아요. 코드를 써 본 뒤 "모범 답안과 비교"로 견주어 보며 배워요. 함수 안에서 자기 자신을 다시 부르는 것을 재귀라고 해요. 5!(5 팩토리얼)은 5 × 4 × 3 × 2 × 1 인데, 이것은 5 × 4! 와 같아요. 큰 문제를 "조금 작은 같은 문제"로 넘기다가 가장 작은 경우(1! = 1)에서 멈추면 답이 나와요. MATLAB 스크립트에서는 함수를 파일 맨 아래에 둬요.',
      task: '예제를 그대로 따라 쳐 보고, 1!부터 5!까지 아래처럼 나오는지 비교하세요.\n1! = 1\n2! = 2\n...\n5! = 120',
      hints: ['fact(n)은 n * fact(n - 1)을 돌려줘요.', 'n이 1이면 더 부르지 않고 r = 1 로 끝내요. 이것이 "멈춤 조건"이에요.', '그대로 쓰고 비교하면 돼요.'],
      starter: S01, solution: S01,
      cases: [{ stdin: [], expected: '1! = 1\n2! = 2\n3! = 6\n4! = 24\n5! = 120' }],
      note: '재귀 = 멈춤 조건 + 더 작은 문제로 자기 자신 부르기 · 함수는 스크립트 맨 아래에'
    },
    {
      id: 'mp-c1-02', unit: 'c1', kind: 'change', title: '카운트다운 재귀 고치기', time: 6,
      lead: '재귀 함수에서 fprintf를 자기 자신을 부르기 "전"에 쓰느냐 "뒤"에 쓰느냐에 따라 순서가 달라져요. 부르기 전에 찍으면 내려가면서 큰 수부터, 부른 뒤에 찍으면 가장 깊이 들어갔다가 돌아오면서 작은 수부터 나와요.',
      task: '수를 입력받아 그 수부터 1까지 거꾸로 센 뒤 "발사!"를 보여 주세요. 3을 넣으면\n3\n2\n1\n발사!\n지금 코드는 "발사!"가 먼저 나오고 수가 거꾸로 나와요. 고쳐 보세요.',
      hints: ['지금은 countdown(n - 1)을 먼저 부르고 나서 n을 찍어요.', '찍기를 먼저 하고, 그다음에 자기 자신을 불러야 해요.', "fprintf('%d\\n', n) 줄을 countdown(n - 1) 줄 위로 옮겨요."],
      starter: L("n = input('n: ');", 'countdown(n)', '', 'function countdown(n)', '    if n == 0', "        disp('발사!')", '        return', '    end', '    countdown(n - 1)', "    fprintf('%d\\n', n)", 'end'),
      solution: L("n = input('n: ');", 'countdown(n)', '', 'function countdown(n)', '    if n == 0', "        disp('발사!')", '        return', '    end', "    fprintf('%d\\n', n)", '    countdown(n - 1)', 'end'),
      cases: [{ stdin: ['3'], expected: 'n: 3\n3\n2\n1\n발사!' }, { stdin: ['1'], expected: 'n: 1\n1\n발사!' }],
      note: '찍기를 재귀 호출 앞에 두면 내려가면서, 뒤에 두면 돌아오면서 찍혀요.'
    },
    {
      id: 'mp-c1-03', unit: 'c1', kind: 'change', title: '합 구하기 재귀의 멈춤 조건 고치기', time: 6,
      lead: '1부터 n까지의 합은 "n + (1부터 n빼기 1까지의 합)"이에요. 이렇게 계속 줄여 가다 n이 0이 되면 더할 것이 없으니 합은 0이에요. 멈춤 조건에서 돌려주는 값이 틀리면 모든 답이 조금씩 틀어져요.',
      task: '수 n을 입력받아 1부터 n까지의 합을 보여 주세요. 10을 넣으면 "합: 55", 1을 넣으면 "합: 1"이에요. 지금 코드는 답이 1씩 커요. 멈춤 조건을 고쳐 보세요.',
      hints: ['n이 0일 때 1부터 0까지의 합은 얼마일까요? 더할 수가 하나도 없어요.', '멈춤 조건에서 s에 넣는 값을 바꿔야 해요.', 's = 0;'],
      starter: L("n = input('n: ');", "fprintf('합: %d\\n', total(n))", '', 'function s = total(n)', '    if n == 0', '        s = 1;', '    else', '        s = n + total(n - 1);', '    end', 'end'),
      solution: L("n = input('n: ');", "fprintf('합: %d\\n', total(n))", '', 'function s = total(n)', '    if n == 0', '        s = 0;', '    else', '        s = n + total(n - 1);', '    end', 'end'),
      cases: [{ stdin: ['10'], expected: 'n: 10\n합: 55' }, { stdin: ['1'], expected: 'n: 1\n합: 1' }],
      note: '멈춤 조건의 값이 틀리면 그 위로 쌓이는 모든 답이 틀어져요.'
    },
    {
      id: 'mp-c1-04', unit: 'c1', kind: 'blank', title: '피보나치 재귀 빈칸', time: 7,
      lead: '피보나치 수는 1, 1, 2, 3, 5, 8 … 처럼 앞의 두 수를 더해 다음 수를 만들어요. 그래서 n번째 수 = (n빼기 1번째 수) + (n빼기 2번째 수)예요. 첫째와 둘째는 1로 정해 두고 멈춰요.',
      task: '빈칸을 채워 몇 개를 입력받아 피보나치 수를 그만큼 보여 주세요. 10을 넣으면\n1 1 2 3 5 8 13 21 34 55',
      hints: ['바로 앞의 수는 fib(n - 1)이에요.', '그 앞의 수는 n에서 얼마를 뺀 번째일까요?', 'f = fib(n - 1) + fib(n - 2);'],
      starter: L("n = input('몇 개: ');", 'for i = 1:n', "    fprintf('%d ', fib(i))", 'end', "fprintf('\\n')", '', 'function f = fib(n)', '    if n <= 2', '        f = 1;', '    else', '        f = fib(n - 1) + fib(n - ___);', '    end', 'end'),
      solution: L("n = input('몇 개: ');", 'for i = 1:n', "    fprintf('%d ', fib(i))", 'end', "fprintf('\\n')", '', 'function f = fib(n)', '    if n <= 2', '        f = 1;', '    else', '        f = fib(n - 1) + fib(n - 2);', '    end', 'end'),
      cases: [{ stdin: ['10'], expected: '몇 개: 10\n1 1 2 3 5 8 13 21 34 55 ' }],
      note: '피보나치 = 앞의 두 수의 합 · 재귀가 두 갈래로 나뉘어요'
    },
    {
      id: 'mp-c1-05', unit: 'c1', kind: 'blank', title: '거듭제곱 재귀 빈칸', time: 7,
      lead: 'a를 n번 곱하는 a^n 은 반으로 나누어 빨리 구할 수 있어요. a^10 = a^5 × a^5 이고, a^5 = a^2 × a^2 × a 처럼요. n을 반으로 줄여 가며 자기 자신을 부르면 곱셈 횟수가 확 줄어요. floor는 소수점 아래를 버려요.',
      task: '빈칸을 채워 a와 n을 입력받아 a^n 을 보여 주세요. 3과 5를 넣으면 "3^5 = 243"이 나와요.',
      hints: ['n을 반으로 줄이려면 무엇으로 나눌까요?', 'n이 홀수일 때는 floor로 소수점을 버리고, 나중에 a를 한 번 더 곱해요.', 'half = pw(a, floor(n / 2));'],
      starter: L("a = input('a: ');", "n = input('n: ');", "fprintf('%d^%d = %d\\n', a, n, pw(a, n))", '', 'function r = pw(a, n)', '    if n == 0', '        r = 1;', '        return', '    end', '    half = pw(a, floor(n / ___));', '    if mod(n, 2) == 0', '        r = half * half;', '    else', '        r = half * half * a;', '    end', 'end'),
      solution: L("a = input('a: ');", "n = input('n: ');", "fprintf('%d^%d = %d\\n', a, n, pw(a, n))", '', 'function r = pw(a, n)', '    if n == 0', '        r = 1;', '        return', '    end', '    half = pw(a, floor(n / 2));', '    if mod(n, 2) == 0', '        r = half * half;', '    else', '        r = half * half * a;', '    end', 'end'),
      cases: [{ stdin: ['3', '5'], expected: 'a: 3\nn: 5\n3^5 = 243' }, { stdin: ['2', '10'], expected: 'a: 2\nn: 10\n2^10 = 1024' }],
      note: '반으로 나누어 풀기 → 곱셈이 n번에서 몇 번으로 확 줄어요'
    },
    {
      id: 'mp-c1-06', unit: 'c1', kind: 'blank', title: '자릿수 합 빈칸', time: 6,
      lead: '수의 맨 끝자리는 mod(n, 10)으로 얻고, 끝자리를 떼어 낸 나머지 수는 floor(n / 10)으로 얻어요. 그러니 "자릿수의 합 = 끝자리 + (끝자리를 뗀 수의 자릿수의 합)"으로 재귀를 만들 수 있어요. 한 자리 수가 되면 그 수 자신이 답이에요.',
      task: '빈칸을 채워 자연수를 입력받아 자릿수의 합을 보여 주세요. 2026을 넣으면 2 + 0 + 2 + 6 = 10 이라 "자릿수의 합: 10"이 나와요.',
      hints: ['n / 10 은 202.6 처럼 소수가 될 수 있어요.', '소수점 아래를 버리는 함수가 필요해요.', 's = mod(n, 10) + ds(floor(n / 10));'],
      starter: L("n = input('수: ');", "fprintf('자릿수의 합: %d\\n', ds(n))", '', 'function s = ds(n)', '    if n < 10', '        s = n;', '    else', '        s = mod(n, 10) + ds(___(n / 10));', '    end', 'end'),
      solution: L("n = input('수: ');", "fprintf('자릿수의 합: %d\\n', ds(n))", '', 'function s = ds(n)', '    if n < 10', '        s = n;', '    else', '        s = mod(n, 10) + ds(floor(n / 10));', '    end', 'end'),
      cases: [{ stdin: ['2026'], expected: '수: 2026\n자릿수의 합: 10' }, { stdin: ['7'], expected: '수: 7\n자릿수의 합: 7' }],
      note: 'mod(n, 10) → 끝자리 · floor(n / 10) → 끝자리를 뗀 수'
    },
    {
      id: 'mp-c1-07', unit: 'c1', kind: 'write', title: '문자열 뒤집기 재귀 짜기', time: 8,
      lead: '글자를 뒤집는 것도 나누어 풀 수 있어요. "hello"를 뒤집으면 "ello"를 뒤집은 것 뒤에 "h"를 붙인 것과 같아요. 글자가 1개 이하이면 뒤집어도 그대로라서 거기서 멈춰요. s(2:end)는 둘째 글자부터 끝까지, [가 나]는 두 글자 묶음을 이어 붙여요.',
      task: "글자를 입력받아 재귀 함수로 뒤집어 보여 주세요(fliplr 쓰지 않기). 글자는 input('글자: ', 's')로 받아요.\nhello 를 넣으면 → 거꾸로: olleh\nMATLAB 을 넣으면 → 거꾸로: BALTAM",
      hints: ['맨 아래에 function r = rev(s) … end 를 만들어요. length(s) <= 1 이면 r = s; 로 멈춰요.', '아니면 r = [rev(s(2:end)) s(1)]; — 나머지를 뒤집고 첫 글자를 맨 뒤에 붙여요.', S07],
      starter: L('% 글자를 입력받아 재귀로 뒤집어 보여 주세요', '', '% 아래에 function r = rev(s) … end 를 만드세요', ''),
      solution: S07,
      cases: [{ stdin: ['hello'], expected: '글자: hello\n거꾸로: olleh' }, { stdin: ['MATLAB'], expected: '글자: MATLAB\n거꾸로: BALTAM' }],
      note: '뒤집기(s) = [뒤집기(s의 나머지) 첫 글자]'
    },
    {
      id: 'mp-c1-08', unit: 'c1', kind: 'write', title: '최대공약수(유클리드) 재귀 짜기', time: 8,
      lead: '유클리드 호제법은 "a와 b의 최대공약수 = b와 (a를 b로 나눈 나머지)의 최대공약수"라는 성질을 써요. 나머지가 0이 되면 그때의 a가 답이에요. 이 성질이 그대로 재귀 함수가 돼요.',
      task: '두 자연수 a, b를 입력받아 재귀 함수로 최대공약수를 보여 주세요(gcd 쓰지 않기).\n84, 36 → 최대공약수: 12\n17, 5 → 최대공약수: 1',
      hints: ['function r = g(a, b) 를 만들어요. b가 0이면 r = a; 로 멈춰요.', '아니면 r = g(b, mod(a, b)); — 자리를 바꾸고 나머지를 넘겨요.', S08],
      starter: L('% a, b 를 입력받아 재귀로 최대공약수를 보여 주세요', '', '% 아래에 function r = g(a, b) … end 를 만드세요', ''),
      solution: S08,
      cases: [{ stdin: ['84', '36'], expected: 'a: 84\nb: 36\n최대공약수: 12' }, { stdin: ['17', '5'], expected: 'a: 17\nb: 5\n최대공약수: 1' }],
      note: 'g(a, b) = g(b, mod(a, b)), b가 0이면 a'
    },
    {
      id: 'mp-c1-09', unit: 'c1', kind: 'write', title: '하노이 탑 옮기는 순서', time: 15, challenge: true,
      lead: '하노이 탑은 A 기둥에 쌓인 원판을 C 기둥으로 모두 옮기는 놀이예요. 한 번에 한 장만 옮기고, 큰 원판을 작은 원판 위에 올리면 안 돼요. 비결은 나누어 생각하기예요. n장을 옮기려면 ① 위의 n빼기 1장을 B로 치우고 ② 가장 큰 원판을 C로 옮기고 ③ B에 있는 n빼기 1장을 C로 옮기면 돼요. ①과 ③은 같은 문제의 작은 판이라 재귀로 풀려요.',
      task: '원판 수 n을 입력받아 옮기는 순서를 한 줄에 하나씩 "A → C"처럼 보여 주고, 마지막 줄에 옮긴 횟수를 보여 주세요. 2를 넣으면\nA → B\nA → C\nB → C\n모두 3번\n0을 넣으면 옮길 것이 없으니 "모두 0번"만 나와요.',
      hints: ['함수 c = hanoi(n, from, via, to)를 만들고, n이 0이면 c = 0; 으로 멈춰요. 기둥 이름은 글자 하나라 %s 로 찍어요.', '먼저 x = hanoi(n - 1, from, to, via); 로 작은 탑을 치워요. 다음에 fprintf로 from → to 를 찍어요. 그 뒤 y = hanoi(n - 1, via, from, to); 로 작은 탑을 옮기고, c = x + 1 + y; 로 횟수를 더해요.', S09],
      starter: L('% 원판 수를 입력받아 하노이 탑을 옮기는 순서와 횟수를 보여 주세요', ''),
      solution: S09,
      cases: [
        { stdin: ['3'], expected: '원판 수: 3\nA → C\nA → B\nC → B\nA → C\nB → A\nB → C\nA → C\n모두 7번' },
        { stdin: ['2'], expected: '원판 수: 2\nA → B\nA → C\nB → C\n모두 3번' },
        { stdin: ['1'], expected: '원판 수: 1\nA → C\n모두 1번' },
        { stdin: ['0'], expected: '원판 수: 0\n모두 0번' }
      ],
      note: 'n장 옮기기 = n빼기 1장 치우기 + 큰 것 하나 + n빼기 1장 다시 옮기기 → 모두 2^n 빼기 1번'
    },
    {
      id: 'mp-c1-10', unit: 'c1', kind: 'write', title: '1~n 으로 만드는 모든 순서(순열)', time: 15, challenge: true,
      lead: '1, 2, 3을 한 줄로 세우는 방법은 6가지예요. 첫자리에 하나를 고르면, 남은 수로 "더 작은 같은 문제"를 풀면 돼요. 재귀 함수에 "지금까지 고른 수(done)"와 "아직 남은 수(rest)"를 넘기고, 남은 수가 없으면 한 줄을 찍어요. rest([1:i-1 i+1:end])는 i번째 칸만 뺀 묶음이에요.',
      task: 'n을 입력받아 1부터 n까지로 만드는 모든 순서를 작은 것부터 한 줄에 하나씩 보여 주고, 마지막에 몇 가지인지 보여 주세요. 3을 넣으면\n1 2 3\n1 3 2\n2 1 3\n2 3 1\n3 1 2\n3 2 1\n모두 6가지',
      hints: ['function cnt = perm(done, rest, cnt) 를 만들어요. isempty(rest)이면 done을 찍고 cnt를 1 늘려 돌려줘요.', '아니면 for i = 1:length(rest) 로 돌며 cnt = perm([done rest(i)], rest([1:i-1 i+1:end]), cnt); 를 불러요.', S10],
      starter: L('% n 을 입력받아 1~n 으로 만드는 모든 순서와 개수를 보여 주세요', ''),
      solution: S10,
      cases: [
        { stdin: ['3'], expected: 'n: 3\n1 2 3 \n1 3 2 \n2 1 3 \n2 3 1 \n3 1 2 \n3 2 1 \n모두 6가지' },
        { stdin: ['2'], expected: 'n: 2\n1 2 \n2 1 \n모두 2가지' },
        { stdin: ['1'], expected: 'n: 1\n1 \n모두 1가지' }
      ],
      note: '하나 고르고 → 남은 것으로 같은 문제 · 개수는 n × (n빼기 1) × … × 1 = n!'
    },

    // ---------- c2 자료 다루기 ----------
    {
      id: 'mp-c2-01', unit: 'c2', kind: 'follow', title: '선택 정렬 따라 하기', time: 4,
      lead: '선택 정렬은 "남은 것 중 가장 작은 것을 골라 앞으로 보내기"를 되풀이해요. MATLAB의 [~, k] = min(묶음)은 가장 작은 값이 몇 번째 칸에 있는지 k로 알려 줘요(~는 값은 버린다는 뜻). a([i k]) = a([k i]); 는 두 칸을 한 번에 맞바꿔요.',
      task: '예제를 그대로 따라 쳐 보고, 단계마다 묶음이 어떻게 바뀌는지 아래 결과와 비교하세요.',
      hints: ['a(i:n)에서 찾은 번호 k는 i번째부터 센 번호라서 k + i - 1 로 바꿔요.', 'a([i k]) = a([k i]); 는 i번째와 k번째를 맞바꿔요.', '그대로 쓰고 비교하면 돼요.'],
      starter: S11, solution: S11,
      cases: [{ stdin: [], expected: '1단계: 10 29 14 37 13 \n2단계: 10 13 14 37 29 \n3단계: 10 13 14 37 29 \n4단계: 10 13 14 29 37 ' }],
      note: '[~, k] = min(…) → 가장 작은 칸의 번호 · a([i k]) = a([k i]) → 맞바꾸기'
    },
    {
      id: 'mp-c2-02', unit: 'c2', kind: 'change', title: '버블 정렬 한 줄 바꾸기', time: 7,
      lead: '버블 정렬은 이웃한 두 칸을 비교해 큰 것을 뒤로 보내기를 되풀이해요. 두 칸을 맞바꿀 때는 한쪽 값을 임시 변수 t에 먼저 담아 둬야 해요. 그렇지 않으면 덮어쓴 값이 사라져요.',
      task: "수 묶음을 입력받아 작은 것부터 보여 주세요. [5 1 4 2 8]을 넣으면 \"1 2 4 5 8\"이 나와야 해요(입력할 때 대괄호까지 쳐요). 지금 코드는 \"1 1 2 2 8\"처럼 같은 수가 겹쳐 나와요. 한 줄을 고쳐 보세요.",
      hints: ['a(j) = a(j + 1); 을 한 뒤에는 a(j)에 원래 값이 남아 있지 않아요.', '원래 a(j) 값은 어디에 담아 두었나요?', 'a(j + 1) = t;'],
      starter: L("a = input('수들: ');", 'n = length(a);', 'for i = 1:n-1', '    for j = 1:n-i', '        if a(j) > a(j + 1)', '            t = a(j);', '            a(j) = a(j + 1);', '            a(j + 1) = a(j);', '        end', '    end', 'end', "fprintf('%d ', a)", "fprintf('\\n')"),
      solution: L("a = input('수들: ');", 'n = length(a);', 'for i = 1:n-1', '    for j = 1:n-i', '        if a(j) > a(j + 1)', '            t = a(j);', '            a(j) = a(j + 1);', '            a(j + 1) = t;', '        end', '    end', 'end', "fprintf('%d ', a)", "fprintf('\\n')"),
      cases: [{ stdin: ['[5 1 4 2 8]'], expected: '수들: [5 1 4 2 8]\n1 2 4 5 8 ' }, { stdin: ['[3 2 1]'], expected: '수들: [3 2 1]\n1 2 3 ' }],
      note: '맞바꾸기는 임시 변수 t로 — 또는 a([j j+1]) = a([j+1 j]);'
    },
    {
      id: 'mp-c2-03', unit: 'c2', kind: 'change', title: '내림차순으로 바꾸기', time: 5,
      lead: "MATLAB의 sort(묶음)은 작은 것부터(오름차순, 'ascend') 줄 세워요. 큰 것부터(내림차순) 세우려면 sort(묶음, 'descend')라고 써요. 등수를 매길 때는 큰 점수가 1등이니 내림차순이 필요해요.",
      task: '점수 묶음을 입력받아 1등부터 등수와 점수를 보여 주세요. [70 95 82 88]을 넣으면\n1등: 95점\n2등: 88점\n3등: 82점\n4등: 70점\n지금 코드는 꼴찌가 1등으로 나와요. 고쳐 보세요.',
      hints: ['지금은 작은 것부터 줄 세우고 있어요.', "'ascend'는 오름차순, 그 반대 말은?", "s = sort(s, 'descend');"],
      starter: L("s = input('점수들: ');", "s = sort(s, 'ascend');", 'for i = 1:length(s)', "    fprintf('%d등: %d점\\n', i, s(i))", 'end'),
      solution: L("s = input('점수들: ');", "s = sort(s, 'descend');", 'for i = 1:length(s)', "    fprintf('%d등: %d점\\n', i, s(i))", 'end'),
      cases: [{ stdin: ['[70 95 82 88]'], expected: '점수들: [70 95 82 88]\n1등: 95점\n2등: 88점\n3등: 82점\n4등: 70점' }],
      note: "sort(a) → 작은 것부터 · sort(a, 'descend') → 큰 것부터"
    },
    {
      id: 'mp-c2-04', unit: 'c2', kind: 'blank', title: '삽입 정렬 빈칸', time: 8,
      lead: '삽입 정렬은 카드를 한 장씩 손에 쥐고 알맞은 자리에 끼워 넣는 방법이에요. 지금 카드(key)보다 큰 앞쪽 카드를 한 칸씩 뒤로 밀고, 밀기가 멈춘 곳 바로 뒤에 key를 넣어요.',
      task: '빈칸을 채워 수 묶음을 작은 것부터 보여 주세요. [7 3 9 1 5]를 넣으면 "1 3 5 7 9"가 나와요.',
      hints: ['while이 멈추면 j는 key보다 크지 않은 칸(또는 0)을 가리켜요.', 'key는 그 칸의 바로 뒤에 들어가야 해요.', 'a(j + 1) = key;'],
      starter: L("a = input('수들: ');", 'for i = 2:length(a)', '    key = a(i);', '    j = i - 1;', '    while j >= 1 && a(j) > key', '        a(j + 1) = a(j);', '        j = j - 1;', '    end', '    a(___) = key;', 'end', "fprintf('%d ', a)", "fprintf('\\n')"),
      solution: L("a = input('수들: ');", 'for i = 2:length(a)', '    key = a(i);', '    j = i - 1;', '    while j >= 1 && a(j) > key', '        a(j + 1) = a(j);', '        j = j - 1;', '    end', '    a(j + 1) = key;', 'end', "fprintf('%d ', a)", "fprintf('\\n')"),
      cases: [{ stdin: ['[7 3 9 1 5]'], expected: '수들: [7 3 9 1 5]\n1 3 5 7 9 ' }],
      note: '삽입 정렬 = 큰 것을 뒤로 밀고, 빈자리에 끼워 넣기'
    },
    {
      id: 'mp-c2-05', unit: 'c2', kind: 'blank', title: '이진 탐색 빈칸', time: 8,
      lead: '줄 세워 둔 묶음에서는 가운데를 먼저 보고, 찾는 수가 더 크면 오른쪽 반만, 더 작으면 왼쪽 반만 다시 보면 돼요. 볼 곳이 매번 반으로 줄어서 1000칸도 10번 안팎이면 찾아요. 이것을 이진 탐색이라고 해요.',
      task: '빈칸을 채워 찾을 수를 입력받아 몇 번째 칸에 있는지, 몇 번 만에 찾았는지 보여 주세요. 57을 넣으면 "7번째 칸, 4번 만에 찾았어요"가 나와요.',
      hints: ['a(mid)가 찾는 수보다 작으면, 답은 mid보다 오른쪽에 있어요.', 'mid는 이미 봤으니 다음에는 mid 바로 다음 칸부터 봐요.', 'lo = mid + 1;'],
      starter: L('a = [3 8 15 21 34 42 57 63 79 90];', "x = input('찾을 수: ');", 'lo = 1;', 'hi = length(a);', 'found = 0;', 'step = 0;', 'while lo <= hi', '    mid = floor((lo + hi) / 2);', '    step = step + 1;', '    if a(mid) == x', '        found = mid;', '        break', '    elseif a(mid) < x', '        lo = mid + ___;', '    else', '        hi = mid - 1;', '    end', 'end', 'if found > 0', "    fprintf('%d번째 칸, %d번 만에 찾았어요\\n', found, step)", 'else', "    fprintf('없어요 (%d번 살펴봄)\\n', step)", 'end'),
      solution: L('a = [3 8 15 21 34 42 57 63 79 90];', "x = input('찾을 수: ');", 'lo = 1;', 'hi = length(a);', 'found = 0;', 'step = 0;', 'while lo <= hi', '    mid = floor((lo + hi) / 2);', '    step = step + 1;', '    if a(mid) == x', '        found = mid;', '        break', '    elseif a(mid) < x', '        lo = mid + 1;', '    else', '        hi = mid - 1;', '    end', 'end', 'if found > 0', "    fprintf('%d번째 칸, %d번 만에 찾았어요\\n', found, step)", 'else', "    fprintf('없어요 (%d번 살펴봄)\\n', step)", 'end'),
      cases: [{ stdin: ['57'], expected: '찾을 수: 57\n7번째 칸, 4번 만에 찾았어요' }, { stdin: ['34'], expected: '찾을 수: 34\n5번째 칸, 1번 만에 찾았어요' }],
      note: '이진 탐색 = 가운데 보고 반 버리기 · 묶음이 줄 서 있어야 해요'
    },
    {
      id: 'mp-c2-06', unit: 'c2', kind: 'blank', title: '스택으로 괄호 짝 검사 빈칸', time: 9,
      lead: '스택은 접시 쌓기처럼 마지막에 넣은 것을 먼저 꺼내는 자료예요. 여는 괄호를 만나면 쌓고, 닫는 괄호를 만나면 맨 위의 여는 괄호를 꺼내 짝이 맞는지 봐요. MATLAB에서는 글자 묶음 stack 끝에 stack(end + 1) = c; 로 쌓고, stack(end) = []; 로 꺼내요.',
      task: '빈칸을 채워 식을 입력받아 ( ) 와 [ ] 의 짝이 맞는지 알려 주세요.\n(1+[2*3]) → 짝이 맞아요\n([)] → 짝이 안 맞아요',
      hints: [") 는 ( 와 짝이에요. 그럼 ] 는 무엇과 짝일까요?", "닫는 괄호가 ] 인데 맨 위가 그 짝이 아니면 틀린 거예요.", "(c == ']' && top ~= '[')"],
      starter: L("s = input('식: ', 's');", "stack = '';", 'ok = true;', 'for c = s', "    if c == '(' || c == '['", '        stack(end + 1) = c;', "    elseif c == ')' || c == ']'", '        if isempty(stack)', '            ok = false;', '            break', '        end', '        top = stack(end);', '        stack(end) = [];', "        if (c == ')' && top ~= '(') || (c == ']' && top ~= ___)", '            ok = false;', '            break', '        end', '    end', 'end', 'if ok && isempty(stack)', "    disp('짝이 맞아요')", 'else', "    disp('짝이 안 맞아요')", 'end'),
      solution: L("s = input('식: ', 's');", "stack = '';", 'ok = true;', 'for c = s', "    if c == '(' || c == '['", '        stack(end + 1) = c;', "    elseif c == ')' || c == ']'", '        if isempty(stack)', '            ok = false;', '            break', '        end', '        top = stack(end);', '        stack(end) = [];', "        if (c == ')' && top ~= '(') || (c == ']' && top ~= '[')", '            ok = false;', '            break', '        end', '    end', 'end', 'if ok && isempty(stack)', "    disp('짝이 맞아요')", 'else', "    disp('짝이 안 맞아요')", 'end'),
      cases: [{ stdin: ['(1+[2*3])'], expected: '식: (1+[2*3])\n짝이 맞아요' }, { stdin: ['([)]'], expected: '식: ([)]\n짝이 안 맞아요' }],
      note: '스택 = 마지막에 넣은 것을 먼저 꺼내기 · 끝에 남은 여는 괄호가 있어도 틀려요'
    },
    {
      id: 'mp-c2-07', unit: 'c2', kind: 'write', title: '큐로 줄 서기 짜기', time: 9,
      lead: '큐는 매점 줄처럼 먼저 온 사람이 먼저 나가는 자료예요. 끝에 붙이고(q(end + 1) = …), 맨 앞을 꺼내요(q(1) = []). 줄이 비었는데 꺼내려 하면 안 되니 isempty로 먼저 확인해요.',
      task: "명령 글자를 입력받아 줄 서기를 흉내 내세요. 영어 대문자는 그 손님이 줄 끝에 섬, - 는 맨 앞 손님이 나감이에요. 나갈 때마다 \"A 나감\", 비었으면 \"줄이 비었어요\", 마지막에 남은 줄을 보여 주세요.\nAB-C--D 를 넣으면\nA 나감\nB 나감\nC 나감\n남은 줄: D\n남은 손님이 없으면 \"남은 줄: (없음)\"이에요.",
      hints: ["q = ''; 로 빈 줄을 만들고, for c = cmd 로 글자를 하나씩 봐요.", "c == '-' 이면 isempty(q)를 보고, 아니면 fprintf('%s 나감\\n', q(1)) 뒤에 q(1) = []; 그 밖의 글자는 q(end + 1) = c;", S17],
      starter: L('% 명령 글자를 입력받아 큐로 줄 서기를 흉내 내세요', ''),
      solution: S17,
      cases: [{ stdin: ['AB-C--D'], expected: '명령: AB-C--D\nA 나감\nB 나감\nC 나감\n남은 줄: D' }, { stdin: ['-AB-'], expected: '명령: -AB-\n줄이 비었어요\nA 나감\n남은 줄: B' }],
      note: '큐 = 먼저 온 것이 먼저 · 끝에 붙이기 q(end + 1), 앞에서 빼기 q(1) = []'
    },
    {
      id: 'mp-c2-08', unit: 'c2', kind: 'write', title: '빈도 세서 많은 순 짜기', time: 9,
      lead: "unique(묶음)은 겹치는 값을 하나씩만 남겨 줘요. 값마다 sum(a == 값)으로 몇 번 나왔는지 세요. 그다음 [cnt, idx] = sort(cnt, 'descend')로 많은 순으로 줄 세워요. idx는 원래 몇 번째였는지 알려 줘서, 값도 같은 순서로 바꿀 수 있어요.",
      task: '수 묶음을 입력받아 수마다 몇 번 나왔는지 많은 순으로 보여 주세요. [3 1 3 2 3 1]을 넣으면\n3: 3번\n1: 2번\n2: 1번',
      hints: ['u = unique(a); 로 서로 다른 값을 모으고, cnt(i) = sum(a == u(i)); 로 세요.', "[cnt, idx] = sort(cnt, 'descend'); 다음에 u = u(idx); 로 값의 순서도 맞춰요.", S18],
      starter: L('% 수 묶음을 입력받아 많이 나온 순으로 보여 주세요', ''),
      solution: S18,
      cases: [{ stdin: ['[3 1 3 2 3 1]'], expected: '수들: [3 1 3 2 3 1]\n3: 3번\n1: 2번\n2: 1번' }, { stdin: ['[5 7 5]'], expected: '수들: [5 7 5]\n5: 2번\n7: 1번' }],
      note: 'unique → 서로 다른 값 · sort 의 둘째 결과 idx → 원래 자리 번호'
    },
    {
      id: 'mp-c2-09', unit: 'c2', kind: 'write', title: '겹치는 구간 합치기', time: 14, challenge: true,
      lead: '1~3과 2~6처럼 겹치는 구간은 1~6 하나로 합칠 수 있어요. 먼저 시작점 순서로 줄 세운 뒤(sortrows), 앞에서부터 "지금 구간"을 들고 가요. 다음 구간이 지금 구간 끝보다 앞에서 시작하면 끝을 늘리고, 아니면 지금 구간을 찍고 새 구간으로 바꿔요.',
      task: '구간들을 한 줄에 하나씩 [시작 끝; 시작 끝; …] 행렬로 입력받아 합친 구간을 차례로 "1~6"처럼 보여 주세요. 끝과 시작이 닿기만 해도(4와 4) 합쳐요.\n[1 3; 2 6; 8 10; 9 12] → 1~6, 8~12\n[5 7; 1 2] → 1~2, 5~7',
      hints: ['iv = sortrows(iv); 로 시작점 순서로 줄 세우고, cur = iv(1, :); 로 첫 구간을 들어요.', 'for i = 2:size(iv, 1) 로 둘째 구간부터 봐요. iv(i, 1) <= cur(2) 이면 cur(2) = max(cur(2), iv(i, 2)); 로 끝을 늘려요. 아니면 cur를 찍고 cur = iv(i, :); 로 바꿔요. 반복이 끝나면 마지막 cur도 찍어요.', S19],
      starter: L('% 구간 행렬을 입력받아 겹치는 구간을 합쳐 보여 주세요', ''),
      solution: S19,
      cases: [
        { stdin: ['[1 3; 2 6; 8 10; 9 12]'], expected: '구간들: [1 3; 2 6; 8 10; 9 12]\n1~6\n8~12' },
        { stdin: ['[5 7; 1 2]'], expected: '구간들: [5 7; 1 2]\n1~2\n5~7' },
        { stdin: ['[1 4; 4 5]'], expected: '구간들: [1 4; 4 5]\n1~5' },
        { stdin: ['[1 10; 2 3]'], expected: '구간들: [1 10; 2 3]\n1~10' },
        { stdin: ['[4 6]'], expected: '구간들: [4 6]\n4~6' }
      ],
      note: '먼저 줄 세우면 → 겹침은 바로 앞 구간과만 보면 돼요 · 끝은 max 로 늘리기'
    },
    {
      id: 'mp-c2-10', unit: 'c2', kind: 'write', title: '두 정렬된 목록 합치기(병합)', time: 14, challenge: true,
      lead: '이미 줄 선 두 묶음은 다시 sort 하지 않고도 빨리 합칠 수 있어요. 두 묶음의 맨 앞을 비교해 작은 것을 결과에 옮기고, 옮긴 쪽만 한 칸 나아가요. 한쪽이 다 떨어지면 다른 쪽에 남은 것을 통째로 붙이면 끝이에요. 이것을 병합이라고 해요.',
      task: '작은 것부터 줄 선 두 묶음 a, b를 입력받아 sort 없이 합친 결과를 보여 주세요.\n[1 4 7 9]와 [2 3 8] → 1 2 3 4 7 8 9\n[5]와 [1 2 3] → 1 2 3 5',
      hints: ['i = 1; j = 1; c = []; 로 시작해, while i <= length(a) && j <= length(b) 동안 작은 쪽을 c(end + 1)에 넣고 그쪽 번호를 1 늘려요.', '반복이 끝나면 c = [c a(i:end) b(j:end)]; — 남은 쪽을 통째로 붙여요(다 쓴 쪽은 빈 묶음이라 괜찮아요).', S20],
      starter: L('% 줄 선 두 묶음 a, b 를 입력받아 sort 없이 합쳐 보여 주세요', ''),
      solution: S20,
      cases: [
        { stdin: ['[1 4 7 9]', '[2 3 8]'], expected: 'a: [1 4 7 9]\nb: [2 3 8]\n1 2 3 4 7 8 9 ' },
        { stdin: ['[1 2]', '[3 4]'], expected: 'a: [1 2]\nb: [3 4]\n1 2 3 4 ' },
        { stdin: ['[5]', '[1 2 3]'], expected: 'a: [5]\nb: [1 2 3]\n1 2 3 5 ' },
        { stdin: ['[2 2]', '[2]'], expected: 'a: [2 2]\nb: [2]\n2 2 2 ' },
        { stdin: ['[1 3 5]', '[2 4 6]'], expected: 'a: [1 3 5]\nb: [2 4 6]\n1 2 3 4 5 6 ' }
      ],
      note: '병합 = 두 맨 앞 중 작은 것 옮기기 · 다 쓰면 남은 쪽 통째로'
    },

    // ---------- c3 글자 다루기 더 ----------
    {
      id: 'mp-c3-01', unit: 'c3', kind: 'follow', title: '단어 수 세기 따라 하기', time: 3,
      lead: "strsplit(문장, ' ')은 문장을 빈칸마다 잘라 단어들을 셀 배열(여러 글자를 담는 상자 묶음)로 돌려줘요. 셀 배열의 칸은 중괄호로 words{1}처럼 꺼내요. numel은 칸이 몇 개인지 세요.",
      task: '예제를 그대로 따라 쳐 보고, 단어 수와 단어 목록을 아래 결과와 비교하세요.',
      hints: ["strsplit(s, ' ') → 빈칸마다 자르기", 'words{i} 는 i번째 단어(글자)예요. 소괄호 words(i)는 상자째 꺼내요.', '그대로 쓰고 비교하면 돼요.'],
      starter: S21, solution: S21,
      cases: [{ stdin: [], expected: '단어 수: 4\n1. 나는\n2. 코딩을\n3. 정말\n4. 좋아해요' }],
      note: 'strsplit → 단어 셀 배열 · words{i} → i번째 단어 · numel → 칸 수'
    },
    {
      id: 'mp-c3-02', unit: 'c3', kind: 'change', title: '대문자 첫 글자 고치기', time: 6,
      lead: "upper는 영어 글자를 대문자로 바꿔요. 단어 w의 첫 글자는 w(1), 마지막 글자는 w(end)예요. 바꾼 단어들은 strjoin(words, ' ')로 빈칸을 끼워 다시 한 문장으로 이어요.",
      task: '영어 문장을 입력받아 단어마다 첫 글자를 대문자로 바꿔 보여 주세요. hello matlab world 를 넣으면 "Hello Matlab World"가 나와야 해요. 지금 코드는 "hellO matlaB worlD"가 나와요. 고쳐 보세요.',
      hints: ['지금은 단어의 어느 글자를 바꾸고 있나요?', 'end는 마지막 칸, 첫 칸은 1이에요.', 'w(1) = upper(w(1));'],
      starter: L("s = input('문장: ', 's');", "words = strsplit(s, ' ');", 'for i = 1:numel(words)', '    w = words{i};', '    w(end) = upper(w(end));', '    words{i} = w;', 'end', "fprintf('%s\\n', strjoin(words, ' '))"),
      solution: L("s = input('문장: ', 's');", "words = strsplit(s, ' ');", 'for i = 1:numel(words)', '    w = words{i};', '    w(1) = upper(w(1));', '    words{i} = w;', 'end', "fprintf('%s\\n', strjoin(words, ' '))"),
      cases: [{ stdin: ['hello matlab world'], expected: '문장: hello matlab world\nHello Matlab World' }],
      note: 'upper / lower → 대문자 / 소문자 · strjoin → 단어를 다시 문장으로'
    },
    {
      id: 'mp-c3-03', unit: 'c3', kind: 'change', title: '모음 세기 고치기', time: 6,
      lead: "ismember(s, 'aeiou')는 글자마다 a·e·i·o·u 중 하나인지 참(1)·거짓(0)을 담은 묶음을 줘요. sum으로 더하면 모음 개수예요. 그런데 'A'와 'a'는 컴퓨터에게 다른 글자라서, 대문자도 세려면 먼저 lower로 소문자로 바꿔야 해요.",
      task: '영어 문장을 입력받아 모음(a, e, i, o, u — 대문자 포함)의 개수를 보여 주세요. I Ate An Apple 을 넣으면 "모음: 6개"가 나와야 해요. 지금 코드는 2개라고 해요. 고쳐 보세요.',
      hints: ["지금 코드가 센 2개는 'Ate'와 'Apple'의 소문자 e뿐이에요.", '대문자 I, A도 세려면 비교하기 전에 글자를 모두 소문자로 바꿔요.', "count = sum(ismember(lower(s), 'aeiou'));"],
      starter: L("s = input('문장: ', 's');", "count = sum(ismember(s, 'aeiou'));", "fprintf('모음: %d개\\n', count)"),
      solution: L("s = input('문장: ', 's');", "count = sum(ismember(lower(s), 'aeiou'));", "fprintf('모음: %d개\\n', count)"),
      cases: [{ stdin: ['I Ate An Apple'], expected: '문장: I Ate An Apple\n모음: 6개' }],
      note: '대문자·소문자를 같이 세려면 먼저 lower'
    },
    {
      id: 'mp-c3-04', unit: 'c3', kind: 'blank', title: 'RLE 압축(aaabb→a3b2) 빈칸', time: 8,
      lead: 'RLE 압축은 같은 글자가 이어지면 "글자 + 몇 번"으로 줄여 쓰는 방법이에요. aaabbc 는 a3b2c1 이 돼요. i번째 글자에서 시작해 같은 글자가 끝나는 곳 j를 찾으면, 이어진 개수는 i부터 j까지의 칸 수예요. num2str은 수를 글자로 바꿔요.',
      task: '빈칸을 채워 글자를 입력받아 RLE로 압축해 보여 주세요. aaabbc 를 넣으면 "압축: a3b2c1"이 나와요.',
      hints: ['i번째부터 j번째까지는 모두 같은 글자예요.', '3번째부터 5번째까지는 몇 칸일까요? 5 - 3 이 아니라 3칸이에요.', 'num2str(j - i + 1)'],
      starter: L("s = input('글자: ', 's');", "out = '';", 'i = 1;', 'while i <= length(s)', '    j = i;', '    while j < length(s) && s(j + 1) == s(i)', '        j = j + 1;', '    end', '    out = [out s(i) num2str(___)];', '    i = j + 1;', 'end', "fprintf('압축: %s\\n', out)"),
      solution: L("s = input('글자: ', 's');", "out = '';", 'i = 1;', 'while i <= length(s)', '    j = i;', '    while j < length(s) && s(j + 1) == s(i)', '        j = j + 1;', '    end', '    out = [out s(i) num2str(j - i + 1)];', '    i = j + 1;', 'end', "fprintf('압축: %s\\n', out)"),
      cases: [{ stdin: ['aaabbc'], expected: '글자: aaabbc\n압축: a3b2c1' }],
      note: 'i번째부터 j번째까지의 칸 수 = j - i + 1'
    },
    {
      id: 'mp-c3-05', unit: 'c3', kind: 'blank', title: '애너그램 판정 빈칸', time: 6,
      lead: 'listen 과 silent 처럼 글자 순서만 바꿔 만든 낱말을 애너그램이라고 해요. 두 낱말의 글자를 각각 sort로 줄 세우면 애너그램끼리는 똑같아져요. isequal은 두 묶음이 완전히 같은지 알려 줘요.',
      task: '빈칸을 채워 두 낱말을 입력받아 애너그램인지 알려 주세요(대문자·소문자는 같게 봐요). Listen 과 Silent 를 넣으면 "애너그램이에요"가 나와요.',
      hints: ['왼쪽은 첫 낱말 a를 소문자로 바꿔 줄 세웠어요.', '오른쪽도 똑같이 하되, 둘째 낱말이어야 해요.', 'sort(lower(b))'],
      starter: L("a = input('첫 낱말: ', 's');", "b = input('둘째 낱말: ', 's');", 'if isequal(sort(lower(a)), sort(lower(___)))', "    disp('애너그램이에요')", 'else', "    disp('애너그램이 아니에요')", 'end'),
      solution: L("a = input('첫 낱말: ', 's');", "b = input('둘째 낱말: ', 's');", 'if isequal(sort(lower(a)), sort(lower(b)))', "    disp('애너그램이에요')", 'else', "    disp('애너그램이 아니에요')", 'end'),
      cases: [{ stdin: ['Listen', 'Silent'], expected: '첫 낱말: Listen\n둘째 낱말: Silent\n애너그램이에요' }, { stdin: ['cat', 'car'], expected: '첫 낱말: cat\n둘째 낱말: car\n애너그램이 아니에요' }],
      note: '글자를 sort 하면 → 애너그램끼리 같아져요'
    },
    {
      id: 'mp-c3-06', unit: 'c3', kind: 'blank', title: '문장 회문(띄어쓰기 무시) 빈칸', time: 7,
      lead: "앞에서 읽으나 뒤에서 읽으나 같은 문장을 회문이라고 해요. 띄어쓰기를 무시하려면 s(s ~= ' ')로 빈칸이 아닌 글자만 남기고, lower로 소문자로 맞춰요. fliplr은 글자 묶음을 좌우로 뒤집어요.",
      task: '빈칸을 채워 문장을 입력받아 회문인지 알려 주세요. Was it a cat I saw 를 넣으면 "회문이에요"가 나와요.',
      hints: ['t를 뒤에서부터 읽은 것과 t를 비교해야 해요.', '글자 묶음을 좌우로 뒤집는 함수는 fl… 로 시작해요.', 'strcmp(t, fliplr(t))'],
      starter: L("s = input('문장: ', 's');", "t = lower(s(s ~= ' '));", 'if strcmp(t, ___(t))', "    disp('회문이에요')", 'else', "    disp('회문이 아니에요')", 'end'),
      solution: L("s = input('문장: ', 's');", "t = lower(s(s ~= ' '));", 'if strcmp(t, fliplr(t))', "    disp('회문이에요')", 'else', "    disp('회문이 아니에요')", 'end'),
      cases: [{ stdin: ['Was it a cat I saw'], expected: '문장: Was it a cat I saw\n회문이에요' }, { stdin: ['hello world'], expected: '문장: hello world\n회문이 아니에요' }],
      note: "s(s ~= ' ') → 빈칸 빼기 · fliplr → 뒤집기 · strcmp → 같은 글자인지"
    },
    {
      id: 'mp-c3-07', unit: 'c3', kind: 'write', title: '가장 긴 단어 찾기 짜기', time: 7,
      lead: '가장 긴 단어를 찾으려면 첫 단어를 "지금까지 가장 긴 것(best)"으로 들고 시작해, 더 긴 단어를 만날 때만 바꿔요. 길이가 같으면 바꾸지 않으니 먼저 나온 단어가 남아요.',
      task: '영어 문장을 입력받아 가장 긴 단어와 글자 수를 보여 주세요. 길이가 같으면 먼저 나온 단어예요.\nI like programming in MATLAB → 가장 긴 단어: programming (11글자)\na bb cc → 가장 긴 단어: bb (2글자)',
      hints: ["words = strsplit(s, ' '); best = words{1}; 로 시작해요.", 'for i = 2:numel(words) 에서 length(words{i}) > length(best) 이면 best를 바꿔요(>= 가 아니라 >).', S27],
      starter: L('% 문장을 입력받아 가장 긴 단어와 글자 수를 보여 주세요', ''),
      solution: S27,
      cases: [{ stdin: ['I like programming in MATLAB'], expected: '문장: I like programming in MATLAB\n가장 긴 단어: programming (11글자)' }, { stdin: ['a bb cc'], expected: '문장: a bb cc\n가장 긴 단어: bb (2글자)' }],
      note: '가장 큰 것 찾기 = 하나 들고 시작해 더 큰 것만 바꾸기'
    },
    {
      id: 'mp-c3-08', unit: 'c3', kind: 'write', title: '간단한 계산식 "3 + 4" 읽어 계산 짜기', time: 9,
      lead: "\"3 + 4\"처럼 빈칸으로 나뉜 식은 strsplit으로 세 조각(수, 기호, 수)으로 자를 수 있어요. str2double은 글자 '12'를 수 12로 바꾸고, switch는 기호에 따라 다른 계산을 하게 해요. %g는 3.5는 3.5로, 7은 7로 알맞게 찍어 줘요.",
      task: '"수 기호 수" 꼴의 식을 입력받아 계산 결과를 보여 주세요. 기호는 + - * / 네 가지예요.\n3 + 4 → = 7\n7 / 2 → = 3.5\n10 - 15 → = -5',
      hints: ["p = strsplit(s, ' '); 로 자르면 p{1}, p{2}, p{3}이 수·기호·수예요.", "a = str2double(p{1}); 처럼 수로 바꾸고, switch p{2} 에서 case '+' … 로 나눠요.", S28],
      starter: L('% 식을 입력받아 계산 결과를 보여 주세요', ''),
      solution: S28,
      cases: [{ stdin: ['3 + 4'], expected: '식: 3 + 4\n= 7' }, { stdin: ['7 / 2'], expected: '식: 7 / 2\n= 3.5' }, { stdin: ['10 - 15'], expected: '식: 10 - 15\n= -5' }],
      note: 'strsplit → 조각 · str2double → 글자를 수로 · switch → 기호마다 다른 일'
    },
    {
      id: 'mp-c3-09', unit: 'c3', kind: 'write', title: 'RLE 압축 풀기', time: 13, challenge: true,
      lead: 'a3b2 를 다시 aaabb 로 푸는 문제예요. 글자 하나 뒤에 숫자가 이어지는데, 숫자는 12처럼 두 자리 이상일 수도 있어요. 그래서 글자 다음 칸부터 숫자가 아닌 글자가 나올 때까지 j를 늘려 숫자 부분을 통째로 잘라 내요. repmat(글자, 1, n)은 글자를 n번 이어 붙여요.',
      task: "압축된 글자를 입력받아 풀어 보여 주세요.\na3b2 → 풀기: aaabb\nq12 → 풀기: qqqqqqqqqqqq\nx1y1z1 → 풀기: xyz",
      hints: ["ch = s(i); j = i + 1; 로 두고, while j <= length(s) && s(j) >= '0' && s(j) <= '9' 동안 j를 늘려요.", 'n = str2double(s(i + 1:j - 1)); out = [out repmat(ch, 1, n)]; 다음 글자는 i = j; 부터예요.', S29],
      starter: L('% 압축된 글자를 입력받아 풀어 보여 주세요', ''),
      solution: S29,
      cases: [
        { stdin: ['a3b2'], expected: '압축: a3b2\n풀기: aaabb' },
        { stdin: ['q12'], expected: '압축: q12\n풀기: qqqqqqqqqqqq' },
        { stdin: ['x1y1z1'], expected: '압축: x1y1z1\n풀기: xyz' },
        { stdin: ['a10b1'], expected: '압축: a10b1\n풀기: aaaaaaaaaab' },
        { stdin: ['m2a1t2h1'], expected: '압축: m2a1t2h1\n풀기: mmatth' }
      ],
      note: '숫자는 여러 자리일 수 있어요 → 숫자가 끝날 때까지 j 늘리기 · repmat → 되풀이해 붙이기'
    },
    {
      id: 'mp-c3-10', unit: 'c3', kind: 'write', title: '문장 속 단어 빈도 표', time: 14, challenge: true,
      lead: "단어마다 몇 번 나왔는지 표로 만들어 봐요. unique(words, 'stable')는 겹치는 단어를 하나씩만, 처음 나온 순서대로 남겨요. strcmp(words, 단어)는 칸마다 그 단어와 같은지 참·거짓을 주니 sum으로 셀 수 있어요. sort는 같은 값끼리는 원래 순서를 지켜 줘요.",
      task: "영어 문장을 입력받아(대문자·소문자는 같게) 단어마다 몇 번 나왔는지 많은 순으로 보여 주세요. 횟수가 같으면 문장에 먼저 나온 단어가 먼저예요.\nThe cat and the dog and the bird 를 넣으면\nthe: 3\nand: 2\ncat: 1\ndog: 1\nbird: 1",
      hints: ["s = lower(input('문장: ', 's')); words = strsplit(s, ' '); u = unique(words, 'stable');", "cnt(i) = sum(strcmp(words, u{i})); 로 세고, [cnt, idx] = sort(cnt, 'descend'); u = u(idx); 로 줄 세워요.", S30],
      starter: L('% 문장을 입력받아 단어 빈도 표를 많은 순으로 보여 주세요', ''),
      solution: S30,
      cases: [
        { stdin: ['The cat and the dog and the bird'], expected: '문장: The cat and the dog and the bird\nthe: 3\nand: 2\ncat: 1\ndog: 1\nbird: 1' },
        { stdin: ['a a a'], expected: '문장: a a a\na: 3' },
        { stdin: ['x y'], expected: '문장: x y\nx: 1\ny: 1' },
        { stdin: ['Go go GO stop'], expected: '문장: Go go GO stop\ngo: 3\nstop: 1' },
        { stdin: ['one'], expected: '문장: one\none: 1' }
      ],
      note: "unique(…, 'stable') → 나온 순서 지키기 · strcmp + sum → 세기 · sort 는 같은 값의 순서를 지켜요"
    },

    // ---------- c4 작은 게임 ----------
    {
      id: 'mp-c4-01', unit: 'c4', kind: 'follow', title: '숫자 야구 판정 따라 하기', time: 4,
      lead: '숫자 야구에서 숫자와 자리가 모두 맞으면 스트라이크, 숫자는 있지만 자리가 다르면 볼이에요. MATLAB에서는 g == secret 로 칸마다 같은지 한꺼번에 비교하고, ismember(g, secret)로 숫자가 들어 있는지 한꺼번에 봐요. 볼 = (들어 있는 숫자 수) 빼기 (스트라이크)예요.',
      task: '예제를 그대로 따라 쳐 보고, 세 번의 추측 결과를 아래와 비교하세요. 정답은 371이에요.',
      hints: ['sum(g == secret) → 자리까지 맞은 개수', 'sum(ismember(g, secret)) → 자리와 상관없이 들어 있는 개수', '그대로 쓰고 비교하면 돼요.'],
      starter: S31, solution: S31,
      cases: [{ stdin: [], expected: '174: 1스트라이크 1볼\n317: 1스트라이크 2볼\n371: 3스트라이크 0볼' }],
      note: '묶음끼리 == → 칸마다 비교 · ismember → 들어 있는지'
    },
    {
      id: 'mp-c4-02', unit: 'c4', kind: 'change', title: '가위바위보 승패 표 고치기', time: 6,
      lead: '가위를 1, 바위를 2, 보를 3이라 하면 "나 빼기 상대"를 3으로 나눈 나머지가 1일 때 내가 이겨요(바위 2 - 가위 1 = 1, 가위 1 - 보 3 = -2 → 나머지 1). MATLAB의 mod는 음수도 0, 1, 2 중 하나로 돌려줘서 편해요. 셀 배열 names{me}로 번호를 이름으로 바꿔요.',
      task: '내 손과 상대 손을 번호로 입력받아 승패를 보여 주세요. 나 2(바위), 상대 1(가위)이면 "바위 vs 가위: 이김"이에요. 지금 코드는 승패가 뒤집혀 나와요. 고쳐 보세요.',
      hints: ['나 2, 상대 1을 넣어 mod(you - me, 3)을 계산해 보세요. 1이 나오나요?', '이기는 조건은 "나 빼기 상대"의 나머지가 1일 때예요.', 'elseif mod(me - you, 3) == 1'],
      starter: L("names = {'가위', '바위', '보'};", "me = input('나 (1 가위, 2 바위, 3 보): ');", "you = input('상대: ');", 'if me == you', "    r = '비김';", 'elseif mod(you - me, 3) == 1', "    r = '이김';", 'else', "    r = '짐';", 'end', "fprintf('%s vs %s: %s\\n', names{me}, names{you}, r)"),
      solution: L("names = {'가위', '바위', '보'};", "me = input('나 (1 가위, 2 바위, 3 보): ');", "you = input('상대: ');", 'if me == you', "    r = '비김';", 'elseif mod(me - you, 3) == 1', "    r = '이김';", 'else', "    r = '짐';", 'end', "fprintf('%s vs %s: %s\\n', names{me}, names{you}, r)"),
      cases: [{ stdin: ['2', '1'], expected: '나 (1 가위, 2 바위, 3 보): 2\n상대: 1\n바위 vs 가위: 이김' }, { stdin: ['1', '2'], expected: '나 (1 가위, 2 바위, 3 보): 1\n상대: 2\n가위 vs 바위: 짐' }],
      note: 'mod(나 - 상대, 3) → 0 비김, 1 이김, 2 짐'
    },
    {
      id: 'mp-c4-03', unit: 'c4', kind: 'change', title: '주사위 두 개 합 고치기', time: 6,
      lead: '주사위 두 개를 던지면 나오는 경우는 6 × 6 = 36가지예요. 두 겹 for로 모든 경우를 다 돌며 합마다 횟수를 세면, 어떤 합이 잘 나오는지 알 수 있어요. counts(합)처럼 합을 칸 번호로 쓰면 편해요.',
      task: '알고 싶은 합을 입력받아 그 합이 나오는 경우가 몇 가지인지 보여 주세요. 7을 넣으면 "합 7: 6가지 (36가지 중)"이 나와야 해요. 지금 코드는 5가지라고 해요. 고쳐 보세요.',
      hints: ['첫째 주사위와 둘째 주사위가 도는 범위를 견주어 보세요.', '주사위 눈은 1부터 6까지예요.', 'for b = 1:6'],
      starter: L("s = input('알고 싶은 합: ');", 'counts = zeros(1, 12);', 'for a = 1:6', '    for b = 1:5', '        counts(a + b) = counts(a + b) + 1;', '    end', 'end', "fprintf('합 %d: %d가지 (36가지 중)\\n', s, counts(s))"),
      solution: L("s = input('알고 싶은 합: ');", 'counts = zeros(1, 12);', 'for a = 1:6', '    for b = 1:6', '        counts(a + b) = counts(a + b) + 1;', '    end', 'end', "fprintf('합 %d: %d가지 (36가지 중)\\n', s, counts(s))"),
      cases: [{ stdin: ['7'], expected: '알고 싶은 합: 7\n합 7: 6가지 (36가지 중)' }, { stdin: ['12'], expected: '알고 싶은 합: 12\n합 12: 1가지 (36가지 중)' }],
      note: '모든 경우 다 세기 = 겹친 for · 합 7이 가장 잘 나와요(6가지)'
    },
    {
      id: 'mp-c4-04', unit: 'c4', kind: 'blank', title: '틱택토 가로 판정 빈칸', time: 7,
      lead: "틱택토 판을 3줄 글자로 받아 [r1; r2; r3]로 세로로 쌓으면 3 × 3 글자 행렬이 돼요. b(r, :)는 r번째 줄 전체예요. 한 줄의 세 칸이 모두 첫 칸과 같고 빈칸('.')이 아니면 그 줄을 차지한 사람이 이겨요. all은 모두 참인지 알려 줘요.",
      task: '빈칸을 채워 판 세 줄을 입력받아 가로 줄로 이긴 사람이 있는지 알려 주세요. XO., OOO, X.X 를 넣으면 "2번째 줄: O 승리"가 나와요. 없으면 "가로 줄 승리 없음"이에요.',
      hints: ['줄의 모든 칸을 그 줄의 어느 칸과 비교하면 될까요?', '첫 칸이 빈칸이 아닌지 이미 봤으니, 모두 첫 칸과 같으면 돼요.', 'all(b(r, :) == b(r, 1))'],
      starter: L("r1 = input('1줄: ', 's');", "r2 = input('2줄: ', 's');", "r3 = input('3줄: ', 's');", 'b = [r1; r2; r3];', 'found = false;', 'for r = 1:3', "    if b(r, 1) ~= '.' && all(b(r, :) == b(r, ___))", "        fprintf('%d번째 줄: %s 승리\\n', r, b(r, 1))", '        found = true;', '    end', 'end', 'if ~found', "    disp('가로 줄 승리 없음')", 'end'),
      solution: L("r1 = input('1줄: ', 's');", "r2 = input('2줄: ', 's');", "r3 = input('3줄: ', 's');", 'b = [r1; r2; r3];', 'found = false;', 'for r = 1:3', "    if b(r, 1) ~= '.' && all(b(r, :) == b(r, 1))", "        fprintf('%d번째 줄: %s 승리\\n', r, b(r, 1))", '        found = true;', '    end', 'end', 'if ~found', "    disp('가로 줄 승리 없음')", 'end'),
      cases: [{ stdin: ['XO.', 'OOO', 'X.X'], expected: '1줄: XO.\n2줄: OOO\n3줄: X.X\n2번째 줄: O 승리' }, { stdin: ['XOX', 'OXO', 'OXO'], expected: '1줄: XOX\n2줄: OXO\n3줄: OXO\n가로 줄 승리 없음' }],
      note: 'b(r, :) → r번째 줄 전체 · all(…) → 모두 참인지'
    },
    {
      id: 'mp-c4-05', unit: 'c4', kind: 'blank', title: '지뢰 주변 숫자 빈칸', time: 9,
      lead: "지뢰찾기의 숫자는 그 칸을 둘러싼 8칸에 지뢰('*')가 몇 개인지예요. dr, dc를 -1부터 1까지 돌리면 둘레를 모두 볼 수 있어요. 단 판 바깥 칸은 없으니, 줄 번호는 1~R, 칸 번호는 1~C 안에 있을 때만 봐요. && 는 앞이 거짓이면 뒤를 보지 않아서 바깥 칸을 꺼내다 오류가 나지 않아요. char('0' + n)은 수 n을 숫자 글자로 바꿔요.",
      task: '빈칸을 채워 정해 둔 지뢰판의 숫자판을 보여 주세요. 아래 결과처럼 나와야 해요.',
      hints: ['줄 번호 rr는 1 이상 R 이하인지 봤어요.', '칸 번호 cc도 1 이상, 그리고 칸 수 이하인지 봐야 해요. 칸 수는 어느 변수에 있나요?', 'cc <= C'],
      starter: L("m = ['*....'; '..*..'; '.....'; '...*.'];", '[R, C] = size(m);', 'out = m;', 'for r = 1:R', '    for c = 1:C', "        if m(r, c) == '*'", '            continue', '        end', '        n = 0;', '        for dr = -1:1', '            for dc = -1:1', '                rr = r + dr;', '                cc = c + dc;', "                if rr >= 1 && rr <= R && cc >= 1 && cc <= ___ && m(rr, cc) == '*'", '                    n = n + 1;', '                end', '            end', '        end', "        out(r, c) = char('0' + n);", '    end', 'end', 'for r = 1:R', "    fprintf('%s\\n', out(r, :))", 'end'),
      solution: L("m = ['*....'; '..*..'; '.....'; '...*.'];", '[R, C] = size(m);', 'out = m;', 'for r = 1:R', '    for c = 1:C', "        if m(r, c) == '*'", '            continue', '        end', '        n = 0;', '        for dr = -1:1', '            for dc = -1:1', '                rr = r + dr;', '                cc = c + dc;', "                if rr >= 1 && rr <= R && cc >= 1 && cc <= C && m(rr, cc) == '*'", '                    n = n + 1;', '                end', '            end', '        end', "        out(r, c) = char('0' + n);", '    end', 'end', 'for r = 1:R', "    fprintf('%s\\n', out(r, :))", 'end'),
      cases: [{ stdin: [], expected: '*2110\n12*10\n01221\n001*1' }],
      note: '둘레 8칸 = dr, dc 를 -1:1 로 · 판 밖은 && 로 먼저 걸러요'
    },
    {
      id: 'mp-c4-06', unit: 'c4', kind: 'blank', title: '빙고 줄 세기 빈칸', time: 7,
      lead: 'MATLAB은 행렬 계산이 특기라 빙고 줄을 반복 없이 셀 수 있어요. all(b, 2)는 줄마다(가로), all(b, 1)은 칸마다(세로) 모두 1인지 알려 줘요. diag(b)는 왼쪽 위→오른쪽 아래 대각선을 꺼내고, fliplr(b)로 좌우를 뒤집은 뒤 diag 하면 반대쪽 대각선이 나와요.',
      task: '빈칸을 채워 정해 둔 5 × 5 빙고판(1 = 지운 칸)의 빙고 줄 수를 보여 주세요.\n가로 1줄, 세로 1줄, 대각선 1줄\n모두 3줄 빙고!',
      hints: ['오른쪽 위→왼쪽 아래 대각선은 판을 좌우로 뒤집으면 보통 대각선이 돼요.', '좌우로 뒤집는 함수는 fl… 로 시작해요.', 'all(diag(fliplr(b)))'],
      starter: L('b = [1 1 1 1 1; 0 1 0 0 1; 0 0 1 0 1; 0 0 0 1 1; 1 0 0 0 1];', 'rows = sum(all(b, 2));', 'cols = sum(all(b, 1));', 'diags = all(diag(b)) + all(diag(___(b)));', "fprintf('가로 %d줄, 세로 %d줄, 대각선 %d줄\\n', rows, cols, diags)", "fprintf('모두 %d줄 빙고!\\n', rows + cols + diags)"),
      solution: L('b = [1 1 1 1 1; 0 1 0 0 1; 0 0 1 0 1; 0 0 0 1 1; 1 0 0 0 1];', 'rows = sum(all(b, 2));', 'cols = sum(all(b, 1));', 'diags = all(diag(b)) + all(diag(fliplr(b)));', "fprintf('가로 %d줄, 세로 %d줄, 대각선 %d줄\\n', rows, cols, diags)", "fprintf('모두 %d줄 빙고!\\n', rows + cols + diags)"),
      cases: [{ stdin: [], expected: '가로 1줄, 세로 1줄, 대각선 1줄\n모두 3줄 빙고!' }],
      note: 'all(b, 2) → 가로 · all(b, 1) → 세로 · diag / diag(fliplr) → 두 대각선'
    },
    {
      id: 'mp-c4-07', unit: 'c4', kind: 'write', title: '미로에서 한 칸씩 움직이기 짜기', time: 10,
      lead: "미로를 글자 행렬로 두고 '#'은 벽, 'S'는 출발(1줄 1칸), 'G'는 도착이에요. U(위) D(아래) L(왼쪽) R(오른쪽) 명령마다 갈 칸(nr, nc)을 먼저 계산해 보고, 판 밖이거나 벽이면 제자리에 있어요. 미리 계산해 보고 괜찮을 때만 옮기는 것이 핵심이에요.",
      task: "아래 미로에서 움직임 글자를 입력받아 명령마다 위치(줄,칸)를 보여 주고, 막히면 \"막힘\"을 붙여요. 마지막에 G 위면 \"도착!\", 아니면 \"아직 도착 못 했어요\"예요.\nS.#..\n..#.#\n#...#\n#.#.G\nRRUL 을 넣으면\nR: (1,2)\nR: 막힘 (1,2)\nU: 막힘 (1,2)\nL: (1,1)\n아직 도착 못 했어요",
      hints: ["처음 코드의 뼈대 안 ①·②·③ 자리를 차례로 채워요. for k = moves 는 움직임 글자를 하나씩 꺼내요.", "① switch k 로 U면 nr = r - 1; 처럼 갈 칸만 바꿔요. ② 판 밖(nr < 1 || nr > size(maze, 1) …)이거나 maze(nr, nc) == '#' 이면 막힘이에요. 아니면 r = nr; c = nc; 로 옮겨요.", S37],
      starter: L("maze = ['S.#..'; '..#.#'; '#...#'; '#.#.G'];", "moves = input('움직임: ', 's');", 'r = 1;', 'c = 1;', 'for k = moves', '    nr = r;   % 갈 칸을 먼저 계산해 볼 자리', '    nc = c;', '    % ① switch k 로 U·D·L·R 마다 nr 또는 nc 를 한 칸 바꿔요', '', "    % ② 판 밖이거나 벽('#')이면 \"막힘\"을 찍고, 아니면 r·c 를 옮긴 뒤 위치를 찍어요", '', 'end', "% ③ 마지막 칸이 'G' 이면 \"도착!\", 아니면 \"아직 도착 못 했어요\"", ''),
      solution: S37,
      cases: [
        { stdin: ['RDDRRDR'], expected: '움직임: RDDRRDR\nR: (1,2)\nD: (2,2)\nD: (3,2)\nR: (3,3)\nR: (3,4)\nD: (4,4)\nR: (4,5)\n도착!' },
        { stdin: ['RRUL'], expected: '움직임: RRUL\nR: (1,2)\nR: 막힘 (1,2)\nU: 막힘 (1,2)\nL: (1,1)\n아직 도착 못 했어요' }
      ],
      note: '먼저 갈 칸을 계산 → 괜찮을 때만 옮기기'
    },
    {
      id: 'mp-c4-08', unit: 'c4', kind: 'write', title: '라이프 게임 한 세대 짜기', time: 10,
      lead: "라이프 게임은 칸마다 둘레 8칸의 산 칸 수로 다음 모습이 정해져요. 산 칸(1)은 이웃이 2개나 3개면 살아남고, 죽은 칸(0)은 이웃이 꼭 3개면 태어나요. MATLAB은 g(위:아래, 왼:오른)으로 둘레 덩어리를 한 번에 잘라 sum(sum(…))으로 더할 수 있어요. 판 가장자리에서는 max, min으로 판 안쪽까지만 잘라요.",
      task: "0과 1로 된 판 행렬을 입력받아 한 세대 뒤의 판을 산 칸은 '#', 죽은 칸은 '.'로 보여 주세요.\n[0 1 0; 0 1 0; 0 1 0] 을 넣으면\n...\n###\n...",
      hints: ['n = sum(sum(g(max(r-1, 1):min(r+1, R), max(c-1, 1):min(c+1, C)))) - g(r, c); — 덩어리 합에서 자기 자신을 빼요.', "새 판 nxt = zeros(R, C); 에 규칙대로 1을 넣어요. 찍을 때는 row = repmat('.', 1, C); row(nxt(r, :) == 1) = '#';", S38],
      starter: L('% 판 행렬을 입력받아 한 세대 뒤의 판을 보여 주세요', ''),
      solution: S38,
      cases: [
        { stdin: ['[0 1 0; 0 1 0; 0 1 0]'], expected: '판: [0 1 0; 0 1 0; 0 1 0]\n...\n###\n...' },
        { stdin: ['[0 1 0 0 0; 0 0 1 0 0; 1 1 1 0 0; 0 0 0 0 0; 0 0 0 0 0]'], expected: '판: [0 1 0 0 0; 0 0 1 0 0; 1 1 1 0 0; 0 0 0 0 0; 0 0 0 0 0]\n.....\n#.#..\n.##..\n.#...\n.....' }
      ],
      note: '다음 판은 새 행렬에 — 옛 판을 고치면서 세면 이웃 수가 틀어져요'
    },
    {
      id: 'mp-c4-09', unit: 'c4', kind: 'write', title: '2048 한 줄 밀기', time: 14, challenge: true,
      lead: '2048 게임에서 왼쪽으로 밀면, 0이 아닌 칸이 왼쪽으로 모이고 같은 수가 붙어 있으면 한 번만 합쳐져요. 2 2 2 2 는 4 4 0 0 이지 8 0 0 0 이 아니에요. 먼저 row(row ~= 0)로 0을 빼고, 앞에서부터 이웃이 같으면 합쳐서 두 칸 건너뛰어요. 마지막에 모자란 칸은 0으로 채워요.',
      task: '한 줄을 입력받아 왼쪽으로 민 결과를 보여 주세요.\n[2 2 4 0] → 4 4 0 0\n[2 2 2 2] → 4 4 0 0\n[4 0 4 8] → 8 8 0 0',
      hints: ['v = row(row ~= 0); out = []; i = 1; 로 시작해요.', 'while i <= length(v) 로 돌아요. i < length(v) && v(i) == v(i + 1) 이면 out(end + 1) = 2 * v(i); i = i + 2; 로 합쳐요. 아니면 v(i)를 그대로 넣고 i = i + 1; 이에요. 끝에 out = [out zeros(1, n - length(out))]; 로 0을 채워요.', S39],
      starter: L('% 한 줄을 입력받아 2048 처럼 왼쪽으로 민 결과를 보여 주세요', ''),
      solution: S39,
      cases: [
        { stdin: ['[2 2 4 0]'], expected: '줄: [2 2 4 0]\n4 4 0 0 ' },
        { stdin: ['[2 2 2 2]'], expected: '줄: [2 2 2 2]\n4 4 0 0 ' },
        { stdin: ['[0 0 0 2]'], expected: '줄: [0 0 0 2]\n2 0 0 0 ' },
        { stdin: ['[4 0 4 8]'], expected: '줄: [4 0 4 8]\n8 8 0 0 ' },
        { stdin: ['[2 4 8 16]'], expected: '줄: [2 4 8 16]\n2 4 8 16 ' },
        { stdin: ['[0 0 0 0]'], expected: '줄: [0 0 0 0]\n0 0 0 0 ' }
      ],
      note: '0 빼기 → 앞에서부터 같은 이웃 한 번만 합치기 → 0 채우기'
    },
    {
      id: 'mp-c4-10', unit: 'c4', kind: 'write', title: '미로 출구까지 최단 칸 수', time: 15, challenge: true,
      lead: '가장 짧은 길은 "물결 퍼지기"(너비 우선 탐색)로 찾아요. 출발 칸을 0으로 두고, 큐에서 칸을 하나 꺼낼 때마다 위·아래·왼쪽·오른쪽 중 아직 안 간 길 칸에 (지금 거리 + 1)을 적고 큐 끝에 넣어요. 물결이 가까운 칸부터 퍼지니 G에 처음 적힌 수가 가장 짧은 거리예요. find(m == \'S\')는 S가 있는 줄·칸 번호를 줘요.',
      task: "줄 수와 미로 줄들을 입력받아('#' 벽, '.' 길, 'S' 출발, 'G' 도착), 위·아래·왼쪽·오른쪽으로만 움직여 G까지 가는 가장 적은 칸 수를 보여 주세요. 갈 수 없으면 \"갈 수 없어요\"예요.\n3줄 S.# / ..# / #.G → 최단 4칸",
      hints: ["m = [m; input(sprintf('%d줄: ', i), 's')]; 로 줄을 쌓고, dist = -ones(R, C); 로 \"아직 안 감\"을 -1로 표시해요.", 'q = [sr sc]; head = 1; 로 큐(줄 서서 기다리는 목록)를 만들어요. while head <= size(q, 1) 에서 칸을 하나 꺼내요. 네 이웃이 판 안·벽 아님·dist < 0 이면 dist를 적고 q(end + 1, :) = [nr nc]; 로 넣어요.', S40],
      starter: L('% 미로를 입력받아 S 에서 G 까지 가장 적은 칸 수를 보여 주세요', ''),
      solution: S40,
      cases: [
        { stdin: ['3', 'S.#', '..#', '#.G'], expected: '줄 수: 3\n1줄: S.#\n2줄: ..#\n3줄: #.G\n최단 4칸' },
        { stdin: ['4', 'S.#..', '..#.#', '#...#', '#.#.G'], expected: '줄 수: 4\n1줄: S.#..\n2줄: ..#.#\n3줄: #...#\n4줄: #.#.G\n최단 7칸' },
        { stdin: ['1', 'S#G'], expected: '줄 수: 1\n1줄: S#G\n갈 수 없어요' },
        { stdin: ['1', 'SG'], expected: '줄 수: 1\n1줄: SG\n최단 1칸' },
        { stdin: ['3', 'S...', '###.', 'G...'], expected: '줄 수: 3\n1줄: S...\n2줄: ###.\n3줄: G...\n최단 8칸' }
      ],
      note: '너비 우선 탐색 = 큐로 가까운 칸부터 퍼지기 → 처음 닿은 거리가 가장 짧아요'
    },

    // ---------- c5 시뮬레이션 ----------
    {
      id: 'mp-c5-01', unit: 'c5', kind: 'follow', title: '복리 저금 따라 하기', time: 4,
      lead: '복리는 이자에도 다시 이자가 붙는 방식이에요. 해마다 돈에 (1 + 이자율)을 곱하면 돼요. 3퍼센트는 0.03이에요. %.0f는 소수점 아래를 반올림해 정수처럼 찍어요.',
      task: '예제를 그대로 따라 쳐 보고, 100만 원을 해마다 3퍼센트 복리로 5년 두었을 때를 아래와 비교하세요.',
      hints: ['money = money * (1 + rate); 가 한 해예요.', '4년 뒤는 1125508.81원이라 %.0f로 찍으면 1125509원이 돼요.', '그대로 쓰고 비교하면 돼요.'],
      starter: S41, solution: S41,
      cases: [{ stdin: [], expected: '1년 뒤: 1030000원\n2년 뒤: 1060900원\n3년 뒤: 1092727원\n4년 뒤: 1125509원\n5년 뒤: 1159274원\n늘어난 돈: 159274원' }],
      note: '복리 = 해마다 (1 + 이자율)을 곱하기'
    },
    {
      id: 'mp-c5-02', unit: 'c5', kind: 'change', title: '인구 증가율 고치기', time: 6,
      lead: '인구가 해마다 r퍼센트씩 늘면 한 해 뒤 인구는 (지금 인구) × (1 + r ÷ 100)이에요. 퍼센트는 100으로 나눠야 비율이 돼요. 10퍼센트는 0.1 이지 10이 아니에요.',
      task: '늘어나는 비율(퍼센트)을 입력받아, 1000명인 마을이 몇 년 만에 2000명 이상이 되는지와 그때 인구를 보여 주세요. 10을 넣으면\n8년 만에 2144명 (두 배 넘음)\n지금 코드는 1년 만에 된다고 해요. 고쳐 보세요.',
      hints: ['10을 넣으면 지금 코드는 한 해에 (1 + 10)배, 곧 11배가 돼요.', '퍼센트를 비율로 바꾸려면 100으로 나눠요.', 'pop = pop * (1 + r / 100);'],
      starter: L("r = input('늘어나는 비율(퍼센트): ');", 'pop = 1000;', 'year = 0;', 'while pop < 2000', '    pop = pop * (1 + r);', '    year = year + 1;', 'end', "fprintf('%d년 만에 %.0f명 (두 배 넘음)\\n', year, pop)"),
      solution: L("r = input('늘어나는 비율(퍼센트): ');", 'pop = 1000;', 'year = 0;', 'while pop < 2000', '    pop = pop * (1 + r / 100);', '    year = year + 1;', 'end', "fprintf('%d년 만에 %.0f명 (두 배 넘음)\\n', year, pop)"),
      cases: [{ stdin: ['10'], expected: '늘어나는 비율(퍼센트): 10\n8년 만에 2144명 (두 배 넘음)' }, { stdin: ['5'], expected: '늘어나는 비율(퍼센트): 5\n15년 만에 2079명 (두 배 넘음)' }],
      note: '퍼센트 ÷ 100 = 비율 · 대충 "72 ÷ 퍼센트" 년이면 두 배가 돼요'
    },
    {
      id: 'mp-c5-03', unit: 'c5', kind: 'change', title: '물 탱크 채우기 고치기', time: 6,
      lead: '100 L 탱크에 1분마다 물이 들어오는데, 바닥에 구멍이 있어 조금씩 새요. 1분 동안 실제로 늘어나는 물은 (들어온 물) 빼기 (샌 물)이에요. 들어오는 물이 새는 물보다 많지 않으면 영원히 안 차니, 그때는 반복하지 않고 바로 알려 줘요.',
      task: '1분마다 들어오는 물과 새는 물(L)을 입력받아 몇 분 뒤 가득 차는지 보여 주세요. 7과 2를 넣으면 "20분 뒤 가득 차요"가 나와야 해요. 지금 코드는 12분이라고 해요. 고쳐 보세요.',
      hints: ['새는 물은 탱크의 물을 늘리나요, 줄이나요?', '1분 동안 늘어나는 물은 in - leak 이에요.', 'water = water + in - leak;'],
      starter: L("in = input('들어오는 물(L): ');", "leak = input('새는 물(L): ');", 'if in <= leak', "    disp('영원히 안 차요')", 'else', '    water = 0;', '    t = 0;', '    while water < 100', '        water = water + in + leak;', '        t = t + 1;', '    end', "    fprintf('%d분 뒤 가득 차요\\n', t)", 'end'),
      solution: L("in = input('들어오는 물(L): ');", "leak = input('새는 물(L): ');", 'if in <= leak', "    disp('영원히 안 차요')", 'else', '    water = 0;', '    t = 0;', '    while water < 100', '        water = water + in - leak;', '        t = t + 1;', '    end', "    fprintf('%d분 뒤 가득 차요\\n', t)", 'end'),
      cases: [{ stdin: ['7', '2'], expected: '들어오는 물(L): 7\n새는 물(L): 2\n20분 뒤 가득 차요' }, { stdin: ['3', '5'], expected: '들어오는 물(L): 3\n새는 물(L): 5\n영원히 안 차요' }],
      note: '한 단계의 변화 = 들어온 것 - 나간 것 · 끝나지 않을 반복은 미리 막기'
    },
    {
      id: 'mp-c5-04', unit: 'c5', kind: 'blank', title: '신호등 상태 바뀌기 빈칸', time: 7,
      lead: '신호등은 초록(4초) → 노랑(1초) → 빨강(3초) → 다시 초록으로 돌아요. 지금 상태 번호 s와 남은 시간 left를 들고, 1초마다 left를 줄이다 0이 되면 다음 상태로 넘어가요. 3 다음에 1로 돌아가게 하려면 mod(s, 3) + 1 을 써요(1→2, 2→3, 3→1).',
      task: '빈칸을 채워 몇 초인지 입력받아 1초마다 신호 색을 보여 주세요. 10을 넣으면 1~4초 초록, 5초 노랑, 6~8초 빨강, 9~10초 초록이에요.',
      hints: ['상태는 1, 2, 3 세 가지예요.', 'mod(3, 3) + 1 = 1 이라 빨강 다음이 초록이 돼요.', 's = mod(s, 3) + 1;'],
      starter: L("n = input('몇 초: ');", "names = {'초록', '노랑', '빨강'};", 'dur = [4 1 3];', 's = 1;', 'left = dur(1);', 'for t = 1:n', "    fprintf('%d초: %s\\n', t, names{s})", '    left = left - 1;', '    if left == 0', '        s = mod(s, ___) + 1;', '        left = dur(s);', '    end', 'end'),
      solution: L("n = input('몇 초: ');", "names = {'초록', '노랑', '빨강'};", 'dur = [4 1 3];', 's = 1;', 'left = dur(1);', 'for t = 1:n', "    fprintf('%d초: %s\\n', t, names{s})", '    left = left - 1;', '    if left == 0', '        s = mod(s, 3) + 1;', '        left = dur(s);', '    end', 'end'),
      cases: [{ stdin: ['10'], expected: '몇 초: 10\n1초: 초록\n2초: 초록\n3초: 초록\n4초: 초록\n5초: 노랑\n6초: 빨강\n7초: 빨강\n8초: 빨강\n9초: 초록\n10초: 초록' }],
      note: '상태 기계 = 지금 상태 + 바뀌는 규칙 · mod(s, k) + 1 → 1부터 k까지 빙글빙글'
    },
    {
      id: 'mp-c5-05', unit: 'c5', kind: 'blank', title: '엘리베이터 층 이동 빈칸', time: 7,
      lead: '엘리베이터는 한 번에 한 층씩 움직여요. 목표 층이 위면 +1, 아래면 -1 씩 가요. sign(x)는 x가 양수면 1, 음수면 -1, 0이면 0을 돌려줘서 방향을 한 번에 정해 줘요.',
      task: '빈칸을 채워 가야 할 층 묶음을 입력받아 1층에서 출발해 차례로 들른 뒤, 모두 몇 층 움직였는지 보여 주세요. [5 3 8]을 넣으면\n5층 도착\n3층 도착\n8층 도착\n모두 11층 움직였어요',
      hints: ['목표 층 t가 지금 층 cur보다 위면 1, 아래면 -1을 더해야 해요.', '양수면 1, 음수면 -1을 주는 함수는 si… 예요.', 'cur = cur + sign(t - cur);'],
      starter: L("req = input('가야 할 층들: ');", 'cur = 1;', 'total = 0;', 'for t = req', '    while cur ~= t', '        cur = cur + ___(t - cur);', '        total = total + 1;', '    end', "    fprintf('%d층 도착\\n', cur)", 'end', "fprintf('모두 %d층 움직였어요\\n', total)"),
      solution: L("req = input('가야 할 층들: ');", 'cur = 1;', 'total = 0;', 'for t = req', '    while cur ~= t', '        cur = cur + sign(t - cur);', '        total = total + 1;', '    end', "    fprintf('%d층 도착\\n', cur)", 'end', "fprintf('모두 %d층 움직였어요\\n', total)"),
      cases: [{ stdin: ['[5 3 8]'], expected: '가야 할 층들: [5 3 8]\n5층 도착\n3층 도착\n8층 도착\n모두 11층 움직였어요' }],
      note: 'sign(차이) → 방향(1, -1, 0) · for t = 묶음 → 칸을 하나씩'
    },
    {
      id: 'mp-c5-06', unit: 'c5', kind: 'blank', title: '줄 서기(은행 창구) 빈칸', time: 8,
      lead: '창구가 하나인 은행에서 손님은 온 시각(arrive)과 일 보는 시간(service)이 있어요. 창구가 비는 시각을 free라 하면, 손님은 "온 시각"과 "창구가 비는 시각" 중 늦은 때에 일을 시작해요. 기다린 시간 = 시작 시각 빼기 온 시각이에요.',
      task: '빈칸을 채워 손님마다 몇 분 기다렸는지와 평균을 보여 주세요.\n1번 손님: 0분 기다림\n2번 손님: 2분 기다림\n3번 손님: 3분 기다림\n4번 손님: 3분 기다림\n평균 2.0분 기다렸어요',
      hints: ['온 시각과 창구가 비는 시각 중 더 늦은 쪽이 시작 시각이에요.', '둘 중 큰 값을 고르는 함수예요.', 'st = max(arrive(i), free);'],
      starter: L('arrive = [0 1 2 6];', 'service = [3 2 4 1];', 'free = 0;', 'wait = zeros(1, 4);', 'for i = 1:4', '    st = ___(arrive(i), free);', '    wait(i) = st - arrive(i);', '    free = st + service(i);', "    fprintf('%d번 손님: %d분 기다림\\n', i, wait(i))", 'end', "fprintf('평균 %.1f분 기다렸어요\\n', mean(wait))"),
      solution: L('arrive = [0 1 2 6];', 'service = [3 2 4 1];', 'free = 0;', 'wait = zeros(1, 4);', 'for i = 1:4', '    st = max(arrive(i), free);', '    wait(i) = st - arrive(i);', '    free = st + service(i);', "    fprintf('%d번 손님: %d분 기다림\\n', i, wait(i))", 'end', "fprintf('평균 %.1f분 기다렸어요\\n', mean(wait))"),
      cases: [{ stdin: [], expected: '1번 손님: 0분 기다림\n2번 손님: 2분 기다림\n3번 손님: 3분 기다림\n4번 손님: 3분 기다림\n평균 2.0분 기다렸어요' }],
      note: '시작 = max(온 시각, 창구 비는 시각) · 기다림 = 시작 - 온 시각'
    },
    {
      id: 'mp-c5-07', unit: 'c5', kind: 'write', title: '공 튀기기 높이 짜기', time: 8,
      lead: '공을 떨어뜨리면 튈 때마다 앞 높이의 몇 퍼센트만큼만 다시 올라와요. 높이가 1 m 이상인 동안 "높이 × 비율 ÷ 100"을 되풀이하면, 몇 번 튀어야 1 m 아래로 내려오는지 알 수 있어요. 비율은 100보다 작게 넣어요.',
      task: '처음 높이(m)와 튀어 오르는 비율(퍼센트)을 입력받아 튈 때마다 높이를 소수 둘째 자리까지 보여 주고, 몇 번 튀었는지 보여 주세요. 10과 60을 넣으면\n1번째: 6.00 m\n2번째: 3.60 m\n3번째: 2.16 m\n4번째: 1.30 m\n5번째: 0.78 m\n5번 튀고 1 m 아래로 내려왔어요',
      hints: ['while h >= 1 동안 h = h * r / 100; n = n + 1; 을 되풀이해요.', "높이는 fprintf('%d번째: %.2f m\\n', n, h) 로 찍어요.", S47],
      starter: L('% 높이와 비율을 입력받아 튈 때마다 높이를 보여 주세요', ''),
      solution: S47,
      cases: [
        { stdin: ['10', '60'], expected: '처음 높이(m): 10\n튀어 오르는 비율(퍼센트): 60\n1번째: 6.00 m\n2번째: 3.60 m\n3번째: 2.16 m\n4번째: 1.30 m\n5번째: 0.78 m\n5번 튀고 1 m 아래로 내려왔어요' },
        { stdin: ['2', '50'], expected: '처음 높이(m): 2\n튀어 오르는 비율(퍼센트): 50\n1번째: 1.00 m\n2번째: 0.50 m\n2번 튀고 1 m 아래로 내려왔어요' }
      ],
      note: '같은 비율로 줄어드는 것 = 해마다 곱하기와 같은 모양(등비)'
    },
    {
      id: 'mp-c5-08', unit: 'c5', kind: 'write', title: '동전 던지기 실험(시작값 고정) 짜기', time: 9,
      lead: '컴퓨터의 "무작위"는 사실 정해진 규칙으로 만든 수열이에요. 여기서는 x = mod(75 * x + 74, 65537) 을 되풀이해 수를 만들고, x가 32768보다 작으면 앞면, 아니면 뒷면으로 정해요. 시작값이 같으면 결과도 늘 같아서 실험을 똑같이 다시 할 수 있어요. 글자에 %를 찍으려면 %% 로 써요.',
      task: '시작값과 던질 횟수를 입력받아 결과를 "앞뒤…"로 이어 보여 주고, 앞면 횟수와 비율을 보여 주세요. 42와 10을 넣으면\n앞뒤뒤뒤뒤앞뒤앞뒤앞\n앞면 4번 (40.0%)',
      hints: ["s = ''; heads = 0; 로 시작해 for i = 1:n 마다 x = mod(75 * x + 74, 65537); 을 먼저 해요.", "x < 32768 이면 s = [s '앞']; heads = heads + 1; 아니면 s = [s '뒤']; 비율은 fprintf('앞면 %d번 (%.1f%%)\\n', heads, 100 * heads / n)", S48],
      starter: L('% 시작값과 횟수를 입력받아 동전 던지기 실험을 해 보세요', ''),
      solution: S48,
      cases: [
        { stdin: ['42', '10'], expected: '시작값: 42\n몇 번: 10\n앞뒤뒤뒤뒤앞뒤앞뒤앞\n앞면 4번 (40.0%)' },
        { stdin: ['7', '20'], expected: '시작값: 7\n몇 번: 20\n앞뒤앞앞앞뒤뒤앞뒤뒤앞뒤뒤앞앞앞뒤뒤앞앞\n앞면 11번 (55.0%)' }
      ],
      note: '시작값을 고정하면 "무작위" 실험도 똑같이 다시 할 수 있어요 · %% → % 글자'
    },
    {
      id: 'mp-c5-09', unit: 'c5', kind: 'write', title: '전염병 퍼지기(SIR 모형) 단순판', time: 15, challenge: true,
      lead: 'SIR 모형은 사람들을 S(아직 안 걸림), I(아픔), R(나음) 세 무리로 나눠요. 하루마다 새로 아픈 사람은 floor(b × S × I ÷ (100 × N)) 으로 단순하게 정해요. 새로 나은 사람은 floor(g × I ÷ 100) 이에요. 여기서 b, g는 퍼센트, N은 전체 사람 수, floor는 소수점 버림이에요. 그만큼 S에서 I로, I에서 R로 옮기면 하루가 지나요. 처음엔 빠르게 퍼지다가 S가 줄면 꺾여요.',
      task: '사람 수, 처음 아픈 사람, 옮기는 비율, 낫는 비율(퍼센트), 며칠을 입력받아 0일부터 날마다 S·I·R을 보여 주고, 아픈 사람이 가장 많았던 날(같으면 먼저 날)을 보여 주세요. 100, 10, 80, 30, 8 을 넣으면\n0일: S=90 I=10 R=0\n1일: S=83 I=14 R=3\n…\n6일: S=29 I=34 R=37\n7일: S=22 I=31 R=47\n8일: S=17 I=27 R=56\n가장 많이 아팠던 날: 6일 (34명)',
      hints: ['S = N - I; R = 0; 으로 시작해 0일을 찍고, best = I; bestDay = 0; 으로 둬요.', '하루마다 newI와 newR를 "옛 S, 옛 I"로 먼저 둘 다 계산한 뒤 S = S - newI; I = I + newI - newR; R = R + newR; 로 바꿔요. I > best 일 때만 best를 바꿔요.', S49],
      starter: L('% 다섯 값을 입력받아 SIR 모형을 날마다 보여 주세요', ''),
      solution: S49,
      cases: [
        { stdin: ['100', '10', '80', '30', '8'], expected: '사람 수: 100\n처음 아픈 사람: 10\n옮기는 비율(퍼센트): 80\n낫는 비율(퍼센트): 30\n며칠: 8\n0일: S=90 I=10 R=0\n1일: S=83 I=14 R=3\n2일: S=74 I=19 R=7\n3일: S=63 I=25 R=12\n4일: S=51 I=30 R=19\n5일: S=39 I=33 R=28\n6일: S=29 I=34 R=37\n7일: S=22 I=31 R=47\n8일: S=17 I=27 R=56\n가장 많이 아팠던 날: 6일 (34명)' },
        { stdin: ['1000', '10', '50', '10', '7'], expected: '사람 수: 1000\n처음 아픈 사람: 10\n옮기는 비율(퍼센트): 50\n낫는 비율(퍼센트): 10\n며칠: 7\n0일: S=990 I=10 R=0\n1일: S=986 I=13 R=1\n2일: S=980 I=18 R=2\n3일: S=972 I=25 R=3\n4일: S=960 I=35 R=5\n5일: S=944 I=48 R=8\n6일: S=922 I=66 R=12\n7일: S=892 I=90 R=18\n가장 많이 아팠던 날: 7일 (90명)' },
        { stdin: ['50', '25', '100', '50', '3'], expected: '사람 수: 50\n처음 아픈 사람: 25\n옮기는 비율(퍼센트): 100\n낫는 비율(퍼센트): 50\n며칠: 3\n0일: S=25 I=25 R=0\n1일: S=13 I=25 R=12\n2일: S=7 I=19 R=24\n3일: S=5 I=12 R=33\n가장 많이 아팠던 날: 0일 (25명)' },
        { stdin: ['100', '1', '0', '100', '2'], expected: '사람 수: 100\n처음 아픈 사람: 1\n옮기는 비율(퍼센트): 0\n낫는 비율(퍼센트): 100\n며칠: 2\n0일: S=99 I=1 R=0\n1일: S=99 I=0 R=1\n2일: S=99 I=0 R=1\n가장 많이 아팠던 날: 0일 (1명)' }
      ],
      note: '새 값은 모두 "어제 값"으로 계산한 뒤 한꺼번에 바꾸기 · S + I + R 은 늘 N'
    },
    {
      id: 'mp-c5-10', unit: 'c5', kind: 'write', title: '몬테카를로로 원주율 어림', time: 15, challenge: true,
      lead: '한 변이 1인 정사각형 안에 점을 아무렇게나 많이 찍으면, 반지름 1인 원의 4분의 1 조각(x² + y² ≤ 1) 안에 들어가는 점의 비율이 넓이 비율 "원주율 ÷ 4"에 가까워져요. 그래서 원주율 ≈ 4 × (안에 든 점) ÷ (모든 점)이에요. 이렇게 무작위로 많이 해 보고 어림하는 방법을 몬테카를로 방법이라고 해요. 점은 x = mod(16807 * x, 2147483647) 을 두 번 해 x/2147483647, y/2147483647 로 만들어요(컴퓨터가 흔히 쓰는 「흉내 무작위」 규칙이에요).',
      task: '시작값과 점 개수를 입력받아 원 안에 든 점의 수와 원주율 어림값(소수 넷째 자리까지)을 보여 주세요. 1009와 10000을 넣으면\n점 10000개 중 원 안 7846개\n원주율 어림: 3.1384',
      hints: ['for i = 1:n 마다 x = mod(16807 * x, 2147483647); px = x / 2147483647; 을 하고, 한 번 더 해서 py를 만들어요(순서: px 먼저, py 나중).', "px^2 + py^2 <= 1 이면 inside를 1 늘려요. 끝에 fprintf('원주율 어림: %.4f\\n', 4 * inside / n)", S50],
      starter: L('% 시작값과 점 개수를 입력받아 원주율을 어림해 보세요', ''),
      solution: S50,
      cases: [
        { stdin: ['1009', '10000'], expected: '시작값: 1009\n점 개수: 10000\n점 10000개 중 원 안 7846개\n원주율 어림: 3.1384' },
        { stdin: ['1009', '100'], expected: '시작값: 1009\n점 개수: 100\n점 100개 중 원 안 84개\n원주율 어림: 3.3600' },
        { stdin: ['1009', '1000'], expected: '시작값: 1009\n점 개수: 1000\n점 1000개 중 원 안 796개\n원주율 어림: 3.1840' },
        { stdin: ['1018', '500'], expected: '시작값: 1018\n점 개수: 500\n점 500개 중 원 안 391개\n원주율 어림: 3.1280' }
      ],
      note: '원주율 ≈ 4 × (원 안의 점 수) ÷ (모든 점 수) · 점이 많을수록 대체로 가까워져요'
    }
  ]
};

export default course;
