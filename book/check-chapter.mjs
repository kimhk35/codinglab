// 원고 한 장(또는 몇 장)만 읽어 코드를 진짜 돌리고, 그림을 그려 보고, 짜임 수를 센다(책 전체를 만들지 않음).
// 사용: node book/check-chapter.mjs <py|r|c|m> <원고.md> [원고.md ...]
// 틀린 코드·모르는 그림·빠진 짜임이 있으면 이유를 적고 1로 끝난다.
import { resolve } from 'node:path';
import { loadBook } from './parse.mjs';
import { figure } from './figures.mjs';
import { BOOKS } from './books.mjs';

const [lang, ...files] = process.argv.slice(2);
const B = BOOKS[lang];
// 「자세하게」(2026-12-26): 먼저 생각해 보기·한 줄씩 읽기·왜 그럴까·바꿔 보기 상자를 요구하는 책
const DETAIL = ['py', 'r', 'c', 'm'];
if (!B || !files.length) { console.error('사용: node book/check-chapter.mjs <py|r|c|m> <원고.md> ...'); process.exit(2); }

let chapters;
try { chapters = await loadBook(lang, { files: files.map(f => resolve(f)) }); }
catch (e) { console.error('✘ ' + e.message); process.exit(1); }

let bad = 0;
const walk = (list, fn) => list.forEach(b => { fn(b); if (b.t === 'box') walk(b.body, fn); if (b.t === 'q') walk([...(b.ask || []), ...b.answer], fn); });
for (const c of chapters) {
  const n = { h2: 0, code: 0, fig: 0, q: 0, box: {}, lv: [0, 0, 0, 0], words: 0 };
  const probs = [];
  walk(c.body, b => {
    if (b.t === 'h2') n.h2++;
    if (b.t === 'code' && b.kind !== 'ans') n.code++;
    if (b.t === 'fig') { n.fig++; try { figure(b, B); } catch (e) { probs.push(`그림 「!${b.kind} ${b.body.slice(0, 30)}」: ${e.message}`); } }
    if (b.t === 'box') n.box[b.kind] = (n.box[b.kind] || 0) + 1;
    if (b.t === 'q') { n.q++; n.lv[b.level]++; if (!b.answer.length) probs.push(`연습문제에 풀이가 없음: ${b.text.slice(0, 30)}`); }
    if (b.t === 'p') n.words += b.text.length;
  });
  if (/^\d+$/.test(c.no) && c.no !== '0') {
    if (n.code < 8) probs.push(`예제 코드가 ${n.code}개(8개 이상)`);
    if (n.fig < 4) probs.push(`그림이 ${n.fig}개(4개 이상)`);
    if (n.q !== 10) probs.push(`연습문제가 ${n.q}개(10개)`);
    if (n.lv[1] !== 4 || n.lv[2] !== 4 || n.lv[3] !== 2) probs.push(`어려움 ★${n.lv[1]} ★★${n.lv[2]} ★★★${n.lv[3]} (4·4·2)`);
    for (const k of ['miss', 'cmp', 'math', 'key', 'lab']) if (!n.box[k]) probs.push(`상자 :::${k} 없음`);
    if (DETAIL.includes(lang)) for (const [k, min] of [['think', 3], ['read', 4], ['why', 2], ['try', 3]]) if ((n.box[k] || 0) < min) probs.push(`상자 :::${k} ${n.box[k] || 0}개(${min}개 이상)`);
  }
  bad += probs.length;
  console.log(`${probs.length ? '✘' : '✔'} ${c.no}장 ${c.title} — 절 ${n.h2}, 코드 ${n.code}, 그림 ${n.fig}, 연습 ${n.q}(★${n.lv[1]} ★★${n.lv[2]} ★★★${n.lv[3]}), 상자 ${Object.entries(n.box).map(([k, v]) => k + v).join(' ')}, 글 ${n.words}자`);
  probs.forEach(p => console.log('   - ' + p));
}
console.log(bad ? `\n고칠 곳 ${bad}개` : '\n모두 통과(코드는 모두 진짜로 돌았어요)');
process.exit(bad ? 1 : 0);
