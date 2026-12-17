// 책 『처음 만나는 파이썬』 만들기: HTML·PDF·DOCX. 사용: node book/build.mjs [함께 담을 폴더]
// 사이트용은 site/book/ 에, 폴더를 주면 한글 이름으로 거기에도 담는다.
import { mkdirSync, writeFileSync, copyFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { loadBook, inline, paint, python, tmp } from './parse.mjs';
import { figure, coverArt } from './figures.mjs';
import { writeDocx } from './docx.mjs';

const TITLE = '처음 만나는 파이썬', SUB = '코딩랩과 함께, 한 줄씩 천천히', NAME = '처음 만나는 파이썬';
const root = fileURLToPath(new URL('../', import.meta.url)), site = join(root, 'site/book'), extra = process.argv[2];
const book = loadBook();
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inl = s => inline(s).map(x => x.b ? `<strong>${esc(x.b)}</strong>` : x.c ? `<code>${esc(x.c)}</code>` : esc(x.s)).join('');
const label = c => /^\d+$/.test(c.no) && c.no !== '0' ? `${c.no}장` : '';

function code(b) {
  const lines = b.code.split('\n').map((l, i) => `<span class="ln${b.err && b.line === i + 1 ? ' bad' : ''}"><i>${i + 1}</i>${paint(l).map(([k, x]) => k ? `<span class="${k}">${esc(x)}</span>` : esc(x)).join('') || ' '}</span>`).join('');
  return `<div class="run"><div class="cap"><b>코드</b><button type="button" class="copy">복사</button></div><pre class="code">${lines}</pre>`
    + (b.stdin.length ? `<div class="res in"><b>입력칸</b><pre>${esc(b.stdin.join('\n'))}</pre></div>` : '')
    + (b.out ? `<div class="res"><b>결과</b><pre>${esc(b.out)}</pre></div>` : '')
    + (b.err ? `<div class="res bad"><b>오류</b><pre>${b.line}번째 줄\n${esc(b.err)}</pre></div>` : '') + '</div>';
}
const BOX = { tip: '알아 두면 좋아요', warn: '잠깐!', miss: '자주 하는 실수' };
let q = 0;
const html = b => ({
  h2: () => `<h2>${inl(b.text)}</h2>`, p: () => `<p>${inl(b.text)}</p>`, goal: () => `<p class="goal"><b>이 장을 마치면</b> ${inl(b.text)}</p>`,
  ul: () => `<ul>${b.items.map(x => `<li>${inl(x)}</li>`).join('')}</ul>`, ol: () => `<ol>${b.items.map(x => `<li>${inl(x)}</li>`).join('')}</ol>`,
  table: () => `<div class="tw"><table><thead><tr>${b.head.map(x => `<th>${inl(x)}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map(x => `<td>${inl(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`,
  code: () => code(b), fig: () => `<figure>${figure(b).svg}<figcaption>${esc(b.cap)}</figcaption></figure>`,
  box: () => `<aside class="box ${b.kind}"><h3>${b.kind === 'miss' ? BOX.miss : `<small>${BOX[b.kind]}</small>${inl(b.title)}`}</h3>${b.body.map(html).join('')}</aside>`,
  q: () => `<div class="q"><p><b>${++q}</b><span>${inl(b.text)}</span></p><details><summary>답 보기</summary>${b.answer.map(html).join('')}</details></div>`
})[b.t]();
const chapter = c => { q = 0; return `<section class="ch" id="${c.id}"><header class="open"><span>${label(c)}</span><h1>${esc(c.title)}</h1><p>${esc(c.sub)}</p></header>${c.body.map(html).join('')}</section>`; };
const answers = () => `<section class="ch only-print" id="chC"><header class="open"><span></span><h1>부록 3</h1><p>스스로 해 보기의 답</p></header><p>답은 하나가 아니에요. 결과가 같다면 다르게 써도 맞아요.</p>${book.map(c => {
  const qs = c.body.filter(b => b.t === 'q'); return qs.length ? `<h2>${label(c)} ${esc(c.title)}</h2>${qs.map((b, i) => `<div class="a"><p><b>${i + 1}</b><span>${inl(b.text)}</span></p>${b.answer.map(html).join('')}</div>`).join('')}` : '';
}).join('')}</section>`;
const toc = pages => `<nav class="toc" id="toc"><h1>차례</h1><ol>${[...book, { id: 'chC', no: 'C', title: '부록 3', sub: '스스로 해 보기의 답', print: 1 }].map(c => `<li${c.print ? ' class="only-print"' : ''}><a href="#${c.id}"><b>${label(c)}</b><span>${esc(c.title)}<small>${esc(c.sub)}</small></span><em>${pages?.[c.id] ?? ''}</em></a></li>`).join('')}</ol></nav>`;

const CSS = `
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:74px;font-size:18px}
body{margin:0;background:#e9eef5;color:#22344a;font-family:"Malgun Gothic","Apple SD Gothic Neo","Noto Sans KR",sans-serif;line-height:1.85;word-break:keep-all;overflow-wrap:break-word}
body.big{font-size:1.16em}a{color:#1c5aa8}
.bar{position:sticky;top:0;z-index:5;display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap;padding:11px 16px;background:linear-gradient(#1b3a6e,#142e59);border-bottom:5px solid #0b1f40;font-size:15px}
.bar a,.bar button{font:inherit;font-weight:700;color:#172f50;text-decoration:none;border:0;border-radius:9px;padding:6px 14px;background:linear-gradient(#fff,#e1e9f0);box-shadow:0 4px 0 #7f95a8;cursor:pointer}
.bar a:first-child{background:linear-gradient(#ffd09b,#ffb45f);box-shadow:0 4px 0 #b86d1c;color:#2b1c08}.bar a:active,.bar button:active{transform:translateY(3px);box-shadow:0 1px 0 #7f95a8}
.cover{background:linear-gradient(#204782,#102447);color:#fff;text-align:center;padding:80px 20px 90px}.cover .k{color:#ffc67c;font-weight:700;letter-spacing:.08em}.cover h1{font-size:clamp(38px,7vw,68px);line-height:1.25;margin:10px 0 8px}.cover p{font-size:21px;margin:0;color:#d6e3f5}.cover svg{width:min(540px,92%);height:auto;margin:34px auto 0;display:block}
main{max-width:860px;margin:0 auto;padding:0 16px 90px}
.toc,.ch{background:#fff;border-radius:18px;box-shadow:0 10px 0 #c3d0de,0 24px 34px #1f3a5f22;padding:38px 46px;margin:38px 0}
.toc h1{margin:0 0 12px;font-size:30px;color:#142e59}.toc ol{list-style:none;margin:0;padding:0}.toc a{display:flex;gap:14px;align-items:baseline;padding:11px 4px;border-bottom:1px solid #e0e7ef;text-decoration:none;color:#142e59;font-weight:700}.toc a:hover{background:#fff4e3}.toc b{width:3.1em;color:#b35f12;flex:none}.toc span{flex:1}.toc small{display:block;font-weight:400;color:#5b6c80;font-size:.83em;line-height:1.5}.toc em{font-style:normal}
.open{margin:-38px -46px 30px;padding:34px 46px 28px;border-radius:18px 18px 0 0;background:linear-gradient(#204782,#142e59);color:#fff;border-bottom:8px solid #ffab4d}.open span{display:inline-block;color:#ffc67c;font-weight:800;font-size:20px}.open h1{margin:2px 0 4px;font-size:34px;line-height:1.35}.open p{margin:0;color:#d6e3f5}
h2{font-size:25px;line-height:1.45;color:#142e59;margin:50px 0 12px;padding-left:14px;border-left:8px solid #ffab4d}
.goal{background:#fff4e3;border-radius:12px;padding:13px 18px;margin:0 0 26px}.goal b{color:#b35f12;margin-right:8px}
p{margin:13px 0}li{margin:5px 0}code{font-family:Consolas,"D2Coding",monospace;font-size:.95em;background:#e9eff7;color:#1b3f78;border-radius:5px;padding:2px 6px;word-break:normal}
.run{margin:20px 0;border-radius:13px;overflow:hidden;box-shadow:0 7px 0 #b9c9d7}.cap{display:flex;justify-content:space-between;align-items:center;background:#0f1f2e;color:#9db5cc;padding:6px 16px;font-size:14px}.copy{font:inherit;color:#dce8f7;background:#2a4258;border:0;border-radius:6px;padding:3px 12px;cursor:pointer}
pre{margin:0;font-family:Consolas,"D2Coding","Malgun Gothic",monospace;font-size:17px;line-height:1.75;white-space:pre-wrap;word-break:normal}
.code{background:#182a3b;color:#e8f0f7;padding:12px 16px 14px 0}.ln{display:block;padding-left:56px;text-indent:-56px}.ln i{display:inline-block;width:56px;padding-right:18px;text-align:right;text-indent:0;color:#7189a0;font-style:normal;user-select:none}.ln.bad{background:#6b2d2d}
.str{color:#a8dfa0}.num{color:#ffc98a}.kw{color:#8ec5ff;font-weight:700}.fn{color:#ffe08a}.com{color:#8ba0b3}
.res{display:flex;background:#f3f7ec;border-top:1px solid #d5e0c5}.res b{flex:none;width:76px;padding:10px 0 10px 16px;font-size:14px;color:#3f6b2c;line-height:1.95}.res pre{padding:10px 16px 10px 0;color:#1f3020}.res.in{background:#eaf1fb}.res.in b{color:#1c5aa8}.res.bad{background:#fdecea}.res.bad b,.res.bad pre{color:#a32e22}
.tw{overflow-x:auto;margin:20px 0}table{border-collapse:collapse;width:100%;font-size:.95em;line-height:1.6}th{background:#142e59;color:#fff;text-align:left}th,td{padding:10px 14px;border:1px solid #ccd8e4}tbody tr:nth-child(even){background:#f5f8fc}
figure{margin:24px 0;padding:18px 14px 12px;background:#f4f7fb;border-radius:14px;text-align:center}figure svg{max-width:100%;height:auto}figcaption{font-size:.88em;color:#50637a;margin-top:6px}
.box{margin:24px 0;padding:18px 22px;border-radius:14px;background:#eaf5ee;box-shadow:0 6px 0 #b5dcc6}.box h3{margin:0 0 6px;font-size:19px;color:#17553a}.box h3 small{display:inline-block;background:#27704e;color:#fff;border-radius:6px;padding:1px 10px;margin-right:10px;font-size:14px}.box.warn{background:#fff4e3;box-shadow:0 6px 0 #f0cfa2}.box.warn h3{color:#8a4a0c}.box.warn small{background:#b86d1c}.box.miss{background:#fdf0ee;box-shadow:0 6px 0 #efc8c2}.box.miss h3{color:#a32e22}
.box>:last-child{margin-bottom:0}
.q{margin:18px 0;padding:14px 20px;border:2px solid #d5e0ec;border-radius:13px}.q>p,.a>p{display:flex;gap:13px;margin:0}.q>p>b,.a>p>b{flex:none;width:32px;height:32px;border-radius:9px;background:#ffb45f;box-shadow:0 3px 0 #b86d1c;color:#2b1c08;text-align:center;line-height:32px}
summary{cursor:pointer;color:#1c5aa8;font-weight:700;margin:10px 0 0 45px}.a{margin:22px 0}.only-print{display:none}
@media(max-width:640px){html{font-size:17px;scroll-padding-top:10px}.bar{position:static}.toc,.ch{padding:26px 20px}.open{margin:-26px -20px 24px;padding:26px 20px 22px}.open h1{font-size:28px}pre{font-size:15px}.ln{padding-left:40px;text-indent:-40px}.ln i{width:40px;padding-right:12px}summary{margin-left:0}}
@page{size:A4;margin:19mm 20mm 20mm}
@media print{html{font-size:11.2pt}body{background:#fff;-webkit-print-color-adjust:exact;print-color-adjust:exact;line-height:1.8}.bar,.copy,.q details{display:none!important}.only-print{display:block}
main{max-width:none;padding:0}.cover{height:296.5mm;padding:62mm 20mm 0}.cover h1{font-size:46pt}.cover p{font-size:16pt}.cover svg{width:130mm;margin-top:24mm}
.toc,.ch{box-shadow:none;border-radius:0;padding:0;margin:0;break-before:page}.toc{break-before:auto}.toc li.only-print{display:block}.toc a{padding:6.5pt 2pt;color:#142e59}.toc small{display:inline;margin-left:10pt}
.open{margin:0 0 20pt;padding:20pt 22pt 18pt;border-radius:12pt 12pt 0 0}.open h1{font-size:25pt}.open span{font-size:13pt}h2{font-size:16.5pt;margin:26pt 0 8pt;break-after:avoid}pre{font-size:10.8pt;line-height:1.65}
.run,figure,tr,.q,.box:not(.miss),.goal{break-inside:avoid}thead{display:table-header-group}.q{margin:9pt 0;padding:8pt 13pt}.run{box-shadow:0 4pt 0 #b9c9d7}.box{box-shadow:none}.box h3{break-after:avoid;font-size:13pt}.a>p{break-after:avoid}p{orphans:3;widows:3}figure svg{max-height:88mm}.cap{padding:3pt 12pt;font-size:9.5pt}.res b{font-size:9.5pt}}
`;
const JS = `document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='size'){const on=document.body.classList.toggle('big');b.textContent=on?'글자 보통':'글자 크게';document.documentElement.style.fontSize=on?'21px':'';return}if(b.classList.contains('copy')){const t=[...b.closest('.run').querySelectorAll('.code .ln')].map(l=>[...l.childNodes].slice(1).map(n=>n.textContent).join('').trimEnd()).join('\\n');const ok=()=>{b.textContent='복사했어요';setTimeout(()=>b.textContent='복사',1500)};const old=()=>{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();const y=document.execCommand('copy');a.remove();y?ok():b.textContent='직접 골라 복사해 주세요'};if(navigator.clipboard)navigator.clipboard.writeText(t).then(ok,old);else old()}});`;
const page = ({ home, file, pages }) => `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${TITLE} | Coding Lab</title><meta name="description" content="컴퓨터를 처음 배우는 사람을 위한 파이썬 책. 코딩랩 실습과 같은 순서로 읽어요."><style>${CSS}</style></head>
<body><div class="bar"><a href="${home}">코딩랩에서 해 보기</a><a href="#toc">차례</a><a href="${file}.pdf" download="${NAME}.pdf">PDF 받기</a><a href="${file}.docx" download="${NAME}.docx">워드 받기</a><button type="button" id="size">글자 크게</button></div>
<header class="cover"><div class="k">CODING LAB</div><h1>${TITLE}</h1><p>${SUB}</p>${coverArt()}</header>
<main>${toc(pages)}${book.map(chapter).join('')}${answers()}</main><script>${JS}</script></body></html>`;

mkdirSync(site, { recursive: true });
const browser = await chromium.launch({ channel: 'msedge' });
const view = await browser.newPage(), pdf = () => view.pdf({ preferCSSPageSize: true, printBackground: true, outline: true, tagged: true });
const sheets = buf => (buf.toString('latin1').match(/\/Type\s*\/Page\b(?!s)/g) || []).length;
// 차례에 넣을 쪽 번호: 장마다 따로 찍어 몇 쪽인지 센다
const base = { home: 'https://codinglab.mathmckay.kr/#work', file: 'first-python' };
await view.setContent(page(base));
const only = async sel => { const s = await view.addStyleTag({ content: `.cover,.toc,.ch{display:none!important}${sel}{display:block!important}` }); const n = sheets(await pdf()); await s.evaluate(e => e.remove()); return n; };
const cut = await view.addStyleTag({ content: '@media print{.cover{display:none}}' });
const pages = {}; let at = 1 + 1 + await only('.toc');
for (const id of [...book.map(c => c.id), 'chC']) { pages[id] = at; at += await only('#' + id); }
await cut.evaluate(e => e.remove()); await view.setContent(page({ ...base, pages }));
const front = await view.addStyleTag({ content: '@page{margin:0!important}main{display:none!important}' }); writeFileSync(join(tmp, 'cover.pdf'), await pdf()); await front.evaluate(e => e.remove());
await view.addStyleTag({ content: '@media print{.cover{display:none}}' });
const body = await pdf(); if (sheets(body) !== at - 2) throw new Error(`쪽 수가 안 맞음: ${sheets(body)} ≠ ${at - 2}`);
writeFileSync(join(tmp, 'body.pdf'), body);
execFileSync(python, [join(root, 'book/finish-pdf.py'), join(tmp, 'body.pdf'), join(tmp, 'cover.pdf'), join(site, 'first-python.pdf'), TITLE]);
writeFileSync(join(site, 'index.html'), page({ home: '/#work', file: '/book/first-python' }));

// 워드에 넣을 그림: 표지와 본문 그림을 PNG 로
const shot = await browser.newPage({ deviceScaleFactor: 2.5 }), png = new Map();
const each = list => list.flatMap(b => b.t === 'fig' ? [b] : b.body ? each(b.body) : b.answer ? each(b.answer) : []);
for (const f of book.flatMap(c => each(c.body))) { const g = figure(f); await shot.setContent(`<body style="margin:0;background:#fff">${g.svg}`); png.set(f, { data: await shot.locator('svg').screenshot(), w: g.w, h: g.h }); }
await shot.setViewportSize({ width: 794, height: 1123 }); await shot.setContent(page(base)); await shot.addStyleTag({ content: '.bar,main{display:none}.cover{height:1123px;padding-top:240px}.cover h1{font-size:62px}' });
const cover = await shot.locator('.cover').screenshot();
await browser.close();
await writeDocx(join(site, 'first-python.docx'), { book, title: TITLE, sub: SUB, png, cover, label, pages });
console.log(execFileSync('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', join(root, 'book/finish-docx.ps1'), join(site, 'first-python.docx'), ...(process.env.WORD_PDF ? [process.env.WORD_PDF] : [])], { encoding: 'utf8' }).trim());

if (extra) {
  mkdirSync(extra, { recursive: true });
  writeFileSync(join(extra, NAME + '.html'), page({ home: base.home, file: encodeURIComponent(NAME) }));
  for (const x of ['pdf', 'docx']) copyFileSync(join(site, 'first-python.' + x), join(extra, `${NAME}.${x}`));
}
console.log('쪽 수', at - 1, pages);
