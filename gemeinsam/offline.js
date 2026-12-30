// Offline-Speicher der Lernplattform.
// „Grundlagen“ (Mathe, Grundschule mit Arbeitsblatt-Editor und Inhalten) wird automatisch gespeichert,
// „Bilder“ und „Bücher“ der Grundschule nur auf Wunsch. Englisch hat seinen eigenen Vorrat (sw.js).
// Die Dateiliste kommt aus dem GitHub-Repo (immer aktuell); geladen wird nur, was sich geändert hat.
// Einbinden: <script src="../gemeinsam/offline.js" defer></script>
(() => {
  if (!('caches' in window) || !/^https?:$/.test(location.protocol)) return;
  const BASIS = new URL('../', document.currentScript.src);
  const REPO = (() => {
    const m = location.hostname.match(/^([^.]+)\.github\.io$/);
    const repo = BASIS.pathname.split('/').filter(Boolean)[0];
    return m && repo ? `${m[1]}/${repo}` : 'einmoritz-spec/Lernplattform';
  })();
  const BAUM_URL = `https://api.github.com/repos/${REPO}/git/trees/main?recursive=1`;
  // große PDFs (Bücher) liegen im Repo „lernplattform-dateien“ und kommen über raw.githubusercontent.com
  const DATEI_REPO = 'einmoritz-spec/lernplattform-dateien';
  const DATEI_BAUM = `https://api.github.com/repos/${DATEI_REPO}/git/trees/main?recursive=1`;
  const DATEI_ROH = `https://raw.githubusercontent.com/${DATEI_REPO}/main/`;
  const DATEI_PFAD = /^grundschule\/literatur\//;
  // Große Bilder der Startseite: im selben Repo unter docs/, veröffentlicht als eigene GitHub-Seite daneben (grundschule/js/szene-grund.js, BILDORT).
  // In der Liste behalten sie ihr „docs/“ vor dem Pfad, für die Pakete zählt der Pfad ohne.
  const BILD_PFAD = /^docs\/grundschule\/bilder\//, BILD_SEITE = (window.BILDORT ?? /\.github\.io$/.test(location.hostname)) ? new URL('/Lernplattform-Dateien/', location.origin).href : BASIS.href;
  const ohneDocs = (p) => p.replace(/^docs\//, '');
  // Zeitschrifteninhalte: nur auf freigeschalteten Geräten (gemeinsam/hefte.js), Liste aus dem Speicher; geladen wird über sw.js
  const hefteListe = async () => { try { const r = await (await caches.open('lp-hefte-meta')).match(new URL('__hefte/liste', BASIS).href); return r ? (await r.json()).dateien.map(([path, sha, size]) => ({ path, sha, size, type: 'blob' })) : []; } catch { return []; } };
  const gleich = (a, b) => !!a && !!b && (a.startsWith(b) || b.startsWith(a));
  const META = 'lp-off-meta';
  const HEFT_PDF = /^grundschule\/(zeitschriften\/pdf\/|referendariat\/rathmann-)/;
  const PAUSE = 15 * 60 * 1000; // so oft wird höchstens beim Repo nachgefragt

  // große Bildordner nur auf Wunsch; Startbilder und kleine Ordner (Geld, Mathe, Textaufgaben …) gehören zu den Grundlagen
  // Vorschaubilder (bilder/_v/…) gehören zum selben Paket wie ihre Originale
  const ORIGINAL = (p) => p.replace(/^grundschule\/bilder\/_v\//, 'grundschule/bilder/');
  const GROSSE_BILDER = /^grundschule\/bilder\/(material|zeitschriften|sachunterricht|schulgarten|praxis|voegel|tiere)\//;
  const PAKETE = [
    { id: 'kern', name: 'Grundlagen', info: 'App, Arbeitsblatt-Editor, Inhalte, Mathe', auto: true, passt: (p) => {
      if (['index.html', 'manifest.webmanifest', 'icon.svg'].includes(p) || p.startsWith('icons/')) return true;
      if (p.startsWith('gemeinsam/')) return !p.endsWith('.md') && !p.startsWith('gemeinsam/tools/');
      if (p.startsWith('sudoku/')) return !p.startsWith('sudoku/tools/') && !p.endsWith('.md');
      if (p.startsWith('krimi/')) return !p.startsWith('krimi/tools/') && !p.endsWith('.md');
      if (/^(physik|biologie|chemie)\//.test(p)) return !/\/(tests|tools)\//.test(p) && !/\.md$/.test(p);
      if (p.startsWith('mathe/')) return !/\/(tests|docs)\//.test(p) && !/\.md$|package\.json$/.test(p);
      if (p.startsWith('grundschule/bilder/')) return !GROSSE_BILDER.test(ORIGINAL(p));
      if (p.startsWith('grundschule/')) return p === 'grundschule/index.html' || p === 'grundschule/manifest.webmanifest' || /^grundschule\/(css|js|fonts|daten|rundgang|icons)\//.test(p) || /^grundschule\/tools\/(voegel|tiere)\/(motor|helfer|schlank|bilder|arten\/[^/]+)\.js$/.test(p);
      return false;
    } },
    { id: 'bilder', name: 'Bilder', info: 'Fotos und Material der Grundschule', passt: (p) => GROSSE_BILDER.test(ORIGINAL(p)) },
    { id: 'buecher', name: 'Bücher', info: 'Fachbücher als PDF', passt: (p) => p.startsWith('grundschule/literatur/') && p.endsWith('.pdf') },
    { id: 'hefte', name: 'Zeitschriften', info: 'Friedrich-Hefte als PDF', passt: (p) => HEFT_PDF.test(p) },
  ];
  const cacheName = (id) => 'lp-off-' + id;
  const url = (p) => BILD_PFAD.test(p) ? BILD_SEITE + ohneDocs(p) : DATEI_PFAD.test(p) ? DATEI_ROH + p : new URL(p, BASIS).href;

  /* Zustand je Paket: { an, shas: {pfad: sha}, anzahl, bytes } – liegt im Cache-Speicher, nicht im localStorage */
  const metaKey = (id) => url('__offline/' + id + '.json');
  async function leseMeta(id) {
    const r = await (await caches.open(META)).match(metaKey(id));
    const m = r ? await r.json() : {};
    if (id === 'hefte' && m.shas && !m.neu) { m.shas = {}; await caches.delete(cacheName(id)); } // früher unter raw.githubusercontent.com abgelegt
    if (id === 'hefte') m.neu = 1;
    return { an: !!PAKETE.find((x) => x.id === id).auto, shas: {}, anzahl: 0, bytes: 0, ...m };
  }
  async function schreibeMeta(id, m) {
    await (await caches.open(META)).put(metaKey(id), new Response(JSON.stringify(m), { headers: { 'Content-Type': 'application/json' } }));
  }

  /* Git-Prüfsumme der geladenen Datei: stimmt sie nicht (GitHub Pages noch nicht neu gebaut), wird beim nächsten Mal erneut geladen */
  async function gitSha(buf) {
    const kopf = new TextEncoder().encode(`blob ${buf.byteLength}\0`);
    const alles = new Uint8Array(kopf.length + buf.byteLength);
    alles.set(kopf); alles.set(new Uint8Array(buf), kopf.length);
    return [...new Uint8Array(await crypto.subtle.digest('SHA-1', alles))].map((b) => b.toString(16).padStart(2, '0')).join('');
  }

  let baum = null;
  async function holeBaum(erzwingen) {
    if (baum) return baum;
    let zuletzt = 0;
    try { zuletzt = +localStorage.getItem('lernplattform:offline-zeit') || 0; } catch { /* privat */ }
    if (!erzwingen && Date.now() - zuletzt < PAUSE) return null;
    const r = await fetch(BAUM_URL, { cache: 'no-store', headers: { Accept: 'application/vnd.github+json' } });
    if (!r.ok) throw new Error('Repo nicht erreichbar');
    const d = await r.json();
    try { localStorage.setItem('lernplattform:offline-zeit', String(Date.now())); } catch { /* privat */ }
    // ohne diese Liste lieber gar nicht abgleichen, sonst gälten Bücher und Bilder als gelöscht und flögen aus dem Vorrat
    const r2 = await fetch(DATEI_BAUM, { cache: 'no-store', headers: { Accept: 'application/vnd.github+json' } });
    if (!r2.ok) throw new Error('Dateien-Repo nicht erreichbar');
    const extra = (await r2.json()).tree.filter((x) => x.type === 'blob' && (DATEI_PFAD.test(x.path) || BILD_PFAD.test(x.path)));
    const draussen = new Set(extra.map((x) => ohneDocs(x.path)));
    const h = await hefteListe(), hp = new Set(h.map((x) => x.path));
    return baum = d.tree.filter((x) => x.type === 'blob' && !DATEI_PFAD.test(x.path) && !hp.has(x.path) && !draussen.has(x.path)).concat(extra, h);
  }

  /* Fortschritt für die Anzeige */
  const lauf = {}; // id -> { fertig, gesamt }
  const aus = new Set(); // während des Ladens ausgeschaltet
  const hoerer = new Set();
  const melde = () => { hoerer.forEach((f) => { try { f(); } catch { /* egal */ } }); dispatchEvent(new Event('lernplattform-offline')); };

  // Datensparen oder Mobilfunk: das automatische Paket wartet, außer man schaltet es selbst ein
  const sparen = () => { const c = navigator.connection; return !!(c?.saveData || c?.type === 'cellular'); };

  // Vorrang: Solange die Seite selbst etwas lädt (z. B. den Arbeitsblatt-Editor), ruht der Vorrat und gibt die Leitung frei.
  // Laufende Abrufe werden abgebrochen und danach wiederholt.
  let vorrang = 0, frei = null, freigeben = null, stopp = new AbortController();
  const vorrangFuer = (arbeit) => {
    if (!vorrang++) { frei = new Promise((ok) => { freigeben = ok; }); stopp.abort(); }
    const ende = () => { if (!--vorrang) { stopp = new AbortController(); frei = null; freigeben(); } };
    // spätestens nach 60 s geht es weiter, auch wenn etwas hängt
    Promise.race([Promise.resolve(arbeit).catch(() => {}), new Promise((ok) => setTimeout(ok, 60000))]).then(ende);
    return arbeit;
  };

  async function abgleich(p, liste, gewollt) {
    const m = await leseMeta(p.id);
    const dateien = liste.filter((x) => p.passt(ohneDocs(x.path)));
    m.anzahl = dateien.length; m.bytes = dateien.reduce((s, x) => s + (x.size || 0), 0);
    if (!m.an || (p.auto && gewollt !== p.id && sparen())) { await schreibeMeta(p.id, m); return; }
    const cache = await caches.open(cacheName(p.id));
    const da = new Set(dateien.map((x) => x.path));
    // Bilder, die in die Schwesterseite umgezogen sind: im Vorrat umhängen statt neu laden
    for (const x of dateien) {
      const alt = ohneDocs(x.path);
      if (alt === x.path || m.shas[x.path] || !gleich(m.shas[alt], x.sha)) continue;
      const r = await cache.match(url(alt)); if (r) { await cache.put(url(x.path), r); m.shas[x.path] = x.sha; }
    }
    for (const pf of Object.keys(m.shas)) if (!da.has(pf)) { await cache.delete(url(pf)); delete m.shas[pf]; }
    // Programm und Schriften zuerst, dann Inhalte, Bilder zuletzt: So öffnet der Editor schon bald aus dem Speicher
    const rang = (pf) => /\/(js|css|fonts)\//.test(pf) || pf.startsWith('gemeinsam/') ? 0 : /\/bilder\//.test(pf) ? 2 : 1;
    const offen = dateien.filter((x) => !gleich(m.shas[x.path], x.sha)).sort((a, b) => rang(a.path) - rang(b.path));
    if (!offen.length) { await schreibeMeta(p.id, m); return; }
    lauf[p.id] = { fertig: dateien.length - offen.length, gesamt: dateien.length };
    melde();
    const leise = p.auto && gewollt !== p.id; // läuft ungefragt nebenher: weniger auf einmal, niedriger Rang
    let i = 0, seitSpeichern = 0;
    // Steht die lebendige Startseite offen, holt nur einer und macht nach jeder Datei dreimal so lange Pause, wie sie gedauert hat: Sonst ruckelt die Landschaft und der Lüfter läuft.
    // Auf jeder anderen Seite und im Hintergrund geht es mit voller Kraft weiter
    const schonen = () => leise && !document.hidden && !!document.body?.classList.contains('startseite');
    const arbeiter = async (_, nr) => {
      while (i < offen.length) {
        if (aus.has(p.id)) return; // inzwischen ausgeschaltet
        if (frei) { await frei; continue; }
        if (nr && schonen()) { await new Promise((ok) => setTimeout(ok, 1500)); continue; }
        const ab = performance.now();
        const x = offen[i++], halt = stopp.signal;
        try {
          const r = await fetch(url(x.path), { cache: 'no-cache', signal: halt, ...(leise ? { priority: 'low' } : {}), ...(x.sha.length < 40 ? { headers: { 'x-vorrat': '1' } } : {}) }); // kurze Prüfsumme = geschützte Heftdatei
          if (r.ok) {
            const buf = await r.clone().arrayBuffer();
            await cache.put(url(x.path), r);
            m.shas[x.path] = await gitSha(buf);
          }
        } catch { if (halt.aborted) { offen.push(x); continue; } /* sonst nächstes Mal */ }
        lauf[p.id].fertig++;
        melde();
        if (++seitSpeichern >= 25) { seitSpeichern = 0; await schreibeMeta(p.id, m); }
        if (schonen()) await new Promise((ok) => setTimeout(ok, Math.min(5000, 3 * (performance.now() - ab))));
      }
    };
    await Promise.all(Array.from({ length: leise ? 3 : 6 }, arbeiter));
    if (!aus.has(p.id)) await schreibeMeta(p.id, m);
    delete lauf[p.id];
    melde();
  }

  let laeuft = null;
  function abgleichen(erzwingen, gewollt) {
    if (laeuft) return laeuft;
    const los = async () => {
      if (!navigator.onLine) return;
      if (frei) await frei;
      const liste = await holeBaum(erzwingen).catch(() => null);
      if (!liste) return;
      // zuerst nur die Größen eintragen, damit die Anzeige sie sofort kennt
      for (const p of PAKETE) {
        const m = await leseMeta(p.id), d = liste.filter((x) => p.passt(ohneDocs(x.path)));
        m.anzahl = d.length; m.bytes = d.reduce((s, x) => s + (x.size || 0), 0);
        await schreibeMeta(p.id, m);
      }
      melde();
      for (const p of PAKETE) await abgleich(p, liste, gewollt).catch(() => {});
      if (!sparen()) navigator.serviceWorker?.controller?.postMessage('englisch-vorladen-falls-leer');
    };
    const mitSperre = navigator.locks ? () => navigator.locks.request('lp-offline', { ifAvailable: true }, (s) => (s ? los() : null)) : los;
    return laeuft = mitSperre().finally(() => { laeuft = null; melde(); });
  }

  let erstesMal = true;
  async function status() {
    if (erstesMal) { erstesMal = false; if (!(await leseMeta('kern')).anzahl) abgleichen(true); }
    const frei = !!window.Hefte?.frei();
    return Promise.all(PAKETE.filter((p) => p.id !== 'hefte' || frei).map(async (p) => {
      const m = await leseMeta(p.id);
      const gespeichert = Object.keys(m.shas).length;
      return { id: p.id, name: p.name, info: p.info, auto: !!p.auto, an: m.an, anzahl: m.anzahl, bytes: m.bytes, gespeichert,
        lauf: lauf[p.id] || null, fertig: m.an && m.anzahl > 0 && gespeichert >= m.anzahl && !lauf[p.id] };
    }));
  }

  async function schalte(id, an) {
    const m = await leseMeta(id);
    m.an = an;
    if (an) aus.delete(id); else aus.add(id);
    if (!an) { m.shas = {}; await caches.delete(cacheName(id)); }
    await schreibeMeta(id, m);
    melde();
    if (an) {
      try { await navigator.storage?.persist?.(); } catch { /* egal */ }
      await laeuft;
      abgleichen(true, id);
    }
  }

  window.LernplattformOffline = { status, schalte, abgleichen, vorrangFuer, beobachte: (f) => { hoerer.add(f); return () => hoerer.delete(f); } };

  // beim Start: kurz warten, damit die Seite selbst zuerst lädt
  const start = () => setTimeout(() => abgleichen(false), 4000);
  if (document.readyState === 'complete') start(); else addEventListener('load', start);
  addEventListener('online', () => abgleichen(false));
})();
