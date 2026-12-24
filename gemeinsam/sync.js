// Synchronisieren zwischen den eigenen Geräten (Handy, Tablet, PC, Laptop) – zunächst nur für die Grundschule.
// Ablauf: Auf einem Gerät „Einrichten“ mit Sync-Passwort, die anderen Geräte über den Kopplungs-Link (oder QR-Code) + Passwort verbinden.
// Sicherheit: Alles wird auf dem Gerät verschlüsselt (AES-GCM, Schlüssel per PBKDF2 aus dem Passwort). Der Server
// (Cloudflare Worker „lernplattform-sync“, Code in sync/worker.js) sieht nur verschlüsselte Blöcke, nie Namen oder Inhalte.
// Abgleich: 3-Wege-Abgleich gegen den zuletzt gemeinsamen Stand (gemeinsam/zusammen.js), Listen wie Stunden, Klassen oder
// Zettel Eintrag für Eintrag – Änderungen auf verschiedenen Geräten an verschiedenen Dingen gehen nie verloren.
// Dieselbe Stunde bzw. dasselbe Blatt auf beiden Geräten geändert: die neuere Fassung gilt, die andere liegt im Papierkorb.
// Automatisch: nach Änderungen (kurz verzögert), beim Öffnen, beim Zurückkehren in die App und alle 60 s.
// Kommen Änderungen von einem anderen Gerät, lädt die Seite neu – sofort, wenn man gerade nichts tut, sonst per Hinweis.
// Muss früh geladen werden (vor den App-Skripten), damit es Änderungen bemerkt.
(() => {
  'use strict';
  const FACH = 'grundschule';
  const K = 'lernplattform:sync', KB = K + '.basis', KO = K + '.offen', KZ = K + '.zeit';
  const AUSNAHMEN = ['gsp.desktop', 'gsp.gcal']; // gehören zum Gerät bzw. sind nur Zwischenspeicher
  const FEST = 'lernplattform:zettelFest'; // angeheftete Zettel: gelten in allen Fächern, reisen mit
  const RUNDEN = 250000, LINK = '#lpsync=';
  const PAUSE = 4000, MIN_ABSTAND = 15000, ABFRAGE = 60000;

  /* ---------- Gerätespeicher (an den eigenen Hüllen vorbei) ---------- */
  const S = Storage.prototype, setI = S.setItem, remI = S.removeItem, getI = S.getItem;
  const lsGet = (k) => { try { return getI.call(localStorage, k); } catch { return null; } };
  const lsSet = (k, v) => { try { v == null ? remI.call(localStorage, k) : setI.call(localStorage, k, v); } catch { /* voll */ } };
  const SERVER = lsGet(K + '.server') || 'https://lernplattform-sync.einmoritz.workers.dev'; // .server nur für Tests
  const jget = (k, d) => { try { return JSON.parse(lsGet(k)) ?? d; } catch { return d; } };
  const konf = () => jget(K, null);
  const an = () => !!konf()?.raum;

  /* ---------- Änderungen bemerken ---------- */
  const zaehlt = (k) => k === FEST || (typeof k === 'string' && k.startsWith('gsp.') && !k.startsWith('gsp.beob.') && !AUSNAHMEN.includes(k)); // Beobachtungen zu Kindern bleiben auf dem Gerät (js/beobachtung/tresor.js)
  let still = 0, timer = 0, letzte = 0, zahl = 0; // zahl: Änderungen seit dem Öffnen
  function geaendert() {
    if (still || !an()) return;
    zahl++; lsSet(KO, '1');
    clearTimeout(timer);
    timer = setTimeout(() => sync('aenderung'), Math.max(PAUSE, MIN_ABSTAND - (Date.now() - letzte)));
  }
  S.setItem = function (k, v) { if (this === window.localStorage && zaehlt(k) && getI.call(this, k) !== String(v)) { const r = setI.call(this, k, v); geaendert(); return r; } return setI.call(this, k, v); };
  S.removeItem = function (k) { if (this === window.localStorage && zaehlt(k) && getI.call(this, k) != null) { const r = remI.call(this, k); geaendert(); return r; } return remI.call(this, k); };
  const dbsFach = () => window.LernplattformSicherung?.intern.FAECHER[FACH].dbs || ['gsp-arbeitsblatt', 'grundschulportal', 'gsp-tafelbilder', 'gsp-papierkorb'];
  if (window.IDBObjectStore) for (const m of ['put', 'add', 'delete', 'clear']) {
    const o = IDBObjectStore.prototype[m];
    IDBObjectStore.prototype[m] = function (...a) { try { if (dbsFach().includes(this.transaction.db.name)) geaendert(); } catch { /* egal */ } return o.apply(this, a); };
  }

  /* ---------- Schlüssel ---------- */
  const b64u = (u) => { let t = ''; for (let i = 0; i < u.length; i += 0x8000) t += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(t).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const vonB64u = (t) => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
  const hexOf = (u) => [...u].map((b) => b.toString(16).padStart(2, '0')).join('');
  async function ableiten(pw, salz) {
    const roh = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
    const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: salz, iterations: RUNDEN, hash: 'SHA-256' }, roh, 512));
    return { schl: b64u(bits.slice(0, 32)), tok: hexOf(bits.slice(32)) };
  }
  let schlCache = null;
  const schluessel = async (c) => (schlCache?.s === c.schl ? schlCache.k : (schlCache = { s: c.schl, k: await crypto.subtle.importKey('raw', vonB64u(c.schl), 'AES-GCM', false, ['encrypt', 'decrypt']) }).k);
  const strom = async (d, T) => new Uint8Array(await new Response(new Blob([d]).stream().pipeThrough(new T('deflate-raw'))).arrayBuffer());
  async function verpacken(c, obj) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const g = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, await schluessel(c), await strom(JSON.stringify(obj), CompressionStream)));
    const a = new Uint8Array(12 + g.length); a.set(iv); a.set(g, 12); return a;
  }
  async function auspacken(c, bytes) {
    const klar = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes.slice(0, 12) }, await schluessel(c), bytes.slice(12));
    return JSON.parse(new TextDecoder().decode(await strom(klar, DecompressionStream)));
  }

  /* ---------- Server ---------- */
  async function holen(c, seit) {
    const r = await fetch(`${SERVER}/r/${c.raum}?seit=${seit}`, { headers: { Authorization: 'Bearer ' + c.tok }, cache: 'no-store' });
    if (r.status === 401) throw Object.assign(new Error('Passwort'), { code: 401 });
    if (r.status === 404) throw Object.assign(new Error('Unbekannt'), { code: 404 });
    if (!r.ok) throw new Error('Server ' + r.status);
    const rev = +r.headers.get('X-Rev');
    return r.status === 204 ? { rev, daten: null } : { rev, daten: await auspacken(c, new Uint8Array(await r.arrayBuffer())) };
  }
  async function senden(c, von, obj) {
    const r = await fetch(`${SERVER}/r/${c.raum}?von=${von}`, { method: 'PUT', headers: { Authorization: 'Bearer ' + c.tok }, body: await verpacken(c, obj) });
    if (r.status === 409) return null;
    if (!r.ok) throw new Error('Server ' + r.status);
    return +r.headers.get('X-Rev');
  }

  /* ---------- Stand dieses Geräts als Einträge ---------- */
  const hash = (t) => { let h1 = 0xdeadbeef, h2 = 0x41c6ce57; for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); } h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909); h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909); return (h2 >>> 0).toString(36) + (h1 >>> 0).toString(36) + t.length.toString(36); };
  const schluesselVon = (w, kp) => Array.isArray(kp) ? kp.map((p) => schluesselVon(w, p)) : String(kp).split('.').reduce((o, p) => o?.[p], w);
  async function stand(mitDateien = false) {
    const I = window.LernplattformSicherung.intern, items = {}, schema = {};
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (zaehlt(k)) items['ls:' + k] = lsGet(k); }
    const da = await I.dbNamen();
    for (const name of dbsFach()) {
      if (!da.includes(name)) continue;
      const d = await I.dbLesen(name).catch(() => null); if (!d) continue;
      schema[name] = { version: d.version, speicher: d.speicher.map(({ name: n, keyPath, autoIncrement, indizes }) => ({ name: n, keyPath, autoIncrement, indizes })) };
      for (const s of d.speicher) for (const e of s.eintraege) {
        const key = s.keyPath == null ? e.k : schluesselVon(e.w, s.keyPath);
        items['db:' + name + '\u0001' + s.name + '\u0001' + JSON.stringify(await I.kodiere(key, true))] = await I.kodiere(e.w, mitDateien);
      }
    }
    return { items, schema };
  }
  const h = (v) => v === undefined ? undefined : hash(typeof v === 'string' ? 's' + v : JSON.stringify(v));
  const hashes = (items) => Object.fromEntries(Object.entries(items).map(([k, v]) => [k, h(v)]));

  /* 3-Wege-Abgleich: geändert hat, wer vom gemeinsamen Stand abweicht. Beide geändert → mischen; bei demselben Feld entscheidet „konflikt“.
     basis: Prüfsummen des gemeinsamen Stands, inhalt: sein Inhalt (nur localStorage; zählt nur, wenn die Prüfsumme passt). */
  const KORB = 'db:gsp-papierkorb\u0001eintraege\u0001', BLATT = 'db:gsp-arbeitsblatt\u0001';
  function abgleichen(lokal, fern, basis, konflikt, inhalt = {}) {
    const korb = {}, verlierer = (art, e) => { if (art === 'zettel' && !(e.t || '').trim()) return; const x = window.Papierkorb?.eintragFassung(art, e); if (x) korb[KORB + JSON.stringify(x.id)] = x; };
    const erg = {}, ids = new Set([...Object.keys(lokal), ...Object.keys(fern)]);
    for (const id of ids) {
      const l = lokal[id], f = fern[id], lh = h(l), fh = h(f), bh = basis[id];
      let v;
      if (lh === fh) v = l;
      else if (id === 'ls:' + FEST && (l === undefined || f === undefined)) v = l ?? f; // wird nie entfernt (leer = []): fehlt er, kennt das Gerät ihn noch nicht
      else if (lh === bh) v = f;           // nur woanders geändert
      else if (fh === bh) v = l;           // nur hier geändert
      else if (l === undefined || f === undefined) v = id.startsWith(KORB) ? undefined : l ?? f; // hier gelöscht, dort geändert: behalten
      else if (id.startsWith('ls:')) v = window.Zusammen.mischenText(id.slice(3), l, f, h(inhalt[id]) === bh ? inhalt[id] : undefined, { vor: konflikt, verlierer });
      else if (id.startsWith(BLATT)) { // dasselbe Blatt bzw. derselbe Baustein: der neuere Stand gilt
        const fernNeuer = (+f.geaendert || 0) === (+l.geaendert || 0) ? konflikt === 'fern' : (+f.geaendert || 0) > (+l.geaendert || 0);
        v = fernNeuer ? f : l; verlierer(id.startsWith(BLATT + 'blaetter') ? 'blatt' : l.art === 'blatt' ? 'vorlage' : 'eigen', fernNeuer ? l : f);
      } else v = konflikt === 'fern' ? f : l;
      if (v !== undefined) erg[id] = v;
    }
    return Object.assign(erg, korb);
  }

  /* Ergebnis auf diesem Gerät eintragen */
  async function eintragen(lokal, erg, schema) {
    const I = window.LernplattformSicherung.intern, ls = {}, dbs = {};
    for (const id of new Set([...Object.keys(lokal), ...Object.keys(erg)])) {
      if (h(lokal[id]) === h(erg[id])) continue;
      if (id.startsWith('ls:')) ls[id.slice(3)] = erg[id] ?? null;
      else { const [db, st, key] = id.slice(3).split('\u0001'); ((dbs[db] ||= {})[st] ||= []).push({ key, w: erg[id] }); }
    }
    still++;
    try {
      // passt etwas nicht mehr in den Speicher: abbrechen, bevor der Stand als gemeinsam gilt (sonst würde der alte Stand später den neuen verdrängen)
      for (const [k, v] of Object.entries(ls)) { if (v == null) lsSet(k, null); else try { window.Zusammen.setRoh(k, v); } catch { throw Object.assign(new Error('Speicher voll'), { code: 'voll' }); } }
      for (const [name, speicher] of Object.entries(dbs)) {
        const sch = schema?.[name];
        let neu = false;
        let db = await I.oeffne(name, undefined, (x) => { neu = true; if (sch) for (const s of sch.speicher) if (!x.objectStoreNames.contains(s.name)) { const o = x.createObjectStore(s.name, { keyPath: s.keyPath ?? undefined, autoIncrement: !!s.autoIncrement }); for (const i of s.indizes || []) o.createIndex(i.name, i.keyPath, { unique: i.unique, multiEntry: i.multiEntry }); } });
        // fehlende Speicher (oder DB eben erst leer angelegt): mit der Version des anderen Geräts anlegen
        const fehlt = Object.keys(speicher).filter((s) => !db.objectStoreNames.contains(s));
        if (fehlt.length || (neu && sch && db.version < sch.version)) {
          const v = Math.max(db.version + 1, sch?.version || 1); db.close();
          db = await I.oeffne(name, v, (x) => { for (const s of sch?.speicher || fehlt.map((n) => ({ name: n }))) if (!x.objectStoreNames.contains(s.name)) { const o = x.createObjectStore(s.name, { keyPath: s.keyPath ?? undefined, autoIncrement: !!s.autoIncrement }); for (const i of s.indizes || []) o.createIndex(i.name, i.keyPath, { unique: i.unique, multiEntry: i.multiEntry }); } });
        }
        try {
          for (const [st, liste] of Object.entries(speicher)) await new Promise((ok, fehl) => {
            const t = db.transaction(st, 'readwrite'), o = t.objectStore(st);
            for (const { key, w } of liste) {
              const k = I.dekodiere(JSON.parse(key));
              if (w === undefined) o.delete(k);
              else if (w?.__lp !== 'weggelassen') { const v = I.dekodiere(w); if (o.keyPath == null) o.put(v, k); else o.put(v); }
            }
            t.oncomplete = ok; t.onerror = () => fehl(t.error); t.onabort = () => fehl(t.error);
          });
        } finally { db.close(); }
      }
    } finally { still--; }
    // Was die App beim Verlassen der Seite noch aus ihrem alten Stand speichert, darf das nicht überschreiben
    addEventListener('pagehide', () => { still++; for (const [k, v] of Object.entries(ls)) lsSet(k, v); });
    return Object.keys(ls).length + Object.values(dbs).reduce((n, x) => n + Object.values(x).reduce((m, l) => m + l.length, 0), 0);
  }

  /* Beim Beitritt: das von selbst angelegte, nie benutzte leere Blatt dieses Geräts nicht zu den anderen tragen */
  function leereWeg(erg, fern) {
    const blatt = BLATT + 'blaetter';
    if (!Object.keys(fern).some((id) => id.startsWith(blatt))) return erg;
    for (const [id, d] of Object.entries(erg)) if (id.startsWith(blatt) && !(id in fern) && d.name === 'Arbeitsblatt' && d.s?.titel === 'Arbeitsblatt' && !d.bs?.length && !d.frei?.length && d.geaendert - d.erstellt < 2000) delete erg[id];
    return erg;
  }

  /* Sicherung laden bei aktivem Sync (gemeinsam/sicherung.js): den Stand davor merken und danach dazumischen –
     Neueres bleibt, die ältere Fassung landet im Papierkorb. Bis zum Neuladen wird nicht abgeglichen. */
  let halt = false;
  async function vorLaden() {
    halt = true; clearTimeout(timer); await laeuft;
    await window.Papierkorb?.liste(); await window.ABSpeicher?.fluss?.(); window.Zusammen.alleSichern();
    return stand(true);
  }
  async function nachLaden(vorher) {
    const { items, schema } = await stand(true);
    await eintragen(items, abgleichen(items, vorher.items, {}, 'fern'), { ...vorher.schema, ...schema });
  }
  const weiter = () => { halt = false; };

  const inhaltMerken = (items, basis) => window.Zusammen.basis.schreiben(Object.fromEntries(Object.entries(items).filter(([id, v]) => id.startsWith('ls:') && h(v) === basis[id])));

  /* ---------- Ablauf ---------- */
  let laeuft = null, nochmal = false, aktiv = false, wartet = false, zustand = '';
  const setzeZustand = (z) => { zustand = z; dispatchEvent(new Event('lernplattform-sync')); zeilenZustand(); };
  addEventListener('pointerdown', () => { aktiv = true; }, { capture: true, passive: true });
  addEventListener('keydown', () => { aktiv = true; }, { capture: true, passive: true });

  // darfNeuLaden: Änderungen von anderen Geräten sofort übernehmen (Seite lädt neu). Sonst Hinweis „Aktualisieren“.
  function sync(grund, { darfNeuLaden = !aktiv, beitreten = false } = {}) {
    if (halt || !an() || !window.LernplattformSicherung) return Promise.resolve();
    if (laeuft) { nochmal = true; return laeuft; }
    clearTimeout(timer);
    laeuft = (async () => {
      const c = konf();
      beitreten ||= !!c.beitritt; // nach dem Laden einer Sicherung: wie beim ersten Verbinden zusammenführen
      try {
        if (!navigator.onLine) { setzeZustand('offline'); return; }
        setzeZustand('laeuft');
        for (let versuch = 0; versuch < 4; versuch++) {
          await window.Papierkorb?.liste(); // legt seine Datenbank an, falls es sie noch nicht gibt
          await window.ABSpeicher?.fluss?.(); window.Zusammen.alleSichern(); // was die Werkzeuge noch nicht geschrieben haben
          const basis = jget(KB, {}), inhalt = (await window.Zusammen.basis.lesen()) || null, vorher = zahl;
          const offen = lsGet(KO) === '1' || beitreten || h(lsGet(FEST) ?? undefined) !== basis['ls:' + FEST]; // angeheftet wird auch in Mathe und Englisch
          const fern = await holen(c, beitreten ? -1 : c.rev ?? -1);
          if (fern.daten === null && fern.rev === c.rev && !offen) { // nichts zu tun – nur beim ersten Mal den gemeinsamen Inhalt merken
            if (!inhalt) await inhaltMerken((await stand()).items, basis);
            break;
          }
          const { items, schema } = await stand();
          const fernItems = fern.daten?.items ?? null;
          const erg = fernItems ? abgleichen(items, fernItems, basis, beitreten ? 'fern' : 'lokal', inhalt || {}) : items;
          if (beitreten && fernItems) leereWeg(erg, fernItems);
          const hierAnders = fernItems && Object.keys({ ...items, ...erg }).some((id) => h(items[id]) !== h(erg[id]));
          if (hierAnders && !darfNeuLaden) { wartet = true; hinweis(); setzeZustand('wartet'); return; }
          const neuSchema = { ...(fern.daten?.schema || {}), ...schema };
          const schicken = !fernItems ? Object.keys(items).some((id) => basis[id] !== h(items[id])) || Object.keys(basis).some((id) => !(id in items))
            : Object.keys({ ...fernItems, ...erg }).some((id) => h(fernItems[id]) !== h(erg[id]));
          let rev = fern.rev;
          if (schicken || (fern.rev === 0 && !fern.daten)) {
            rev = await senden(c, fern.rev, { v: 1, geraet: navigator.userAgent.slice(0, 80), zeit: Date.now(), schema: neuSchema, items: erg });
            if (rev === null) continue; // jemand war schneller → neu holen und abgleichen
          }
          const n = hierAnders ? await eintragen(items, erg, fern.daten?.schema) : 0;
          const neuBasis = hashes(erg); await inhaltMerken(erg, neuBasis);
          lsSet(KB, JSON.stringify(neuBasis)); lsSet(K, JSON.stringify({ ...konf(), rev, beitritt: undefined })); if (n || zahl === vorher) lsSet(KO, null); // inzwischen Neues: bleibt offen
          lsSet(KZ, String(Date.now())); letzte = Date.now(); wartet = false; hinweisWeg();
          if (n) { try { sessionStorage.setItem(K + '.neu', '1'); } catch { /* egal */ } still++; location.reload(); return; }
          break;
        }
        setzeZustand('ok');
      } catch (x) {
        if (x?.code === 401 || x?.code === 404) { lsSet(K, JSON.stringify({ ...c, fehler: x.code })); setzeZustand('zugang'); }
        else if (x?.code === 'voll') { setzeZustand('voll'); window.Speicherwache?.fehler('sync', () => sync('voll', { darfNeuLaden: true }).then(() => zustand === 'ok')); }
        else setzeZustand('fehler');
      } finally {
        laeuft = null;
        if (nochmal) { nochmal = false; timer = setTimeout(() => sync('nochmal'), PAUSE); }
      }
    })();
    return laeuft;
  }

  /* ---------- kleine Hinweise unten ---------- */
  const IC = {
    wolke: '<svg viewBox="0 0 24 24"><path d="M7 18h10a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.1 9.2 4.5 4.5 0 0 0 7 18z"/><path d="M12 11v5M9.5 13.5 12 11l2.5 2.5"/></svg>',
    ok: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  };
  let chip = null;
  function hinweis() {
    if (chip) return;
    chip = document.createElement('button'); chip.className = 'lsy-chip'; chip.type = 'button';
    chip.innerHTML = `${IC.wolke}<span>Änderungen von einem anderen Gerät</span><b>Aktualisieren</b>`;
    chip.onclick = () => { chip.disabled = true; sync('knopf', { darfNeuLaden: true }); };
    css(); document.body.append(chip);
  }
  function hinweisWeg() { chip?.remove(); chip = null; }
  function kurz(text) {
    css(); const t = document.createElement('div'); t.className = 'lsy-toast'; t.innerHTML = `${IC.ok}<span>${text}</span>`;
    document.body.append(t); setTimeout(() => t.classList.add('weg'), 1800); setTimeout(() => t.remove(), 2300);
  }
  const CSS_URL = new URL('sync.css', document.currentScript?.src || location.href).href;
  function css() { if (document.getElementById('lsy-css')) return; const l = document.createElement('link'); l.id = 'lsy-css'; l.rel = 'stylesheet'; l.href = CSS_URL; document.head.append(l); }

  /* ---------- Zeile und Ansicht im Dialog „Sichern & Laden“ ---------- */
  const seit = () => { const t = +lsGet(KZ); if (!t) return ''; const m = Math.round((Date.now() - t) / 60000); return m < 1 ? 'gerade eben' : m < 60 ? `vor ${m} Min.` : new Date(t).toLocaleString('de-DE', { dateStyle: 'short', timeStyle: 'short' }); };
  const zustandText = () => !an() ? 'Aus' : konf()?.fehler ? 'Zugang ungültig – neu verbinden' : ({ laeuft: 'Wird abgeglichen …', offline: 'Offline – wird nachgeholt', voll: 'Speicher auf diesem Gerät voll', fehler: 'Server nicht erreichbar – wird nachgeholt', wartet: 'Änderungen von einem anderen Gerät warten' }[zustand] || 'An · abgeglichen ' + (seit() || '–'));
  function zeile(hier) {
    if (hier !== FACH) return '';
    css();
    return `<div class="lps-zeile lsy-zeile"><div class="lps-text"><b>Geräte synchronisieren</b><small data-lsy-zustand>${zustandText()}</small></div>
      <div class="lps-knoepfe"><button class="lps-k${an() ? '' : ' lps-p'}" data-lsy="auf">${IC.wolke}<span>${an() ? 'Verwalten' : 'Einrichten'}</span></button></div></div>`;
  }
  function zeilenZustand() { const z = document.querySelector('[data-lsy-zustand]'); if (z) z.textContent = zustandText(); }
  function binden(box) { box.querySelector('[data-lsy="auf"]').onclick = () => ansicht(); }

  const I = () => window.LernplattformSicherung.intern;
  function rahmen(html) { css(); const box = I().box(); if (!box) return null; box.innerHTML = html; return box; }
  const kopfZeile = (titel) => `<h2>${titel}</h2>`;
  function ansicht() {
    if (!an()) return einrichten();
    const c = konf();
    const box = rahmen(`${kopfZeile('Synchronisieren')}
      <div class="lps-zeile"><div class="lps-text"><b>Grundschule auf allen deinen Geräten</b><small data-lsy-zustand>${zustandText()}</small></div>
        <div class="lps-knoepfe"><button class="lps-k" data-lsy="jetzt">${IC.wolke}<span>Jetzt</span></button></div></div>
      <div class="lps-zeile lsy-koppeln"><div class="lps-text"><b>Weiteres Gerät verbinden</b><small>Dort „Mit Code verbinden“, Code und Sync-Passwort eingeben</small></div>
        <div class="lps-knoepfe"><button class="lps-k lps-p" data-lsy="code"><span>Code anzeigen</span></button></div></div>
      <div class="lps-zeile"><div class="lps-text"><b>Auf diesem Gerät beenden</b><small>Daten bleiben hier und auf den anderen Geräten</small></div>
        <div class="lps-knoepfe"><button class="lps-k" data-lsy="aus"><span>Beenden</span></button></div></div>
      <div class="lps-knoepfe lps-ende"><button class="lps-k" data-lsy="zurueck"><span>Zurück</span></button></div>`);
    if (!box) return;
    const link = koppelLink(c);
    box.querySelector('[data-lsy="code"]').onclick = (e) => codeZeigen(e.currentTarget, c, link);
    box.querySelector('[data-lsy="jetzt"]').onclick = async (e) => { e.currentTarget.disabled = true; if (konf()?.fehler) { verbinden(c.raum + '.' + c.salz); return; } await sync('knopf', { darfNeuLaden: true }); if (I().box()) ansicht(); };
    box.querySelector('[data-lsy="aus"]').onclick = (e) => {
      const k = e.currentTarget;
      if (!k.dataset.sicher) { k.dataset.sicher = '1'; k.querySelector('span').textContent = 'Wirklich beenden?'; return; }
      for (const x of [K, KB, KO, KZ]) lsSet(x, null); window.Zusammen.basis.leeren(); hinweisWeg(); I().zeichnen();
    };
    box.querySelector('[data-lsy="zurueck"]').onclick = () => I().zeichnen();
  }
  // Kopplungs-Code holen und groß zeigen (10 Min. gültig), daneben QR-Code zum Scannen
  let uhr = 0;
  async function codeZeigen(knopf, c, link) {
    knopf.disabled = true; knopf.querySelector('span').textContent = 'Einen Moment …';
    let d;
    try {
      const r = await fetch(`${SERVER}/r/${c.raum}/code`, { method: 'POST', headers: { Authorization: 'Bearer ' + c.tok, 'Content-Type': 'application/json' }, body: JSON.stringify({ salz: c.salz }) });
      if (!r.ok) throw 0; d = await r.json(); if (!/^[A-Z0-9]{6}$/.test(d.code)) throw 0; // kommt vom Server, wird unten angezeigt
    } catch { knopf.disabled = false; knopf.querySelector('span').textContent = navigator.onLine ? 'Nochmal versuchen' : 'Offline'; return; }
    const zeile = knopf.closest('.lsy-koppeln'), bis = Date.now() + d.gueltig;
    zeile.innerHTML = `<div class="lsy-qr"></div><div class="lps-text"><b>Weiteres Gerät verbinden</b><div class="lsy-code">${d.code.slice(0, 3)}<i></i>${d.code.slice(3)}</div><small data-lsy-rest></small></div>`;
    qr(zeile.querySelector('.lsy-qr'), link);
    const rest = zeile.querySelector('[data-lsy-rest]');
    clearInterval(uhr);
    const tick = () => {
      if (!rest.isConnected) { clearInterval(uhr); return; }
      const s = Math.max(0, Math.round((bis - Date.now()) / 1000));
      rest.textContent = s ? `Dort „Mit Code verbinden“ · noch ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : 'Abgelaufen';
      if (!s) { clearInterval(uhr); zeile.querySelector('.lsy-code').classList.add('alt'); }
    };
    tick(); uhr = setInterval(tick, 1000);
  }
  const koppelLink = (c) => (window.LernplattformFachwahl?.adresse?.() || location.origin + location.pathname.replace(/index\.html$/, '')).replace(/[^/]+\/$/, FACH + '/') + LINK + c.raum + '.' + c.salz;
  async function kopieren(t) {
    try { await navigator.clipboard.writeText(t); }
    catch { const ta = document.createElement('textarea'); ta.value = t; ta.style.cssText = 'position:fixed;opacity:0'; document.body.append(ta); ta.select(); try { document.execCommand('copy'); } catch { /* egal */ } ta.remove(); }
  }
  let qrLaden = null;
  async function qr(el, text) {
    if (!el) return;
    if (typeof qrcode !== 'function') await (qrLaden ||= new Promise((ok) => { const s = document.createElement('script'); s.src = new URL('../grundschule/js/blatt/qrcode-lib.js', CSS_URL).href; s.onload = s.onerror = ok; document.head.append(s); }));
    try {
      const q = qrcode(0, 'L'); q.addData(text, 'Byte'); q.make();
      const n = q.getModuleCount(); let d = '';
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`;
      el.innerHTML = `<svg viewBox="-2 -2 ${n + 4} ${n + 4}" shape-rendering="crispEdges"><rect x="-2" y="-2" width="${n + 4}" height="${n + 4}" fill="#fff"/><path d="${d}" fill="#111"/></svg>`;
    } catch { el.remove(); }
  }

  // Erstes Gerät: Passwort festlegen, Raum anlegen, Stand hochladen
  function einrichten() {
    const box = rahmen(`${kopfZeile('Synchronisieren')}
      <div class="lps-zeile"><div class="lps-text"><b>Grundschule auf allen deinen Geräten</b><small>Arbeitsblätter, Planungen, Klassen, Zettel, Notizen, Einstellungen · automatisch · verschlüsselt</small></div></div>
      ${I().pwFeld('Sync-Passwort (mind. 8 Zeichen)', true)}
      <p class="lps-fehler" hidden></p>
      <div class="lps-knoepfe lps-ende"><button class="lps-k" data-lsy="zurueck"><span>Zurück</span></button><button class="lps-k lps-p" data-lsy="los" disabled>${IC.wolke}<span>Einrichten</span></button></div>
      <div class="lps-zeile lsy-anders"><div class="lps-text"><b>Schon auf einem anderen Gerät an?</b><small>Dort „Code anzeigen“ antippen</small></div>
        <div class="lps-knoepfe"><button class="lps-k" data-lsy="verbinden"><span>Mit Code verbinden</span></button></div></div>`);
    if (!box) return;
    const ein = I().augeBinden(box), los = box.querySelector('[data-lsy="los"]'), fehler = box.querySelector('.lps-fehler');
    ein.oninput = () => { los.disabled = ein.value.length < 8; };
    box.querySelector('[data-lsy="zurueck"]').onclick = () => I().zeichnen();
    box.querySelector('[data-lsy="verbinden"]').onclick = () => verbinden('');
    const start = async () => {
      if (ein.value.length < 8) return;
      los.disabled = true; los.querySelector('span').textContent = 'Wird eingerichtet …'; fehler.hidden = true;
      try {
        const raum = b64u(crypto.getRandomValues(new Uint8Array(18))), salz = b64u(crypto.getRandomValues(new Uint8Array(16)));
        const { schl, tok } = await ableiten(ein.value, vonB64u(salz));
        const r = await fetch(`${SERVER}/r/${raum}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ tok: hexOf(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(tok)))) }) });
        if (r.status !== 201) throw new Error('Server ' + r.status);
        lsSet(K, JSON.stringify({ raum, salz, schl, tok, rev: 0 })); lsSet(KB, '{}'); lsSet(KO, '1');
        await sync('einrichten', { darfNeuLaden: true });
        if (zustand !== 'ok') throw new Error('Hochladen');
        ansicht();
      } catch (x) {
        lsSet(K, null);
        fehler.hidden = false; fehler.textContent = navigator.onLine ? 'Einrichten hat nicht geklappt – bitte noch einmal versuchen.' : 'Keine Internetverbindung.';
        los.disabled = false; los.querySelector('span').textContent = 'Einrichten';
      }
    };
    los.onclick = start; ein.onkeydown = (e) => { if (e.key === 'Enter') start(); };
    I().fokus(ein);
  }

  // Weiteres Gerät: Kopplungs-Link (aus der Adresse oder eingefügt) + Passwort
  function verbinden(code) {
    const box = rahmen(`${kopfZeile('Gerät verbinden')}
      <div class="lps-zeile"><div class="lps-text"><b>Grundschule synchronisieren</b><small>Daten dieses Geräts werden mit den anderen zusammengeführt</small></div></div>
      ${code ? '' : '<div class="lps-pw lsy-link"><input type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="400" placeholder="Code vom anderen Gerät"></div>'}
      ${I().pwFeld('Sync-Passwort', false)}
      <p class="lps-fehler" hidden></p>
      <div class="lps-knoepfe lps-ende"><button class="lps-k" data-lsy="zu"><span>Abbrechen</span></button><button class="lps-k lps-p" data-lsy="ok">${I().IK2.ok}<span>Verbinden</span></button></div>`);
    if (!box) return;
    const ein = I().augeBinden(box), ok = box.querySelector('[data-lsy="ok"]'), fehler = box.querySelector('.lps-fehler'), linkFeld = box.querySelector('.lsy-link input');
    if (linkFeld) linkFeld.oninput = () => { const v = linkFeld.value; if (!v.includes('#')) { const z = v.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6); const t = z.length > 3 ? z.slice(0, 3) + ' ' + z.slice(3) : z; if (t !== v) linkFeld.value = t; } };
    const fehl = (t) => { fehler.hidden = false; fehler.textContent = t; ok.disabled = false; ok.querySelector('span').textContent = 'Verbinden'; };
    const los = async () => {
      const eingabe = (linkFeld?.value || '').trim(), kurz = eingabe.toUpperCase().replace(/[^A-Z0-9]/g, '');
      if (!code && !eingabe) { linkFeld.focus(); return; }
      if (!ein.value) { ein.focus(); return; }
      ok.disabled = true; ok.querySelector('span').textContent = 'Wird verbunden …'; fehler.hidden = true;
      let m = (code || eingabe.split(LINK)[1] || '').trim().match(/^([A-Za-z0-9_-]{16,64})\.([A-Za-z0-9_-]{16,32})$/);
      if (!m && kurz.length === 6) {
        try {
          const r = await fetch(`${SERVER}/k/${kurz}`, { cache: 'no-store' });
          if (r.status === 429) { fehl('Zu viele Versuche – bitte kurz warten.'); return; }
          if (r.ok) { const d = await r.json(); m = [0, d.raum, d.salz]; }
        } catch { fehl(navigator.onLine ? 'Server nicht erreichbar.' : 'Keine Internetverbindung.'); return; }
      }
      if (!m) { fehl('Der Code stimmt nicht oder ist abgelaufen.'); return; }
      try {
        const { schl, tok } = await ableiten(ein.value, vonB64u(m[2]));
        const c = { raum: m[1], salz: m[2], schl, tok, rev: -1 };
        await holen(c, -2); // prüft das Passwort
        lsSet(K, JSON.stringify(c)); lsSet(KB, '{}'); lsSet(KO, '1');
        await sync('beitreten', { darfNeuLaden: true, beitreten: true });
        if (zustand === 'ok') ansicht(); else fehl('Abgleich hat nicht geklappt – bitte noch einmal versuchen.');
      } catch (x) {
        fehl(x?.code === 401 ? 'Das Passwort stimmt nicht.' : x?.code === 404 ? 'Diese Synchronisierung gibt es nicht mehr.' : navigator.onLine ? 'Server nicht erreichbar.' : 'Keine Internetverbindung.');
      }
    };
    ok.onclick = los; ein.onkeydown = (e) => { if (e.key === 'Enter') los(); };
    box.querySelector('[data-lsy="zu"]').onclick = () => { if (code && !an()) window.LernplattformSicherung.schliessen(); else I().zeichnen(); };
    I().fokus(linkFeld || ein);
  }

  /* ---------- Start ---------- */
  let empfang = '';
  if (location.hash.startsWith(LINK)) { empfang = location.hash.slice(LINK.length); history.replaceState(history.state, '', location.pathname + location.search); }
  function start() {
    if (empfang) { setTimeout(() => { window.LernplattformSicherung?.oeffnen({ akzent: 'var(--akzent)', flaeche: 'var(--flaeche)' }); setTimeout(() => verbinden(empfang), 30); }, 400); return; }
    try { if (sessionStorage.getItem(K + '.neu')) { sessionStorage.removeItem(K + '.neu'); setTimeout(() => kurz('Von einem anderen Gerät aktualisiert'), 600); } } catch { /* egal */ }
    if (!an()) return;
    setTimeout(() => sync('start'), 1200);
    setInterval(() => { if (document.visibilityState === 'visible') sync('abfrage'); }, ABFRAGE);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') { if (lsGet(KO) === '1') sync('weg', { darfNeuLaden: false }); aktiv = false; }
      else sync('zurueck', { darfNeuLaden: !aktiv });
    });
    addEventListener('online', () => sync('online'));
  }
  if (document.readyState === 'complete') start(); else addEventListener('load', start);
  // Link geöffnet, während die App schon offen ist
  addEventListener('hashchange', () => { if (!location.hash.startsWith(LINK)) return; const c = location.hash.slice(LINK.length); history.replaceState(history.state, '', location.pathname + location.search); window.LernplattformSicherung?.oeffnen({ akzent: 'var(--akzent)', flaeche: 'var(--flaeche)' }); setTimeout(() => verbinden(c), 30); });

  window.LernplattformSync = { zeile, binden, ansicht, sync, an, vorLaden, nachLaden, weiter, abgleichen, hash };
})();
