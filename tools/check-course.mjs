// 과정 파일 하나 확인: 형식 검사(checkCourse) + 모든 모범 답안을 진짜 실행기로 돌려 검사 사례와 맞춰 본다(smoke 와 같은 규칙).
// 사용: node tools/check-course.mjs <과정 파일, 예: py-math> [--port 5189]   (MATLAB 과정은 형식만)
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';

const args = process.argv.slice(2), name = args[0];
if (!name) throw new Error('과정 파일 이름을 주세요(예: py-math)');
const port = Number(args[args.indexOf('--port') + 1]) || 5189;
const exe = process.env.LOCALAPPDATA + '/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-win64/chrome-headless-shell.exe';
const server = await startServer(port), browser = await chromium.launch({ executablePath: exe });
try {
  const page = await browser.newPage();
  await page.goto(`http://127.0.0.1:${port}/index.html`, { waitUntil: 'load' });
  const res = await page.evaluate(async name => {
    const { checkCourse } = await import('./js/course-check.js'), { compareOutput } = await import('./js/grade.js');
    const course = (await import(`./js/courses/${name}.js`)).default, bad = checkCourse(course);
    const RT = { py: ['python', 'createPythonRunner'], r: ['r', 'createRRunner'], c: ['c', 'createCRunner'] }[course.lang];
    if (!RT || course.selfCheck) return { n: course.lessons.length, ran: false, bad };
    const runner = (await import(`./js/runtime/${RT[0]}.js`))[RT[1]]();
    for (const l of course.lessons) for (const c of l.cases) {
      const r = await runner.run(l.solution, c.stdin);
      if (!r.ok || !compareOutput(c.expected, r.stdout).pass) bad.push(l.id + ' 정답 → ' + JSON.stringify(r.ok ? r.stdout : r.error).slice(0, 300));
      if (l.kind === 'read' || l.kind === 'follow') { const s = await runner.run(l.starter, c.stdin); if (!compareOutput(c.expected, s.stdout).pass) bad.push(l.id + ' starter 결과가 정답과 다름'); }
      if (l.kind === 'change' && c === l.cases[0]) { const s = await runner.run(l.starter, c.stdin); if (s.ok && compareOutput(c.expected, s.stdout).pass) bad.push(l.id + ' 고치기 전 코드가 이미 정답'); }
    }
    return { n: course.lessons.length, ran: true, bad };
  }, name);
  console.log(`실습 ${res.n}개 · 실행 확인 ${res.ran ? '함' : '안 함(형식만)'}`);
  if (res.bad.length) { console.log(`✘ 문제 ${res.bad.length}개`); for (const b of res.bad) console.log('  - ' + b); process.exitCode = 1; }
  else console.log('✔ 모두 맞음');
} finally { await browser.close(); server.close(); }
