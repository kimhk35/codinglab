// 예제 갤러리(C-6) 화면: 창(#galleryPanel) 안의 분야 탭·작품 목록(작은 결과 미리보기)·자세히(코드·결과·도전 3개·가져가기).
// 자료는 gallery/index.js, 검사 규칙은 gallery-check.js.
import { GALLERY_CATS } from './gallery/index.js';

const node = (tag, cls, txt) => { const el = document.createElement(tag); if (cls) el.className = cls; if (txt !== undefined) el.textContent = txt; return el; };
const stars = lv => '★'.repeat(lv) + '☆'.repeat(3 - lv);
const catOf = id => GALLERY_CATS.find(c => c.id === id);

// opts: { works, start:{ id?, cat? }, outLabel?, unitName(u), onTake(w)?(없으면 「코드 복사」), onCard(u)?, onLesson(u)?, onMove({ id, i, cat, turn }) }
export function renderGallery(root, opts) {
  const { works } = opts;
  let cat = opts.start?.cat || 'all', cur = works.find(w => w.id === opts.start?.id) || works[0], turn = 0;
  if (opts.start?.id && cur) cat = 'all';
  root.replaceChildren();
  const tabs = node('div', 'gl-tabs'); tabs.setAttribute('role', 'tablist');
  const all = [{ id: 'all', icon: '🖼️', name: '전체' }, ...GALLERY_CATS];
  const tabBtns = all.map(c => {
    const n = c.id === 'all' ? works.length : works.filter(w => w.cat === c.id).length;
    const b = node('button', 'gl-tab'); b.type = 'button'; b.dataset.cat = c.id; b.setAttribute('role', 'tab');
    b.append(c.icon + ' ' + c.name + ' ', node('small', '', String(n)));
    b.onclick = () => { cat = c.id; const f = shown()[0]; if (f && (cat === 'all' || cur.cat !== cat)) cur = f; go(cur); };
    return b;
  });
  tabs.append(...tabBtns);
  const main = node('div', 'gl-main'), list = node('div', 'gl-list'), detail = node('div', 'gl-detail');
  list.id = 'galleryList'; detail.id = 'galleryDetail'; detail.tabIndex = -1; detail.setAttribute('aria-live', 'polite'); list.setAttribute('role', 'list');
  main.append(list, detail); root.append(tabs, main);
  const shown = () => works.filter(w => cat === 'all' || w.cat === cat);

  function paintList() {
    tabBtns.forEach(b => { const on = b.dataset.cat === cat; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); });
    list.replaceChildren();
    for (const w of shown()) {
      const b = node('button', 'gl-item' + (w === cur ? ' on' : '')); b.type = 'button'; b.dataset.id = w.id; b.setAttribute('role', 'listitem');
      const pv = node('pre', 'gl-pv', w.out.split('\n').slice(0, 6).join('\n')); pv.setAttribute('aria-hidden', 'true');
      const t = node('span', 'gl-t'); t.append(catOf(w.cat).icon + ' ' + w.t);
      b.append(pv, t, node('small', 'gl-lv', stars(w.lv)));
      b.onclick = () => go(w);
      list.append(b);
    }
  }
  const say = (text, bad) => { const m = detail.querySelector('.gl-msg'); if (m) { m.textContent = text; m.classList.toggle('bad', Boolean(bad)); } };
  function paintDetail() {
    const w = cur; detail.replaceChildren();
    const h = node('h3'); h.append(w.t + ' ', node('span', 'gl-lv', stars(w.lv)));
    detail.append(node('p', 'gl-kind', catOf(w.cat).icon + ' ' + catOf(w.cat).name + (opts.unitName?.(w.unit) ? ' · ' + opts.unitName(w.unit) : '')), h, node('p', 'gl-d', w.d));
    const pair = node('div', 'gl-pair'), a = node('div'), b = node('div');
    a.append(node('div', 'gl-lbl', '코드'), node('pre', 'gl-code', w.code));
    b.append(node('div', 'gl-lbl', opts.outLabel || '실행 결과'), node('pre', 'gl-out', w.out));
    if (w.stdin?.length) b.append(node('div', 'gl-in', '입력칸에 넣은 값: ' + w.stdin.join(' / ')));
    pair.append(a, b); detail.append(pair);
    const tr = node('div', 'gl-try'), ol = node('ol');
    tr.append(node('b', '', '✏️ 여기를 고쳐 봐요'));
    for (const x of w.tr) ol.append(node('li', '', x));
    tr.append(ol); detail.append(tr);
    const acts = node('div', 'gl-acts');
    if (opts.onTake) { const t = node('button', 'gl-take', '↗ 자유 실습장으로 가져가기'); t.type = 'button'; t.id = 'galleryTake'; t.onclick = () => opts.onTake(w, say); acts.append(t); }
    else {
      const t = node('button', 'gl-take', '📋 코드 복사'); t.type = 'button'; t.id = 'galleryTake';
      t.onclick = async () => { try { await navigator.clipboard.writeText(w.code); say('코드를 복사했어요. MATLAB 에 붙여 넣어 돌려 보세요.'); } catch { say('복사가 막혀 있어요. 코드 칸을 끌어 골라 복사해 주세요.', true); } };
      acts.append(t);
    }
    const name = opts.unitName?.(w.unit);
    if (name && opts.onCard) { const c = node('button', 'gl-chip', '📘 ' + name + ' 카드'); c.type = 'button'; c.onclick = () => opts.onCard(w.unit); acts.append(c); }
    if (name && opts.onLesson) { const c = node('button', 'gl-chip', '✏️ ' + name + ' 실습'); c.type = 'button'; c.onclick = () => opts.onLesson(w.unit); acts.append(c); }
    detail.append(acts, node('p', 'gl-msg'));
    detail.lastChild.setAttribute('role', 'status');
  }
  function go(w) {
    if (!w) return;
    cur = w; turn++; paintList(); paintDetail(); detail.scrollTop = 0;
    list.querySelector('.gl-item.on')?.scrollIntoView?.({ block: 'nearest' });
    opts.onMove?.({ id: w.id, i: works.indexOf(w), cat: w.cat, turn });
  }
  list.onkeydown = ev => {
    if (ev.key !== 'ArrowDown' && ev.key !== 'ArrowUp') return;
    const items = [...list.querySelectorAll('.gl-item')], i = items.indexOf(document.activeElement); if (i < 0) return;
    ev.preventDefault(); items[Math.max(0, Math.min(items.length - 1, i + (ev.key === 'ArrowDown' ? 1 : -1)))].focus();
  };
  paintList(); paintDetail();
  return {
    get cur() { return cur; },
    show(id) { const w = works.find(x => x.id === id); if (w) { cat = 'all'; go(w); } },
    focus() { (list.querySelector('.gl-item.on') || list).focus({ preventScroll: true }); }
  };
}
