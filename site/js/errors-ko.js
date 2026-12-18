// 자주 나는 오류를 한국어로 풀어 준다 (순수 함수)
const py = [
  [/^KeyboardInterrupt/, () => ({ title: '실행을 멈췄어요', body: '중지 단추로 실행을 멈췄어요. 반복이 끝나지 않는다면 반복 조건이 언젠가 거짓이 되는지 살펴보세요.' })],
  [/^EOFError/, () => ({ title: '입력값이 모자라요', body: 'input()이 읽을 값이 없어요. 아래 입력칸에 값을 한 줄에 하나씩 적고 다시 실행하세요.' })],
  [/^IndentationError|^TabError/, () => ({ title: '들여쓰기를 확인하세요', body: 'if·for·def 줄 끝의 콜론(:) 다음 줄은 공백 4칸 들여 써야 해요. 같은 묶음의 줄은 들여쓰기 칸 수가 같아야 해요.' })],
  [/^SyntaxError: unterminated string|^SyntaxError: EOL/, () => ({ title: '문법 오류: 따옴표가 닫히지 않았어요', body: '글자는 따옴표로 시작하고 같은 따옴표로 끝나야 해요. 예: print("안녕")' })],
  [/^SyntaxError: '\(' was never closed|^SyntaxError: unexpected EOF/, () => ({ title: '문법 오류: 괄호가 닫히지 않았어요', body: '여는 괄호 ( 와 닫는 괄호 ) 의 수가 같은지 세어 보세요.' })],
  [/^SyntaxError/, () => ({ title: '문법 오류가 있어요', body: 'Python이 이해할 수 없는 줄이 있어요. 따옴표·괄호·콜론(:)이 빠지지 않았는지, 한글 따옴표(“ ”)를 쓰지 않았는지 확인하세요.' })],
  [/^NameError: name '([^']+)'/, m => ({ title: '모르는 이름이에요', body: `'${m[1]}'이라는 이름을 아직 만든 적이 없어요. 철자가 맞는지, 쓰기 전에 값을 넣었는지 확인하세요. 글자를 쓰려던 거라면 따옴표로 감싸세요.` })],
  [/^TypeError: can only concatenate str/, () => ({ title: '글자와 수는 바로 더할 수 없어요', body: '글자 + 수는 안 돼요. str(수)로 수를 글자로 바꾸거나, print(글자, 수)처럼 쉼표로 나눠 쓰세요.' })],
  [/^TypeError/, () => ({ title: '값의 종류가 맞지 않아요', body: '글자와 수처럼 함께 쓸 수 없는 값을 섞었어요. input()으로 받은 값은 글자이니 계산하려면 int()나 float()로 바꾸세요.' })],
  [/^ZeroDivisionError/, () => ({ title: '0으로 나눌 수 없어요', body: '나누는 수가 0이 되었어요. 나누기 전에 그 값이 0인지 확인하세요.' })],
  [/^ValueError: invalid literal for int/, () => ({ title: '수로 바꿀 수 없는 값이에요', body: 'int()에 수가 아닌 글자가 들어왔어요. 입력칸에 수를 적었는지, 소수라면 float()를 썼는지 확인하세요.' })],
  [/^ValueError/, () => ({ title: '값이 알맞지 않아요', body: '함수가 받을 수 없는 값이 들어왔어요. 넣은 값을 다시 확인하세요.' })],
  [/^IndexError/, () => ({ title: '없는 자리를 찾았어요', body: '리스트의 자리 번호는 0부터 시작해요. 원소가 3개면 쓸 수 있는 번호는 0, 1, 2예요.' })]
];

