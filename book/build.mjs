// 「코딩랩 교과서」 한 권 만들기: HTML·PDF·DOCX. 사용: node book/build.mjs <py|r|c|m> [함께 담을 폴더] [--no-docx]
// 사이트용은 site/book/<file>.* 와 site/book/art/, 폴더를 주면 한글 이름으로 거기에도 담는다. 끝나면 서가(site/book/index.html)를 다시 만든다.
import { mkdirSync, writeFileSync, copyFileSync, existsSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';
import { loadBook, inline, paint } from './parse.mjs';
import { python, tmp } from './run.mjs';
import { figure } from './figures.mjs';
import { BOOKS, SERIES, labLink } from './books.mjs';
import { writeShelf } from './shelf.mjs';
import qrcode from '../site/js/lib/qrcode.js';

const args = process.argv.slice(2), lang = args[0], extra = args.find((a, i) => i && !a.startsWith('--')), noDocx = args.includes('--no-docx');
const B = BOOKS[lang]; if (!B) throw new Error('언어를 주세요: py r c m');
const root = fileURLToPath(new URL('../', import.meta.url)), site = join(root, 'site/book'), artDir = join(root, 'book/art');
mkdirSync(join(site, 'art'), { recursive: true });
const book = await loadBook(lang);

// 삽화: PNG → 웹용 JPEG (PIL)
execFileSync(python, [join(root, 'book/art-web.py'), artDir, join(site, 'art'), lang]);
const artOf = id => existsSync(join(site, 'art', `${lang}-${id}.jpg`)) ? `${lang}-${id}.jpg` : null;
const chArt = c => artOf(c.no === '+' ? 'plus' : /^\d+$/.test(c.no) ? 'ch' + c.no.padStart(2, '0') : '_');

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inl = s => inline(s).map(x => x.b ? `<strong>${esc(x.b)}</strong>` : x.c ? `<code>${esc(x.c)}</code>` : esc(x.s)).join('');
export const label = c => /^\d+$/.test(c.no) ? (c.no === '0' ? '' : `${c.no}장`) : c.no === '+' ? '덤 장' : c.no === '⌕' ? '' : `부록 ${c.no}`;
const qr = text => { const q = qrcode(0, 'M'); q.addData(text); q.make(); return q.createSvgTag({ cellSize: 3, margin: 1, scalable: true }); };

let figNo = 0, chNo = '';
function code(b) {
  const lines = b.code.split('\n').map((l, i) => `<span class="ln${b.err && b.line === i + 1 ? ' bad' : ''}"><i>${i + 1}</i>${paint(l, lang).map(([k, x]) => k ? `<span class="${k}">${esc(x)}</span>` : esc(x)).join('') || ' '}</span>`).join('');
  const name = b.kind === 'show' ? `${B.langName} 모양` : b.kind === 'ans' ? '풀이' : `${B.langName} 코드`;
  return `<div class="run${b.kind === 'show' ? ' show' : ''}"><div class="cap"><b>${name}</b><button type="button" class="copy">복사</button></div><pre class="code">${lines}</pre>`
    + (b.stdin.length ? `<div class="res in"><b>입력</b><pre>${esc(b.stdin.join('\n'))}</pre></div>` : '')
    + (b.out ? `<div class="res"><b>결과</b><pre>${esc(b.out)}</pre></div>` : '')
    + (b.err ? `<div class="res bad"><b>오류</b><pre>${b.line ? b.line + '번째 줄\n' : ''}${esc(b.err)}</pre></div>` : '') + '</div>';
}
const BOX = { tip: ['💡', '알아 두면 좋아요'], warn: ['⚠', '잠깐!'], miss: ['✖', '자주 하는 실수'], cmp: ['↔', '다른 언어에서는'], math: ['∑', '수학과 함께'], lab: ['▶', '코딩랩에서 이어 하기'], key: ['★', '핵심 정리'], think: ['?', '먼저 생각해 보기'], read: ['☰', '한 줄씩 읽기'], why: ['◎', '왜 그럴까?'], try: ['✎', '바꿔 보기'] };
let q = 0;
const stars = n => n ? `<span class="lv" title="어려움 ${n}">${'★'.repeat(n)}${'☆'.repeat(3 - n)}</span>` : '';
const html = (b, c) => ({
  h2: () => `<h2>${inl(b.text)}</h2>`, h3: () => `<h3>${inl(b.text)}</h3>`, p: () => `<p>${inl(b.text)}</p>`,
  goal: () => `<div class="goal"><b>이 장에서 배우는 것</b><span>${inl(b.text)}</span></div>`,
  ul: () => `<ul>${b.items.map(x => `<li>${inl(x)}</li>`).join('')}</ul>`, ol: () => `<ol>${b.items.map(x => `<li>${inl(x)}</li>`).join('')}</ol>`,
  table: () => `<div class="tw"><table><thead><tr>${b.head.map(x => `<th>${inl(x)}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map(x => `<td>${inl(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`,
  code: () => code(b), fig: () => `<figure>${figure(b, B).svg}<figcaption><b>그림 ${chNo}-${++figNo}</b> ${esc(b.cap)}</figcaption></figure>`,
  box: () => {
    const [ic, name] = BOX[b.kind] || ['•', b.kind], title = b.title && b.title.trim() !== name ? `<span>${inl(b.title)}</span>` : ''; // 상자 이름과 같은 제목은 한 번만
    const lab = b.kind === 'lab' && c?.unit ? `<div class="qr">${qr(labLink(lang, c.unit))}<small>${esc(labLink(lang, c.unit).replace('https://', ''))}</small></div>` : '';
    return `<aside class="box ${b.kind}"><h4><i>${ic}</i><em>${name}</em>${title}</h4><div class="bx">${b.body.map(x => html(x, c)).join('')}</div>${lab}</aside>`;
  },
  q: () => `<div class="q"><p><b>${++q}</b><span>${stars(b.level)}${inl(b.text)}</span></p>${(b.ask || []).map(x => html(x, c)).join('')}<details><summary>풀이 보기</summary>${b.answer.map(x => html(x, c)).join('')}</details></div>`
})[b.t]();
function chapter(c) {
  q = 0; figNo = 0; chNo = /^\d+$/.test(c.no) ? c.no : c.no === '+' ? '덤' : c.no;
  const art = chArt(c), big = /^\d+$/.test(c.no) ? c.no.padStart(2, '0') : c.no === '+' ? '+' : c.no;
  const head = `<header class="open${art ? ' art' : ''}"${art ? ` style="--art:url('${artBase}${art}')"` : ''}><div class="ot"><span class="big">${esc(big)}</span><small>${esc(label(c) || '시작하며')}</small><h1>${esc(c.title)}</h1><p>${esc(c.sub)}</p></div></header>`;
  return `<section class="ch" id="${c.id}" data-label="${esc(label(c))} ${esc(c.title)}">${head}${c.body.map(b => html(b, c)).join('')}</section>`;
}
const ANS = { id: 'chAns', no: 'D', title: '연습문제 풀이', sub: '답은 하나가 아니에요. 결과가 같다면 다르게 써도 맞아요' };
const answers = () => `<section class="ch only-print" id="chAns" data-label="부록 D 연습문제 풀이"><header class="open"><div class="ot"><span class="big">D</span><small>부록 D</small><h1>${ANS.title}</h1><p>${ANS.sub}</p></div></header>${book.map(c => {
  const qs = c.body.filter(b => b.t === 'q'); return qs.length ? `<h2>${label(c)} ${esc(c.title)}</h2>${qs.map((b, i) => `<div class="a"><p><b>${i + 1}</b><span>${stars(b.level)}${inl(b.text)}</span></p>${[...(b.ask || []), ...b.answer].map(x => html(x, c)).join('')}</div>`).join('')}` : '';
}).join('')}</section>`;
// 찾아보기: 본문 문단의 **굵은 낱말** 가운데 「용어」만(장마다 처음 나온 것). 용어 = 코딩랩 사전에 있는 낱말이거나,
// 바로 뒤에 (영어)·이라고·라는·이란 이 붙어 뜻을 풀이한 낱말. 강조로만 굵게 쓴 말(「앞에」「이름표만」)은 뺀다. 쪽 번호는 PDF 에서 찾아 넣는다.
const dictWords = new Set((await import(pathToFileURL(join(root, 'site/js/dict', lang + '-terms.js')).href)).terms.flatMap(t => [t.k, ...(t.alias || [])]).map(w => String(w).replace(/\(.*?\)$/, '').trim()));
const DEF = /^\s*(\([^)]*\))?\s*(이?라고|이?라는|이?란\b|이란|란 )|^\s*\([A-Za-z][^)]*\)/;
const terms = new Map();
for (const c of book) {
  if (!/^\d+$|^\+$/.test(c.no)) continue;
  const seen = new Set(), texts = b => b.t === 'p' ? [b.text] : b.t === 'ul' || b.t === 'ol' ? b.items : [];
  const walk = list => list.forEach(b => {
    texts(b).forEach(line => { const xs = inline(line); xs.forEach((x, i) => {
      const t = x.b?.replace(/\(.*?\)$/, '').trim(), next = xs[i + 1]?.s || '';
      if (!t || t.length < 2 || t.length > 14 || /^\d/.test(t) || /[.!?,]/.test(t) || seen.has(t)) return;
      if (!dictWords.has(t) && !DEF.test(next)) return;
      seen.add(t); if (!terms.has(t)) terms.set(t, []); terms.get(t).push(c);
    }); });
    if (b.t === 'box') walk(b.body);
  });
  walk(c.body);
}
const sortedTerms = [...terms.keys()].sort((a, b) => a.localeCompare(b, 'ko'));
const indexPart = pagesOf => `<section class="ch idx" id="chIdx" data-label="찾아보기"><header class="open"><div class="ot"><span class="big">⌕</span><small>찾아보기</small><h1>찾아보기</h1><p>굵은 글씨로 처음 소개한 낱말이 나오는 곳</p></div></header><ul class="ix">${sortedTerms.map(t => `<li><span>${esc(t)}</span><em class="web">${terms.get(t).map(c => `<a href="#${c.id}">${label(c) || '0장'}</a>`).join(', ')}</em><em class="pr">${pagesOf?.[t]?.join(', ') ?? '000'}</em></li>`).join('')}</ul></section>`;
const parts = () => [...book, ANS, { id: 'chIdx', no: '⌕', title: '찾아보기', sub: '' }];
const toc = pages => `<nav class="toc" id="toc"><h1>차례</h1><ol>${parts().map(c => `<li class="${c.id === 'chAns' ? 'only-print' : ''}${/^[A-D⌕]$/.test(c.no) ? ' ap' : ''}"><a href="#${c.id}"><b>${label(c)}</b><span>${esc(c.title)}<small>${esc(c.sub)}</small></span><em>${pages?.[c.id] ?? ''}</em></a></li>`).join('')}</ol></nav>`;

