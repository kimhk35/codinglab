// 튜토리얼 영상 만들기: guide/video/<student|teacher>.scenes.mjs 의 장면 → 진짜 사이트 자동 녹화 + 자막(화면에 그림) + 코랄 목소리 → site/guide/coding-lab-<편>.mp4
// 사용: node guide/video.mjs student [--from 장면번호 --to 장면번호 = 시험용 일부만, 결과는 coding-lab-<편>-part.mp4] [--voice coral] [--port 5195]
// 장면 = { ch: '장 이름'(새 장이 시작될 때만), say: '말할 글', act: async (h) => { … } }  h = 도우미(아래 helpers)
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, start, stop, newPage, signIn, seedProgress } from './env.mjs';
import { speak, spentChars } from './tts.mjs';

const args = process.argv.slice(2), who = args[0] || 'student';
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const voice = opt('--voice', 'coral'), from = Number(opt('--from', 0)), to = Number(opt('--to', 1e9));
const FF = join(process.env.USERPROFILE, '.claude', 'tools', 'ffmpeg', 'ffmpeg-master-latest-win64-gpl', 'bin');
const ffmpeg = join(FF, 'ffmpeg.exe'), ffprobe = join(FF, 'ffprobe.exe');
const WORK = join(ROOT, 'guide', 'video', 'work-' + who); rmSync(WORK, { recursive: true, force: true }); mkdirSync(WORK, { recursive: true });
const OUT = join(ROOT, 'site', 'guide'); mkdirSync(join(OUT, 'video'), { recursive: true });
const dur = f => Number(execFileSync(ffprobe, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString().trim());
const mod = await import(pathToFileURL(join(ROOT, 'guide', 'video', `${who}.scenes.mjs`)).href);
const all = mod.scenes, scenes = all.slice(from, Math.min(to + 1, all.length));
const W = 1280, H = 720;

// 1) 목소리 먼저: 장면마다 mp3 와 길이
console.log(`장면 ${scenes.length}개 목소리 만드는 중…`);
for (const [i, s] of scenes.entries()) {
  if (!s.say) { s.len = 0; continue; }
  s.mp3 = join(WORK, `say-${String(i).padStart(3, '0')}.mp3`);
  await speak(s.say, s.mp3, { voice }); s.len = dur(s.mp3);
}

// 2) 녹화
const base = await start(Number(opt('--port', 5195)));
const page = await newPage(base, { w: W, h: H, scale: 1.5, seed: mod.seed?.() ?? seedProgress({ py: 24 }), ...(mod.pageOpts || {}) });
const T0 = Date.now(), now = () => (Date.now() - T0) / 1000;
const FR = join(WORK, 'frames'); mkdirSync(FR, { recursive: true });
const frames = []; let recording = false;
const cdp = await page.context().newCDPSession(page);
cdp.on('Page.screencastFrame', async ({ data, sessionId }) => {
  if (recording) { const name = String(frames.length).padStart(6, '0') + '.jpg'; writeFileSync(join(FR, name), Buffer.from(data, 'base64')); frames.push({ name, t: now() }); }
  cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {});
});
await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 1920, maxHeight: 1080, everyNthFrame: 1 });
// 화면 위 덧그림(자막 띠·장 제목 카드·마우스 화살표)은 페이지가 새로 열려도 다시 생기게
await page.context().addInitScript(() => {
  const mk = () => {
    if (document.getElementById('gdCap')) return;
    const st = document.createElement('style');
    st.textContent = `#gdCap{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);max-width:72vw;background:rgba(10,18,34,.84);color:#fff;font:600 18px/1.5 "Malgun Gothic",sans-serif;padding:8px 22px;border-radius:12px;z-index:2147483647;pointer-events:none;text-align:center;word-break:keep-all;transition:opacity .2s}
#gdCap:empty{opacity:0}#gdCap.top{bottom:auto;top:18px}#gdCur{position:fixed;left:-60px;top:-60px;width:26px;height:26px;z-index:2147483647;pointer-events:none;transition:left .55s cubic-bezier(.3,.7,.3,1),top .55s cubic-bezier(.3,.7,.3,1)}
#gdCur svg{filter:drop-shadow(0 2px 3px #0008)}#gdRip{position:fixed;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;border:4px solid #e8862e;z-index:2147483646;pointer-events:none;opacity:0}
#gdRip.go{animation:gdr .5s ease-out}@keyframes gdr{from{transform:scale(.3);opacity:1}to{transform:scale(1.3);opacity:0}}
#gdCard{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:linear-gradient(160deg,#14305a,#0c1d38);color:#fff;z-index:2147483645;font-family:"Malgun Gothic",sans-serif;transition:opacity .45s;pointer-events:none}
#gdCard[hidden]{display:flex!important;opacity:0}#gdCard .k{letter-spacing:.3em;font-size:16px;opacity:.75}#gdCard h1{font-size:54px;margin:14px 0 6px}#gdCard p{font-size:22px;opacity:.85;margin:0}#gdCard .n{color:#ffb15c;font-size:22px;font-weight:800}`;
    document.documentElement.appendChild(st);
    const cap = document.createElement('div'); cap.id = 'gdCap'; document.documentElement.appendChild(cap);
    const cur = document.createElement('div'); cur.id = 'gdCur'; cur.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26"><path d="M3 2l7.5 19 2.6-7.6L21 10.8z" fill="#fff" stroke="#14305a" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    document.documentElement.appendChild(cur);
    const rip = document.createElement('div'); rip.id = 'gdRip'; document.documentElement.appendChild(rip);
    const card = document.createElement('div'); card.id = 'gdCard'; card.hidden = true; document.documentElement.appendChild(card);
    const last = JSON.parse(sessionStorage.getItem('gdCurAt') || 'null'); if (last) { cur.style.transition = 'none'; cur.style.left = last[0] + 'px'; cur.style.top = last[1] + 'px'; }
  };
  if (document.documentElement) mk(); document.addEventListener('DOMContentLoaded', mk);
});
const ensure = () => page.evaluate(() => {
  if (!document.getElementById('gdCap')) document.dispatchEvent(new Event('DOMContentLoaded'));
  const host = [...document.querySelectorAll('dialog[open]')].filter(d => { try { return d.matches(':modal'); } catch { return false; } }).pop() || document.documentElement;
  for (const id of ['gdCard', 'gdRip', 'gdCap', 'gdCur']) { const el = document.getElementById(id); if (el && el.parentNode !== host) host.appendChild(el); }
}).catch(() => {});
const sleep = ms => page.waitForTimeout(ms);
let capTop = false;
const caption = async t => { await ensure(); return page.evaluate(([t, top]) => { const c = document.getElementById('gdCap'); if (c) { c.textContent = t; c.classList.toggle('top', top); } }, [t, capTop]).catch(() => {}); };
const center = async (sel) => {
  const loc = typeof sel === 'string' ? page.locator(sel).first() : sel;
  await loc.scrollIntoViewIfNeeded().catch(() => {});
  const b = await loc.boundingBox(); if (!b) throw new Error('안 보임: ' + sel);
  return [b.x + Math.min(b.width / 2, b.width - 6), b.y + Math.min(b.height / 2, 24)];
};
const moveTo = async (x, y) => { await ensure(); await page.evaluate(([x, y]) => { const c = document.getElementById('gdCur'); c.style.transition = ''; c.style.left = x - 3 + 'px'; c.style.top = y - 2 + 'px'; sessionStorage.setItem('gdCurAt', JSON.stringify([x - 3, y - 2])); }, [x, y]); await sleep(600); };
const ripple = async (x, y) => { await ensure(); return page.evaluate(([x, y]) => { const r = document.getElementById('gdRip'); r.style.left = x + 'px'; r.style.top = y + 'px'; r.classList.remove('go'); void r.offsetWidth; r.classList.add('go'); }, [x, y]); };
const helpers = {
  page, base, sleep,
  goto: async (u, o = {}) => { await page.goto(new URL(u, base).href, { waitUntil: 'load', ...o }); await ensure(); },
  point: async sel => { const [x, y] = await center(sel); await moveTo(x, y); },
  click: async (sel, o = {}) => { const [x, y] = await center(sel); await moveTo(x, y); await ripple(x, y); await sleep(120); await page.mouse.click(x, y); await sleep(o.after ?? 500); },
  type: async (sel, text, o = {}) => { const [x, y] = await center(sel); await moveTo(x, y); await page.mouse.click(x, y); if (o.clear) { await page.keyboard.press('Control+A'); await page.keyboard.press('Delete'); } await page.keyboard.type(text, { delay: o.delay ?? 45 }); await sleep(300); },
  fill: async (sel, text) => { const [x, y] = await center(sel); await moveTo(x, y); await page.mouse.click(x, y); await page.fill(sel, text); await sleep(300); },
  key: async k => { await page.keyboard.press(k); await sleep(350); },
  scroll: async (sel, dy) => { await page.evaluate(([s, d]) => { const e = s ? document.querySelector(s) : document.scrollingElement; e.scrollBy({ top: d, behavior: 'smooth' }); }, [sel, dy]); await sleep(700); },
  wait: (sel, o) => page.waitForSelector(sel, { timeout: 15000, ...o }),
  signIn: () => signIn(page),
  card: async (title, sub = '', n = '') => { await ensure(); await page.evaluate(([t, s, n]) => { const c = document.getElementById('gdCard'); c.innerHTML = `<div class="k">CODING LAB</div>${n ? `<div class="n">${n}</div>` : ''}<h1>${t}</h1><p>${s}</p>`; c.hidden = false; }, [title, sub, n]); },
  uncard: async () => { await page.evaluate(() => { const c = document.getElementById('gdCard'); if (c) c.hidden = true; }); await sleep(450); },
};

