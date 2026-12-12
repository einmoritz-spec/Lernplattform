// Offline für alle Fächer.
// Mathe und Grundschule: erst Netz, sonst Zwischenspeicher.
// Englisch: wird beim ersten Besuch komplett gespeichert (Liste: englisch/data/dateien.json),
// danach kommt alles sofort aus dem Speicher und wird im Hintergrund aktualisiert.
const CACHE = 'lernplattform-v1';
const CACHE_EN = 'lernplattform-englisch';
const GEMEINSAM = ['./', 'manifest.webmanifest', 'icon.svg', 'gemeinsam/fachwahl.js', 'gemeinsam/fachwahl.css'];
const EN = new URL('englisch/', self.registration.scope).pathname;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((k) => Promise.all(k.filter((x) => x !== CACHE && x !== CACHE_EN).map((x) => caches.delete(x)))).then(() => self.clients.claim())));

async function englischVorladen() {
  const liste = await fetch('englisch/data/dateien.json', { cache: 'no-store' }).then((r) => r.json());
  const cache = await caches.open(CACHE_EN);
  const urls = [...GEMEINSAM, 'englisch/', ...liste.app.map((f) => 'englisch/' + f), ...liste.files.map((f) => 'englisch/data/' + f), 'englisch/data/dateien.json'];
  // einzeln laden, damit eine fehlende Datei nicht alles verhindert
  await Promise.all(urls.map((u) => cache.add(new Request(u, { cache: 'reload' })).catch(() => {})));
}
self.addEventListener('message', (e) => { if (e.data === 'englisch-vorladen') e.waitUntil(englischVorladen().catch(() => {})); });

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.startsWith(EN)) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE_EN);
      const treffer = await cache.match(req, { ignoreSearch: true });
      const frisch = fetch(req).then((r) => { if (r.ok) cache.put(req, r.clone()); return r; });
      if (treffer) { e.waitUntil(frisch.catch(() => {})); return treffer; }
      return frisch;
    })());
    return;
  }
  e.respondWith(fetch(req, { cache: 'no-cache' }).then((r) => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then((x) => x.put(req, c)); } return r; })
    .catch(() => caches.match(req, { ignoreSearch: true })));
});
