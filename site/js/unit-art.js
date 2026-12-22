// 단원 그림(G-2): 단원 번호(u1~u11, p)마다 작은 아이콘. 네 언어가 같은 단원 차례라 한 벌을 같이 쓴다.
// 진한 남색은 var(--art-ink)라 어두운 화면에서 밝게 바뀐다. 코드로 그려서 내려받을 그림이 없다.
const INK = 'var(--art-ink,#16305a)', SUB = 'var(--art-sub,#5a6b7b)';
const ART = {
  u1: `<rect x="18" y="12" width="64" height="44" rx="6" fill="#16283d"/><text x="27" y="31" fill="#ffb45f" font-size="12" font-family="Consolas,monospace">&gt;_</text><text x="27" y="48" fill="#e8f0fa" font-size="11">안녕!</text><rect x="40" y="56" width="20" height="9" fill="#7d93ab"/>`,
  u2: `<rect x="12" y="22" width="32" height="32" rx="6" fill="#3f7fd0"/><text x="28" y="44" fill="#fff" font-size="16" text-anchor="middle" font-weight="700">7</text><text x="50" y="45" font-size="17" fill="${SUB}" text-anchor="middle">+</text><rect x="56" y="22" width="32" height="32" rx="6" fill="#4fb383"/><text x="72" y="44" fill="#fff" font-size="16" text-anchor="middle" font-weight="700">3</text><text x="28" y="68" font-size="10" text-anchor="middle" fill="${SUB}">a</text><text x="72" y="68" font-size="10" text-anchor="middle" fill="${SUB}">b</text>`,
  u3: `<path d="M50 8 L82 33 L50 58 L18 33Z" fill="#ffd8a8" stroke="#e07b00" stroke-width="2.5"/><text x="50" y="38" font-size="14" text-anchor="middle" font-weight="700" fill="#a35a00">?</text><path d="M18 33 H7 V68" stroke="#4fb383" stroke-width="3.5" fill="none"/><path d="M82 33 H93 V68" stroke="#e05a4a" stroke-width="3.5" fill="none"/>`,
  u4: `<path d="M50 12 A25 25 0 1 1 26 45" stroke="#3f7fd0" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M16 39 l10 11 l11 -9" stroke="#3f7fd0" stroke-width="7" fill="none" stroke-linejoin="round" stroke-linecap="round"/><text x="51" y="43" font-size="14" text-anchor="middle" font-weight="800" fill="${INK}">×3</text>`,
  u5: `<g fill="#ffb45f" stroke="#b86d1c" stroke-width="1.6">${[0, 1, 2, 3].map(i => `<rect x="${11 + i * 20}" y="22" width="18" height="26" rx="3"/>`).join('')}</g>${[0, 1, 2, 3].map(i => `<text x="${20 + i * 20}" y="64" font-size="10" text-anchor="middle" fill="${SUB}">${i}</text>`).join('')}`,
  u6: `<rect x="30" y="17" width="40" height="38" rx="7" fill="${INK}"/><text x="50" y="41" fill="var(--art-paper,#fff)" font-size="12" text-anchor="middle" font-weight="700">f( )</text><path d="M5 36 H24" stroke="#4fb383" stroke-width="3.5"/><polygon points="30,36 21,30 21,42" fill="#4fb383"/><path d="M70 36 H89" stroke="#e07b00" stroke-width="3.5"/><polygon points="96,36 87,30 87,42" fill="#e07b00"/>`,
  u7: `<text x="50" y="44" font-size="25" text-anchor="middle" font-weight="800" fill="${INK}">A<tspan fill="#e07b00">b</tspan>c</text><path d="M20 53 H80" stroke="#3f7fd0" stroke-width="3" stroke-dasharray="5 3"/><text x="50" y="69" font-size="10" text-anchor="middle" fill="${SUB}">"Abc"</text>`,
  u8: `<g fill="#5b9bd5">${[0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${23 + c * 19}" y="${10 + r * 19}" width="15" height="15" rx="3" fill-opacity="${.4 + r * .28}"/>`).join('')).join('')}</g>`,
  u9: `<rect x="13" y="12" width="74" height="50" rx="4" fill="var(--art-paper,#fff)" stroke="#7d93ab" stroke-width="1.5"/><rect x="13" y="12" width="74" height="13" rx="3" fill="${INK}"/><path d="M13 37 H87 M13 50 H87 M38 12 V62 M62 12 V62" stroke="#a9bccf" stroke-width="1.3"/>`,
  u10: `${[18, 34, 26, 46, 10].map((h, i) => `<rect x="${14 + i * 14}" y="${64 - h}" width="10" height="${h}" rx="2" fill="${i === 3 ? '#e07b00' : '#5b9bd5'}"/>`).join('')}<circle cx="70" cy="17" r="9" stroke="${INK}" stroke-width="3.5" fill="none"/><path d="M77 24 l9 9" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
  u11: `<path d="M12 22 h42 l13 13 l-13 13 h-42z" fill="#ffd8a8" stroke="#e07b00" stroke-width="1.8"/><circle cx="21" cy="35" r="3.2" fill="var(--art-paper,#fff)"/><text x="39" y="40" font-size="12" text-anchor="middle" font-weight="700" fill="#a35a00">key</text><text x="83" y="40" font-size="13" text-anchor="middle" font-weight="700" fill="${INK}">→값</text><path d="M12 58 h55" stroke="#a9bccf" stroke-width="2.5"/>`,
  p: `<path d="M50 8 l9 19 l21 2 l-16 14 l5 21 l-19 -11 l-19 11 l5 -21 l-16 -14 l21 -2z" fill="#ffd94a" stroke="#e0a800" stroke-width="2.5" stroke-linejoin="round"/>`
};
export const hasArt = id => id in ART;
export function unitArt(id, cls = 'unit-art') {
  const g = ART[id]; if (!g) return null;
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 100 74'); s.setAttribute('class', cls); s.setAttribute('aria-hidden', 'true'); s.innerHTML = g;
  return s;
}
export const unitArtSvg = id => ART[id] ? `<svg viewBox="0 0 100 74" xmlns="http://www.w3.org/2000/svg">${ART[id]}</svg>` : '';
