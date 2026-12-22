/* LernWeg Service Worker: macht die Seiten offline nutzbar.
   Seiten (HTML) und Aufgaben (daten/): erst Netz, sonst Speicher – so sehen die Kinder immer den neuesten Stand, wenn Internet da ist.
   Bilder/Schriften/Symbole: sofort aus dem Speicher, im Hintergrund auffrischen.
   Bei größeren Änderungen VERSION hochzählen. */
const VERSION = 'lernweg-v1';  // bei größeren Änderungen hochzählen
const VORAB = ['./', './index.html', './start.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './daten/glossar.js'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(VORAB)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  const seite = r.mode === 'navigate' || r.destination === 'document' || /\/daten\//.test(new URL(r.url).pathname);
  if (seite) {
    e.respondWith(fetch(r).then(res => { if (res.ok) { const k = res.clone(); caches.open(VERSION).then(c => c.put(r, k)); } return res; })
      .catch(() => caches.match(r, {ignoreSearch: true}).then(x => x || caches.match('./index.html'))));
  } else {
    e.respondWith(caches.match(r).then(alt => {
      const neu = fetch(r).then(res => { if (res.ok) { const k = res.clone(); caches.open(VERSION).then(c => c.put(r, k)); } return res; }).catch(() => alt);
      return alt || neu;
    }));
  }
});
