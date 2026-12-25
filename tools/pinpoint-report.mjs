// 오류 콕 짚기 적중 보고(실행기 없이): 모은 오류마다 pinpoint 결과와, 고친 코드가 사전·퀴즈의 고친 코드와 같은지.
// 사용: node tools/pinpoint-report.mjs [언어] [--all]
import fs from 'fs';
import { pinpoint, applyFix } from '../site/js/pinpoint.js';
const args = process.argv.slice(2), langs = args.filter(a => ['py', 'r', 'c'].includes(a)); if (!langs.length) langs.push('py', 'r', 'c');
const norm = s => s.split('\n').map(l => l.trimEnd()).filter(l => l.trim()).join('\n');
for (const lang of langs) {
  const list = JSON.parse(fs.readFileSync(new URL(`../tests/fixtures/errors-${lang}.json`, import.meta.url)));
  let hit = 0, fixN = 0, same = 0; const rows = [];
  for (const it of list) {
    const p = pinpoint(lang, it.code, it.raw);
    if (!p) { rows.push(`  ·  ${it.id}  (그대로) ${it.raw.trim().split('\n').pop().slice(0, 70)}`); continue; }
    hit++;
    let mark = '○';
    if (p.fix) { fixN++; const f = applyFix(it.code, p.fix); if (norm(f) === norm(it.goodCode)) { same++; mark = '◎'; } else mark = '△'; }
    rows.push(`  ${mark}  ${it.id}  ${p.line}줄 ${p.title}${mark === '△' ? '\n        → ' + (p.fix.text ?? '(지움)').split('\n').join(' ⏎ ') : ''}`);
  }
  console.log(`${lang}: 오류 ${list.length} · 짚음 ${hit} · 고친 줄 ${fixN} · 사전과 같음 ${same}`);
  if (args.includes('--all')) console.log(rows.join('\n'));
}
