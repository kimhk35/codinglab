// 오류 콕 짚기(Q-3 ①) 시험 자료 모으기: 사전 오류 칸·줄 찾기 퀴즈의 틀린 코드를 진짜 실행기로 돌려
// 진짜 오류 원문을 tests/fixtures/errors-<언어>.json 에 적는다. 사용: node tools/collect-errors.mjs [py r c] [--port 5195]
import fs from 'fs';
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';

const args = process.argv.slice(2), port = Number(args[args.indexOf('--port') + 1]) || 5195;
const langs = args.filter(a => ['py', 'r', 'c'].includes(a)); if (!langs.length) langs.push('py', 'r', 'c');
const exe = process.env.LOCALAPPDATA + '/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-win64/chrome-headless-shell.exe';
const server = await startServer(port), base = `http://127.0.0.1:${port}/`;
const browser = await chromium.launch({ executablePath: exe });
fs.mkdirSync(new URL('../tests/fixtures/', import.meta.url), { recursive: true });
try {
  const page = await browser.newPage();
  await page.goto(base + 'index.html?notour', { waitUntil: 'load' });
  for (const lang of langs) {
    const list = await page.evaluate(async lang => {
      const RT = { py: ['python', 'createPythonRunner'], r: ['r', 'createRRunner'], c: ['c', 'createCRunner'] };
      const { wrapCode, fixedCode } = await import('./js/quiz-check.js');
      const { loadDict } = await import('./js/dict/index.js');
      const quiz = (await import(`./js/quizzes/${lang}.js`)).default;
      const mod = await import(`./js/runtime/${RT[lang][0]}.js`), runner = mod[RT[lang][1]]();
      const items = [];
      for (const e of (await loadDict(lang)).errors) if (!e.norun) items.push({ id: 'dict/' + e.id, bad: e.bad, good: e.good, out: e.out, stdin: e.stdin || [] });
      for (const [u, qs] of Object.entries(quiz)) qs.forEach((q, i) => { if (q.k === 'line') items.push({ id: `quiz/${u}-${i + 1}`, bad: q.code, good: fixedCode(q), stdin: q.stdin || [], badLine: q.bad }); });
      const out = [];
      for (const it of items) {
        const code = wrapCode(lang, it.bad), r = await runner.run(code, it.stdin);
        if (r.ok) continue;
        out.push({ ...it, code, goodCode: wrapCode(lang, it.good), shift: code === it.bad ? 0 : 5, raw: String(r.error) });
      }
      return out;
    }, lang);
    fs.writeFileSync(new URL(`../tests/fixtures/errors-${lang}.json`, import.meta.url), JSON.stringify(list, null, 1));
    console.log(`${lang}: 오류 ${list.length}개 모음`);
  }
} finally { await browser.close(); server.close(); }
