// Sicherung der Lernplattform: alle Daten dieses Geräts (Mathe, Englisch, Grundschule) als eine JSON-Datei.
// Erfasst ALLES automatisch – ohne Liste von Hand:
//   - localStorage komplett (Einstellungen, Notizen, Zettel, Merkliste, Klassen, Umbenennungen, Fächerwahl, Fortschritt …)
//   - alle IndexedDB-Datenbanken mit allen Speichern (Arbeitsblätter, eigene Bausteine, hochgeladene PDFs …)
// Nicht dabei: der Offline-Vorrat (Cache), der lädt sich von selbst neu.
// Dateien (Blob/File), ArrayBuffer und Datum werden als markierte Objekte ({ __lp: "…" }) in Base64 abgelegt.
(() => {
  'use strict';
  const FORMAT = 'lernplattform-sicherung';
  const VERSION = 1;
  // Fallback, falls der Browser indexedDB.databases() nicht kennt
  const BEKANNTE_DBS = ['gsp-arbeitsblatt', 'grundschulportal'];

  /* ---------- Kodieren ---------- */
  const blobZuB64 = (b) => new Promise((ok, fehl) => {
    const r = new FileReader();
    r.onload = () => ok(String(r.result).split(',')[1] || '');
    r.onerror = () => fehl(r.error);
    r.readAsDataURL(b);
  });
  const b64ZuBytes = (s) => { const bin = atob(s); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; };

  async function kodiere(v, mitDateien) {
    if (v == null || typeof v !== 'object') return v;
    if (v instanceof Date) return { __lp: 'datum', w: v.toISOString() };
    if (typeof Blob !== 'undefined' && v instanceof Blob) {
      if (!mitDateien) return { __lp: 'weggelassen', groesse: v.size, typ: v.type, name: v.name };
      return { __lp: 'datei', typ: v.type, name: v instanceof File ? v.name : undefined, geaendert: v.lastModified, d: await blobZuB64(v) };
    }
    if (v instanceof ArrayBuffer) return { __lp: 'puffer', d: await blobZuB64(new Blob([v])) };
    if (ArrayBuffer.isView(v)) return { __lp: 'feld', art: v.constructor.name, d: await blobZuB64(new Blob([v])) };
    if (v instanceof Map) return { __lp: 'map', w: await kodiere([...v.entries()], mitDateien) };
    if (v instanceof Set) return { __lp: 'set', w: await kodiere([...v], mitDateien) };
    if (Array.isArray(v)) { const a = []; for (const x of v) a.push(await kodiere(x, mitDateien)); return a; }
    const o = {}; for (const k of Object.keys(v)) o[k] = await kodiere(v[k], mitDateien); return o;
  }

  function dekodiere(v) {
    if (v == null || typeof v !== 'object') return v;
    if (Array.isArray(v)) return v.map(dekodiere);
    switch (v.__lp) {
      case 'datum': return new Date(v.w);
      case 'datei': { const u = b64ZuBytes(v.d); return v.name != null ? new File([u], v.name, { type: v.typ || '', lastModified: v.geaendert || Date.now() }) : new Blob([u], { type: v.typ || '' }); }
      case 'puffer': return b64ZuBytes(v.d).buffer;
      case 'feld': { const u = b64ZuBytes(v.d); const T = globalThis[v.art] || Uint8Array; return new T(u.buffer, 0, u.byteLength / (T.BYTES_PER_ELEMENT || 1)); }
      case 'map': return new Map(dekodiere(v.w));
      case 'set': return new Set(dekodiere(v.w));
      case 'weggelassen': return undefined;
      default: { const o = {}; for (const k of Object.keys(v)) o[k] = dekodiere(v[k]); return o; }
    }
  }

  /* ---------- IndexedDB ---------- */
  const anfrage = (r) => new Promise((ok, fehl) => { r.onsuccess = () => ok(r.result); r.onerror = () => fehl(r.error); });
  const oeffne = (name, version, upgrade) => new Promise((ok, fehl) => {
    const r = version ? indexedDB.open(name, version) : indexedDB.open(name);
    r.onupgradeneeded = () => upgrade?.(r.result, r);
    r.onsuccess = () => ok(r.result);
    r.onerror = () => fehl(r.error);
    r.onblocked = () => fehl(new Error('Datenbank ist blockiert – bitte andere Tabs der Lernplattform schließen.'));
  });

  async function dbNamen() {
    try { if (indexedDB.databases) { const l = await indexedDB.databases(); if (l?.length) return [...new Set(l.map((d) => d.name).filter(Boolean))]; } } catch { /* alter Browser */ }
    return BEKANNTE_DBS;
  }

  async function dbLesen(name) {
    // Fallback-Namen nur lesen, wenn es sie gibt (open würde sonst eine leere DB anlegen)
    let neu = false;
    const db = await oeffne(name, undefined, () => { neu = true; });
    try {
      if (neu) return null;
      const speicher = [];
      for (const s of [...db.objectStoreNames]) {
        const t = db.transaction(s, 'readonly'), st = t.objectStore(s);
        const [werte, schluessel] = await Promise.all([anfrage(st.getAll()), anfrage(st.getAllKeys())]);
        speicher.push({ name: s, keyPath: st.keyPath, autoIncrement: st.autoIncrement,
          indizes: [...st.indexNames].map((i) => { const x = st.index(i); return { name: x.name, keyPath: x.keyPath, unique: x.unique, multiEntry: x.multiEntry }; }),
          eintraege: werte.map((w, i) => (st.keyPath == null ? { k: schluessel[i], w } : { w })) });
      }
      return { name, version: db.version, speicher };
    } finally { db.close(); if (neu) try { indexedDB.deleteDatabase(name); } catch { /* egal */ } }
  }

  async function dbSchreiben(d) {
    let db = await oeffne(d.name);
    const fehlt = d.speicher.filter((s) => !db.objectStoreNames.contains(s.name));
    if (fehlt.length) {
      const v = db.version + 1; db.close();
      db = await oeffne(d.name, v, (x) => {
        for (const s of fehlt) {
          const st = x.createObjectStore(s.name, { keyPath: s.keyPath ?? undefined, autoIncrement: !!s.autoIncrement });
          for (const i of s.indizes || []) st.createIndex(i.name, i.keyPath, { unique: i.unique, multiEntry: i.multiEntry });
        }
      });
    }
    try {
      for (const s of d.speicher) {
        await new Promise((ok, fehl) => {
          const t = db.transaction(s.name, 'readwrite'), st = t.objectStore(s.name);
          const ohne = (e) => e.w?.__lp === 'weggelassen';
          if (!s.eintraege.some(ohne)) st.clear();
          for (const e of s.eintraege) { if (ohne(e)) continue; const w = dekodiere(e.w); if (st.keyPath == null) st.put(w, dekodiere(e.k)); else st.put(w); }
          t.oncomplete = ok; t.onerror = () => fehl(t.error); t.onabort = () => fehl(t.error);
        });
      }
    } finally { db.close(); }
  }

  /* ---------- Öffentlich ---------- */
  // Größe der Dateien (hochgeladene PDFs u. Ä.), damit man sie wahlweise weglassen kann
  async function dateiGroesse() {
    let n = 0, bytes = 0;
    const zaehle = (v) => {
      if (v == null || typeof v !== 'object') return;
      if (typeof Blob !== 'undefined' && v instanceof Blob) { n++; bytes += v.size; return; }
      if (Array.isArray(v)) v.forEach(zaehle); else if (!(v instanceof Date) && !ArrayBuffer.isView(v) && !(v instanceof ArrayBuffer)) Object.values(v).forEach(zaehle);
    };
    for (const name of await dbNamen()) {
      try { const d = await dbLesen(name); d?.speicher.forEach((s) => s.eintraege.forEach((e) => zaehle(e.w))); } catch { /* egal */ }
    }
    return { anzahl: n, bytes };
  }

  async function erstellen({ mitDateien = true } = {}) {
    const ls = {};
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k != null) ls[k] = localStorage.getItem(k); }
    const dbs = [];
    for (const name of await dbNamen()) {
      const d = await dbLesen(name).catch(() => null);
      if (!d) continue;
      for (const s of d.speicher) for (const e of s.eintraege) { e.w = await kodiere(e.w, mitDateien); if ('k' in e) e.k = await kodiere(e.k, mitDateien); }
      dbs.push(d);
    }
    const daten = { format: FORMAT, version: VERSION, erstellt: new Date().toISOString(), herkunft: location.origin + location.pathname.replace(/[^/]*\/[^/]*$/, ''), mitDateien, localStorage: ls, indexedDB: dbs };
    return new Blob([JSON.stringify(daten)], { type: 'application/json' });
  }

  function dateiname() {
    const d = new Date(), z = (n) => String(n).padStart(2, '0');
    return `Lernplattform-Sicherung ${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())} ${z(d.getHours())}-${z(d.getMinutes())}.json`;
  }

  async function herunterladen(opt) {
    const blob = await erstellen(opt);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = dateiname();
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    return blob.size;
  }

  async function lesen(datei) {
    let d;
    try { d = JSON.parse(await datei.text()); } catch { throw new Error('Die Datei ist keine gültige Sicherung.'); }
    if (d?.format !== FORMAT || typeof d.localStorage !== 'object') throw new Error('Die Datei ist keine Sicherung der Lernplattform.');
    if (d.version > VERSION) throw new Error('Die Sicherung stammt aus einer neueren Fassung – bitte die App erst aktualisieren.');
    return d;
  }

  // Kurze Übersicht für die Rückfrage vor dem Einspielen
  function uebersicht(d) {
    const ls = d.localStorage || {}, j = (k, def) => { try { return JSON.parse(ls[k]) ?? def; } catch { return def; } };
    const db = (n, s) => d.indexedDB?.find((x) => x.name === n)?.speicher.find((x) => x.name === s)?.eintraege.length || 0;
    const zettel = j('gsp.zettel', []);
    return {
      erstellt: d.erstellt ? new Date(d.erstellt) : null,
      blaetter: db('gsp-arbeitsblatt', 'blaetter'),
      bausteine: db('gsp-arbeitsblatt', 'eigene'),
      pdfs: db('grundschulportal', 'pdf'),
      zettel: Array.isArray(zettel) ? zettel.length : Object.keys(zettel || {}).length,
      notizen: Object.keys(ls).filter((k) => k.startsWith('gsp.notiz.') && ls[k] && ls[k] !== '""').length,
      mathe: Object.keys(ls).some((k) => k.startsWith('mathe')),
      englisch: Object.keys(ls).some((k) => k.startsWith('lae.') || k.startsWith('englishApp')),
      eintraege: Object.keys(ls).length,
      mitDateien: d.mitDateien !== false,
    };
  }

  // Ersetzt alle Daten dieses Geräts durch die Sicherung. Danach neu laden.
  // Ohne mitgesicherte Dateien bleiben die PDFs, die schon auf dem Gerät liegen, erhalten.
  async function wiederherstellen(d) {
    for (const x of d.indexedDB || []) await dbSchreiben(x);
    const lsSetzen = () => { localStorage.clear(); for (const [k, v] of Object.entries(d.localStorage)) { try { localStorage.setItem(k, v); } catch { /* voll */ } } };
    lsSetzen();
    // Werkzeuge, die beim Verlassen der Seite noch speichern (Klassen, Planungen), dürfen die Sicherung nicht überschreiben
    addEventListener('pagehide', lsSetzen);
  }

  window.LernplattformSicherung = { erstellen, herunterladen, lesen, uebersicht, wiederherstellen, dateiGroesse };
})();
