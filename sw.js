// Offline für alle Fächer.
// Mathe und Grundschule: erst Netz, sonst Zwischenspeicher; Unverändertes ohne Rückfrage (vomStand, ausBaum). Den Vorrat dafür legt gemeinsam/offline.js an
// (Caches „lp-off-…“: Grundlagen automatisch, Bilder und Bücher auf Wunsch).
// Englisch: wird beim ersten Besuch komplett gespeichert (Liste: englisch/data/dateien.json),
// danach kommt alles sofort aus dem Speicher. Im Hintergrund wird nur geholt, was sich geändert hat.
const CACHE = 'lernplattform-v1';
const CACHE_EN = 'lernplattform-englisch';
const BLEIBT = (x) => x === CACHE || x === CACHE_EN || x.startsWith('lp-off-') || x.startsWith('lp-hefte');
const GEMEINSAM = ['./', 'manifest.webmanifest', 'icon.svg', 'gemeinsam/fachwahl.js', 'gemeinsam/zurueck.js', 'gemeinsam/fachwahl.css', 'gemeinsam/laden.js', 'gemeinsam/dunkel.js', 'gemeinsam/dunkel.css', 'gemeinsam/teilen.js', 'gemeinsam/teilen.css', 'gemeinsam/zettel.js', 'gemeinsam/zettel.css', 'gemeinsam/tastatur.js', 'gemeinsam/tastatur-belegung.js', 'gemeinsam/tastatur.css', 'gemeinsam/fortschritt.js', 'gemeinsam/fortschritt-kern.js', 'gemeinsam/fortschritt.css', 'gemeinsam/uebungszeit.js'];
const EN = new URL('englisch/', self.registration.scope).pathname;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((k) => Promise.all(k.filter((x) => !BLEIBT(x)).map((x) => caches.delete(x)))).then(umhaengen).catch(() => {}).then(() => self.clients.claim())));
/* Einmalig nach dem Umzug der großen Bilder (BILDER_SEITE, unten): schon Geladenes unter der neuen Adresse weiterführen statt neu zu laden */
const UMGEZOGEN = /^grundschule\/bilder\/(voegel|tiere|wald|pflanzen)\//;
async function umhaengen() {
  if (!BASIS_PFAD.endsWith('/Lernplattform/')) return;
  const c = await caches.open(CACHE);
  for (const q of await c.keys()) {
    const u = new URL(q.url); if (!u.pathname.startsWith(BASIS_PFAD) || !UMGEZOGEN.test(pfadVon(u))) continue;
    const neu = u.origin + BILDER_SEITE + pfadVon(u) + u.search, r = await c.match(q);
    if (r && !await c.match(neu)) await c.put(neu, r);
    await c.delete(q);
  }
}

/* Englisch vollständig halten: Die Liste nennt je Datei eine Prüfsumme (sha) und für alles zusammen eine Fassung (version).
   Ist die Fassung schon vollständig da (EN_STAND), bleibt es bei der Liste. Sonst kommt nur, was fehlt oder anders ist, sechs Dateien auf einmal und mit niedrigem Rang. */
