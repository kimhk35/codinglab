// 오프라인 저장(서비스 워커). 화면 파일은 인터넷 먼저·안 되면 저장본, 실행기(vendor/)는 저장본 먼저.
// 화면 파일을 더하면 SHELL 에도 넣는다(tests/offline.test.mjs 가 빠진 것을 잡는다).
const SHELL_CACHE = 'coding-lab-shell-v1';
const RUNTIME_CACHE = 'coding-lab-runtime-v1';
const SHELL = [
  './',
  'css/style.css',
  'js/app.js',
  'js/course-check.js',
  'js/courses/py.js',
  'js/errors-ko.js',
  'js/explain-step.js',
  'js/grade.js',
  'js/hero.js',
  'js/lesson.js',
  'js/offline.js',
  'js/offline-list.js',
  'js/progress.js',
  'js/runtime/python-worker.js',
  'js/runtime/python.js',
  'js/stepper.js',
  'js/tour.js',
  'js/viz.js'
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
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  const path = url.pathname.slice(scope().pathname.length);
  if (path.startsWith('vendor/')) { e.respondWith(runtimeFirst(req)); return; }
  e.respondWith(networkFirst(req, req.mode === 'navigate' ? './' : null));
});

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
