/* Sammlungen: fertiges Material in der Bausteinliste – immer beim Fach und Bereich, nie nach Quelle (Regeln: plan/ORDNUNG_BAUSTEINE.md).
   Eine Sammlung ist EINE Zeile im Bereich („Textaufgaben“, „Kopiervorlagen“); der Inhalt wird im Pop-up gewählt.
   So bleibt die Liste gleich lang, egal wie viel Material dazukommt.
   AB.bibExtra(fach)  → [{ bereich, kl, neu, zeilen: [{ art: "blatt", e } | { art: "sammlung", id }] }]
   AB.sammlung(id)    → { id, name, bereich, kl, quelle, n, themen, such, ansichten: [{ name, gruppen: [{ name, kl, items }] }] }
   item: { id, name, sub, tag, typ, d, such, r (Seitenverhältnis bei Materialblättern) } */
(() => {
"use strict";
const ohneSeite = t => AB.ohneSeite ? AB.ohneSeite(t) : t;
const seiteVon = t => +(String(t).match(/^S\.\s*(\d+)/) || [])[1] || 0;
/* „Sportwagen (Kapitänsaufgabe)“ → Name + Marke */
const marke = n => { const m = String(n).match(/^(.*?)\s*\(([^)]+)\)$/); return m ? [m[1], m[2]] : [n, ""]; };
const matItem = (e, i) => { const s = e.seiten[i], einzeln = e.seiten.length === 1;
  return { id: s.id, q: AB.quelleVonMaterial?.(e), name: einzeln ? e.name : e.name === s.label ? s.label : e.name + ": " + s.label, sub: s.sub || "", typ: "material", d: { blatt: e.key, seite: i, seiteVon: e.key }, r: s.r,
    such: (e.name + " " + s.label + " " + (s.sub || "")).toLowerCase() }; };

/* ---------- Textaufgaben (Duden, Kl. 4): Kapitel → Bereich in Mathe ---------- */
const TA = [
  { id: "ta:groessen", bereich: "Größen und Messen", kap: ["Geld", "Längen", "Gewichte", "Rauminhalte", "Zeit", "Vermischte Aufgaben"] },
  { id: "ta:sachrechnen", bereich: "Sachrechnen", kap: ["Zahlenrätsel und Anzahlen", "Lösungshilfen", "Abschlusstest"] },
];
const KURZ = { "Vermischte Aufgaben": "Vermischtes", "Zahlenrätsel und Anzahlen": "Zahlenrätsel und Anzahlen" };
function taSammlung(def) {
  const seiten = (AB.materialEintraege?.() || []).filter(e => e.ort?.ta);
  const wissenSeite = t => { for (const e of seiten) if (e.name === t || e.name.startsWith(t)) { const m = (AB.MATERIAL || []).find(x => x[0] === e.key); if (m) return seiteVon(m[2]); } return 0; };
  const einzeln = [], ganz = [];
  for (const kap of def.kap) {
    const items = [];
    (AB.TA_WISSEN || []).filter(w => w[1] === kap).forEach(w => items.push({ s: wissenSeite(w[2]), o: 0, id: "w:" + w[0], name: w[2], tag: "Wissen", typ: "wissen", d: { karte: w[0] }, such: ("wissen " + w[2] + " " + w[3]).toLowerCase() }));
    (AB.TEXTAUFGABEN || []).filter(t => t[1] === kap).forEach((t, i) => { const [n, mk] = marke(ohneSeite(t[2]));
      items.push({ s: seiteVon(t[2]) || 900 + i, o: 1, id: "a:" + t[0], name: n.replace(/^Abschlusstest (\d+): /, "$1 · "), tag: mk, typ: "textaufgabe", d: { aufgabe: t[0] }, such: (t[2] + " " + t[3]).toLowerCase() }); });
    (AB.TA_FIT || []).filter(f => f[1] === kap).forEach(f => items.push({ s: 999, o: 2, id: "f:" + f[0], name: "Bist du fit?", tag: "Test", typ: "fit", d: { test: f[0] }, such: ("bist du fit test " + f[2] + " " + f[3]).toLowerCase() }));
    items.sort((a, b) => a.s - b.s || a.o - b.o);
    const name = KURZ[kap] || kap;
    einzeln.push({ name, kl: "4", items: items.filter(x => !AB.bausteinAus?.(x.typ)) });
    const gs = seiten.filter(e => e.ort.ta === kap).flatMap(e => e.seiten.map((_, i) => matItem(e, i)));
    const ls = seiten.filter(e => e.ort.ta === "Lösungen").flatMap(e => e.seiten.map((_, i) => matItem(e, i))).filter(x => (AB.materialLoes?.(x.id) || []).includes(kap)).map(x => ({ ...x, name: "Lösungen: " + x.name, tag: "Lösung" }));
    ganz.push({ name, kl: "4", items: AB.bausteinAus?.("material") ? [] : [...gs, ...ls] });
  }
  const ansichten = [{ name: "Einzeln", gruppen: einzeln.filter(g => g.items.length) }, { name: "Ganze Seiten", gruppen: ganz.filter(g => g.items.length) }].filter(a => a.gruppen.length);
  if (!ansichten.length) return null;
  const n = einzeln.reduce((a, g) => a + g.items.filter(x => x.typ === "textaufgabe").length, 0) || ansichten[0].gruppen.reduce((a, g) => a + g.items.length, 0);
  return { id: def.id, q: "dta", name: "Textaufgaben", fach: "mathe", bereich: def.bereich, kl: "4", quelle: "Duden", n, themen: def.kap.map(k => KURZ[k] || k).join(", "), ansichten };
}

/* ---------- Kopiervorlagen: Materialblätter mit thema, je Fach und Bereich gesammelt ---------- */
function kvGruppen() {
  const g = new Map(); // "fach/bereich" → Einträge
  if (AB.bausteinAus?.("material")) return g;
  for (const e of AB.materialEintraege?.() || []) { const o = e.ort; if (!o || o.ta || !o.thema || AB.materialAus?.(e)) continue; const k = o.fach + "/" + o.bereich; if (!g.has(k)) g.set(k, []); g.get(k).push(e); }
  return g;
}
function kvSammlung(id) {
  const es = kvGruppen().get(id.slice(3)); if (!es || es.length < 2) return null;
  const th = new Map(); es.forEach(e => { const t = e.ort.thema; if (!th.has(t)) th.set(t, { name: t, kl: e.ort.kl || "", items: [] }); e.seiten.forEach((_, i) => th.get(t).items.push(matItem(e, i))); });
  const gruppen = [...th.values()], kls = [...new Set(gruppen.map(x => x.kl).filter(Boolean))].sort(), qu = [...new Set(es.map(e => e.ort.quelle).filter(Boolean))];
  return { id, name: "Kopiervorlagen", fach: es[0].ort.fach, bereich: es[0].ort.bereich, kl: kls.length > 1 ? kls[0] + "–" + kls[kls.length - 1] : kls[0] || "", quelle: qu.length === 1 ? qu[0] : "",
    n: gruppen.reduce((a, x) => a + x.items.length, 0), themen: gruppen.map(x => x.name).join(", "), ansichten: [{ name: "", gruppen }] };
}

/* ---------- Arbeitsblätter (Duden Basiswissen Deutsch): fertige Blätter aus mehreren Bausteinen, je Bereich ---------- */
const KL_REIHE = ["1/2", "1", "2", "2/3", "3", "4", "2–4"];
const klSort = l => [...new Set(l.filter(Boolean))].sort((a, b) => KL_REIHE.indexOf(a) - KL_REIHE.indexOf(b));
/* Mathe: Duden „150 Rechenübungen“ (AB.DRE) */
const abBlaetter = (fach, bereich) => (fach === "bewertung" ? (bereich === "Tests" ? AB.BWGS_TESTS || [] : []) : fach === "material" ? (AB.BWGS_KLASSE || []).filter(x => x.bereich === bereich) : fach === "mathe" ? (AB.DRE || []).filter(x => x.bereich === bereich) : fach !== "deutsch" ? [] : (AB.BWGS || []).filter(x => x.bereich === bereich))
  .filter(x => !AB.quelleAus?.(x.q || "bwgs")).map(x => ({ ...x, aufgaben: x.aufgaben.filter(a => !AB.bausteinAus?.(a.typ)) })).filter(x => x.aufgaben.length);
function abSammlung(id) {
  const [fach, bereich] = id.slice(3).split("/"), bl = abBlaetter(fach, bereich), rg = fach === "deutsch" ? AB.regelnIn?.(bereich) || [] : [], fb = fach === "deutsch" && bereich === "Sprache untersuchen" ? AB.fachbegriffItems?.() || [] : [], ub = fach === "deutsch" && bereich === "Sprache untersuchen" ? AB.uebersichten?.() || [] : [];
  const mrg = fach === "mathe" ? AB.mregelnIn?.(bereich) || [] : [];
  if (fach === "mathe") return mSammlung(id, bereich, bl, mrg);
  const ka = fach === "deutsch" && !AB.bausteinAus?.("kurzaufgaben") ? AB.kurzaufgabenGruppen?.(bereich) || [] : [], nKa = ka.reduce((n, g) => n + g.items.length, 0);
  if (!bl.length && !rg.length && !fb.length && !ub.length && !nKa) return null;
  const grNamen = [...new Set(bl.map(x => x.gruppe))];
  const suchA = a => (a.name + " " + (a.d.anw || "") + " " + JSON.stringify(a.d).replace(/[{}"\[\]:,]+/g, " ")).toLowerCase();
  const blatt = x => ({ id: "b" + x.nr, q: x.q || "bwgs", name: x.titel, sub: x.aufgaben.length === 1 ? "1 Aufgabe" : x.aufgaben.length + " Aufgaben", kl: x.klasse, tag: x.test ? "Test" : "",
    typ: x.aufgaben[0].typ, d: x.aufgaben[0].d, bs: x.aufgaben.map(a => ({ typ: a.typ, d: a.d })), titel: x.titel,
    such: (x.titel + " " + x.gruppe + " " + x.aufgaben.map(suchA).join(" ")).toLowerCase() });
  const einzeln = x => x.aufgaben.map((a, i) => ({ id: "a" + x.nr + "." + i, q: x.q || "bwgs", name: a.name, sub: x.titel, kl: x.klasse, tag: x.test ? "Test" : "", typ: a.typ, d: a.d, such: (suchA(a) + " " + x.titel).toLowerCase() }));
  const gruppen = f => grNamen.map(g => ({ name: g, items: bl.filter(x => x.gruppe === g).flatMap(f) }));
  const kls = klSort(bl.map(x => x.klasse)), nRg = rg.length + fb.length + ub.length / 2;
  return { id, name: fach === "bewertung" ? "Tests" : fach === "material" ? "Lernen planen" : "Arbeitsblätter", fach, bereich, kl: kls.length > 1 ? kls[0] + "–" + kls[kls.length - 1] : kls[0] || "", quelle: "Duden", n: bl.length + nRg + nKa,
    themen: [...grNamen, ...(nKa ? ["Kurzaufgaben"] : [])].join(", "), blaetter: true,
    ansichten: [...(bl.length ? [{ name: "Blätter", gruppen: gruppen(x => [blatt(x)]) }, { name: "Einzelne Aufgaben", gruppen: gruppen(einzeln) }] : []),
      ...(nKa ? [{ name: "Kurzaufgaben", sterne: true, gruppen: ka }] : []),
      ...(rg.length || ub.length ? [{ name: "Regeln und Übersichten", gruppen: (!rg.length ? [] : [...new Set(rg.map(r => r.gruppe))].map(g => ({ name: g, items: rg.filter(r => r.gruppe === g).map(r => ({ id: "r:" + r.id, q: r.q, name: r.titel, tag: "Regel", typ: "regel", d: { regel: r.id },
        such: ("regel merke merkkasten " + r.titel + " " + r.text + " " + AB.ohneWortartMarken(r.bsp) + " " + g).toLowerCase() })) })).concat(fb.length ? [{ name: "Fachbegriffe", items: fb }] : [])).concat(ub.length ? [{ name: "Übersichten", items: ub }] : []) }] : [])] };
}

/* Mathe: Blätter = Buchseite (Merkkasten + Übungen); Einzelne Aufgaben = die Übungen; Regeln = die Merkkästen */
function mSammlung(id, bereich, bl, mrg) {
  if (!bl.length && !mrg.length) return null;
  const grNamen = [...new Set([...bl.map(x => x.gruppe), ...mrg.map(r => r.gruppe)])];
  const suchA = a => (a.name + " " + (a.d.anw || "") + " " + JSON.stringify(a.d).replace(/[{}"\[\]:,]+/g, " ")).toLowerCase();
  /* Kartenzeile ohne Seitenzahl (die steht nur in der Herkunft auf dem Blatt): „Merkkasten · 2 Aufgaben“ */
  const umfang = auf => { const n = auf.filter(a => a.typ !== "mregel").length, m = auf.some(a => a.typ === "mregel"); return [m ? "Merkkasten" : "", n ? (n === 1 ? "1 Aufgabe" : n + " Aufgaben") : ""].filter(Boolean).join(" · "); };
  const blatt = x => { const auf = x.aufgaben.filter(a => !AB.bausteinAus?.(a.typ)); return auf.length ? { id: "b" + x.nr, q: x.q, name: x.titel, sub: umfang(auf), kl: x.klasse,
    typ: auf[0].typ, d: auf[0].d, bs: auf.map(a => ({ typ: a.typ, d: a.d })), titel: x.titel, such: (x.titel + " " + x.gruppe + " " + auf.map(suchA).join(" ")).toLowerCase() } : null; };
  const einzeln = x => x.aufgaben.filter(a => a.typ !== "mregel" && !AB.bausteinAus?.(a.typ)).map((a, i) => ({ id: "a" + x.nr + "." + i, q: x.q, name: a.name, sub: x.titel, kl: x.klasse, typ: a.typ, d: a.d, such: (suchA(a) + " " + x.titel).toLowerCase() }));
  const regel = r => ({ id: "r:" + r.id, q: r.q, name: r.titel, sub: r.gruppe || "", kl: r.kl, tag: "Regel", typ: "mregel", d: { r: r.id, herkunft: AB.DRE_QUELLE + ", S. " + r.s },
    such: ("regel merke merkkasten " + r.titel + " " + (r.text || "") + " " + r.gruppe).toLowerCase() });
  const gruppen = f => grNamen.map(g => ({ name: g, items: bl.filter(x => x.gruppe === g).flatMap(f).filter(Boolean) }));
  const kls = klSort(bl.map(x => x.klasse));
  return { id, q: "dre", name: "Arbeitsblätter", fach: "mathe", bereich, kl: kls.length > 1 ? kls[0] + "–" + kls[kls.length - 1].replace(/^2–/, "") : kls[0] || "", quelle: "Duden", n: bl.length,
    themen: grNamen.join(", "), blaetter: true,
    ansichten: [...(bl.length ? [{ name: "Blätter", gruppen: gruppen(x => [blatt(x)]) }, { name: "Einzelne Aufgaben", gruppen: gruppen(einzeln) }] : []),
      ...(mrg.length ? [{ name: "Regeln", gruppen: grNamen.map(g => ({ name: g, items: mrg.filter(r => r.gruppe === g).map(regel) })).filter(g => g.items.length) }] : [])].map(a => ({ ...a, gruppen: a.gruppen.filter(g => g.items.length) })).filter(a => a.gruppen.length) };
}

/* ---------- Stationen eines Themas (AB.STATIONEN): eine Zeile, im Pop-up beliebig viele wählen; Nummern laufen automatisch durch ---------- */
const stFrei = () => AB.bausteinAus?.("stationen") || AB.typBuchAus?.("stationen") || !AB.B.stationen ? [] : AB.STATIONEN || [];
/* Themen ohne eigene Themen-Bausteine: Name des Bereichs in der Bausteinliste */
const ST_NAME = { "sachunterricht/luft": "Luft", "sachunterricht/magnetismus": "Magnetismus", "sachunterricht/schwimmen-sinken": "Schwimmen und Sinken", "sachunterricht/wasser": "Wasser" };
function stSammlung(id) {
  const [fach, thema] = id.slice(3).split("/"), l = stFrei().filter(s => s.fach === fach && s.thema === thema).sort((a, b) => a.nr - b.nr), t = (AB.themenBausteine || []).find(x => x.fach === fach && x.thema === thema),
      bereich = t?.themaName || ST_NAME[fach + "/" + thema], gr = [...new Set(l.map(s => s.gruppe || ""))];
  if (!l.length || !bereich) return null;
  return { id, name: "Stationen", fach, bereich, kl: "", quelle: "", n: l.length, themen: gr.length > 1 ? gr.join(", ") : l.map(s => s.name.replace(/^(Der|Die|Das) /, "")).join(", "), stationen: true,
    ansichten: [{ name: "", gruppen: gr.map(g => ({ name: g, items: l.filter(s => (s.gruppe || "") === g).map(s => ({ id: s.id, name: s.name, typ: "stationen", d: { karten: [s.id], nr: 1 }, such: ("station " + s.name + " " + (s.such || "")).toLowerCase() })) })) }] };
}

const cache = new Map();
AB.sammlungLeeren = () => cache.clear();
AB.sammlung = id => {
  if (id === "ta:rechnen") id = "ta:sachrechnen"; // alte Favoriten: „Zahlenrätsel und Anzahlen“ steht seit 16. Dez. 2026 unter Sachrechnen
  if (cache.has(id)) return cache.get(id);
  const c = id.startsWith("ta:") ? (TA.find(x => x.id === id) && !AB.quelleAus?.("dta") ? taSammlung(TA.find(x => x.id === id)) : null) : id.startsWith("kv:") ? kvSammlung(id) : id.startsWith("ab:") ? abSammlung(id) : id.startsWith("st:") ? stSammlung(id) : null;
  if (c) c.such = (c.name + " " + c.themen + " " + c.ansichten.flatMap(a => a.gruppen.flatMap(g => g.items.map(x => x.name + " " + (x.sub || "") + " " + (x.tag || "")))).join(" ")).toLowerCase();
  cache.set(id, c); return c;
};
/* Treffer einer Suche in einer Sammlung (Namen, Unterzeilen, Aufgabentexte) – gezählt in der ersten Ansicht, die etwas findet */
AB.sammlungTreffer = (id, q) => { const c = AB.sammlung(id); if (!c) return 0;
  for (const a of c.ansichten) { const s = new Set(); a.gruppen.forEach(g => g.items.forEach(x => { if ((x.such + " " + g.name.toLowerCase()).includes(q)) s.add(x.id); })); if (s.size) return s.size; }
  return 0; };

/* Zusätzliche Zeilen je Fach für die Bausteinliste */
AB.bibExtra = fach => {
  const ber = new Map();
  const zu = (b, o = {}) => { if (!ber.has(b)) ber.set(b, { bereich: b, kl: o.kl || "", neu: !!o.neu, zeilen: [] }); return ber.get(b); };
  for (const b of [...new Set([...(AB.BWGS || []).map(x => x.bereich), ...(fach === "deutsch" ? Object.values(AB.REGELN || {}).map(r => r.bereich) : [])])]) if (AB.sammlung("ab:" + fach + "/" + b)) zu(b).zeilen.push({ art: "sammlung", id: "ab:" + fach + "/" + b });
  if (fach === "material") for (const b of [...new Set((AB.BWGS_KLASSE || []).map(x => x.bereich))]) if (AB.sammlung("ab:material/" + b)) zu(b).zeilen.push({ art: "sammlung", id: "ab:material/" + b });
  if (fach === "bewertung" && AB.BWGS_TESTS?.length && AB.sammlung("ab:bewertung/Tests")) zu("Tests").zeilen.push({ art: "sammlung", id: "ab:bewertung/Tests" });
  if (fach === "sache") for (const th of [...new Set(stFrei().filter(s => s.fach === "sachunterricht").map(s => s.thema))]) { const c = AB.sammlung("st:sachunterricht/" + th); if (c) zu(c.bereich).zeilen.push({ art: "sammlung", id: c.id }); }
  if (fach === "mathe") for (const t of TA) if (AB.sammlung(t.id)) zu(t.bereich).zeilen.push({ art: "sammlung", id: t.id });
  if (fach === "mathe") for (const b of [...new Set((AB.DRE || []).map(x => x.bereich))]) if (AB.sammlung("ab:mathe/" + b)) zu(b).zeilen.push({ art: "sammlung", id: "ab:mathe/" + b });
  for (const [k, es] of kvGruppen()) { if (!k.startsWith(fach + "/")) continue;
    if (es.length >= 2) zu(es[0].ort.bereich).zeilen.push({ art: "sammlung", id: "kv:" + k }); else zu(es[0].ort.bereich).zeilen.push({ art: "blatt", e: es[0] }); }
  if (!AB.bausteinAus?.("material")) for (const e of AB.materialEintraege?.() || []) { const o = e.ort; if (!o || o.ta || o.thema || o.fach !== fach || AB.materialAus?.(e)) continue; zu(o.bereich, o.neu ? o : {}).zeilen.push({ art: "blatt", e }); }
  /* Klasse → Schulstart: die Symbole der ruhigen Sitzpositionen auch einzeln als Karten (Bild und Wort) */
  if (fach === "material" && AB.bildsaetze?.sitzpositionen && !AB.bausteinAus?.("bildwort") && !AB.bildsatzAus?.("sitzpositionen"))
    zu("Schulstart").zeilen.push({ art: "rec", rec: { typ: "bildwort", name: "Symbolkarten einzeln", kl: "1", ic: "M3 4h8v8H3zM13 4h8v8h-8zM3 14h8v6H3zM13 14h8v6h-8z",
      vor: JSON.stringify({ satz: "sitzpositionen", modus: "karten", kart: "mitwort", n: 6, items: ["brezel", "kugelfisch", "sattel", "liegestuhl", "schluessel", "eiswuerfel"], fest: true, spalten: "2", gr: 70 }),
      such: "symbolkarten symbole ruhige sitzpositionen brezel kugelfisch sattel liegestuhl schlüssel eiswürfel ruhe signal schulstart karten einzeln" } });
  return [...ber.values()];
};
})();
