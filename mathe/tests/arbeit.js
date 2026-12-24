// Klassenarbeiten: Zusammenstellung, Code, Musterantworten, Punkte
import { plane, baue, zuCode, ausCode, DAUER, NIVEAU } from '../js/arbeit/zusammenstellen.js';
import { bewerte } from '../js/arbeit/bewertung.js';
import { THEMEN, ladeThema, materialisiere } from '../js/arbeit/bausteine.js';

let fehler = 0, n = 0;
const pruef = (ok, was) => { n++; if (!ok) { fehler++; if (fehler < 12) console.log('✗', was); } };
const fmt = (v) => { v = +v; const k = 1 / v; if (v > 0 && v < 1e-4 && Math.abs(k - Math.round(k)) < 1e-6) return `1/${Math.round(k)}`; return String(Math.abs(v) < 0.01 && v !== 0 ? +v.toPrecision(12) : +v.toFixed(6)).replace('.', ','); };
const muster = (b) => {
  const a = {};
  b.aufgaben.forEach((x, i) => x.teile.forEach((t, j) => {
    const s = t.step;
    a[`${i}:${j}`] = Array.isArray(s._soll) ? Object.fromEntries(s._soll.map((v, k) => [`v${k}`, fmt(v)])) : s._soll;
  }));
  return a;
};
const schlecht = (s) => /NaN|undefined|Infinity/.test(s);

const ids = ['lineare-gleichungssysteme', 'vektoren'];
const kombis = [...ids.map((t) => [t]), ids];
for (const themen of kombis) for (const d of Object.keys(DAUER)) for (const niv of Object.keys(NIVEAU)) for (let seed = 1; seed <= 6; seed++) {
  const k = { themen, d: +d, n: niv, h: 'tr', m: 'arbeit' };
  const a = await plane(k, seed);
  const b = await baue(a);
  const ziel = DAUER[d].pt;
  pruef(b.pt >= ziel * 0.6 && b.pt <= ziel * 1.25, `Punkte ${themen} ${d} min: ${b.pt}`);
  pruef(b.aufgaben.at(-1).typ === 'text' || !b.aufgaben.some((x) => x.typ === 'text'), 'Textaufgabe zuletzt');
  pruef(b.aufgaben[0].typ === 'kurz', 'Teil A zuerst');
  // gleicher Code → gleiche Arbeit
  const c = ausCode(zuCode(a));
  pruef(c && JSON.stringify(c.p) === JSON.stringify(a.p), 'Code-Rundreise');
  const b2 = await baue(c);
  pruef(b2.aufgaben.every((x, i) => x.text === b.aufgaben[i].text && x.teile.every((t, j) => t.step.frage === b.aufgaben[i].teile[j].step.frage)), 'gleicher Code, gleiche Aufgaben');
  // Musterantworten = volle Punkte, leer = 0
  const e = bewerte(b, muster(b));
  pruef(e.p === e.max && e.max === b.pt, `Musterantworten ${themen} ${d}: ${e.p}/${e.max}`);
  pruef(bewerte(b, {}).p === 0, 'leer = 0');
  for (const x of b.aufgaben) {
    pruef(!schlecht(`${x.text}${JSON.stringify(x.tex)}`), `Text ${x.id}`);
    for (const t of x.teile) pruef(!schlecht(`${t.step.frage}${t.step.loesung}${(t.step.tipps || []).join()}`) && t.p > 0, `Teil ${x.id}`);
  }
}

// Nominelle Punkte der eigenen Bausteine stimmen
for (const id of ids) {
  const m = await ladeThema(id);
  for (const bst of m.bausteine) if (bst.pt) for (let s = 1; s <= 30; s++) {
    const e = await materialisiere(bst.id, s * 977);
    pruef(e.pt === bst.pt, `Punkte ${bst.id}: ${e.pt} ≠ ${bst.pt}`);
    pruef(bst.afb.length === undefined || !Array.isArray(bst.afb) || bst.afb.length === e.teile.length, `AFB-Liste ${bst.id}`);
  }
}

// Jeder Baustein: Musterantworten voll, leer null, Texte sauber
for (const id of ids) {
  const m = await ladeThema(id);
  for (const bst of m.bausteine) for (let sd = 1; sd <= 40; sd++) {
    const e = await materialisiere(bst.id, sd * 1013);
    const b = { aufgaben: [e], pt: e.pt };
    const r = bewerte(b, muster(b));
    pruef(r.p === r.max && r.max === e.pt, `Muster ${bst.id} #${sd}: ${r.p}/${r.max}`);
    pruef(bewerte(b, {}).p === 0, `leer ${bst.id}`);
    pruef(!schlecht(`${e.text}${JSON.stringify(e.tex)}${e.teile.map((t) => t.step.frage + t.step.loesung).join()}`), `Text ${bst.id} #${sd}`);
  }
}

