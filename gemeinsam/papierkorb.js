// Papierkorb der Grundschule: Gelöschtes bleibt 30 Tage (Blätter, Vorlagen, Bausteine, Stunden, Einheiten, Klassen, Lerngruppen, Zettel).
// Außerdem landen hier „andere Fassungen“: wurde dasselbe Blatt oder dieselbe Stunde auf zwei Geräten geändert, gilt die neuere – die ältere liegt hier.
// Eigene IndexedDB „gsp-papierkorb“ (synchronisiert mit, siehe FAECHER in sicherung.js; in Links zum Teilen nie dabei).
// Neue Art: in ART eintragen – name, ic, zurueck(daten) → legt den Eintrag wieder an.
(() => {
  'use strict';
  const DB = 'gsp-papierkorb', ST = 'eintraege', TAGE = 30, TAG = 864e5;
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ic = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d.startsWith('<') ? d : `<path d="${d}"/>`}</svg>`;
  const IC = { zurueck: ic('M4 9h10a5.5 5.5 0 0 1 0 11H9M4 9l4.5-4.5M4 9l4.5 4.5'), weg: ic('M6 6l12 12M18 6L6 18'), muell: ic('M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3') };
  const D = {
    blatt: ic('<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h8M9 17h6"/>'), stein: ic('<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'),
    kal: ic('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'), einheit: ic('<path d="M12 3l9 4.5-9 4.5-9-4.5z"/><path d="M3 12l9 4.5 9-4.5M3 16.5l9 4.5 9-4.5"/>'),
    klasse: ic('<circle cx="9" cy="8" r="3.2"/><path d="M3 19c.5-3.4 2.8-5 6-5s5.5 1.6 6 5"/><circle cx="17" cy="9" r="2.4"/><path d="M16.5 14c2.5 0 4 1.3 4.5 4"/>'), zettel: ic('<path d="M5 4h14v10l-6 6H5z"/><path d="M19 14h-6v6"/>'),
  };

  /* ---------- Speicher ---------- */
  let dbP = null;
  const db = () => dbP ||= new Promise((ok, fehl) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(ST, { keyPath: 'id' });
    r.onsuccess = () => { r.result.onversionchange = () => { r.result.close(); dbP = null; }; ok(r.result); };
    r.onerror = () => { dbP = null; fehl(r.error); };
  });
  const tx = async (modus, fn) => { const d = await db(); return new Promise((ok, fehl) => { const t = d.transaction(ST, modus), r = fn(t.objectStore(ST)); t.oncomplete = () => ok(r?.result); t.onerror = t.onabort = () => fehl(t.error); }); };
  const liste = async () => { try { return (await tx('readonly', (s) => s.getAll())).sort((a, b) => b.weg - a.weg); } catch { return []; } };
  const weg = (ids) => tx('readwrite', (s) => { [].concat(ids).forEach((id) => s.delete(id)); });

  /* Liefert die id des Eintrags; true-artig = sicher im Papierkorb */
  async function hinein(art, name, daten, extra = {}) {
    const e = { id: uid(), art, name: String(name || '').trim(), weg: Date.now(), daten: JSON.parse(JSON.stringify(daten)), ...extra };
    const los = async () => { await tx('readwrite', (s) => s.put(e)); return true; };
    try { await los(); } catch { window.Speicherwache?.fehler('papierkorb:' + e.id, los); return null; }
    return e.id;
  }
  /* unterlegene Fassung beim Zusammenführen; je Eintrag und Stunde nur eine */
  const eintragFassung = (art, e) => ({ id: `f-${art}-${e.id}-${Math.floor((+e.geaendert || Date.now()) / 36e5)}`, art, name: nameVon(art, e), weg: Date.now(), fassung: +e.geaendert || Date.now(), daten: { e } });
  const fassung = (art, e) => { const x = eintragFassung(art, JSON.parse(JSON.stringify(e))); if (art === 'zettel' && !(e.t || '').trim()) return Promise.resolve(null); return hinein(art, x.name, x.daten, { id: x.id, fassung: x.fassung }); };
  const klar = (h) => { const d = new DOMParser().parseFromString(String(h || '').replace(/<(br|div|p|li)\b/gi, ' <$1'), 'text/html').body; /* lädt keine Bilder, führt nichts aus */ return d.textContent.replace(/\s+/g, ' ').trim(); };
  const nameVon = (art, e) => art === 'zettel' ? klar(e.t).slice(0, 80) : e.name || e.titel || '';

  /* ---------- Zurückholen ---------- */
  const lsListe = (key, e, neu) => window.Zusammen.aendern(key, [], (l) => { if (l.some((x) => x.id === e.id)) neu(e); l.push(e); return l; });
  const kopie = (feld) => (e) => { e.id = uid(); e[feld] = (e[feld] || 'Ohne Titel') + ' (andere Fassung)'; };
  const ART = {
    blatt: { name: 'Arbeitsblatt', ic: D.blatt, zurueck: async ({ e }) => { await ABSpeicher.init(); if (ABSpeicher.holen(e.id)) kopie('name')(e); await ABSpeicher.zurueck(e); } },
    eigen: { name: 'Eigener Baustein', ic: D.stein, zurueck: async ({ e }) => { await ABSpeicher.init(); if (ABSpeicher.eigene().some((x) => x.id === e.id)) kopie('name')(e); await ABSpeicher.eigenesSpeichern(e); } },
    vorlage: { name: 'Vorlage', ic: D.blatt, zurueck: (d) => ART.eigen.zurueck(d) },
    stunde: { name: 'Stunde', ic: D.kal, zurueck: ({ e }) => {
      const ok = lsListe('gsp.planungen', e, kopie('titel'));
      if (ok && e.einheit) window.Zusammen.aendern('gsp.einheiten', [], (l) => { const x = l.find((y) => y.id === e.einheit); if (x && !(x.stunden ||= []).includes(e.id)) x.stunden.push(e.id); return l; });
      return ok; } },
    einheit: { name: 'Einheit', ic: D.einheit, zurueck: ({ e }) => {
      const ok = lsListe('gsp.einheiten', e, (x) => { kopie('titel')(x); x.stunden = []; });
      if (ok) window.Zusammen.aendern('gsp.planungen', [], (l) => { l.forEach((p) => { if (!p.einheit && (e.stunden || []).includes(p.id)) p.einheit = e.id; }); return l; });
      return ok; } },
    klasse: { name: 'Klasse', ic: D.klasse, zurueck: ({ e }) => window.Zusammen.aendern('gsp.planung.klassen', { aktiv: null, liste: [] }, (d) => { if (!d.liste.some((x) => x.id === e.id)) d.liste.push(e); d.aktiv ||= e.id; return d; }) },
    tafelklasse: { name: 'Klasse im Tafeltool', ic: D.klasse, zurueck: ({ e }) => window.Zusammen.aendern('gsp.klassenwerkzeuge', { aktiv: null, klassen: [], ablauf: { vorlagen: {}, tage: {} }, einst: {} }, (d) => { if (!d.klassen.some((x) => x.id === e.id)) d.klassen.push(e); d.aktiv ||= e.id; return d; }) },
    lerngruppe: { name: 'Lerngruppe', ic: D.klasse, zurueck: ({ e, stunden = [] }) => {
      const ok = lsListe('gsp.lerngruppen', e, kopie('name'));
      if (ok && stunden.length) window.Zusammen.aendern('gsp.planungen', [], (l) => { l.forEach((p) => { if (stunden.includes(p.id) && p.lv && !p.lv.lg) p.lv.lg = e.id; }); return l; });
      return ok; } },
    zettel: { name: 'Zettel', ic: D.zettel, zurueck: ({ e }) => lsListe(e.fest ? 'lernplattform:zettelFest' : 'gsp.zettel', e, (x) => { x.id = uid(); }) },
  };
  async function zurueck(id) {
    const e = (await liste()).find((x) => x.id === id); if (!e || !ART[e.art]) return false;
    if (await ART[e.art].zurueck(JSON.parse(JSON.stringify(e.daten))) === false) return false; // Speicher voll: bleibt im Papierkorb
    await weg(id); return true;
  }
  /* „Rückgängig“ direkt nach dem Löschen hat den Eintrag schon zurückgeholt */
  const vergessen = (p) => Promise.resolve(p).then((id) => id && weg(id)).catch(() => {});

  /* ---------- Fenster ---------- */
  const wann = (t) => { const d = new Date(t), h = new Date(), n = Math.round((new Date(h.getFullYear(), h.getMonth(), h.getDate()) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / TAG); return n <= 0 ? 'heute' : n === 1 ? 'gestern' : `vor ${n} Tagen`; };
  const uhrzeit = (t) => new Date(t).toLocaleString('de-DE', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' });
  async function auf() {
    const ov = document.getElementById('papierkorb'), box = document.getElementById('papierkorbInhalt');
    let geholt = false, frage = false;
    const zeichnen = async () => {
      const l = (await liste()).filter((e) => ART[e.art]);
      box.innerHTML = `<div class="pk-kopf"><h2>Papierkorb</h2>${l.length ? `<button class="pk-leeren${frage ? ' frage' : ''}">${frage ? 'Wirklich leeren?' : 'Leeren'}</button>` : ''}<button class="pk-zu" aria-label="Schließen">${IC.weg}</button></div>
        ${l.length ? `<div class="pk-liste">${l.map((e) => { const rest = Math.max(1, Math.ceil((e.weg + TAGE * TAG - Date.now()) / TAG)); return `<div class="pk-z" data-id="${esc(e.id)}"><i>${ART[e.art].ic}</i>
          <div><b>${esc(e.name || 'Ohne Titel')}</b><small>${esc(ART[e.art].name)} · ${e.fassung ? `andere Fassung vom ${esc(uhrzeit(e.fassung))}` : wann(e.weg)} · noch ${rest} ${rest === 1 ? 'Tag' : 'Tage'}</small></div>
          <button class="pk-holen" data-tip="Zurückholen">${IC.zurueck}<span>Zurückholen</span></button><button class="pk-weg" data-tip="Endgültig löschen" aria-label="Endgültig löschen">${IC.weg}</button></div>`; }).join('')}</div>`
        : `<div class="pk-leer">${IC.muell}<span>Leer</span></div>`}`;
    };
    const zu = () => { ov.hidden = true; };
    box.onclick = async (ev) => {
      const z = ev.target.closest('.pk-z');
      if (ev.target.closest('.pk-zu')) return zu();
      if (ev.target.closest('.pk-leeren')) { if (!frage) { frage = true; setTimeout(() => { if (frage) { frage = false; if (!ov.hidden) zeichnen(); } }, 3500); return zeichnen(); } frage = false; await weg((await liste()).map((e) => e.id)); return zeichnen(); }
      if (z && ev.target.closest('.pk-holen')) { if (await zurueck(z.dataset.id)) geholt = true; return zeichnen(); }
      if (z && ev.target.closest('.pk-weg')) { await weg(z.dataset.id); return zeichnen(); }
    };
    // nach dem Schließen die Seite dahinter neu aufbauen, wenn etwas zurückkam
    const mo = new MutationObserver(() => { if (!ov.hidden) return; mo.disconnect(); if (geholt) dispatchEvent(new Event('papierkorb-geholt')); });
    await zeichnen(); ov.hidden = false; mo.observe(ov, { attributes: true, attributeFilter: ['hidden'] });
  }

  /* nach 30 Tagen endgültig weg */
  addEventListener('load', () => setTimeout(async () => { const alt = (await liste()).filter((e) => e.weg < Date.now() - TAGE * TAG).map((e) => e.id); if (alt.length) weg(alt).catch(() => {}); }, 5000));

  window.Papierkorb = { hinein, fassung, eintragFassung, zurueck, vergessen, liste, weg, auf, klar };
})();
