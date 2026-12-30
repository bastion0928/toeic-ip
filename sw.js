/* オフラインでも開けるようにする。保存した版をすぐ表示し、裏で新しい版を取りに行く */
const CACHE = 'toeicip-v1.0.0';
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'css/style.css',
  'js/util.js', 'js/store.js', 'js/speech.js', 'js/part5.js', 'js/reading.js', 'js/mock.js', 'js/listening.js', 'js/pages.js', 'js/app.js',
  'data/p5_a.js', 'data/p5_b.js', 'data/p5_c.js', 'data/p6.js', 'data/p7_a.js', 'data/p7_b.js', 'data/listening.js', 'data/guide.js',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then((res) => { if (res.ok) c.put(e.request, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  }));
});
