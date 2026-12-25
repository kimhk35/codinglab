// Q-1 콘텐츠 자동 점검: 네 언어의 실습(기본·수학·도전)·카드·퀴즈·사전·갤러리 글을 모두 훑어 문제 후보를 JSON 으로 낸다.
// 사용: node tools/audit-content.mjs <결과.json>
// 검사: 말투(해요체 아님) · 긴 문장 · 풀이 없는 어려운 낱말(처음 나온 곳) · 겹치는 제목/글 · 단원 안 난이도 급상승 · 빈 글 · 영어만 있는 글
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import { fileURLToPath } from 'url';
const SITE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../site/js');
const imp = p => import(pathToFileURL(path.join(SITE, p)).href);
const LANGS = ['py', 'r', 'c', 'm'];
const CODE_KEYS = new Set(['code', 'solution', 'starter', 'out', 'stdin', 'ex', 'bad', 'good', 'fix', 'want', 'cases', 'err', 'match', 'badOut', 'expected', 'id', 'unit', 'kind', 'see', 'alias', 'langs', 'cat', 'lv', 'k', 'ok', 'grade', 'time', 'ch', 'tag']);
const issues = [];
const add = (sev, type, where, text, note = '') => issues.push({ sev, type, where, text: String(text).slice(0, 220), note });

// 어려운 낱말: 처음 나올 때 풀이(괄호·「~란/은 …예요」)가 있는지
const JARGON = ['인덱스', '반환', '매개변수', '인자', '자료형', '객체', '메서드', '이터', '컴파일', '포인터', '벡터화', '재귀', '스코프', '지역 변수', '전역 변수',
  '리터럴', '연산자', '피연산자', '표현식', '불리언', '논리값', '정수형', '실수형', '부동소수', '배열', '구조체', '주소', '형식 지정자', '이스케이프', '캐스팅', '형 변환',
  '슬라이스', '슬라이싱', '튜플', '딕셔너리', '집합', '팩터', '데이터 프레임', '행렬', '전치', '원소별', '브로드캐스트', '오버플로', '널', 'NULL', 'NA', 'NaN', '예외', '스택', '큐', '알고리즘', '시간 복잡도', '정렬', '이진 탐색'];
