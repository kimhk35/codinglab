// 오프라인 저장: 서비스 워커 등록, 위쪽 연결 표시, 확인 화면의 「이 기기에 실행기 받아 두기」.
import { RUNTIMES, RUNTIME_CACHE } from './offline-list.js';

const $ = id => document.getElementById(id);
function node(tag, cls, txt) { const el = document.createElement(tag); if (cls) el.className = cls; if (txt !== undefined) el.textContent = txt; return el; }
const hasCache = () => typeof caches !== 'undefined' && window.isSecureContext;
const abs = f => new URL(f, document.baseURI).href;

export function registerOffline() {
  const badge = $('netBadge');
  const paint = () => {
    const off = navigator.onLine === false, saved = Boolean(navigator.serviceWorker?.controller);
    badge.hidden = !off && !saved;
    badge.classList.toggle('off', off);
    const t = document.createElement('span'); t.className = 'nb-t'; t.textContent = off ? ' 오프라인' : ' 오프라인에서도 열림';
    badge.replaceChildren('●', t); // 좁으면 글자(.nb-t)는 숨기고 점만(로그인 단추 자리, L-1)
    badge.title = off ? '인터넷이 끊겼어요. 이 기기에 저장해 둔 화면과 실행기로 계속할 수 있어요.' : '이 화면은 이 기기에 저장돼 있어 인터넷이 끊겨도 열려요.';
  };
  addEventListener('online', paint); addEventListener('offline', paint);
  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.addEventListener('controllerchange', paint);
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  paint();
}

// 실행기를 못 불러왔을 때 할 말
export function loadFailMessage(name) {
  return navigator.onLine === false
    ? `${name} 실행기가 아직 이 기기에 없어요. 인터넷에 연결된 상태에서 한 번 실행해 주세요.`
    : `${name} 실행기를 불러오지 못했어요. 인터넷 연결을 확인하고 새로고침하세요.`;
}

async function status(lang) {
  const r = RUNTIMES[lang], cache = await caches.open(RUNTIME_CACHE);
  const have = await Promise.all(r.files.map(f => cache.match(abs(f), { ignoreSearch: true }).then(Boolean)));
  return have;
}

async function download(lang, onPart) {
  const r = RUNTIMES[lang], cache = await caches.open(RUNTIME_CACHE);
  const have = await status(lang), total = r.mb.reduce((a, b) => a + b, 0);
  let got = r.mb.reduce((a, m, i) => a + (have[i] ? m : 0), 0);
  onPart(got / total);
  for (let i = 0; i < r.files.length; i++) {
    if (have[i]) continue;
    const res = await fetch(abs(r.files[i]));
    if (!res.ok) throw new Error(r.files[i]);
    await cache.put(abs(r.files[i]), res);
    got += r.mb[i]; onPart(got / total);
  }
}

// 실행기를 한 번 불러오면 그 파일을 오프라인 저장소에도 넣어 둔다.
// (실행기는 일꾼이 받는데, 첫 방문엔 일꾼이 서비스 워커보다 먼저 떠서 저장을 거치지 않는다. 파일은 이미 브라우저에 있어 금방 끝난다.)
export function keepRuntime(lang) {
  if (!hasCache() || navigator.onLine === false || !RUNTIMES[lang]) return Promise.resolve();
  return download(lang, () => {}).catch(() => {});
}

// 확인 화면 아래 칸
export function renderOfflinePanel(box) {
  box.replaceChildren(node('h3', '', '이 기기에 실행기 받아 두기'));
  if (!hasCache()) { box.append(node('p', 'note', '이 브라우저에서는 실행기를 받아 둘 수 없어요.')); return; }
  box.append(node('p', 'note', '수업 전에 받아 두면 인터넷이 느리거나 끊겨도 바로 실행돼요.'));
  const rows = {};
  for (const [lang, r] of Object.entries(RUNTIMES)) {
    const row = node('div', 'dl-row'); row.dataset.lang = lang;
    const bar = node('div', 'meter'), fill = node('i'); bar.append(fill);
    const st = node('span', 'dl-st', '확인 중…');
    row.append(node('span', '', `${r.name} · ${r.size}`), bar, st);
    box.append(row); rows[lang] = { row, fill, st };
  }
  const all = node('button', 'dl-all', '모두 받기'); all.type = 'button'; all.id = 'dlAll';
  box.append(all);
  const show = (lang, frac, text) => { const x = rows[lang]; x.fill.style.width = Math.round(frac * 100) + '%'; x.st.textContent = text; x.row.classList.toggle('done', frac >= 1); };
  const refresh = () => Promise.all(Object.keys(RUNTIMES).map(async lang => {
    const have = await status(lang), r = RUNTIMES[lang];
    const frac = r.mb.reduce((a, m, i) => a + (have[i] ? m : 0), 0) / r.mb.reduce((a, b) => a + b, 0);
    show(lang, frac, have.every(Boolean) ? '✓ 받아 둠' : have.some(Boolean) ? `${Math.round(frac * 100)}% 받아 둠` : '아직 없음');
    return have.every(Boolean);
  })).then(done => { all.disabled = done.every(Boolean); all.textContent = all.disabled ? '모두 받아 뒀어요' : '모두 받기'; });
  all.onclick = async () => {
    all.disabled = true; all.textContent = '받는 중…';
    for (const lang of Object.keys(RUNTIMES)) {
      try { await download(lang, f => show(lang, f, f >= 1 ? '✓ 받아 둠' : `받는 중 ${Math.round(f * 100)}%`)); }
      catch { show(lang, 0, navigator.onLine === false ? '인터넷이 끊겨 못 받았어요' : '받지 못했어요. 다시 눌러 보세요'); }
    }
    refresh();
  };
  refresh();
}
