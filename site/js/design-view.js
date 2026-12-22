// 설계도 화면(순서도 8-3): 자유 실습장 파일마다 「설계도」 탭. ⊕를 눌러 상자를 넣고, 상자를 눌러 고치거나 지운다.
import { designSvg } from './flow.js';
import { cleanDesign, designToFlow, insertNode, editNode, removeNode, nodeAt, inside, designToCode, countDesign, DESIGN_MAX, KINDS } from './design.js';

const $ = id => document.getElementById(id);
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; };
const HINT = { do: '예: 빈 응답 지우기 / total = 0', io: '예: 설문 자료 불러오기 / print(total)', if: '예: 점수가 80 이상인가? / x > 5', loop: '예: 학생이 남았나? / for s in scores' };

export function setupDesign({ progress, file, onCode, savePng }) {
  let sel = null, key = '', kind = 'do';   // sel = { slot } 또는 { node }
  const say = t => { $('designMsg').textContent = t; };
  const load = f => cleanDesign(progress.freeDesign(f.lang, f.id));
  function store(f, d) { const r = progress.freeSetDesign(f.lang, f.id, d); if (!r.ok) say(r.message); return r.ok; }

  function render() {
    const f = file(), view = $('designView');
    key = f ? f.lang + "/" + f.id : "";
    if (!f) { view.replaceChildren(el('p', 'free-empty', '파일을 먼저 골라 주세요.')); $('designEdit').hidden = true; return; }
    const d = load(f), { list, paths } = designToFlow(d);
    view.innerHTML = designSvg(list).svg;
    view._paths = paths;
    if (sel?.slot) view.querySelector(`.plus[data-slot="${sel.slot}"]`)?.classList.add('sel');
    if (sel?.node) { const id = Object.keys(paths).find(k => paths[k] === sel.node); view.querySelector(`.fn[data-lines="${id}"]`)?.classList.add('sel'); }
    if (!sel) say(d.main.length ? `상자 ${countDesign(d.main)}개 · ⊕를 누르면 그 자리에 넣고, 상자를 누르면 고치거나 지워요.` : '⊕를 눌러 첫 상자를 넣어 보세요. 코드 없이 내 연구·프로젝트 흐름도로만 써도 돼요.');
    paintEdit(f, d);
  }
  function paintEdit(f, d) {
    const box = $('designEdit');
    box.replaceChildren(); box.hidden = !sel;
    if (!sel) return;
    const input = el('input'); input.id = 'designText'; input.maxLength = 80; input.autocomplete = 'off';
    const cancel = el('button', '', '그만두기'); cancel.type = 'button'; cancel.onclick = () => { sel = null; render(); };
    if (sel.slot) {
      const kinds = el('div', 'design-kinds');
      for (const [k, name] of Object.entries(KINDS)) {
        const b = el('button', 'dk dk-' + k, name); b.type = 'button'; b.dataset.kind = k; b.setAttribute('aria-pressed', String(k === kind));
        b.onclick = () => { kind = k; kinds.querySelectorAll('.dk').forEach(x => x.setAttribute('aria-pressed', String(x === b))); input.placeholder = HINT[k]; input.focus(); };
        kinds.append(b);
      }
      input.placeholder = HINT[kind];
      const go = el('button', 'go', '넣기'); go.type = 'button';
      const put = () => {
        const nd = insertNode(d, sel.slot, kind, input.value);
        if (!nd) { say(`상자는 ${DESIGN_MAX}개까지 넣을 수 있어요.`); return; }
        if (store(f, nd)) { sel = null; render(); say(`「${KINDS[kind]}」 상자를 넣었어요.`); }
      };
      go.onclick = put; input.onkeydown = e => { if (e.key === 'Enter') put(); if (e.key === 'Escape') cancel.click(); };
      box.append(el('b', '', '여기에 넣을 상자'), kinds, input, go, cancel);
    } else {
      const n = nodeAt(d, sel.node);
      if (!n) { sel = null; box.hidden = true; return; }
      input.value = n.text;
      const fix = el('button', 'go', '고치기'); fix.type = 'button';
      const save = () => { const nd = editNode(d, sel.node, input.value); if (nd && store(f, nd)) { sel = null; render(); say('고쳤어요.'); } };
      fix.onclick = save; input.onkeydown = e => { if (e.key === 'Enter') save(); if (e.key === 'Escape') cancel.click(); };
      const del = el('button', 'design-del', '지우기'); del.type = 'button';
      del.onclick = () => {
        const kids = inside(n);
        if (kids && !del.dataset.sure) { del.dataset.sure = '1'; del.textContent = `안의 상자 ${kids}개도 함께 지우기`; say(`이 상자 안에 든 상자 ${kids}개도 함께 지워져요. 그래도 지우려면 한 번 더 누르세요.`); return; }
        const nd = removeNode(d, sel.node); if (nd && store(f, nd)) { sel = null; render(); say('지웠어요.'); }
      };
      box.append(el('b', '', KINDS[n.k]), input, fix, del, cancel);
    }
    requestAnimationFrame(() => input.focus({ preventScroll: true }));
  }

  $('designView').addEventListener('click', e => {
    const p = e.target.closest('.plus'), g = e.target.closest('.fn[data-lines]');
    if (p) { sel = { slot: p.dataset.slot }; say('넣을 상자 종류를 고르고 글을 적은 뒤 「넣기」를 누르세요.'); render(); }
    else if (g) { sel = { node: $('designView')._paths[g.dataset.lines] }; say('글을 고치거나 상자를 지울 수 있어요.'); render(); }
  });
  $('designCode').onclick = () => {
    const f = file(); if (!f) return;
    const d = load(f);
    if (!d.main.length) { say('먼저 상자를 하나 이상 넣어 주세요.'); return; }
    onCode(designToCode(d, f.lang), f.name + '-뼈대');
  };
  $('designPng').onclick = () => {
    const f = file(); if (!f) return;
    savePng(designSvg(designToFlow(load(f)).list, { plus: false }), f.name + '-설계도.png', say);
  };
  return {
    render() { sel = null; render(); },
    // 파일이 바뀌었으면 다시 그린다(탭이 열려 있는 동안 불림)
    refresh() { const f = file(), k = f ? f.lang + '/' + f.id : ''; if (k !== key) { key = k; sel = null; render(); } }
  };
}
