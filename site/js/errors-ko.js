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

export function explainError(lang, raw) {
  if (lang !== 'py' || !raw) return null;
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
