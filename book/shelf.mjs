// 서가 = site/book/index.html. 만들어진 책(site/book/<file>.html 이 있는 것)만 꽂는다.
import { writeFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { BOOKS, SERIES } from './books.mjs';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export function writeShelf(site) {
  const list = Object.values(BOOKS).filter(b => existsSync(join(site, b.file + '.html')));
  const mb = f => existsSync(join(site, f)) ? Math.max(1, Math.round(statSync(join(site, f)).size / 1048576)) + 'MB' : '';
  const card = b => {
    const cover = existsSync(join(site, 'art', `${b.lang}-cover.jpg`)) ? `art/${b.lang}-cover.jpg` : '';
    return `<article class="bk" style="--c:${b.color.main};--d:${b.color.dark}"><a class="cv" href="${b.file}.html"${cover ? ` style="background-image:url('${cover}')"` : ''}><i class="nw">${b.lang === 'py' ? '개정판 NEW' : 'NEW'}</i><span class="n">${SERIES} · ${b.no}</span><b>${esc(b.title)}</b></a>
<div class="info"><h2><a href="${b.file}.html">${esc(b.title)}</a></h2><p>${esc(b.sub)}</p><div class="dl"><a href="${b.file}.html">웹으로 읽기</a><a href="${b.file}.pdf" download="${esc(b.name)}.pdf">PDF ${mb(b.file + '.pdf')}</a>${existsSync(join(site, b.file + '.docx')) ? `<a href="${b.file}.docx" download="${esc(b.name)}.docx">워드</a>` : ''}</div></div></article>`;
  };
  writeFileSync(join(site, 'index.html'), `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${SERIES} | Coding Lab</title><meta name="description" content="코딩랩 네 언어 과정을 따라가는 교과서 시리즈 — Python, R, C, MATLAB.">
<style>*{box-sizing:border-box}body{margin:0;background:#efebe3;color:#1d2b3f;font-family:"Malgun Gothic","Apple SD Gothic Neo",sans-serif;line-height:1.7;word-break:keep-all}
header{background:#14305a;color:#fff;padding:44px 6vw 40px}header .k{letter-spacing:.2em;font-size:13px;opacity:.8}header h1{margin:8px 0 6px;font-size:clamp(30px,5vw,46px)}header p{margin:0;opacity:.88}header a{color:#ffc67c}
main{max-width:1180px;margin:0 auto;padding:34px 24px 80px;display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:30px}
.bk{display:flex;flex-direction:column}.cv{display:flex;flex-direction:column;justify-content:flex-start;aspect-ratio:2/3;border-radius:4px 10px 10px 4px;background:linear-gradient(160deg,var(--c),var(--d)) center/cover;color:#fff;text-decoration:none;padding:22px 20px;box-shadow:inset 9px 0 0 rgba(0,0,0,.2),0 16px 30px rgba(20,48,90,.28);position:relative;overflow:hidden;transition:transform .2s}
.cv:before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,20,40,.7),rgba(10,20,40,.1) 45%,transparent 60%)}.cv>*{position:relative}.cv:hover{transform:translateY(-4px)}
.cv .nw{position:absolute;top:10px;right:10px;z-index:2;font-style:normal;font-size:11.5px;font-weight:800;background:#e8862e;color:#fff;border-radius:10px;padding:1px 9px;letter-spacing:.03em}.cv .n{font-size:11px;letter-spacing:.16em;opacity:.9}.cv b{font-size:25px;line-height:1.25;margin-top:10px;text-shadow:0 2px 10px #0007}
.info h2{margin:16px 0 2px;font-size:19px}.info h2 a{color:var(--d);text-decoration:none}.info p{margin:0 0 10px;color:#5a6577;font-size:14.5px}
.dl{display:flex;gap:6px;flex-wrap:wrap}.dl a{font-size:13.5px;font-weight:700;text-decoration:none;color:var(--d);border:1.5px solid var(--c);border-radius:16px;padding:3px 12px}.dl a:first-child{background:var(--c);color:#fff}
@media (prefers-reduced-motion:reduce){.cv{transition:none}}</style></head>
<body><header><div class="k">CODING LAB</div><h1>${SERIES}</h1><p>코딩랩 실습과 같은 순서로 읽는 네 언어 교과서 — 예제 코드는 모두 진짜로 실행해 결과를 붙였어요. <a href="/#work">코딩랩으로 가기 →</a></p></header>
<main>${list.map(card).join('')}</main></body></html>`);
}
