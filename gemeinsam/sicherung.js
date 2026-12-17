// Sicherung der Lernplattform: alle Daten dieses Geräts (Mathe, Englisch, Grundschule) als eine JSON-Datei.
// Erfasst ALLES automatisch – ohne Liste von Hand:
//   - localStorage komplett (Einstellungen, Notizen, Zettel, Merkliste, Klassen, Umbenennungen, Fächerwahl, Fortschritt …)
//   - alle IndexedDB-Datenbanken mit allen Speichern (Arbeitsblätter, eigene Bausteine, hochgeladene PDFs …)
// Nicht dabei: der Offline-Vorrat (Cache), der lädt sich von selbst neu.
// „Nur dieses Fach“: Sichern und Laden betreffen nur die Daten eines Fachs, alles andere bleibt unangetastet.
// Ist das Gerät auf ein Fach gesperrt (Freigabe-Link), gilt das immer – ohne Schalter.
// Dateien (Blob/File), ArrayBuffer und Datum werden als markierte Objekte ({ __lp: "…" }) in Base64 abgelegt.
(() => {
  'use strict';
  const FORMAT = 'lernplattform-sicherung';
  const VERSION = 1;
  const SPERRE = 'lernplattform:nur';
  // Fallback, falls der Browser indexedDB.databases() nicht kennt
  const BEKANNTE_DBS = ['gsp-arbeitsblatt', 'grundschulportal'];
  // Was zu welchem Fach gehört (localStorage-Präfixe, IndexedDB-Datenbanken). „lernplattform:…“ gehört dem Gerät.
  const FAECHER = {
    mathe: { name: 'Mathe', ls: ['mathe:', 'ableiten:'], dbs: [], inhalt: 'Fortschritt, Verlauf und Einstellungen' },
    englisch: { name: 'Englisch', ls: ['lae.', 'englishApp'], dbs: [], inhalt: 'Fortschritt, Wortliste, Karteikarten, Texte, Einstellungen' },
    grundschule: { name: 'Grundschule', ls: ['gsp.'], dbs: ['gsp-arbeitsblatt', 'grundschulportal'], inhalt: 'Arbeitsblätter, Zettel, Notizen, Klassen, Einstellungen' },
  };
  const gehoert = (fach, k) => FAECHER[fach]?.ls.some((p) => k.startsWith(p));
  const aktuellesFach = () => {
    const f = window.LernplattformFachwahl?.fach || location.pathname.split('/').filter(Boolean).find((x) => FAECHER[x]);
    return FAECHER[f] ? f : '';
  };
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

  async function erstellen({ mitDateien = true, fach = '' } = {}) {
    if (fach && !FAECHER[fach]) fach = '';
    const ls = {};
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k != null && k !== SPERRE && k !== 'gcal.token' && (!fach || gehoert(fach, k))) ls[k] = localStorage.getItem(k); }
    const dbs = [];
    for (const name of (await dbNamen()).filter((n) => !fach || FAECHER[fach].dbs.includes(n))) {
      const d = await dbLesen(name).catch(() => null);
      if (!d) continue;
      for (const s of d.speicher) for (const e of s.eintraege) { e.w = await kodiere(e.w, mitDateien); if ('k' in e) e.k = await kodiere(e.k, mitDateien); }
      dbs.push(d);
    }
    const daten = { format: FORMAT, version: VERSION, erstellt: new Date().toISOString(), herkunft: location.origin + location.pathname.replace(/[^/]*\/[^/]*$/, ''), ...(fach ? { fach } : {}), mitDateien, localStorage: ls, indexedDB: dbs };
    return new Blob([JSON.stringify(daten)], { type: 'application/json' });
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
    return blob.size;
  }

  async function lesen(datei) {
    let d;
    try { d = JSON.parse(await datei.text()); } catch { throw new Error('Die Datei ist keine gültige Sicherung.'); }
    d = alteEnglischSicherung(d) || d;
    if (d?.format !== FORMAT || typeof d.localStorage !== 'object') throw new Error('Die Datei ist keine Sicherung der Lernplattform.');
    if (d.version > VERSION) throw new Error('Die Sicherung stammt aus einer neueren Fassung – bitte die App erst aktualisieren.');
    if (d.fach && !FAECHER[d.fach]) throw new Error('Die Sicherung gehört zu einem unbekannten Fach.');
    return d;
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
    const dbs = (d.indexedDB || []).filter((x) => FAECHER[fach].dbs.includes(x.name));
    if (!Object.keys(ls).length && !dbs.length) throw new Error(`Diese Sicherung enthält keine Daten für ${FAECHER[fach].name}.`);
    return { ...d, fach, localStorage: ls, indexedDB: dbs };
  }

  // Kurze Übersicht für die Rückfrage vor dem Einspielen
  function uebersicht(d) {
    const ls = d.localStorage || {}, j = (k, def) => { try { return JSON.parse(ls[k]) ?? def; } catch { return def; } };
    const db = (n, s) => d.indexedDB?.find((x) => x.name === n)?.speicher.find((x) => x.name === s)?.eintraege.length || 0;
    const zettel = ['gsp.zettel', 'mathe:zettel', 'lae.zettel', 'lernplattform:zettelFest'].flatMap((k) => { const v = j(k, []); return Array.isArray(v) ? v : []; });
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

  // Ersetzt die Daten dieses Geräts durch die Sicherung. Danach neu laden.
  // Fach-Sicherung (d.fach): nur die Daten dieses Fachs werden ersetzt, alle anderen bleiben.
  // Ohne mitgesicherte Dateien bleiben die PDFs, die schon auf dem Gerät liegen, erhalten.
  async function wiederherstellen(d) {
    const fach = FAECHER[d.fach] ? d.fach : '';
    for (const x of d.indexedDB || []) if (!fach || FAECHER[fach].dbs.includes(x.name)) await dbSchreiben(x);
    // Freigabe „nur ein Fach“ gehört zum Gerät: bleibt, wie sie ist, und kommt nie aus einer Sicherung
    const nur = localStorage.getItem(SPERRE);
    const lsSetzen = () => {
      if (fach) {
        for (let i = localStorage.length - 1; i >= 0; i--) { const k = localStorage.key(i); if (k != null && gehoert(fach, k)) localStorage.removeItem(k); }
      } else localStorage.clear();
      for (const [k, v] of Object.entries(d.localStorage)) { if (k === SPERRE || (fach && !gehoert(fach, k))) continue; try { localStorage.setItem(k, v); } catch { /* voll */ } }
      if (nur) localStorage.setItem(SPERRE, nur);
    };
    lsSetzen();
    // Werkzeuge, die beim Verlassen der Seite noch speichern (Klassen, Planungen), dürfen die Sicherung nicht überschreiben
    addEventListener('pagehide', lsSetzen);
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
  let ov = null, mitDateien = true, bereit = null; // bereit: fertige Datei, falls Teilen eine zweite Berührung braucht
  let nurFachAn = false; // Schalter „Nur dieses Fach“ (bei gesperrtem Gerät immer an, ohne Schalter)
  const bereich = () => gesperrt() || (nurFachAn ? aktuellesFach() : '');

  function css() {
    if (document.getElementById('lps-css') || !CSS_URL) return;
    const l = document.createElement('link'); l.id = 'lps-css'; l.rel = 'stylesheet'; l.href = CSS_URL; document.head.append(l);
  }
  // Teilen mit Dateien (Android/iPhone/Windows: Teilen-Menü mit Blip, Quick Share, Nearby, AirDrop …)
  function teilDatei(blob, fach) {
    const n = dateiname(fach);
    const kandidaten = [new File([blob], n, { type: 'application/json' }), new File([blob], n.replace(/\.json$/, '.txt'), { type: 'text/plain' })];
    return kandidaten.find((f) => { try { return navigator.canShare?.({ files: [f] }); } catch { return false; } }) || null;
  }
  const kannTeilen = () => !!navigator.share && !!teilDatei(new Blob(['{}']));

  function schliessen() { if (ov) { ov.remove(); ov = null; bereit = null; removeEventListener('keydown', taste, true); } }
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

  async function zeichnen(meldung = '') {
    const box = ov?.querySelector('.lps-box'); if (!box) return;
    const teilen = kannTeilen(), fach = bereich(), F = FAECHER[fach], hier = aktuellesFach();
    const schalter = !gesperrt() && hier ? `<div class="lps-zeile"><div class="lps-text"><b>Nur ${esc(FAECHER[hier].name)}</b><small>Andere Fächer bleiben beim Laden unverändert</small></div>
        <label class="lps-schalter"><input type="checkbox" data-lps="nur"${nurFachAn ? ' checked' : ''}><i></i></label></div>` : '';
    box.innerHTML = `<h2>Sichern &amp; Laden</h2>
      ${schalter}
      <div class="lps-zeile"><div class="lps-text"><b>${F ? esc(F.name) + ' sichern' : 'Alles sichern'}</b><small>${F ? esc(F.inhalt) : 'Arbeitsblätter, Zettel, Notizen, Klassen, Fortschritt, Einstellungen – alle Fächer'}</small></div>
        <div class="lps-knoepfe">${teilen ? `<button class="lps-k" data-lps="teilen">${IK.teilen}<span>${bereit ? 'Jetzt teilen' : 'Teilen'}</span></button>` : ''}<button class="lps-k lps-p" data-lps="sichern">${IK.ab}<span>Sichern</span></button></div></div>
      <div class="lps-zeile lps-pdf" hidden></div>
      <div class="lps-zeile"><div class="lps-text"><b>Sicherung laden</b><small>${F ? `Ersetzt nur die ${esc(F.name)}-Daten auf diesem Gerät` : 'Ersetzt die Daten auf diesem Gerät'}</small></div>
        <div class="lps-knoepfe"><label class="lps-k">${IK.auf}<span>Datei wählen</span><input type="file" accept=".json,.txt,application/json,text/plain" hidden></label></div></div>
      ${meldung ? `<p class="lps-fuss">${meldung}</p>` : ''}`;
    box.querySelector('[data-lps="sichern"]').onclick = async (e) => {
      const k = e.currentTarget; k.disabled = true; k.querySelector('span').textContent = 'Wird gesichert …';
      try { const n = await herunterladen({ mitDateien, fach }); zeichnen(`Gesichert · ${gr(n)} · im Download-Ordner`); }
      catch (f) { zeichnen(esc('Sichern fehlgeschlagen: ' + (f?.message || f))); }
    };
    const t = box.querySelector('[data-lps="teilen"]');
    if (t) t.onclick = async () => {
      const span = t.querySelector('span');
      let f = bereit;
      if (!f) {
        t.disabled = true; span.textContent = 'Wird vorbereitet …';
        try { f = teilDatei(await erstellen({ mitDateien, fach }), fach); } catch (x) { zeichnen(esc('Teilen fehlgeschlagen: ' + (x?.message || x))); return; }
        if (!f) { zeichnen('Diese Datei kann auf diesem Gerät nicht geteilt werden – bitte „Sichern“ nutzen.'); return; }
      }
      try { await navigator.share({ files: [f], title: 'Lernplattform-Sicherung' }); bereit = null; zeichnen(`Geteilt · ${gr(f.size)}`); }
      catch (x) {
        if (x?.name === 'AbortError') { bereit = null; zeichnen(); return; }
        // Vorbereiten hat zu lange gedauert – Browser verlangt eine neue Berührung
        if (x?.name === 'NotAllowedError' && !bereit) { bereit = f; zeichnen(); return; }
        bereit = null; zeichnen(esc('Teilen fehlgeschlagen: ' + (x?.message || x)));
      }
    };
    box.querySelector('input[type=file]').onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try { pruefen(nurFach(await lesen(f), bereich())); } catch (x) { zeichnen(esc(x.message)); }
    };
    const nur = box.querySelector('[data-lps="nur"]');
    if (nur) nur.onchange = (e) => { nurFachAn = e.target.checked; bereit = null; zeichnen(); };
    if (F && !F.dbs.length) return; // Fach ohne hochgeladene Dateien
    const g = await dateiGroesse(fach).catch(() => null), z = box.querySelector('.lps-pdf');
    if (g?.anzahl && z && ov) {
      z.hidden = false;
      z.innerHTML = `<div class="lps-text"><b>Hochgeladene PDFs mitsichern</b><small>${g.anzahl} ${g.anzahl === 1 ? 'Datei' : 'Dateien'} · ${gr(g.bytes)}</small></div>
        <label class="lps-schalter"><input type="checkbox"${mitDateien ? ' checked' : ''}><i></i></label>`;
      z.querySelector('input').onchange = (e) => { mitDateien = e.target.checked; bereit = null; };
    }
  }

  function pruefen(d) {
    const box = ov?.querySelector('.lps-box'); if (!box) return;
    const u = uebersicht(d), zahl = (n, eins, viele) => (n ? `${n} ${n === 1 ? eins : viele}` : '');
    const teile = [zahl(u.blaetter, 'Arbeitsblatt', 'Arbeitsblätter'), zahl(u.bausteine, 'eigener Baustein', 'eigene Bausteine'), zahl(u.zettel, 'Zettel', 'Zettel'),
      zahl(u.notizen, 'Notiz', 'Notizen'), zahl(u.pdfs, 'PDF', 'PDFs'), u.mathe && !d.fach ? 'Mathe' : '', u.englisch && !d.fach ? 'Englisch' : ''].filter(Boolean);
    if (d.fach && !teile.length) teile.push(FAECHER[d.fach].inhalt);
    const wann = u.erstellt && !isNaN(u.erstellt) ? u.erstellt.toLocaleString('de-DE', { dateStyle: 'medium', timeStyle: 'short' }) : 'unbekannt';
    box.innerHTML = `<h2>Sicherung laden</h2>
      <div class="lps-zeile"><div class="lps-text"><b>${d.fach ? esc(FAECHER[d.fach].name) + ' · ' : ''}Sicherung vom ${esc(wann)}</b><small>${esc(teile.join(' · ') || 'Einstellungen')}${u.mitDateien ? '' : ' · ohne hochgeladene PDFs'}</small></div></div>
      <p class="lps-warn">${d.fach ? `Die jetzigen ${esc(FAECHER[d.fach].name)}-Daten auf diesem Gerät werden ersetzt, andere Fächer bleiben.` : 'Alle jetzigen Daten auf diesem Gerät werden durch die Sicherung ersetzt.'}</p>
      <div class="lps-knoepfe lps-ende"><button class="lps-k" data-lps="zurueck"><span>Abbrechen</span></button><button class="lps-k lps-p" data-lps="laden">${IK.auf}<span>Laden</span></button></div>`;
    box.querySelector('[data-lps="zurueck"]').onclick = () => zeichnen();
    box.querySelector('[data-lps="laden"]').onclick = async (e) => {
      const k = e.currentTarget; k.disabled = true; k.querySelector('span').textContent = 'Wird geladen …';
      try { await wiederherstellen(d); location.reload(); } catch (x) { zeichnen(esc('Laden fehlgeschlagen: ' + (x?.message || x))); }
    };
  }

  window.LernplattformSicherung = { erstellen, herunterladen, lesen, uebersicht, wiederherstellen, dateiGroesse, oeffnen, schliessen };
})();
