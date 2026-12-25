// 오프라인 저장(서비스 워커). 화면 파일은 인터넷 먼저·안 되면 저장본, 실행기(vendor/)는 저장본 먼저.
// 화면 파일을 더하면 SHELL 에도 넣는다(tests/offline.test.mjs 가 빠진 것을 잡는다).
const SHELL_CACHE = 'coding-lab-shell-v1';
const RUNTIME_CACHE = 'coding-lab-runtime-v1';
const SHELL = [
  './',
  'css/style.css',
  'js/ai-teacher.js',
  'js/theme.js',
  'js/unit-art.js',
  'js/cheer.js',
  'js/concept-cards.js',
  'js/concepts/index.js',
  'js/math-text.js', 'js/editor-help.js', 'js/badges.js', 'js/badge-wall.js', 'js/view-settings.js', 'js/courses/math-index.js', 'js/courses/plus-index.js', 'js/courses/py-plus.js', 'js/courses/r-plus.js', 'js/courses/c-plus.js', 'js/courses/m-plus.js', 'js/courses/py-math.js', 'js/courses/r-math.js', 'js/courses/c-math.js', 'js/courses/m-math.js', 'js/dict/index.js', 'js/dict/py-err.js', 'js/dict/py-terms.js', 'js/dict/r-err.js', 'js/dict/r-terms.js', 'js/dict/c-err.js', 'js/dict/c-terms.js', 'js/dict/m-err.js', 'js/dict/m-terms.js', 'js/dict-check.js', 'js/dictionary.js', 'js/gallery/index.js', 'js/gallery/py.js', 'js/gallery/r.js', 'js/gallery/c.js', 'js/gallery/m.js', 'js/gallery-check.js', 'js/gallery.js',
  'js/quiz.js', 'js/puzzle.js', 'js/bug.js', 'js/daily.js', 'js/present.js', 'js/report.js', 'js/account.js', 'js/classes.js', 'js/golink.js', 'js/class-view.js', 'js/assign.js', 'js/lib/qrcode.js', 'js/sync-merge.js', 'js/bug-check.js', 'js/bugs/index.js', 'js/bugs/py.js', 'js/bugs/r.js', 'js/bugs/c.js', 'js/bugs/m.js', 'js/puzzle-check.js', 'js/puzzles/index.js', 'js/puzzles/py.js', 'js/puzzles/r.js', 'js/puzzles/c.js', 'js/puzzles/m.js', 'js/quiz-check.js', 'js/quizzes/index.js', 'js/quizzes/py.js', 'js/quizzes/r.js', 'js/quizzes/c.js', 'js/quizzes/m.js',
  'js/concepts/py.js', 'js/concepts/r.js', 'js/concepts/c.js', 'js/concepts/m.js',
  'js/app.js',
  'js/compare.js',
  'js/course-check.js',
  'js/courses/py.js',
  'js/courses/c.js',
  'js/courses/c-more.js',
  'js/courses/m.js',
  'js/courses/m-more.js',
  'js/courses/order.js',
  'js/courses/py-more.js',
  'js/courses/r.js',
  'js/courses/r-more.js',
  'js/errors-ko.js', 'js/pinpoint.js', 'js/autocomplete.js',
  'js/free.js',
  'js/flow.js',
  'js/flow-view.js',
  'js/design.js',
  'js/design-view.js',
  'js/world/flow-room.js',
  'js/explain-step.js',
  'js/grade.js',
  'js/hero.js',
  'js/lesson.js',
  'js/lib/three-kit.js',
  'js/offline.js',
  'js/offline-list.js',
  'js/progress.js',
  'js/review.js',
  'js/runtime/c-trace.js',
  'js/runtime/c-worker.js',
  'js/runtime/c.js',
  'js/runtime/python-worker.js',
  'js/runtime/python.js',
  'js/runtime/r-helper.js',
  'js/runtime/r.js',
  'js/stepper.js',
  'js/tour.js',
  'js/viz.js',
  'js/world/cubes.js',
  'js/world/home3d.js',
  'js/world/quality.js',
  'js/world/rooms.js',
  'js/world/view3d.js',
  'js/world/work3d.js',
  'js/world/world.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL_CACHE).then(c => c.addAll(SHELL.map(p => new Request(p, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('coding-lab-') && k !== SHELL_CACHE && k !== RUNTIME_CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

const scope = () => new URL(self.registration.scope);
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (url.origin !== location.origin) return;
  const path = url.pathname.slice(scope().pathname.length);
  // 실행기(R)는 파일을 읽기 전에 크기만 묻는 HEAD 요청도 보낸다 — 저장본이 있으면 그 머리말로 답한다.
  if (req.method === 'HEAD' && path.startsWith('vendor/')) { e.respondWith(headFromCache(req)); return; }
  if (req.method !== 'GET') return;
  if (path.startsWith('vendor/')) { e.respondWith(runtimeFirst(req)); return; }
  e.respondWith(networkFirst(req, req.mode === 'navigate' && !path.startsWith('book') ? './' : null));
});

async function headFromCache(req) {
  const hit = await (await caches.open(RUNTIME_CACHE)).match(req.url, { ignoreSearch: true });
  if (!hit) return fetch(req);
  const h = new Headers(hit.headers);
  if (!h.has('Content-Length')) h.set('Content-Length', String((await hit.clone().arrayBuffer()).byteLength));
  return new Response(null, { status: 200, headers: h });
}

async function runtimeFirst(req) {
  const cache = await caches.open(RUNTIME_CACHE);
  const hit = await cache.match(req, { ignoreSearch: true });
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok && res.status === 200 && !res.redirected) cache.put(req, res.clone()).catch(() => {});
  return res;
}

// 화면 파일: 늘 새 판을 받아 저장해 두고, 인터넷이 안 되면 저장본을 준다.
async function networkFirst(req, key) {
  const cache = await caches.open(SHELL_CACHE);
  const k = key ? new URL(key, self.registration.scope).href : req;
  try {
    const res = await fetch(req);
    if (res.ok && res.status === 200 && res.type === 'basic' && !res.redirected) cache.put(k, res.clone()).catch(() => {});
    return res;
  } catch (err) {
    const hit = await cache.match(k, { ignoreSearch: true });
    if (hit) return hit;
    throw err;
  }
}
