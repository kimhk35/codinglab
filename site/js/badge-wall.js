// 업적·배지(F-2) 화면: 배지 벽(창 #badgePanel 안 #badgeBody)과 새 배지 알림(#badgeToast).
import { BADGES, BADGE_CATS, badgeProgress } from './badges.js';
const node = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

export function renderBadgeWall(root, { have = {}, fresh = null, ctx = null } = {}) {
  root.replaceChildren();
  const got = BADGES.filter(b => have[b.id]).length;
  const head = node('div', 'bw-head');
  const bar = node('div', 'bw-bar'); const fill = node('i'); fill.style.width = (got / BADGES.length * 100) + '%'; bar.append(fill);
  head.append(node('b', '', `🏅 ${got} / ${BADGES.length}`), bar, node('small', '', got ? '받은 배지는 색으로, 아직인 배지는 흐리게 보여요.' : '실습을 하나 끝내면 첫 배지를 받아요!'));
  root.append(head);
  for (const cat of BADGE_CATS) {
    const list = BADGES.filter(b => b.cat === cat.id);
    root.append(node('h3', 'bw-cat', `${cat.name} ${list.filter(b => have[b.id]).length} / ${list.length}`));
    const grid = node('div', 'bw-grid');
    for (const b of list) {
      const on = Boolean(have[b.id]), hide = b.secret && !on;
      const card = node('div', 'bw-card' + (on ? ' on' : '') + (b.id === fresh ? ' fresh' : '')); card.dataset.badge = b.id;
      card.append(node('i', '', hide ? '❓' : b.icon), node('b', '', hide ? '???' : b.name), node('small', '', hide ? '숨은 배지 — 해 보면 알게 돼요' : b.how));
      const pg = !on && ctx ? badgeProgress(b, ctx) : null; // Q-3 ⑤ 얼마나 왔나
      if (pg && pg.need > 1) { const pb = node('span', 'bw-prog'); const pf = node('i'); pf.style.width = (pg.now / pg.need * 100) + '%'; pb.append(pf); card.append(pb, node('em', 'bw-left', `${pg.now} / ${pg.need}`)); }
      if (on) { const t = new Date(have[b.id]); card.append(node('em', '', `${t.getMonth() + 1}월 ${t.getDate()}일`)); card.title = `${b.name} — ${b.how}`; }
      grid.append(card);
    }
    root.append(grid);
  }
}

// 새 배지 알림: 여러 개면 차례로 하나씩(2.6초씩). onOpen 이 있으면 누르면 배지 벽이 열린다.
const queue = []; let busy = false;
export function toastBadges(list, onOpen) {
  queue.push(...list); if (!busy) next(onOpen);
}
function next(onOpen) {
  const b = queue.shift(), box = document.getElementById('badgeToast');
  if (!b || !box) { busy = false; return; }
  busy = true;
  box.replaceChildren(node('i', '', b.icon), node('span', '', '새 배지!'), node('b', '', b.name));
  box.onclick = () => onOpen?.(b.id);
  box.hidden = false; box.classList.remove('go'); void box.offsetWidth; box.classList.add('go');
  setTimeout(() => { box.hidden = true; next(onOpen); }, 2600);
}
