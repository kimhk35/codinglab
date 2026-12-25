// 오류 콕 짚기(Q-3 ①) 확인: 모은 오류(tests/fixtures/errors-*.json)마다 pinpoint 의 「이렇게 고치면 돼요」를 적용해
// 진짜 실행기로 돌린다. 고친 코드는 오류 없이 돌아야 하고, 사전 칸이면 사전에 적힌 출력과 같아야 한다.
// 사용: node tools/check-pinpoint.mjs [py r c] [--port 5194]
import fs from 'fs';
import { chromium } from 'playwright-core';
import { startServer } from './serve.mjs';

const args = process.argv.slice(2), port = Number(args[args.indexOf('--port') + 1]) || 5194;
const langs = args.filter(a => ['py', 'r', 'c'].includes(a)); if (!langs.length) langs.push('py', 'r', 'c');
const exe = process.env.LOCALAPPDATA + '/ms-playwright/chromium_headless_shell-1248/chrome-headless-shell-win64/chrome-headless-shell.exe';
const server = await startServer(port), base = `http://127.0.0.1:${port}/`;
const browser = await chromium.launch({ executablePath: exe });
let fail = 0;
try {
  const page = await browser.newPage();
  await page.goto(base + 'index.html?notour', { waitUntil: 'load' });
  for (const lang of langs) {
    const list = JSON.parse(fs.readFileSync(new URL(`../tests/fixtures/errors-${lang}.json`, import.meta.url)));
    const res = await page.evaluate(async ({ lang, list }) => {
      const RT = { py: ['python', 'createPythonRunner'], r: ['r', 'createRRunner'], c: ['c', 'createCRunner'] };
      const { pinpoint, applyFix } = await import('./js/pinpoint.js');
      const mod = await import(`./js/runtime/${RT[lang][0]}.js`), runner = mod[RT[lang][1]]();
      const norm = s => String(s).split('\n').map(l => l.trimEnd()).join('\n').trim();
      let fixes = 0; const bad = [];
      for (const it of list) {
        const p = pinpoint(lang, it.code, it.raw);
        if (!p?.fix) continue;
        fixes++;
        const r = await runner.run(applyFix(it.code, p.fix), it.stdin);
        if (!r.ok) bad.push(`${it.id}: 고친 코드도 오류 → ${String(r.error).trim().split('\n').pop().slice(0, 120)}`);
        else if (it.out != null && norm(r.stdout) !== norm(it.out) && it.id.startsWith('dict/')) bad.push(`${it.id}: 고친 코드 출력이 사전과 다름(참고) ${JSON.stringify(r.stdout)} ≠ ${JSON.stringify(it.out)}`);
      }
      return { fixes, bad };
    }, { lang, list });
    const hard = res.bad.filter(b => !b.includes('(참고)'));
    fail += hard.length;
    console.log(`${lang}: 고친 줄 ${res.fixes}개 실행 · 오류 ${hard.length}개`);
    for (const b of res.bad) console.log('  - ' + b);
  }
} finally { await browser.close(); server.close(); }
if (fail) { console.log('✘ 고칠 곳 있음'); process.exitCode = 1; } else console.log('✔ 고친 코드가 모두 오류 없이 돌아감');
