// 코딩랩 사용 설명서 만들기: guide/src/student.md · teacher.md → site/guide/index.html (+ 학생편·교사편 PDF)
// 사용: node guide/build.mjs [--no-pdf]
// 원고 문법(작게):
//   # 장 제목            ## 절 제목           빈 줄로 문단을 나눔
//   - 목록 / 1. 번호 목록   **굵게**  `코드`  [[키]] = 자판 글쇠 모양   ①②③ = 사진 속 번호(그대로 씀)
//   ![사진 설명](이름)    = site/guide/img/이름.jpg (guide/shots.mjs 가 찍음)
//   :::tip 제목 … :::     상자 종류 tip(도움말)·warn(조심)·teacher(선생님께)·video(영상으로 보기, 본문 = "학생 1:20")·quick(빠른 안내 한 장)
//   | 칸 | 칸 |           표(둘째 줄 |---| 는 머리 줄 표시)
import { readFileSync, writeFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'guide', 'src'), OUT = join(ROOT, 'site', 'guide');
mkdirSync(join(OUT, 'img'), { recursive: true });
const noPdf = process.argv.includes('--no-pdf');

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inline = s => esc(s)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
  .replace(/\[\[([^\]]+)\]\]/g, '<kbd>$1</kbd>')
  .replace(/\[([^\]]+)\]\((https?:[^)\s]+|\/[^)\s]*|#[^)\s]*)\)/g, '<a href="$2">$1</a>');
const BOX = { tip: ['💡', '도움말'], warn: ['⚠️', '조심하세요'], teacher: ['🧑‍🏫', '선생님께'], video: ['🎬', '영상으로 보기'], quick: ['📌', '빠른 안내'] };
const missing = [];

