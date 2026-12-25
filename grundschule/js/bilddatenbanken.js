/* Alle Sammlungen der Mediathek (js/mediathek.js) als Bilderliste für den Bildbrowser (js/bildbrowser.js):
   ein Ordner „Datenbanken“ mit einem Unterordner je Sammlung und eine Suche über alle zusammen.
   Eine Sammlung nimmt teil, sobald sie bei Mediathek.anmelden dazu angibt:
     fotos: async () => ({ gruppen: [[id, Name]], bilder: [Bild], hinweis? })   alle fest ausgesuchten Bilder
     live: async q => [Bild]                                                    freiwillig: Treffer aus dem Netz, nur bei der Suche
     mehr: { id, text }                                                         freiwillig: Knopf im Ordner, öffnet das Fenster der Sammlung (id wie bei Fremdbild.anmelden)
     eigen: true                                                                freiwillig: steht als eigener Ordner neben den „Datenbanken“ (Meine Fotos, js/meinefotos.js)
     Bild = { titel, kopf: Überschrift („Reh“), kurz: Unterschrift darunter („Abdruck“), g: [Gruppen], auch: weitere Suchwörter, klein, gross, fremd: () => Bild für js/fremdbild.js },
            freiwillig: src (feste Adresse ohne Zugang, sonst klein), f: { Filter: Wert oder [Werte] } zu sieb, ganz (nicht beschneiden), warnung („giftig“), app (Pfad, wenn dasselbe Bild auch in der App liegt)
   Beschreibung: plan/MEDIATHEK.md */
window.Bilddatenbanken = (() => {
"use strict";
const IC = '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="7.5" ry="2.8"/><path d="M4.5 6v12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/></svg>';
const worte = s => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ß/g, "ss").replace(/-/g, "").split(/[^a-z0-9]+/).filter(Boolean);
/* „Frösche“ findet Grasfrosch, „Eichen“ findet Stieleiche */
const formen = w => [...new Set([...["en", "n", "e", "s"].filter(x => w.endsWith(x) && w.length - x.length >= 4).map(x => w.slice(0, -x.length))])];
/* zufällig enthaltene Wörter: die Eiche in der Blindschleiche, die Eule in der Holzkeule */
const ZUFALL = { eiche: /schleiche/, eule: /[kb]eule/, hase: /phase/, erle: /[pk]erle/, linde: /blinde/, ente: /[mr]ente/ };
const mitten = (x, w) => w.length > 3 && x.includes(w) && !ZUFALL[w]?.test(x);
/* kurze Wörter nur am Wortanfang: „Eis“ soll nicht jede Meise bringen */
const drin = (l, w) => l.some(x => x.startsWith(w) || mitten(x, w)) || formen(w).some(f => l.some(x => x.endsWith(f)));
const rang = (b, q) => {
  const k = worte(b.kopf), name = k.join(""), ganz = q.join("");
  return name === ganz || worte(b.k.name).join("") === ganz ? 0 : q.every(w => k.includes(w) || worte(b.kurz + " " + b.auch).includes(w)) ? 1 : formen(ganz).includes(name) || q.every(w => k.some(x => mitten(x, w) && x.endsWith(w))) ? 2 : q.every(w => drin(k, w)) ? 3 : 4;
};
const passt = (b, q) => { b.w ||= worte([b.titel, b.kopf, b.kurz, b.auch, b.k?.pfad[1]?.name].join(" ")); return q.every(w => drin(b.w, w)); };
/* bestes zuerst, bei gleichem Rang reihum von jeder Art eins */
function ordnen(l, q) {
  const n = new Map(), platz = b => { const s = b.k.id + b.kopf, i = n.get(s) || 0; n.set(s, i + 1); return i; };
  return l.map((b, i) => [rang(b, q), platz(b), i, b]).sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]).map(x => x[3]);
}

