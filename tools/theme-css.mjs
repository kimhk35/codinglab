// 다크 모드 색 만들기: style.css 의 밝은 바탕·진한 글자·연한 테두리 색을 이름표(var)로 바꾸고, 어두운 짝 색을 계산해 맨 끝에 적는다.
// 밝은 화면은 원래 색 그대로. 다시 돌려도 된다(새로 들어온 색만 더한다). 사용: node tools/theme-css.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const FILE = new URL('../site/css/style.css', import.meta.url);
const START = '/* ==== 테마 색(자동, tools/theme-css.mjs — 손으로 고치지 말 것) ==== */', END = '/* ==== 테마 색 끝 ==== */';
let css = readFileSync(FILE, 'utf8');
const cut = css.indexOf(START); if (cut >= 0) css = css.slice(0, cut).trimEnd() + '\n';

const hex6 = h => { h = h.replace('#', '').toLowerCase(); return h.length === 3 ? [...h].map(c => c + c).join('') : h; };
function hsl(h) {
  const n = parseInt(hex6(h), 16), r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  if (!d) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1)), hh = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [(hh * 60 + 360) % 360, s, l];
}
function toHex([h, s, l]) {
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return '#' + [r, g, b].map(v => Math.round((v + m) * 255).toString(16).padStart(2, '0')).join('');
}
// 역할별 어두운 짝
// 색 없는 흰색·회색은 사이트의 남색 쪽으로 물들인다
const tint = ([h, s, l]) => s < .08 ? [214, .5, l] : [h, s, l];
const DARK0 = {
  bg: ([h, s, l]) => [h, Math.min(s, .6) * .45, .115 + (1 - l) * .6],     // 판 바탕: 흰색 → 짙은 남색
  up: ([h, s, l]) => [h, Math.min(s, .6) * .45, .21 + (1 - l) * .6],      // 단추(그라데이션): 판보다 한 단 밝게
  fg: ([h, s, l]) => [h, Math.min(s, .6) * .55, .93 - l * .5],            // 글자: 진한 남색 → 밝은 회청색
  bd: ([h, s, l]) => [h, Math.min(s, .5) * .5, .2 + (1 - l) * .5],        // 테두리
  sh: ([h, s]) => [h, Math.min(s, .5) * .5, .045]                          // 단추 밑 그림자
};
const DARK = Object.fromEntries(Object.entries(DARK0).map(([k, f]) => [k, c => f(tint(c))]));
const isLight = c => hsl(c)[2] >= .78;
const COLOR = /#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b|\bwhite\b/g;
const used = new Map();   // 이름 → [역할, 원래 색]
const name = (role, c) => { const h = hex6(c === 'white' ? '#fff' : c), k = `--${role}-${h}`; used.set(k, [role, '#' + h]); return `var(${k})`; };

// 순서도 그림 칸은 종이처럼 밝게 둔다(그림 안 색이 밝은 바탕용)
const KEEP = /flow-view|flow-big|#errMark|#lineMark|data-theme|\.k3d|\.stair/;   // 3D 물체(흰 단추·블록) 위 글자는 늘 진하게
css = css.replace(/([^{}]+)\{([^{}]*)\}/g, (all, sel, body) => {
  if (KEEP.test(sel) || /^\s*@/.test(sel)) return all;
  const parts = body.split(';');
  const bgVals = parts.filter(p => /^\s*background(-color)?\s*:/.test(p)).map(p => p.slice(p.indexOf(':') + 1));
  // 바탕에 밝지 않은 색(주황 단추·남색 띠)이 하나라도 있으면 이 규칙은 건드리지 않는다
  const accent = bgVals.some(v => (v.match(COLOR) || []).some(c => !isLight(c === 'white' ? '#fff' : c)));
  if (accent) return all;
  const out = parts.map(p => {
    const i = p.indexOf(':'); if (i < 0) return p;
    const prop = p.slice(0, i).trim(), val = p.slice(i + 1);
    let role = null, test = null;
    if (/^background(-color)?$/.test(prop)) { role = /gradient/.test(val) ? 'up' : 'bg'; test = isLight; }
    else if (prop === 'color') { role = 'fg'; test = c => c !== 'white' && hsl(c)[2] <= .5; }
    else if (/^(border(-(top|bottom|left|right))?(-color)?|outline)$/.test(prop)) { role = 'bd'; test = c => { const [, s, l] = hsl(c === 'white' ? '#fff' : c); return l >= .7 && s < .45; }; }
    else if (prop === 'box-shadow') { role = 'sh'; test = c => { const [, s, l] = hsl(c === 'white' ? '#fff' : c); return l >= .55 && l < .95 && s < .4; }; }
    if (!role) return p;
    return p.slice(0, i + 1) + val.replace(COLOR, c => test(c === 'white' && role !== 'fg' ? '#fff' : c) ? name(role, c) : c);
  });
  return sel + '{' + out.join(';') + '}';
});
// 예전에 바꿔 둔 이름표도 다시 모은다
for (const m of css.matchAll(/var\(--(bg|up|fg|bd|sh)-([0-9a-f]{6})\)/g)) used.set(`--${m[1]}-${m[2]}`, [m[1], '#' + m[2]]);

const keys = [...used.keys()].sort();
const light = keys.map(k => `${k}:${used.get(k)[1]}`).join(';');
const dark = keys.map(k => { const [role, c] = used.get(k); return `${k}:${toHex(DARK[role](hsl(c)))}`; }).join(';');
css += `${START}
:root{${light}}
html[data-theme=dark]{color-scheme:dark;${dark}}
${END}
`;
writeFileSync(FILE, css);
console.log('이름표', keys.length, '개');