// 원고 → { chapters: [{id, title, html}] }
function parse(md, part) {
  const lines = md.replace(/\r/g, '').split('\n');
  const chapters = []; let ch = null, para = [], list = null, table = null, box = null, n = 0;
  const out = () => box ? box.body : ch.body;
  const flushPara = () => { if (para.length) { out().push(`<p>${inline(para.join(' '))}</p>`); para = []; } };
  const flushList = () => { if (list) { out().push(`<${list.tag}>${list.items.map(x => `<li>${inline(x)}</li>`).join('')}</${list.tag}>`); list = null; } };
  const flushTable = () => {
    if (!table) return;
    const rows = table.filter(r => !/^\|\s*-/.test(r)).map(r => r.replace(/^\||\|$/g, '').split('|').map(c => c.trim()));
    const [head, ...body] = rows;
    out().push(`<div class="tw"><table><thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
    table = null;
  };
  const flush = () => { flushPara(); flushList(); flushTable(); };
  for (const raw of lines) {
    const line = raw.trimEnd();
    let m;
    if ((m = line.match(/^# (.+)$/))) { flush(); ch = { id: `${part}-${++n}`, title: m[1], body: [], secs: [] }; chapters.push(ch); continue; }
    if (!ch) continue;
    if ((m = line.match(/^:::(\w+)\s*(.*)$/)) && !box) { flush(); box = { kind: m[1], title: m[2], body: [] }; continue; }
    if (line === ':::' && box) {
      flush(); const [icon, name] = BOX[box.kind] || ['', ''];
      if (box.kind === 'video') {
        const t = box.body.join(' ').replace(/<\/?p>/g, '').trim(); const [who, at] = t.split(/\s+/);
        ch.body.push(`<div class="box video"><button type="button" class="vjump" data-v="${esc(who)}" data-t="${esc(at)}">${icon} ${esc(box.title || name)} <span>${who === '교사' ? '교사용' : '학생용'} 영상 ${esc(at)}부터</span></button></div>`);
      } else ch.body.push(`<div class="box ${box.kind}"><div class="bt">${icon} ${inline(box.title || name)}</div>${box.body.join('')}</div>`);
      box = null; continue;
    }
    if ((m = line.match(/^## (.+)$/))) { flush(); const id = `${ch.id}-${ch.secs.length + 1}`; ch.secs.push({ id, title: m[1] }); ch.body.push(`<h3 id="${id}">${inline(m[1])}</h3>`); continue; }
    if ((m = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/))) {
      flush(); const f = `img/${m[2]}.jpg`;
      if (!existsSync(join(OUT, f))) missing.push(m[2]);
      out().push(`<figure><img src="${f}" alt="${esc(m[1])}" loading="lazy"><figcaption>${inline(m[1])}</figcaption></figure>`); continue;
    }
    if (/^\|/.test(line)) { flushPara(); flushList(); (table ||= []).push(line); continue; }
    if ((m = line.match(/^(- |\d+\. )(.+)$/))) { flushPara(); flushTable(); const tag = m[1] === '- ' ? 'ul' : 'ol'; if (!list || list.tag !== tag) { flushList(); list = { tag, items: [] }; } list.items.push(m[2]); continue; }
    if (/^\s+\S/.test(raw) && list) { list.items[list.items.length - 1] += ' ' + line.trim(); continue; }
    if (!line.trim()) { flush(); continue; }
    flushList(); flushTable(); para.push(line.trim());
  }
  flush();
  return chapters.map(c => ({ ...c, html: `<section class="ch" id="${c.id}"><h2>${inline(c.title)}</h2>${c.body.join('')}</section>` }));
}

const PARTS = [
  { key: 'student', name: '학생편', sub: '처음 들어와서 혼자 공부하기까지', file: 'student.md', pdf: 'coding-lab-guide-student.pdf' },
  { key: 'teacher', name: '교사편', sub: '반을 만들고 수업에 쓰기까지', file: 'teacher.md', pdf: 'coding-lab-guide-teacher.pdf' },
];
for (const p of PARTS) p.chapters = existsSync(join(SRC, p.file)) ? parse(readFileSync(join(SRC, p.file), 'utf8'), p.key) : [];

// 영상: guide/video/*.json 의 장 목록(만든 뒤 생김)
const videoInfo = k => { const f = join(ROOT, 'guide', 'video', `${k}.chapters.json`); return existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null; };
const VIDS = [{ key: 'student', name: '학생용 튜토리얼', file: 'coding-lab-student.mp4' }, { key: 'teacher', name: '교사용 튜토리얼', file: 'coding-lab-teacher.mp4' }];
const mb = f => existsSync(join(OUT, f)) ? Math.max(1, Math.round(statSync(join(OUT, f)).size / 1048576)) + 'MB' : '';
const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const videoHtml = VIDS.map(v => {
  const info = videoInfo(v.key), has = existsSync(join(OUT, v.file));
  return `<article class="vid" id="vid-${v.key}"><h3>${v.name}${info ? ` <span>${fmt(info.length)}</span>` : ''}</h3>${has ? `<video controls preload="none" poster="video/${v.key}-poster.jpg" src="${v.file}"><track kind="subtitles" srclang="ko" label="한국어" src="video/${v.key}.vtt" default></video>` : '<div class="soon">영상 준비 중</div>'}
  ${info ? `<ol class="chap">${info.chapters.map(c => `<li><button type="button" data-t="${c.at}">${fmt(c.at)}</button> ${esc(c.title)}</li>`).join('')}</ol>` : ''}
  ${has ? `<p class="dl"><a href="${v.file}" download>영상 내려받기 (${mb(v.file)})</a></p>` : ''}</article>`;
}).join('');

// 설명서 장마다 「영상으로 보기」: 영상 장 이름이 설명서 장 이름에 들어 있으면 그 시각으로
for (const p of PARTS) {
  const info = videoInfo(p.key); if (!info) continue;
  p.chapters = p.chapters.map(c => {
    const g = c.title.replace(/\s+/g, ' ');
    const v = info.chapters.find(v => v.title !== '시작' && (g.includes(v.title) || g.includes(v.title.replace(/과 마무리$/, ''))));
    if (!v) return c;
    const btn = `<div class="box video"><button type="button" class="vjump" data-v="${p.key === 'teacher' ? '교사' : '학생'}" data-t="${fmt(v.at)}">🎬 이 장을 영상으로 보기 <span>${p.key === 'teacher' ? '교사용' : '학생용'} 영상 ${fmt(v.at)}부터</span></button></div>`;
    return { ...c, html: c.html.replace('</h2>', '</h2>' + btn) };
  });
}
const toc = p => `<nav class="toc"><b>${p.name} 차례</b><ol>${p.chapters.map(c => `<li><a href="#${c.id}">${inline(c.title)}</a>${c.secs.length ? `<ol>${c.secs.map(s => `<li><a href="#${s.id}">${inline(s.title)}</a></li>`).join('')}</ol>` : ''}</li>`).join('')}</ol></nav>`;
const CSS = readFileSync(join(ROOT, 'guide', 'guide.css'), 'utf8');
const page = (opts = {}) => `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${opts.title || '코딩랩 사용 설명서'} | Coding Lab</title><meta name="description" content="코딩랩(codinglab.mathmckay.kr) 학생·교사 사용 설명서와 튜토리얼 영상">
<style>${CSS}</style></head><body class="${opts.print ? 'print' : ''}">
<header class="top"><div class="k">CODING LAB · 사용 설명서</div><h1>${opts.title || '코딩랩 사용 설명서'}</h1>
<p>${opts.print ? 'codinglab.mathmckay.kr' : '처음 들어온 학생부터 반을 맡은 선생님까지 — 진짜 화면 사진과 영상으로 따라 해요.'} ${opts.print ? '' : '<a href="/">코딩랩으로 가기 →</a>'}</p>
${opts.print ? '' : `<div class="tabs" role="tablist">${PARTS.map(p => `<button type="button" role="tab" data-tab="${p.key}">${p.name}</button>`).join('')}<button type="button" role="tab" data-tab="video">영상</button></div>`}</header>
${opts.body}
${opts.print ? '' : `<script>
const tabs=[...document.querySelectorAll('[data-tab]')],panes=[...document.querySelectorAll('.pane')];
function show(k,keep){tabs.forEach(t=>t.setAttribute('aria-selected',t.dataset.tab===k));panes.forEach(p=>p.hidden=p.dataset.pane!==k);if(!keep)scrollTo(0,0);}
tabs.forEach(t=>t.onclick=()=>{show(t.dataset.tab);history.replaceState(null,'','#'+t.dataset.tab);});
const h=location.hash.slice(1),el=h&&document.getElementById(h);
show(el?(el.closest('.pane')||{}).dataset?.pane||'student':(['student','teacher','video'].includes(h)?h:'student'),true);if(el)el.scrollIntoView();
document.querySelectorAll('.toc a').forEach(a=>a.onclick=()=>{});
function seek(v,t){show('video');const box=document.getElementById('vid-'+v);const vd=box&&box.querySelector('video');if(!vd)return;box.scrollIntoView({block:'start'});const [m,s]=String(t).split(':').map(Number);const go=()=>{vd.currentTime=(m||0)*60+(s||0);vd.play();};if(vd.readyState>0)go();else{vd.preload='auto';vd.addEventListener('loadedmetadata',go,{once:true});vd.load();}}
document.querySelectorAll('.vjump').forEach(b=>b.onclick=()=>seek(b.dataset.v==='교사'?'teacher':'student',b.dataset.t));
document.querySelectorAll('.chap button').forEach(b=>b.onclick=()=>{const v=b.closest('.vid').id.slice(4);const t=Number(b.dataset.t);seek(v,Math.floor(t/60)+':'+(t%60));});
</script>`}
</body></html>`;

const pane = p => `<div class="pane" data-pane="${p.key}"><div class="wrap">${toc(p)}<main>${p.chapters.length ? p.chapters.map(c => c.html).join('') : '<p class="soon">준비 중이에요.</p>'}
<p class="pdf"><a href="${p.pdf}" download="코딩랩-사용설명서-${p.name}.pdf">📄 ${p.name} PDF로 받기${mb(p.pdf) ? ` (${mb(p.pdf)})` : ''}</a></p></main></div></div>`;
const videoPane = () => `<div class="pane" data-pane="video"><div class="wrap one"><main><section class="ch"><h2>튜토리얼 영상</h2><p>소리를 켜면 선생님 목소리로 설명해요. 자막도 함께 나와요. 장 이름을 누르면 그 부분부터 봐요.</p>${videoHtml}</section></main></div></div>`;
const makeBody = () => PARTS.map(pane).join('') + videoPane();
writeFileSync(join(OUT, 'index.html'), page({ body: makeBody() }));

// PDF: 편마다 인쇄용 페이지를 만들어 Playwright 로 찍는다
if (!noPdf) {
  const { chromium } = await import('playwright-core');
  const exe = join(process.env.LOCALAPPDATA, 'ms-playwright', 'chromium_headless_shell-1248', 'chrome-headless-shell-win64', 'chrome-headless-shell.exe');
  const b = await chromium.launch({ executablePath: exe });
  for (const p of PARTS) {
    if (!p.chapters.length) continue;
    const tmp = join(OUT, `_print-${p.key}.html`);
    writeFileSync(tmp, page({ print: true, title: `코딩랩 사용 설명서 · ${p.name}`, body: `<div class="cover-sub">${p.sub}</div>${toc(p)}${p.chapters.map(c => c.html).join('')}` }).replace(/ loading="lazy"/g, ''));
    const pg = await b.newPage();
    await pg.goto('file:///' + tmp.replace(/\\/g, '/'), { waitUntil: 'load' });
    await pg.evaluate(() => Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))));
    await pg.pdf({ path: join(OUT, p.pdf), format: 'A4', printBackground: true, margin: { top: '16mm', bottom: '16mm', left: '15mm', right: '15mm' },
      displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: `<div style="font-size:8px;width:100%;text-align:center;color:#888">코딩랩 사용 설명서 · ${p.name} · <span class="pageNumber"></span></div>` });
    await pg.close();
    const { unlinkSync } = await import('node:fs'); unlinkSync(tmp);
  }
  await b.close();
  writeFileSync(join(OUT, 'index.html'), page({ body: makeBody() })); // PDF 크기를 링크에 넣으려고 한 번 더
}
const count = PARTS.map(p => `${p.name} ${p.chapters.length}장`).join(' · ');
console.log(`설명서: ${count}${missing.length ? ` · 사진 없음 ${missing.length}: ${missing.slice(0, 8).join(', ')}` : ''}`);
