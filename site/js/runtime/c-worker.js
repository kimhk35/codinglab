// C 일꾼(picoc): 화면과 따로 C 코드를 실행한다. 실행할 때마다 새 picoc 을 만들어 메모리가 섞이지 않게 한다.
import { picoc } from '../../vendor/picoc/picoc.mjs';

const MAX_LINES = 5000;

function runOnce(code, stdin) {
  return new Promise(resolve => {
    const bytes = new TextEncoder().encode(stdin.length ? stdin.join('\n') + '\n' : '');
    // 출력은 한 바이트씩 받는다(줄 단위로 받으면 줄바꿈 없이 끝난 마지막 출력이 사라진다)
    let k = 0, outBytes = [], nl = 0, cut = false, status = 0, crash = null;
    const putByte = b => { if (cut || b == null) return; if (b === 10 && ++nl >= MAX_LINES) cut = true; outBytes.push(b); };
    const pc = picoc({
      stdin: () => (k < bytes.length ? bytes[k++] : null),
      stdout: putByte,
      print: s => { for (const b of new TextEncoder().encode(s + '\n')) putByte(b); },
      printErr: s => { const m = /RuntimeError: ([^,\n]+)/.exec(s); if (m && !crash) crash = m[1]; },
      quit: (st, e) => { status = st; throw e; },
      noExitRuntime: true
    });
    pc.onRuntimeInitialized = () => {
      try { pc.runc(code); } catch (e) { if (!(e && typeof e.status === 'number') && !crash) crash = String(e?.message || e); }
      // C 라이브러리는 줄바꿈 전까지 출력을 모아 둔다. 표시 글자(\x01)를 찍는 작은 프로그램을 한 번 더 돌려
      // 남은 출력을 밀어낸 뒤, 표시는 떼어 낸다.
      const before = outBytes.length;
      try { cut = false; pc.runc('#include <stdio.h>\nint main() { printf("\\x01\\n"); return 0; }'); } catch { /* 무시 */ }
      const mark = outBytes.lastIndexOf(1);
      if (mark >= 0 && mark >= before - 4096) outBytes.splice(mark, outBytes.length - mark); else outBytes.length = before;
      const text = new TextDecoder().decode(new Uint8Array(outBytes));
      const lines = text.split('\n'); if (lines[lines.length - 1] === '') lines.pop();
      resolve({ lines, endsNl: text.endsWith('\n') || !text, status, cut, crash });
    };
  });
}

postMessage({ type: 'ready' });

onmessage = async ({ data }) => {
  if (data.type !== 'run') return;
  const { lines, endsNl, cut, crash } = await runOnce(data.code, data.stdin);
  // picoc 오류: 끝 세 줄이 "코드 줄 / ^ 표시 / file.c:줄:칸 메시지"
  let error = null, out = lines, tail = endsNl;
  const at = lines.findIndex(l => /^file\.c:\d+:\d+ /.test(l));
  if (at >= 0) { error = lines.slice(Math.max(0, at - 2), at + 1).join('\n'); out = lines.slice(0, Math.max(0, at - 2)); tail = true; }
  else if (crash) error = 'RuntimeError: ' + crash; // 0으로 나누기 같은 실행 중 사고(줄 번호는 알 수 없음)
  else if (lines[lines.length - 1] === 'main() is not defined') { error = lines.pop(); out = lines; tail = true; }
  let stdout = out.length ? out.join('\n') + (tail ? '\n' : '') : '';
  if (cut) stdout += '… (출력이 너무 많아 앞의 ' + MAX_LINES + '줄만 보여 줘요)\n';
  postMessage({ type: 'done', ok: !error, stdout, error });
};
