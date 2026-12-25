// 글자 크기·읽기 도움(F-3): 화면 글자 4단계 · 코드 글자 4단계 · 줄 간격 넓게 · 읽어 주기(브라우저에 든 무료 목소리).
// 값 = localStorage 'coding-lab-view' { ui: 0~3, code: 0~3, wide, read, rate(읽는 빠르기 0.8·1·1.25, Q-3 ③) }. 그리기 전에 theme.js 가 html 에 data-ui·data-code·data-wide 를 먼저 붙인다(번쩍임 없음).
export const VIEW_KEY = 'coding-lab-view';
export const SIZES = ['작게', '보통', '크게', '아주 크게'];
export const VIEW_DEFAULT = { ui: 1, code: 1, wide: false, read: true, rate: 1 };
export const RATES = [[0.8, '느리게'], [1, '보통'], [1.25, '빠르게']];
const clamp = v => Math.max(0, Math.min(3, Number.isInteger(v) ? v : 1));
export function loadView(store = localStorage) {
  let v = {}; try { v = JSON.parse(store.getItem(VIEW_KEY) || '{}') || {}; } catch { /* 깨진 값 */ }
  const rate = RATES.some(r => r[0] === v.rate) ? v.rate : 1;
  return { ui: clamp(v.ui ?? 1), code: clamp(v.code ?? 1), wide: Boolean(v.wide), read: v.read !== false, rate };
}
export function applyView(v, root = document.documentElement) {
  root.dataset.ui = String(v.ui); root.dataset.code = String(v.code);
  if (v.wide) root.dataset.wide = '1'; else delete root.dataset.wide;
  root.classList.toggle('no-read', !v.read || !canSpeak());
}
export function saveView(v, store = localStorage) { store.setItem(VIEW_KEY, JSON.stringify(v)); applyView(v); document.dispatchEvent(new CustomEvent('viewchange', { detail: v })); }

