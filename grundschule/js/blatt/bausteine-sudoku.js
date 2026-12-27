/* Arbeitsblatt – Sudoku mit 4 × 4, 6 × 6 oder 9 × 9 Feldern: Zahlen, Formen, Farben, Bilder oder Buchstaben mit Lösungswort.
   Jedes Rätsel hat genau eine Lösung und geht ohne Raten auf. Die drei Stufen unterscheiden sich nicht nur in der Zahl der
   vorgegebenen Felder, sondern darin, was man können muss (Werte in STUFE, Begründung in plan/ORDNUNG_BAUSTEINE.md):
     1  In einer Zeile, einer Spalte oder einem Block fehlt nur noch ein Feld.
     2  Im Block gibt es für ein Zeichen nur noch einen Platz.
     3  Zeile, Spalte und Block zusammen lassen nur ein Zeichen übrig. */
(() => {
"use strict";
const { satz, txt, txtBreite, S, FARBE, PT, r2, mischen, wahl, baustein, raster, symbol } = AB;
const L = FARBE.loes;

/* =====================================================================
   Rätsel: Lösen wie ein Kind, Erzeugen, Zählen
   ===================================================================== */
const BLOCK = { 4: [2, 2], 6: [2, 3], 9: [3, 3] };   // Zeilen, Spalten je Block
const EINHEIT = {};                                   // je Größe: alle Zeilen, Spalten und Blöcke als Listen von Feldern
for (const n of [4, 6, 9]) {
  const [bh, bb] = BLOCK[n], block = i => Math.floor(Math.floor(i / n) / bh) * (n / bb) + Math.floor(i % n / bb), felder = [...Array(n * n).keys()], k = [...Array(n).keys()];
  EINHEIT[n] = { block, reihen: k.flatMap(q => [felder.filter(i => Math.floor(i / n) === q), felder.filter(i => i % n === q)]), bloecke: k.map(q => felder.filter(i => block(i) === q)) };
}
const groesse = d => BLOCK[+d.feld] ? +d.feld : 4;
/* mögliche Zeichen eines leeren Feldes als Bitmuster */
function moeglich(n, f) {
  const R = Array(n).fill(0), C = Array(n).fill(0), B = Array(n).fill(0), b = EINHEIT[n].block, alle = (1 << n) - 1;
  f.forEach((v, i) => { if (v) { const m = 1 << v - 1; R[Math.floor(i / n)] |= m; C[i % n] |= m; B[b(i)] |= m; } });
  return i => f[i] ? 0 : alle & ~(R[Math.floor(i / n)] | C[i % n] | B[b(i)]);
}
const einer = m => m && !(m & (m - 1)) ? 32 - Math.clz32(m) : 0;   // genau ein Zeichen möglich → welches
/* alle Felder, die sich mit dem Vorgehen 1, 2 oder 3 sofort füllen lassen: [Feld, Zeichen] */
function schritte(n, f, art) {
  const m = moeglich(n, f), { reihen, bloecke } = EINHEIT[n], aus = [];
  if (art === 1) { for (const u of [...reihen, ...bloecke]) { const l = u.filter(i => !f[i]); if (l.length === 1 && einer(m(l[0]))) aus.push([l[0], einer(m(l[0]))]); } return aus; }
  for (const u of art === 2 ? bloecke : reihen) for (let v = 1; v <= n; v++) { const p = u.filter(i => m(i) >> v - 1 & 1); if (p.length === 1) aus.push([p[0], v]); }
  if (art === 3) f.forEach((_, i) => { const v = einer(m(i)); if (v) aus.push([i, v]); });
  return aus;
}
/* geht das Rätsel mit dem Vorgehen 1 bis „bis“ ganz auf? Dann gibt es auch nur eine Lösung. */
function gehtAuf(n, vor, bis) {
  const f = [...vor];
  for (;;) { let s = []; for (let a = 1; a <= bis && !s.length; a++) s = schritte(n, f, a); if (!s.length) return f.every(Boolean); for (const [i, v] of s) f[i] = v; }
}
/* zählt Lösungen (höchstens zwei) und liefert die erste; auch für volle Zufallsgitter und eigene Rätsel */
function suche(n, vor, zufall, max = 2) {
  const f = [...vor]; let z = 0, l = null, takt = 0;
  const rek = () => {
    if (++takt > 60000) return;
    const m = moeglich(n, f); let best = -1, bz = 99;
    for (let i = 0; i < n * n; i++) if (!f[i]) { let c = 0, q = m(i); while (q) { q &= q - 1; c++; } if (c < bz) { bz = c; best = i; } }
    if (best < 0) { z++; l ||= [...f]; return; }
    const q = m(best), w = []; for (let v = 1; v <= n; v++) if (q >> v - 1 & 1) w.push(v);
    for (const v of zufall ? mischen(w) : w) { f[best] = v; rek(); if (z >= max) break; }
    f[best] = 0;
  };
  rek(); return { z, l };
}
/* Je Größe und Stufe: [nötiges Vorgehen, vorgegebene Felder mindestens, reicht dieses einfachere Vorgehen, ist es zu leicht] */
const STUFE = {
  4: { leicht: [1, 9, 0], mittel: [2, 6, 1], schwer: [2, 4, 1] },
  6: { leicht: [1, 24, 0], mittel: [2, 14, 1], schwer: [3, 10, 2] },
  9: { leicht: [2, 42, 1], mittel: [2, 34, 1], schwer: [3, 27, 2] },
};
const STUFEN = ["leicht", "mittel", "schwer"];
function raetsel(n, stufe, wort) {
  const [art, mind, zuLeicht] = STUFE[n][stufe] || STUFE[n].leicht; let e = null;
  for (let t = 0; t < 60; t++) {
    const l = suche(n, Array(n * n).fill(0), true, 1).l, vor = [...l], z = Math.floor(Math.random() * n); let da = n * n;
    /* Reihe mit dem Lösungswort zuerst leeren, sonst steht das Wort schon halb da */
    const folge = mischen([...l.keys()]); if (wort) folge.sort((a, b) => (Math.floor(b / n) === z) - (Math.floor(a / n) === z));
    for (const i of folge) { if (da <= mind) break; vor[i] = 0; if (gehtAuf(n, vor, art)) da--; else vor[i] = l[i]; }
    e = { l, vor, z };
    /* knifflig heißt auch: kein Feld, das sich ohne Nachdenken füllen lässt */
    if (!(zuLeicht && gehtAuf(n, vor, zuLeicht)) && !(stufe === "schwer" && schritte(n, vor, 1).length)) break;
  }
  return mitHilfen(n, e);
}
/* Startfeld (mit dem leichtesten Vorgehen zu finden) und Felder für die Kontrollsumme gehören zum Rätsel, damit sie beim Ein- und Ausschalten gleich bleiben */
function mitHilfen(n, it) {
  let s = []; for (let a = 1; a <= 3 && !s.length; a++) s = schritte(n, it.vor, a);
  const b = EINHEIT[n].block, leer = mischen([...it.l.keys()].filter(i => !it.vor[i])), kr = [];
  for (const i of leer) if (kr.length < { 4: 3, 6: 4, 9: 5 }[n] && !kr.some(j => b(j) === b(i))) kr.push(i);
  return { ...it, st: s.length ? wahl(s)[0] : -1, kr };
}
/* Fehler finden: volles Gitter mit falschen Feldern. Alle liegen in verschiedenen Zeilen, Spalten und Blöcken und zeigen verschiedene Zeichen –
   so stößt jedes falsche Feld dreimal an (Zeile, Spalte, Block), und es gibt nur eine Möglichkeit mit so wenigen Fehlern. */
const FEHLER = { 4: { leicht: 1, mittel: 2, schwer: 3 }, 6: { leicht: 2, mittel: 3, schwer: 4 }, 9: { leicht: 3, mittel: 4, schwer: 5 } };
function mitFehlern(n, stufe) {
  const k = FEHLER[n][stufe] || 1, b = EINHEIT[n].block;
  for (;;) {
    const l = suche(n, Array(n * n).fill(0), true, 1).l, f = {}, da = [];
    for (const i of mischen([...l.keys()])) {
      if (da.length === k) break; if (da.some(j => Math.floor(i / n) === Math.floor(j / n) || i % n === j % n || b(i) === b(j))) continue;
      const w = [...Array(n).keys()].map(v => v + 1).filter(v => v !== l[i] && !Object.values(f).includes(v)); if (!w.length) continue;
      f[i] = wahl(w); da.push(i);
    }
    if (da.length === k) return { l, vor: l.map((v, i) => f[i] || v), f, z: 0, st: -1, kr: [] };
  }
}

/* =====================================================================
   Was steht in den Feldern?
   ===================================================================== */
const WOERTER = { 4: ["HASE", "WALD", "MOND", "BAUM", "HUND", "BROT", "ROSE", "SAND", "WIND", "MAUS", "GANS", "HEFT", "BUCH", "LAUB"], 6: ["SCHULE", "GARTEN", "WINTER", "KINDER", "FREUND", "BLUMEN", "PINSEL", "WOLKEN", "KUCHEN", "DRACHE", "ZIRKUS", "HERBST", "ZAUBER"] };
const wortVon = d => { const n = groesse(d), w = [...String(d.wort || "").toUpperCase().replace(/[^A-ZÄÖÜ]/g, "")]; return w.length === n && new Set(w).size === n ? w.join("") : ""; };
const FARBEN = [["rot", "#e5484d"], ["blau", "#4a86e8"], ["gelb", "#ffd43b"], ["grün", "#3fae68"], ["lila", "#a06cd5"], ["braun", "#9a6a43"]];
const HERZ = (x, y, r) => `M${r2(x)} ${r2(y + r * .92)}C${r2(x - r * 1.5)} ${r2(y - r * .05)} ${r2(x - r * .75)} ${r2(y - r * 1.15)} ${r2(x)} ${r2(y - r * .4)}C${r2(x + r * .75)} ${r2(y - r * 1.15)} ${r2(x + r * 1.5)} ${r2(y - r * .05)} ${r2(x)} ${r2(y + r * .92)}Z`;
const vieleck = p => "M" + p.map(([a, b]) => r2(a) + " " + r2(b)).join("L") + "Z";
const STERN = (x, y, r) => vieleck(Array.from({ length: 10 }, (_, i) => { const w = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; return [x + q * Math.cos(w), y + q * Math.sin(w)]; }));
/* einfache Formen, die Kinder selbst zeichnen können; Reihenfolge = Reihenfolge in der Legende */
const FORMEN = [
  (x, y, r, o) => S.kreis(x, y, r * .92, o), (x, y, r, o) => S.pfad(vieleck([[x, y - r * .95], [x + r, y + r * .8], [x - r, y + r * .8]]), o),
  (x, y, r, o) => S.rect(x - r * .84, y - r * .84, r * 1.68, r * 1.68, o), (x, y, r, o) => S.pfad(HERZ(x, y, r), o),
  (x, y, r, o) => S.pfad(STERN(x, y, r * 1.08), o), (x, y, r, o) => S.pfad(vieleck([[-.33, -1], [.33, -1], [.33, -.33], [1, -.33], [1, .33], [.33, .33], [.33, 1], [-.33, 1], [-.33, .33], [-1, .33], [-1, -.33], [-.33, -.33]].map(([a, b]) => [x + a * r, y + b * r])), o),
];
const INHALT = [["zahlen", "Zahlen"], ["formen", "Formen"], ["farben", "Farben"], ["bilder", "Bilder"], ["wort", "Buchstaben mit Lösungswort"]];
/* neun Formen, Farben oder Buchstaben wären nur mühsam: 9 × 9 gibt es mit Zahlen */
const inhaltVon = d => groesse(d) === 9 || !INHALT.some(([k]) => k === d.inhalt) ? "zahlen" : d.inhalt;
const modusVon = d => ["loesen", "fehler", "leer"].includes(d.modus) ? d.modus : "loesen";
/* Bildersätze wie bei „Bild und Wort“ und Memory (Quellen kommen von dort mit) */
const SAETZE = () => Object.fromEntries(Object.entries(AB.bildsaetze || {}).filter(([k, v]) => v.items.length >= 6 && k !== "sitzpositionen" && !AB.bildsatzAus?.(k, v)));
const bildsatz = d => { const s = SAETZE(); return s[d.satz] || s["obst-zeichnungen"] || Object.values(s)[0]; };
const auswahlVon = d => { const alle = bildsatz(d).items.map(it => it.f), l = Array.isArray(d.bilder) ? d.bilder.filter(f => alle.includes(f)) : []; return l.length ? l : alle; };
const motivVon = (d, v) => { const s = bildsatz(d), it = s.items.find(q => q.f === d.motive?.[v - 1]) || s.items[v - 1]; return { w: it.w, src: s.ordner + it.f + (s.endung ?? ".webp") }; };
const buchstabe = (n, it, v) => it.w?.[it.l.slice(it.z * n, it.z * n + n).indexOf(v)] || "";

/* ein Zeichen, zentriert in einem Feld der Größe k */
function zeichen(d, c, it, v, x, y, k, o = {}) {
  const n = groesse(d), art = inhaltVon(d), loes = !!o.loes, farbe = loes ? L : FARBE.tinte, cx = x + k / 2, cy = y + k / 2;
  if (art === "formen") return FORMEN[v - 1](cx, cy, k * .27, { d: loes ? .7 : .55, farbe, fill: "none" });
  if (art === "farben") {
    /* Farbwort darunter: Das Blatt geht auch schwarz-weiß kopiert */
    const [w, f] = FARBEN[v - 1], fs = Math.min(k * .2, 3.4) / PT; return S.kreis(cx, y + k * .39, k * .25, { fill: f, farbe, d: loes ? .7 : .3 }) + txt(cx, y + k * .88, w, { fam: c.fam, size: Math.min(fs, (k - 1.5) / txtBreite(w, { fam: c.fam, size: 1 })), anchor: "mitte", farbe });
  }
  if (art === "bilder") { const r = k * .08; return S.bild(motivVon(d, v).src, x + r, y + r, k - 2 * r, k - 2 * r) + (loes ? S.rect(x + 1, y + 1, k - 2, k - 2, { farbe: L, d: .6, rx: 1 }) : ""); }
  const fs = Math.min(k * .56 / PT, c.size * 1.6); return txt(cx, cy + fs * PT * .35, art === "wort" ? buchstabe(n, it, v) : String(v), { fam: c.fam, size: fs, anchor: "mitte", farbe });
}

/* =====================================================================
   Aufgabenstellung: setzt sich aus festen Sätzen zusammen (alle übersetzt in sprachen-neu.js)
   ===================================================================== */
const REGEL = Object.fromEntries([["zahlen", "jede Zahl"], ["formen", "jede Form"], ["farben", "jede Farbe"], ["bilder", "jedes Bild"], ["wort", "jeder Buchstabe"]].map(([k, w]) => [k, `In jeder Zeile, in jeder Spalte und in jedem Block kommt ${w} genau einmal vor.`]));
const AUFTRAG = { zahlen: "Setze die fehlenden Zahlen ein.", formen: "Zeichne die fehlenden Formen ein.", farben: "Male die leeren Felder in der richtigen Farbe aus.", bilder: "Welche Bilder fehlen?", wort: "Setze die fehlenden Buchstaben ein." };
const KARTEN = ["Schneide die Karten aus.", "Lege sie in die leeren Felder."], SUCHE = ["Hier sind Fehler versteckt.", "Kreise die falschen Felder ein."],
  ERFINDE = ["Erfinde ein Sudoku für ein anderes Kind.", "Fülle zuerst das Gitter mit der Lösung ganz aus.", "Übertrage dann nur einige Felder in das Rätsel."],
  WORTZEILE = "In der Zeile mit dem Pfeil steht das Lösungswort.", STERNSATZ = "Beginne bei dem Stern.", SUMMENSATZ = "Addiere zur Kontrolle die Zahlen in den Kreisen.";
const EIGENE_SAETZE = new Set([...Object.values(REGEL), ...Object.values(AUFTRAG), ...KARTEN, ...SUCHE, ...ERFINDE, WORTZEILE, STERNSATZ, SUMMENSATZ]);
const mitKarten = d => modusVon(d) === "loesen" && (inhaltVon(d) === "bilder" || !!d.karten), mitSumme = d => modusVon(d) === "loesen" && inhaltVon(d) === "zahlen" && !!d.kontrolle, mitStart = d => modusVon(d) === "loesen" && !!d.start;
function anwVon(d) {
  const a = inhaltVon(d), m = modusVon(d); if (m === "leer") return [...ERFINDE, REGEL[a]].join(" "); if (m === "fehler") return [...SUCHE, REGEL[a]].join(" ");
  return [...(!mitKarten(d) ? [AUFTRAG[a]] : a === "bilder" ? [AUFTRAG[a], ...KARTEN] : KARTEN), REGEL[a], mitStart(d) && STERNSATZ, a === "wort" && WORTZEILE, mitSumme(d) && SUMMENSATZ].filter(Boolean).join(" ");
}
const anwSetzen = d => { if (!d.anw || String(d.anw).split(/(?<=[.?!])\s+/).every(s => EIGENE_SAETZE.has(s))) d.anw = anwVon(d); };
/* Tipp passend zur Stufe: genau das Vorgehen, das die Rätsel dieser Stufe verlangen */
const TIPP = { 1: "Suche eine Zeile, eine Spalte oder einen Block, in dem nur noch ein Feld leer ist.", 2: "Schau dir einen Block an. Was fehlt noch? Wofür gibt es nur einen Platz?", 3: "Wähle ein leeres Feld. Was steht schon in der Zeile, in der Spalte und im Block? Was bleibt übrig?" };
const TIPP_FEHLER = "Suche etwas, das in einer Zeile, einer Spalte oder einem Block doppelt vorkommt.";

/* =====================================================================
   Erzeugen
   ===================================================================== */
const stufeVon = (d, i) => STUFEN[Math.min(2, Math.max(0, STUFEN.indexOf(d.schwer)) + (d.steigend && !d.eigenAn ? i : 0))];
const anzahl = d => Math.max(1, Math.min(12, Math.round(+d.n) || 1));
const heil = d => { const n = groesse(d), q = n * n, zahl = (v, a) => Number.isInteger(v) && v >= a && v <= n; return Array.isArray(d.items) && d.items.length > 0 && d.items.every(it => modusVon(d) === "leer" ? it?.leer : Array.isArray(it?.l) && it.l.length === q && it.l.every(v => zahl(v, 1)) && Array.isArray(it.vor) && it.vor.length === q && it.vor.every(v => zahl(v, 0)) && zahl(it.z + 1, 1) && Array.isArray(it.kr) && (inhaltVon(d) !== "wort" || typeof it.w === "string")); };
function gen(d) {
  const n = groesse(d), m = modusVon(d), a = inhaltVon(d), teil = l => JSON.stringify(l);
  if (a === "bilder") d.bilder = auswahlVon(d);
  /* Nur was das Rätsel selbst ändert, erzeugt neue. Hilfen, Karten und Zeichen lassen es stehen; mehr Rätsel kommen dazu.
     Ist gar nichts anders, wurde neu gewürfelt. */
  const kern = teil([n, m, d.schwer, !!d.steigend, a === "wort", !!d.eigenAn]), bild = teil([a === "bilder" && [d.satz, d.bilder]]), rest = teil([kern, bild, a, d.wort, +d.n, !!d.karten, !!d.start, !!d.kontrolle]), alt = Array.isArray(d._sig) ? d._sig : [], neu = alt[2] === rest;
  anwSetzen(d);
  if (d.eigenAn && m === "loesen") { d._sig = [kern, bild, rest]; motive(d, neu || alt[1] !== bild); return; }   // die Rätsel setzt eigen.apply
  const behalten = !neu && alt[0] === kern && heil(d) ? d.items : [];
  d.items = Array.from({ length: anzahl(d) }, (_, i) => behalten[i] || (m === "leer" ? { leer: 1, nr: i } : m === "fehler" ? mitFehlern(n, stufeVon(d, i)) : raetsel(n, stufeVon(d, i), a === "wort")));
  motive(d, neu || alt[1] !== bild); woerter(d); d._sig = [kern, bild, rest];
}
function motive(d, frisch) {
  if (inhaltVon(d) !== "bilder") return; const n = groesse(d), alle = bildsatz(d).items.map(it => it.f), da = Array.isArray(d.motive) && d.motive.length === n && d.motive.every(f => alle.includes(f)); if (da && !frisch) return;
  /* zu wenige ausgewählt: mit anderen Bildern des Satzes auffüllen */
  const l = mischen(auswahlVon(d)).slice(0, n); for (const f of mischen(alle)) if (l.length < n && !l.includes(f)) l.push(f); d.motive = l;
}
function woerter(d) {
  if (inhaltVon(d) !== "wort" || modusVon(d) === "leer") return; const n = groesse(d), w = wortVon(d), vorrat = mischen(WOERTER[n]);
  for (const it of d.items) it.w = w || (WOERTER[n].includes(it.w) ? it.w : vorrat.find(x => !d.items.some(q => q.w === x)) || vorrat[0]);
}
/* Klick auf ein Feld im Blatt: vorgeben oder wieder leeren. Geleert wird nur, solange es bei einer Lösung bleibt. */
function feldUmschalten(d, q, i) {
  const n = groesse(d), it = d.items?.[q]; if (!it?.l) return; const vor = [...it.vor];
  if (vor[i]) { vor[i] = 0; if (suche(n, vor).z !== 1) return "Ohne dieses Feld gäbe es mehrere Lösungen."; }
  else { vor[i] = it.l[i]; if (vor.every(Boolean)) return "Ein Feld muss leer bleiben."; }
  const h = mitHilfen(n, { ...it, vor }), kr = it.kr.filter(j => !vor[j]);
  d.items[q] = { ...it, vor, st: it.st >= 0 && !vor[it.st] ? it.st : h.st, kr: kr.length ? kr : h.kr };
}
/* eigene Rätsel: je Zeile des Gitters eine Zeile, leere Felder als Punkt */
function eigeneRaetsel(d) {
  const n = groesse(d), z = AB.zeilenVon(d.eigSu), fehl = [], ok = [], gut = [];
  for (const t of z) { const f = [...t.replace(/[\s|,;]/g, "")].map(x => /[._\-–0*?x]/.test(x) ? 0 : +x); if (f.length === n && f.every(v => Number.isInteger(v) && v <= n)) gut.push(f); else fehl.push(t); }
  d.eigenWarn = [];
  for (let i = 0; i + n <= gut.length; i += n) {
    const vor = gut.slice(i, i + n).flat(), nr = i / n + 1, { reihen, bloecke } = EINHEIT[n], doppelt = [...reihen, ...bloecke].some(u => { const w = u.map(j => vor[j]).filter(Boolean); return new Set(w).size < w.length; }), r = doppelt ? { z: 0 } : suche(n, vor);
    if (!r.z) { d.eigenWarn.push(`Rätsel ${nr} geht nicht auf.`); continue; }
    if (r.z > 1) d.eigenWarn.push(`Rätsel ${nr} hat mehrere Lösungen. Gib mehr Felder vor.`);
    ok.push(mitHilfen(n, { l: r.l, vor, z: 0 }));
  }
  if (gut.length % n) d.eigenWarn.push(`Ein Rätsel braucht ${n} Zeilen.`);
  if (ok.length) d.items = ok; else if (!heil(d)) d.items = [raetsel(n, stufeVon(d, 0), inhaltVon(d) === "wort")];
  woerter(d); return fehl;
}
const EIGEN_BEISPIEL = { 4: "1 . . 4\n. 4 1 .\n2 . 4 .\n. 3 . 1", 6: "5 6 . . . .\n. 3 . . . .\n. . . 2 . .\n. 2 3 6 4 .\n2 . 5 . 3 6\n. 1 . . 5 .", 9: "5 3 . . 7 . . . .\n6 . . 1 9 5 . . .\n. 9 8 . . . . 6 .\n8 . . . 6 . . . 3\n4 . . 8 . 3 . . 1\n7 . . . 2 . . . 6\n. 6 . . . . 2 8 .\n. . . 4 1 9 . . 5\n. . . . 8 . . 7 9" };

/* =====================================================================
   Zeichnen
   ===================================================================== */
const MASS = { 4: 13, 6: 11, 9: 9 }, MASS_BILD = { 4: 21, 6: 16 }, GR = { k: .8, m: 1, g: 1.25 };
function gitter(n, k, x, y, unter = "") {
  const [bh, bb] = BLOCK[n], w = n * k, o = { d: .25, farbe: FARBE.linie }, dick = { d: .9, farbe: FARBE.tinte }; let s = S.rect(x, y, w, w, { farbe: "none", fill: "#fff" }) + unter;
  for (let i = 1; i < n; i++) { if (i % bb) s += S.linie(x + i * k, y, x + i * k, y + w, o); if (i % bh) s += S.linie(x, y + i * k, x + w, y + i * k, o); }
  for (let i = bb; i < n; i += bb) s += S.linie(x + i * k, y, x + i * k, y + w, dick); for (let i = bh; i < n; i += bh) s += S.linie(x, y + i * k, x + w, y + i * k, dick);
  return s + S.rect(x, y, w, w, dick);
}
/* Was wird eingesetzt? Eine Zeile über den Rätseln */
const LEGENDE = { zahlen: "Zahlen:", formen: "Formen:", farben: "Farben:", bilder: "Bilder:" };
function legende(d, c) {
  const n = groesse(d), a = inhaltVon(d), o = { fam: c.fam, size: c.size * .95 }; if (a === "wort") return { h: 0, svg: "" };
  const lab = AB.labelSprache(0, 0, LEGENDE[a], { ...o, b: true }, c, c.w * .4), v = [...Array(n).keys()].map(i => i + 1), d1 = o.size * PT;
  if (a === "zahlen") return { h: d1 * 1.5 + 2.5, svg: S.g(0, d1, lab.svg) + txt(lab.w + 2.5, d1, v.join(", "), o) };
  const g = a === "bilder" ? 9 : 6.5, h = g + 1; let x = lab.w + 3, y = 0, svg = S.g(0, h / 2 + d1 * .35, lab.svg); const x0 = x;
  for (const i of v) {
    const w = a === "farben" ? FARBEN[i - 1][0] : a === "bilder" ? motivVon(d, i).w : "", b = g + (w ? 1.5 + txtBreite(w, o) : 0);
    if (x > x0 && x + b > c.w) { x = x0; y += h + 1; }
    svg += a === "formen" ? FORMEN[i - 1](x + g / 2, y + h / 2, g * .42, { d: .5, farbe: FARBE.tinte }) : a === "farben" ? S.kreis(x + g / 2, y + h / 2, g * .4, { fill: FARBEN[i - 1][1], d: .3 }) : S.bild(motivVon(d, i).src, x, y + .5, g, g);
    if (w) svg += txt(x + g + 1.5, y + h / 2 + d1 * .35, w, o); x += b + 5;
  }
  return { h: y + h + 3.5, svg };
}
/* „So geht es“: Zeile, Spalte und Block je einmal hervorgehoben */
function regelBild(d, c) {
  const n = groesse(d), [bh, bb] = BLOCK[n], k = { 4: 5, 6: 3.8, 9: 2.7 }[n], w = n * k, o = { fam: c.fam, size: c.size * .9, b: true }, t = ["Zeile", "Spalte", "Block"], sp = Math.min(c.w / 3, w + 26), x0 = (c.w - 3 * sp) / 2, h = w + 6 + o.size * PT * 1.2; let svg = S.rect(x0, .2, 3 * sp, h, { d: .35, farbe: FARBE.hell, rx: 2 });
  t.forEach((name, i) => {
    const x = x0 + (i + .5) * sp - w / 2, y = 3, z = Math.floor(n / bh / 2) * bh, s = n / bb > 1 ? bb : 0, r = i === 0 ? [0, z, n, 1] : i === 1 ? [s, 0, 1, n] : [s, 0, bb, bh];
    let innen = S.rect(x + r[0] * k, y + r[1] * k, r[2] * k, r[3] * k, { fill: "#bcd6f7", farbe: "none" });
    if (inhaltVon(d) === "zahlen") for (let q = 0; q < n; q++) { const fs = k * .68 / PT; innen += AB.txPause(() => txt(x + (r[0] + q % r[2] + .5) * k, y + (r[1] + Math.floor(q / r[2]) + .5) * k + fs * PT * .35, String(q + 1), { fam: c.fam, size: fs, anchor: "mitte" })); }
    svg += gitter(n, k, x, y, innen).replace(/stroke-width="0?\.9"/g, 'stroke-width=".5"');
    const lab = AB.labelSprache(0, 0, name, o, c, sp - 2); svg += S.g(x0 + (i + .5) * sp - lab.w / 2, y + w + 1.2 + o.size * PT, lab.svg);
  });
  return { h: h + 5, svg };
}
function tippKasten(d, c) {
  const art = STUFE[groesse(d)][stufeVon(d, 0)][0], s = AB.satzSprache(modusVon(d) === "fehler" ? TIPP_FEHLER : TIPP[art], { w: c.w - 14, size: c.size, fam: c.fam, x0: 11, y0: 2 }, c), h = Math.max(9, s.h + 4);
  return { h: h + 5, svg: S.rect(.2, .2, c.w - .4, h, { fill: "#fff8de", farbe: "#e0a400", d: .35, rx: 2 }) + symbol("idee", 2.2, h / 2 - 3.2, 6.4) + s.svg };
}
const sterne = (x, y, v) => [0, 1, 2].map(i => S.pfad(STERN(x + i * 5, y, 2), { d: .3, farbe: FARBE.tinte, fill: i < v ? FARBE.tinte : "none" })).join("");

/* Karten zum Ausschneiden: genau die Zeichen, die in den Rätseln fehlen, Kante an Kante */
function karten(d, c, k, y0) {
  const n = groesse(d), alle = d.items.flatMap(it => it.l.map((v, i) => it.vor[i] ? 0 : v).filter(Boolean).map(v => [it, v])).sort(([a, v], [b, w]) => (inhaltVon(d) === "wort" ? d.items.indexOf(a) - d.items.indexOf(b) : 0) || v - w), sp = Math.max(1, Math.floor((c.w - 9) / k)), z = Math.ceil(alle.length / sp), br = []; let svg = symbol("schneiden", 0, y0 + k / 2 - 3, 6);
  alle.forEach(([it, v], i) => {
    const x = 9 + (i % sp) * k, y = y0 + Math.floor(i / sp) * k, o = { d: .3, strich: "1.6 1.2", farbe: FARBE.grau };
    svg += zeichen(d, c, it, v, x, y, k) + S.linie(x + k, y, x + k, y + k, o) + S.linie(x, y + k, x + k, y + k, o) + (i < sp ? S.linie(x, y, x + k, y, o) : "") + (i % sp ? "" : S.linie(x, y, x, y + k, o));
  });
  for (let i = 1; i < z; i++) br.push(y0 + i * k);
  return { h: z * k + 1, svg, br };
}

baustein("sudoku", {
  name: "Sudoku", kat: "mathe", ohneBeispiel: true, such: "sudoku kindersudoku zahlenrätsel logik knobeln rätsel 4x4 6x6 9x9 formen farben bilder buchstaben lösungswort fehler finden ausschneiden legen",
  ic: "M3 3h18v18H3zM12 3v18M3 12h18M7.5 3v18M16.5 3v18M3 7.5h18M3 16.5h18",
  neu: () => ({ anw: "", modus: "loesen", feld: "4", inhalt: "zahlen", satz: "obst-zeichnungen", wort: "", schwer: "leicht", steigend: false, n: 2, regel: false, tipp: false, start: false, kontrolle: false, karten: false, gr: "m", frage: false, frageText: "Welches Feld hast du zuerst gefunden? Erkläre.", fz: 2 }),
  anw: "",
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["loesen", "Sudoku lösen"], ["fehler", "Fehler finden"], ["leer", "Selbst ein Sudoku erfinden"]], gen: true },
    { t: "wahl", k: "inhalt", l: "In den Feldern", o: INHALT, gen: true, wenn: d => groesse(d) < 9 },
    { t: "katwahl", k: "satz", l: "Bilder", get o() { const g = {}; for (const [k, v] of Object.entries(SAETZE())) (g[v.kat || "Weitere"] ||= []).push([k, v.name]); return Object.entries(g); }, gen: true, wenn: d => inhaltVon(d) === "bilder" },
    { t: "eigen", k: "bilder", l: "Auswahl", wenn: d => inhaltVon(d) === "bilder", html: d => { const an = new Set(auswahlVon(d)); return `<div class="ab-seg mehr raster" style="--sp:2" data-mehrliste="bilder">${bildsatz(d).items.map(it => `<button data-v="${AB.x(it.f)}" class="${an.has(it.f) ? "an" : ""}">${AB.x(it.w)}</button>`).join("")}</div>`; } },
    { t: "text", k: "wort", l: "Lösungswort (leer = Überraschung)", gen: true, wenn: d => inhaltVon(d) === "wort" && modusVon(d) === "loesen", platzhalter: "z. B. HASE oder SCHULE" },
    { t: "info", live: true, wenn: d => inhaltVon(d) === "wort" && modusVon(d) === "loesen", html: d => `<small>${d.wort && !wortVon(d) ? `<b class="ab-achtung">Passt nicht:</b> ` : ""}Das Wort braucht ${groesse(d)} verschiedene Buchstaben.</small>` },
    { t: "an", k: "karten", l: "Karten zum Ausschneiden", gen: true, gruppe: "aufgabe", wenn: d => modusVon(d) === "loesen" && inhaltVon(d) !== "bilder" },
    { t: "wahl", k: "feld", l: "Größe des Sudokus", o: [["4", "4 × 4"], ["6", "6 × 6"], ["9", "9 × 9"]], gen: true, gruppe: "umfang" },
    { t: "info", l: "Klicke auf dem Blatt in ein Feld, um es vorzugeben oder zu leeren.", gruppe: "umfang", wenn: d => modusVon(d) === "loesen" && !d.eigenAn },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 12, gen: true },
    { t: "an", k: "steigend", l: "Von Sudoku zu Sudoku schwerer", gen: true, gruppe: "umfang", wenn: d => modusVon(d) !== "leer" && anzahl(d) > 1 && d.schwer !== "schwer" },
    { t: "an", k: "regel", l: "Regel als Bild", gruppe: "hilfen" }, { t: "an", k: "tipp", l: "Tipp zum Vorgehen", gruppe: "hilfen", wenn: d => modusVon(d) !== "leer" },
    { t: "an", k: "start", l: "Startfeld mit Stern", gen: true, gruppe: "hilfen", wenn: d => modusVon(d) === "loesen" },
    { t: "an", k: "kontrolle", l: "Kontrolle mit Summe", gen: true, gruppe: "hilfen", wenn: d => modusVon(d) === "loesen" && inhaltVon(d) === "zahlen" },
    { t: "wahl", k: "gr", l: "Größe der Felder", o: [["k", "Klein"], ["m", "Mittel"], ["g", "Groß"]], std: "m", gruppe: "aussehen" },
    ...AB.FRAGE_FELDER("Welches Feld hast du zuerst gefunden? Erkläre."), { t: "wuerfel", wenn: d => modusVon(d) !== "leer" }],
  gen,
  stufen: { leicht: { schwer: "leicht" }, mittel: { schwer: "mittel" }, knifflig: { schwer: "schwer" } },
  eigen: {
    titel: "Eigene Rätsel", modusK: "modus", modi: ["loesen"], ohne: ["n", "steigend"],
    felder: [{ k: "eigSu", l: "Rätsel (je Reihe eine Zeile)", z: 6, modi: ["loesen"], beispiel: d => EIGEN_BEISPIEL[groesse(d)], platzhalter: "1 . . 4" }],
    hinweis: d => `Zahlen von 1 bis ${groesse(d)}, leere Felder als Punkt. Mehrere Rätsel einfach untereinander.`,
    apply: eigeneRaetsel,
  },
  render(d, c) {
    if (!heil(d)) { delete d._sig; gen(d); if (d.eigenAn && modusVon(d) === "loesen") eigeneRaetsel(d); }
    const n = groesse(d), a = inhaltVon(d), m = modusVon(d), pfeil = a === "wort" && m === "loesen" ? 6 : 0, doppel = m === "leer", o = { fam: c.fam, size: c.size }, br = [], zonen = [], klickbar = m === "loesen" && !d.eigenAn && !d.fest, fk = Math.min(c.size, 13);
    let k = (a === "bilder" ? MASS_BILD : a === "farben" ? { 4: 15, 6: 13 } : MASS)[n] * (GR[d.gr] || 1); k = Math.min(k, (c.w - pfeil) / n);
    let svg = "", y = 0; const dazu = q => { svg += S.g(0, y, q.svg); y += q.h; };
    if (d.regel) dazu(regelBild(d, c)); if (d.tipp && !doppel) dazu(tippKasten(d, c)); dazu(legende(d, c));
    if (y > 25) br.push(y - 1.5);
    /* Kopf je Rätsel: Sterne oder Buchstaben; Fuß: Lösungswort, Summe oder Zahl der Fehler */
    const g = n * k, neben = doppel && 2 * g + 10 <= c.w, iw = doppel ? (neben ? 2 * g + 10 : g) : g + pfeil, kopf = (d.steigend && !doppel && !d.eigenAn ? 6 : 0) + (a === "wort" && !doppel ? 7 : 0) + (doppel ? 7 : 0), fuss = a === "wort" && m === "loesen" ? 12 : mitSumme(d) || m === "fehler" ? 8 : 0;
    const ih = doppel && !neben ? 2 * (g + kopf) + 5 : kopf + g + fuss, R = raster(d.items.length, c.w, iw, 12), gap = AB.zeilenAbstand(c, d, R.zeilen, ih, 9);
    d.items.forEach((it, q) => {
      const p = R.pos(q), x0 = p.x + (R.zw - iw) / 2, gx = x0 + pfeil, oy = y + p.z * (ih + gap), gy = oy + kopf;
      if (doppel) { ["Lösung", "Rätsel"].forEach((t, i) => { const xx = neben ? x0 + i * (g + 10) : x0, yy = neben ? oy : oy + i * (g + kopf + 5); svg += AB.labelSprache(xx, yy + 4.6, t, { ...o, b: true }, c, g).svg + gitter(n, k, xx, yy + kopf); }); return; }
      if (d.steigend && !d.eigenAn) svg += sterne(gx + g / 2 - 5, oy + 2.2, 1 + STUFEN.indexOf(stufeVon(d, q)));
      if (a === "wort") svg += txt(gx + g / 2, gy - 2.8, [...it.w].sort((s, t) => s.localeCompare(t, "de")).join("  "), { ...o, b: true, anchor: "mitte" });
      let unter = "", drin = "";
      it.l.forEach((v, i) => {
        const x = gx + (i % n) * k, yy = gy + Math.floor(i / n) * k, da = it.vor[i], falsch = it.f?.[i];
        if (pfeil && Math.floor(i / n) === it.z) unter += S.rect(x, yy, k, k, { fill: "#fff3c4", farbe: "none" }); else if (da && m === "loesen" && a !== "bilder") unter += S.rect(x, yy, k, k, { fill: "#eef1f4", farbe: "none" });
        if (!da && mitSumme(d) && it.kr.includes(i)) unter += S.kreis(x + k / 2, yy + k / 2, k * .42, { d: .35, farbe: FARBE.grau });
        if (!da && mitStart(d) && i === it.st) unter += S.pfad(STERN(x + k * .17, yy + k * .18, k * .12), { d: .25, farbe: FARBE.tinte, fill: FARBE.tinte });
        if (da) drin += zeichen(d, c, it, da, x, yy, k); else if (c.loes) drin += zeichen(d, c, it, v, x, yy, k, { loes: true });
        if (falsch && c.loes) { const zahl = a === "zahlen"; drin += S.kreis(x + k * (zahl ? .45 : .5), yy + k * (zahl ? .55 : .5), k * (zahl ? .36 : .38), { d: .7, farbe: L }); if (zahl) drin += txt(x + k * .88, yy + k * .28, String(v), { fam: c.fam, size: k * .27 / PT, b: true, anchor: "mitte", farbe: L }); }
        if (klickbar) zonen.push({ t: "klick", zweit: true, x, y: yy, w: k, h: k, klick: b => feldUmschalten(b, q, i) });
      });
      svg += gitter(n, k, gx, gy, unter) + drin;
      if (pfeil) {
        const py = gy + (it.z + .5) * k, fy = gy + g + 3, kb = Math.min(8, g / n); svg += S.pfad(`M${r2(x0)} ${r2(py)}h4M${r2(x0 + 2.2)} ${r2(py - 1.8)}l1.8 1.8l-1.8 1.8`, { d: .7, farbe: FARBE.tinte });
        for (let i = 0; i < n; i++) svg += S.linie(gx + (g - n * kb) / 2 + i * kb + .8, fy + 7, gx + (g - n * kb) / 2 + (i + 1) * kb - .8, fy + 7, { d: .4 }) + (c.loes ? txt(gx + (g - n * kb) / 2 + (i + .5) * kb, fy + 6, it.w[i], { ...o, b: true, anchor: "mitte", farbe: L }) : "");
      }
      if (fuss === 8) {
        const t = m === "fehler" ? "Falsche Felder:" : "Summe der Kreise:", w = String(m === "fehler" ? Object.keys(it.f || {}).length : it.kr.reduce((s, i) => s + it.l[i], 0)), of = { ...o, size: Math.min(fk, fk * (g - 6) / Math.max(1, txtBreite(t + " " + w, { fam: c.fam, size: fk }))) }, lab = AB.labelSprache(0, 0, t, of, c, g - 8), bw = lab.w + 1.5 + txtBreite(w, { ...of, b: true });
        svg += S.g(gx + (g - bw) / 2, gy + g + 6, lab.svg + txt(lab.w + 1.5, 0, w, { ...of, b: true }));
      }
    });
    for (let i = 1; i <= R.zeilen; i++) br.push(y + i * (ih + gap) - gap);
    y += R.zeilen * (ih + gap) - gap;
    if (mitKarten(d)) { const q = karten(d, c, k, y + 8); svg += q.svg; br.push(...q.br); y += 8 + q.h; }
    const f = AB.forscher(d, c, y); if (f.h) { svg += f.svg; br.push(...f.br); y += f.h; } else br.pop();
    return { h: y, svg, br, zonen };
  },
});
AB.sudoku = { raetsel, mitFehlern, gehtAuf, suche, EINHEIT, STUFE, WOERTER, SAETZE: [...EIGENE_SAETZE, ...Object.values(TIPP), TIPP_FEHLER] };   // für tools/test/sudoku_test.js
})();
