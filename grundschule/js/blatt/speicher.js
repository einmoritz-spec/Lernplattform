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
const tx = (modus, fn, st = ST) => new Promise((ok, fehl) => { const t = db.transaction(st, modus); const s = t.objectStore(st); const r = fn(s); t.oncomplete = () => ok(r?.result); t.onerror = t.onabort = () => fehl(t.error); });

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
    docs = docs.filter(d => { try { return !!LPPruefen.blattAufbau(d); } catch { return false; } });
    docs.forEach(d => stand.set(d.id, d.geaendert));
    eigene.sort((a, b) => (a.erstellt || 0) - (b.erstellt || 0));
    docs.sort((a, b) => (a.erstellt || 0) - (b.erstellt || 0));
    aktuellId = lsGet("abAktuell", null);
    if (!docs.length) { const d = leer(); docs.push(d); await speichereSofort(d); }
    if (!docs.find(d => d.id === aktuellId)) aktuellId = docs[0].id;
  })();
  return bereit;
}
const warte = new Map();
/* ---------- Vorschau der ersten Seite (für die Startseite): eigene Datenbank „gsp-vorschau“, reiner Zwischenspeicher –
   nicht in Sicherung und Abgleich (gemeinsam/sicherung.js kennt sie nicht), wird jederzeit neu erzeugt.
   Erzeugt wird nach dem Speichern, wenn der Editor ohnehin geladen ist; fehlt eine, erzeugt die Startseite sie im Leerlauf. */
let vdb = null;
const vOeffnen = () => vdb ||= new Promise(ok => { try { const r = indexedDB.open("gsp-vorschau", 1); r.onupgradeneeded = () => r.result.createObjectStore("seite1", { keyPath: "id" }); r.onsuccess = () => ok(r.result); r.onerror = () => ok(null); } catch { ok(null); } });
const vTx = async (modus, fn) => { const v = await vOeffnen(); if (!v) return null; return new Promise(ok => { const t = v.transaction("seite1", modus), r = fn(t.objectStore("seite1")); t.oncomplete = () => ok(r?.result ?? null); t.onerror = t.onabort = () => ok(null); }); };
function vorschauSvg(d) {
  try { const L = AB.layout(d, { loes: false }); return L.seiten.length ? AB.seiteSvg(L, L.seiten[0], d, { id: "sv" + d.id.replace(/\W/g, "") }) : ""; } catch (e) { console.warn(e); return ""; }
}
const vWarte = new Map();
function vorschauBald(d) {
  clearTimeout(vWarte.get(d.id));
  vWarte.set(d.id, setTimeout(() => { vWarte.delete(d.id); const los = () => { if (docs.includes(d)) vorschauMerken(d); }; window.requestIdleCallback ? requestIdleCallback(los, { timeout: 4000 }) : los(); }, 1500));
}
async function vorschauMerken(d) {
  const svg = vorschauSvg(d), v = { id: d.id, k: d.geaendert || 0, svg };
  await vTx("readwrite", s => s.put(v)); return v;
}
/* Schreiben mit Netz: klappt es nicht (Speicher voll), warnt die Speicherwache und versucht es weiter (gemeinsam/zusammen.js) */
async function schreiben(name, st, holen) {
  const los = async () => { const w = holen(); if (w) await tx("readwrite", s => s.put(w), st); return true; };
  try { await los(); window.Speicherwache?.ok(name); return true; } catch { window.Speicherwache?.fehler(name, los); return false; }
}
const stand = new Map(); // Blatt → „geaendert“, wie es dieses Fenster zuletzt gelesen oder geschrieben hat
async function speichereSofort(d) {
  const war = stand.get(d.id);
  if (db) { // in einem anderen Fenster geändert? Dann dessen Fassung in den Papierkorb, bevor sie überschrieben wird
    const da = await tx("readonly", s => s.get(d.id)).catch(() => null);
    if (da && war !== undefined && da.geaendert !== war) await window.Papierkorb?.fassung("blatt", da);
  }
  d.geaendert = Date.now();
  if (!db) return lsSet("abNotfall", docs);
  stand.set(d.id, d.geaendert);
  if (!await schreiben("blatt:" + d.id, ST, () => docs.find(x => x.id === d.id)) && war !== undefined) stand.set(d.id, war);
  if (window.AB?.layout) vorschauBald(d);
}
/* noch wartende Änderungen sofort schreiben (Seite wird verlassen, vor dem Sync) */
function fluss() {
  const ids = [...warte.keys()]; ids.forEach(id => clearTimeout(warte.get(id))); warte.clear();
  return Promise.all(ids.map(id => docs.find(d => d.id === id)).filter(Boolean).map(speichereSofort));
}
addEventListener("pagehide", fluss);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") fluss(); });
function speichere(d) {
  clearTimeout(warte.get(d.id));
  warte.set(d.id, setTimeout(() => { warte.delete(d.id); speichereSofort(d); }, 300));
}
const htmlZuText = h => AB.ausHtml(h);
const aktuell = () => docs.find(d => d.id === aktuellId) || docs[0];

return {
  init, leer, fluss,
  liste: () => docs,
  aktuell,
  holen: id => docs.find(d => d.id === id),
  setze(id) { if (docs.find(d => d.id === id)) { aktuellId = id; lsSet("abAktuell", id); } },
  async neu(doc) { const d = doc || leer(); if (!d.id || docs.some(x => x.id === d.id)) d.id = uid(); d.erstellt = Date.now(); docs.push(d); await speichereSofort(d); this.setze(d.id); return d; },
  speichere,
  /* eigene Vorlagen (art "blatt") und Bausteine (art "baustein") */
  eigene: art => eigene.filter(e => !art || e.art === art),
  async eigenesSpeichern(e) { e.id ||= uid(); e.erstellt ||= Date.now(); eigene = eigene.filter(x => x.id !== e.id).concat(e); if (db) await schreiben("eigen:" + e.id, EIG, () => eigene.find(x => x.id === e.id)); else lsSet("abEigene", eigene); return e; },
  async eigenesLoeschen(id) { eigene = eigene.filter(x => x.id !== id); if (db) await tx("readwrite", s => s.delete(id), EIG).catch(() => {}); else lsSet("abEigene", eigene); },
  /* gelöschtes Blatt zurückholen, mit altem Datum */
  async zurueck(d) {
    if (docs.some(x => x.id === d.id)) return;
    d = LPPruefen.blattAufbau(d);
    docs.push(d); docs.sort((a, b) => (a.erstellt || 0) - (b.erstellt || 0));
    if (db) { if (await schreiben("blatt:" + d.id, ST, () => docs.find(x => x.id === d.id))) stand.set(d.id, d.geaendert); } else lsSet("abNotfall", docs);
  },
  /* Vorschau der ersten Seite: { k: Stand (geaendert), svg } oder null */
  vorschau: id => vTx("readonly", s => s.get(id)),
  /* neu erzeugen (braucht den Blatt-Kern: Portal.blattKern()) */
  vorschauErzeugen: d => window.AB?.layout ? vorschauMerken(d) : Promise.resolve(null),
  async loesche(id) {
    clearTimeout(warte.get(id)); warte.delete(id); stand.delete(id); window.Speicherwache?.ok("blatt:" + id);
    docs = docs.filter(d => d.id !== id);
    vTx("readwrite", s => s.delete(id));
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
