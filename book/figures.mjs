// 책 설명 그림(SVG). 원고의 한 줄 표시(!boxes, !list …)를 그림으로 바꾼다. 숫자·칸 번호가 예제와 정확히 맞아야 해서 코드로 그린다.
// 모든 그림은 같은 규칙: 둥근 칸 + 위→아래 그러데이션 + 옅은 그림자, 강조(*)는 주황, 칸 번호는 책의 시작 번호(base 0 또는 1).
//   !boxes a=3 *b=5 > c=8           이름표 상자(> = 다음 단계)
//   !list scores: 80, *95, 70 > …   한 줄 칸(이름: 값들), 단계가 하나면 칸 번호
//   !grid [A:] 1 2 / 3 *4            표(행렬). 이름을 주면 A(2,1)처럼 이름이 붙음
//   !dict 키=값, 키=값                이름표 → 값
//   !struct p: name=민수, age=14      구조체(한 상자 안 칸마다 이름)
//   !if 조건 | 맞으면 | 아니면         !loop 조건 | 할 일 | 끝나면       !func 입력 | 이름 | 결과
//   !memory a=42@1000 b=7@1004 p=&a@100C   메모리 칸(주소), p=&a 는 a 를 가리키는 화살표
//   !compare 사과, 배, 귤             0부터(Python·C) / 1부터(R·MATLAB) 칸 번호 비교
//   !bars 국어=80 수학=95 *과학=70     막대그래프       !line 1 4 9 16 25   꺾은선 그래프
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const wide = (s, px = 17) => [...String(s)].reduce((a, c) => a + (c.charCodeAt(0) > 0x2e80 ? px : px * .6), 0);
const FONT = 'font-family="Malgun Gothic, Apple SD Gothic Neo, sans-serif"', MONO = 'font-family="Consolas, D2Coding, monospace"';
const INK = '#14305a', SOFT = '#6b7688', OR = '#e8862e', OR2 = '#b8611a';
const text = (x, y, s, o = {}) => `<text x="${x}" y="${y}" ${o.mono ? MONO : FONT} font-size="${o.size || 16}" font-weight="${o.w || 700}" fill="${o.fill || INK}" text-anchor="${o.anchor || 'middle'}">${esc(s)}</text>`;
const star = s => s.startsWith('*') ? ['hot', s.slice(1)] : s === '_' ? ['empty', '?'] : ['main', s];

