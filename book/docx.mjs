// 책의 워드 판. 글은 모두 고칠 수 있는 진짜 글자이고, 그림만 그림 파일이다.
import { writeFileSync } from 'node:fs';
import { Document, Packer, Paragraph, TextRun, ImageRun, Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle, HeadingLevel, AlignmentType, LevelFormat, Footer, PageNumber, Bookmark, InternalHyperlink, PageReference, TabStopType, LeaderType } from 'docx';
import { inline, paint } from './parse.mjs';

const W = 9638, KO = 'Malgun Gothic', font = { ascii: KO, hAnsi: KO, eastAsia: KO, cs: KO }, mono = { ascii: 'Consolas', hAnsi: 'Consolas', eastAsia: KO, cs: 'Consolas' };
const COLOR = { str: 'A8DFA0', num: 'FFC98A', kw: '8EC5FF', fn: 'FFE08A', com: '8BA0B3', '': 'E8F0F7' };
const none = { style: BorderStyle.NONE, size: 0, color: 'auto' }, noBorders = { top: none, bottom: none, left: none, right: none };
const fill = c => ({ type: ShadingType.CLEAR, fill: c, color: 'auto' });
const runs = (s, o = {}) => inline(s).map(x => x.b ? new TextRun({ text: x.b, bold: true, ...o }) : x.c ? new TextRun({ text: x.c, font: mono, color: '1B3F78', shading: fill('E9EFF7'), ...(o.bold ? { bold: true } : {}) }) : new TextRun({ text: x.s, ...o }));
const gap = (n = 120) => new Paragraph({ spacing: { before: 0, after: 0, line: n, lineRule: 'exact' }, children: [] });
const cell = (children, width, o = {}) => new TableCell({ width: { size: width, type: WidthType.DXA }, margins: { top: 90, bottom: 90, left: 160, right: 160 }, children, ...o });
const band = (parts, width) => new Table({ width: { size: width, type: WidthType.DXA }, columnWidths: [width], borders: { ...noBorders, insideHorizontal: none, insideVertical: none }, rows: parts.map(([color, children]) => new TableRow({ cantSplit: true, children: [cell(children, width, { shading: fill(color), borders: noBorders })] })) });
const mono1 = (kids, last, o = {}) => new Paragraph({ spacing: { before: 0, after: 0, line: 250 }, keepNext: !last, keepLines: true, children: kids, ...o });

