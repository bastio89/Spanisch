// Service Worker: macht ¡Vamos! offline nutzbar (z. B. im Flugzeug oder ohne Roaming).
// Bei jeder Änderung an den Dateien die Versionsnummer erhöhen.
const CACHE = 'vamos-v4';
const ASSETS = [
  './', 'index.html', 'manifest.webmanifest', 'css/app.css',
  'js/app.js', 'js/content.js', 'js/store.js', 'js/speech.js', 'js/lesson.js', 'js/icons.js', 'js/sync.js',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== 'vamos-fonts').map(k => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin === self.location.origin) {
    // Sofort aus dem Cache antworten, im Hintergrund aktualisieren
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const hit = await cache.match(req, { ignoreSearch: true });
      const net = fetch(req).then(res => {
        if (res.ok) { const copy = res.clone(); cache.put(req, copy); }
        return res;
      }).catch(() => hit || cache.match('index.html'));
      return hit || net;
    })());
    return;
  }

  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.host)) {
    e.respondWith((async () => {
      const cache = await caches.open('vamos-fonts');
      const hit = await cache.match(req);
      const net = fetch(req).then(res => { const copy = res.clone(); cache.put(req, copy); return res; }).catch(() => hit);
      return hit || net;
    })());
  }
});
