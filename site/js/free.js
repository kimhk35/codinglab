// 자유 실습장(조각 7)의 「내 파일」 판: 실습 화면의 과제 판 자리에 들어간다. 파일 규칙은 progress.js 에 있다.
// 창(alert·confirm)을 띄우지 않고 판 안에서 묻는다(3D 판 위에서도 그대로 되게).
import { FREE } from './progress.js';

const node = (tag, cls, txt) => { const el = document.createElement(tag); if (cls) el.className = cls; if (txt !== undefined) el.textContent = txt; return el; };
export const FREE_NAMES = { py: 'Python', r: 'R', c: 'C' };
// AI 선생님에게 보내는 "과제"
export const FREE_LESSON = { id: 'free', title: '자유 실습', task: '과제 없이 자유롭게 코드를 쓰는 중이에요. 코드를 보고 학생이 무엇을 만들려는지 짐작해서 도와주세요.', lead: '', solution: '', starter: '', hints: [], cases: [{ stdin: [], expected: '' }] };

const when = t => {
  if (!t) return '';
  const d = new Date(t), now = new Date(), day = 864e5, a = new Date(now); a.setHours(0, 0, 0, 0);
  if (now - d < 60e3) return '방금';
  if (d >= a) return `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
  if (d >= a - day) return '어제';
  return `${d.getMonth() + 1}월 ${d.getDate()}일`;
};

/**
 * host 에 판을 그린다. ctx: { progress, lang, onOpen(lang, id), onEmpty(lang) }
 * onOpen: 그 파일을 편집기에 연다 · onEmpty: 그 언어에 파일이 하나도 없을 때
 */
export function renderFreePanel(host, ctx) {
  const { progress } = ctx;
  let lang = ctx.lang, ask = null; // ask: 'new' | 'rename' | 'delete'
  const box = node('section', 'free-panel'); box.id = 'freePanel';
  host.replaceChildren(box);

  function say(text, bad) { const m = box.querySelector('#freeMsg'); m.textContent = text || ''; m.classList.toggle('bad', Boolean(bad)); }
  function paint(note) {
    box.replaceChildren();
    const meta = node('div', 'meta'); meta.append(node('span', 'kind kind-free', '자유 실습'), node('span', '', '채점 없음'));
    box.append(meta, node('h3', '', '내 파일'), node('p', 'free-note', '이 브라우저에만 저장돼요. 다른 컴퓨터로 옮기려면 확인 화면의 「진도 파일 내보내기」를 쓰세요.'));
    const tabs = node('div', 'free-tabs'); tabs.setAttribute('role', 'tablist');
    for (const l of FREE.langs) {
      const t = node('button', 'free-tab', `${FREE_NAMES[l]} ${progress.freeList(l).length}`); t.type = 'button'; t.dataset.lang = l;
      t.setAttribute('role', 'tab'); t.setAttribute('aria-selected', String(l === lang));
      t.onclick = () => { if (l === lang) return; lang = l; ask = null; open(progress.freeCur(l)); };
      tabs.append(t);
    }
    const m = node('button', 'free-tab off', 'MATLAB ✕'); m.type = 'button'; m.disabled = true; m.title = 'MATLAB은 실행기가 없어서 자유 실습장에서는 쓸 수 없어요.'; tabs.append(m);
    box.append(tabs);

    const files = progress.freeList(lang), cur = progress.freeCur(lang), list = node('div', 'free-list'); list.id = 'freeList';
    if (!files.length) list.append(node('p', 'free-empty', '파일이 없어요. 「＋ 새 파일」을 눌러 만들어 보세요.'));
    for (const f of files) {
      const b = node('button', 'free-file'); b.type = 'button'; b.dataset.id = f.id; b.setAttribute('aria-pressed', String(f.id === cur));
      b.append(node('span', 'free-name', `${f.name}.${FREE.ext[lang]}`), node('i', '', when(f.t)));
      b.onclick = () => { ask = null; open(f.id); };
      list.append(b);
    }
    box.append(list);

    const acts = node('div', 'free-acts');
    const btn = (label, cls, fn, off) => { const b = node('button', cls, label); b.type = 'button'; b.disabled = Boolean(off); b.onclick = fn; acts.append(b); return b; };
    btn('＋ 새 파일', 'free-new go', () => { ask = 'new'; paint(); });
    btn('이름 바꾸기', 'free-rename', () => { ask = 'rename'; paint(); }, !cur);
    btn('복사', 'free-copy', () => { const r = progress.freeCopy(lang, cur); if (r.ok) open(r.id, `"${r.name}"(으)로 복사했어요.`); else paint(r.message); }, !cur);
    btn('지우기', 'free-del', () => { ask = 'delete'; paint(); }, !cur);
    box.append(acts);
    if (ctx.onGallery && ctx.hasGallery?.(lang)) { const g = node('button', 'free-gallery'); g.type = 'button'; g.id = 'freeGallery'; g.append('🖼️ 예제 갤러리에서 가져오기 ', node('b', 'new', 'NEW')); g.onclick = () => ctx.onGallery(lang); box.append(g); }

    if (ask === 'new' || ask === 'rename') {
      const f = node('form', 'free-ask'), inp = node('input'); inp.id = 'freeName'; inp.maxLength = FREE.nameLen + 4; inp.autocomplete = 'off';
      inp.value = ask === 'rename' ? progress.freeGet(lang, cur).name : '';
      inp.placeholder = '파일 이름'; inp.setAttribute('aria-label', '파일 이름');
      const ok = node('button', 'go', ask === 'new' ? '만들기' : '바꾸기'); ok.type = 'submit';
      const no = node('button', '', '그만두기'); no.type = 'button'; no.onclick = () => { ask = null; paint(); };
      f.append(node('b', '', ask === 'new' ? '새 파일' : '이름 바꾸기'), inp, node('span', 'free-ext', '.' + FREE.ext[lang]), ok, no);
      f.onsubmit = e => {
        e.preventDefault();
        const r = ask === 'new' ? progress.freeNew(lang, inp.value) : progress.freeRename(lang, cur, inp.value);
        if (!r.ok) { say(r.message, true); inp.focus(); return; }
        ask = null; if (r.id) open(r.id, `"${r.name}" 파일을 만들었어요.`); else { paint(`이름을 "${r.name}"(으)로 바꿨어요.`); ctx.onOpen(lang, cur, true); }
      };
      box.append(f); requestAnimationFrame(() => { inp.focus(); if (ask === 'rename') inp.select(); });
    }
    if (ask === 'delete') {
      const f = node('div', 'free-ask danger'), name = `${progress.freeGet(lang, cur).name}.${FREE.ext[lang]}`;
      f.append(node('span', '', `"${name}"을(를) 지울까요? 지우면 되돌릴 수 없어요.`));
      const yes = node('button', 'free-del-yes', '지우기'); yes.type = 'button';
      yes.onclick = () => { progress.freeDelete(lang, cur); ask = null; open(progress.freeCur(lang), `"${name}"을(를) 지웠어요.`); };
      const no = node('button', '', '그만두기'); no.type = 'button'; no.onclick = () => { ask = null; paint(); };
      f.append(yes, no); box.append(f); requestAnimationFrame(() => no.focus());
    }
    const msg = node('p', 'free-msg', ''); msg.id = 'freeMsg'; msg.setAttribute('role', 'status'); box.append(msg);
    say(typeof note === 'string' ? note : '');
  }
  function open(id, msg) {
    if (id) { progress.freeSetCur(lang, id); ctx.onOpen(lang, id); } else ctx.onEmpty(lang);
    paint(msg);
  }
  const first = progress.freeCur(lang);
  if (first) ctx.onOpen(lang, first); else ctx.onEmpty(lang);
  paint();
  return { box, get lang() { return lang; }, paint, say };
}
