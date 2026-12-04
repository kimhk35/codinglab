import { drawArt } from './art.js';
import { createPythonRunner } from './runtime/python.js';
import { explainError } from './errors-ko.js';

const $ = id => document.getElementById(id);
function node(tag, cls, txt) { const el = document.createElement(tag); if (cls) el.className = cls; if (txt !== undefined) el.textContent = txt; return el; }

export const tracks = {
  py: { name: 'Python', mark: 'Py', note: '간결한 문법으로 시작', color: '#2d71b3', ready: true },
  r: { name: 'R', mark: 'R', note: '데이터와 기초 통계', color: '#387d67', ready: false },
  c: { name: 'C', mark: 'C', note: '자료형과 연산의 기초', color: '#845da6', ready: false },
  m: { name: 'MATLAB', mark: 'M', note: '수치 계산과 벡터 (코드 보기)', color: '#b85c23', ready: false }
};
let lang = 'py';

function paintTracks() {
  const root = $('trackList'); root.replaceChildren();
  for (const [id, t] of Object.entries(tracks)) {
    const b = node('button', 'track'); b.setAttribute('aria-pressed', String(id === lang));
    b.style.setProperty('--ink', t.color); b.style.setProperty('--tint', t.color + '19');
    const mk = node('span', 'lang-mark', t.mark); mk.setAttribute('aria-hidden', 'true');
    const info = node('span'); info.append(node('strong', '', t.name), node('small', '', t.ready ? t.note : '준비 중'));
    b.append(mk, info); if (id === lang) b.append(node('i', 'sel'));
    b.disabled = !t.ready;
    root.append(b);
  }
}

// ---------- 편집기 ----------
const editor = $('editor');
export function numbers() { $('gutter').textContent = editor.value.split('\n').map((_, i) => i + 1).join('\n') + '\n '; $('gutter').scrollTop = editor.scrollTop; }
editor.addEventListener('scroll', () => { $('gutter').scrollTop = editor.scrollTop; });
editor.addEventListener('input', numbers);

// ---------- 실행 ----------
const runner = createPythonRunner({ onProgress: msg => { if (msg) $('runLabel').textContent = '준비 중…'; } });
runner.ready.then(() => { $('runBtn').dataset.ready = '1'; $('runLabel').textContent = '코드 실행'; }, () => { $('runLabel').textContent = '불러오기 실패'; });

let running = false, slowTimer = 0;
export function stdinLines() { const v = $('stdin').value.replace(/\r/g, ''); return v === '' ? [] : v.split('\n'); }

function showError(raw) {
  const box = $('errBox'); box.replaceChildren();
  if (!raw) return;
  const ex = explainError(lang, raw);
  if (ex) { box.append(node('strong', 'err-title', ex.title), node('p', 'err-body', ex.body)); }
  const d = node('details', 'err-raw'); d.append(node('summary', '', '오류 원문 보기'), node('pre', '', raw));
  if (!ex) d.open = true;
  box.append(d);
}

// 코드를 한 번 실행한다. 결과 {ok, stdout, error} 를 돌려준다.
export async function execute(code, stdin) {
  running = true;
  $('runState').textContent = '실행 중'; $('stopBtn').disabled = false; $('runBtn').disabled = true;
  $('out').textContent = ''; $('feedback').textContent = ''; showError(null); $('diff').replaceChildren();
  clearTimeout(slowTimer); slowTimer = setTimeout(() => $('stopBtn').classList.add('urgent'), 5000);
  const r = await runner.run(code, stdin);
  clearTimeout(slowTimer); $('stopBtn').classList.remove('urgent');
  running = false; $('stopBtn').disabled = true; $('runBtn').disabled = false;
  const stopped = r.error === 'KeyboardInterrupt';
  $('runState').textContent = stopped ? '멈춤' : r.ok ? '실행 완료' : '실행 오류';
  $('out').textContent = r.stdout || (r.ok ? '출력된 값이 없습니다.' : '');
  showError(r.error);
  return r;
}

export let onRun = async () => {
  const r = await execute(editor.value, stdinLines());
  if (!r.ok && r.error !== 'KeyboardInterrupt') $('feedback').textContent = '표시된 줄을 살펴본 뒤 다시 실행하세요.';
};
export function setOnRun(fn) { onRun = fn; }

$('runBtn').onclick = () => { if (!running) onRun(); };
$('stopBtn').onclick = () => { if (running) runner.stop(); };
editor.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); if (!running) onRun(); } });
$('download').onclick = () => {
  const u = URL.createObjectURL(new Blob([editor.value + '\n'], { type: 'text/plain;charset=utf-8' }));
  const a = node('a'); a.href = u; a.download = $('filename').textContent; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 2000);
};

paintTracks();
drawArt($('art'));
numbers();
$('startBtn').onclick = () => { $('work').scrollIntoView(); editor.focus({ preventScroll: true }); };