export async function writeDocx(file, { book, title, sub, png, cover, label }) {
  let list = 0;
  function code(b, width) {
    const src = b.code.split('\n'), more = b.stdin.length || b.out || b.err;
    const parts = [['182A3B', src.map((l, i) => mono1([new TextRun({ text: String(i + 1).padStart(2) + '  ', font: mono, size: 18, color: '7189A0' }), ...paint(l).map(([k, x]) => new TextRun({ text: x, font: mono, size: 21, color: COLOR[k], bold: k === 'kw' }))], i === src.length - 1 && !more))]];
    const result = (name, txt, bg, color, last) => parts.push([bg, [mono1([new TextRun({ text: name, bold: true, size: 17, color })], false), ...txt.split('\n').map((l, i, a) => mono1([new TextRun({ text: l, font: mono, size: 21, color: '1F3020' })], last && i === a.length - 1))]]);
    if (b.stdin.length) result('입력칸', b.stdin.join('\n'), 'EAF1FB', '1C5AA8', !b.out && !b.err);
    if (b.out) result('결과', b.out, 'F3F7EC', '3F6B2C', !b.err);
    if (b.err) result('오류', `${b.line}번째 줄\n${b.err}`, 'FDECEA', 'A32E22', true);
    return [band(parts, width), gap(200)];
  }
  function table(b, width) {
    const n = b.head.length, len = s => [...s.replace(/[*`]/g, '')].reduce((a, c) => a + (c.charCodeAt(0) > 255 ? 2 : 1), 0);
    const want = b.head.map((h, i) => Math.min(34, Math.max(9, ...[h, ...b.rows.map(r => r[i] || '')].map(len)))), all = want.reduce((a, c) => a + c, 0), cols = want.map(x => Math.floor(width * x / all)); cols[n - 1] += width - cols.reduce((a, c) => a + c, 0);
    const line = { style: BorderStyle.SINGLE, size: 4, color: 'CCD8E4' }, borders = { top: line, bottom: line, left: line, right: line };
    const row = (r, head, k) => new TableRow({ tableHeader: head, cantSplit: true, children: cols.map((w, i) => cell([new Paragraph({ spacing: { before: 0, after: 0, line: 270 }, children: runs(r[i] || '', head ? { bold: true, color: 'FFFFFF' } : {}) })], w, { borders, shading: fill(head ? '142E59' : k % 2 ? 'F5F8FC' : 'FFFFFF') })) });
    return [new Table({ width: { size: width, type: WidthType.DXA }, columnWidths: cols, rows: [row(b.head, true), ...b.rows.map((r, k) => row(r, false, k))] }), gap(200)];
  }
  const BOX = { tip: ['EAF5EE', '17553A', '알아 두면 좋아요 · '], warn: ['FFF4E3', '8A4A0C', '잠깐! · '], miss: ['FDF0EE', 'A32E22', '자주 하는 실수'] };
  function make(b, width = W, o = {}) {
    if (b.t === 'h2') return [new Paragraph({ heading: HeadingLevel.HEADING_2, children: runs(b.text) })];
    if (b.t === 'p') return [new Paragraph({ children: runs(b.text), ...o })];
    if (b.t === 'goal') return [band([['FFF4E3', [new Paragraph({ spacing: { before: 0, after: 0 }, children: [new TextRun({ text: '이 장을 마치면  ', bold: true, color: 'B35F12' }), ...runs(b.text)] })]]], width), gap(160)];
    if (b.t === 'ul' || b.t === 'ol') { if (b.t === 'ol') list++; const at = list; return b.items.map(x => new Paragraph({ numbering: b.t === 'ul' ? { reference: 'dot', level: 0 } : { reference: 'num', level: 0, instance: at }, spacing: { before: 40, after: 40, line: 285 }, children: runs(x) })); }
    if (b.t === 'code') return code(b, width);
    if (b.t === 'table') return table(b, width);
    if (b.t === 'fig') {
      const p = png.get(b), k = Math.min(1, 560 / p.w, 300 / p.h);
      return [new Paragraph({ alignment: AlignmentType.CENTER, keepNext: true, spacing: { before: 160, after: 40 }, children: [new ImageRun({ type: 'png', data: p.data, transformation: { width: Math.round(p.w * k), height: Math.round(p.h * k) }, altText: { title: b.cap, description: b.cap, name: b.cap } })] }),
        new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 200 }, children: [new TextRun({ text: b.cap, size: 19, color: '50637A' })] })];
    }
    if (b.t === 'box') {
      const [bg, color, head] = BOX[b.kind], name = new Paragraph({ keepNext: true, spacing: { before: 0, after: 60 }, children: [new TextRun({ text: head, bold: true, color }), ...(b.title && b.kind !== 'miss' ? runs(b.title, { bold: true, color }) : [])] });
      // 코드가 든 상자는 표 안의 표가 되지 않게, 제목만 색 띠로 두고 내용은 밖에 쓴다
      if (b.body.some(x => x.t === 'code')) return [gap(80), band([[bg, [name]]], width), gap(80), ...b.body.flatMap(x => make(x, width))];
      return [gap(80), band([[bg, [name, ...b.body.flatMap(x => make(x, width - 320, { spacing: { before: 40, after: 40, line: 285 } }))]]], width), gap(200)];
    }
    if (b.t === 'q') return [];
    throw new Error(b.t);
  }
  const question = (b, i, o = {}) => new Paragraph({ spacing: { before: 160, after: 120, line: 285 }, indent: { left: 440, hanging: 440 }, children: [new TextRun({ text: `${i + 1}. `, bold: true, color: 'B35F12' }), ...runs(b.text)], ...o });
  const opener = c => [new Paragraph({ heading: HeadingLevel.HEADING_1, pageBreakBefore: true, children: [new Bookmark({ id: c.id, children: [new TextRun(`${label(c)} ${c.title}`.trim())] })] }), new Paragraph({ spacing: { before: 0, after: 280 }, border: { bottom: { style: BorderStyle.SINGLE, size: 24, color: 'FFAB4D', space: 8 } }, children: [new TextRun({ text: c.sub, size: 26, color: '50637A' })] })];
  const last = { id: 'chC', no: 'C', title: '부록 3', sub: '스스로 해 보기의 답' };
  const contents = [new Paragraph({ spacing: { before: 0, after: 240 }, children: [new TextRun({ text: '차례', bold: true, size: 44, color: '142E59' })] }),
    ...[...book, last].map(c => new Paragraph({ tabStops: [{ type: TabStopType.LEFT, position: 900 }, { type: TabStopType.RIGHT, position: W, leader: LeaderType.DOT }], spacing: { before: 100, after: 100 }, children: [new InternalHyperlink({ anchor: c.id, children: [new TextRun({ text: label(c), bold: true, color: 'B35F12' }), new TextRun({ text: `\t${c.title}`, bold: true, color: '142E59' }), new TextRun({ text: `  ${c.sub}`, size: 19, color: '5B6C80' })] }), new TextRun('\t'), new PageReference(c.id)] }))];
  const body = book.flatMap(c => [...opener(c), ...c.body.flatMap(b => make(b)), ...c.body.filter(b => b.t === 'q').map((b, i) => question(b, i))]);
  const ans = [...opener(last), new Paragraph({ children: runs('답은 하나가 아니에요. 결과가 같다면 다르게 써도 맞아요.') }), ...book.flatMap(c => { const qs = c.body.filter(b => b.t === 'q'); return qs.length ? [new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(`${label(c)} ${c.title}`)] }), ...qs.flatMap((b, i) => [question(b, i, { keepNext: true }), ...b.answer.flatMap(x => make(x))])] : []; })];
  const size = { width: 11906, height: 16838 }, head = (n, before, after, color) => ({ run: { font, size: n, bold: true, color }, paragraph: { spacing: { before, after }, keepNext: true } });
  const doc = new Document({
    title, description: sub, creator: 'Coding Lab',
    styles: { default: { document: { run: { font, size: 23, color: '22344A', language: { value: 'en-US', eastAsia: 'ko-KR' } }, paragraph: { spacing: { before: 80, after: 110, line: 300 } } }, heading1: head(46, 0, 60, '142E59'), heading2: head(32, 420, 140, '142E59') } },
    numbering: { config: [{ reference: 'dot', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 440, hanging: 280 } } } }] }, { reference: 'num', levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 480, hanging: 380 } } } }] }] },
    sections: [
      { properties: { page: { size, margin: { top: 0, bottom: 0, left: 0, right: 0, header: 0, footer: 0 } } }, children: [new Paragraph({ spacing: { before: 0, after: 0, line: 240 }, children: [new ImageRun({ type: 'png', data: cover, transformation: { width: 794, height: 1121 }, altText: { title, description: `${title}. ${sub}`, name: '표지' }, floating: { horizontalPosition: { relative: 'page', offset: 0 }, verticalPosition: { relative: 'page', offset: 0 }, behindDocument: true } })] })] },
      { properties: { page: { size, margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } }, footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ size: 19, color: '5B6C80', children: [PageNumber.CURRENT] })] })] }) }, children: [...contents, ...body, ...ans] }
    ]
  });
  writeFileSync(file, await Packer.toBuffer(doc));
}
