// 화면 쪽 R 실행기 손잡이(webR). Python 손잡이와 같은 모양: { ready, run, trace, stop }
import { WebR, ChannelType } from '../../vendor/webr/webr.mjs';
import { R_HELPER } from './r-helper.js';
import { loadFailMessage } from '../offline.js';

const BASE = new URL('../../vendor/webr/', import.meta.url).href;
const rStr = s => '"' + String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\r/g, '') + '"';

// webR 이 돌려준 R 값(toJs)을 보통 JS 값으로
function plain(o) {
  if (!o || typeof o !== 'object') return o;
  if (o.type === 'null') return null;
  if (o.type === 'list') {
    const vals = o.values.map(plain);
    if (o.names && o.names.length) return Object.fromEntries(o.names.map((n, i) => [n, vals[i]]));
    return vals;
  }
  if (Array.isArray(o.values)) return o.values.length === 1 ? o.values[0] : o.values;
  return o;
}
const asArr = v => (v == null ? [] : Array.isArray(v) ? v : [v]);
const asObj = v => (v && !Array.isArray(v) && typeof v === 'object' ? v : {});

// 변수 상자 순서: 처음 나타난 차례대로(R 의 ls() 는 가나다순이라)
function normalize(raw) {
  const out = String(raw.stdout ?? ''), lines = out ? out.split('\n') : [];
  const firstSeen = new Map();
  const fixVars = v => {
    const o = asObj(v);
    for (const k of Object.keys(o)) { if (!firstSeen.has(k)) firstSeen.set(k, firstSeen.size); if (o[k].items != null) o[k].items = asArr(o[k].items).map(String); }
    return Object.fromEntries(Object.entries(o).sort((a, b) => firstSeen.get(a[0]) - firstSeen.get(b[0])));
  };
  const steps = asArr(raw.steps).map(s => {
    const stack = asArr(s.stack).map(f => ({ func: f.func, vars: fixVars(f.vars) }));
    const n = Number(s.out) || 0;
    const st = { line: Number(s.line), depth: Number(s.depth), func: s.func || null, stack, out: n ? lines.slice(0, n).join('\n') + '\n' : '' };
    st.globals = stack[0].vars; st.locals = st.func ? stack[stack.length - 1].vars : null;
    return st;
  });
  const loops = asArr(raw.loops).map(l => ({ line: Number(l.line), end: Number(l.end), kind: l.kind, target: l.target || null, iter: l.iter || null }));
  // for 머리 줄 단계는 R 에서 반복 변수에 새 값이 들어간 뒤에 기록된다. Python 처럼 "이 줄에서 값이 바뀐다"로 보이게
  // 머리 줄 단계에는 바로 앞 단계의 값을 둔다(첫 반복이면 아직 상자가 없음).
  const heads = new Map(loops.filter(l => l.kind === 'for' && l.target).map(l => [l.line, l.target]));
  steps.forEach((s, i) => {
    const name = heads.get(s.line), prev = steps[i - 1];
    if (!name || s.line === 0) return;
    const top = s.stack[s.stack.length - 1].vars, before = prev && prev.depth === s.depth && prev.func === s.func ? prev.stack[prev.stack.length - 1].vars : {};
    if (name in before) top[name] = before[name]; else delete top[name];
  });
  const error = raw.error ? String(raw.error) : null;
  return { ok: !error, stdout: out ? out + '\n' : '', error, steps, meta: { conds: {}, loops, base: 1, lang: 'r' }, truncated: Boolean(raw.truncated) };
}

export function createRRunner({ onProgress = () => {} } = {}) {
  let webR, readyP, pending = null;

  function spawn() {
    onProgress('R 실행기를 준비하고 있어요…');
    webR = new WebR({ baseUrl: BASE, channelType: ChannelType.PostMessage, interactive: false });
    const me = webR;
    readyP = me.init().then(() => me.evalRVoid(R_HELPER)).then(() => onProgress(''));
    readyP.catch(() => onProgress(loadFailMessage('R')));
  }
  spawn();

  function send(mode, code, stdin) {
    return new Promise(resolve => {
      const job = { resolve }; pending = job;
      const me = webR;
      readyP.then(async () => {
        if (pending !== job) return;
        let shelter;
        try {
          shelter = await new me.Shelter();
          await me.objs.globalEnv.bind('.cl_code', code);
          const r = await shelter.evalR(`.cl$go(.cl_code, c(${stdin.map(rStr).join(', ')}), "${mode}")`);
          const js = plain(await r.toJs());
          if (pending === job) { pending = null; resolve(normalize(js)); }
        } catch (e) {
          if (pending === job) { pending = null; resolve({ ok: false, stdout: '', error: 'Error: ' + (e?.message || e), steps: [], meta: { conds: {}, loops: [] }, truncated: false }); }
        } finally { try { shelter?.purge(); } catch { /* 닫힌 실행기 */ } }
      }, () => {
        if (pending === job) { pending = null; resolve({ ok: false, stdout: '', error: loadFailMessage('R'), steps: [], meta: { conds: {}, loops: [] }, truncated: false }); }
      });
    });
  }

  return {
    get ready() { return readyP; },
    run: (code, stdin = []) => send('run', code, stdin).then(d => ({ ok: d.ok, stdout: d.stdout, error: d.error })),
    trace: (code, stdin = []) => send('trace', code, stdin),
    stop() {
      try { webR.close(); } catch { /* 이미 닫힘 */ }
      if (pending) { const p = pending; pending = null; p.resolve({ ok: false, stdout: '', error: 'KeyboardInterrupt', steps: [], meta: { conds: {}, loops: [] }, truncated: false }); }
      spawn();
    }
  };
}