// R: 실행기가 "line 3: Error: 메시지" / "line 2 col 5: Error: 메시지" 모양으로 넘겨준다(runtime/r-helper.js).
const r = [
  [/^KeyboardInterrupt/, () => ({ title: '실행을 멈췄어요', body: '중지 단추로 실행을 멈췄어요. 반복이 끝나지 않는다면 반복 조건이 언젠가 거짓이 되는지 살펴보세요.' })],
  [/no more input for readline/, () => ({ title: '입력값이 모자라요', body: 'readline()이 읽을 값이 없어요. 아래 입력칸에 값을 한 줄에 하나씩 적고 다시 실행하세요.' })],
  [/unexpected end of input/, () => ({ title: '문법 오류: 괄호가 닫히지 않았어요', body: '여는 괄호 ( 나 중괄호 { 의 짝이 모자라요. 여는 것과 닫는 것의 수가 같은지 세어 보세요.' })],
  [/unexpected INCOMPLETE_STRING/, () => ({ title: '문법 오류: 따옴표가 닫히지 않았어요', body: '글자는 따옴표로 시작하고 같은 따옴표로 끝나야 해요. 예: cat("안녕")' })],
  [/unexpected 'else'/, () => ({ title: '문법 오류: else 자리가 틀렸어요', body: 'R에서는 else를 앞 묶음의 닫는 중괄호와 같은 줄에 써야 해요. 예: } else {' })],
  [/unexpected (symbol|numeric constant|string constant|'\)'|'\}'|input|'=')/, () => ({ title: '문법 오류가 있어요', body: 'R이 이해할 수 없는 곳이 있어요. 쉼표·괄호·따옴표가 빠지지 않았는지, 한글 따옴표(“ ”)를 쓰지 않았는지 확인하세요.' })],
  [/object '([^']+)' not found/, m => ({ title: '모르는 이름이에요', body: `'${m[1]}'이라는 이름을 아직 만든 적이 없어요. 철자와 대소문자가 맞는지, 쓰기 전에 <- 로 값을 넣었는지 확인하세요. 글자를 쓰려던 거라면 따옴표로 감싸세요.` })],
  [/could not find function "([^"]+)"/, m => ({ title: '모르는 함수예요', body: `'${m[1]}'이라는 함수가 없어요. 철자가 맞는지 확인하세요. 직접 만든 함수라면 부르기 전에 먼저 만들어야 해요.` })],
  [/non-numeric argument to binary operator/, () => ({ title: '글자는 계산할 수 없어요', body: '글자와 수를 계산하려 했어요. readline()으로 받은 값은 글자이니 as.numeric()으로 수로 바꾸세요.' })],
  [/missing value where TRUE\/FALSE needed/, () => ({ title: '조건의 값이 비었어요(NA)', body: '조건을 확인할 값이 NA(값 없음)예요. 수로 바꿀 수 없는 글자를 as.numeric()에 넣었거나, 없는 자리를 꺼냈는지 확인하세요.' })],
  [/argument is of length zero/, () => ({ title: '조건에 값이 없어요', body: 'if 조건에 들어간 값이 비어 있어요. 벡터의 없는 자리를 꺼냈거나 아직 값을 넣지 않았는지 확인하세요.' })],
  [/subscript out of bounds/, () => ({ title: '없는 자리를 찾았어요', body: 'R은 자리 번호를 1부터 세요. 값이 3개면 쓸 수 있는 번호는 1, 2, 3이에요.' })],
  [/argument "([^"]+)" is missing/, m => ({ title: '함수에 넘길 값이 모자라요', body: `함수를 부를 때 '${m[1]}'에 넣을 값을 빠뜨렸어요. 괄호 안에 값을 순서대로 모두 넣었는지 확인하세요.` })]
];

