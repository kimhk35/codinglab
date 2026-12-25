// 학습 보고서·수료증(R-6): 한 언어의 기본 과정 진도를 한 장으로 모은다. 이름은 그 자리에서 적고 저장하지 않는다.
// reportData 는 화면 없는 순수 함수(시험용), renderReport 는 창 #reportPanel 의 #reportBody 에 그린다.
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

// course: 기본 과정, p: progress, extra: { puzzles: {단원: 개수}, bugs: {단원: 개수} }, badges: [{id,icon,name}], have: {id: 받은 때}, streakDays: 오늘의 문제 연속
export function reportData({ course, lang, p, extra = {}, badges = [], have = {}, streakDays = 0 }) {
  const units = course.units.map((u, i) => {
    const ls = course.lessons.filter(l => l.unit === u.id), done = ls.filter(l => p.isDone(lang, l.id));
    const q = p.quizOf(lang, u.id);
    return {
      id: u.id, label: u.id === 'p' ? u.title : `${i + 1}단원 ${u.title}`, done: done.length, total: ls.length,
      stars: done.reduce((s, l) => s + p.starsOf(lang, l.id), 0), quiz: q ? `${q.r} / ${q.n}` : '—',
      puzzle: p.puzzleOf(lang, u.id).length, puzzleN: extra.puzzles?.[u.id] || 0, bug: p.bugOf(lang, u.id).length, bugN: extra.bugs?.[u.id] || 0
    };
  });
  const sum = k => units.reduce((s, u) => s + u[k], 0);
  // 자주 틀린 실습: 복습 기록의 틀린 횟수가 많은 순(복습 상자에 들어간 것만 셈)
  const tough = course.lessons.map(l => ({ title: l.title, miss: p.reviewOf(lang, l.id)?.miss || 0 })).filter(x => x.miss > 0).sort((a, b) => b.miss - a.miss).slice(0, 5);
  const done = sum('done'), total = sum('total');
  return {
    units, tough, complete: total > 0 && done === total,
    totals: { done, total, stars: sum('stars'), starsMax: total * 3, puzzle: sum('puzzle'), puzzleN: sum('puzzleN'), bug: sum('bug'), bugN: sum('bugN'),
      badges: badges.filter(b => have[b.id]).length, badgesN: badges.length, days: (p.stats().days || []).length, streak: streakDays },
    badgeList: badges.filter(b => have[b.id]).map(b => `${b.icon} ${b.name}`)
  };
}

const dateText = d => `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`;