let artBase = 'art/';
const CSS = readFileSync(join(root, 'book/book.css'), 'utf8').replace(/--main:[^;]+;--dark:[^;]+;--soft:[^;]+;/, `--main:${B.color.main};--dark:${B.color.dark};--soft:${B.color.soft};`);
const JS = `document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='size'){const on=document.body.classList.toggle('big');b.textContent=on?'글자 보통':'글자 크게';return}if(b.classList.contains('copy')){const t=[...b.closest('.run').querySelectorAll('.code .ln')].map(l=>[...l.childNodes].slice(1).map(n=>n.textContent).join('').trimEnd()).join('\\n');const ok=()=>{b.textContent='복사했어요';setTimeout(()=>b.textContent='복사',1500)};const old=()=>{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();const y=document.execCommand('copy');a.remove();y?ok():b.textContent='직접 골라 복사해 주세요'};if(navigator.clipboard)navigator.clipboard.writeText(t).then(ok,old);else old()}});`;
const cover = () => { const a = artOf('cover'); return `<header class="cover"${a ? ` style="--art:url('${artBase}${a}')"` : ''}><div class="cv"><div class="k">${SERIES} · ${B.no}</div><h1>${esc(B.title)}</h1><p>${esc(B.sub)}</p><div class="cl">CODING LAB · codinglab.mathmckay.kr</div></div></header>`; };
const page = ({ home, file, pages, ix }) => `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${B.title} | ${SERIES}</title><meta name="description" content="${esc(B.sub)} — 코딩랩 실습과 같은 순서로 읽는 ${B.langName} 교과서."><style>${CSS}</style></head>
<body class="lang-${lang}"><div class="bar"><a href="${home}">코딩랩에서 해 보기</a><a href="./">서가</a><a href="#toc">차례</a><a href="${file}.pdf" download="${B.name}.pdf">PDF</a>${noDocx ? '' : `<a href="${file}.docx" download="${B.name}.docx">워드</a>`}<button type="button" id="size">글자 크게</button></div>
${cover()}<main>${toc(pages)}${book.map(chapter).join('')}${answers()}${indexPart(ix)}</main><script>${JS}</script></body></html>`;