const EN_STAND = new URL('__englisch/stand', self.registration.scope).href;
const kurzSha = async (buf) => [...new Uint8Array(await crypto.subtle.digest('SHA-1', buf))].slice(0, 4).map((b) => b.toString(16).padStart(2, '0')).join('');
let englischLauf = null, enStand = null; // enStand: { seit, p: Promise<Last-Modified der Seite> }
const englischVorladen = () => englischLauf ||= englischHolen().finally(() => { englischLauf = null; });
async function englischHolen() {
  const liste = await fetch('englisch/data/dateien.json', { cache: 'no-store' }).then((r) => r.json());
  const cache = await caches.open(CACHE_EN), sha = liste.sha || {};
  const fertig = await cache.match(EN_STAND).then((r) => r && r.text());
  // die gemeinsamen Dateien gehören nicht zur Fassung von Englisch, unverändert kosten sie nur eine kurze Rückfrage
  const offen = GEMEINSAM.map((u) => [u]);
  if (!liste.sha || fertig !== liste.version) offen.push(['englisch/', sha['index.html']], ...liste.app.map((f) => ['englisch/' + f, sha[f]]), ...liste.files.map((f) => ['englisch/data/' + f, sha['data/' + f]]), ['englisch/data/dateien.json']);
  let alles = true;
  const arbeiter = async () => {
    for (let x; (x = offen.shift());) {
      const [u, soll] = x;
      try { // einzeln laden, damit eine fehlende Datei nicht alles verhindert
        const da = soll && await cache.match(u);
        if (da && await kurzSha(await da.arrayBuffer()) === soll) continue;
        const r = await fetch(u, { cache: soll ? 'reload' : 'no-cache', priority: 'low' });
        if (!r.ok) throw new Error(u);
        const k = r.clone(); await cache.put(u, r);
        if (soll && await kurzSha(await k.arrayBuffer()) !== soll) alles = false; // der Server hat noch den alten Stand: beim nächsten Öffnen wieder nachsehen
      } catch { alles = false; }
    }
  };
  await Promise.all(Array.from({ length: 6 }, arbeiter));
  if (alles && liste.sha) await cache.put(EN_STAND, new Response(liste.version));
}
self.addEventListener('message', (e) => {
  if (e.data === 'hefte-neu') hefteDaten = null;
  if (e.data === 'englisch-vorladen') e.waitUntil(englischVorladen().catch(() => {}));
  // aus den anderen Fächern: Englisch nur laden, wenn es noch gar nicht gespeichert ist
  if (e.data === 'englisch-vorladen-falls-leer') e.waitUntil(caches.open(CACHE_EN).then((c) => c.keys()).then((k) => (k.length ? null : englischVorladen())).catch(() => {}));
});

/* Genau diese Adresse aus dem Vorrat. „ignoreSearch“ geht jedes Mal den ganzen Speicher durch, und der hat mit dem Offline-Paket
   über 5000 Dateien: am Handy bremst das den Start um Sekunden. Deshalb immer zuerst so suchen */
async function genau(req) {
  const url = new URL(req.url);
  return (await caches.match(url.href)) || (url.search && await caches.match(url.origin + url.pathname)) || null;
}

/* ---------- Unveränderte Dateien ohne Rückfrage ----------
   GitHub Pages gibt allen Dateien einer Veröffentlichung fast dieselbe Zeit (Last-Modified). Die Seite selbst kommt immer frisch aus dem Netz
   und verrät damit den aktuellen Stand. Was im Vorrat dieselbe Zeit trägt (gleicherStand), ist genau dieser Stand und kommt sofort, statt für jede der
   rund hundert Dateien einzeln beim Server nachzufragen. Nach einer Veröffentlichung passt die Zeit nicht mehr, dann entscheidet die Prüfsumme (ausBaum). */
const STAND_GILT = 10 * 60 * 1000;
let stand = null; // { zeit: Last-Modified, seit }
/* Die großen Bilder der Startseite liegen in der Schwesterseite „Lernplattform-Dateien“ (Ordner docs/, siehe grundschule/js/szene-grund.js). Sie wird für sich
   veröffentlicht und hat deshalb eine eigene Zeit. Die kleine Datei stand.txt verrät sie, gefragt wird schon beim Öffnen der Seite, nebenher. */
const BILDER_SEITE = '/Lernplattform-Dateien/';
let bilderStand = null; // { p: Promise<Last-Modified oder ''>, seit }
function frageBilderStand() {
  bilderStand = { seit: Date.now(), p: fetch(BILDER_SEITE + 'stand.txt', { cache: 'no-cache' }).then((r) => (r.ok && zeitVon(r)) || '').catch(() => '') };
}
/* Pfad im Repo, für beide Seiten gleich: „grundschule/bilder/…“ */
const pfadVon = (url) => url.pathname.slice((url.pathname.startsWith(BILDER_SEITE) ? BILDER_SEITE : BASIS_PFAD).length);
const zeitVon = (r) => r.headers.get('last-modified');
// GitHub entpackt eine Veröffentlichung auf mehreren Servern über einige Sekunden (gemessen am 30.12.2026: bis zu 18), zwei Veröffentlichungen liegen weiter auseinander
const gleicherStand = (a, b) => !!a && !!b && Math.abs(Date.parse(a) - Date.parse(b)) <= 25000;
async function vomStand(req) {
  const fremd = new URL(req.url).pathname.startsWith(BILDER_SEITE), s = fremd ? bilderStand : stand;
  if (!s || Date.now() - s.seit > STAND_GILT || req.headers.has('range') || req.cache === 'reload' || req.cache === 'no-store') return null;
  const url = new URL(req.url); if (url.search) return null;
  for (const name of fremd ? [CACHE, 'lp-off-kern', 'lp-off-bilder'] : [CACHE, 'lp-off-kern']) {
    const r = await caches.match(url.href, { cacheName: name });
    if (r && gleicherStand(zeitVon(r), fremd ? await Promise.race([s.p, new Promise((ok) => setTimeout(() => ok(''), 3000))]) : s.zeit)) return r;
  }
  return null;
}

