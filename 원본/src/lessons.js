const tracks = {
  py: {name:'Python',mark:'Py',ext:'py',note:'간결한 문법으로 시작',color:'#2d71b3'},
  c: {name:'C',mark:'C',ext:'c',note:'자료형과 연산의 기초',color:'#845da6'},
  m: {name:'MATLAB',mark:'M',ext:'m',note:'수치 계산과 벡터',color:'#b85c23'},
  r: {name:'R',mark:'R',ext:'R',note:'데이터와 기초 통계',color:'#387d67'}
};
const cMain = lines => '#include <stdio.h>\n\nint main(void) {\n'+lines.split('\n').map(s=>'    '+s).join('\n')+'\n    return 0;\n}';
const lessons = [
 {title:'화면에 인사하기',tag:'출력',time:3,lead:'코드로 첫 인사를 건네 보세요. 출력 명령을 실행하면 괄호 안의 글자가 콘솔에 나타납니다.',task:'인사말을 반가워요!로 바꾸고 실행하세요.',goal:'반가워요!',hint:'따옴표 안의 안녕하세요!를 반가워요!로 바꿔 보세요. 느낌표도 인사말의 일부예요.',
 code:{py:'print("안녕하세요!")',c:cMain('printf("안녕하세요!\\n");'),m:"disp('안녕하세요!');",r:'print("안녕하세요!")'},
 notes:{py:'print()는 괄호 안의 값을 화면에 보여 줍니다.',c:'main 안의 printf()가 글자를 출력합니다. \\n은 줄바꿈입니다.',m:'disp()는 값을 표시합니다. 문장 끝의 세미콜론은 자동 출력을 생략합니다.',r:'print()는 값을 출력합니다. [1]은 이 줄의 첫 원소 번호입니다.'}},
 {title:'직사각형의 넓이 구하기',tag:'변수',time:4,lead:'변수에 가로와 세로 길이를 담아 보세요. 두 값을 곱하면 직사각형의 넓이를 구할 수 있습니다.',task:'가로를 8로 바꿔서 넓이 40을 출력하세요.',goal:'40',hint:'height는 5로 두고 width에 저장한 값만 바꾸세요.',
 code:{py:'width = 6\nheight = 5\nprint(width * height)',c:cMain('int width = 6;\nint height = 5;\nprintf("%d\\n", width * height);'),m:'width = 6;\nheight = 5;\ndisp(width * height);',r:'width <- 6\nheight <- 5\nprint(width * height)'},
 notes:{py:'등호 오른쪽의 값을 왼쪽 이름에 저장합니다.',c:'int는 정수를 저장하는 자료형입니다. %d는 정수를 표시합니다.',m:'변수에 수를 저장한 뒤 식에서 이름을 그대로 쓸 수 있습니다.',r:'<- 기호 왼쪽에는 이름을 쓰고 오른쪽에는 값을 씁니다.'}},
 {title:'섭씨를 화씨로 바꾸기',tag:'연산',time:5,lead:'측정값을 공식에 넣어 다른 단위로 바꿔 보세요. 섭씨 온도에 1.8을 곱한 뒤 32를 더하면 화씨 온도가 됩니다.',task:'섭씨 30도를 넣어 화씨 86도를 출력하세요.',goal:'86',hint:'공식은 그대로 두고 temp에 저장할 온도를 30으로 바꾸세요.',
 code:{py:'temp = 20\nfahrenheit = temp * 1.8 + 32\nprint(fahrenheit)',c:cMain('double temp = 20;\ndouble fahrenheit = temp * 1.8 + 32;\nprintf("%.1f\\n", fahrenheit);'),m:'temp = 20;\nfahrenheit = temp * 1.8 + 32;\ndisp(fahrenheit);',r:'temp <- 20\nfahrenheit <- temp * 1.8 + 32\nprint(fahrenheit)'},
 notes:{py:'곱셈이 덧셈보다 먼저 계산됩니다.',c:'double은 소수가 있는 수를 저장합니다. %.1f는 소수 첫째 자리까지 표시합니다.',m:'연산 결과도 새 변수에 저장할 수 있습니다.',r:'곱셈을 먼저 하고 그 결과에 32를 더합니다.'}},
 {title:'목표 점수 판정하기',tag:'조건문',time:5,lead:'조건에 따라 출력할 문장을 고르세요. 점수가 기준에 도달하면 성공 메시지를 보여 줍니다.',task:'점수가 정확히 80점일 때도 목표 달성이 출력되도록 비교 기호를 고치세요.',goal:'목표 달성',hint:'크거나 같다는 >=로 표현해요. 점수는 80으로 유지하세요.',
 code:{py:'score = 80\nif score > 80:\n    print("목표 달성")\nelse:\n    print("연습 중")',c:cMain('int score = 80;\nif (score > 80) {\n    printf("목표 달성\\n");\n} else {\n    printf("연습 중\\n");\n}'),m:"score = 80;\nif score > 80\n    disp('목표 달성');\nelse\n    disp('연습 중');\nend",r:'score <- 80\nif (score > 80) {\n    print("목표 달성")\n} else {\n    print("연습 중")\n}'},
 notes:{py:'들여쓰기가 같은 줄끼리 한 블록을 이룹니다.',c:'괄호 안의 조건이 참이면 첫 번째 중괄호 블록을 실행합니다.',m:'if와 else가 두 경로를 나눕니다. end로 조건문을 닫습니다.',r:'if의 괄호 안에서 조건을 확인합니다.'}},
 {title:'연속한 수 더하기',tag:'반복문',time:7,lead:'1부터 마지막 수까지 차례대로 더해 보세요. 반복할 때마다 total에 새 값을 더해 저장합니다.',task:'1부터 10까지 더한 결과인 55를 출력하세요.',goal:'55',hint:'반복의 끝을 10까지 늘리세요. Python의 range는 끝값 바로 앞에서 멈추므로 11을 써요.',
 code:{py:'total = 0\nfor i in range(1, 6):\n    total = total + i\nprint(total)',c:cMain('int total = 0;\nfor (int i = 1; i <= 5; i++) {\n    total = total + i;\n}\nprintf("%d\\n", total);'),m:'total = 0;\nfor i = 1:5\n    total = total + i;\nend\ndisp(total);',r:'total <- 0\nfor (i in 1:5) {\n    total <- total + i\n}\nprint(total)'},
 notes:{py:'range(1, 6)은 1부터 5까지 차례로 제공합니다.',c:'i++는 i를 1만큼 늘립니다. i <= 5일 동안 반복합니다.',m:'1:5는 1부터 5까지의 수를 차례로 만듭니다.',r:'in 다음의 벡터에서 값을 하나씩 꺼내 i에 넣습니다.'}},
 {title:'점수의 평균 분석하기',tag:'자료 분석',time:8,lead:'세 번의 점수를 모아 평균을 구해 보세요. 마지막 점수 하나가 바뀔 때 평균이 얼마나 달라지는지 관찰하세요.',task:'마지막 점수를 90으로 바꿔 세 점수의 평균 80을 출력하세요.',goal:'80',hint:'첫 두 점수인 70과 80은 유지하세요. 세 점수의 합이 240이면 평균은 80입니다.',
 code:{py:'scores = [70, 80, 75]\naverage = sum(scores) / len(scores)\nprint(average)',c:cMain('int scores[] = {70, 80, 75};\nint total = 0;\nfor (int i = 0; i < 3; i++) {\n    total = total + scores[i];\n}\nprintf("%.1f\\n", total / 3.0);'),m:'scores = [70 80 75];\naverage = mean(scores);\ndisp(average);',r:'scores <- c(70, 80, 75)\naverage <- mean(scores)\nprint(average)'},
 notes:{py:'sum()으로 합을 구하고 len()으로 원소의 개수를 셉니다.',c:'배열의 첫 위치는 0입니다. 3.0으로 나누면 소수 부분도 유지합니다.',m:'대괄호 안에 공백으로 수를 구분해 벡터를 만듭니다.',r:'c()로 여러 점수를 벡터로 묶고 mean()으로 평균을 구합니다.'}}
];