// ---------- 읽어 주기 ----------
export const canSpeak = () => typeof speechSynthesis !== 'undefined' && typeof SpeechSynthesisUtterance !== 'undefined';
// 읽기 좋게: 코드 기호·줄바꿈 정리, 너무 길면 자름
export function speakText(parts) {
  return parts.filter(Boolean).join('. ').replace(/\s+/g, ' ').replace(/[_*`#]+/g, ' ').replace(/→/g, ' 은 ').trim().slice(0, 1200);
}
let speaking = null;
export function speak(text, btn = null) {
  if (!canSpeak()) return false;
  if (speaking && speechSynthesis.speaking) { speechSynthesis.cancel(); const was = speaking; speaking = null; if (was === btn) return true; }
  const u = new SpeechSynthesisUtterance(text); u.lang = 'ko-KR'; u.rate = 0.95 * loadView().rate;
  const ko = speechSynthesis.getVoices().find(v => /^ko/i.test(v.lang)); if (ko) u.voice = ko;
  speaking = btn; btn?.classList.add('speaking');
  u.onend = u.onerror = () => { btn?.classList.remove('speaking'); if (speaking === btn) speaking = null; };
  speechSynthesis.speak(u); return true;
}
export function stopSpeak() { if (canSpeak()) speechSynthesis.cancel(); speaking = null; document.querySelectorAll('.speaking').forEach(b => b.classList.remove('speaking')); }
// 🔊 단추 하나 만들기: getText() 로 읽을 글을 그때그때 받는다
export function readButton(getText, label = '읽어 주기') {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'read-btn'; b.textContent = '🔊'; b.title = label + ' (한 번 더 누르면 멈춤)'; b.setAttribute('aria-label', label);
  b.onclick = e => { e.stopPropagation(); speak(getText(), b); };
  return b;
}

// ---------- 코드·결과 읽어 주기(Q-3 ③) ----------
// 코드 한 줄을 소리 내어 읽기 좋은 말로: 기호는 말로, 앞 빈칸은 「들여쓰기」, 글자(따옴표 안)는 「글자 …」.
const SYM = [
  ['**', ' 제곱 '], ['//', null], ['==', ' 같다 '], ['!=', ' 같지 않다 '], ['~=', ' 같지 않다 '], ['<=', ' 작거나 같다 '], ['>=', ' 크거나 같다 '], ['<-', ' 에 담기 '],
  ['&&', ' 그리고 '], ['||', ' 또는 '], ['+=', ' 에 더해 담기 '], ['-=', ' 에서 빼서 담기 '], ['++', ' 하나 더하기 '], ['%%', ' 나머지 '], ['%/%', ' 몫 '],
  ['=', ' 에 담기 '], ['+', ' 더하기 '], ['-', ' 빼기 '], ['*', ' 곱하기 '], ['/', ' 나누기 '], ['%', ' 나머지 '], ['<', ' 보다 작다 '], ['>', ' 보다 크다 '],
  ['(', ' 괄호 열고 '], [')', ' 괄호 닫고 '], ['[', ' 대괄호 열고 '], [']', ' 대괄호 닫고 '], ['{', ' 중괄호 열고 '], ['}', ' 중괄호 닫고 '],
  [',', ' 쉼표 '], [':', ' 콜론 '], [';', ' 세미콜론 '], ['.', ' 점 '], ['&', ' 앤드 '], ['!', ' 아니다 '], ['^', ' 제곱 '], ["'", ' 뒤집기 ']
];
export function codeToSpeech(line, lang = 'py') {
  const raw = String(line ?? '');
  if (!raw.trim()) return '빈 줄';
  const ind = raw.length - raw.trimStart().length, unit = lang === 'py' ? 4 : 2;
  let s = raw.trimStart(), out = [];
  if (ind) out.push(`들여쓰기 ${Math.max(1, Math.round(ind / unit))}칸`);
  const cm = { py: '#', r: '#', c: '//', m: '%' }[lang] || '#';
  let i = 0, word = '';
  const flush = () => { if (word) { out.push(word); word = ''; } };
  while (i < s.length) {
    const ch = s[i];
    if (s.startsWith(cm, i) && !(lang === 'py' && false)) { flush(); out.push('주석 ' + s.slice(i + cm.length).trim()); break; }
    if (ch === '"' || (ch === "'" && lang !== 'm' && lang !== 'c') || (ch === "'" && lang === 'c') || (ch === "'" && lang === 'm' && !/[\w)\]]/.test(s[i - 1] || ''))) {
      flush(); const end = s.indexOf(ch, i + 1), body = end < 0 ? s.slice(i + 1) : s.slice(i + 1, end);
      out.push('글자 ' + (body.replace(/\\n/g, ' 줄바꿈 ').replace(/%d|%s|%f|%\.\df/g, m => ' 칸 ').trim() || '빈 글자') + (end < 0 ? ' 닫는 따옴표 없음' : ''));
      i = end < 0 ? s.length : end + 1; continue;
    }
    if (/\s/.test(ch)) { flush(); i++; continue; }
    const sym = SYM.find(([t]) => s.startsWith(t, i) && !(t === '//' && lang !== 'py'));
    if (sym && !(lang === 'r' && sym[0] === '.' && /\w/.test(s[i - 1] || '') && /\w/.test(s[i + 1] || ''))) {
      flush(); out.push((sym[1] ?? (lang === 'py' ? ' 몫 ' : ' 주석 ')).trim()); i += sym[0].length; continue;
    }
    word += ch; i++;
  }
  flush();
  return out.join(', ').replace(/\s+/g, ' ');
}
// 결과 읽기: 줄 수 + 줄마다(최대 12줄)
export function outputToSpeech(text) {
  const lines = String(text ?? '').replace(/\s+$/, '').split('\n');
  if (!lines.join('').trim()) return '출력된 값이 없어요.';
  const head = `실행 결과는 ${lines.length}줄이에요.`;
  const body = lines.slice(0, 12).map((l, i) => `${i + 1}번째 줄, ${l.trim() || '빈 줄'}.`).join(' ');
  return head + ' ' + body + (lines.length > 12 ? ` 나머지 ${lines.length - 12}줄은 화면에서 확인해요.` : '');
}