// 자막은 문장 단위로 길이 비율만큼 보여 준다(VTT 도 같은 시각)
const sentences = t => t.match(/[^.?!。]+[.?!。]?/g).map(x => x.trim()).filter(Boolean);
const cues = [], chapters = [];
await page.goto(base, { waitUntil: 'load' }); await ensure(); await sleep(400);
recording = true; await page.evaluate(() => document.documentElement.style.setProperty('--gd', String(Math.random()))); await sleep(120);
const trimAt = frames.length ? frames[0].t : now();
for (const [i, s] of scenes.entries()) {
  const t = now() - trimAt;
  if (s.ch) chapters.push({ at: Math.round(t), title: s.ch });
  s.at = t; capTop = s.cap === 'top';
  // 자막 차례
  const parts = s.say ? sentences(s.say) : [], total = parts.reduce((a, p) => a + p.length, 0);
  let acc = 0; const shown = parts.map(p => { const c = { from: t + 0.3 + s.len * acc / total, to: t + 0.3 + s.len * (acc + p.length) / total, text: p }; acc += p.length; return c; });
  cues.push(...shown);
  const capTimer = (async () => { for (const c of shown) { const wait = (c.from + trimAt) - now(); if (wait > 0) await new Promise(r => setTimeout(r, wait * 1000)); await caption(c.text); } })();
  const act = (async () => { try { await s.act?.(helpers); } catch (e) { console.log(`  ! 장면 ${i + from} 동작 오류: ${e.message.split('\n')[0]}`); } })();
  await Promise.all([act, new Promise(r => setTimeout(r, (s.len + 0.6) * 1000)), capTimer]);
  await caption('');
  if (s.hold) await sleep(s.hold * 1000);
  process.stdout.write(`  장면 ${i + from} ${t.toFixed(1)}s ${s.ch ? '[' + s.ch + '] ' : ''}\n`);
}
await sleep(800);
const endAt = now();
recording = false; await cdp.send('Page.stopScreencast').catch(() => {});
const errs = page.errs; await page.context().close(); await stop();
if (!frames.length) throw new Error('녹화된 장면 없음');
// 받은 장면들 → 이어 붙이기 목록(장면마다 다음 장면까지의 길이)
const list = frames.map((fr, k) => `file 'frames/${fr.name}'\nduration ${Math.max(0.001, ((frames[k + 1]?.t ?? endAt) - fr.t)).toFixed(3)}`).join('\n') + `\nfile 'frames/${frames.at(-1).name}'\n`;
writeFileSync(join(WORK, 'frames.txt'), list);