const browser = await chromium.launch({ channel: 'msedge' });
const view = await browser.newPage(), pdf = () => view.pdf({ preferCSSPageSize: true, printBackground: true, outline: true, tagged: true });
const sheets = buf => (buf.toString('latin1').match(/\/Type\s*\/Page\b(?!s)/g) || []).length;
const base = { home: 'https://codinglab.mathmckay.kr/#work', file: B.file };
// 인쇄판은 그림을 파일 경로로 읽는다
artBase = 'file:///' + join(site, 'art').replace(/\\/g, '/') + '/';
const mark = html => html.replace(/(<section class="ch[^"]*" id="(\w+)"[^>]*>)/g, '$1<span class="pmark">@@$2@@</span>');
const load = async html => { writeFileSync(join(tmp, 'print.html'), mark(html)); await view.goto('file:///' + join(tmp, 'print.html').replace(/\\/g, '/'), { waitUntil: 'load' }); };
await load(page(base));
// 차례 쪽 번호: 책을 한 번에 찍고, 장 머리의 숨은 표시(@@장id@@)를 PDF 에서 찾아 시작 쪽을 읽는다(차례 숫자가 바뀌면 다시)
const front = await view.addStyleTag({ content: '@page{margin:0!important}main{display:none!important}' }); writeFileSync(join(tmp, 'cover.pdf'), await pdf()); await front.evaluate(e => e.remove());
let pages = {}, body, at = 0;
for (let k = 0; k < 4; k++) {
  await load(page({ ...base, pages })); await view.addStyleTag({ content: '@media print{.cover{display:none}}' });
  body = await pdf(); writeFileSync(join(tmp, 'body.pdf'), body); at = sheets(body) + 2;
  const got = JSON.parse(execFileSync(python, [join(root, 'book/find-marks.py'), join(tmp, 'body.pdf')], { encoding: 'utf8' }));
  const miss = parts().filter(c => !got[c.id]).map(c => c.id); if (miss.length) throw new Error('장 표시를 못 찾음: ' + miss.join(' '));
  if (parts().every(c => got[c.id] === pages[c.id])) break;
  pages = got; if (k === 3) throw new Error('차례 쪽 번호가 자리 잡지 않음');
}
writeFileSync(join(tmp, 'body.pdf'), body);
// 찾아보기 쪽 번호: 낱말이 처음 소개된 장 안에서 찾는다(표지 1쪽 더함)
const ranges = Object.fromEntries(book.map((c, i) => [c.id, [pages[c.id], (pages[parts()[i + 1].id] || at) - 1]]));
writeFileSync(join(tmp, 'terms.json'), JSON.stringify(sortedTerms.map(t => ({ t, r: terms.get(t).map(c => ranges[c.id]) }))));
const found = JSON.parse(execFileSync(python, [join(root, 'book/find-terms.py'), join(tmp, 'body.pdf'), join(tmp, 'terms.json')], { encoding: 'utf8' }));
await load(page({ ...base, pages, ix: found })); await view.addStyleTag({ content: '@media print{.cover{display:none}}' });
body = await pdf(); if (sheets(body) !== at - 2) throw new Error(`찾아보기를 채운 뒤 쪽 수가 바뀜: ${sheets(body)} ≠ ${at - 2}`);
writeFileSync(join(tmp, 'body.pdf'), body);
// 머리글(쪽마다 장 이름) + 쪽 번호
const heads = parts().map(c => [pages[c.id], `${label(c)} ${c.title}`.trim()]);
writeFileSync(join(tmp, 'heads.json'), JSON.stringify({ title: B.title, heads, color: B.color.main }));
execFileSync(python, [join(root, 'book/finish-pdf.py'), join(tmp, 'body.pdf'), join(tmp, 'cover.pdf'), join(site, B.file + '.pdf'), join(tmp, 'heads.json')]);
artBase = 'art/';
writeFileSync(join(site, B.file + '.html'), page({ home: '/#work', file: B.file, ix: found }));

let docxNote = '워드판 안 만듦';
if (!noDocx) {
  const { writeDocx } = await import('./docx.mjs');
  const shot = await browser.newPage({ deviceScaleFactor: 2.5 }), png = new Map();
  const each = list => list.flatMap(b => b.t === 'fig' ? [b] : b.body ? each(b.body) : b.answer ? each([...(b.ask || []), ...b.answer]) : []);
  for (const f of book.flatMap(c => each(c.body))) { const g = figure(f, B); await shot.setContent(`<body style="margin:0;background:#fff">${g.svg}`); png.set(f, { data: await shot.locator('svg').screenshot(), w: g.w, h: g.h }); }
  const qrs = new Map(); for (const c of book.filter(c => c.unit)) { await shot.setContent(`<body style="margin:0;background:#fff"><div style="width:160px">${qr(labLink(lang, c.unit))}</div>`); qrs.set(c.unit, await shot.locator('div').screenshot()); }
  await shot.setViewportSize({ width: 794, height: 1123 }); artBase = 'file:///' + join(site, 'art').replace(/\\/g, '/') + '/';
  writeFileSync(join(tmp, 'cover.html'), page(base)); await shot.goto('file:///' + join(tmp, 'cover.html').replace(/\\/g, '/'), { waitUntil: 'load' });
  await shot.addStyleTag({ content: '.bar,main{display:none}.cover{height:1123px!important}' });
  const coverPng = await shot.locator('.cover').screenshot({ type: 'jpeg', quality: 85 }); artBase = 'art/';
  const arts = new Map(book.map(c => [c, chArt(c)]).filter(([, a]) => a).map(([c, a]) => [c, readFileSync(join(site, 'art', a))]));
  await writeDocx(join(site, B.file + '.docx'), { book, B, png, qrs, arts, cover: coverPng, label, pages, lang });
  docxNote = execFileSync('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', join(root, 'book/finish-docx.ps1'), join(site, B.file + '.docx'), ...(process.env.WORD_PDF ? [process.env.WORD_PDF] : [])], { encoding: 'utf8' }).trim();
}
await browser.close();

if (extra) {
  mkdirSync(join(extra, 'art'), { recursive: true });
  writeFileSync(join(extra, B.name + '.html'), page({ home: base.home, file: encodeURIComponent(B.name), ix: found }));
  for (const x of ['pdf', ...(noDocx ? [] : ['docx'])]) copyFileSync(join(site, `${B.file}.${x}`), join(extra, `${B.name}.${x}`));
  execFileSync(python, [join(root, 'book/art-web.py'), artDir, join(extra, 'art'), lang]);
}
writeShelf(site);
console.log(`${B.title}: ${at - 1}쪽 (표지 포함), 그림 ${book.reduce((a, c) => a + JSON.stringify(c.body).split('"t":"fig"').length - 1, 0)}장, 연습문제 ${book.reduce((a, c) => a + c.body.filter(b => b.t === 'q').length, 0)}개, 찾아보기 ${sortedTerms.length}낱말 · ${docxNote}`);
