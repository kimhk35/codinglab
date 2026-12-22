// 정답·진도 효과(G-3): 별 점수 규칙, 색종이, 정답 소리. 별 = 한 번에(힌트·정답 안 보고, 틀림 3번 미만) ★3 · 힌트를 봤거나 3번 넘게 틀림 ★2 · 정답을 보고 풂 ★1
export const STAR_MISSES = 3;
export function starsFor({ miss = 0, hint = false, saw = false } = {}) {
  if (saw) return 1;
  if (hint || miss >= STAR_MISSES) return 2;
  return 3;
}
export const starText = n => '★'.repeat(n) + '☆'.repeat(3 - n);
export const starWhy = ({ miss = 0, hint = false, saw = false }) =>
  saw ? '정답을 보고 풀어서 별 1개예요. 내일 정답 없이 다시 풀어 ★3에 도전해 보세요.'
    : hint ? '힌트를 보고 풀어서 별 2개예요. 힌트 없이 다시 풀면 ★3이에요.'
      : miss >= STAR_MISSES ? `${miss}번 고쳐서 맞혀 별 2개예요. 더 적게 틀리고 맞히면 ★3이에요.`
        : '힌트 없이 맞혀서 별 3개예요!';

// 색종이: 화면 위에서 떨어진다. 움직임 줄이기를 켠 기기에서는 하지 않는다
export function confetti(big = false) {
  if (typeof document === 'undefined' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layer = document.createElement('div'); layer.className = 'confetti'; layer.setAttribute('aria-hidden', 'true');
  const colors = ['#ffb45f', '#4fb383', '#5b9bd5', '#e05a4a', '#ffd94a', '#b67ad8'], n = big ? 90 : 46;
  for (let i = 0; i < n; i++) {
    const d = document.createElement('i');
    d.style.left = Math.random() * 100 + '%'; d.style.background = colors[i % colors.length];
    d.style.animationDelay = (Math.random() * .45).toFixed(2) + 's'; d.style.animationDuration = (1.3 + Math.random() * .9).toFixed(2) + 's';
    d.style.setProperty('--r', Math.round(360 + Math.random() * 540) + 'deg'); d.style.setProperty('--x', Math.round(Math.random() * 120 - 60) + 'px');
    layer.append(d);
  }
  document.body.append(layer); setTimeout(() => layer.remove(), 2600);
}

// 정답 소리: 기본은 끔(교실에서 시끄럽지 않게). 화면 아래 「정답 소리」로 켠다
const SOUND_KEY = 'coding-lab-sound';
export const soundOn = () => { try { return localStorage.getItem(SOUND_KEY) === 'on'; } catch { return false; } };
export function setSound(on) { try { if (on) localStorage.setItem(SOUND_KEY, 'on'); else localStorage.removeItem(SOUND_KEY); } catch { /* 무시 */ } }
let ctx = null;
export function ding(big = false) {
  if (!soundOn()) return;
  try {
    ctx ??= new (window.AudioContext || window.webkitAudioContext)();
    const notes = big ? [784, 988, 1175, 1568] : [880, 1319], t0 = ctx.currentTime;
    notes.forEach((f, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), t = t0 + i * .11;
      o.type = 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.16, t + .015); g.gain.exponentialRampToValueAtTime(.001, t + .35);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + .4);
    });
  } catch { /* 소리를 못 내는 기기 */ }
}
