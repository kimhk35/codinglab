// 글자 크기·읽기 도움(F-3): 화면 글자 4단계 · 코드 글자 4단계 · 줄 간격 넓게 · 읽어 주기(브라우저에 든 무료 목소리).
// 값 = localStorage 'coding-lab-view' { ui: 0~3, code: 0~3, wide, read }. 그리기 전에 theme.js 가 html 에 data-ui·data-code·data-wide 를 먼저 붙인다(번쩍임 없음).
export const VIEW_KEY = 'coding-lab-view';
export const SIZES = ['작게', '보통', '크게', '아주 크게'];
export const VIEW_DEFAULT = { ui: 1, code: 1, wide: false, read: true };
const clamp = v => Math.max(0, Math.min(3, Number.isInteger(v) ? v : 1));
export function loadView(store = localStorage) {
  let v = {}; try { v = JSON.parse(store.getItem(VIEW_KEY) || '{}') || {}; } catch { /* 깨진 값 */ }
  return { ui: clamp(v.ui ?? 1), code: clamp(v.code ?? 1), wide: Boolean(v.wide), read: v.read !== false };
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
  const u = new SpeechSynthesisUtterance(text); u.lang = 'ko-KR'; u.rate = 0.95;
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
