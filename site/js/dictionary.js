// 오류·용어 사전(C-5) 화면: 창(#dictPanel) 안의 탭·찾기·목록·자세히, 그리고 안내 글 속 용어 밑줄·말풍선.
// 자료와 찾기 규칙은 dict/index.js · dict-check.js.
import { findTerms } from './dict-check.js';
import { readButton, speakText } from './view-settings.js';

const node = (tag, cls, txt) => { const el = document.createElement(tag); if (cls) el.className = cls; if (txt !== undefined) el.textContent = txt; return el; };
export const DICT_TABS = [
  { id: 'errors', icon: '🚨', name: '오류 사전' },
  { id: 'odd', icon: '🤔', name: '결과가 이상해요' },
  { id: 'terms', icon: '📚', name: '용어 사전' }
];
const LANG_NAMES = ['Python', 'R', 'C', 'MATLAB'];
const kindOf = id => id.startsWith('e-') ? 'errors' : id.startsWith('o-') ? 'odd' : 'terms';
const hay = e => [e.k, e.s, e.easy, ...(e.alias || []), e.id].join(' ').toLowerCase();

// root 안에 사전을 그린다.
// opts: { d, start: { tab?, id? }, unitName(u) → '4단원 반복', onCard(u), onLesson(u), onMove({ tab, id, turn }) }
export function renderDict(root, opts) {
  const { d } = opts, byId = new Map();
  for (const t of DICT_TABS) for (const e of d[t.id]) byId.set(e.id, e);
  let tab = opts.start?.tab || (opts.start?.id ? kindOf(opts.start.id) : 'errors'), cur = byId.get(opts.start?.id) || d[tab][0], turn = 0;
  const back = [];
  root.replaceChildren();
  const top = node('div', 'dc-top'), tabs = node('div', 'dc-tabs'); tabs.setAttribute('role', 'tablist');
  const tabBtns = DICT_TABS.map(t => {
    const b = node('button', 'dc-tab'); b.type = 'button'; b.dataset.tab = t.id; b.setAttribute('role', 'tab');
    b.append(t.icon + ' ' + t.name + ' ', node('small', '', String(d[t.id].length)));
    b.onclick = () => { tab = t.id; search.value = ''; go(d[tab][0], false); }; return b;
  });
  tabs.append(...tabBtns);
  const search = node('input', 'dc-search'); search.type = 'search'; search.id = 'dictSearch';
  search.placeholder = '찾기: ' + (opts.hint || 'IndexError, 리스트, 들여쓰기') + ' …'; search.setAttribute('aria-label', '사전에서 찾기');
  top.append(tabs, search);
  const main = node('div', 'dc-main'), list = node('div', 'dc-list'), detail = node('div', 'dc-detail');
  list.id = 'dictList'; detail.id = 'dictDetail'; list.setAttribute('role', 'list'); detail.setAttribute('aria-live', 'polite'); detail.tabIndex = -1;
  main.append(list, detail); root.append(top, main);

  function paintList() {
    const q = search.value.trim().toLowerCase();
    tabBtns.forEach(b => { const on = !q && b.dataset.tab === tab; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); });
    list.replaceChildren();
    const rows = q ? DICT_TABS.flatMap(t => d[t.id].filter(e => hay(e).includes(q)).map(e => [t, e])) : d[tab].map(e => [null, e]);
    if (!rows.length) { list.append(node('p', 'dc-none', '찾는 낱말이 없어요. 더 짧게 적어 보세요.')); return; }
    let last = '';
    for (const [t, e] of rows) {
      const head = t ? t.icon + ' ' + t.name : e.cat;
      if (head !== last) { list.append(node('div', 'dc-cat', head)); last = head; }
      const b = node('button', 'dc-item' + (e === cur ? ' on' : '')); b.type = 'button'; b.dataset.id = e.id; b.setAttribute('role', 'listitem');
      b.append(node('span', 'dc-k', e.k), node('small', '', e.s));
      b.onclick = () => { if (!q) tab = kindOf(e.id); go(e, false); };
      list.append(b);
    }
  }
  function code(text, cls) { const p = node('pre', 'dc-code' + (cls ? ' ' + cls : ''), text); return p; }
  function out(text, cls, label) { const p = node('pre', 'dc-out ' + cls, text === '' ? '(아무것도 나오지 않아요)' : text); if (label) p.setAttribute('aria-label', label); return p; }
  function paintDetail() {
    const e = cur, k = kindOf(e.id); detail.replaceChildren();
    if (back.length) { const b = node('button', 'dc-back', '← 뒤로'); b.type = 'button'; b.onclick = () => { const p = back.pop(); tab = kindOf(p.id); go(p, false, true); }; detail.append(b); }
    const h3 = node('div', 'dc-title'); h3.append(node('h3', '', e.k), readButton(() => speakText([e.k, e.s, '쉬운 뜻, ' + e.easy, e.like ? '비유, ' + e.like : '', e.why ? '왜 생기나, ' + e.why : '']), '사전 칸 읽어 주기'));
    detail.append(node('p', 'dc-kind', DICT_TABS.find(t => t.id === k).icon + ' ' + e.cat), h3, node('p', 'dc-s', e.s));
    const easy = node('div', 'dc-easy'); easy.append(node('b', '', '쉬운 뜻'), ' — ' + e.easy); detail.append(easy);
    if (k === 'terms') {
      const like = node('div', 'dc-like'); like.append(node('b', '', '비유'), ' — ' + e.like); detail.append(like);
      detail.append(node('div', 'dc-lbl', '예시'), code(e.ex));
      if (e.stdin?.length) detail.append(node('div', 'dc-in', '입력: ' + e.stdin.join(' / ')));
      detail.append(out(e.out, 'ok', '실행 결과'));
      const langs = node('div', 'dc-langs');
      e.langs.forEach((v, i) => { const c = node('div'); c.append(node('b', '', LANG_NAMES[i]), node('code', '', v)); langs.append(c); });
      detail.append(node('div', 'dc-lbl', '네 언어에서는'), langs);
    } else {
      const why = node('div', 'dc-why'); why.append(node('b', '', k === 'errors' ? '왜 생기나' : '어떻게 고치나'), ' — ' + e.why); detail.append(why);
      const pair = node('div', 'dc-pair'), a = node('div'), b = node('div');
      a.append(node('div', 'dc-lbl bad', '✗ 틀린 코드'), code(e.bad), k === 'errors' ? out(e.norun ? e.err + '\n(' + e.norun + ')' : e.err, 'err', '오류') : out(e.badOut, 'odd', '이상한 결과'));
      b.append(node('div', 'dc-lbl good', '✓ 고친 코드'), code(e.good), out(e.out, 'ok', '고친 코드의 결과'));
      pair.append(a, b); detail.append(pair);
      if (e.stdin?.length) detail.append(node('div', 'dc-in', '입력: ' + e.stdin.join(' / ')));
    }
    const links = node('div', 'dc-links');
    const see = (e.see || []).map(id => byId.get(id)).filter(Boolean);
    if (see.length || e.unit) links.append(node('span', 'dc-lbl', '함께 보기'));
    for (const s of see) { const b = node('button', 'dc-chip', s.k); b.type = 'button'; b.dataset.id = s.id; b.onclick = () => { tab = kindOf(s.id); search.value = ''; go(s, true); }; links.append(b); }
    if (e.unit && opts.unitName?.(e.unit)) {
      if (opts.onCard) { const b = node('button', 'dc-chip go', '📘 ' + opts.unitName(e.unit) + ' 카드'); b.type = 'button'; b.onclick = () => opts.onCard(e.unit); links.append(b); }
      if (opts.onLesson) { const b = node('button', 'dc-chip go', '✏️ ' + opts.unitName(e.unit) + ' 실습'); b.type = 'button'; b.onclick = () => opts.onLesson(e.unit); links.append(b); }
    }
    if (links.childNodes.length) detail.append(links);
  }
  function go(e, push, fromBack) {
    if (!e) return;
    if (push && cur && cur !== e) back.push(cur);
    if (!push && !fromBack) back.length = 0;
    cur = e; turn++; paintList(); paintDetail(); detail.scrollTop = 0;
    list.querySelector('.dc-item.on')?.scrollIntoView?.({ block: 'nearest' });
    opts.onMove?.({ tab: kindOf(e.id), id: e.id, turn });
  }
  search.oninput = () => paintList();
  search.onkeydown = ev => { if (ev.key === 'Enter') { const f = list.querySelector('.dc-item'); f?.click(); } };
  list.onkeydown = ev => {
    if (ev.key !== 'ArrowDown' && ev.key !== 'ArrowUp') return;
    const items = [...list.querySelectorAll('.dc-item')], i = items.indexOf(document.activeElement); if (i < 0) return;
    ev.preventDefault(); items[Math.max(0, Math.min(items.length - 1, i + (ev.key === 'ArrowDown' ? 1 : -1)))].focus();
  };
  paintList(); paintDetail();
  return {
    get cur() { return cur; }, get turn() { return turn; },
    show(id) { const e = byId.get(id); if (e) { tab = kindOf(id); search.value = ''; go(e, false); } },
    focus() { (opts.start?.id ? detail : search).focus({ preventScroll: true }); }
  };
}

