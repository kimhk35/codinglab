// 책 그림(SVG). 원고의 한 줄 표시(!boxes, !list …)를 입체 상자 그림으로 바꾼다.
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const wide = (s, px = 17) => [...String(s)].reduce((a, c) => a + (c.charCodeAt(0) > 0x2e80 ? px : px * .58), 0);
const FONT = 'font-family="Malgun Gothic, Apple SD Gothic Neo, sans-serif"';
const text = (x, y, s, o = {}) => `<text x="${x}" y="${y}" ${FONT} font-size="${o.size || 17}" font-weight="${o.w || 700}" fill="${o.fill || '#142e59'}" text-anchor="${o.anchor || 'middle'}">${esc(s)}</text>`;
const arrow = (x1, y1, x2, y2, c = '#e8862e') => {
  const a = Math.atan2(y2 - y1, x2 - x1), p = (d, r) => `${(x2 + d * Math.cos(a + r)).toFixed(1)},${(y2 + d * Math.sin(a + r)).toFixed(1)}`;
  return `<path d="M${x1} ${y1}L${x2 - 8 * Math.cos(a)} ${y2 - 8 * Math.sin(a)}" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/><polygon points="${x2},${y2} ${p(-14, .5)} ${p(-14, -.5)}" fill="${c}"/>`;
};
const TONE = { blue: ['#3f6db3', '#5f8cd0', '#2b4f88'], green: ['#3d9c70', '#64c194', '#27704e'], orange: ['#f0a13c', '#ffc67c', '#b86d1c'], navy: ['#1e3f74', '#355f9f', '#122a52'] };
// 입체 상자: 앞면 (x,y,w,h), 위·옆면 깊이 d
function cube(x, y, w, h, tone, label, d = 12, size = 19) {
  const [f, t, s] = TONE[tone];
  return `<polygon points="${x},${y} ${x + d},${y - d} ${x + w + d},${y - d} ${x + w},${y}" fill="${t}"/><polygon points="${x + w},${y} ${x + w + d},${y - d} ${x + w + d},${y + h - d} ${x + w},${y + h}" fill="${s}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>${text(x + w / 2, y + h / 2 + size * .36, label, { fill: '#fff', size })}`;
}
const tag = (cx, y, s) => { const w = wide(s, 15) + 18; return `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="25" rx="5" fill="#fff" stroke="#b8c6d6" stroke-width="1.5"/>${text(cx, y + 18, s, { size: 15 })}`; };
const plate = (x, y, w, h, fill, edge, label, color = '#142e59') => `<rect x="${x}" y="${y + 6}" width="${w}" height="${h}" rx="11" fill="${edge}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="11" fill="${fill}"/>${text(x + w / 2, y + h / 2 + 6, label, { fill: color })}`;
const star = s => s.startsWith('*') ? ['green', s.slice(1)] : ['blue', s];