// opts: { langs: [{ id, name }], lang, name, build(lang) → Promise<data>, onPrint() }
export function renderReport(root, opts) {
  let lang = opts.lang, name = opts.name || '';
  const bar = el('div', 'rp-bar no-print');
  const sel = el('select'); sel.id = 'reportLang'; sel.setAttribute('aria-label', '언어');
  for (const l of opts.langs) { const o = el('option', '', l.name); o.value = l.id; sel.append(o); } sel.value = lang;
  const nm = el('input'); nm.id = 'reportName'; nm.placeholder = '이름(저장하지 않아요)'; nm.value = name; nm.autocomplete = 'off'; nm.setAttribute('aria-label', '이름');
  const pr = el('button', 'rp-print', '🖨️ 인쇄 · PDF로 저장'); pr.type = 'button'; pr.id = 'reportPrint';
  bar.append(sel, nm, pr);
  const sheet = el('div', 'rp-sheets'); root.replaceChildren(bar, sheet);
  sel.onchange = () => { lang = sel.value; paint(); };
  nm.oninput = () => { name = nm.value; for (const n of sheet.querySelectorAll('.rp-name')) n.textContent = name.trim() || '　　　　　'; };
  pr.onclick = () => opts.onPrint();
  async function paint() {
    const d = await opts.build(lang), L = opts.langs.find(x => x.id === lang).name, now = new Date(), t = d.totals;
    const page = el('section', 'rp-page');
    const h = el('div', 'rp-head'); // header 태그는 사이트 머리띠 모양을 물려받아 div 로 h.append(el('small', '', 'CODING LAB'), el('h2', '', `${L} 학습 보고서`));
    const who = el('p', 'rp-who'); who.append('이름 ', el('b', 'rp-name', name.trim() || '　　　　　'), ` · ${dateText(now)}`); h.append(who);
    const cards = el('div', 'rp-cards');
    const card = (k, v, s) => { const c = el('div', 'rp-card'); c.append(el('small', '', k), el('b', '', v), el('span', '', s || '')); return c; };
    cards.append(card('기본 과정', `${t.done} / ${t.total}`, `${Math.round(t.done / Math.max(1, t.total) * 100)}%`), card('별', `${t.stars}`, `최대 ${t.starsMax}`),
      card('퍼즐 · 버그', `${t.puzzle} · ${t.bug}`, `${t.puzzleN} · ${t.bugN} 중`), card('배지', `${t.badges} / ${t.badgesN}`), card('공부한 날', `${t.days}일`, t.streak ? `오늘의 문제 ${t.streak}일 연속` : ''));
    const tb = el('table', 'rp-table'); const hr = el('tr');
    for (const c of ['단원', '실습', '별', '퀴즈', '퍼즐', '버그']) hr.append(el('th', '', c));
    tb.append(hr);
    for (const u of d.units) {
      const tr = el('tr', u.done === u.total && u.total ? 'all' : '');
      const bar2 = el('td', 'rp-prog'); const sp = el('span', 'rp-bar2'); const f = el('i'); f.style.width = (u.done / Math.max(1, u.total) * 100) + '%'; sp.append(f); bar2.append(sp, ` ${u.done} / ${u.total}`);
      tr.append(el('td', '', u.label), bar2, el('td', '', u.stars ? '★ ' + u.stars : '—'), el('td', '', u.quiz), el('td', '', u.puzzleN ? `${u.puzzle} / ${u.puzzleN}` : '—'), el('td', '', u.bugN ? `${u.bug} / ${u.bugN}` : '—'));
      tb.append(tr);
    }
    const two = el('div', 'rp-two');
    const tough = el('div', 'rp-box'); tough.append(el('h3', '', '여러 번 다시 해 본 실습'));
    if (d.tough.length) { const ul = el('ul'); for (const x of d.tough) ul.append(el('li', '', `${x.title} · ${x.miss}번`)); tough.append(ul); } else tough.append(el('p', 'rp-none', '아직 없어요.'));
    const bd = el('div', 'rp-box'); bd.append(el('h3', '', '받은 배지'));
    bd.append(d.badgeList.length ? el('p', 'rp-badges', d.badgeList.join('  ')) : el('p', 'rp-none', '아직 없어요.'));
    two.append(tough, bd);
    page.append(h, cards, tb, two, el('p', 'rp-foot', '이 보고서는 이 컴퓨터(브라우저)에 저장된 진도로 만들었어요. 진도 파일을 불러오면 다른 컴퓨터에서도 같은 보고서를 만들 수 있어요.'));
    const parts = [page];
    if (d.complete) {
      const cert = el('section', 'rp-page rp-cert'); cert.id = 'reportCert';
      cert.append(el('small', '', 'CODING LAB'), el('h2', '', '수 료 증'));
      const nmP = el('p', 'rp-cname'); nmP.append(el('b', 'rp-name', name.trim() || '　　　　　')); cert.append(nmP);
      cert.append(el('p', 'rp-ctext', `위 학생은 코딩랩 ${L} 기본 과정 ${t.total}개 실습을 모두 마쳤기에 이 증서를 드립니다.`), el('p', 'rp-cdate', `${dateText(now)} · 별 ${t.stars}개 · 배지 ${t.badges}개`), el('div', 'rp-seal', '🏆'));
      parts.push(cert);
    } else {
      const note = el('p', 'rp-left no-print'); note.id = 'reportLeft'; note.textContent = `🎓 ${L} 기본 과정을 ${t.total - t.done}개 더 마치면 수료증이 나와요.`;
      parts.push(note);
    }
    sheet.replaceChildren(...parts);
  }
  paint();
  return { repaint: paint };
}