// C(picoc): 오류 문장 끝줄이 "file.c:줄:칸 메시지". 세미콜론이 빠지면 picoc 은 다음 줄을 가리킨다.
const c = [
  [/^KeyboardInterrupt/, () => ({ title: '실행을 멈췄어요', body: '중지 단추로 실행을 멈췄어요. 반복이 끝나지 않는다면 반복 조건이 언젠가 거짓(0)이 되는지 살펴보세요.' })],
  [/CL_UNSUPPORTED: (.*)/, m => ({ title: '한 줄씩 보기로는 볼 수 없는 코드예요', body: `${m[1]}은(는) 한 줄씩 보기가 아직 따라가지 못해요. ▶ 코드 실행은 그대로 쓸 수 있으니 실행 결과로 확인해 주세요.` })],
  [/index (-?\d+) out of range \(size (\d+)\)/, m => ({ title: '없는 칸을 찾았어요', body: `C 배열의 칸 번호는 0부터 크기보다 하나 작은 수까지예요. 크기가 ${m[2]}이면 0부터 ${m[2] - 1}까지 쓸 수 있는데 ${m[1]}번 칸을 찾았어요. 반복 조건의 <= 를 < 로 바꿔야 하는지, 글자 배열이 넉넉한지 확인하세요.` })],
  [/RuntimeError: stack overflow/, () => ({ title: '함수가 끝없이 불렸어요', body: '함수가 자기 자신을 계속 부르고 있어요. 멈추는 조건(더 부르지 않고 return 하는 경우)이 있는지 확인하세요.' })],
  [/RuntimeError: null pointer/, () => ({ title: '가리키는 곳이 없는 주소예요', body: '아직 아무 곳도 가리키지 않는 포인터를 썼어요. 주소를 쓰기 전에 &상자 나 배열을 넣었는지 확인하세요.' })],
  [/main\(\) is not defined/, () => ({ title: 'main이 없어요', body: 'C 프로그램은 int main() { … }에서 시작해요. main의 철자가 맞는지 확인하세요(예: mian이 아니라 main).' })],
  [/RuntimeError: (divide|remainder) by zero/, () => ({ title: '0으로 나눴어요', body: '어떤 수를 0으로 나누거나(/) 0으로 나눈 나머지(%)를 구할 수 없어요. 나누는 값이 0이 되지 않는지 확인하세요.' })],
  [/'([^']+)' is undefined/, m => ({ title: '모르는 이름이에요', body: `'${m[1]}'이라는 이름을 아직 만든 적이 없어요. 철자와 대소문자가 맞는지, 쓰기 전에 int ${m[1]};처럼 종류와 함께 만들었는지 확인하세요. printf가 모른다고 나오면 맨 위 #include <stdio.h>가 있는지 보세요.` })],
  [/identifier not expected here|';' expected/, () => ({ title: '세미콜론(;)이 빠졌어요', body: 'C는 문장 끝마다 세미콜론(;)을 찍어야 해요. 이 줄이나 바로 윗줄 끝에 ;가 빠졌는지 확인하세요.' })],
  [/'\}' expected|'\{' expected/, () => ({ title: '중괄호 짝이 안 맞아요', body: '여는 중괄호 { 와 닫는 중괄호 } 의 수가 달라요. if·for·함수마다 { 를 열었으면 } 로 닫았는지 세어 보세요.' })],
  [/non-pointer argument to scanf/, () => ({ title: 'scanf에 &가 빠졌어요', body: 'scanf는 값을 넣을 상자의 자리를 알아야 해요. 상자 이름 앞에 &를 붙이세요. 예: scanf("%d", &x);' })],
  [/comma expected|'\)' expected/, () => ({ title: '따옴표나 괄호가 닫히지 않았어요', body: '글자를 연 따옴표 " 를 닫지 않았거나, 괄호 ( ) 의 짝이 모자라요. 여러 값을 넘길 때는 쉼표(,)로 나눠요.' })],
  [/illegal character/, () => ({ title: '쓸 수 없는 글자가 있어요', body: '코드에 C가 모르는 글자가 들어 있어요. 한글 따옴표(“ ”)나 전각 기호를 썼다면 키보드의 곧은 따옴표 " 로 바꾸세요. 한글은 따옴표 안에서만 쓸 수 있어요.' })],
  [/can't assign (\w+) from/, m => ({ title: '상자 종류와 값이 안 맞아요', body: `${m[1]} 상자에는 그 종류의 값만 넣을 수 있어요. 수 상자(int·double)에 글자 "…"를 넣지 않았는지 확인하세요.` })],
  [/not enough arguments to '([^']+)'|too many arguments to '([^']+)'/, m => ({ title: '함수에 넘길 값이 모자라요', body: `'${m[1] || m[2]}' 함수를 부를 때 넘기는 값의 수가 만든 모양과 달라요. 괄호 안의 값 수를 함수를 만든 줄과 맞추세요.` })],
  [/'([^']+)' is already defined/, m => ({ title: '이미 있는 이름이에요', body: `'${m[1]}' 상자는 이미 만들었어요. 값을 바꾸려면 종류 없이 ${m[1]} = 새 값;처럼 쓰세요.` })]
];

const TABLES = { py, r, c };

export function explainError(lang, raw) {
  if (!raw) return null;
  if (lang === 'r') return explainR(String(raw).trim());
  if (lang === 'c') return explainC(String(raw).trim());
  if (lang !== 'py') return null;
  const text = String(raw).trim();
  const lines = text.split('\n');
  const last = lines[lines.length - 1].trim();
  for (const [re, make] of py) {
    const m = last.match(re);
    if (m) {
      const r = make(m);
      const lineNos = [...text.matchAll(/line (\d+)/g)];
      if (lineNos.length) r.title = `${lineNos[lineNos.length - 1][1]}번째 줄 · ${r.title}`;
      return { ...r, raw: text };
    }
  }
  return null;
}

function explainC(text) {
  const head = text.match(/file\.c:(\d+):\d+ /);
  for (const [re, make] of TABLES.c) {
    const m = text.match(re);
    if (m) {
      const out = make(m);
      if (head) out.title = `${head[1]}번째 줄 · ${out.title}`;
      return { ...out, raw: text };
    }
  }
  return null;
}

function explainR(text) {
  const head = text.match(/^line (\d+)(?: col \d+)?: /);
  for (const [re, make] of TABLES.r) {
    const m = text.match(re);
    if (m) {
      const out = make(m);
      if (head) out.title = `${head[1]}번째 줄 · ${out.title}`;
      return { ...out, raw: text };
    }
  }
  return null;
}
