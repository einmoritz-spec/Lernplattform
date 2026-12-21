/* Arbeitsblatt – Speicher (IndexedDB), immer geladen */
window.ABSpeicher = (() => {
"use strict";
const DB = "gsp-arbeitsblatt", ST = "blaetter", EIG = "eigene";
let db = null, docs = [], eigene = [], aktuellId = null, bereit = null;
const lsGet = (k, d) => { try { const v = localStorage.getItem("gsp." + k); return v == null ? d : JSON.parse(v); } catch { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem("gsp." + k, JSON.stringify(v)); } catch {} };
const uid = () => Math.random().toString(36).slice(2, 10);

function oeffnen() {
  return new Promise((ok, fehl) => {
    const r = indexedDB.open(DB, 2);
    r.onupgradeneeded = () => { for (const n of [ST, EIG]) if (!r.result.objectStoreNames.contains(n)) r.result.createObjectStore(n, { keyPath: "id" }); };
    r.onsuccess = () => ok(r.result); r.onerror = () => fehl(r.error);
  });
}
const tx = (modus, fn, st = ST) => new Promise((ok, fehl) => { const t = db.transaction(st, modus); const s = t.objectStore(st); const r = fn(s); t.oncomplete = () => ok(r?.result); t.onerror = () => fehl(t.error); });

function leer(name = "Arbeitsblatt") {
  return {
    id: uid(), name, erstellt: Date.now(), geaendert: Date.now(),
    s: { titel: name, kopf: { name: true, datum: true, klasse: false, nr: false }, schrift: "grundschrift", groesse: 15, format: "hoch", rand: 14, lin: "2", nummern: true, seitenzahl: true },
    bs: [], frei: [],
  };
}
async function init() {
  if (bereit) return bereit;
  bereit = (async () => {
    try { db = await oeffnen(); docs = await tx("readonly", s => s.getAll()) || []; eigene = await tx("readonly", s => s.getAll(), EIG) || []; }
    catch { db = null; docs = lsGet("abNotfall", []); eigene = lsGet("abEigene", []); }
    eigene.sort((a, b) => (a.erstellt || 0) - (b.erstellt || 0));
    docs.sort((a, b) => (a.erstellt || 0) - (b.erstellt || 0));
    aktuellId = lsGet("abAktuell", null);
    if (!docs.length) { const d = leer(); docs.push(d); await speichereSofort(d); }
    if (!docs.find(d => d.id === aktuellId)) aktuellId = docs[0].id;
  })();
  return bereit;
}
const warte = new Map();
async function speichereSofort(d) {
  d.geaendert = Date.now();
  if (db) await tx("readwrite", s => s.put(d)).catch(() => {});
  else lsSet("abNotfall", docs);
}
function speichere(d) {
  clearTimeout(warte.get(d.id));
  warte.set(d.id, setTimeout(() => { warte.delete(d.id); speichereSofort(d); }, 300));
}
const htmlZuText = h => AB.ausHtml(h);
const aktuell = () => docs.find(d => d.id === aktuellId) || docs[0];

return {
  init, leer,
  liste: () => docs,
  aktuell,
  holen: id => docs.find(d => d.id === id),
  setze(id) { if (docs.find(d => d.id === id)) { aktuellId = id; lsSet("abAktuell", id); } },
  async neu(doc) { const d = doc || leer(); if (!d.id || docs.some(x => x.id === d.id)) d.id = uid(); d.erstellt = Date.now(); docs.push(d); await speichereSofort(d); this.setze(d.id); return d; },
  speichere,
  /* eigene Vorlagen (art "blatt") und Bausteine (art "baustein") */
  eigene: art => eigene.filter(e => !art || e.art === art),
  async eigenesSpeichern(e) { e.id ||= uid(); e.erstellt ||= Date.now(); eigene = eigene.filter(x => x.id !== e.id).concat(e); if (db) await tx("readwrite", s => s.put(e), EIG).catch(() => {}); else lsSet("abEigene", eigene); return e; },
  async eigenesLoeschen(id) { eigene = eigene.filter(x => x.id !== id); if (db) await tx("readwrite", s => s.delete(id), EIG).catch(() => {}); else lsSet("abEigene", eigene); },
  /* gelöschtes Blatt zurückholen, mit altem Datum */
  async zurueck(d) {
    if (docs.some(x => x.id === d.id)) return;
    docs.push(d); docs.sort((a, b) => (a.erstellt || 0) - (b.erstellt || 0));
    if (db) await tx("readwrite", s => s.put(d)).catch(() => {}); else lsSet("abNotfall", docs);
  },
  async loesche(id) {
    docs = docs.filter(d => d.id !== id);
    if (db) await tx("readwrite", s => s.delete(id)).catch(() => {}); else lsSet("abNotfall", docs);
    if (!docs.length) await this.neu();
    if (aktuellId === id) this.setze(docs[docs.length - 1].id);
  },
  aufgabeKeys() { const d = aktuell(); return new Set((d?.bs || []).filter(b => b.typ === "aufgabe" && b.ref).map(b => b.ref)); },
  anzahl() { return aktuell()?.bs.length || 0; },
  aufgabeUmschalten(ref, an, a) {
    const d = aktuell(); if (!d) return;
    d.bs = d.bs.filter(b => !(b.typ === "aufgabe" && b.ref === ref));
    if (an) d.bs.push({ id: uid(), typ: "aufgabe", ref, anw: htmlZuText(a.frage), loesung: htmlZuText(a.loesung), niveau: a.niveau || 0, z: a.z ?? 2, lin: "" });
    speichere(d);
  },
};
})();
