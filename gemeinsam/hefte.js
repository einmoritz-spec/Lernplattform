// Freischalten der geschützten Zeitschrifteninhalte (Repo „lernplattform-privat“, Cloudflare-Worker).
// Nach Eingabe des Codes merkt sich das Gerät einen Schlüssel. Der Service Worker (sw.js) holt damit alle Dateien aus der
// geschützten Liste von dort – für die Seite sind es dieselben Adressen wie immer. Ohne Schlüssel gilt die öffentliche Fassung.
(() => {
  const SERVER = 'https://lernplattform-privat.einmoritz.workers.dev', K = 'lernplattform:hefte', META = 'lp-hefte-meta';
  const BASIS = new URL('../', document.currentScript.src), an = (n) => new URL('__hefte/' + n, BASIS).href;
  const server = () => { try { return (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && localStorage.getItem('lernplattform:hefte-server')) || SERVER; } catch { return SERVER; } };
  const lies = () => { try { return localStorage.getItem(K); } catch { return null; } };
  const moeglich = 'serviceWorker' in navigator && 'caches' in window && /^https?:$/.test(location.protocol);
  const json = (d) => new Response(typeof d === 'string' ? d : JSON.stringify(d), { headers: { 'Content-Type': 'application/json' } });
  const melden = () => navigator.serviceWorker.controller?.postMessage('hefte-neu');
  const holen = (pfad, s, o = {}) => fetch(server() + '/' + pfad, { cache: 'no-store', ...o, headers: { Authorization: 'Bearer ' + s, ...o.headers } });

  /* Liste der geschützten Dateien erneuern, wenn es eine neue gibt */
  async function liste(s) {
    const c = await caches.open(META), alt = await c.match(an('liste')).then((r) => r?.json()).catch(() => null);
    const r = await holen('stand.json', s);
    if (r.status === 401) { await sperren(); throw new Error('gesperrt'); }
    if (!r.ok) throw new Error('offline');
    if (alt?.stand === (await r.json()).stand) return false;
    const l = await holen('liste.json', s); if (!l.ok) throw new Error('offline');
    await c.put(an('liste'), json(await l.text())); melden();
    return true;
  }
  async function sperren() {
    try { localStorage.removeItem(K); } catch { /* privat */ }
    await caches.delete(META); await caches.delete('lp-hefte'); await caches.delete('lp-off-hefte');
    melden();
  }
  /* → '' = freigeschaltet, sonst Meldung */
  async function oeffnen(code) {
    if (!moeglich) return 'In diesem Browser nicht möglich';
    navigator.serviceWorker.getRegistration().then((x) => x?.update()).catch(() => { });
    let r; try { r = await fetch(server() + '/zugang', { method: 'POST', body: code.trim() }); } catch { return 'Keine Verbindung'; }
    if (r.status === 401) return 'Der Code stimmt nicht';
    if (r.status === 429) return 'Zu viele Versuche – in einer Minute noch einmal';
    if (r.status === 503) return 'In Cloudflare ist noch kein Code festgelegt';
    if (!r.ok) return 'Keine Verbindung';
    const s = (await r.json()).schluessel;
    try {
      const c = await caches.open(META); await c.put(an('zugang'), json({ schluessel: s, server: server() })); await c.delete(an('liste'));
      await liste(s); localStorage.setItem(K, s);
    } catch { await sperren(); return 'Keine Verbindung'; }
    return '';
  }
  /* Vor dem Laden der Portaldaten: der Service Worker muss die Seite steuern (nach Strg+F5 tut er das nicht) */
  const bereit = (async () => {
    const s = lies(); if (!s || !moeglich) return;
    if (!navigator.serviceWorker.controller) {
      navigator.serviceWorker.register(new URL('sw.js', BASIS), { scope: BASIS.pathname }).catch(() => { });
      await Promise.race([new Promise((ok) => navigator.serviceWorker.addEventListener('controllerchange', ok, { once: true })), new Promise((ok) => setTimeout(ok, 2500))]);
      if (!navigator.serviceWorker.controller) {
        let schon; try { schon = sessionStorage.getItem(K); sessionStorage.setItem(K, '1'); } catch { schon = 1; }
        if (!schon) { location.reload(); await new Promise(() => { }); }
      }
    } else try { sessionStorage.removeItem(K); } catch { /* privat */ }
    const c = await caches.open(META);
    if (!(await c.match(an('zugang')))) { await c.put(an('zugang'), json({ schluessel: s, server: server() })); melden(); }   // Browserspeicher wurde geleert
    if (!(await c.match(an('liste')))) await liste(s).catch(() => { });
    // neue Inhalte gleich bei diesem Start zeigen; bei langsamem Netz nicht warten (dann ab dem nächsten Start)
    else await Promise.race([liste(s).catch(() => { }), new Promise((ok) => setTimeout(ok, 1500))]);
  })();
  window.Hefte = { frei: () => !!lies(), holen: (pfad, o) => holen(pfad, lies(), o), adresse: (pfad) => server() + '/' + pfad, oeffnen, sperren, bereit };
})();