/* ---------- Nach einer Veröffentlichung nur Geändertes laden ----------
   GitHub Pages gibt dann allen Dateien eine neue Zeit, auch den unveränderten. Ob eine Datei im Vorrat noch stimmt, sagt ihre Git-Prüfsumme: Die Verzeichnisse
   von main liefert die GitHub-API, je Ordner eine kleine Liste. Gefragt wird erst, wenn die Seite ihre neue Zeit genannt hat. Was veröffentlicht ist, war vorher
   auf main, die Liste ist also nie älter als die Seite. Steht dort etwas Neueres, als schon veröffentlicht ist, passt die Prüfsumme nicht und es gilt das Netz.
   Die Datei selbst lädt gleichzeitig los und wird abgebrochen, sobald der Vorrat bestätigt ist: So dauert es nie länger als ohne Liste, auch wenn die API
   nicht antwortet oder nichts mehr hergibt (60 Anfragen je Stunde und Anschluss). Nur auf der echten Seite, nicht beim Entwickeln. */
const BAUM = location.hostname.endsWith('.github.io') ? `https://api.github.com/repos/${location.hostname.split('.')[0]}/${new URL(self.registration.scope).pathname.split('/')[1]}/git/trees/main` : '';
let baum = null, baumPause = 0; // { zeit: Last-Modified der Seite, listen: Map(Ordner → Promise<{ Name: sha }>) }
function liste(zeit, ordner) {
  if (!baum || baum.zeit !== zeit) baum = { zeit, listen: new Map() };
  let p = baum.listen.get(ordner); if (p) return p;
  p = (async () => {
    if (Date.now() < baumPause) throw new Error('Pause');
    const flach = !ordner || ordner === 'grundschule' || ordner === 'grundschule/daten'; // „daten“ hat fast 2000 Dateien, gebraucht werden beim Start die obersten
    const r = await fetch(BAUM + (ordner && ':' + ordner) + (flach ? '' : '?recursive=1'), { cache: 'no-store' });
    if (!r.ok) { baumPause = Date.now() + STAND_GILT; throw new Error(String(r.status)); }
    const d = await r.json(); if (d.truncated) throw new Error('zu lang');
    return Object.fromEntries(d.tree.map((x) => [x.path, x.sha]));
  })();
  p.catch(() => {}); baum.listen.set(ordner, p); return p;
}
/* Ordner mit eigener Liste und Name darin. Englisch und die Bilder haben eigene Wege */
function imBaum(pfad) {
  const t = pfad.split('/');
  if (/^(englisch|grundschule\/(bilder|tools))\//.test(pfad)) return null;
  const n = t[0] === 'grundschule' ? Math.min(2, t.length - 1) : Math.min(1, t.length - 1);
  return [t.slice(0, n).join('/'), t.slice(n).join('/')];
}
const gitSha = async (buf) => {
  const kopf = new TextEncoder().encode(`blob ${buf.byteLength}\0`), alles = new Uint8Array(kopf.length + buf.byteLength);
  alles.set(kopf); alles.set(new Uint8Array(buf), kopf.length);
  return [...new Uint8Array(await crypto.subtle.digest('SHA-1', alles))].map((b) => b.toString(16).padStart(2, '0')).join('');
};
async function ausBaum(e) {
  const req = e.request, url = new URL(req.url), s = stand;
  if (req.cache === 'no-cache') return null; // ausdrücklich frisch gewünscht, so auch von gemeinsam/offline.js, das selbst nur Geändertes holt
  if (!BAUM || !s || Date.now() - s.seit > STAND_GILT || url.search || url.origin !== location.origin || !url.pathname.startsWith(BASIS_PFAD) || req.headers.has('range') || req.cache === 'reload' || req.cache === 'no-store') return null;
  const ort = imBaum(decodeURIComponent(pfadVon(url))); if (!ort) return null;
  for (const name of [CACHE, 'lp-off-kern']) {
    const r = await caches.match(url.href, { cacheName: name }); if (!r) continue;
    const soll = (await liste(s.zeit, ort[0]))[ort[1]]; if (!soll) return null;
    const buf = await r.arrayBuffer(); if (await gitSha(buf) !== soll) continue;
    // mit der Zeit der neuen Veröffentlichung zurücklegen, dann reicht beim nächsten Mal vomStand()
    const kopf = new Headers(r.headers); kopf.set('last-modified', s.zeit); for (const k of ['etag', 'content-encoding', 'content-length']) kopf.delete(k);
    const neu = new Response(buf, { headers: kopf }), k = neu.clone();
    return { neu, ablegen: () => caches.open(name).then((c) => c.put(url.href, k)) };
  }
  return null;
}

/* Aus dem Vorrat: Ordner-Adressen („grundschule/“) als index.html, Bereichsanfragen (PDF, Audio) als 206 */
async function ausVorrat(req) {
  const url = new URL(req.url);
  let r = await genau(req) || await caches.match(req, { ignoreSearch: true });
  if (!r && url.pathname.endsWith('/')) r = await caches.match(url.origin + url.pathname + 'index.html', { ignoreSearch: true });
  if (!r) return null;
  return alsBereich(req, r);
}
async function alsBereich(req, r) {
  const bereich = req.headers.get('range')?.match(/^bytes=(\d*)-(\d*)$/);
  if (!bereich) return r;
  const blob = await r.blob();
  const von = bereich[1] ? +bereich[1] : Math.max(0, blob.size - +bereich[2]);
  const bis = bereich[1] && bereich[2] ? Math.min(+bereich[2], blob.size - 1) : blob.size - 1;
  return new Response(blob.slice(von, bis + 1), { status: 206, headers: {
    'Content-Type': r.headers.get('Content-Type') || '', 'Content-Range': `bytes ${von}-${bis}/${blob.size}`, 'Content-Length': String(bis - von + 1), 'Accept-Ranges': 'bytes' } });
}

/* Bei Bildern mit Stempel ältere Stände derselben Datei weglassen */
async function ersetzen(c, req, r) {
  const url = new URL(req.url);
  if (url.search && BILD_ORDNER.test(pfadVon(url))) for (const alt of await c.keys(req, { ignoreSearch: true })) if (alt.url !== req.url) await c.delete(alt);
  await c.put(req, r);
}
/* Vogelmodelle (je rund 0,2 MB): Wer in der Sammlung alle 3D-Vögel durchblättert, hätte sonst über 70 MB auf dem Gerät. Die zuletzt geholten bleiben, das Offline-Paket ist nicht betroffen */
const MODELL = /^grundschule\/bilder\/voegel\/3d\/.+\.[vb]3d$/, MODELLE_HOECHSTENS = 40; let modelleGeholt = 0;
async function modelleBegrenzen(c) {
  if (modelleGeholt++ % 5) return; // das Verzeichnis nicht bei jedem Vogel durchgehen
  const l = (await c.keys()).filter((q) => MODELL.test(pfadVon(new URL(q.url)))); // älteste zuerst
  await Promise.all(l.slice(0, Math.max(0, l.length - MODELLE_HOECHSTENS)).map((q) => c.delete(q)));
}
/* Neue Fassung aus dem Netz dort ablegen, wo die Datei schon liegt (Offline-Paket), sonst im allgemeinen Zwischenspeicher */
async function ablegen(req, r) {
  if (req.headers.has('range') || r.status !== 200) return;
  const allgemein = await caches.open(CACHE), url = new URL(req.url), adresse = url.origin + url.pathname; // im Offline-Paket liegt alles ohne Stempel
  for (const name of await caches.keys()) {
    if (!name.startsWith('lp-off-') || name === 'lp-off-meta') continue;
    const c = await caches.open(name);
    if (await c.match(adresse) || (url.search && await c.match(url.href))) { await ersetzen(c, req, r); await allgemein.delete(url.href); return; } // sonst läge im allgemeinen Speicher weiter der alte Stand
  }
  await ersetzen(allgemein, req, r);
  if (MODELL.test(pfadVon(url))) await modelleBegrenzen(allgemein);
}

async function netzZuerst(e) {
  const req = e.request, seite = req.mode === 'navigate';
  if (!seite) { const da = await vomStand(req).catch(() => null); if (da) return da; }
  const halt = new AbortController();
  const netz = fetch(req, { cache: 'no-cache', signal: halt.signal }).then((r) => {
    if (r.ok) e.waitUntil(ablegen(req, r.clone()).catch(() => {}));
    if (seite) stand = r.ok && zeitVon(r) ? { zeit: zeitVon(r), seit: Date.now() } : null;
    return r;
  });
  if (self.navigator && self.navigator.onLine === false) {
    const v = await ausVorrat(req);
    if (v) { netz.catch(() => {}); return v; }
  }
  // langsames Netz: nach 7 s den Vorrat nehmen, falls vorhanden
  const warten = new Promise((ok) => setTimeout(() => ok('zeit'), 7000));
  const gleich = seite ? null : ausBaum(e).catch(() => null).then((x) => x || new Promise(() => {})); // meldet sich nur, wenn der Vorrat noch stimmt
  const erstes = await Promise.race([netz.catch(() => 'fehler'), warten, ...(gleich ? [gleich] : [])]);
  if (erstes.neu) { halt.abort(); netz.catch(() => {}); e.waitUntil(erstes.ablegen().catch(() => {})); return erstes.neu; }
  if (erstes instanceof Response) return erstes;
  const v = await ausVorrat(req);
  if (v) { netz.catch(() => {}); return v; }
  return netz;
}

/* Bilder der App (Themenbilder, Symbole, Vorschauen): sofort aus dem Speicher, sonst erscheinen sie bei jedem Seitenwechsel
   erst nach der Rückfrage beim Server, eins nach dem anderen. Aufgefrischt wird im Hintergrund, je Bild höchstens einmal in der Stunde. */
const BILD_ORDNER = /^grundschule\/bilder\/.+\.(svg|webp|png|jpe?g)$/i, geprueft = new Map();
async function bildZuerst(e) {
  const url = e.request.url;
  // Adresse mit Stempel (Vogelblätter „kormoran.webp?a1b2c3“): Der Inhalt gehört fest zum Stempel, ein anderer Stand zählt nur ohne Netz
  if (new URL(url).search) return (await caches.match(e.request)) || netzZuerst(e);
  const da = await genau(e.request);
  if (!da) { geprueft.set(url, Date.now()); return netzZuerst(e); }
  if (Date.now() - (geprueft.get(url) || 0) > 36e5) {
    geprueft.set(url, Date.now());
    e.waitUntil(fetch(e.request, { cache: 'no-cache' }).then((r) => (r.ok ? ablegen(e.request, r) : null)).catch(() => geprueft.delete(url)));
  }
  return da;
}

/* Geschützte Zeitschrifteninhalte (gemeinsam/hefte.js): Ist das Gerät freigeschaltet, kommen alle Dateien der geschützten
   Liste vom Cloudflare-Worker „lernplattform-privat“ statt aus dem öffentlichen Repo. Was schon einmal geladen wurde und laut
   Liste noch stimmt (Kopfzeile x-sha), kommt sofort aus dem Speicher. */
const HEFTE_ORDNER = /^grundschule\/(zeitschriften|bilder\/(_v\/)?zeitschriften|daten\/volltext|daten\/heftmaterial|buecher)\//;
const BASIS_PFAD = new URL(self.registration.scope).pathname;
let hefteDaten = null;
const hefte = () => hefteDaten ||= (async () => {
  const c = await caches.open('lp-hefte-meta'), von = (n) => c.match(new URL('__hefte/' + n, self.registration.scope).href).then((r) => r && r.json());
  const [z, l] = await Promise.all([von('zugang'), von('liste')]);
  return z && l ? { ...z, karte: new Map(l.dateien.map((x) => [x[0], x[1]])) } : null;
})().catch(() => null);
async function ausHeften(e, pfad, h) {
  const req = e.request, url = new URL(req.url), adresse = url.origin + url.pathname, sha = h.karte.get(pfad);
  let da = null;
  for (const name of ['lp-hefte', 'lp-off-kern', 'lp-off-bilder', 'lp-off-hefte']) {
    const r = await caches.match(adresse, { cacheName: name, ignoreSearch: true });
    if (r && r.headers.get('x-sha') === sha) return alsBereich(req, r);
    da ||= r;
  }
  try {
    const r = await fetch(h.server + '/' + pfad.split('/').map(encodeURIComponent).join('/'), { headers: { Authorization: 'Bearer ' + h.schluessel }, cache: 'no-store' });
    if (!r.ok) throw new Error(String(r.status));
    const neu = new Response(r.body, { headers: { 'Content-Type': r.headers.get('Content-Type') || '', 'x-sha': sha } });
    // PDFs nicht nebenbei behalten; was gemeinsam/offline.js holt (x-vorrat), legt es selbst ab
    if (!pfad.endsWith('.pdf') && !req.headers.has('x-vorrat')) { const k = neu.clone(); e.waitUntil(caches.open('lp-hefte').then((c) => c.put(adresse, k)).catch(() => {})); }
    return alsBereich(req, neu);
  } catch {
    return da ? alsBereich(req, da) : new Response('', { status: 503 });
  }
}

/* Begleitmaterial der Zeitschriften (Cloudflare R2, grundschule/material/…): nur auf freigeschalteten Geräten, direkt vom Worker.
   Ebenso Online-PDFs der Quellen, die der Worker vom Original durchreicht (grundschule/extern/<id>.pdf) */
async function ausMaterial(req, pfad, h) {
  if (!h) return new Response('', { status: 404 });
  const kopf = { Authorization: 'Bearer ' + h.schluessel }; if (req.headers.has('range')) kopf.Range = req.headers.get('range');
  return fetch(h.server + '/' + pfad.split('/').map(encodeURIComponent).join('/'), { headers: kopf, cache: 'no-store' }).catch(() => new Response('', { status: 503 }));
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET') return;
  // große PDFs aus dem Repo „lernplattform-dateien“ (raw.githubusercontent.com): wie eigene Dateien behandeln, damit sie offline gehen
  if (url.origin === 'https://raw.githubusercontent.com' && url.pathname.toLowerCase().startsWith('/einmoritz-spec/lernplattform-dateien/')) { e.respondWith(netzZuerst(e)); return; }
  if (url.origin !== location.origin) return;
  if (url.pathname.startsWith(EN)) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE_EN);
      const treffer = await cache.match(req, { ignoreSearch: true });
      const holen = () => fetch(req).then((r) => { if (r.ok) cache.put(req, r.clone()); return r; });
      if (!treffer) return holen();
      // Die Seite selbst kommt im Hintergrund immer frisch und verrät den Stand (wie bei vomStand). Was dieselbe Zeit trägt, ist aktuell und braucht keine Rückfrage
      if (req.mode === 'navigate') { const p = holen(); enStand = { seit: Date.now(), p: p.then(zeitVon).catch(() => '') }; e.waitUntil(enStand.p); return treffer; }
      const s = enStand && Date.now() - enStand.seit < STAND_GILT ? enStand.p : null;
      e.waitUntil((async () => { if (!s || !gleicherStand(zeitVon(treffer), await s)) await holen(); })().catch(() => {}));
      return treffer;
    })());
    return;
  }
  if (req.mode === 'navigate' && url.pathname.startsWith(BASIS_PFAD + 'grundschule/')) frageBilderStand();
  let pfad = ''; try { pfad = decodeURIComponent(pfadVon(url)); } catch { /* seltsame Adresse */ }
  if (url.pathname.startsWith(BILDER_SEITE)) { e.respondWith(BILD_ORDNER.test(pfad) ? bildZuerst(e) : netzZuerst(e)); return; }
  // Eine noch offene Seite oder alter Code aus dem Vorrat (langsames Netz) fragt nach dem alten Ort der großen Bilder. Den gibt es online nicht mehr
  if (BASIS_PFAD.endsWith('/Lernplattform/') && UMGEZOGEN.test(pfad)) {
    const neu = { request: new Request(url.origin + BILDER_SEITE + pfadVon(url) + url.search, { cache: req.cache === 'only-if-cached' ? 'default' : req.cache }), waitUntil: (p) => e.waitUntil(p) };
    e.respondWith(BILD_ORDNER.test(pfad) ? bildZuerst(neu) : netzZuerst(neu)); return;
  }
  if (/^grundschule\/(material|extern)\//.test(pfad)) { e.respondWith(hefte().then((h) => ausMaterial(req, pfad, h))); return; }
  if (pfad.startsWith('grundschule/')) {
    e.respondWith(hefte().then((h) => h && h.karte.has(pfad) ? ausHeften(e, pfad, h) : !h && HEFTE_ORDNER.test(pfad) ? new Response('', { status: 404 }) : BILD_ORDNER.test(pfad) ? bildZuerst(e) : netzZuerst(e)));
    return;
  }
  e.respondWith(netzZuerst(e));
});