const KINDS = {
  boxes(body) {
    let x = 16, out = '';
    body.split(' > ').forEach((step, k) => {
      if (k) { out += arrow(x - 4, 58, x + 34, 58); x += 52; }
      for (const b of step.trim().split(/\s+/)) {
        const [tone, s] = star(b), [name, v] = s.split('='), w = Math.max(78, wide(v, 19) + 26, wide(name, 15) + 20);
        out += cube(x, 30, w, 54, tone, v) + tag(x + w / 2, 92, name); x += w + 30;
      }
    });
    return [x, 124, out];
  },
  list(body) {
    const [, name, rest] = body.match(/^(\S+):\s*(.*)$/); let out = text(16, 24, name, { anchor: 'start', size: 16 }), y = 46, W = 0;
    rest.split(' > ').forEach((row, k) => {
      const cells = row.split(',').map(s => star(s.trim())), w = Math.max(66, ...cells.map(c => wide(c[1], 19) + 24)); let x = 16;
      if (k) { out += arrow(16 + w / 2, y - 4, 16 + w / 2, y + 24); y += 46; }
      cells.forEach(([tone, v]) => { out += cube(x, y, w, 46, tone, v); x += w + 3; });
      if (!rest.includes(' > ')) { cells.forEach((c, i) => { out += text(16 + i * (w + 3) + w / 2, y + 70, i, { size: 16, fill: '#b35f12' }); }); out += text(x + 22, y + 70, '← 칸 번호', { anchor: 'start', size: 14, fill: '#b35f12', w: 400 }); x += 110; }
      W = Math.max(W, x + 24); y += 54;
    });
    return [W, y + (rest.includes(' > ') ? 4 : 26), out];
  },
  grid(body) {
    const rows = body.split(' / ').map(r => r.trim().split(/\s+/).map(star)); let out = '';
    rows[0].forEach((c, i) => { out += text(142 + i * 69, 24, `${i}번 칸`, { size: 14, fill: '#b35f12' }); });
    rows.forEach((r, j) => { out += text(92, 80 + j * 62, `${j}번 줄`, { size: 14, fill: '#b35f12', anchor: 'end' }); r.forEach(([tone, v], i) => { out += cube(108 + i * 69, 52 + j * 62, 64, 46, tone, v); }); });
    return [108 + rows[0].length * 69 + 30, 52 + rows.length * 62 + 2, out];
  },
  dict(body) {
    let out = '', y = 34, W = 0;
    for (const pair of body.split(',')) { const [k, v] = pair.trim().split('='), w = Math.max(90, wide(v, 19) + 30); out += tag(70, y + 8, k) + arrow(112, y + 21, 156, y + 21) + cube(166, y, w, 42, 'blue', v); W = Math.max(W, 166 + w + 30); y += 62; }
    return [W, y - 10, out];
  },
  if(body) {
    const [c, yes, no] = body.split('|').map(s => s.trim()), w = Math.max(170, wide(c) + 70), x2 = w + 110, yw = Math.max(150, wide(yes) + 40), cy = 60;
    let out = `<polygon points="16,${cy + 6} ${16 + w / 2},${cy - 36} ${16 + w},${cy + 6} ${16 + w / 2},${cy + 48}" fill="#b86d1c"/><polygon points="16,${cy} ${16 + w / 2},${cy - 42} ${16 + w},${cy} ${16 + w / 2},${cy + 42}" fill="#ffc67c"/>${text(16 + w / 2, cy + 6, c)}`;
    out += arrow(20 + w, cy, x2 - 6, cy) + text((20 + w + x2) / 2 - 4, cy - 12, '맞으면', { size: 14, fill: '#27704e' }) + plate(x2, cy - 24, yw, 48, '#d8f2e4', '#8fcbaa', yes, '#17553a');
    out += arrow(16 + w / 2, cy + 52, 16 + w / 2, cy + 96) + text(28 + w / 2, cy + 78, '아니면', { size: 14, fill: '#a33b2c', anchor: 'start' });
    const nw = Math.max(150, wide(no || '그냥 지나가기') + 40); out += plate(Math.max(6, 16 + w / 2 - nw / 2), cy + 100, nw, 48, '#e8eef6', '#b8c6d6', no || '그냥 지나가기');
    return [x2 + yw + 16, cy + 160, out];
  },
  loop(body) {
    const [c, todo, end] = body.split('|').map(s => s.trim()), w = Math.max(190, wide(c) + 40), tw = Math.max(140, wide(todo) + 40), ew = Math.max(120, wide(end) + 40), x2 = w + 110;
    const out = plate(16, 50, w, 52, '#ffdcae', '#b86d1c', c, '#4a2c08') + arrow(20 + w, 70, x2 - 6, 70) + text((20 + w + x2) / 2, 58, '네', { size: 14, fill: '#27704e' }) + plate(x2, 50, tw, 52, '#d8f2e4', '#8fcbaa', todo, '#17553a')
      + `<path d="M${x2 + tw / 2} 46C${x2 + tw / 2} 2 ${16 + w / 2} 2 ${16 + w / 2} 32" stroke="#e8862e" stroke-width="4" fill="none"/>` + arrow(16 + w / 2, 30, 16 + w / 2, 46) + text((16 + w / 2 + x2 + tw / 2) / 2, 32, '다시 물어보기', { size: 14, fill: '#b35f12' })
      + arrow(16 + w / 2, 112, 16 + w / 2, 150) + text(28 + w / 2, 136, '아니요', { size: 14, fill: '#a33b2c', anchor: 'start' }) + plate(16 + w / 2 - ew / 2, 154, ew, 46, '#e8eef6', '#b8c6d6', end);
    return [x2 + tw + 16, 212, out];
  },
  func(body) {
    const [a, f, b] = body.split('|').map(s => s.trim()), w = [a, f, b].map(s => Math.max(90, wide(s) + 44)); let x = 16, out = plate(x, 26, w[0], 50, '#e8eef6', '#b8c6d6', a);
    x += w[0]; out += arrow(x + 6, 51, x + 46, 51); x += 54; out += cube(x, 18, w[1] + 20, 66, 'orange', f, 14); x += w[1] + 34; out += arrow(x + 6, 51, x + 46, 51); x += 54; out += plate(x, 26, w[2], 50, '#d8f2e4', '#8fcbaa', b, '#17553a');
    return [x + w[2] + 16, 96, out];
  }
};
// 그림 하나: { svg, w, h }
export function figure({ kind, body, cap }) {
  const [w, h, inner] = KINDS[kind](body);
  return { w: Math.ceil(w), h: Math.ceil(h), svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Math.ceil(w)} ${Math.ceil(h)}" width="${Math.ceil(w)}" height="${Math.ceil(h)}" role="img" aria-label="${esc(cap)}">${inner}</svg>` };
}
export const coverArt = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 250" role="img" aria-label="값 상자 그림">${cube(30, 120, 96, 96, 'blue', 'a', 26, 44)}${cube(160, 120, 96, 96, 'blue', 'b', 26, 44)}${text(325, 186, '→', { size: 54, fill: '#ffc67c' })}${cube(366, 76, 140, 140, 'orange', 'a+b', 36, 46)}</svg>`;
