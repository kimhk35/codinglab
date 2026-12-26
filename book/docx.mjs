// 「코딩랩 교과서」 워드 판. 글은 모두 고칠 수 있는 진짜 글자이고, 그림(설명 그림·장 첫머리 삽화·QR)만 그림 파일이다.
import { writeFileSync } from 'node:fs';
import { Document, Packer, Paragraph, TextRun, ImageRun, Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle, HeadingLevel, AlignmentType, LevelFormat, Footer, Header, PageNumber, Bookmark, InternalHyperlink, PageReference, TabStopType, LeaderType } from 'docx';
import { inline, paint } from './parse.mjs';
import { labLink } from './books.mjs';

const W = 9638, KO = 'Malgun Gothic', font = { ascii: KO, hAnsi: KO, eastAsia: KO, cs: KO }, mono = { ascii: 'Consolas', hAnsi: 'Consolas', eastAsia: KO, cs: 'Consolas' };
const COLOR = { str: '9FE3A3', num: 'FFC98A', kw: 'FFB86B', fn: '8CC8FF', com: '7D8CA3', '': 'E6EDF7' };
const none = { style: BorderStyle.NONE, size: 0, color: 'auto' }, noBorders = { top: none, bottom: none, left: none, right: none };
const fill = c => ({ type: ShadingType.CLEAR, fill: c, color: 'auto' });
const hex = c => c.replace('#', '').toUpperCase();
const gap = (n = 120) => new Paragraph({ spacing: { before: 0, after: 0, line: n, lineRule: 'exact' }, children: [] });
const cell = (children, width, o = {}) => new TableCell({ width: { size: width, type: WidthType.DXA }, margins: { top: 90, bottom: 90, left: 160, right: 160 }, children, ...o });
const band = (parts, width) => new Table({ width: { size: width, type: WidthType.DXA }, columnWidths: [width], borders: { ...noBorders, insideHorizontal: none, insideVertical: none }, rows: parts.map(([color, children]) => new TableRow({ cantSplit: true, children: [cell(children, width, { shading: fill(color), borders: noBorders })] })) });
const mono1 = (kids, last) => new Paragraph({ spacing: { before: 0, after: 0, line: 250 }, keepNext: !last, keepLines: true, children: kids });
const BOX = { tip: ['EEF8F2', '1F6B4B', '💡 알아 두면 좋아요'], warn: ['FFF6EC', 'A85A14', '⚠ 잠깐!'], miss: ['FFF1F0', 'B23B2C', '✖ 자주 하는 실수'], cmp: ['F1F5FB', '2B4F88', '↔ 다른 언어에서는'], math: ['EEF8F2', '1F6B4B', '∑ 수학과 함께'], lab: ['FDF6EA', 'A85A14', '▶ 코딩랩에서 이어 하기'], key: null, think: ['FFF6E8', 'B8620F', '? 먼저 생각해 보기'], read: ['F4F6FA', '33415C', '☰ 한 줄씩 읽기'], why: ['EEF5FF', '1E4A86', '◎ 왜 그럴까?'], try: ['EEFAF3', '237A4B', '✎ 바꿔 보기'] };

