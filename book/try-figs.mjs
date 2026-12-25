// 그림 종류 모두 한 장에 그려 사진: node book/try-figs.mjs 사진.png
import { chromium } from 'playwright-core';
import { figure } from './figures.mjs';
import { BOOKS } from './books.mjs';
const F = [
  ['py', 'boxes', 'bread=2000 milk=1500 *total=3500'], ['py', 'boxes', 'total=0 > total=1 > *total=3'],
  ['py', 'list', 'scores: 80, 95, *70'], ['py', 'list', 'a: 5, 2, 4, 1 > 2, 4, 1, *5 > *1, *2, *4, *5'],
  ['m', 'grid', 'A: 1 2 3 / 4 5 *6 / 7 8 9'], ['c', 'grid', '1 0 1 / 0 0 *1'],
  ['py', 'dict', '지민=1234, 민수=*5678'], ['c', 'struct', 'p: name="민수", age=14, *score=95'], ['m', 'list', 'v: 3, *7, 1'],
  ['py', 'if', 'score >= 60 | 통과 | 다시 도전!'], ['py', 'loop', 'i <= 3 인가요? | 출력하고 i 늘리기 | 끝'],
  ['py', 'func', '4, 3 | area | 12'], ['c', 'memory', 'a=42@1000 b=7@1004 c=?@1008 p=&a@100C'],
  ['r', 'compare', '사과, 배, 귤, 감'], ['r', 'bars', '국어=80 수학=95 *과학=70 영어=88'], ['m', 'line', '1 4 9 16 25 36']
];
const html = F.map(([l, k, b]) => `<div style="display:inline-block;vertical-align:top;margin:10px;padding:12px;background:#fff;border:1px solid #ddd;border-radius:8px"><div style="font:12px Consolas;color:#888">${l} ${k}</div>${figure({ kind: k, body: b, cap: k }, BOOKS[l]).svg}</div>`).join('');
const br = await chromium.launch({ channel: 'msedge' }), p = await br.newPage({ viewport: { width: 1400, height: 900 } });
await p.setContent(`<body style="background:#f3f1ec;margin:0;padding:10px">${html}</body>`);
await p.screenshot({ path: process.argv[2], fullPage: true }); await br.close();