function kit(color) {
  const id = 'f' + Math.random().toString(36).slice(2, 7), main = color?.main || '#1e4a86', dark = color?.dark || '#14305a', acc = color?.accent || OR;
  // 강조 칸 색 = 책의 강조색(대부분 주황, 책 색이 주황인 MATLAB 은 남색)
  const [h1, h2] = acc === OR ? ['#f6a54e', OR2] : ['#3d64a8', acc];
  const defs = `<defs><linearGradient id="${id}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${main}" stop-opacity=".82"/><stop offset="1" stop-color="${dark}"/></linearGradient>`
    + `<linearGradient id="${id}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${h1}"/><stop offset="1" stop-color="${h2}"/></linearGradient>`
    + `<filter id="${id}s" x="-15%" y="-15%" width="130%" height="150%"><feDropShadow dx="0" dy="2.5" stdDeviation="2.2" flood-color="#14305a" flood-opacity=".22"/></filter></defs>`;
  const fillOf = tone => tone === 'hot' ? `url(#${id}h)` : tone === 'empty' ? '#f1f3f7' : tone === 'soft' ? (color?.soft || '#eaf1fb') : `url(#${id}m)`;
  const cell = (x, y, w, h, label, tone = 'main', o = {}) => `<g filter="url(#${id}s)"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${fillOf(tone)}"${tone === 'empty' ? ' stroke="#c9cfdb" stroke-dasharray="4 3"' : tone === 'soft' ? ` stroke="${main}" stroke-opacity=".45"` : ''}/></g>`
    + text(x + w / 2, y + h / 2 + (o.size || 19) * .36, label, { fill: tone === 'empty' ? '#a5adbb' : tone === 'soft' ? INK : '#fff', size: o.size || 19, mono: o.mono ?? /^[-\d.,'"a-zA-Z_%]+$/.test(label) });
  const arrow = (x1, y1, x2, y2, c = OR, wd = 3) => {
    const a = Math.atan2(y2 - y1, x2 - x1), p = (d, r) => `${(x2 + d * Math.cos(a + r)).toFixed(1)},${(y2 + d * Math.sin(a + r)).toFixed(1)}`;
    return `<path d="M${x1} ${y1}L${(x2 - 9 * Math.cos(a)).toFixed(1)} ${(y2 - 9 * Math.sin(a)).toFixed(1)}" stroke="${c}" stroke-width="${wd}" fill="none" stroke-linecap="round"/><polygon points="${x2},${y2} ${p(-13, .45)} ${p(-13, -.45)}" fill="${c}"/>`;
  };
  const tag = (cx, y, s) => { const w = wide(s, 14) + 18; return `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="24" rx="12" fill="#fff" stroke="#c4cedb" stroke-width="1.3"/>${text(cx, y + 17, s, { size: 13.5, mono: /^[\w.\[\]]+$/.test(s) })}`; };
  const plate = (x, y, w, h, label, kind) => {
    const c = { yes: ['#e6f4ec', '#3d9c70', '#17553a'], no: ['#f1f4f8', '#b8c6d6', INK], warm: ['#fff2e2', OR, '#7a3c10'], ink: [dark, dark, '#fff'] }[kind] || ['#f1f4f8', '#b8c6d6', INK];
    return `<g filter="url(#${id}s)"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2 > 20 ? 12 : h / 2}" fill="${c[0]}" stroke="${c[1]}" stroke-width="1.8"/></g>${text(x + w / 2, y + h / 2 + 6, label, { fill: c[2], size: 15.5 })}`;
  };
  return { id, defs, cell, arrow, tag, plate, main, dark };
}

const KINDS = {
  boxes(body, k) {
    let x = 16, out = '';
    body.split(' > ').forEach((step, n) => {
      if (n) { out += k.arrow(x - 6, 57, x + 30, 57); x += 46; }
      for (const b of step.trim().split(/\s+/)) {
        const [tone, s] = star(b), [name, v] = s.split('='), w = Math.max(76, wide(v, 19) + 28, wide(name, 14) + 22);
        out += k.cell(x, 30, w, 54, v, tone) + k.tag(x + w / 2, 94, name); x += w + 24;
      }
    });
    return [x, 128, out];
  },
  list(body, k, base) {
    const [, name, rest] = body.match(/^(\S+):\s*(.*)$/); let out = text(16, 22, name, { anchor: 'start', size: 15, mono: true, fill: SOFT }), y = 38, W = 0;
    const steps = rest.split(' > ');
    steps.forEach((row, n) => {
      const cells = row.split(',').map(s => star(s.trim())), w = Math.max(62, ...cells.map(c => wide(c[1], 19) + 26)); let x = 16;
      if (n) { out += k.arrow(16 + w / 2, y - 2, 16 + w / 2, y + 22, SOFT, 2.4); y += 30; }
      cells.forEach(([tone, v]) => { out += k.cell(x, y, w, 46, v, tone); x += w + 6; });
      if (steps.length === 1) { cells.forEach((c, i) => { out += text(16 + i * (w + 6) + w / 2, y + 68, `[${i + base}]`, { size: 13.5, fill: SOFT, mono: true, w: 400 }); }); out += text(x + 10, y + 68, '← 칸 번호', { anchor: 'start', size: 13, fill: OR2 }); x += 90; }
      W = Math.max(W, x + 20); y += 52;
    });
    return [W, y + (steps.length === 1 ? 28 : 0), out];
  },
  grid(body, k, base) {
    const m = body.match(/^(\S+):\s*(.*)$/), name = m?.[1], rows = (m ? m[2] : body).split(' / ').map(r => r.trim().split(/\s+/).map(star));
    const cw = Math.max(60, ...rows.flat().map(c => wide(c[1], 19) + 24)), ch = 46, x0 = 96, y0 = 44; let out = '';
    const rowName = j => base ? `${j + base}행` : `${j + base}번 줄`, colName = i => base ? `${i + base}열` : `${i + base}번 칸`;
    rows[0].forEach((_, i) => { out += text(x0 + i * (cw + 6) + cw / 2, 26, colName(i), { size: 13, fill: SOFT }); });
    rows.forEach((r, j) => {
      out += text(x0 - 12, y0 + j * (ch + 6) + ch / 2 + 5, rowName(j), { size: 13, fill: SOFT, anchor: 'end' });
      r.forEach(([tone, v], i) => { out += k.cell(x0 + i * (cw + 6), y0 + j * (ch + 6), cw, ch, v, tone); });
    });
    const W = x0 + rows[0].length * (cw + 6), H = y0 + rows.length * (ch + 6);
    const hot = rows.flatMap((r, j) => r.map((c, i) => c[0] === 'hot' ? [j, i] : null)).filter(Boolean)[0];
    if (name && hot) {
      const label = base ? `${name}(${hot[0] + base},${hot[1] + base})` : `${name}[${hot[0]}][${hot[1]}]`, lw = wide(label, 15) + 26;
      return [W + lw + 40, H + 8, out + `<rect x="${W + 26}" y="${y0 + 6}" width="${lw}" height="34" rx="8" fill="#16233a"/>` + text(W + 26 + lw / 2, y0 + 28, label, { mono: true, size: 15, fill: '#ffc67c' })];
    }
    return [W + 14, H + 8, out];
  },
  dict(body, k) {
    let out = '', y = 26, W = 0;
    for (const pair of body.split(',')) {
      const [kk, v] = pair.trim().split('='), [tone, val] = star(v), w = Math.max(90, wide(val, 18) + 30), tw = Math.max(70, wide(kk, 14) + 22);
      out += k.tag(16 + tw / 2, y + 9, kk) + k.arrow(26 + tw, y + 21, 66 + tw, y + 21, SOFT, 2.4) + k.cell(76 + tw, y, w, 42, val, tone);
      W = Math.max(W, 92 + tw + w); y += 56;
    }
    return [W, y - 6, out];
  },
  struct(body, k) {
    const [, name, rest] = body.match(/^(\S+):\s*(.*)$/), fields = rest.split(',').map(s => { const [f, v] = s.trim().split('='); return f.startsWith('*') ? [f.slice(1), '*' + v] : [f, v]; });
    const fw = Math.max(80, ...fields.map(([f, v]) => Math.max(wide(f, 13) + 20, wide(v.replace(/^\*/, ''), 18) + 26)));
    let out = `<rect x="14" y="30" width="${fields.length * (fw + 8) + 14}" height="104" rx="12" fill="#f6f8fb" stroke="${k.main}" stroke-opacity=".55" stroke-width="1.6"/>` + text(26, 22, name, { anchor: 'start', size: 15, mono: true, fill: k.main });
    fields.forEach(([f, v], i) => { const [tone, val] = star(v), x = 22 + i * (fw + 8); out += text(x + fw / 2, 54, f, { size: 13, mono: true, fill: SOFT }) + k.cell(x, 66, fw, 52, val, tone, { size: 18 }); });
    return [fields.length * (fw + 8) + 40, 146, out];
  },
  if(body, k) {
    const [c, yes, no] = body.split('|').map(s => s.trim()), w = Math.max(170, wide(c, 15) + 70), cy = 64, x2 = w + 100, yw = Math.max(150, wide(yes, 15) + 40);
    let out = `<g filter="url(#${k.id}s)"><polygon points="16,${cy} ${16 + w / 2},${cy - 40} ${16 + w},${cy} ${16 + w / 2},${cy + 40}" fill="#fff4e6" stroke="${OR}" stroke-width="2.2"/></g>` + text(16 + w / 2, cy + 6, c, { size: 15, fill: '#7a3c10', mono: /[<>=]/.test(c) });
    out += k.arrow(18 + w, cy, x2 - 4, cy, SOFT, 2.4) + text((18 + w + x2) / 2, cy - 10, '예', { size: 13.5, fill: '#2f8a5f' }) + k.plate(x2, cy - 24, yw, 48, yes, 'yes');
    const nw = Math.max(150, wide(no || '그냥 지나가기', 15) + 40);
    out += k.arrow(16 + w / 2, cy + 42, 16 + w / 2, cy + 88, SOFT, 2.4) + text(28 + w / 2, cy + 70, '아니요', { size: 13.5, fill: '#b23b2c', anchor: 'start' }) + k.plate(Math.max(6, 16 + w / 2 - nw / 2), cy + 92, nw, 46, no || '그냥 지나가기', 'no');
    return [x2 + yw + 16, cy + 150, out];
  },
  loop(body, k) {
    const [c, todo, end] = body.split('|').map(s => s.trim()), w = Math.max(190, wide(c, 15) + 44), tw = Math.max(140, wide(todo, 15) + 40), ew = Math.max(120, wide(end, 15) + 40), x2 = w + 100;
    const out = k.plate(16, 52, w, 50, c, 'warm') + k.arrow(18 + w, 77, x2 - 4, 77, SOFT, 2.4) + text((18 + w + x2) / 2, 66, '예', { size: 13.5, fill: '#2f8a5f' }) + k.plate(x2, 52, tw, 50, todo, 'yes')
      + `<path d="M${x2 + tw / 2} 50C${x2 + tw / 2} 22 ${16 + w / 2} 22 ${16 + w / 2} 36" stroke="${OR}" stroke-width="3" fill="none" stroke-dasharray="1 0"/>` + k.arrow(16 + w / 2, 34, 16 + w / 2, 50) + text((16 + w / 2 + x2 + tw / 2) / 2, 16, '다시 확인', { size: 13, fill: OR2 })
      + k.arrow(16 + w / 2, 104, 16 + w / 2, 146, SOFT, 2.4) + text(28 + w / 2, 130, '아니요', { size: 13.5, fill: '#b23b2c', anchor: 'start' }) + k.plate(16 + w / 2 - ew / 2, 150, ew, 44, end, 'no');
    return [x2 + tw + 16, 208, out];
  },
  func(body, k) {
    const parts = body.split('|').map(s => s.trim()), w = parts.map(s => Math.max(90, wide(s, 15) + 44));
    let x = 16, out = '';
    parts.forEach((s, i) => {
      if (i) { out += k.arrow(x + 4, 52, x + 40, 52, SOFT, 2.4); x += 48; }
      out += i === 1 && parts.length === 3 ? k.cell(x, 20, w[i] + 20, 64, s, 'hot', { size: 17 }) : k.plate(x, 28, w[i], 48, s, i === parts.length - 1 ? 'yes' : 'no');
      x += w[i] + (i === 1 && parts.length === 3 ? 20 : 0);
    });
    return [x + 16, 100, out];
  },
  memory(body, k) {
    const cells = body.trim().split(/\s+/).map(s => { const [, name, v, addr] = s.match(/^\*?([^=]+)=([^@]+)@(\S+)$/); return { name, v, addr, hot: s.startsWith('*') }; });
    const w = Math.max(96, ...cells.map(c => wide(c.v.replace('&', '0x'), 18) + 30)); let out = '';
    cells.forEach((c, i) => {
      const x = 20 + i * (w + 12), ptr = c.v.startsWith('&');
      out += text(x + w / 2, 24, '0x' + c.addr, { size: 12.5, mono: true, fill: SOFT, w: 400 });
      const shown = ptr ? '0x' + (cells.find(o => o.name === c.v.slice(1))?.addr || '?') : c.v;
      out += k.cell(x, 32, w, 56, shown, ptr ? 'hot' : c.v === '?' ? 'empty' : 'soft', { size: ptr ? 15 : 20 }) + text(x + w / 2, 110, c.name, { size: 14, mono: true, fill: ptr ? OR2 : k.main });
    });
    let H = 124;
    cells.forEach((c, i) => {
      if (!c.v.startsWith('&')) return;
      const j = cells.findIndex(o => o.name === c.v.slice(1)); if (j < 0) return;
      const xa = 20 + i * (w + 12) + w / 2, xb = 20 + j * (w + 12) + w / 2;
      out += `<path d="M${xa} 118 C${xa} 168 ${xb} 168 ${xb} 126" stroke="${OR}" stroke-width="3" fill="none"/>` + `<polygon points="${xb},118 ${xb - 6},130 ${xb + 6},130" fill="${OR}"/>`;
      out += text((xa + xb) / 2, 176, `${c.name} 는 ${c.v.slice(1)} 의 주소를 담아요`, { size: 13, fill: OR2 }); H = 188;
    });
    return [20 + cells.length * (w + 12) + 8, H, out];
  },
  compare(body, k) {
    const vals = body.split(',').map(s => s.trim()), w = Math.max(60, ...vals.map(v => wide(v, 17) + 24)); let out = '';
    [['Python · C', 0, '#2b4f88'], ['R · MATLAB', 1, '#22705e']].forEach(([who, b, c], r) => {
      const y = 24 + r * 96;
      out += text(16, y + 28, who, { anchor: 'start', size: 13.5, fill: c });
      vals.forEach((v, i) => { const x = 116 + i * (w + 6); out += `<g filter="url(#${k.id}s)"><rect x="${x}" y="${y}" width="${w}" height="42" rx="7" fill="${c}"/></g>` + text(x + w / 2, y + 27, v, { fill: '#fff', size: 16 }) + text(x + w / 2, y + 62, String(i + b), { mono: true, size: 14, fill: c }); });
    });
    const x = 116 + w / 2;
    return [116 + vals.length * (w + 6) + 16, 214, out + `<path d="M${x} 92 v24" stroke="${OR}" stroke-width="2" stroke-dasharray="4 3"/>` + text(x + 10, 108, '같은 칸, 다른 번호', { anchor: 'start', size: 12.5, fill: OR2 })];
  },
  bars(body, k) {
    const items = body.trim().split(/\s+/).map(s => { const [tone, t] = star(s), [name, v] = t.includes('=') ? t.split('=') : ['', t]; return { tone, name, v: +v }; });
    const max = Math.max(...items.map(i => i.v)), H = 170, bw = 46; let out = `<path d="M40 ${20 + H} H${50 + items.length * (bw + 18)}" stroke="#b8c2d0" stroke-width="1.5"/>`;
    items.forEach((it, i) => { const h = Math.max(4, it.v / max * (H - 20)), x = 50 + i * (bw + 18); out += k.cell(x, 20 + H - h, bw, h, '', it.tone) + text(x + bw / 2, 14 + H - h, it.v, { size: 13.5, mono: true, fill: INK }) + (it.name ? text(x + bw / 2, 40 + H, it.name, { size: 13, fill: SOFT }) : ''); });
    return [60 + items.length * (bw + 18), H + 50, out];
  },
  line(body, k) {
    const vs = body.trim().split(/\s+/).map(Number), max = Math.max(...vs), min = Math.min(0, ...vs), W = Math.max(300, vs.length * 52), H = 170;
    const px = i => 50 + i * ((W - 70) / Math.max(1, vs.length - 1)), py = v => 30 + (H - 34) * (1 - (v - min) / (max - min || 1));
    let out = `<path d="M44 ${16 + H - 20} H${W}" stroke="#b8c2d0" stroke-width="1.5"/><path d="M44 12 V${H - 4}" stroke="#b8c2d0" stroke-width="1.5"/>`;
    out += `<polyline points="${vs.map((v, i) => `${px(i)},${py(v)}`).join(' ')}" fill="none" stroke="${k.main}" stroke-width="3" stroke-linejoin="round"/>`;
    vs.forEach((v, i) => { out += `<circle cx="${px(i)}" cy="${py(v)}" r="5" fill="${OR}" stroke="#fff" stroke-width="2"/>` + text(px(i), py(v) - 11, v, { size: 12.5, mono: true, fill: INK }); });
    return [W + 16, H + 12, out];
  }
};

// 그림 하나: { svg, w, h }. book = BOOKS 의 한 권(색·시작 번호)
export function figure({ kind, body, cap }, book = {}) {
  if (!KINDS[kind]) throw new Error('모르는 그림 종류: ' + kind);
  const k = kit(book.color), [w, h, inner] = KINDS[kind](body, k, book.base ?? 0);
  return { w: Math.ceil(w), h: Math.ceil(h), svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Math.ceil(w)} ${Math.ceil(h)}" width="${Math.ceil(w)}" height="${Math.ceil(h)}" role="img" aria-label="${esc(cap)}">${k.defs}${inner}</svg>` };
}
