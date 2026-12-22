// Bump VER on every release so phones pick up the new files.
const VER = 'bcs-v9';
const SHELL = ['./', 'index.html', 'style.css', 'app.js', 'seed.js', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png', 'icon-maskable.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(VER).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VER).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // network first for the app itself (so updates arrive), cache as offline fallback; fonts cache first
  const font = /fonts\.(googleapis|gstatic)\.com/.test(e.request.url);
  e.respondWith(font
    ? caches.match(e.request).then(r => r || fetch(e.request).then(res => { const c = res.clone(); caches.open(VER).then(x => x.put(e.request, c)); return res; }))
    : fetch(e.request).then(res => { if (res.ok && new URL(e.request.url).origin === location.origin) { const c = res.clone(); caches.open(VER).then(x => x.put(e.request, c)); } return res; })
        .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