// 3) 소리 붙이기: 장면마다 제 시각에 목소리를 얹어 섞는다
const withSay = scenes.filter(s => s.mp3);
const inputs = ['-f', 'concat', '-safe', '0', '-i', join(WORK, 'frames.txt')];
withSay.forEach(s => inputs.push('-i', s.mp3));
const delays = withSay.map((s, k) => `[${k + 1}:a]adelay=${Math.round((s.at + 0.3) * 1000)}|${Math.round((s.at + 0.3) * 1000)}[a${k}]`).join(';');
const mix = withSay.map((_, k) => `[a${k}]`).join('') + `amix=inputs=${withSay.length}:normalize=0:dropout_transition=0,apad[aout]`;
const file = `coding-lab-${who}${from || to < 1e9 ? '-part' : ''}.mp4`;
execFileSync(ffmpeg, ['-y', '-loglevel', 'error', ...inputs, '-filter_complex', `${delays};${mix}`, '-map', '0:v', '-map', '[aout]', '-vf', 'scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,fps=30', '-t', (endAt - trimAt).toFixed(2),
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '20', '-tune', 'stillimage', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', join(OUT, file)]);
// 4) 표지 그림·자막 파일·장 목록
const tc = s => { const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = (s % 60).toFixed(3).padStart(6, '0'); return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${x}`; };
if (!file.includes('-part')) {
  writeFileSync(join(OUT, 'video', `${who}.vtt`), 'WEBVTT\n\n' + cues.map(c => `${tc(c.from)} --> ${tc(c.to)}\n${c.text}\n`).join('\n'));
  writeFileSync(join(ROOT, 'guide', 'video', `${who}.chapters.json`), JSON.stringify({ length: Math.round(endAt - trimAt), chapters }, null, 1));
  execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-ss', String(mod.posterAt ?? 1.5), '-i', join(OUT, file), '-frames:v', '1', '-q:v', '3', join(OUT, 'video', `${who}-poster.jpg`)]);
}
console.log(`영상: site/guide/${file} · ${(endAt - trimAt).toFixed(0)}초 · 장 ${chapters.length}개 · 새로 만든 목소리 ${spentChars}자${errs.length ? ' · 화면 오류 ' + errs.length + ': ' + errs.slice(0, 3).join(' | ') : ''}`);
