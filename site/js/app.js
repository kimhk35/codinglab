import { drawArt } from './art.js';

const $ = id => document.getElementById(id);
function node(tag, cls, txt) { const el = document.createElement(tag); if (cls) el.className = cls; if (txt !== undefined) el.textContent = txt; return el; }

export const tracks = {
  py: { name: 'Python', mark: 'Py', note: '간결한 문법으로 시작', color: '#2d71b3', ready: true },
  r: { name: 'R', mark: 'R', note: '데이터와 기초 통계', color: '#387d67', ready: false },
  c: { name: 'C', mark: 'C', note: '자료형과 연산의 기초', color: '#845da6', ready: false },
  m: { name: 'MATLAB', mark: 'M', note: '수치 계산과 벡터 (코드 보기)', color: '#b85c23', ready: false }
};
let lang = 'py';

function paintTracks() {
  const root = $('trackList'); root.replaceChildren();
  for (const [id, t] of Object.entries(tracks)) {
    const b = node('button', 'track'); b.setAttribute('aria-pressed', String(id === lang));
    b.style.setProperty('--ink', t.color); b.style.setProperty('--tint', t.color + '19');
    const mk = node('span', 'lang-mark', t.mark); mk.setAttribute('aria-hidden', 'true');
    const info = node('span'); info.append(node('strong', '', t.name), node('small', '', t.ready ? t.note : '준비 중'));
    b.append(mk, info); if (id === lang) b.append(node('i', 'sel'));
    b.disabled = !t.ready;
    root.append(b);
  }
}

paintTracks();
drawArt($('art'));
$('startBtn').onclick = () => $('work').scrollIntoView();