// Generische Themen (aus Trainern): erzeugbar, Texte sauber, Code-Rundreise, Muster soweit ableitbar
const musterTeil = (st) => (st._f ? (st._plain ? { t: st._plain } : undefined) : st.eingabe.art === 'felder' && Array.isArray(st._soll) ? Object.fromEntries(st._soll.map((v, k) => [st.eingabe.felder[k].name, fmt(v)])) : st.eingabe.art === 'auswahl' ? st._soll : st.eingabe.art === 'reihen' ? st._soll : undefined);
let generisch = 0;
for (const t of Object.keys(THEMEN).filter((x) => !ids.includes(x))) {
  const m = await ladeThema(t);
  pruef(m.bausteine.length > 0, `Keine Bausteine ${t}`);
  for (const bst of m.bausteine) for (let sd = 1; sd <= 5; sd++) {
    let e;
    try { e = await materialisiere(bst.id, sd * 733); } catch (err) { pruef(false, `${bst.id}: ${err.message}`); continue; }
    generisch++;
    if (bst.pt) pruef(e.pt === bst.pt, `Punkte ${bst.id}: ${e.pt} ≠ ${bst.pt}`);
    pruef(e.pt > 0 && Number.isFinite(e.pt), `Punkte ${bst.id}`);
    pruef(!schlecht(`${e.text}${JSON.stringify(e.tex)}${e.teile.map((x) => x.step.frage + x.step.loesung).join()}`), `Text ${bst.id} #${sd}`);
    const ant = {}; let alle = true;
    e.teile.forEach((x, j) => { const a = musterTeil(x.step); if (a === undefined) alle = false; else ant[`0:${j}`] = a; });
    if (alle) { const r = bewerte({ aufgaben: [e], pt: e.pt }, ant); pruef(r.p === r.max, `Muster ${bst.id} #${sd}: ${r.p}/${r.max}`); }
    pruef(bewerte({ aufgaben: [e], pt: e.pt }, {}).p === 0, `leer ${bst.id}`);
  }
  for (const d of [30, 90]) {
    const a = await plane({ themen: [t], d, n: 'standard', h: 'tr', m: 'arbeit' }, 7);
    const b = await baue(a);
    pruef(b.aufgaben.length > 0 && b.pt > 0, `Plan ${t} ${d}`);
    const c = ausCode(zuCode(a)); const b2 = await baue(c);
    pruef(b2.aufgaben.every((x, i) => x.text === b.aufgaben[i].text), `Code ${t}`);
  }
}
console.log(`Generische Bausteine geprüft: ${generisch}`);

// Teilpunkte bei mehreren Feldern
{
  const e = await materialisiere('lgs:2x2', 4);
  const b = { aufgaben: [e], pt: e.pt };
  const s = e.teile[0].step;
  const r = bewerte(b, { '0:0': { v0: fmt(s._soll[0]), v1: '999' } });
  pruef(r.p > 0 && r.p < r.max, `Teilpunkte: ${r.p}/${r.max}`);
}

// Kurzaufgaben: keine Frage doppelt, Punkte zählen für das richtige Thema, Balkendiagramm bleibt erhalten
{
  for (let sd = 1; sd <= 30; sd++) {
    const e = await materialisiere('K2:natuerliche-zahlen:10', sd * 311);
    const k = e.teile.map((t) => JSON.stringify([t.step.frage, (t.step.eingabe.optionen || []).map((o) => o.text).sort(), (t.step.eingabe.reihen || []).map((r) => r.label)]));
    pruef(new Set(k).size === k.length, `doppelte Kurzaufgabe #${sd}`);
  }
  const gemischt = await materialisiere('K2:brueche+trigonometrie:8', 5);
  const r = bewerte({ aufgaben: [gemischt], pt: gemischt.pt }, {});
  pruef(new Set(r.aufgaben[0].teile.map((t) => t.thema)).size === 2, 'Thema je Kurzaufgabe');
  const balken = await Promise.all([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((sd) => materialisiere('daten-darstellen:diagramme:leicht', sd * 7919)));
  pruef(balken.some((x) => x.balken || /<svg/.test(x.text || '') || x.teile.some((t) => /<svg/.test(t.step.frage || ''))), 'Diagramm fehlt');
  pruef((await materialisiere('quadratische-gleichungen-und-funktionen:quadratische-gleichungen:mittel', 11)).grafik === null, 'Schaubild verrät die Lösung');
}

// Lernstand: verfallene Wiederholungen zählen nicht, Daten aus Links werden gesäubert
{
  const { standDaten, saeubern, tagNr } = await import('../js/lernstand.js');
  const h = tagNr();
  const d = standDaten({ klasse: 10, wdh: { ableiten: { f: h - 30, s: 0, n: 1, st: 'leicht' }, terme: { f: h - 2, s: 0, n: 1, st: 'leicht' } } });
  pruef(!d.w.ableiten && !!d.w.terme, 'verfallene Wiederholung');
  pruef(JSON.stringify(saeubern(d)) === JSON.stringify(d), 'eigener Stand bleibt gleich');
  const x = saeubern({ v: 1, k: '<img>', h: 1, f: { a: ['<b>', 1] }, q: {}, akt: ['<i>'], a: [[1, '<s>', 40, {}, 1, 0]], w: { a: [1, 0, 1, '"><x'] } });
  pruef(!JSON.stringify(x).includes('<'), 'HTML aus dem Link');
}

console.log(fehler ? `Klassenarbeiten: ${fehler} von ${n} Prüfungen fehlgeschlagen` : `Klassenarbeiten: ${n} Prüfungen ✓`);
if (fehler) process.exitCode = 1;