const explained = (s, w) => { const i = s.indexOf(w); if (i < 0) return false; const after = s.slice(i + w.length, i + w.length + 40); return /^\s*\(|^[은는이란]\s|^이란|^은?\s*[^.]{0,30}(예요|이에요|뜻해요|말해요)/.test(after); };

function walkText(obj, where, cb, key = '') {
  if (obj == null) return;
  if (typeof obj === 'string') { if (!CODE_KEYS.has(key)) cb(obj, where + (key ? '.' + key : '')); return; }
  if (Array.isArray(obj)) { obj.forEach((v, i) => walkText(v, where + (key ? '.' + key : '') + `[${i}]`, cb, CODE_KEYS.has(key) ? key : '')); return; }
  if (typeof obj === 'object') for (const [k, v] of Object.entries(obj)) if (!CODE_KEYS.has(k)) walkText(v, where, cb, k);
}
// 한 글 검사
function checkText(s, where) {
  const t = s.replace(/`[^`]*`|"[^"]*"|“[^”]*”|'[^']*'|「[^」]*」/g, '""');
  if (!t.trim()) return;
  if (!/[가-힣]/.test(t) && t.length > 12) add(2, '영어만', where, s);
  for (const sent of t.split(/(?<=[.!?])\s+|\n+/)) {
    const x = sent.trim(); if (!x || !/[가-힣]/.test(x)) continue;
    if (/(한다|이다|된다|있다|없다|했다|봤다|않는다|는다|다)\.$/.test(x) && !/요/.test(x.slice(-4))) add(2, '말투(해요체 아님)', where, x);
    if (/(함|음|임|됨)\.?$/.test(x) && x.length > 8) add(3, '말투(끝이 명사형)', where, x);
    if (x.length > 110) add(3, '긴 문장', where, x, x.length + '자');
  }
}
const seen = new Map();
function dup(lang, kind, text, where) {
  const key = lang + '|' + kind + '|' + text.trim();
  if (seen.has(key)) add(2, '겹침', where, text, '같은 글: ' + seen.get(key)); else seen.set(key, where);
}
const lines = c => String(c || '').split('\n').filter(l => l.trim() && !/^\s*(#|%|\/\/)/.test(l)).length;

const stats = {};
for (const lang of LANGS) {
  const st = stats[lang] = {};
  // 실습 과정 세 가지
  for (const [suffix, label] of [['', '기본'], ['-math', '수학'], ['-plus', '도전']]) {
    let c; try { c = (await imp(`courses/${lang}${suffix}.js`)).default; } catch { continue; }
    st[label] = c.lessons.length;
    const firstSeen = {};
    let prev = null;
    for (const l of c.lessons) {
      const w = `${lang}${suffix}:${l.id}`;
      walkText(l, w, checkText);
      dup(lang, label + '제목', l.title, w);
      for (const f of ['lead', 'task']) if (!l[f] || String(l[f]).trim().length < 6) add(1, '빈 글', w + '.' + f, l[f] || '(없음)');
      if (!l.hints?.length) add(2, '힌트 없음', w, l.title);
      const prose = [l.lead, l.task, l.note, ...(l.hints || []).slice(0, -1)].join(' ');
      for (const j of JARGON) if (!firstSeen[j] && prose.includes(j)) { firstSeen[j] = w; if (!explained(prose, j) && label === '기본') add(3, '풀이 없는 낱말(처음)', w, j, prose.slice(Math.max(0, prose.indexOf(j) - 30), prose.indexOf(j) + 40)); }
      // 난이도: 같은 단원 안에서 정답 줄 수가 앞 실습의 2.5배 넘고 10줄 이상
      const n = lines(l.solution);
      if (prev && prev.unit === l.unit && n >= 10 && n > prev.n * 2.5) add(2, '난이도 급상승', w, `${prev.id} ${prev.n}줄 → ${n}줄`, l.title);
      prev = { unit: l.unit, n, id: l.id };
      if (l.cases && !c.selfCheck && l.cases.length < 2 && l.kind !== 'follow') add(3, '검사 사례 1개', w, l.title);
    }
  }
  // 카드
  try { const cards = (await imp(`concepts/${lang}.js`)).default; let n = 0;
    for (const [u, list] of Object.entries(cards.units || cards)) (Array.isArray(list) ? list : list.cards || []).forEach((cd, i) => { n++; walkText(cd, `${lang}:카드 ${u}#${i + 1}`, checkText); dup(lang, '카드', cd.t || '', `${lang}:카드 ${u}#${i + 1}`); });
    st['카드'] = n; } catch (e) { st['카드'] = '읽기 실패 ' + e.message; }
  // 퀴즈
  try { const q = (await imp(`quizzes/${lang}.js`)).default; let n = 0;
    for (const [u, list] of Object.entries(q)) (list || []).forEach((x, i) => { n++; walkText({ q: x.q, why: x.why }, `${lang}:퀴즈 ${u}#${i + 1}`, checkText); if (!x.why || x.why.length < 10) add(2, '풀이 짧음', `${lang}:퀴즈 ${u}#${i + 1}`, x.why || '(없음)'); });
    st['퀴즈'] = n; } catch (e) { st['퀴즈'] = '읽기 실패 ' + e.message; }
  // 사전
  try { const d = await (await imp('dict/index.js')).loadDict(lang); let n = 0;
    for (const part of ['errors', 'odd', 'terms']) for (const x of d[part]) { n++; walkText(x, `${lang}:사전 ${x.id}`, checkText); dup(lang, '사전', x.k, `${lang}:사전 ${x.id}`); }
    st['사전'] = n; } catch (e) { st['사전'] = '읽기 실패 ' + e.message; }
  // 갤러리
  try { const g = await imp(`gallery/${lang}.js`); const works = g.works || g.default?.works || g.default; let n = 0;
    for (const x of works) { n++; walkText(x, `${lang}:갤러리 ${x.id}`, checkText); dup(lang, '갤러리', x.t, `${lang}:갤러리 ${x.id}`); }
    st['갤러리'] = n; } catch (e) { st['갤러리'] = '읽기 실패 ' + e.message; }
}
const byType = {};
for (const i of issues) byType[i.type] = (byType[i.type] || 0) + 1;
fs.writeFileSync(process.argv[2] || 'audit.json', JSON.stringify({ stats, byType, issues }, null, 1));
console.log(JSON.stringify(stats)); console.log(byType); console.log('모두', issues.length);