// ---------- 안내 글 속 용어 밑줄 ----------
let tip = null, hideT = 0;
function tipEl() {
  if (tip) return tip;
  tip = node('div', 'dc-tip'); tip.id = 'dictTip'; tip.setAttribute('role', 'tooltip'); tip.hidden = true;
  tip.onmouseenter = () => clearTimeout(hideT); tip.onmouseleave = () => hideTip(200);
  document.body.append(tip);
  addEventListener('scroll', () => hideTip(0), true);
  document.addEventListener('pointerdown', ev => { if (tip && !tip.hidden && !tip.contains(ev.target) && !ev.target.closest?.('.dc-term')) hideTip(0); });
  return tip;
}
function hideTip(ms) { clearTimeout(hideT); hideT = setTimeout(() => { if (tip) tip.hidden = true; }, ms); }
function showTip(span, t, onOpen) {
  clearTimeout(hideT);
  const el = tipEl(); el.replaceChildren();
  el.append(node('b', '', t.k), ' — ' + t.easy);
  const b = node('button', 'dc-tip-go', '📖 사전에서 더 보기'); b.type = 'button';
  b.onclick = () => { el.hidden = true; onOpen(t.id); };
  el.append(document.createElement('br'), b); el.hidden = false;
  const r = span.getBoundingClientRect(), w = Math.min(300, innerWidth - 16);
  el.style.width = w + 'px';
  el.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left)) + 'px';
  const below = r.bottom + 8, h = el.offsetHeight;
  el.style.top = (below + h > innerHeight - 8 ? Math.max(8, r.top - h - 8) : below) + 'px';
  span.setAttribute('aria-describedby', 'dictTip');
}
// els 안 글자에서 용어를 찾아 점선 밑줄(처음 한 번씩, 모두 합쳐 max 개)
export function underlineTerms(els, d, onOpen, max = 4) {
  if (!d) return 0;
  const used = new Set(); let n = 0;
  for (const el of els) {
    if (!el) continue;
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), texts = [];
    while (walker.nextNode()) if (!walker.currentNode.parentElement.closest('code,pre,.dc-term,button')) texts.push(walker.currentNode);
    for (const tn of texts) {
      if (n >= max) return n;
      const left = { ...d, terms: d.terms.filter(t => !used.has(t.id)) };
      const hits = findTerms(left, tn.nodeValue, max - n);
      if (!hits.length) continue;
      const frag = document.createDocumentFragment(), s = tn.nodeValue; let at = 0;
      for (const h of hits) {
        frag.append(s.slice(at, h.start));
        const span = node('span', 'dc-term', s.slice(h.start, h.end)); span.tabIndex = 0; span.dataset.term = h.term.id;
        span.setAttribute('role', 'button'); span.setAttribute('aria-label', `${h.term.k}: 뜻 보기`);
        span.onmouseenter = () => showTip(span, h.term, onOpen); span.onmouseleave = () => hideTip(250);
        span.onfocus = () => showTip(span, h.term, onOpen); span.onblur = () => hideTip(250);
        span.onclick = () => showTip(span, h.term, onOpen);
        span.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); hideTip(0); onOpen(h.term.id); } };
        frag.append(span); at = h.end; used.add(h.term.id); n++;
      }
      frag.append(s.slice(at)); tn.replaceWith(frag);
    }
  }
  return n;
}
