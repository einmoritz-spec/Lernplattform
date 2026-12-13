/* Arbeitsblatt – Obst und Beeren (Schulgarten): Obstbaum beschriften, Spindel oder Hochstamm, Pflanzen, Schnitt, Beerenfotos, Vitamin C, Fruchtformen.
   Inhalte nach Lehnert / Köhler / Benkowitz (2016), Kap. 4.2.3–4.2.4 (S. 97–105) und Material 4.15–4.17. */
(() => {
"use strict";
const { txt, txtBreite, satz, S, FARBE, PT, r2, mischen, baustein } = AB;
const L = FARBE.loes;
const BD = "bilder/schulgarten/obst/";

/* ---------- Daten ---------- */
/* Spindelbusch (0) oder Hochstamm (1) – Tab. 17, S. 99, und Text S. 98 */
const VERGL = [
  ["Erster Ertrag nach 2 bis 3 Jahren", 0], ["Erster Ertrag frühestens nach 10 Jahren", 1], ["Wird bis 3 m hoch", 0], ["Wird höher als 10 m", 1],
  ["Braucht etwa 4 m² Platz", 0], ["Braucht etwa 50 m² Platz", 1], ["Wird etwa 25 Jahre alt", 0], ["Wird über 80 Jahre alt", 1],
  ["Braucht immer einen Pfahl", 0], ["Ernte einfach vom Boden aus", 0], ["Ernte mit Apfelpflücker oder Leiter", 1],
  ["Meist Tafelobst", 0], ["Meist Wirtschaftsobst für Saft und Mus", 1], ["Baumscheibe muss von Wildkräutern frei bleiben", 0],
];
const VERGLT = ["Spindelbusch", "Hochstamm"];
/* Fruchtform (Sprachecke S. 102): 0 Beere, 1 Sammelsteinfrucht, 2 Sammelnussfrucht */
const FORM = [["Johannisbeere", 0], ["Stachelbeere", 0], ["Heidelbeere", 0], ["Tomate", 0], ["Gurke", 0], ["Banane", 0], ["Himbeere", 1], ["Brombeere", 1], ["Erdbeere", 2], ["Hagebutte", 2]];
const FORMT = ["Beere", "Sammelsteinfrucht", "Sammelnussfrucht"];
/* Vitamin C in mg pro 100 g (Tab. 19, S. 102) */
const VITC = [["Apfel", 4.6], ["Birne", 4.3], ["Brombeere", 27.7], ["Erdbeere", 58.8], ["Himbeere", 26.2], ["Rote Johannisbeere", 41], ["Schwarze Johannisbeere", 181], ["Kirsche", 7], ["Weintraube", 5.4]];
const MENGEN = [50, 100, 200, 250, 500], MENGEN_RUND = [100, 200, 300, 500];
/* Fotos S. 103–104 */
const BEEREN = [["Himbeere", "himbeere", 241 / 320], ["Rote Johannisbeere", "rote-johannisbeere", 262 / 202], ["Schwarze Johannisbeere", "schwarze-johannisbeere", 262 / 202], ["Weiße Johannisbeere", "weisse-johannisbeere", 268 / 305], ["Stachelbeere", "stachelbeere", 268 / 305]];
const BEERE = n => BEEREN.find(b => b[0] === n);
/* Schnitttechniken (Material 4.17) */
const SCHNITT = [["Einkürzen", "schnitt-einkuerzen", 650 / 237, "Etwa 2 mm über einer Knospe, leicht schräg von der Knospe abfallend schneiden"], ["Zweig wegschneiden", "schnitt-wegschneiden", 387 / 512, "Die Klinge nahe am Ast führen, es bleibt ein kleiner Wulst"], ["Ast absägen", "schnitt-absaegen", 388 / 857, "In drei Schritten sägen, damit die Rinde am Stamm unverletzt bleibt"]];
/* Obstbaum pflanzen (S. 99–100, Material 4.16) */
const PFLANZEN = ["Bewuchs entfernen und das Pflanzloch ausheben.", "Die Sohle des Pflanzlochs mit der Grabegabel lockern.", "Prüfen, ob die Veredelungsstelle eine Handbreit über dem Boden liegt.", "Beschädigte Wurzeln mit scharfer Schere abschneiden.", "Den Baumpfahl 15 cm vom Stamm entfernt einschlagen.", "Den Baum einstellen und Erde zwischen die Wurzeln füllen.", "Die Erde antreten und einen Gießrand formen.", "Mit etwa 20 Litern Wasser angießen.", "Den Baum in Form einer Acht am Pfahl anbinden.", "Den Pflanzschnitt durchführen."];
/* Abb. 57 (S. 101) ohne Beschriftung: Zeigerlinien enden bei [x, y] im Bild 1655 × 1568 */
const BAUM = { Stammverlängerung: [440, 85], Leittrieb: [372, 525], Veredelungsstelle: [456, 945], Gießrand: [818, 1008] };
const BAUMBILD = BD + "obstbaum-pflanzen-leer.png", BW = 1000, BH = 1568;
const RF = [
  ["Äpfel brauchen Pollen von einer anderen Sorte, damit Früchte wachsen.", 1],
  ["Obstbäume pflanzt man am besten im Herbst.", 1],
  ["Die Veredelungsstelle liegt tief unter der Erde.", 0, "Sie liegt etwa eine Handbreit über dem Boden."],
  ["Ein Hochstamm trägt schon nach zwei bis drei Jahren.", 0, "Ein Hochstamm trägt frühestens nach 10 Jahren."],
  ["Beeren enthalten mehr Vitamin C als Äpfel.", 1],
  ["Äpfel pflückt man, indem man sie nach unten abreißt.", 0, "Man drückt sie zur Seite oder nach oben, die andere Hand hält den Zweig."],
  ["Faule Äpfel im Lager sollte man herauslesen.", 1],
  ["Die Erdbeere ist botanisch eine Sammelnussfrucht.", 1],
  ["Erdbeeren pflanzt man im August oder September.", 1],
  ["Himbeeren und Brombeeren brauchen eine Rankhilfe.", 1],
  ["Beim Spindelbusch braucht man zum Ernten eine hohe Leiter.", 0, "Spindelbüsche erntet man einfach vom Boden aus."],
  ["Die Johannisbeere ist botanisch eine Nuss.", 0, "Sie ist botanisch eine Beere."],
  ["Die Banane ist botanisch keine Beere.", 0, "Botanisch ist die Banane eine Beere."],
  ["Im Schulgarten sollen alle Obstsorten im Juli reif sein.", 0, "Die Ernte sollte nicht in die Sommerferien fallen, sonst kann niemand ernten."],
];
const RFT = ["richtig", "falsch"];
const waehle = (d, pool, n) => { if (d.modus !== "richtig") return mischen(pool).slice(0, n); const r = mischen(RF.filter(x => x[1]).map(x => x[0])), f = mischen(RF.filter(x => !x[1]).map(x => x[0])); const nf = Math.min(f.length, Math.round(n / 2)), nr = Math.min(r.length, n - nf); return mischen([...r.slice(0, nr), ...f.slice(0, n - nr)]); };


const MODI = [
  ["baum", "Obstbaum beschriften", "Wie heißen die Teile? Schreibe die Namen zu den Nummern.", "schreiben", "M12 21v-8M12 13c-4 0-7-3-7-7a7 7 0 0 1 14 0c0 4-3 7-7 7z"],
  ["vergleich", "Spindelbusch oder Hochstamm?", "Kreuze an: Zu welchem Baum passt die Aussage?", "ankreuzen", "M4 12h16M12 4v16"],
  ["pflanzen", "Obstbaum pflanzen: Reihenfolge", "Bringe die Schritte in die richtige Reihenfolge. Schreibe die Zahlen davor.", "nummerieren", "M5 6h2M5 12h2M5 18h2M10 6h9M10 12h9M10 18h9"],
  ["schnitt", "Schnitttechniken zuordnen", "Welche Beschreibung passt zum Bild? Schreibe den Buchstaben in das Kästchen.", "verbinden", "M4 7h6M14 17h6M10 7c4 0 0 10 4 10"],
  ["beere", "Beeren beschriften", "Wie heißt die Beere? Schreibe den Namen unter das Bild.", "schreiben", "M4 4h7v7H4zM4 16h16M4 20h16M14 6h6M14 9h4"],
  ["form", "Welche Fruchtform ist das?", "Kreuze an: Welche Fruchtform hat die Frucht?", "ankreuzen", "M4 12l5 5 11-11"],
  ["vitamin", "Vitamin C berechnen", "Wie viel Vitamin C steckt in der Menge? Rechne.", "rechnen", "M5 6h14M5 12h14M5 18h14"],
  ["richtig", "Richtig oder falsch?", "Kreuze an: Ist die Aussage richtig oder falsch?", "ankreuzen", "M4 12l5 5 11-11"],
];
/* nicht mehr auswählbar (für Grundschulkinder wenig ergiebig), alte Blätter zeigen sie weiter an */
const ENTFERNT = ["schnitt"];
const MODUS = Object.fromEntries(MODI.map(m => [m[0], m]));
const SYMS = MODI.map(m => m[3]);
const ANWS = MODI.map(m => m[2]);
const MIT_AUSWAHL = ["vergleich", "schnitt", "beere", "form", "vitamin", "richtig"];
const STD_N = { vergleich: 8, schnitt: 3, beere: 5, form: 6, vitamin: 5, richtig: 8 };
const poolVon = d => d.modus === "vergleich" ? VERGL.map(x => x[0]) : d.modus === "schnitt" ? SCHNITT.map(x => x[0]) : d.modus === "beere" ? BEEREN.map(x => x[0]) : d.modus === "form" ? FORM.map(x => x[0]) : d.modus === "vitamin" ? VITC.map(x => x[0]) : d.modus === "richtig" ? RF.map(x => x[0]) : [];
const ist = (...m) => d => m.includes(d.modus);
const sigVon = d => JSON.stringify([d.items, d.modus, +d.n, !!d.fest]);

baustein("obst", {
  name: "Obst und Beeren", kat: "sache", versteckt: true, such: "obst obstbaum apfel birne kirsche spindel hochstamm veredelung pflanzen schnitt beeren erdbeere himbeere brombeere johannisbeere stachelbeere vitamin c schulgarten",
  ic: "M12 21v-8M12 13c-4 0-7-3-7-7a7 7 0 0 1 14 0c0 4-3 7-7 7z",
  neu: () => ({ anw: ANWS[0], sym: [SYMS[0]], modus: "baum", n: 8, items: [], fest: false, speicher: true, korr: false, erste: false, loesText: true }),
  anw: ANWS[0],
  f: [
    { t: "wahl", k: "modus", l: "Aufgabe", o: MODI.filter(m => !ENTFERNT.includes(m[0])).map(m => [m[0], m[1]]), gen: true },
    { t: "zahl", k: "n", l: "Anzahl", min: 2, max: 14, gen: true, wenn: d => MIT_AUSWAHL.includes(d.modus) && d.modus !== "schnitt" },
    { t: "an", k: "genau", l: "Genaue Werte mit Komma", wenn: ist("vitamin") },
    { t: "wuerfel", l: "Neu mischen", wenn: d => MIT_AUSWAHL.includes(d.modus) || d.modus === "pflanzen" },
    { t: "eigen", k: "items", l: "Auswahl", wenn: d => MIT_AUSWAHL.includes(d.modus), html: d => { const an = new Set(d.items || []);
      return `<div class="ab-seg mehr raster" style="--sp:${["beere", "form", "vitamin"].includes(d.modus) ? 2 : 1}" data-mehrliste="items">${poolVon(d).map(p => `<button data-v="${p.replace(/"/g, "&quot;")}" class="${an.has(p) ? "an" : ""}">${p}</button>`).join("")}</div>`; } },
    { t: "an", k: "fest", l: "Auswahl beim Mischen behalten", gen: true, wenn: d => MIT_AUSWAHL.includes(d.modus) },
    { t: "an", k: "erste", l: "Schritt 1 vorgeben", wenn: ist("pflanzen") },
    { t: "an", k: "speicher", l: "Wörter vorgeben", wenn: ist("baum", "beere") },
    { t: "an", k: "korr", l: "Falsche Aussagen berichtigen", wenn: ist("richtig") },
  ],
  gen(d) {
    const m = MODUS[d.modus] || MODI[0], pool = poolVon(d);
    const nochmal = sigVon(d) === d._sig;
    if (d._items && JSON.stringify(d.items) !== JSON.stringify(d._items)) d.fest = true;
    const nmax = MIT_AUSWAHL.includes(d.modus) ? pool.length : 14, n = Math.max(2, Math.min(nmax, +d.n || STD_N[d.modus] || 6));
    if (MIT_AUSWAHL.includes(d.modus)) {
      let l = (d.items || []).filter(x => pool.includes(x));
      if (!l.length || (nochmal && !d.fest)) l = waehle(d, pool, n);
      else if (nochmal) l = mischen(l);
      else if (d._n != null && +d.n !== d._n) { if (n < l.length) l = l.slice(0, n); else l = [...l, ...mischen(pool.filter(x => !l.includes(x))).slice(0, n - l.length)]; }
      d.items = l; d.n = l.length;
    }
    const len = d.modus === "pflanzen" ? PFLANZEN.length : Math.max((d.items || []).length, 2);
    let p; do { p = mischen([...Array(len).keys()]); } while (len > 2 && p.every((x, i) => x === i));
    d.perm = p; d.perm2 = mischen([...Array(len).keys()]);
    d.mix = Array.from({ length: 30 }, () => Math.random());
    if (!d.anw || ANWS.includes(d.anw)) d.anw = m[2];
    if (!d.sym || !d.sym.length || (d.sym.length === 1 && SYMS.includes(d.sym[0]))) d.sym = [m[3]];
    d._items = [...(d.items || [])]; d._n = d.n; d._sig = sigVon(d);
  },
  render(d, c) {
    if (!d.perm || (MIT_AUSWAHL.includes(d.modus) && (!d.items || !d.items.length))) this.gen(d);
    else if (d._items && JSON.stringify(d.items) !== JSON.stringify(d._items) && MIT_AUSWAHL.includes(d.modus)) { d.fest = true; d.n = d.items.length; d._items = [...d.items]; d._n = d.n; d.perm = mischen([...Array(Math.max(d.items.length, 2)).keys()]); d.perm2 = mischen([...Array(Math.max(d.items.length, 2)).keys()]); }
    return (R[d.modus] || R.baum)(d, c);
  },
});

/* ---------- Zeichenhilfen ---------- */
const fsz = c => c.size * PT;
const kreuz = (cx, cy, s, f = L) => S.linie(cx - s * .35, cy - s * .35, cx + s * .35, cy + s * .35, { farbe: f, d: .6 }) + S.linie(cx + s * .35, cy - s * .35, cx - s * .35, cy + s * .35, { farbe: f, d: .6 });
const kasten = (x, y, s) => S.rect(x, y, s, s, { farbe: FARBE.tinte, d: .35, rx: .8 });
const linie0 = (x1, y, x2) => S.linie(x1, y, x2, y, { farbe: FARBE.linie, d: .3 });
const hit = (i, y, h, w) => `<rect data-item="${i}" x="0" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" fill="#fff" fill-opacity="0"/>`;
const BUCH = "ABCDEFGHIJKLMNOP";

/* Wörterkasten: gemischte Wörter in einem Rahmen */
function woerter(c, w, os) {
  const t = satz(mischen(w).join("  ·  "), { w: c.w - 8, ...os, x0: 4, y0: 3, align: "mitte" });
  return { h: t.h + 11, svg: S.rect(.2, .2, c.w - .4, t.h + 6, { farbe: FARBE.hell, rx: 2.5, d: .35 }) + t.svg };
}
/* Text links (umbrochen), Schreiblinie rechts */
function zuordnen(d, c, paare) {
  const o = { fam: c.fam, size: c.size }, os = { fam: c.fam, size: Math.min(c.size, 11) }, lw = c.w * .56, aw = c.w - lw - 3;
  let y = 0, svg = ""; const br = [];
  if (d.speicher !== false) { const k = woerter(c, [...new Set(paare.map(p => p[1]))], os); svg += k.svg; y += k.h; }
  paare.forEach(([p, a], i) => {
    const t = satz(p, { w: lw - 2, ...o, x0: 0, y0: 0 }), rh = Math.max(11, t.h + 5);
    svg += hit(i, y, rh, c.w) + `<g transform="translate(0 ${r2(y + (rh - t.h) / 2)})">${t.svg}</g>` + linie0(lw + 3, y + rh - 2.4, c.w);
    if (c.loes) { const sz = Math.min(c.size, (aw - 2) / Math.max(1, txtBreite(a, { ...o, size: 1 }))); svg += txt(lw + 4, y + rh - 3.6, a, { ...o, size: sz, farbe: L }); }
    svg += S.linie(0, y + rh, c.w, y + rh, { farbe: FARBE.hell, d: .25 }); y += rh; br.push(y);
  });
  return { h: y, svg, br };
}


/* Kraut links, Ankreuzspalten rechts (ohne Bild) */
function textTabelle(d, c, l, kopf, hinweis) {
  const o = { fam: c.fam, size: c.size }, os = { fam: c.fam, size: Math.max(7, c.size * .8) }, s = 5, rh = 10;
  const bw = kopf.map(t => Math.max(txtBreite(t, os), s) + 4), tot = bw.reduce((a, b) => a + b, 0) + 3 * kopf.length;
  const xs = []; let x = c.w - tot; kopf.forEach((t, k) => { xs.push(x); x += bw[k] + 3; });
  let y = 0, svg = ""; const br = [];
  if (hinweis) { svg += txt(0, 4, hinweis, { ...os, b: true, farbe: FARBE.grau }); y = 8; }
  kopf.forEach((t, k) => { svg += txt(xs[k] + bw[k] / 2, y + 4, t, { ...os, anchor: "mitte", farbe: FARBE.grau }); });
  y += 8;
  l.forEach(([n, a], i) => {
    const my = y + rh / 2, sz = Math.min(c.size, (xs[0] - 4) / Math.max(1, txtBreite(n, { ...o, size: 1 })));
    svg += hit(i, y, rh, c.w) + txt(0, my + fsz(c) * .35, n, { ...o, size: sz });
    xs.forEach((x0, q) => { const cx = x0 + bw[q] / 2 - s / 2; svg += kasten(cx, my - s / 2, s); if (c.loes && a === q) svg += kreuz(cx + s / 2, my, s * 1.3); });
    svg += S.linie(0, y + rh, c.w, y + rh, { farbe: FARBE.hell, d: .25 }); y += rh; br.push(y);
  });
  return { h: y, svg, br };
}

const R = {
  baum(d, c) {
    const o = { fam: c.fam, size: c.size }, os = { fam: c.fam, size: Math.min(c.size, 11) }, names = Object.keys(BAUM);
    const w = Math.min(c.w * .48, 85), k = w / BW, ih = BH * k;
    let y = 0, svg = ""; const br = [];
    if (d.speicher !== false) { const kk = woerter(c, names, os); svg += kk.svg; y += kk.h; }
    svg += S.bild(BAUMBILD, 0, y, w, ih);
    names.forEach((n, i) => { const [bx, by] = BAUM[n], X = bx * k, Y = y + by * k; svg += S.rect(X - 3.2, Y - 3.2, 6.4, 6.4, { farbe: FARBE.tinte, d: .4, rx: 3.2 }) + txt(X, Y + 1.2, String(i + 1), { ...o, size: Math.min(c.size, 9), anchor: "mitte", b: true }); });
    const rx = w + 10, rh = 16, y0 = y + Math.max(8, (ih - rh * names.length) / 2);
    names.forEach((n, i) => {
      const yy = y0 + i * rh;
      svg += `<rect data-item="${i}" x="${r2(rx)}" y="${r2(yy)}" width="${r2(c.w - rx)}" height="${rh}" fill="#fff" fill-opacity="0"/>` + txt(rx, yy + 10, `${i + 1}`, { ...o, b: true }) + linie0(rx + 7, yy + 11, c.w);
      if (c.loes) { const sz = Math.min(c.size, (c.w - rx - 9) / Math.max(1, txtBreite(n, { ...o, size: 1 }))); svg += txt(rx + 8, yy + 9.8, n, { ...o, size: sz, farbe: L }); }
    });
    y += ih; br.push(y);
    return { h: y, svg, br };
  },
  vergleich(d, c) { return zweiSpalten(d, c, d.items.map(t => { const x = VERGL.find(r => r[0] === t); return [t, x[1]]; }), VERGLT, false); },
  form(d, c) { return textTabelle(d, c, d.items.map(n => [n, FORM.find(x => x[0] === n)[1]]), FORMT); },
  richtig(d, c) { return zweiSpalten(d, c, d.items.map(t => { const x = RF.find(r => r[0] === t); return [t, x[1] ? 0 : 1, x[2]]; }), RFT, d.korr); },
  pflanzen(d, c) {
    const o = { fam: c.fam, size: c.size }, st = PFLANZEN, s = Math.min(8, fsz(c) * 2);
    let y = 0, svg = ""; const br = [];
    d.perm.forEach((k, i) => {
      const t = satz(st[k], { w: c.w - s - 6, ...o, x0: 0, y0: 0 }), rh = Math.max(s + 3, t.h + 4);
      svg += hit(i, y, rh, c.w) + kasten(0, y + (rh - s) / 2, s);
      if (c.loes || (d.erste && k === 0)) svg += txt(s / 2, y + rh / 2 + fsz(c) * .36, String(k + 1), { ...o, anchor: "mitte", b: true, farbe: c.loes ? L : FARBE.tinte });
      svg += `<g transform="translate(${r2(s + 4)} ${r2(y + (rh - t.h) / 2)})">${t.svg}</g>`;
      svg += S.linie(0, y + rh, c.w, y + rh, { farbe: FARBE.hell, d: .25 }); y += rh; br.push(y);
    });
    return { h: y, svg, br };
  },
  schnitt(d, c) {
    const l = d.items, o = { fam: c.fam, size: c.size }, s = Math.min(8, fsz(c) * 2), iw = 64, ih = 40, bx = iw + 6, rx = bx + s + 10, rw = c.w - rx;
    const sh = d.perm2.slice(0, l.length), pos = k => sh.indexOf(k), B = n => SCHNITT.find(x => x[0] === n);
    let y = 0, svg = ""; const br = [];
    l.forEach((p, i) => {
      const j = sh[i], t = satz(`${BUCH[i]})  ${B(l[j])[3]}`, { w: rw, ...o, x0: 0, y0: 0 }), rh = Math.max(ih + 4, t.h + 4);
      svg += hit(i, y, rh, c.w) + S.bild(BD + B(p)[1] + ".png", 0, y + (rh - ih) / 2, iw, ih) + kasten(bx, y + (rh - s) / 2, s);
      if (c.loes) svg += txt(bx + s / 2, y + rh / 2 + fsz(c) * .36, BUCH[pos(i)], { ...o, anchor: "mitte", b: true, farbe: L });
      svg += `<g transform="translate(${r2(rx)} ${r2(y + (rh - t.h) / 2)})">${t.svg}</g>` + S.linie(0, y + rh, c.w, y + rh, { farbe: FARBE.hell, d: .25 });
      y += rh; br.push(y);
    });
    return { h: y, svg, br };
  },
  beere(d, c) {
    const o = { fam: c.fam, size: c.size }, os = { fam: c.fam, size: Math.min(c.size, 11) }, l = d.items.map(n => BEERE(n));
    const pro = 3, gap = 5, cw = (c.w - gap * (pro - 1)) / pro, lh = Math.max(10, fsz(c) * 2.4), ih = Math.min(cw * .85, 45);
    let y = 0, svg = ""; const br = [];
    if (d.speicher !== false) { const k = woerter(c, l.map(b => b[0]), os); svg += k.svg; y += k.h; }
    for (let z = 0; z * pro < l.length; z++) {
      l.slice(z * pro, z * pro + pro).forEach((b, k) => {
        const i = z * pro + k, x = k * (cw + gap);
        svg += `<rect data-item="${i}" x="${r2(x)}" y="${r2(y)}" width="${r2(cw)}" height="${r2(ih + lh)}" fill="#fff" fill-opacity="0"/>`;
        svg += S.bild(BD + b[1] + ".png", x, y, cw, ih) + linie0(x, y + ih + lh - 2.4, x + cw);
        if (c.loes) { const sz = Math.min(c.size, (cw - 1) / Math.max(1, txtBreite(b[0], { ...o, size: 1 }))); svg += txt(x + cw / 2, y + ih + lh - 3.6, b[0], { ...o, size: sz, anchor: "mitte", farbe: L }); }
      });
      y += ih + lh + 4; br.push(y - 3);
    }
    return { h: y - 4, svg, br };
  },
  vitamin(d, c) {
    const o = { fam: c.fam, size: c.size }, os = { fam: c.fam, size: Math.max(7, c.size * .8) }, rh = 11, zahl = v => String(Math.round(v * 100) / 100).replace(".", ",");
    const cols = [["Frucht", .36], ["Vitamin C pro 100 g", .24], ["Menge", .16], ["Vitamin C", .24]].map(([t, f]) => [t, f * c.w]);
    const n = d.items.length; let svg = "";
    svg += S.rect(.2, .2, c.w - .4, rh * (n + 1) - .4, { farbe: FARBE.tinte, d: .35, rx: 1.5 });
    let x = 0; cols.forEach(([t, w], i) => { svg += txt(x + w / 2, rh / 2 + fsz(c) * .3, t, { ...os, anchor: "mitte", b: true }); if (i) svg += S.linie(x, 0, x, rh * (n + 1), { farbe: FARBE.tinte, d: .3 }); x += w; });
    svg += S.linie(.2, rh, c.w - .2, rh, { farbe: FARBE.tinte, d: .35 });
    const br = [];
    d.items.forEach((nm, i) => {
      const MG = d.genau ? MENGEN : MENGEN_RUND, v0 = VITC.find(a => a[0] === nm)[1], v = d.genau ? v0 : Math.round(v0), g = MG[Math.floor((d.mix[i] || 0) * MG.length) % MG.length], yy = rh * (i + 1), mid = yy + rh / 2 + fsz(c) * .33;
      svg += hit(i, yy, rh, c.w) + txt(3, mid, nm, { ...o, size: Math.min(c.size, (cols[0][1] - 5) / Math.max(1, txtBreite(nm, { ...o, size: 1 }))) });
      svg += txt(cols[0][1] + cols[1][1] / 2, mid, `${d.genau || v === v0 ? "" : "etwa "}${zahl(v)} mg`, { ...o, anchor: "mitte" }) + txt(cols[0][1] + cols[1][1] + cols[2][1] / 2, mid, `${g} g`, { ...o, anchor: "mitte" });
      if (c.loes) svg += txt(cols[0][1] + cols[1][1] + cols[2][1] + cols[3][1] / 2, mid, `${zahl(v * g / 100)} mg`, { ...o, anchor: "mitte", farbe: L });
      if (i < n - 1) svg += S.linie(.2, yy + rh, c.w - .2, yy + rh, { farbe: FARBE.hell, d: .25 });
      br.push(yy + rh);
    });
    return { h: rh * (n + 1), svg, br };
  },
};

/* gemeinsames Layout: Aussage links, zwei Ankreuzspalten rechts */
function zweiSpalten(d, c, l, kopf, korr) {
  const o = { fam: c.fam, size: c.size }, os = { fam: c.fam, size: c.size * .85 }, s = 5;
  const bw = kopf.map(t => txtBreite(t, os) + s + 4), sp1 = c.w - bw[1], sp0 = sp1 - bw[0] - 4, tw = sp0 - 5;
  let y = 0, svg = ""; const br = [];
  kopf.forEach((t, k) => { const x = k ? sp1 : sp0; svg += txt(x, 4, t, { ...os, farbe: FARBE.grau }); });
  y = 8;
  l.forEach(([t, a, k], i) => {
    const tt = satz(t, { w: tw, ...o, x0: 0, y0: 0 }), rh = Math.max(10, tt.h + 4) + (korr ? 8 : 0), my = y + (Math.max(10, tt.h + 4)) / 2;
    svg += hit(i, y, rh, c.w) + `<g transform="translate(0 ${r2(y + (Math.max(10, tt.h + 4) - tt.h) / 2)})">${tt.svg}</g>`;
    [sp0, sp1].forEach((x, q) => { svg += kasten(x, my - s / 2, s); if (c.loes && a === q) svg += kreuz(x + s / 2, my, s * 1.3); });
    if (korr) {
      const ly = y + Math.max(10, tt.h + 4) + 5.5, w0 = txtBreite("Berichtigung:", { ...os });
      svg += txt(0, ly - 1, "Berichtigung:", { ...os, farbe: FARBE.grau }) + linie0(w0 + 2, ly, c.w);
      if (c.loes && a === 1 && k) { const av = c.w - w0 - 4, sz = Math.min(c.size, av / Math.max(1, txtBreite(k, { ...o, size: 1 }))); svg += txt(w0 + 3, ly - 1.2, k, { ...o, size: sz, farbe: L }); }
    }
    svg += S.linie(0, y + rh, c.w, y + rh, { farbe: FARBE.hell, d: .25 }); y += rh; br.push(y);
  });
  return { h: y, svg, br };
}



/* ---------- Bausteine nach Fach und Thema ---------- */
AB.themenBausteine ||= [];
const bei = (k, name, extra = {}) => ({ name, typ: "obst", ic: MODUS[k][4], d: { modus: k, ...extra } });
AB.themenBausteine.push({ fach: "schulgarten", fachName: "Schulgarten", thema: "obst-beeren", themaName: "Obst und Beeren", eintraege: [
  bei("baum", "Obstbaum beschriften"),
  bei("vergleich", "Spindelbusch oder Hochstamm?", { n: STD_N.vergleich }),
  bei("pflanzen", "Obstbaum pflanzen: Reihenfolge"),
  bei("beere", "Beeren beschriften", { n: 5 }),
  bei("form", "Welche Fruchtform ist das?", { n: STD_N.form }),
  bei("vitamin", "Vitamin C berechnen", { n: STD_N.vitamin }),
  bei("richtig", "Richtig oder falsch?", { n: STD_N.richtig }),
] });
})();