export async function writeDocx(file, { book, B, png, qrs, arts, cover, label, lang }) {
  const MAIN = hex(B.color.main), DARK = hex(B.color.dark), SOFT = hex(B.color.soft);
  BOX.key = [SOFT, MAIN, '★ 핵심 정리'];
  const runs = (s, o = {}) => inline(s).map(x => x.b ? new TextRun({ text: x.b, bold: true, ...o }) : x.c ? new TextRun({ text: x.c, font: mono, color: DARK, shading: fill(SOFT), ...(o.bold ? { bold: true } : {}) }) : new TextRun({ text: x.s, ...o }));
  const stars = n => n ? [new TextRun({ text: '★'.repeat(n) + '☆'.repeat(3 - n) + '  ', color: 'E8862E' })] : [];
  let list = 0, figNo = 0, chNo = '';
  function code(b, width) {
    const src = b.code.split('\n'), more = b.stdin.length || b.out || b.err;
    const name = b.kind === 'show' ? `${B.langName} 모양` : b.kind === 'ans' ? '풀이' : `${B.langName} 코드`;
    const parts = [['0E1A2B', [mono1([new TextRun({ text: name, bold: true, size: 16, color: '9DB5CC' })], false)]],
      [b.kind === 'show' ? '1E2C44' : '16233A', src.map((l, i) => mono1([new TextRun({ text: String(i + 1).padStart(2) + '  ', font: mono, size: 18, color: '5D7090' }), ...paint(l, lang).map(([k, x]) => new TextRun({ text: x, font: mono, size: 20, color: COLOR[k] ?? COLOR[''], bold: k === 'kw' }))], i === src.length - 1 && !more))]];
    const result = (nm, txt, bg, color, last) => parts.push([bg, [mono1([new TextRun({ text: nm, bold: true, size: 16, color })], false), ...txt.split('\n').map((l, i, a) => mono1([new TextRun({ text: l, font: mono, size: 20, color: '1D3555' })], last && i === a.length - 1))]]);
    if (b.stdin.length) result('입력', b.stdin.join('\n'), 'FDF6EA', 'B8611A', !b.out && !b.err);
    if (b.out) result('결과', b.out, 'EEF3F8', '4A6585', !b.err);
    if (b.err) result('오류', `${b.line ? b.line + '번째 줄\n' : ''}${b.err}`, 'FDECEA', 'A32E22', true);
    return [band(parts, width), gap(200)];
  }
  function table(b, width) {
    const n = b.head.length, len = s => [...s.replace(/[*`]/g, '')].reduce((a, c) => a + (c.charCodeAt(0) > 255 ? 2 : 1), 0);
    const want = b.head.map((h, i) => Math.min(34, Math.max(9, ...[h, ...b.rows.map(r => r[i] || '')].map(len)))), all = want.reduce((a, c) => a + c, 0), cols = want.map(x => Math.floor(width * x / all)); cols[n - 1] += width - cols.reduce((a, c) => a + c, 0);
    const line = { style: BorderStyle.SINGLE, size: 4, color: 'D6DDE8' }, borders = { top: line, bottom: line, left: line, right: line };
    const row = (r, head, k) => new TableRow({ tableHeader: head, cantSplit: true, children: cols.map((w, i) => cell([new Paragraph({ spacing: { before: 0, after: 0, line: 270 }, children: runs(r[i] || '', head ? { bold: true, color: 'FFFFFF' } : {}) })], w, { borders, shading: fill(head ? DARK : k % 2 ? 'F7F9FC' : 'FFFFFF') })) });
    return [new Table({ width: { size: width, type: WidthType.DXA }, columnWidths: cols, rows: [row(b.head, true), ...b.rows.map((r, k) => row(r, false, k))] }), gap(200)];
  }
  function make(b, c, width = W, o = {}) {
    if (b.t === 'h2') return [new Paragraph({ heading: HeadingLevel.HEADING_2, children: runs(b.text) })];
    if (b.t === 'h3') return [new Paragraph({ heading: HeadingLevel.HEADING_3, children: runs(b.text) })];
    if (b.t === 'p') return [new Paragraph({ children: runs(b.text), ...o })];
    if (b.t === 'goal') return [band([['FFF6EC', [new Paragraph({ spacing: { before: 0, after: 40 }, children: [new TextRun({ text: '이 장에서 배우는 것', bold: true, color: 'B8611A', size: 20 })] }), new Paragraph({ spacing: { before: 0, after: 0 }, children: runs(b.text) })]]], width), gap(200)];
    if (b.t === 'ul' || b.t === 'ol') { if (b.t === 'ol') list++; const at = list; return b.items.map(x => new Paragraph({ numbering: b.t === 'ul' ? { reference: 'dot', level: 0 } : { reference: 'num', level: 0, instance: at }, spacing: { before: 40, after: 40, line: 285 }, children: runs(x) })); }
    if (b.t === 'code') return code(b, width);
    if (b.t === 'table') return table(b, width);
    if (b.t === 'fig') {
      const p = png.get(b), k = Math.min(1, 560 / p.w, 320 / p.h);
      return [new Paragraph({ alignment: AlignmentType.CENTER, keepNext: true, spacing: { before: 160, after: 40 }, children: [new ImageRun({ type: 'png', data: p.data, transformation: { width: Math.round(p.w * k), height: Math.round(p.h * k) }, altText: { title: b.cap, description: b.cap, name: b.cap } })] }),
        new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 200 }, children: [new TextRun({ text: `그림 ${chNo}-${++figNo}  `, bold: true, size: 19, color: MAIN }), new TextRun({ text: b.cap, size: 19, color: '6B7688' })] })];
    }
    if (b.t === 'box') {
      const [bg, color, head] = BOX[b.kind] || ['F5F5F5', '333333', b.kind];
      const name = new Paragraph({ keepNext: true, spacing: { before: 0, after: 60 }, children: [new TextRun({ text: head, bold: true, color }), ...(b.title && !head.endsWith(b.title.trim()) ? [new TextRun({ text: '  ' }), ...runs(b.title, { bold: true })] : [])] });
      const qr = b.kind === 'lab' && c?.unit && qrs.get(c.unit) ? [new Paragraph({ spacing: { before: 80, after: 0 }, children: [new ImageRun({ type: 'png', data: qrs.get(c.unit), transformation: { width: 92, height: 92 }, altText: { title: 'QR', description: labLink(lang, c.unit), name: 'QR' } }), new TextRun({ text: '   ' + labLink(lang, c.unit).replace('https://', ''), size: 17, color: '6B7688' })] })] : [];
      // 코드가 든 상자는 표 안의 표가 되지 않게, 제목만 색 띠로 두고 내용은 밖에 쓴다
      if (b.body.some(x => x.t === 'code')) return [gap(80), band([[bg, [name]]], width), gap(80), ...b.body.flatMap(x => make(x, c, width)), ...qr];
      return [gap(80), band([[bg, [name, ...b.body.flatMap(x => make(x, c, width - 320, { spacing: { before: 40, after: 40, line: 285 } })), ...qr]]], width), gap(200)];
    }
    if (b.t === 'q') return [];
    throw new Error(b.t);
  }
  const question = (b, i, o = {}) => new Paragraph({ spacing: { before: 160, after: 120, line: 285 }, indent: { left: 440, hanging: 440 }, children: [new TextRun({ text: `${i + 1}. `, bold: true, color: MAIN }), ...stars(b.level), ...runs(b.text)], ...o });
  const opener = c => {
    const big = /^\d+$/.test(c.no) ? c.no.padStart(2, '0') : c.no === '+' ? '+' : c.no, art = arts.get(c);
    return [new Paragraph({ pageBreakBefore: true, spacing: { before: 0, after: 0 }, children: art ? [new ImageRun({ type: 'jpg', data: art, transformation: { width: 642, height: 361 }, altText: { title: c.title, description: `${label(c)} ${c.title} 장 첫머리 그림`, name: c.title } })] : [] }),
      new Paragraph({ spacing: { before: 200, after: 0, line: 240 }, children: [new TextRun({ text: big, bold: true, size: 96, color: MAIN })] }),
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new Bookmark({ id: c.id, children: [new TextRun(`${label(c)} ${c.title}`.trim())] })] }),
      new Paragraph({ spacing: { before: 0, after: 300 }, border: { bottom: { style: BorderStyle.SINGLE, size: 18, color: MAIN, space: 8 } }, children: [new TextRun({ text: c.sub, size: 25, color: '4B5A70' })] })];
  };
  const ans = { id: 'chAns', no: 'D', title: '연습문제 풀이', sub: '답은 하나가 아니에요. 결과가 같다면 다르게 써도 맞아요' };
  const contents = [new Paragraph({ spacing: { before: 0, after: 240 }, children: [new TextRun({ text: '차례', bold: true, size: 44, color: DARK })] }),
    ...[...book, ans].map(c => new Paragraph({ tabStops: [{ type: TabStopType.LEFT, position: 900 }, { type: TabStopType.RIGHT, position: W, leader: LeaderType.DOT }], spacing: { before: 100, after: 100 }, children: [new InternalHyperlink({ anchor: c.id, children: [new TextRun({ text: label(c), bold: true, color: MAIN }), new TextRun({ text: `\t${c.title}`, bold: true, color: DARK }), new TextRun({ text: `  ${c.sub}`, size: 19, color: '6B7688' })] }), new TextRun('\t'), new PageReference(c.id)] }))];
  const body = book.flatMap(c => { figNo = 0; chNo = /^\d+$/.test(c.no) ? c.no : c.no === '+' ? '덤' : c.no; return [...opener(c), ...c.body.flatMap(b => make(b, c)), ...c.body.filter(b => b.t === 'q').flatMap((b, i) => [question(b, i, b.ask?.length ? { keepNext: true } : {}), ...(b.ask || []).flatMap(x => make(x, c))])]; });
  const answers = [new Paragraph({ heading: HeadingLevel.HEADING_1, pageBreakBefore: true, children: [new Bookmark({ id: ans.id, children: [new TextRun(`부록 D ${ans.title}`)] })] }), new Paragraph({ children: runs(ans.sub + '.') }),
    ...book.flatMap(c => { const qs = c.body.filter(b => b.t === 'q'); return qs.length ? [new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(`${label(c)} ${c.title}`.trim())] }), ...qs.flatMap((b, i) => [question(b, i, { keepNext: true }), ...[...(b.ask || []), ...b.answer].flatMap(x => make(x, c))])] : []; })];
  const size = { width: 11906, height: 16838 }, head = (n, before, after, color) => ({ run: { font, size: n, bold: true, color }, paragraph: { spacing: { before, after }, keepNext: true } });
  const doc = new Document({
    title: B.title, description: B.sub, creator: 'Coding Lab',
    styles: { default: { document: { run: { font, size: 22, color: '1D2B3F', language: { value: 'en-US', eastAsia: 'ko-KR' } }, paragraph: { alignment: AlignmentType.JUSTIFIED, spacing: { before: 80, after: 110, line: 300 } } }, heading1: head(44, 0, 60, DARK), heading2: head(31, 420, 140, DARK), heading3: head(26, 300, 100, MAIN) } },
    numbering: { config: [{ reference: 'dot', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 440, hanging: 280 } } } }] }, { reference: 'num', levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 480, hanging: 380 } } } }] }] },
    sections: [
      { properties: { page: { size, margin: { top: 0, bottom: 0, left: 0, right: 0, header: 0, footer: 0 } } }, children: [new Paragraph({ spacing: { before: 0, after: 0, line: 240 }, children: [new ImageRun({ type: 'jpg', data: cover, transformation: { width: 794, height: 1121 }, altText: { title: B.title, description: `${B.title}. ${B.sub}`, name: '표지' }, floating: { horizontalPosition: { relative: 'page', offset: 0 }, verticalPosition: { relative: 'page', offset: 0 }, behindDocument: true } })] })] },
      { properties: { page: { size, margin: { top: 1247, bottom: 1134, left: 1077, right: 1077 } } },
        headers: { default: new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: B.title, size: 16, color: '6B7688' })] })] }) },
        footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ size: 18, color: MAIN, children: [PageNumber.CURRENT] })] })] }) },
        children: [...contents, ...body, ...answers] }
    ]
  });
  writeFileSync(file, await Packer.toBuffer(doc));
}
