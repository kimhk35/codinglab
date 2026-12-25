// 시안 HTML 탭마다 사진. 사용: node tools/shot-mock.mjs 파일 폴더
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const [file, out] = process.argv.slice(2); mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: 'msedge' }), p = await b.newPage({ viewport: { width: 1240, height: 900 } });
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(pathToFileURL(file).href);
const tabs = await p.$$eval('#tabs button', bs => bs.map(b => b.dataset.s));
for (const t of tabs) { await p.click(`#tabs button[data-s="${t}"]`); await p.locator('#stage').screenshot({ path: `${out}/${t}.png` }); }
console.log('탭', tabs.length, '오류', errs.length, errs.join('|')); await b.close();