/* ---------- Ordner ---------- */
/* Standbilder aus Filmen zuletzt, hier geht es um Fotos */
const quellen = () => (window.Mediathek?.quellen() || []).filter(s => s.fotos || s.live).sort((a, b) => (a.id === "filme") - (b.id === "filme"));
function knoten(id, name, eltern, bilder, dazu) {
  const k = { id, name, eltern, link: "", kinder: [], bilder, n: bilder.length, db: true, ...dazu };
  k.pfad = eltern ? [...eltern.pfad, k] : [k];
  /* Vorschau auf der Kachel: vier verschiedene Arten */
  const g = new Set(); k.vorne = bilder.filter(b => !g.has(b.kopf) && g.add(b.kopf)).slice(0, 4);
  return k;
}
const offen = s => s.mehr && window.Fremdbild.sammlungen().find(x => x.id === s.mehr.id);
async function laden(nur) {   // nur: id eines einzelnen Ordners
  const l = (await Promise.all(quellen().filter(s => s.fotos && (!nur || nur === "db-" + s.id)).map(async s => { try { return [s, await s.fotos()]; } catch (e) { console.warn(s.id, e); return null; } }))).filter(x => x?.[1].bilder.length);
  if (!l.length) return null;
  const oben = knoten("db", "Datenbanken", null, [], { icon: IC });
  for (const [s, d] of l) {
    const k = knoten("db-" + s.id, s.name, oben, d.bilder, { hinweis: d.hinweis, ...(s.eigen ? { eigen: true, icon: s.ic, sieb: d.sieb, trennen: s.trennen } : {}), mehr: offen(s) && { text: s.mehr.text, waehlen: offen(s).waehlen } });
    d.bilder.forEach(b => { b.k = k; b.ug = b.kopf; b.src ||= b.klein; });
    k.kinder = (d.gruppen || []).map(([id, name]) => knoten(k.id + "-" + id, name, k, d.bilder.filter(b => b.g?.includes(id)), { hinweis: d.hinweis })).filter(x => x.n);
    oben.kinder.push(k);
  }
  /* eigene Fotos: kein Unterordner, dafür Filter (sieb: [{ id, name, sort }]) */
  oben.eigene = oben.kinder.filter(k => k.eigen);
  oben.eigene.forEach(k => { k.eltern = null; k.pfad = [k]; k.kinder = []; });
  oben.kinder = oben.kinder.filter(k => !k.eigen);
  oben.n = oben.kinder.reduce((n, k) => n + k.n, 0); oben.vorne = oben.kinder.slice(0, 4).map(k => k.vorne[0]);
  return oben;
}

/* ---------- Suche ---------- */
const suche = (oben, text) => { const q = worte(text); return !oben || !q.length ? [] : ordnen([...oben.eigene, ...oben.kinder].flatMap(k => k.bilder).filter(b => passt(b, q)), q); };
/* Treffer aus dem Netz: melde(liste) nach jeder Sammlung, die antwortet */
function live(text, melde) {
  const q = worte(text); if (q.join("").length < 3 || navigator.onLine === false) return Promise.resolve();
  return Promise.all(quellen().filter(s => s.live).map(async s => {
    const k = { id: "db-" + s.id, name: s.name, pfad: [{ id: "", name: s.name }] };
    try { const l = await s.live(text); l.forEach(b => { b.k = k; b.ug = b.kopf; b.src = b.klein; }); if (l.length) melde(ordnen(l, q)); } catch (e) { console.warn(s.id, e); }
  }));
}
/* fremde Sammlungen, die nur ein eigenes Fenster haben */
const rest = () => { const mit = new Set(quellen().filter(s => s.fotos).map(s => s.mehr?.id)); return window.Fremdbild.sammlungen().filter(s => !mit.has(s.id) && !s.drin?.()); };
return { laden, suche, live, sortiere: (l, text) => ordnen(l, worte(text)), rest, IC };
})();
