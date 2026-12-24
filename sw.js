// Tamarack Preparedness service worker: keeps the whole app available offline.
// Bump VERSION whenever any app file changes so devices pick up the new copy.
const VERSION = 'prep-v27';
const ZXING = 'https://cdn.jsdelivr.net/npm/@zxing/library@0.21.3/umd/index.min.js';
const SHELL = [
  './',
  './tamarack-preparedness',
  './tamarack-preparedness.html',
  './manifest.webmanifest',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png',
  './lib/jspdf.umd.min.js',
  './lib/jspdf.plugin.autotable.min.js',
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    for (const u of SHELL) { try { await c.add(new Request(u, { cache: 'reload' })); } catch (_) {} }
    try { await c.add(new Request(ZXING, { mode: 'cors' })); } catch (_) {}
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const isLib = req.url === ZXING;
  if (!sameOrigin && !isLib) return; // Dropbox and lookups go straight to the network

  e.respondWith((async () => {
    const c = await caches.open(VERSION);
    // Navigations: always answer from the cached app so it opens with no signal.
    const key = req.mode === 'navigate' ? './tamarack-preparedness.html' : req;
    const cached = await c.match(key, { ignoreSearch: req.mode === 'navigate' }) || await c.match(req, { ignoreSearch: true });
    const fresh = fetch(req).then(r => {
      if (r && r.ok) { c.put(req.mode === 'navigate' ? './tamarack-preparedness.html' : req, r.clone()); }
      return r;
    }).catch(() => null);
    if (cached) { e.waitUntil(fresh); return cached; }
    const r = await fresh;
    return r || new Response('Offline and not cached yet', { status: 503 });
  })());
});
