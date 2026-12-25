// 예제 갤러리 — C 작품 40개(글자 그림·생활 도구·놀이·암호·수학·과학 각 10개).
// 자료 모양은 ./index.js 맨 위 주석, 형식 규칙은 ../gallery-check.js 의 galleryProblems.
// code 는 자유 실습장으로 가져가도 바로 도는 완성 프로그램(#include ~ return 0;)이다.
// out 은 이 사이트의 C 실행기(picoc)로 돌린 결과 그대로다(node tools/check-gallery.mjs c 로 확인).
export const works = [
  // ───────── 🎨 글자 그림 ─────────
  {
    id: 'g-pyramid', cat: 'art', t: '별 피라미드', lv: 1, unit: 'u4',
    d: '별(*)을 한 줄씩 늘려 쌓은 피라미드예요. C 에는 글자 곱하기가 없어서 빈칸과 별을 반복문으로 하나씩 찍어요.',
    code: String.raw`#include <stdio.h>

int main() {
    int n = 5;  // 층 수
    int i, j;
    for (i = 1; i <= n; i++) {
        for (j = 0; j < n - i; j++) printf(" ");      // 앞 빈칸
        for (j = 0; j < 2 * i - 1; j++) printf("*");  // 별은 2개씩 늘기
        printf("\n");
    }
    return 0;
}`,
    out: "    *\n   ***\n  *****\n *******\n*********\n",
    tr: ['n 을 8로 바꿔 더 높은 피라미드를 만들어 봐요.', 'printf("*") 를 printf("#") 으로 바꿔 다른 글자로 쌓아 봐요.', '별 개수 조건 2 * i - 1 을 i 로 바꾸면 모양이 어떻게 달라지는지 확인해 봐요.']
  },
  {
    id: 'g-diamond', cat: 'art', t: '다이아몬드', lv: 2, unit: 'u6',
    d: '「빈칸 몇 개, 글자 몇 개」를 찍는 함수 row 를 만들어 두고, 위로 넓어지는 줄과 아래로 좁아지는 줄에 똑같이 불러 써요.',
    code: String.raw`#include <stdio.h>

// 빈칸 sp 개, 글자 ch 를 k 개 찍고 줄 바꾸기
void row(int sp, int k, char ch) {
    int j;
    for (j = 0; j < sp; j++) putchar(' ');
    for (j = 0; j < k; j++) putchar(ch);
    putchar('\n');
}

int main() {
    int n = 5, i;
    for (i = 1; i <= n; i++) row(n - i, 2 * i - 1, '*');     // 위쪽 절반
    for (i = n - 1; i >= 1; i--) row(n - i, 2 * i - 1, '*'); // 아래쪽 절반
    return 0;
}`,
    out: "    *\n   ***\n  *****\n *******\n*********\n *******\n  *****\n   ***\n    *\n",
    tr: ['n 을 3으로 바꿔 작은 다이아몬드를 만들어 봐요.', "아래쪽 절반의 '*' 를 '.' 으로 바꿔 위아래 무늬를 다르게 해 봐요.", '두 번째 for 줄을 지우면 어떤 모양이 남는지 예상하고 실행해 봐요.']
  },
  {
    id: 'g-hourglass', cat: 'art', t: '모래시계', lv: 2, unit: 'u4',
    d: 'i 를 -4 부터 4 까지 세고 abs(i)(절댓값)로 줄의 넓이를 정해요. 가운데로 갈수록 0 에 가까워져 좁아지는 반복 하나로 끝나요.',
    code: String.raw`#include <stdio.h>
#include <stdlib.h>

int main() {
    int n = 5, i, j;
    for (i = -(n - 1); i <= n - 1; i++) {
        int k = abs(i) + 1;   // 가운데(i=0)에서 가장 좁아요
        for (j = 0; j < n - k; j++) putchar(' ');
        for (j = 0; j < 2 * k - 1; j++) putchar('#');
        putchar('\n');
    }
    return 0;
}`,
    out: "#########\n #######\n  #####\n   ###\n    #\n   ###\n  #####\n #######\n#########\n",
    tr: ['n 을 7로 바꿔 더 큰 모래시계를 만들어 봐요.', "i 가 0 보다 크면 '#' 대신 '.' 을 찍게 해서 모래가 쌓인 느낌을 내 봐요.", 'abs(i) + 1 을 n - abs(i) 로 바꾸면 어떤 모양이 되는지 봐요.']
  },
  {
    id: 'g-checker', cat: 'art', t: '체크무늬 판', lv: 1, unit: 'u4',
    d: '줄 번호와 칸 번호를 더해 2 로 나눈 나머지(%)로 # 과 . 을 번갈아 찍어요. 반복 안에 반복을 넣는 연습이에요.',
    code: String.raw`#include <stdio.h>

int main() {
    int size = 6, r, c;
    for (r = 0; r < size; r++) {
        for (c = 0; c < size; c++) {
            if ((r + c) % 2 == 0) printf("# ");  // 합이 짝수면 검은 칸
            else printf(". ");
        }
        printf("\n");
    }
    return 0;
}`,
    out: "# . # . # . \n. # . # . # \n# . # . # . \n. # . # . # \n# . # . # . \n. # . # . # \n",
    tr: ['size 를 8로 바꿔 진짜 체스판 크기로 만들어 봐요.', '"# " 와 ". " 의 자리를 바꿔 시작 색을 바꿔 봐요.', '(r + c) % 2 를 (r + c) % 3 으로 바꾸면 무늬가 어떻게 바뀌는지 봐요.']
  },
  {
    id: 'g-numtri', cat: 'art', t: '숫자 삼각형', lv: 1, unit: 'u4',
    d: '첫 줄엔 1, 둘째 줄엔 1 2, … 처럼 숫자가 하나씩 늘어나는 삼각형이에요. printf 의 %d 자리에 숫자가 들어가요.',
    code: String.raw`#include <stdio.h>

int main() {
    int i, j;
    for (i = 1; i <= 5; i++) {
        for (j = 1; j <= i; j++) printf("%d ", j);  // 1부터 i 까지
        printf("\n");   // 한 줄 끝나면 줄 바꾸기
    }
    return 0;
}`,
    out: "1 \n1 2 \n1 2 3 \n1 2 3 4 \n1 2 3 4 5 \n",
    tr: ['i <= 5 를 i <= 9 로 바꿔 9줄까지 만들어 봐요.', 'printf("%d ", j) 를 printf("%d ", i) 로 바꾸면 무엇이 찍히는지 봐요.', 'printf("%3d", j * j) 로 바꿔 줄이 맞는 제곱수 삼각형을 만들어 봐요.']
  },
  {
    id: 'g-heart', cat: 'art', t: '수학으로 그린 하트', lv: 3, unit: 'u8',
    d: '하트 모양 곡선의 식에 칸마다 좌표를 넣어 보고, 곡선 안쪽이면 별을 찍어요. 실수(double) 계산으로 그림이 나와요.',
    code: String.raw`#include <stdio.h>

int main() {
    int row, col;
    for (row = 6; row > -6; row--) {
        double y = row * 0.2;        // 줄 번호를 좌표로
        for (col = -15; col <= 15; col++) {
            double x = col * 0.1;    // 칸 번호를 좌표로
            double a = x * x + y * y - 1;
            // 하트 곡선 식의 값이 0 이하이면 하트 안쪽
            if (a * a * a - x * x * y * y * y <= 0) putchar('*');
            else putchar(' ');
        }
        putchar('\n');
    }
    return 0;
}`,
    out: "        *****     *****        \n     *********************     \n    ***********************    \n    ***********************    \n    ***********************    \n     *********************     \n     *********************     \n       *****************       \n        ***************        \n          ***********          \n             *****             \n               *               \n",
    tr: ["putchar('*') 를 putchar('@') 로 바꿔 다른 느낌의 하트를 만들어 봐요.", "else 쪽의 ' ' 를 '.' 으로 바꿔 하트 바깥도 보이게 해 봐요.", 'x = col * 0.1 을 x = col * 0.07 로 바꿔 하트를 옆으로 넓혀 봐요.']
  },
  {
    id: 'g-banner', cat: 'art', t: '큰 글자 배너', lv: 3, unit: 'u7',
    d: '글자마다 5줄짜리 그림을 문자열 배열에 넣어 두고, 같은 줄끼리 이어 붙여 큰 글자를 찍어요. strchr 로 글자의 번호를 찾아요.',
    code: String.raw`#include <stdio.h>
#include <string.h>

int main() {
    char *abc = "CODE";          // 그림이 있는 글자들
    char *font[20] = {
        " ###", "#   ", "#   ", "#   ", " ###",   // C
        " ## ", "#  #", "#  #", "#  #", " ## ",   // O
        "### ", "#  #", "#  #", "#  #", "### ",   // D
        "####", "#   ", "### ", "#   ", "####" }; // E
    char *word = "CODE";
    int row, i;
    for (row = 0; row < 5; row++) {
        for (i = 0; word[i] != '\0'; i++) {
            int k = strchr(abc, word[i]) - abc;  // 몇 번째 글자인지
            printf("%s  ", font[k * 5 + row]);
        }
        printf("\n");
    }
    return 0;
}`,
    out: " ###   ##   ###   ####  \n#     #  #  #  #  #     \n#     #  #  #  #  ###   \n#     #  #  #  #  #     \n ###   ##   ###   ####  \n",
    tr: ['word 를 "DOC" 나 "ODE" 로 바꿔 다른 낱말을 찍어 봐요.', 'printf("%s  ", …) 의 빈칸 두 개를 하나로 줄여 글자 사이를 좁혀 봐요.', 'font 를 25칸으로 늘려 L 그림을 더하고, abc 에도 L 을 붙여 "COLD" 를 찍어 봐요.']
  },
  {
    id: 'g-bars', cat: 'art', t: '막대그래프', lv: 2, unit: 'u5',
    d: '요일마다 읽은 책 수를 = 막대로 그려요. 요일 이름 배열과 책 수 배열의 같은 번호 칸끼리 짝을 지어요.',
    code: String.raw`#include <stdio.h>

int main() {
    char *days[5] = {"Mon", "Tue", "Wed", "Thu", "Fri"};
    int books[5] = {3, 5, 2, 7, 4};
    int i, j;
    for (i = 0; i < 5; i++) {
        printf("%s |", days[i]);
        for (j = 0; j < books[i] * 2; j++) putchar('=');  // 책 1권 = 막대 2칸
        printf(" %d\n", books[i]);
    }
    return 0;
}`,
    out: "Mon |====== 3\nTue |========== 5\nWed |==== 2\nThu |============== 7\nFri |======== 4\n",
    tr: ['books 의 숫자를 내 기록으로 바꿔 봐요.', '두 배열을 6칸으로 늘려 "Sat" 와 숫자 하나를 더 넣고, i < 5 도 고쳐 봐요.', 'books[i] * 2 를 books[i] * 3 으로 바꿔 막대를 더 길게 그려 봐요.']
  },
  {
    id: 'g-wave', cat: 'art', t: '물결 무늬', lv: 2, unit: 'u4',
    d: '사인(sin) 함수는 올라갔다 내려가기를 되풀이해요. 그 값을 (int) 로 정수로 바꿔 그만큼 빈칸을 띄우고 물결(~)을 찍어요.',
    code: String.raw`#include <stdio.h>
#include <math.h>

int main() {
    int i, j;
    for (i = 0; i < 18; i++) {
        int x = (int)(10 + 9 * sin(i * 0.5));  // 사인 곡선으로 위치 정하기
        for (j = 0; j < x; j++) putchar(' ');
        printf("~~~\n");
    }
    return 0;
}`,
    out: "          ~~~\n              ~~~\n                 ~~~\n                  ~~~\n                  ~~~\n               ~~~\n           ~~~\n      ~~~\n   ~~~\n ~~~\n ~~~\n   ~~~\n       ~~~\n           ~~~\n               ~~~\n                  ~~~\n                  ~~~\n                 ~~~\n",
    tr: ['9 * sin 의 9 를 4 로 바꿔 물결 폭을 줄여 봐요.', 'i * 0.5 를 i * 0.3 으로 바꿔 더 느린 물결을 만들어 봐요.', 'printf("~~~\\n") 대신 printf("><>\\n") 을 찍어 물결 따라 헤엄치는 물고기를 만들어 봐요.']
  },
  {
    id: 'g-spiral', cat: 'art', t: '나선 숫자표', lv: 3, unit: 'u9',
    d: '1부터 25까지를 바깥쪽부터 시계 방향으로 빙글빙글 2차원 배열에 채워요. 앞이 막히면 오른쪽으로 꺾는 규칙 하나로 만들어요.',
    code: String.raw`#include <stdio.h>

int main() {
    int g[5][5], n = 5;
    int dr[4] = {0, 1, 0, -1};   // 오른쪽, 아래, 왼쪽, 위
    int dc[4] = {1, 0, -1, 0};
    int r = 0, c = 0, d = 0, num, i, j;
    for (i = 0; i < n; i++) for (j = 0; j < n; j++) g[i][j] = 0;
    for (num = 1; num <= n * n; num++) {
        int nr, nc;
        g[r][c] = num;
        nr = r + dr[d]; nc = c + dc[d];
        if (nr < 0 || nr >= n || nc < 0 || nc >= n || g[nr][nc] != 0) {
            d = (d + 1) % 4;      // 막히면 방향 꺾기
            nr = r + dr[d]; nc = c + dc[d];
        }
        r = nr; c = nc;
    }
    for (i = 0; i < n; i++) {
        for (j = 0; j < n; j++) printf("%3d", g[i][j]);
        printf("\n");
    }
    return 0;
}`,
    out: "  1  2  3  4  5\n 16 17 18 19  6\n 15 24 25 20  7\n 14 23 22 21  8\n 13 12 11 10  9\n",
    tr: ['n = 5 를 n = 4 로 바꿔 작은 나선을 만들어 봐요.', 'g[5][5] 를 g[7][7] 로, n 을 7로 바꿔 큰 나선을 만들어 봐요(배열 크기와 n 을 함께 바꿔야 해요).', 'dr 과 dc 의 순서를 바꿔 반시계 방향(아래부터)으로 돌게 해 봐요.']
  },

  // ───────── 🧰 생활 도구 ─────────
  {
    id: 'g-calendar', cat: 'life', t: '2027년 1월 달력', lv: 2, unit: 'u4',
    d: '2027년 1월 1일은 금요일이에요. 첫 주 앞을 빈칸으로 채운 뒤 %3d 로 날짜를 세 칸씩 맞춰 찍고, 토요일마다 줄을 바꿔요.',
    code: String.raw`#include <stdio.h>

int main() {
    int start = 5;   // 1일이 금요일(일요일을 0으로 세면 5)
    int days = 31, i, day;
    printf("     2027 January\n");
    printf(" Su Mo Tu We Th Fr Sa\n");
    for (i = 0; i < start; i++) printf("   ");
    for (day = 1; day <= days; day++) {
        printf("%3d", day);
        if ((start + day) % 7 == 0) printf("\n");  // 토요일이면 줄 바꾸기
    }
    if ((start + days) % 7 != 0) printf("\n");
    return 0;
}`,
    out: "     2027 January\n Su Mo Tu We Th Fr Sa\n                 1  2\n  3  4  5  6  7  8  9\n 10 11 12 13 14 15 16\n 17 18 19 20 21 22 23\n 24 25 26 27 28 29 30\n 31\n",
    tr: ['2027년 2월은 월요일에 시작하고 28일까지 있어요. start 와 days 를 고쳐 2월 달력을 만들어 봐요.', '첫 줄 제목도 February 로 바꿔 봐요.', '내 생일이 있는 달의 시작 요일을 찾아 그 달 달력을 만들어 봐요.']
  },
  {
    id: 'g-report', cat: 'life', t: '성적표', lv: 2, unit: 'u9',
    d: '학생마다 국어·영어·수학 점수를 2차원 배열 한 줄에 담고 평균을 구해 성적표를 찍어요. %-5s 는 이름을 왼쪽에 맞춰요.',
    code: String.raw`#include <stdio.h>

int main() {
    char *name[3] = {"Mina", "Joon", "Sora"};
    int s[3][3] = {{92, 85, 88}, {75, 90, 82}, {88, 94, 97}};
    int i;
    printf("name   kor eng math   avg\n");
    for (i = 0; i < 3; i++) {
        double avg = (s[i][0] + s[i][1] + s[i][2]) / 3.0;  // 3.0 으로 나눠야 소수점 아래까지 나와요
        printf("%-5s %4d%4d%5d %6.1f\n", name[i], s[i][0], s[i][1], s[i][2], avg);
    }
    return 0;
}`,
    out: "name   kor eng math   avg\nMina    92  85   88   88.3\nJoon    75  90   82   82.3\nSora    88  94   97   93.0\n",
    tr: ['배열을 4줄로 늘려 학생 "Hana" 와 점수를 한 명 더 넣어 봐요(i < 3 도 고쳐요).', '평균이 90 이상인 학생 줄 끝에 * 가 붙게 if 를 넣어 봐요.', '/ 3.0 을 / 3 으로 바꾸면 평균이 어떻게 달라지는지 보고, 왜 그런지 생각해 봐요.']
  },
  {
    id: 'g-allowance', cat: 'life', t: '용돈 기록장', lv: 1, unit: 'u5',
    d: '들어오고 나간 돈을 차례로 더해 가며 남은 돈을 적어요. 나간 돈은 빼기(-) 숫자로 적어 두면 더하기만으로 계산돼요.',
    code: String.raw`#include <stdio.h>

int main() {
    int money = 20000;   // 처음 용돈
    char *item[4] = {"snack", "book", "gift", "bus"};
    int amount[4] = {-1500, -8000, 5000, -1250};
    int i;
    for (i = 0; i < 4; i++) {
        money += amount[i];   // 들어오면 +, 나가면 -
        printf("%-6s %6d  left %d\n", item[i], amount[i], money);
    }
    printf("final: %d won\n", money);
    return 0;
}`,
    out: "snack   -1500  left 18500\nbook    -8000  left 10500\ngift     5000  left 15500\nbus     -1250  left 14250\nfinal: 14250 won\n",
    tr: ['처음 용돈 money 를 30000 으로 바꿔 봐요.', '두 배열을 5칸으로 늘려 "movie" 와 -9000 을 더하고 i < 4 도 고쳐 봐요.', '마지막에 남은 돈이 10000 보다 적으면 save money! 가 찍히도록 if 를 넣어 봐요.']
  },
  {
    id: 'g-convert', cat: 'life', t: '단위 바꾸기', lv: 1, unit: 'u2',
    d: '키(cm)를 인치로, 몸무게(kg)를 파운드로, 섭씨온도를 화씨로 바꿔요. %.1f 는 소수 첫째 자리까지만 보여 줘요.',
    code: String.raw`#include <stdio.h>

int main() {
    int cm = 170, kg = 55, c = 25;
    printf("%d cm = %.1f inch\n", cm, cm / 2.54);   // 1인치 = 2.54cm
    printf("%d kg = %.1f lb\n", kg, kg * 2.2046);
    printf("%d C = %.1f F\n", c, c * 9 / 5.0 + 32); // 섭씨 → 화씨
    return 0;
}`,
    out: "170 cm = 66.9 inch\n55 kg = 121.3 lb\n25 C = 77.0 F\n",
    tr: ['cm, kg, c 에 내 키·몸무게·오늘 기온을 넣어 봐요.', '%.1f 를 %.3f 로 바꾸면 결과가 어떻게 달라지는지 봐요.', 'km 를 마일(1마일은 약 1.609km)로 바꾸는 printf 줄을 하나 더 만들어 봐요.']
  },
  {
    id: 'g-discount', cat: 'life', t: '할인 계산기', lv: 1, unit: 'u2',
    d: '값과 할인율(%)로 깎이는 돈과 내야 할 돈을 계산해요. printf 에서 % 글자 자체를 찍으려면 %% 라고 두 번 써요.',
    code: String.raw`#include <stdio.h>

int main() {
    int price = 32000;
    int rate = 15;                    // 할인율(%)
    int sale = price * rate / 100;    // 깎이는 돈
    printf("price : %d\n", price);
    printf("sale  : -%d (%d%%)\n", sale, rate);
    printf("pay   : %d\n", price - sale);
    return 0;
}`,
    out: "price : 32000\nsale  : -4800 (15%)\npay   : 27200\n",
    tr: ['rate 를 30 으로 바꿔 30% 할인을 계산해 봐요.', 'price 에 갖고 싶은 물건 값을 넣어 봐요.', '할인 뒤에 2000원 쿠폰을 한 번 더 빼는 줄을 넣어 봐요.']
  },
  {
    id: 'g-dutch', cat: 'life', t: '더치페이 계산', lv: 2, unit: 'u3',
    d: 'C 에서 정수끼리 나누면 소수 부분이 버려져요. 이걸 이용해 100원 아래를 버린 한 사람 몫을 정하고, 남는 돈은 계산한 사람이 내요.',
    code: String.raw`#include <stdio.h>

int main() {
    int total = 50000, people = 3;
    int each = total / people / 100 * 100;  // 정수 나눗셈으로 100원 아래 버리기
    int rest = total - each * people;
    printf("total    : %d\n", total);
    printf("each pays: %d\n", each);
    if (rest > 0) printf("leftover : %d -> host pays\n", rest);
    return 0;
}`,
    out: "total    : 50000\neach pays: 16600\nleftover : 200 -> host pays\n",
    tr: ['people 을 4로 바꿔 네 명이 나눠 봐요.', '/ 100 * 100 을 / 1000 * 1000 으로 바꿔 1000원 단위로 맞춰 봐요.', 'rest 가 0 이면 no leftover 가 찍히도록 else 를 붙여 봐요.']
  },
  {
    id: 'g-clock', cat: 'life', t: '몇 분 뒤 몇 시?', lv: 2, unit: 'u2',
    d: '시각을 모두 분으로 바꿔 더한 뒤, 60 으로 나눈 몫은 시, 나머지(%)는 분으로 되돌려요. %02d 는 빈자리를 0 으로 채워요.',
    code: String.raw`#include <stdio.h>

int main() {
    int h = 14, m = 35;          // 지금 시각
    int after[3] = {45, 150, 600};
    int i;
    for (i = 0; i < 3; i++) {
        int total = h * 60 + m + after[i];  // 모두 분으로 바꿔 더하기
        int hh = total / 60 % 24;           // 몫은 시(24시가 넘으면 0시부터)
        int mm = total % 60;                // 나머지는 분
        printf("%d:%02d + %3d min = %d:%02d\n", h, m, after[i], hh, mm);
    }
    return 0;
}`,
    out: "14:35 +  45 min = 15:20\n14:35 + 150 min = 17:05\n14:35 + 600 min = 0:35\n",
    tr: ['h, m 을 지금 시각으로 바꿔 봐요.', 'after 의 600 을 1440(하루)으로 바꾸면 어떻게 나오는지 봐요.', '%02d 를 %d 로 바꾸면 시각이 어떻게 보이는지 확인해 봐요.']
  },
  {
    id: 'g-receipt', cat: 'life', t: '분식집 영수증', lv: 3, unit: 'u11',
    d: '메뉴 이름·값·개수를 구조체 하나에 묶고, order[0].price = 4500; 처럼 칸마다 값을 넣어 영수증을 찍어요. 이름 칸의 char * 는 글자 여러 개(문자열)를 담는 표시로 보면 돼요. %-12s·%3d·%10d 로 줄을 맞춰요.',
    code: String.raw`#include <stdio.h>

struct Item { char *name; int price; int qty; };

int main() {
    struct Item order[3];
    int i, total = 0;
    order[0].name = "tteokbokki"; order[0].price = 4500; order[0].qty = 2;
    order[1].name = "gimbap";     order[1].price = 3000; order[1].qty = 1;
    order[2].name = "soda";       order[2].price = 1500; order[2].qty = 3;
    printf("==========================\n");
    for (i = 0; i < 3; i++) {
        int cost = order[i].price * order[i].qty;  // 값 x 개수
        total += cost;
        printf("%-12s%3d %10d\n", order[i].name, order[i].qty, cost);
    }
    printf("--------------------------\n");
    printf("%-15s %10d\n", "TOTAL", total);
    printf("==========================\n");
    return 0;
}`,
    out: "==========================\ntteokbokki    2       9000\ngimbap        1       3000\nsoda          3       4500\n--------------------------\nTOTAL                16500\n==========================\n",
    tr: ['soda 줄의 order[2].qty 를 5로 바꿔 봐요.', 'order 를 4칸으로 늘리고 order[3] 에 ramen, 4000원, 1개를 넣는 줄을 더해 봐요(i < 3 도 고쳐요).', '합계가 15000원 이상이면 1000원을 깎아 주는 줄을 TOTAL 앞에 넣어 봐요.']
  },
  {
    id: 'g-timetable', cat: 'life', t: '우리 반 시간표', lv: 3, unit: 'u9',
    d: '교시마다 요일별 과목을 2차원 문자열 배열에 담아 표로 찍고, strcmp 로 표 전체에서 수학 시간이 몇 번인지 세어요.',
    code: String.raw`#include <stdio.h>
#include <string.h>

int main() {
    char *days[5] = {"Mon", "Tue", "Wed", "Thu", "Fri"};
    char *t[4][5] = {{"Math", "Eng", "Sci", "Kor", "PE"},
                     {"Kor", "Math", "Art", "Eng", "Math"},
                     {"Sci", "Music", "Math", "Soc", "Eng"},
                     {"Eng", "Kor", "PE", "Math", "Sci"}};
    int r, c, count = 0;
    printf("  |");
    for (c = 0; c < 5; c++) printf(" %-6s|", days[c]);
    printf("\n");
    for (r = 0; r < 4; r++) {
        printf("%d |", r + 1);
        for (c = 0; c < 5; c++) {
            printf(" %-6s|", t[r][c]);
            if (strcmp(t[r][c], "Math") == 0) count++;  // 같으면 0 이에요
        }
        printf("\n");
    }
    printf("Math classes: %d\n", count);
    return 0;
}`,
    out: "  | Mon   | Tue   | Wed   | Thu   | Fri   |\n1 | Math  | Eng   | Sci   | Kor   | PE    |\n2 | Kor   | Math  | Art   | Eng   | Math  |\n3 | Sci   | Music | Math  | Soc   | Eng   |\n4 | Eng   | Kor   | PE    | Math  | Sci   |\nMath classes: 5\n",
    tr: ['t 의 과목을 우리 반 시간표로 바꿔 봐요.', '"Math" 대신 "Eng" 를 세도록 바꾸고, 마지막 출력 글도 고쳐 봐요.', 't[4][5] 를 t[5][5] 로 늘려 5교시 줄을 넣고 r < 4 도 고쳐 봐요.']
  },
  {
    id: 'g-steps', cat: 'life', t: '걸음 수 기록', lv: 3, unit: 'u10',
    d: '한 주 걸음 수를 막대로 그리고 목표를 넘은 날에 O 를 붙여요. 가장 큰 값의 「번호」를 기억해 두는 방법으로 가장 많이 걸은 요일을 찾아요.',
    code: String.raw`#include <stdio.h>

int main() {
    char *days[7] = {"Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"};
    int steps[7] = {6200, 8400, 10300, 5100, 12000, 9700, 7600};
    int goal = 8000, sum = 0, best = 0, i, j;
    for (i = 0; i < 7; i++) {
        printf("%s %6d ", days[i], steps[i]);
        for (j = 0; j < 12; j++)               // 1000걸음 = 막대 1칸
            putchar(j < steps[i] / 1000 ? '#' : ' ');
        printf(" %c\n", steps[i] >= goal ? 'O' : '.');  // 목표를 넘으면 O
        sum += steps[i];
        if (steps[i] > steps[best]) best = i;  // 더 크면 번호 바꾸기
    }
    printf("average : %d\n", sum / 7);
    printf("best day: %s\n", days[best]);
    return 0;
}`,
    out: "Mon   6200 ######       .\nTue   8400 ########     O\nWed  10300 ##########   O\nThu   5100 #####        .\nFri  12000 ############ O\nSat   9700 #########    O\nSun   7600 #######      .\naverage : 8471\nbest day: Fri\n",
    tr: ['goal 을 10000 으로 올려 O 가 몇 개 남는지 봐요.', 'steps[i] > steps[best] 의 > 를 < 로 바꾸고 글도 worst day 로 고쳐 가장 적게 걸은 날을 찾아 봐요.', '목표를 넘은 날이 며칠인지 세어서 마지막에 찍어 봐요.']
  },

  // ───────── 🎲 놀이·암호 ─────────
  {
    id: 'g-caesar', cat: 'game', t: '시저 암호', lv: 2, unit: 'u7',
    d: 'C 에서 글자는 아스키 번호라서 바로 더하고 뺄 수 있어요. 대문자를 key 칸만큼 뒤로 밀어 비밀 글을 만들어요.',
    code: String.raw`#include <stdio.h>

int main() {
    char text[] = "HELLO CODING";
    int key = 3, i;
    printf("plain : %s\n", text);
    for (i = 0; text[i] != '\0'; i++) {      // 글자 끝('\0')까지
        if (text[i] >= 'A' && text[i] <= 'Z')
            // 0~25 번호로 바꿔 key 칸 밀고 다시 글자로
            text[i] = (text[i] - 'A' + key) % 26 + 'A';
    }
    printf("secret: %s\n", text);
    return 0;
}`,
    out: "plain : HELLO CODING\nsecret: KHOOR FRGLQJ\n",
    tr: ['key 를 1이나 13으로 바꿔 봐요.', 'text 에 내 이름을 영어 대문자로 넣어 암호로 바꿔 봐요.', 'text 에 "KHOOR" 를 넣고 key 를 23 으로 하면 원래 글이 나오는지 확인해 봐요(26 - 3 = 23).']
  },
  {
    id: 'g-guess', cat: 'game', t: '숫자 맞히기', lv: 2, unit: 'u3',
    d: '정답보다 작으면 UP, 크면 DOWN 을 알려 주는 숫자 맞히기 놀이예요. scanf 로 입력 칸의 50, 25, 40, 37 을 차례로 읽어요.',
    code: String.raw`#include <stdio.h>

int main() {
    int answer = 37, guess, tries = 0;
    while (scanf("%d", &guess) == 1) {   // 읽을 수가 있는 동안
        tries++;
        printf("guess %d: ", guess);
        if (guess < answer) printf("UP\n");
        else if (guess > answer) printf("DOWN\n");
        else {
            printf("correct! %d tries\n", tries);
            break;
        }
    }
    return 0;
}`,
    stdin: ['50', '25', '40', '37'],
    out: "guess 50: DOWN\nguess 25: UP\nguess 40: DOWN\nguess 37: correct! 4 tries\n",
    tr: ['answer 를 바꾸고 입력 칸의 숫자도 그에 맞게 바꿔 봐요.', 'tries 가 3 이하로 맞히면 genius! 가 함께 찍히게 해 봐요.', '정답과 차이가 5 이하일 때 close! 를 함께 알려 주게 고쳐 봐요.']
  },
  {
    id: 'g-rps', cat: 'game', t: '가위바위보 다섯 판', lv: 1, unit: 'u3',
    d: '바위=0, 보=1, 가위=2 로 번호를 붙이면 (나 - 상대 + 3) % 3 하나로 승부가 나요. 1 이면 이기고, 2 면 져요.',
    code: String.raw`#include <stdio.h>

int main() {
    char *hand[3] = {"rock", "paper", "scissors"};
    int me[5]  = {0, 1, 2, 0, 1};
    int you[5] = {2, 1, 0, 1, 0};
    int i, score = 0;
    for (i = 0; i < 5; i++) {
        int r = (me[i] - you[i] + 3) % 3;   // 0 비김, 1 이김, 2 짐
        printf("%-8s vs %-8s -> ", hand[me[i]], hand[you[i]]);
        if (r == 0) printf("draw\n");
        else if (r == 1) { printf("win\n"); score++; }
        else printf("lose\n");
    }
    printf("my wins: %d\n", score);
    return 0;
}`,
    out: "rock     vs scissors -> win\npaper    vs paper    -> draw\nscissors vs rock     -> lose\nrock     vs paper    -> lose\npaper    vs rock     -> win\nmy wins: 2\n",
    tr: ['me 의 번호를 바꿔서 다섯 판을 모두 이기게 만들어 봐요.', '진 판의 수도 세어서 마지막에 함께 찍어 봐요.', '(me[i] - you[i] + 3) 에서 + 3 을 지우면 왜 틀릴 수 있는지 me 와 you 를 바꿔 가며 확인해 봐요.']
  },
  {
    id: 'g-bingo', cat: 'game', t: '빙고 판정', lv: 3, unit: 'u9',
    d: '5×5 빙고판에서 부른 수를 0 으로 바꿔 지우고, 가로·세로·대각선 가운데 다 지워진 줄이 몇 개인지 세어요.',
    code: String.raw`#include <stdio.h>

int main() {
    int b[5][5] = {{ 7, 12,  3, 21,  9}, {15,  1, 18,  4, 25},
                   {11, 20,  8, 14,  2}, { 6, 23, 16, 10, 19},
                   {24,  5, 13, 22, 17}};
    int called[10] = {7, 1, 8, 10, 17, 12, 20, 23, 5, 3};
    int r, c, k, lines = 0, d1 = 1, d2 = 1;
    for (r = 0; r < 5; r++) for (c = 0; c < 5; c++)
        for (k = 0; k < 10; k++) if (b[r][c] == called[k]) b[r][c] = 0;  // 지우기
    for (r = 0; r < 5; r++) {
        for (c = 0; c < 5; c++) {
            if (b[r][c] == 0) printf("  X"); else printf("%3d", b[r][c]);
        }
        printf("\n");
    }
    for (k = 0; k < 5; k++) {
        int row = 1, col = 1;
        for (c = 0; c < 5; c++) { if (b[k][c]) row = 0; if (b[c][k]) col = 0; }
        lines += row + col;                // 가로·세로
        if (b[k][k]) d1 = 0;              // 대각선 ＼
        if (b[k][4 - k]) d2 = 0;          // 대각선 ／
    }
    printf("BINGO lines: %d\n", lines + d1 + d2);
    return 0;
}`,
    out: "  X  X  X 21  9\n 15  X 18  4 25\n 11  X  X 14  2\n  6  X 16  X 19\n 24  X 13 22  X\nBINGO lines: 2\n",
    tr: ['called 를 12칸으로 늘려 21 과 9 를 더하면 몇 줄이 되는지 예상하고 실행해 봐요(k < 10 도 고쳐요).', '줄이 3개 이상이면 BINGO!! 가 찍히게 해 봐요.', '"  X" 를 "  @" 로 바꿔 지운 칸 표시를 바꿔 봐요.']
  },
  {
    id: 'g-dice', cat: 'game', t: '주사위 60번 통계', lv: 3, unit: 'u5',
    d: 'rand() % 6 + 1 로 주사위를 60번 던지고, 나온 눈을 배열 칸 번호로 써서 세어요. srand(7) 로 씨앗을 고정해 이 사이트의 C 에서는 늘 같은 결과가 나와요(rand 순서는 C 컴파일러마다 달라요).',
    code: String.raw`#include <stdio.h>
#include <stdlib.h>

int main() {
    int count[7] = {0, 0, 0, 0, 0, 0, 0};  // 0번 칸은 안 써요
    int i, j, most = 1;
    srand(7);                 // 씨앗 수를 고정하면 늘 같은 결과
    for (i = 0; i < 60; i++) count[rand() % 6 + 1]++;   // 나온 눈 칸에 1 더하기
    for (i = 1; i <= 6; i++) {
        printf("%d |", i);
        for (j = 0; j < count[i]; j++) putchar('#');
        printf(" %d\n", count[i]);
        if (count[i] > count[most]) most = i;
    }
    printf("most: %d\n", most);
    return 0;
}`,
    out: "1 |############ 12\n2 |############## 14\n3 |######## 8\n4 |####### 7\n5 |########### 11\n6 |######## 8\nmost: 2\n",
    tr: ['srand(7) 의 7 을 다른 수로 바꿔 결과가 달라지는지 봐요.', '60 을 600 으로 바꾸면 막대가 너무 길어져요. 막대를 count[i] / 10 칸으로 줄여 봐요.', '주사위 두 개를 던져 합(2~12)을 세도록 count 를 13칸으로 늘려 바꿔 봐요.']
  },
  {
    id: 'g-wordchain', cat: 'game', t: '영어 끝말잇기 검사', lv: 2, unit: 'u7',
    d: '앞 낱말의 끝 글자 w[strlen(w) - 1] 과 다음 낱말의 첫 글자 w[0] 이 같은지 하나씩 검사해요. 이어지지 않으면 거기서 멈춰요.',
    code: String.raw`#include <stdio.h>
#include <string.h>

int main() {
    char *w[8] = {"apple", "egg", "goat", "tiger", "rabbit", "tent", "toy", "cat"};
    int i, ok = 1;
    for (i = 0; i < 8; i++) {
        if (i > 0) {
            char last = w[i - 1][strlen(w[i - 1]) - 1];   // 앞 낱말의 끝 글자
            if (last != w[i][0]) {
                printf("%s <- wrong! must start with '%c'\n", w[i], last);
                ok = 0;
                break;
            }
        }
        printf("%d %s\n", i + 1, w[i]);
    }
    if (ok) printf("all linked!\n");
    return 0;
}`,
    out: "1 apple\n2 egg\n3 goat\n4 tiger\n5 rabbit\n6 tent\n7 toy\ncat <- wrong! must start with 'y'\n",
    tr: ['"cat" 을 "yellow" 로 바꿔 끝까지 이어지게 해 봐요.', '배열을 10칸으로 늘려 낱말 두 개를 더 이어 붙여 봐요(i < 8 도 고쳐요).', '낱말 길이가 3 글자 이하면 too short 라고 알려 주는 검사를 넣어 봐요.']
  },
  {
    id: 'g-palindrome', cat: 'game', t: '회문 찾기', lv: 1, unit: 'u7',
    d: '앞에서 읽으나 뒤에서 읽으나 같은 말을 회문이라고 해요. 맨 앞 글자와 맨 뒤 글자부터 안쪽으로 한 칸씩 다가오며 비교해요.',
    code: String.raw`#include <stdio.h>
#include <string.h>

int main() {
    char *words[6] = {"level", "python", "racecar", "noon", "coding", "radar"};
    int k;
    for (k = 0; k < 6; k++) {
        char *w = words[k];
        int i = 0, j = strlen(w) - 1, same = 1;
        while (i < j) {               // 양 끝에서 가운데로
            if (w[i] != w[j]) same = 0;
            i++; j--;
        }
        printf("%-8s -> %s\n", w, same ? "palindrome" : "no");
    }
    return 0;
}`,
    out: "level    -> palindrome\npython   -> no\nracecar  -> palindrome\nnoon     -> palindrome\ncoding   -> no\nradar    -> palindrome\n",
    tr: ['words 의 "coding" 을 "stats" 로 바꿔 봐요.', '회문인 낱말의 수를 세어 마지막에 찍어 봐요.', 'if (w[i] != w[j]) 에서 같지 않은 글자를 찾으면 바로 break 하도록 고쳐 봐요.']
  },
  {
    id: 'g-morse', cat: 'game', t: '모스 부호', lv: 2, unit: 'u7',
    d: 'A~Z 26글자의 모스 부호를 배열에 순서대로 넣어 두면, 글자 - \'A\' 가 바로 칸 번호가 돼요. 낱말 사이는 / 로 나눠요.',
    code: String.raw`#include <stdio.h>

int main() {
    char *m[26] = {".-", "-...", "-.-.", "-..", ".", "..-.", "--.", "....",
                   "..", ".---", "-.-", ".-..", "--", "-.", "---", ".--.",
                   "--.-", ".-.", "...", "-", "..-", "...-", ".--", "-..-",
                   "-.--", "--.."};
    char *word = "SOS CODING";
    int i;
    printf("%s\n", word);
    for (i = 0; word[i] != '\0'; i++) {
        if (word[i] == ' ') printf("/ ");         // 낱말 사이
        else printf("%s ", m[word[i] - 'A']);     // 글자 번호로 부호 찾기
    }
    printf("\n");
    return 0;
}`,
    out: "SOS CODING\n... --- ... / -.-. --- -.. .. -. --. \n",
    tr: ['word 를 "HELLO" 나 내 영어 이름(대문자)으로 바꿔 봐요.', '모스 부호 대신 글자 번호 word[i] - \'A\' 를 %d 로 찍어 봐요.', '소문자도 되도록 word[i] 가 소문자면 32 를 빼서 대문자로 바꿔 봐요.']
  },
  {
    id: 'g-tictactoe', cat: 'game', t: '틱택토 승자 판정', lv: 3, unit: 'u9',
    d: '3×3 글자 판에서 가로 3줄, 세로 3줄, 대각선 2줄을 살펴 같은 기호 세 개가 놓인 줄을 찾아요. 세 칸이 같은지 보는 함수를 따로 만들었어요.',
    code: String.raw`#include <stdio.h>

// 세 칸이 모두 같고 빈칸이 아니면 그 기호, 아니면 0
char same3(char a, char b, char c) {
    if (a == b && b == c && a != '.') return a;
    return 0;
}

int main() {
    char b[3][4] = {"XOX", "OXO", "OOX"};
    char win = 0;
    int i;
    for (i = 0; i < 3; i++) {
        printf(" %c | %c | %c\n", b[i][0], b[i][1], b[i][2]);
        if (same3(b[i][0], b[i][1], b[i][2])) win = b[i][0];  // 가로
        if (same3(b[0][i], b[1][i], b[2][i])) win = b[0][i];  // 세로
    }
    if (same3(b[0][0], b[1][1], b[2][2])) win = b[1][1];      // 대각선
    if (same3(b[0][2], b[1][1], b[2][0])) win = b[1][1];
    if (win) printf("winner: %c\n", win);
    else printf("winner: nobody\n");
    return 0;
}`,
    out: " X | O | X\n O | X | O\n O | O | X\nwinner: X\n",
    tr: ['b 의 셋째 줄을 "OOO" 로 바꿔 O 가 이기게 해 봐요.', '아무도 이기지 않는 판을 만들어 nobody 가 나오게 해 봐요.', '빈칸을 \'.\' 으로 두고 "X.O" 처럼 아직 덜 끝난 판도 만들어 봐요.']
  },
  {
    id: 'g-lotto', cat: 'game', t: '로또 번호 뽑기', lv: 1, unit: 'u5',
    d: '1~45 가운데 뽑힌 번호의 칸에 표시를 해 두면 겹치지 않게 6개를 뽑을 수 있어요. 1번 칸부터 차례로 보면 정렬 없이도 작은 수부터 나와요.',
    code: String.raw`#include <stdio.h>
#include <stdlib.h>

int main() {
    int used[46], game, n, cnt;   // 뽑힌 번호 칸은 1
    srand(2027);                  // 씨앗 수를 고정하면 늘 같은 번호
    for (game = 1; game <= 3; game++) {
        for (n = 0; n <= 45; n++) used[n] = 0;   // 게임마다 표시 지우기
        cnt = 0;
        while (cnt < 6) {
            n = rand() % 45 + 1;
            if (!used[n]) { used[n] = 1; cnt++; }  // 처음 나온 번호만
        }
        printf("game %d :", game);
        for (n = 1; n <= 45; n++) if (used[n]) printf(" %2d", n);
        printf("\n");
    }
    return 0;
}`,
    out: "game 1 : 12 26 30 32 33 34\ngame 2 :  7  8 16 17 29 30\ngame 3 :  8 16 25 27 30 35\n",
    tr: ['game <= 3 을 game <= 5 로 바꿔 다섯 게임을 뽑아 봐요.', 'srand 의 수를 내 생일 숫자로 바꿔 봐요.', 'cnt < 6 을 cnt < 7 로 바꿔 보너스 번호까지 7개를 뽑아 봐요.']
  },

  // ───────── 🔭 수학·과학 ─────────
  {
    id: 'g-gugudan', cat: 'sci', t: '구구단 표', lv: 1, unit: 'u4',
    d: '1단부터 9단까지를 한 장의 곱셈표로 만들어요. %3d 로 모든 수를 세 칸 폭에 맞춰 찍으니 세로줄이 반듯하게 맞아요.',
    code: String.raw`#include <stdio.h>

int main() {
    int i, j;
    printf("  x|");
    for (j = 1; j <= 9; j++) printf("%3d", j);
    printf("\n---+---------------------------\n");
    for (i = 1; i <= 9; i++) {
        printf("%3d|", i);
        for (j = 1; j <= 9; j++) printf("%3d", i * j);  // i 곱하기 j
        printf("\n");
    }
    return 0;
}`,
    out: "  x|  1  2  3  4  5  6  7  8  9\n---+---------------------------\n  1|  1  2  3  4  5  6  7  8  9\n  2|  2  4  6  8 10 12 14 16 18\n  3|  3  6  9 12 15 18 21 24 27\n  4|  4  8 12 16 20 24 28 32 36\n  5|  5 10 15 20 25 30 35 40 45\n  6|  6 12 18 24 30 36 42 48 54\n  7|  7 14 21 28 35 42 49 56 63\n  8|  8 16 24 32 40 48 56 64 72\n  9|  9 18 27 36 45 54 63 72 81\n",
    tr: ['i * j 를 i + j 로 바꿔 덧셈표를 만들어 봐요.', '%3d 를 %4d 로 바꾸면 표가 어떻게 넓어지는지 봐요.', '곱이 짝수인 칸만 찍고 홀수 칸은 "  ." 으로 찍어 무늬를 찾아봐요.']
  },
  {
    id: 'g-pascal', cat: 'sci', t: '파스칼 삼각형', lv: 2, unit: 'u5',
    d: '양 끝은 1이고 나머지는 바로 위 두 수의 합이에요. 배열 하나를 뒤에서부터 고쳐 나가면 새 배열 없이 다음 줄이 만들어져요.',
    code: String.raw`#include <stdio.h>

int main() {
    int row[10] = {1};    // 첫 칸만 1, 나머지는 0
    int n, i;
    for (n = 0; n < 8; n++) {
        for (i = 0; i < 2 * (7 - n); i++) putchar(' ');
        for (i = 0; i <= n; i++) printf("%4d", row[i]);
        printf("\n");
        for (i = n + 1; i > 0; i--) row[i] += row[i - 1];  // 뒤에서부터 더하기
    }
    return 0;
}`,
    out: "                 1\n               1   1\n             1   2   1\n           1   3   3   1\n         1   4   6   4   1\n       1   5  10  10   5   1\n     1   6  15  20  15   6   1\n   1   7  21  35  35  21   7   1\n",
    tr: ['줄마다 수를 모두 더해 찍어 봐요. 어떤 규칙이 보이나요?', 'n < 8 을 n < 6 으로, 빈칸 계산의 7 을 5 로 바꿔 봐요.', '마지막 for 를 i = 1 부터 앞으로 가게 바꾸면 왜 틀린 값이 나오는지 실행해서 확인해 봐요.']
  },
  {
    id: 'g-sieve', cat: 'sci', t: '에라토스테네스의 체', lv: 3, unit: 'u8',
    d: '소수는 1과 자기 자신으로만 나누어떨어지는 수예요. 2부터 시작해 소수의 배수를 차례로 지워 나가면 남는 수가 모두 소수예요. 지움 표시는 0 과 1 만 담는 배열로 해요.',
    code: String.raw`#include <stdio.h>

int main() {
    int N = 60, is_prime[61], i, j, cnt = 0;
    for (i = 0; i <= N; i++) is_prime[i] = (i >= 2);   // 0, 1 은 소수가 아니에요
    for (i = 2; i * i <= N; i++)
        if (is_prime[i])
            for (j = i * i; j <= N; j += i) is_prime[j] = 0;  // i 의 배수는 지우기
    for (i = 1; i <= N; i++) {
        if (is_prime[i]) { printf("%3d", i); cnt++; }
        else printf("  .");
        if (i % 10 == 0) printf("\n");
    }
    printf("primes: %d\n", cnt);
    return 0;
}`,
    out: "  .  2  3  .  5  .  7  .  .  .\n 11  . 13  .  .  . 17  . 19  .\n  .  . 23  .  .  .  .  . 29  .\n 31  .  .  .  .  . 37  .  .  .\n 41  . 43  .  .  . 47  .  .  .\n  .  . 53  .  .  .  .  . 59  .\nprimes: 17\n",
    tr: ['N 과 배열 크기를 함께 100, 101 로 바꿔 100까지의 소수를 찾아봐요.', '지워진 수를 "  ." 대신 "  -" 로 찍어 봐요.', 'i % 10 을 i % 6 으로 바꿔 한 줄에 6개씩 놓으면 소수가 어느 세로줄에 몰리는지 봐요.']
  },
  {
    id: 'g-collatz', cat: 'sci', t: '콜라츠 추측', lv: 2, unit: 'u4',
    d: '짝수면 반으로, 홀수면 3배 하고 1을 더해요. 어떤 수로 시작해도 결국 1에 닿는다는 추측인데, 아직 아무도 증명하지 못했어요.',
    code: String.raw`#include <stdio.h>

int main() {
    int n = 7, step = 0, j;
    while (n != 1) {
        printf("%3d ", n);
        for (j = 0; j < n / 2; j++) putchar('*');
        printf("\n");
        if (n % 2 == 0) n = n / 2;   // 짝수면 반으로
        else n = 3 * n + 1;          // 홀수면 3배 더하기 1
        step++;
    }
    printf("%3d\nsteps: %d\n", n, step);
    return 0;
}`,
    out: "  7 ***\n 22 ***********\n 11 *****\n 34 *****************\n 17 ********\n 52 **************************\n 26 *************\n 13 ******\n 40 ********************\n 20 **********\n 10 *****\n  5 **\n 16 ********\n  8 ****\n  4 **\n  2 *\n  1\nsteps: 16\n",
    tr: ['n 을 6이나 12로 바꿔 몇 번 만에 1이 되는지 봐요.', '지나는 동안 가장 큰 수가 얼마였는지 찾아 마지막에 찍어 봐요.', 'n 을 27로 바꾸면 아주 길어져요. 별 막대를 찍는 줄은 지우고 steps 만 찍어 봐요.']
  },
  {
    id: 'g-fibonacci', cat: 'sci', t: '피보나치 수열', lv: 1, unit: 'u4',
    d: '앞의 두 수를 더해 다음 수를 만드는 수열이에요. 이웃한 두 수의 비는 황금비(약 1.618)에 가까워지는데, 정수끼리 나누지 않게 (double) 로 바꿔 나눠요.',
    code: String.raw`#include <stdio.h>

int main() {
    int a = 1, b = 1, i, t;
    for (i = 1; i <= 15; i++) {
        printf("%2d: %d\n", i, a);
        t = a + b;   // 앞의 두 수를 더해 다음 수
        a = b;
        b = t;
    }
    printf("ratio: %.4f\n", (double)b / a);
    return 0;
}`,
    out: " 1: 1\n 2: 1\n 3: 2\n 4: 3\n 5: 5\n 6: 8\n 7: 13\n 8: 21\n 9: 34\n10: 55\n11: 89\n12: 144\n13: 233\n14: 377\n15: 610\nratio: 1.6180\n",
    tr: ['i <= 15 를 i <= 20 으로 바꿔 20번째 수까지 보여 줘요.', 'a = 1 을 a = 2 로 바꾸면(루카스 수열) 어떻게 되는지 봐요.', '(double) 을 지우면 ratio 가 어떻게 나오는지 보고 까닭을 생각해 봐요.']
  },
  {
    id: 'g-life', cat: 'sci', t: '생명 게임', lv: 3, unit: 'u9',
    d: '이웃이 3이면 태어나고, 2나 3이면 살아남고, 나머지는 사라져요. 세대마다 2차원 판을 하나씩 만들어 글라이더가 걸어가는 모습을 나란히 보여 줘요.',
    code: String.raw`#include <stdio.h>

int g[5][6][6];   // 5세대 x 6줄 x 6칸(처음엔 모두 0)

int main() {
    char *start[6] = {"......", "..#...", "...#..", ".###..", "......", "......"};
    int t, r, c, dr, dc;
    for (r = 0; r < 6; r++) for (c = 0; c < 6; c++) g[0][r][c] = (start[r][c] == '#');
    for (t = 0; t < 4; t++)
        for (r = 0; r < 6; r++) for (c = 0; c < 6; c++) {
            int near = 0;
            for (dr = -1; dr <= 1; dr++) for (dc = -1; dc <= 1; dc++) {
                int rr = r + dr, cc = c + dc;
                if ((dr || dc) && rr >= 0 && rr < 6 && cc >= 0 && cc < 6) near += g[t][rr][cc];
            }
            g[t + 1][r][c] = (near == 3 || (g[t][r][c] && near == 2));  // 태어나거나 살아남기
        }
    printf("gen 0    gen 1    gen 2    gen 3    gen 4\n");
    for (r = 0; r < 6; r++) {
        for (t = 0; t < 5; t++) {
            for (c = 0; c < 6; c++) putchar(g[t][r][c] ? '#' : '.');
            printf(t < 4 ? "   " : "\n");
        }
    }
    return 0;
}`,
    out: "gen 0    gen 1    gen 2    gen 3    gen 4\n......   ......   ......   ......   ......\n..#...   ......   ......   ......   ......\n...#..   .#.#..   ...#..   ..#...   ...#..\n.###..   ..##..   .#.#..   ...##.   ....#.\n......   ..#...   ..##..   ..##..   ..###.\n......   ......   ......   ......   ......\n",
    tr: ['start 를 넷째 줄만 "..###." 인 판으로 바꿔 깜빡이(blinker)를 만들어 봐요.', "'#' 와 '.' 대신 'O' 와 ' ' 로 찍어 봐요.", '태어나는 조건 near == 3 을 near == 3 || near == 6 으로 바꾸면 어떻게 달라지는지 봐요.']
  },
  {
    id: 'g-sierpinski', cat: 'sci', t: '시에르핀스키 삼각형', lv: 3, unit: 'u8',
    d: '파스칼 삼각형의 y 줄 k 번째 수는 (k & y) == k 일 때만 홀수예요. 2진수 비트끼리 견주는 & 하나로 삼각형 속 삼각형 무늬가 나와요.',
    code: String.raw`#include <stdio.h>

int main() {
    int y, k, i;
    for (y = 0; y < 16; y++) {
        for (i = 0; i < 15 - y; i++) putchar(' ');
        for (k = 0; k <= y; k++) {
            // 비트 & 로 파스칼 수가 홀수인지 알아보기
            putchar((k & y) == k ? '*' : ' ');
            if (k < y) putchar(' ');
        }
        putchar('\n');
    }
    return 0;
}`,
    out: "               *\n              * *\n             *   *\n            * * * *\n           *       *\n          * *     * *\n         *   *   *   *\n        * * * * * * * *\n       *               *\n      * *             * *\n     *   *           *   *\n    * * * *         * * * *\n   *       *       *       *\n  * *     * *     * *     * *\n *   *   *   *   *   *   *   *\n* * * * * * * * * * * * * * * *\n",
    tr: ['y < 16 을 y < 8 로, 15 를 7 로 바꿔 작은 삼각형을 만들어 봐요.', '(k & y) == k 를 (k & y) == 0 으로 바꾸면 어떤 무늬가 나오는지 봐요.', "'*' 를 '^' 나 'A' 로 바꿔 산맥처럼 꾸며 봐요."]
  },
  {
    id: 'g-binclock', cat: 'sci', t: '2진수 시계', lv: 2, unit: 'u6',
    d: '시·분·초를 2진수로 바꿔 불빛(O)으로 보여 줘요. (v >> b) & 1 은 수 v 의 b 번째 비트(2진수 자리)가 켜졌는지(1) 알려 줘요. >> b 는 2로 나누기(몫)를 b 번 하는 것, & 1 은 맨 끝 자리(홀짝)만 보는 거예요.',
    code: String.raw`#include <stdio.h>

// v 를 6자리 2진수 불빛으로 찍기
void lamp(char *name, int v) {
    int b;
    printf("%-4s %2d = ", name, v);
    for (b = 5; b >= 0; b--) putchar(((v >> b) & 1) ? '1' : '0');
    printf("  ");
    for (b = 5; b >= 0; b--) putchar(((v >> b) & 1) ? 'O' : '.');  // 1은 켜진 불
    printf("\n");
}

int main() {
    lamp("hour", 13);
    lamp("min", 45);
    lamp("sec", 27);
    return 0;
}`,
    out: "hour 13 = 001101  ..OO.O\nmin  45 = 101101  O.OO.O\nsec  27 = 011011  .OO.OO\n",
    tr: ['lamp 에 넣는 세 수를 지금 시각으로 바꿔 봐요.', 'b = 5 를 b = 7 로 바꾸면 무엇이 달라지는지 봐요.', 'main 에 printf("%x\\n", 45); 를 넣어 16진수로도 찍어 봐요.']
  },
  {
    id: 'g-tempgraph', cat: 'sci', t: '월평균 기온 그래프', lv: 2, unit: 'u5',
    d: '서울의 달마다 평균 기온(대략)을 막대로 그려요. 영하는 기준선(|) 왼쪽으로, 영상은 오른쪽으로 뻗어요.',
    code: String.raw`#include <stdio.h>

int main() {
    char *mon[12] = {"Jan", "Feb", "Mar", "Apr", "May", "Jun",
                     "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"};
    int temp[12] = {-2, 1, 6, 13, 18, 23, 26, 26, 22, 15, 8, 1};
    int i, x;
    for (i = 0; i < 12; i++) {
        printf("%s %3dC ", mon[i], temp[i]);
        for (x = -3; x < 0; x++) putchar(x >= temp[i] ? '#' : ' ');  // 영하는 왼쪽
        putchar('|');
        for (x = 0; x < temp[i]; x++) putchar('#');                   // 영상은 오른쪽
        printf("\n");
    }
    return 0;
}`,
    out: "Jan  -2C  ##|\nFeb   1C    |#\nMar   6C    |######\nApr  13C    |#############\nMay  18C    |##################\nJun  23C    |#######################\nJul  26C    |##########################\nAug  26C    |##########################\nSep  22C    |######################\nOct  15C    |###############\nNov   8C    |########\nDec   1C    |#\n",
    tr: ['temp 의 1월 값을 -3 으로 바꿔 봐요.', '가장 더운 달과 가장 추운 달을 찾아 마지막에 찍어 봐요.', "25도 이상인 달은 '#' 대신 '!' 로 막대를 그려 봐요."]
  },
  {
    id: 'g-planet', cat: 'sci', t: '다른 행성에서 내 몸무게', lv: 1, unit: 'u5',
    d: '행성마다 끌어당기는 힘(중력)이 달라서 같은 몸도 무게가 달라져요. 지구 중력을 1로 놓고 곱해서 구해요.',
    code: String.raw`#include <stdio.h>

int main() {
    double weight = 50;   // 지구에서 내 몸무게(kg)
    char *planet[6] = {"Mercury", "Venus", "Moon", "Mars", "Jupiter", "Saturn"};
    double gravity[6] = {0.38, 0.91, 0.17, 0.38, 2.53, 1.07};  // 지구를 1로 볼 때
    int i;
    for (i = 0; i < 6; i++)
        printf("%-8s %6.1f kg\n", planet[i], weight * gravity[i]);
    return 0;
}`,
    out: "Mercury    19.0 kg\nVenus      45.5 kg\nMoon        8.5 kg\nMars       19.0 kg\nJupiter   126.5 kg\nSaturn     53.5 kg\n",
    tr: ['weight 에 내 몸무게를 넣어 봐요.', '두 배열을 7칸으로 늘려 "Neptune" 과 1.14 를 더하고 i < 6 도 고쳐 봐요.', '무게가 지구보다 무거워지는 곳에는 heavy! 가 함께 찍히게 해 봐요.']
  }
];
