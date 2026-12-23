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
  if (/\.mp3$/.test(new URL(r.url).pathname)) { e.respondWith(ton(r)); return; }
  const seite = r.mode === 'navigate' || r.destination === 'document' || /\/daten\/|\/ton\.js$/.test(new URL(r.url).pathname);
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
/* Vorlese-Ton: ganze Datei speichern und selbst zuschneiden, denn Browser fragen Ton stückweise ab (Range). */
async function ton(r) {
  const c = await caches.open(VERSION);
  let x = await c.match(r.url);
  if (!x) { x = await fetch(r.url); if (!x.ok) return x; await c.put(r.url, x.clone()).catch(() => {}); }
  const m = /bytes=(\d+)-(\d*)/.exec(r.headers.get('range') || '');
  if (!m) return x;
  const b = await x.arrayBuffer(), von = +m[1], bis = Math.min(m[2] ? +m[2] : b.byteLength - 1, b.byteLength - 1);
  return new Response(b.slice(von, bis + 1), {status: 206, headers: {'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes',
    'Content-Range': `bytes ${von}-${bis}/${b.byteLength}`, 'Content-Length': String(bis - von + 1)}});
}
