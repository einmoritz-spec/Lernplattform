// Sicherung der Lernplattform: alle Daten dieses Geräts (Mathe, Englisch, Grundschule) als eine JSON-Datei.
// Erfasst ALLES automatisch – ohne Liste von Hand:
//   - localStorage komplett (Einstellungen, Notizen, Zettel, Merkliste, Klassen, Umbenennungen, Fächerwahl, Fortschritt …)
//   - alle IndexedDB-Datenbanken mit allen Speichern (Arbeitsblätter, eigene Bausteine, hochgeladene PDFs …)
// Nicht dabei: der Offline-Vorrat (Cache), der lädt sich von selbst neu.
// „Nur dieses Fach“: Sichern und Laden betreffen nur die Daten eines Fachs, alles andere bleibt unangetastet.
// Ist das Gerät auf ein Fach gesperrt (Freigabe-Link), gilt das immer – ohne Schalter.
// Teilen per Link: dieselben Daten (ohne hochgeladene PDFs), gepackt und mit Passwort verschlüsselt (AES-GCM, PBKDF2 wie im Tafeltool)
// hinter dem # im Link – sie gehen an keinen Server. Empfang: Link öffnen, Passwort eintippen, Übersicht, Laden.
// Dateien (Blob/File), ArrayBuffer und Datum werden als markierte Objekte ({ __lp: "…" }) in Base64 abgelegt.
(() => {
  'use strict';
  const FORMAT = 'lernplattform-sicherung';
  const VERSION = 1;
  const SPERRE = 'lernplattform:nur';
  const SYNC = 'lernplattform:sync'; // Sync-Zugang gehört dem Gerät: nie in Sicherungen oder Links (gemeinsam/sync.js)
  const ZETTEL_FEST = 'lernplattform:zettelFest'; // angeheftete Zettel: in „Nur Grundschule“ dabei
  const MERKER = 'lernplattform:sicherung.'; // wann zuletzt gesichert bzw. erinnert: bleibt auf dem Gerät
  const BEOB = 'gsp.beob.'; // Beobachtungen zu Kindern (Grundschule): in der Datei nur verschlüsselt, in Links gar nicht
  // Fallback, falls der Browser indexedDB.databases() nicht kennt
  const BEKANNTE_DBS = ['gsp-arbeitsblatt', 'grundschulportal', 'gsp-tafelbilder', 'gsp-papierkorb'];
  const MELDEN = 'lernplattform:melden'; // Verbindung zum Lehrer (gemeinsam/fortschritt.js, schueler/): gehört dem Gerät, nie in Sicherungen
  const NUR_GERAET = ['lernplattform-sync', 'lernplattform-fortschritt', 'gsp-vorschau']; // gemeinsamer Stand des Syncs, Meldungen, Vorschaubilder: nie sichern
  // Was zu welchem Fach gehört (localStorage-Präfixe, IndexedDB-Datenbanken). „lernplattform:…“ gehört dem Gerät.
  const FAECHER = {
    mathe: { name: 'Mathe', ls: ['mathe:', 'ableiten:'], dbs: [], inhalt: 'Fortschritt, Verlauf und Einstellungen' },
    englisch: { name: 'Englisch', ls: ['lae.', 'englishApp'], dbs: [], inhalt: 'Fortschritt, Wortliste, Karteikarten, Texte, Einstellungen' },
    physik: { name: 'Physik', ls: ['physik:'], dbs: [], inhalt: 'Lernstand, Notizen und Einstellungen' },
    biologie: { name: 'Biologie', ls: ['biologie:'], dbs: [], inhalt: 'Lernstand, Notizen und Einstellungen' },
    chemie: { name: 'Chemie', ls: ['chemie:'], dbs: [], inhalt: 'Lernstand, Notizen und Einstellungen' },
    grundschule: { name: 'Grundschule', ls: ['gsp.', ZETTEL_FEST], dbs: ['gsp-arbeitsblatt', 'grundschulportal', 'gsp-tafelbilder', 'gsp-papierkorb'], nurSicherung: ['gsp-hg'] /* eigenes Hintergrundfoto: nie im Sync */, inhalt: 'Arbeitsblätter, Planungen, Zettel, Notizen, Klassen, Einstellungen' },
  };
  const gehoert = (fach, k) => FAECHER[fach]?.ls.some((p) => k.startsWith(p));
  const inFach = (fach, n) => FAECHER[fach].dbs.includes(n) || !!FAECHER[fach].nurSicherung?.includes(n);
  const aktuellesFach = () => {
    const f = window.LernplattformFachwahl?.fach || location.pathname.split('/').filter(Boolean).find((x) => FAECHER[x]);
    return FAECHER[f] ? f : '';
  };
  const HEFTE = 'lernplattform:hefte'; // Schlüssel für die Zeitschrifteninhalte: bleibt auf dem Gerät (gemeinsam/hefte.js)
  const NURHIER = [HEFTE, 'lernplattform:meinefotos']; // ebenso die Verbindung zur eigenen Foto-Website (grundschule/js/meinefotos.js)
  const gesperrt = () => { try { const f = localStorage.getItem(SPERRE) || ''; return FAECHER[f] ? f : ''; } catch { return ''; } };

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
    try { if (indexedDB.databases) { const l = await indexedDB.databases(); if (l?.length) return [...new Set(l.map((d) => d.name).filter((n) => n && !NUR_GERAET.includes(n)))]; } } catch { /* alter Browser */ }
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
  async function dateiGroesse(fach) {
    let n = 0, bytes = 0;
    const zaehle = (v) => {
      if (v == null || typeof v !== 'object') return;
      if (typeof Blob !== 'undefined' && v instanceof Blob) { n++; bytes += v.size; return; }
      if (Array.isArray(v)) v.forEach(zaehle); else if (!(v instanceof Date) && !ArrayBuffer.isView(v) && !(v instanceof ArrayBuffer)) Object.values(v).forEach(zaehle);
    };
    for (const name of (await dbNamen()).filter((n) => !fach || FAECHER[fach].dbs.includes(n))) {
      try { const d = await dbLesen(name); d?.speicher.forEach((s) => s.eintraege.forEach((e) => zaehle(e.w))); } catch { /* egal */ }
    }
    return { anzahl: n, bytes };
  }

  async function erstellen({ mitDateien = true, fach = '', mitPapierkorb = true, link = false } = {}) {
    if (fach && !FAECHER[fach]) fach = '';
    // erst alles Offene speichern; was nicht mehr passt (Speicher voll), kommt aus dem Arbeitsspeicher in die Datei
    window.Zusammen?.alleSichern?.(); await window.ABSpeicher?.fluss?.();
    const offen = window.Speicherwache?.offen?.() || [];
    const ls = {};
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k != null && k !== SPERRE && k !== 'gcal.token' && !NURHIER.includes(k) && !k.startsWith(SYNC) && !k.startsWith(MELDEN) && !k.startsWith(MERKER) && !(link && k.startsWith(BEOB)) && (!fach || gehoert(fach, k))) ls[k] = localStorage.getItem(k); }
    for (const [k, v] of Object.entries(window.Zusammen?.ungespeichert?.() || {})) if (k !== SPERRE && !NURHIER.includes(k) && !k.startsWith(SYNC) && !k.startsWith(MELDEN) && !k.startsWith(MERKER) && !(link && k.startsWith(BEOB)) && (!fach || gehoert(fach, k))) ls[k] = v;
    const dbs = [];
    for (const name of (await dbNamen()).filter((n) => (!fach || inFach(fach, n)) && (mitPapierkorb || n !== 'gsp-papierkorb'))) {
      const d = await dbLesen(name).catch(() => null);
      if (!d) continue;
      if (name === 'gsp-arbeitsblatt') nachtragen(d, offen);
      for (const s of d.speicher) for (const e of s.eintraege) { e.w = await kodiere(e.w, mitDateien); if ('k' in e) e.k = await kodiere(e.k, mitDateien); }
      dbs.push(d);
    }
    const daten = { format: FORMAT, version: VERSION, erstellt: new Date().toISOString(), herkunft: location.origin + location.pathname.replace(/[^/]*\/[^/]*$/, ''), ...(fach ? { fach } : {}), mitDateien, localStorage: ls, indexedDB: dbs };
    return new Blob([JSON.stringify(daten)], { type: 'application/json' });
  }

  // Blätter und Bausteine, die nicht mehr in den Speicher passten
  function nachtragen(d, offen) {
    const A = window.ABSpeicher; if (!A) return;
    for (const name of offen) {
      const [art, id] = name.split(':'), w = art === 'blatt' ? A.holen(id) : art === 'eigen' ? A.eigene().find((x) => x.id === id) : null;
      const s = w && d.speicher.find((x) => x.name === (art === 'blatt' ? 'blaetter' : 'eigene'));
      if (s) s.eintraege = s.eintraege.filter((e) => e.w.id !== id).concat({ w: { ...w } });
    }
  }

  function dateiname(fach) {
    const d = new Date(), z = (n) => String(n).padStart(2, '0');
    return `Lernplattform-Sicherung${fach ? ' ' + FAECHER[fach].name : ''} ${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())} ${z(d.getHours())}-${z(d.getMinutes())}.json`;
  }

  async function herunterladen(opt) {
    const blob = await erstellen(opt);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = dateiname(opt?.fach);
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    if (!opt?.fach || opt.fach === 'grundschule') merke('zeit');
    return blob.size;
  }

  async function lesen(datei) {
    let d;
    try { d = JSON.parse(await datei.text()); } catch { throw new Error('Die Datei ist keine gültige Sicherung.'); }
    d = alteEnglischSicherung(d) || d;
    if (d?.format !== FORMAT || typeof d.localStorage !== 'object') throw new Error('Die Datei ist keine Sicherung der Lernplattform.');
    if (+d.version > VERSION) throw new Error('Die Sicherung stammt aus einer neueren Fassung – bitte die App erst aktualisieren.');
    if (d.fach && !FAECHER[d.fach]) throw new Error('Die Sicherung gehört zu einem unbekannten Fach.');
    try { return window.LPPruefen?.sicherung(d) ?? d; } catch { throw new Error('Die Datei ist keine gültige Sicherung.'); }
  }

  // Frühere Einzel-Sicherung aus den Englisch-Einstellungen (englisch-fortschritt-….json) in eine Fach-Sicherung umwandeln
  function alteEnglischSicherung(o) {
    if (!o || typeof o !== 'object' || o.format === FORMAT || !(o.app === 'lernapp-englisch' || Array.isArray(o.wordList))) return null;
    const ls = {}, setze = (k, v) => { if (v != null) ls['lae.' + k] = JSON.stringify(v); };
    if (Array.isArray(o.wordList)) setze('words', o.wordList.map((w) => ({ en: w.en, de: w.de, source: w.source || '', date: '' })));
    if (o.dictExtra) setze('dict', o.dictExtra);
    for (const k of ['progress', 'totals', 'words', 'leitner', 'settings', 'last', 'speed', 'drafts', 'dict', 'mistakes', 'manual', 'texts', 'blitz']) setze(k, o[k]);
    return { format: FORMAT, version: VERSION, erstellt: o.date || null, fach: 'englisch', mitDateien: true, localStorage: ls, indexedDB: [], alt: true };
  }

  // Aus einer Sicherung nur den Teil eines Fachs nehmen (auch aus einer Gesamtsicherung)
  function nurFach(d, fach) {
    if (!fach) return d;
    if (d.fach && d.fach !== fach) throw new Error(`Diese Sicherung enthält nur ${FAECHER[d.fach].name}, nicht ${FAECHER[fach].name}.`);
    const ls = {}; for (const [k, v] of Object.entries(d.localStorage || {})) if (gehoert(fach, k)) ls[k] = v;
    const dbs = (d.indexedDB || []).filter((x) => inFach(fach, x.name));
    if (!Object.keys(ls).length && !dbs.length) throw new Error(`Diese Sicherung enthält keine Daten für ${FAECHER[fach].name}.`);
    return { ...d, fach, localStorage: ls, indexedDB: dbs };
  }

  // Kurze Übersicht für die Rückfrage vor dem Einspielen
  function uebersicht(d) {
    const ls = d.localStorage || {}, j = (k, def) => { try { return JSON.parse(ls[k]) ?? def; } catch { return def; } };
    const db = (n, s) => d.indexedDB?.find((x) => x.name === n)?.speicher.find((x) => x.name === s)?.eintraege.length || 0;
    const zettel = ['gsp.zettel', 'mathe:zettel', 'lae.zettel', 'physik:zettel', 'biologie:zettel', 'chemie:zettel', 'lernplattform:zettelFest'].flatMap((k) => { const v = j(k, []); return Array.isArray(v) ? v : []; });
    return {
      erstellt: d.erstellt ? new Date(d.erstellt) : null,
      blaetter: db('gsp-arbeitsblatt', 'blaetter'),
      planungen: (() => { const v = j('gsp.planungen', []); return Array.isArray(v) ? v.length : 0; })(),
      bausteine: db('gsp-arbeitsblatt', 'eigene'),
      pdfs: db('grundschulportal', 'pdf'),
      zettel: Array.isArray(zettel) ? zettel.length : Object.keys(zettel || {}).length,
      notizen: Object.keys(ls).filter((k) => k.startsWith('gsp.notiz.') && ls[k] && ls[k] !== '""').length,
      mathe: Object.keys(ls).some((k) => k.startsWith('mathe')),
      englisch: Object.keys(ls).some((k) => k.startsWith('lae.') || k.startsWith('englishApp')),
      nawi: ['physik', 'biologie', 'chemie'].filter((f) => Object.keys(ls).some((k) => k.startsWith(f + ':'))).map((f) => FAECHER[f].name),
      eintraege: Object.keys(ls).length,
      mitDateien: d.mitDateien !== false,
    };
  }

  // Ersetzt die Daten dieses Geräts durch die Sicherung. Danach neu laden.
  // Fach-Sicherung (d.fach): nur die Daten dieses Fachs werden ersetzt, alle anderen bleiben.
  // Ohne mitgesicherte Dateien bleiben die PDFs, die schon auf dem Gerät liegen, erhalten.
  async function wiederherstellen(d) {
    const fach = FAECHER[d.fach] ? d.fach : '';
    // Bei aktivem Sync darf die ältere Sicherung nirgends Neueres verdrängen: Stand davor dazumischen (sync.js)
    const sync = (!fach || fach === 'grundschule') && syncKonf(), S = window.LernplattformSync;
    if (sync && !S && localStorage.getItem(SYNC + '.offen') === '1') throw new Error('Noch nicht alles synchronisiert. Bitte in der Grundschule laden.');
    const vorher = sync && S ? await S.vorLaden() : null;
    try { await einspielen(d, fach, sync); if (vorher) await S.nachLaden(vorher); }
    catch (x) { S?.weiter?.(); throw x; }
  }
  const syncKonf = () => { try { const c = JSON.parse(localStorage.getItem(SYNC)); return c?.raum ? c : null; } catch { return null; } };
  // angeheftete Zettel beim Laden nur eines Fachs: die auf dem Gerät bleiben (sie gelten in allen Fächern)
  const zettelDazu = (neu, hier) => { try { const a = JSON.parse(neu || '[]'), b = JSON.parse(hier || '[]'); return JSON.stringify([...a, ...b.filter((z) => !a.some((x) => x.id === z.id))]); } catch { return hier ?? neu; } };

  async function einspielen(d, fach, sync) {
    for (const x of d.indexedDB || []) if (!NUR_GERAET.includes(x.name) && (!fach || inFach(fach, x.name))) await dbSchreiben(x);
    // Sync: den gemeinsamen Stand vergessen, der nächste Abgleich führt zusammen wie beim Verbinden
    if (sync) { localStorage.setItem(SYNC, JSON.stringify({ ...sync, rev: -1, beitritt: 1 })); localStorage.setItem(SYNC + '.basis', '{}'); localStorage.setItem(SYNC + '.offen', '1'); }
    const fest = fach === 'grundschule' ? zettelDazu(d.localStorage[ZETTEL_FEST], localStorage.getItem(ZETTEL_FEST)) : null;
    // Freigabe „nur ein Fach“ gehört zum Gerät: bleibt, wie sie ist, und kommt nie aus einer Sicherung
    const nur = localStorage.getItem(SPERRE);
    // Beobachtungen: bleiben, wenn die Sicherung keine enthält oder dieselben (gleiche Schlüsselkennung) – Einträge hier sind dann nie älter
    const kid = (t) => { try { return JSON.parse(t).kid; } catch { return null; } }, hierK = localStorage.getItem(BEOB + 'k'), dortK = d.localStorage[BEOB + 'k'];
    const beobBleibt = !!hierK && (!dortK || kid(hierK) === kid(dortK));
    const geraet = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (NURHIER.includes(k) || k?.startsWith(SYNC) || k?.startsWith(MELDEN) || k?.startsWith(MERKER) || (k?.startsWith(BEOB) && beobBleibt)) geraet[k] = localStorage.getItem(k); }
    const lsSetzen = () => {
      if (fach) {
        for (let i = localStorage.length - 1; i >= 0; i--) { const k = localStorage.key(i); if (k != null && gehoert(fach, k)) localStorage.removeItem(k); }
      } else localStorage.clear();
      for (const [k, v] of Object.entries(d.localStorage)) { if (k === SPERRE || NURHIER.includes(k) || k.startsWith(SYNC) || k.startsWith(MELDEN) || k.startsWith(MERKER) || (fach && !gehoert(fach, k))) continue; try { localStorage.setItem(k, v); } catch { /* voll */ } }
      if (nur) localStorage.setItem(SPERRE, nur);
      if (fest && fest !== '[]') localStorage.setItem(ZETTEL_FEST, fest);
      for (const [k, v] of Object.entries(geraet)) localStorage.setItem(k, v);
    };
    lsSetzen();
    // Werkzeuge, die beim Verlassen der Seite noch speichern (Klassen, Planungen), dürfen die Sicherung nicht überschreiben
    addEventListener('pagehide', lsSetzen);
  }


  /* ---------- Teilen per Link (verschlüsselt) ---------- */
  const LINK = '#lps=';
  const RUNDEN = 250000;
  const kannLink = () => !!(window.crypto?.subtle && window.CompressionStream);
  const b64u = (buf) => { const u = new Uint8Array(buf); let t = ''; for (let i = 0; i < u.length; i += 0x8000) t += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(t).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const vonB64u = (t) => b64ZuBytes(t.replace(/-/g, '+').replace(/_/g, '/'));
  const strom = async (daten, T) => new Uint8Array(await new Response(new Blob([daten]).stream().pipeThrough(new T('deflate-raw'))).arrayBuffer());
  async function schluessel(pw, salz) {
    const roh = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: salz, iterations: RUNDEN, hash: 'SHA-256' }, roh, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  }
  // Adresse des Fachs (online die eigene, in der Windows-App die Website)
  const fachAdresse = (fach) => {
    const hier = window.LernplattformFachwahl?.adresse?.() || location.origin + location.pathname.replace(/index\.html$/, '');
    return fach ? hier.replace(/[^/]+\/$/, fach + '/') : hier;
  };
  // Sicherung (ohne hochgeladene PDFs) → gepackt → verschlüsselt → Link
  async function linkErstellen(fach, pw) {
    const gepackt = await strom(await erstellen({ mitDateien: false, fach, mitPapierkorb: false, link: true }), CompressionStream);
    const salz = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    const geheim = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await schluessel(pw, salz), gepackt));
    const alles = new Uint8Array(28 + geheim.length); alles.set(salz); alles.set(iv, 16); alles.set(geheim, 28);
    return fachAdresse(fach || aktuellesFach()) + LINK + 'v' + b64u(alles);
  }
  async function linkLesen(text, pw) {
    const alles = vonB64u(text.slice(1));
    const klar = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: alles.slice(16, 28) }, await schluessel(pw, alles.slice(0, 16)), alles.slice(28));
    return new Blob([await strom(klar, DecompressionStream)]);
  }
  // Empfang: Daten aus der Adresse nehmen (bleiben nicht im Verlauf), dann nach dem Passwort fragen
  let empfang = '';
  if (location.hash.startsWith(LINK)) {
    empfang = location.hash.slice(LINK.length);
    history.replaceState(history.state, '', location.pathname + location.search);
  }

  /* ---------- Oberfläche (gleich in allen Fächern) ---------- */
  const CSS_URL = (document.currentScript?.src || '').replace(/[^/]*$/, 'sicherung.css');
  const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const gr = (b) => b < 1e6 ? Math.max(1, Math.round(b / 1e3)) + ' KB' : b < 1e9 ? Math.max(1, Math.round(b / 1e6)) + ' MB' : (b / 1e9).toLocaleString('de-DE', { maximumFractionDigits: 1 }) + ' GB';
  const IK = {
    ab: '<svg viewBox="0 0 24 24"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
    auf: '<svg viewBox="0 0 24 24"><path d="M12 15V4M7 9l5-5 5 5M5 20h14"/></svg>',
    teilen: '<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/></svg>',
  };
  let ov = null, mitDateien = true;
  let nurFachAn = false; // Schalter „Nur dieses Fach“ (bei gesperrtem Gerät immer an, ohne Schalter)
  const bereich = () => gesperrt() || (nurFachAn ? aktuellesFach() : '');

  function css() {
    if (document.getElementById('lps-css') || !CSS_URL) return;
    const l = document.createElement('link'); l.id = 'lps-css'; l.rel = 'stylesheet'; l.href = CSS_URL; document.head.append(l);
  }
  function schliessen() { if (ov) { ov.remove(); ov = null; removeEventListener('keydown', taste, true); } }
  function taste(e) { if (e.key === 'Escape') { e.stopImmediatePropagation(); e.preventDefault(); schliessen(); } }

  async function oeffnen(opt = {}) {
    css(); schliessen();
    nurFachAn = !!opt.nurFach;
    ov = document.createElement('div'); ov.className = 'lps-ov';
    if (opt.akzent) ov.style.setProperty('--lps-a', opt.akzent);
    if (opt.akzentText) ov.style.setProperty('--lps-at', opt.akzentText);
    if (opt.flaeche) ov.style.setProperty('--lps-f', opt.flaeche);
    ov.innerHTML = '<div class="lps-box" role="dialog" aria-label="Sichern und Laden"></div>';
    ov.addEventListener('mousedown', (e) => { if (e.target === ov) schliessen(); });
    addEventListener('keydown', taste, true);
    document.body.append(ov);
    zeichnen();
  }

  const zeit = (art) => +localStorage.getItem(MERKER + art) || 0;
  const merke = (art) => { try { localStorage.setItem(MERKER + art, String(Date.now())); } catch { /* voll */ } };
  function nurHier(hier) {
    if (hier === 'grundschule' && syncKonf()) return '';
    const t = zeit('zeit');
    return `<p class="lps-hinweis">Deine Daten liegen nur in diesem Browser.${t ? ` Zuletzt gesichert am ${new Date(t).toLocaleDateString('de-DE')}.` : ''}</p>`;
  }

  async function zeichnen(meldung = '') {
    const box = ov?.querySelector('.lps-box'); if (!box) return;
    const teilen = kannLink(), fach = bereich(), F = FAECHER[fach], hier = aktuellesFach();
    const schalter = !gesperrt() && hier ? `<div class="lps-zeile"><div class="lps-text"><b>Nur ${esc(FAECHER[hier].name)}</b><small>Andere Fächer bleiben beim Laden unverändert</small></div>
        <label class="lps-schalter"><input type="checkbox" data-lps="nur"${nurFachAn ? ' checked' : ''}><i></i></label></div>` : '';
    const sync = hier && window.LernplattformSync?.zeile?.(hier) || '';
    box.innerHTML = `<h2>Sichern &amp; Laden</h2>
      ${nurHier(hier)}${sync}${schalter}
      <div class="lps-zeile"><div class="lps-text"><b>${F ? esc(F.name) + ' sichern' : 'Alles sichern'}</b><small>${F ? esc(F.inhalt) : 'Arbeitsblätter, Zettel, Notizen, Klassen, Fortschritt, Einstellungen – alle Fächer'}</small></div>
        <div class="lps-knoepfe">${teilen ? `<button class="lps-k" data-lps="teilen">${IK.teilen}<span>Teilen</span></button>` : ''}<button class="lps-k lps-p" data-lps="sichern">${IK.ab}<span>Sichern</span></button></div></div>
      <div class="lps-zeile lps-pdf" hidden></div>
      <div class="lps-zeile"><div class="lps-text"><b>Sicherung laden</b><small>${F ? `Ersetzt nur die ${esc(F.name)}-Daten auf diesem Gerät` : 'Ersetzt die Daten auf diesem Gerät'}</small></div>
        <div class="lps-knoepfe"><label class="lps-k">${IK.auf}<span>Datei wählen</span><input type="file" accept=".json,.txt,application/json,text/plain" hidden></label></div></div>
      ${meldung ? `<p class="lps-fuss">${meldung}</p>` : ''}`;
    if (sync) window.LernplattformSync.binden(box);
    box.querySelector('[data-lps="sichern"]').onclick = async (e) => {
      const k = e.currentTarget; k.disabled = true; k.querySelector('span').textContent = 'Wird gesichert …';
      try { const n = await herunterladen({ mitDateien, fach }); zeichnen(`Gesichert · ${gr(n)} · im Download-Ordner`); }
      catch (f) { zeichnen(esc('Sichern fehlgeschlagen: ' + (f?.message || f))); }
    };
    const t = box.querySelector('[data-lps="teilen"]');
    if (t) t.onclick = () => linkAnsicht(fach);
    box.querySelector('input[type=file]').onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try { pruefen(nurFach(await lesen(f), bereich())); } catch (x) { zeichnen(esc(x.message)); }
    };
    const nur = box.querySelector('[data-lps="nur"]');
    if (nur) nur.onchange = (e) => { nurFachAn = e.target.checked; zeichnen(); };
    if (F && !F.dbs.length) return; // Fach ohne hochgeladene Dateien
    const g = await dateiGroesse(fach).catch(() => null), z = box.querySelector('.lps-pdf');
    if (g?.anzahl && z && ov) {
      z.hidden = false;
      z.innerHTML = `<div class="lps-text"><b>Hochgeladene PDFs mitsichern</b><small>${g.anzahl} ${g.anzahl === 1 ? 'Datei' : 'Dateien'} · ${gr(g.bytes)}</small></div>
        <label class="lps-schalter"><input type="checkbox"${mitDateien ? ' checked' : ''}><i></i></label>`;
      z.querySelector('input').onchange = (e) => { mitDateien = e.target.checked; };
    }
  }


  // Touch-Geräte: Textfelder nie von selbst öffnen (Tastatur erst nach eigenem Antippen)
  const fokus = (el) => { if (el && !matchMedia('(pointer: coarse)').matches) setTimeout(() => el.focus(), 40); };
  const IK2 = {
    kopie: '<svg viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/></svg>',
    ok: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    auge: '<svg viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    schloss: '<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/></svg>',
  };
  const pwFeld = (ph, neu) => `<div class="lps-pw">${IK2.schloss}<input type="password" autocomplete="${neu ? 'new-password' : 'off'}" autocapitalize="off" spellcheck="false" placeholder="${ph}"><button class="lps-auge" type="button" aria-label="Passwort zeigen">${IK2.auge}</button></div>`;
  const augeBinden = (box) => { const i = box.querySelector('.lps-pw input[type=password]'); box.querySelector('.lps-auge').onclick = () => { i.type = i.type === 'password' ? 'text' : 'password'; }; return i; };

  /* Link-Ansicht: Passwort festlegen → Link entsteht im Hintergrund (Kopieren/Senden laufen dann direkt im Antippen) */
  function linkAnsicht(fach) {
    const box = ov?.querySelector('.lps-box'); if (!box) return;
    const F = FAECHER[fach];
    let url = '', lauf = 0, pwT = 0;
    box.innerHTML = `<h2>Teilen</h2>
      <div class="lps-zeile"><div class="lps-text"><b>${F ? esc(F.name) : 'Alles'} per Link</b><small>${F ? esc(F.inhalt) : 'Alle Fächer'} · verschlüsselt</small></div></div>
      ${pwFeld('Passwort festlegen (mind. 6 Zeichen)', true)}
      <div class="lps-knoepfe lps-ende"><button class="lps-k" data-lps="zurueck"><span>Zurück</span></button>${navigator.share ? `<button class="lps-k" data-lps="senden" disabled>${IK.teilen}<span>Senden</span></button>` : ''}<button class="lps-k lps-p" data-lps="kopieren" disabled>${IK2.kopie}<span>Link kopieren</span></button></div>
      <p class="lps-fuss" hidden></p>`;
    const ein = augeBinden(box), fuss = box.querySelector('.lps-fuss');
    const knoepfe = () => box.querySelectorAll('[data-lps="kopieren"], [data-lps="senden"]');
    const status = (t) => { fuss.hidden = !t; fuss.innerHTML = t || ''; };
    async function neu() {
      const meins = ++lauf, pw = ein.value; url = '';
      knoepfe().forEach((b) => { b.disabled = true; });
      if (pw.length < 6) { status(''); return; }
      status('Link wird erstellt …');
      try {
        const u = await linkErstellen(fach, pw);
        if (meins !== lauf || !ov) return;
        url = u; knoepfe().forEach((b) => { b.disabled = false; });
        status(`Link · ${gr(u.length)}${F && !F.dbs.includes('grundschulportal') ? '' : ' · ohne hochgeladene PDFs'}${u.length > 60000 ? ' · sehr lang: in Messengern lieber als Notiz/Mail schicken' : ''}`);
      } catch (x) { if (meins === lauf) status(esc('Link konnte nicht erstellt werden: ' + (x?.message || x))); }
    }
    ein.oninput = () => { clearTimeout(pwT); ++lauf; knoepfe().forEach((b) => { b.disabled = true; }); url = ''; pwT = setTimeout(neu, 350); };
    ein.onkeydown = (e) => { if (e.key === 'Enter') { clearTimeout(pwT); neu(); } };
    box.querySelector('[data-lps="zurueck"]').onclick = () => zeichnen();
    const kop = box.querySelector('[data-lps="kopieren"]');
    kop.onclick = async () => {
      if (!url) return;
      try { await navigator.clipboard.writeText(url); }
      catch { const ta = document.createElement('textarea'); ta.value = url; ta.style.cssText = 'position:fixed;opacity:0'; document.body.append(ta); ta.select(); try { document.execCommand('copy'); } catch { /* egal */ } ta.remove(); }
      kop.innerHTML = `${IK2.ok}<span>Kopiert</span>`;
      clearTimeout(kop.t); kop.t = setTimeout(() => { if (kop.isConnected) kop.innerHTML = `${IK2.kopie}<span>Link kopieren</span>`; }, 1600);
    };
    const s = box.querySelector('[data-lps="senden"]');
    if (s) s.onclick = () => {
      if (!url) return;
      navigator.share({ title: (F ? F.name : 'Lernplattform') + ' – geteilte Daten', url }).catch((x) => {
        if (x?.name !== 'AbortError') status('Senden geht hier nicht – bitte „Link kopieren“ nutzen und einfügen.');
      });
    };
    fokus(ein);
  }

  /* Empfang eines geteilten Links: Passwort → Übersicht → Laden */
  function empfangen() {
    const text = empfang; empfang = '';
    oeffnen();
    const box = ov.querySelector('.lps-box');
    if (text[0] !== 'v' || !kannLink()) { box.innerHTML = `<h2>Geteilte Daten</h2><p class="lps-warn">${text[0] !== 'v' ? 'Der Link ist unvollständig.' : 'Dieser Browser kann den Link nicht öffnen.'}</p><div class="lps-knoepfe lps-ende"><button class="lps-k" data-lps="zu"><span>Schließen</span></button></div>`; box.querySelector('[data-lps="zu"]').onclick = schliessen; return; }
    box.innerHTML = `<h2>Geteilte Daten</h2>
      ${pwFeld('Passwort', false)}
      <p class="lps-fehler" hidden>Das Passwort stimmt nicht.</p>
      <div class="lps-knoepfe lps-ende"><button class="lps-k" data-lps="zu"><span>Abbrechen</span></button><button class="lps-k lps-p" data-lps="ok">${IK2.ok}<span>Öffnen</span></button></div>`;
    const ein = augeBinden(box), ok = box.querySelector('[data-lps="ok"]'), fehler = box.querySelector('.lps-fehler');
    const los = async () => {
      if (!ein.value) { ein.focus(); return; }
      ok.disabled = true; ok.querySelector('span').textContent = 'Wird geöffnet …';
      let d;
      try { d = await lesen(await linkLesen(text, ein.value)); }
      catch { ok.disabled = false; ok.querySelector('span').textContent = 'Öffnen'; fehler.hidden = false; ein.select(); return; }
      try { pruefen(nurFach(d, gesperrt())); } catch (x) { box.innerHTML = `<h2>Geteilte Daten</h2><p class="lps-warn">${esc(x.message)}</p><div class="lps-knoepfe lps-ende"><button class="lps-k" data-lps="zu"><span>Schließen</span></button></div>`; box.querySelector('[data-lps="zu"]').onclick = schliessen; }
    };
    ok.onclick = los;
    ein.onkeydown = (e) => { if (e.key === 'Enter') los(); };
    box.querySelector('[data-lps="zu"]').onclick = schliessen;
    fokus(ein);
  }

  function pruefen(d) {
    const box = ov?.querySelector('.lps-box'); if (!box) return;
    const u = uebersicht(d), zahl = (n, eins, viele) => (n ? `${n} ${n === 1 ? eins : viele}` : '');
    const teile = [zahl(u.blaetter, 'Arbeitsblatt', 'Arbeitsblätter'), zahl(u.planungen, 'Planung', 'Planungen'), zahl(u.bausteine, 'eigener Baustein', 'eigene Bausteine'), zahl(u.zettel, 'Zettel', 'Zettel'),
      zahl(u.notizen, 'Notiz', 'Notizen'), zahl(u.pdfs, 'PDF', 'PDFs'), u.mathe && !d.fach ? 'Mathe' : '', u.englisch && !d.fach ? 'Englisch' : '', ...(d.fach ? [] : u.nawi)].filter(Boolean);
    if (d.fach && !teile.length) teile.push(FAECHER[d.fach].inhalt);
    const wann = u.erstellt && !isNaN(u.erstellt) ? u.erstellt.toLocaleString('de-DE', { dateStyle: 'medium', timeStyle: 'short' }) : 'unbekannt';
    box.innerHTML = `<h2>Sicherung laden</h2>
      <div class="lps-zeile"><div class="lps-text"><b>${d.fach ? esc(FAECHER[d.fach].name) + ' · ' : ''}Sicherung vom ${esc(wann)}</b><small>${esc(teile.join(' · ') || 'Einstellungen')}${u.mitDateien || (d.fach && !FAECHER[d.fach].dbs.includes('grundschulportal')) ? '' : ' · ohne hochgeladene PDFs'}</small></div></div>
      <p class="lps-warn">${(!d.fach || d.fach === 'grundschule') && syncKonf() ? `Synchronisierung ist an: Die Grundschule wird zusammengeführt. Neueres bleibt, ältere Fassungen liegen im Papierkorb.${d.fach ? '' : ' Mathe und Englisch werden ersetzt.'}` : d.fach ? `Die jetzigen ${esc(FAECHER[d.fach].name)}-Daten auf diesem Gerät werden ersetzt, andere Fächer bleiben.` : 'Alle jetzigen Daten auf diesem Gerät werden durch die Sicherung ersetzt.'}</p>
      <div class="lps-knoepfe lps-ende"><button class="lps-k" data-lps="zurueck"><span>Abbrechen</span></button><button class="lps-k lps-p" data-lps="laden">${IK.auf}<span>Laden</span></button></div>`;
    box.querySelector('[data-lps="zurueck"]').onclick = () => zeichnen();
    box.querySelector('[data-lps="laden"]').onclick = async (e) => {
      const k = e.currentTarget; k.disabled = true; k.querySelector('span').textContent = 'Wird geladen …';
      try { await wiederherstellen(d); location.reload(); } catch (x) { zeichnen(esc('Laden fehlgeschlagen: ' + (x?.message || x))); }
    };
  }

  /* ---------- Erinnerung ans Sichern (Grundschule, nur auf der Startseite) ----------
     Nur mit eigenen Inhalten, ohne Sync, wenn die letzte Sicherung fehlt oder über 30 Tage her ist; höchstens alle 30 Tage. */
  const FRIST = 30 * 864e5;
  async function eigeneInhalte() {
    const j = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
    if ([j('gsp.planungen'), j('gsp.zettel'), j(ZETTEL_FEST), j('gsp.lerngruppen'), j('gsp.planung.klassen')?.liste, j('gsp.klassenwerkzeuge')?.klassen].some((l) => l?.length)) return true;
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('gsp.notiz.') && j(k)) return true; }
    const da = await dbNamen();
    for (const name of FAECHER.grundschule.dbs.filter((n) => n !== 'gsp-papierkorb' && da.includes(n))) {
      const d = await dbLesen(name).catch(() => null);
      if (d?.speicher.some((s) => s.eintraege.some((e) => s.name !== 'blaetter' || e.w.bs?.length || e.w.frei?.length))) return true;
    }
    return false;
  }
  let erinnerung = null;
  const passend = () => document.body.classList.contains('startseite') && !document.body.matches('.nur-tafel, .ph-auf') && !document.fullscreenElement && !ov && !document.querySelector('.overlay:not([hidden]), .spw');
  const weg = () => { erinnerung?.remove(); erinnerung = null; };
  async function erinnern() {
    if (erinnerung || aktuellesFach() !== 'grundschule' || syncKonf() || !passend()) return;
    if (Date.now() - zeit('zeit') < FRIST || Date.now() - zeit('erinnert') < FRIST || !(await eigeneInhalte()) || erinnerung || !passend()) return;
    css(); merke('erinnert');
    erinnerung = document.createElement('div'); erinnerung.className = 'lps-erinnern'; erinnerung.setAttribute('role', 'status');
    erinnerung.innerHTML = `<span>Deine Daten liegen nur in diesem Browser.</span><button type="button" class="lps-e-los">Sichern</button><button type="button" class="lps-e-zu" aria-label="Schließen"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`;
    erinnerung.querySelector('.lps-e-los').onclick = () => { weg(); oeffnen({ akzent: 'var(--akzent)', flaeche: 'var(--flaeche)' }); };
    erinnerung.querySelector('.lps-e-zu').onclick = weg;
    document.body.append(erinnerung);
  }
  addEventListener('load', () => setTimeout(erinnern, 5000));
  addEventListener('hashchange', () => { weg(); setTimeout(erinnern, 3000); });
  addEventListener('fullscreenchange', () => { if (document.fullscreenElement) weg(); });

  window.LernplattformSicherung = { erstellen, herunterladen, lesen, uebersicht, wiederherstellen, dateiGroesse, oeffnen, schliessen, linkErstellen,
    // für gemeinsam/sync.js
    intern: { FAECHER, gehoert, dbNamen, dbLesen, oeffne, anfrage, kodiere, dekodiere, b64u, vonB64u, strom, esc, gr, IK, IK2, pwFeld, augeBinden, fokus, box: () => ov?.querySelector('.lps-box'), zeichnen: () => zeichnen(), aktuellesFach } };
  addEventListener('hashchange', () => { if (location.hash.startsWith(LINK)) { empfang = location.hash.slice(LINK.length); history.replaceState(history.state, '', location.pathname + location.search); empfangen(); } });
  if (empfang) { if (document.body) setTimeout(empfangen, 300); else addEventListener('DOMContentLoaded', () => setTimeout(empfangen, 300)); }
})();
