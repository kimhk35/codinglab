// 3D 화질 규칙(화면 없이 시험할 수 있는 계산만).
// full = 선명하게, lite = 가볍게(그림자 없음·낮은 해상도), off = 3D 끄기
export const PREFS = [['auto', '자동'], ['full', '선명하게'], ['lite', '가볍게'], ['off', '끄기']];
export const cleanPref = p => (PREFS.some(([id]) => id === p) ? p : 'auto');

// 프레임 사이 시간(ms)들로 1초당 장수를 낸다. 카메라가 날아올 때보다 도착한 뒤가 무거우므로 시간으로 뒤쪽 절반의 평균을 쓴다.
// 1초 넘는 틈은 다른 창에 가 있던 시간으로 보고 빼고, 가장 긴 멈칫 하나도 뺀다.
export function fpsOf(gaps) {
  const g = gaps.filter(x => x > 0 && x < 1000);
  if (!g.length) return null;
  if (g.length > 2) g.splice(g.indexOf(Math.max(...g)), 1);
  const half = g.reduce((a, b) => a + b, 0) / 2;
  let sum = 0, at = g.length;
  while (at > 0 && sum < half) sum += g[--at];
  return 1000 * (g.length - at) / sum;
}
export function nextMode(mode, fps) {
  if (fps === null) return mode;
  if (mode === 'full' && fps < 40) return 'lite';
  if (mode === 'lite' && fps < 28) return 'off';
  return mode;
}
export const startMode = (pref, measured) => (pref !== 'auto' ? pref : cleanPref(measured) === 'auto' ? 'full' : measured);
