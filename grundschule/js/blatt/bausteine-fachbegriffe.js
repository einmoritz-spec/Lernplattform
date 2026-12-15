/* Baustein „Fachbegriffe“: lateinische Fachbegriffe der Grammatik mit deutscher Bezeichnung und Beispiel
   Daten: fachbegriffe-daten.js (Duden Grundschulgrammatik S. 136–139, Grundschulwörterbuch S. 256).
   Als Merkblatt oder als Übung (deutsche Bezeichnung bzw. Fachbegriff ergänzen). Erreichbar über die Sammlung
   „Arbeitsblätter · Sprache untersuchen“ → Regeln → Fachbegriffe. */
(() => {
"use strict";
const { baustein } = AB;
const FB = () => (window.FACHBEGRIFFE || []).filter(r => !AB.quelleAus?.(r[4]));
const GR = () => window.FACHBEGRIFFE_GRUPPEN || [];
const ANW = { merk: "", deutsch: "Schreibe die deutsche Bezeichnung dazu.", fach: "Schreibe den Fachbegriff dazu." };
const auswahl = d => FB().filter(r => !d.gruppe || d.gruppe === "alle" || r[3] === d.gruppe);
const mischen = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const DOPPELT = new Set(["Substantiv"]);
const kurz = t => String(t).split("\n")[0].replace(/\s*\(.*\)$/, "");            // für Lösungen: erste Zeile ohne Klammer

function gen(d) {
  if (!d.anw || Object.values(ANW).includes(d.anw)) d.anw = ANW[d.modus || "merk"];
  const l = auswahl(d).filter(r => d.modus === "merk" || (r[1] && !DOPPELT.has(r[0])));   // Übung: keine Begriffe, die einander erklären
  d.liste = d.modus === "merk" ? l.map(r => r[0]) : mischen(l).slice(0, d.n || 8).map(r => r[0]);
}
function zellen(d) {
  const M = new Map(FB().map(r => [r[0], r])), l = (d.liste || []).map(k => M.get(k)).filter(Boolean), bsp = d.beisp !== false;
  const esc = t => String(t).replace(/[\[\]]/g, ""), nm = r => d.modus === "merk" ? window.fachbegriffNamen(r, AB.quelleAus) : { f: r[0], b: r[1] };   // weitere Namen (Eigenschaftswort, Imperfekt …) nur im Merkblatt
  const kopf = ["Fachbegriff", "Deutsche Bezeichnung", ...(bsp ? ["Beispiel"] : [])];
  return [kopf, ...l.map(r => [d.modus === "fach" ? `[${esc(r[0])}]` : esc(nm(r).f), d.modus === "deutsch" ? `[${esc(kurz(r[1]))}]` : esc(nm(r).b), ...(bsp ? [esc(r[2])] : [])])];
}
const tab = d => { const z = zellen(d); return { zellen: z, zl: z.length, sp: z[0].length, kopf: true, zh: d.modus === "merk" ? 0 : 9, align: "links", breiten: "inhalt", linien: "alle", farbe: "gelb", zebra: d.modus === "merk" }; };

baustein("fachbegriffe", {
  name: "Fachbegriffe", kat: "deutsch", nurSammlung: true, such: "fachbegriffe latein grammatik begriffe nomen verb adjektiv kasus tempus",
  ic: "M4 5h16v14H4zM4 10h16M10 5v14",
  neu: () => ({ gruppe: "Wortarten", modus: "merk", beisp: true, n: 8, anw: "" }),
  anw: "",
  gen,
  f: [
    { t: "wahl", k: "gruppe", l: "Begriffe", get o() { return [["alle", "Alle"], ...GR().map(g => [g, g])]; } },
    { t: "wahl", k: "modus", l: "Form", o: [["merk", "Merkblatt"], ["deutsch", "Deutsche Bezeichnung ergänzen"], ["fach", "Fachbegriff ergänzen"]] },
    { t: "zahl", k: "n", l: "Anzahl", min: 3, max: 20, wenn: d => d.modus !== "merk" },
    { t: "an", k: "beisp", l: "Beispiele" },
    { t: "wuerfel", wenn: d => d.modus !== "merk" },
  ],
  render(d, c) {
    if (!d.liste) gen(d);
    const r = AB.B.tabelle.render(tab(d), c);
    return { h: r.h, svg: r.svg, br: r.br };
  },
  word(d, c, W) { if (!d.liste) gen(d); return AB.B.tabelle.word(tab(d), c, W); },
});

/* Einträge für die Sammlung „Sprache untersuchen“ (Ansicht „Regeln“, Gruppe „Fachbegriffe“) */
AB.fachbegriffItems = () => !FB().length ? [] : [
  ...GR().filter(g => FB().some(r => r[3] === g)).map(g => ({ id: "fb:" + g, q: "gsg", name: g, sub: "Fachbegriffe als Merkblatt", tag: "Merkblatt", typ: "fachbegriffe", d: { gruppe: g, modus: "merk", beisp: true },
    such: ("fachbegriffe latein merkblatt " + g + " " + FB().filter(r => r[3] === g).map(r => r[0] + " " + r[1]).join(" ")).toLowerCase() })),
  { id: "fb:ueben-deutsch", q: "gsg", name: "Deutsche Bezeichnung ergänzen", sub: "Übung zu den Fachbegriffen", tag: "Übung", typ: "fachbegriffe", d: { gruppe: "Wortarten", modus: "deutsch", beisp: true, n: 8 }, such: "fachbegriffe übung deutsch ergänzen" },
  { id: "fb:ueben-fach", q: "gsg", name: "Fachbegriff ergänzen", sub: "Übung zu den Fachbegriffen", tag: "Übung", typ: "fachbegriffe", d: { gruppe: "Wortarten", modus: "fach", beisp: true, n: 8 }, such: "fachbegriffe übung latein ergänzen" },
];
})();
