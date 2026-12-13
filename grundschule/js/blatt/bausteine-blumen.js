/* Arbeitsblatt – Blumen und Zierpflanzen (Schulgarten): Gruppen nach Lebensdauer, Besonderheiten, Jahreslauf einer Sommerblume, Aussagen prüfen.
   Inhalte nach Lehnert / Köhler / Benkowitz (2016), Kap. 4.2.7 (S. 109–115) mit Tab. 21–24. */
(() => {
"use strict";
const { txt, txtBreite, satz, S, FARBE, PT, r2, mischen, baustein } = AB;
const L = FARBE.loes;

/* ---------- Daten ---------- */
/* Gruppen: Tab. 21 einjährig (0), Tab. 22 zweijährig (1), Tab. 23 Stauden (2), Tab. 24 Zwiebel- und Knollenpflanzen (3) */
const LEBEN = [
  ["Sonnenblume", 0], ["Garten-Ringelblume", 0], ["Kornblume", 0], ["Zinnie", 0], ["Garten-Löwenmaul", 0], ["Große Kapuzinerkresse", 0], ["Jungfer im Grünen", 0],
  ["Bart-Nelke", 1], ["Goldlack", 1], ["Gewöhnliche Nachtkerze", 1], ["Wald-Vergissmeinnicht", 1], ["Muskateller-Salbei", 1], ["Gewöhnliche Mariendistel", 1],
  ["Gewöhnliche Akelei", 2], ["Weicher Frauenmantel", 2], ["Karthäuser-Nelke", 2], ["Magerwiesen-Margerite", 2], ["Roter Scheinsonnenhut", 2], ["Woll-Ziest", 2], ["Gewöhnliche Pfingstrose", 2],
  ["Frühlings-Krokus", 3], ["Gelbe Narzisse", 3], ["Gesners Tulpe", 3], ["Kleines Schneeglöckchen", 3], ["Kaiserkrone", 3], ["Märzenbecher", 3],
];
const LEBENT = ["einjährig", "zweijährig", "Staude", "Zwiebelpflanze"];
/* Besonderheiten (S. 111): jede Antwort gehört nur zu einer Pflanze der Liste */
const BESOND = [
  ["Garten-Löwenmaul", "öffnet beim seitlichen Zusammendrücken sein „Mäulchen“"], ["Große Kapuzinerkresse", "hat essbare Blüten"], ["Garten-Ringelblume", "aus den Blüten kann man Salbe herstellen"],
  ["Strandflieder", "als Trockenblume für Sträuße geeignet"], ["Woll-Ziest", "ist eine Tastpflanze zum Anfassen"],
];
const JAHR = ["Im März Samen im Gewächshaus oder auf der Fensterbank vorziehen.", "Mitte Mai die Jungpflanzen ins Beet setzen.", "Die Blüten öffnen sich noch vor den Sommerferien.", "Abgeblühte Teile entfernen, damit neue Blüten wachsen.", "Im Herbst die reifen Samen sammeln.", "Die Samen trocknen und in Samentüten aufbewahren.", "Im nächsten Frühjahr die Samen wieder aussäen."];
const RF = [
  ["Gefüllte Blüten sind besonders gut für Bienen und Hummeln.", 0, "Gefüllte Blüten haben keinen Pollen für Insekten."],
  ["Einjährige Sommerblumen blühen im ersten Jahr und sterben dann ab.", 1],
  ["Zweijährige blühen schon im ersten Jahr.", 0, "Sie bilden im ersten Jahr eine Rosette und blühen erst im zweiten Jahr."],
  ["Viele Sommerblumen sind kälteempfindlich und werden im März vorgezogen.", 1],
  ["Sommerblumen pflanzt man schon im Februar ins Freie.", 0, "Sie werden im März vorgezogen und Mitte Mai ins Beet gepflanzt."],
  ["Wenn man Verblühtes entfernt, wachsen oft neue Blüten.", 1],
  ["Frühblüher wie Tulpen werden im Herbst gesteckt.", 1],
  ["Dahlienknollen können im Beet überwintern.", 0, "Sie werden im Herbst ausgegraben und kühl, aber frostfrei aufbewahrt."],
  ["Einige Stauden lässt man im Winter als Überwinterungsort für Insekten stehen.", 1],
  ["Krokus und Märzenbecher sind einjährige Sommerblumen.", 0, "Sie gehören zu den Zwiebelpflanzen und blühen im Frühjahr."],
  ["Stauden müssen jedes Jahr neu ausgesät werden.", 0, "Stauden wachsen jahrelang am gleichen Standort."],
  ["Tulpen aus Brutzwiebeln haben die gleichen Eigenschaften wie die Mutterpflanze.", 1],
  ["Aus den Samen von Tulpen wachsen immer genau gleiche Pflanzen.", 0, "Aus Samen entstehen sehr unterschiedlich blühende Pflanzen."],
];
const RFT = ["richtig", "falsch"];
const waehle = (d, pool, n) => { if (d.modus !== "richtig") return mischen(pool).slice(0, n); const r = mischen(RF.filter(x => x[1]).map(x => x[0])), f = mischen(RF.filter(x => !x[1]).map(x => x[0])); const nf = Math.min(f.length, Math.round(n / 2)), nr = Math.min(r.length, n - nf); return mischen([...r.slice(0, nr), ...f.slice(0, n - nr)]); };


const MODI = [
  ["leben", "Zu welcher Gruppe gehört die Blume?", "Kreuze an: Zu welcher Gruppe gehört die Blume?", "ankreuzen", "M4 12h16M12 4v16"],
  ["besonder", "Was ist das Besondere?", "Was passt zusammen? Schreibe den Buchstaben in das Kästchen.", "verbinden", "M12 3l2.5 6 6.5.5-5 4.3 1.6 6.4L12 17l-5.6 3.2L8 13.8 3 9.5l6.5-.5z"],
  ["jahr", "Das Jahr einer Sommerblume", "Bringe die Schritte in die richtige Reihenfolge. Schreibe die Zahlen davor.", "nummerieren", "M5 6h2M5 12h2M5 18h2M10 6h9M10 12h9M10 18h9"],
  ["richtig", "Richtig oder falsch?", "Kreuze an: Ist die Aussage richtig oder falsch?", "ankreuzen", "M4 12l5 5 11-11"],
];
const MODUS = Object.fromEntries(MODI.map(m => [m[0], m]));
const SYMS = MODI.map(m => m[3]);
const ANWS = MODI.map(m => m[2]);
const MIT_AUSWAHL = ["leben", "besonder", "richtig"];
const STD_N = { leben: 8, besonder: 5, richtig: 8 };
const poolVon = d => d.modus === "leben" ? LEBEN.map(x => x[0]) : d.modus === "besonder" ? BESOND.map(x => x[0]) : d.modus === "richtig" ? RF.map(x => x[0]) : [];
const ist = (...m) => d => m.includes(d.modus);
const sigVon = d => JSON.stringify([d.items, d.modus, +d.n, !!d.fest]);

baustein("blumen", {
  name: "Blumen und Zierpflanzen", kat: "sache", versteckt: true, such: "blumen zierpflanzen sommerblumen stauden zwiebel tulpe sonnenblume ringelblume rabatte einjährig zweijährig frühblüher dahlie samen schulgarten",
  ic: "M12 21v-8M12 13c-4 0-7-3-7-7a7 7 0 0 1 14 0c0 4-3 7-7 7z",
  neu: () => ({ anw: ANWS[0], sym: [SYMS[0]], modus: "leben", n: 8, items: [], fest: false, speicher: true, korr: false, erste: false, loesText: true }),
  anw: ANWS[0],
  f: [
    { t: "wahl", k: "modus", l: "Aufgabe", o: MODI.map(m => [m[0], m[1]]), gen: true },
    { t: "zahl", k: "n", l: "Anzahl", min: 2, max: 14, gen: true, wenn: d => MIT_AUSWAHL.includes(d.modus) },
    { t: "wuerfel", l: "Neu mischen" },
    { t: "eigen", k: "items", l: "Auswahl", wenn: d => MIT_AUSWAHL.includes(d.modus), html: d => { const an = new Set(d.items || []);
      return `<div class="ab-seg mehr raster" style="--sp:${d.modus === "leben" ? 2 : 1}" data-mehrliste="items">${poolVon(d).map(p => `<button data-v="${p.replace(/"/g, "&quot;")}" class="${an.has(p) ? "an" : ""}">${p}</button>`).join("")}</div>`; } },
    { t: "an", k: "fest", l: "Auswahl beim Mischen behalten", gen: true, wenn: d => MIT_AUSWAHL.includes(d.modus) },
    { t: "an", k: "erste", l: "Schritt 1 vorgeben", wenn: ist("jahr") },
    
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
    const len = d.modus === "jahr" ? JAHR.length : Math.max((d.items || []).length, 2);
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
    return (R[d.modus] || R.leben)(d, c);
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
  leben(d, c) { return textTabelle(d, c, d.items.map(n => [n, LEBEN.find(x => x[0] === n)[1]]), LEBENT); },
  besonder(d, c) {
    const l = d.items, o = { fam: c.fam, size: c.size }, s = Math.min(8, fsz(c) * 2), lw = Math.max(...l.map(p => txtBreite(p, o))) + s + 8, rx = lw + 8, rw = c.w - rx;
    const sh = d.perm2.slice(0, l.length), pos = k => sh.indexOf(k);
    let y = 0, svg = ""; const br = [];
    l.forEach((p, i) => {
      const j = sh[i], ej = BESOND.find(b => b[0] === l[j]);
      const t = satz(`${BUCH[i]})  ${ej[1]}`, { w: rw, ...o, x0: 0, y0: 0 }), rh = Math.max(s + 4, t.h + 4);
      svg += hit(i, y, rh, c.w) + txt(0, y + rh / 2 + fsz(c) * .35, p, o) + kasten(lw - s, y + (rh - s) / 2, s);
      if (c.loes) svg += txt(lw - s / 2, y + rh / 2 + fsz(c) * .36, BUCH[pos(i)], { ...o, anchor: "mitte", b: true, farbe: L });
      svg += `<g transform="translate(${r2(rx)} ${r2(y + (rh - t.h) / 2)})">${t.svg}</g>` + S.linie(0, y + rh, c.w, y + rh, { farbe: FARBE.hell, d: .25 });
      y += rh; br.push(y);
    });
    return { h: y, svg, br };
  },
  richtig(d, c) { return zweiSpalten(d, c, d.items.map(t => { const x = RF.find(r => r[0] === t); return [t, x[1] ? 0 : 1, x[2]]; }), RFT, d.korr); },
  jahr(d, c) {
    const o = { fam: c.fam, size: c.size }, st = JAHR, s = Math.min(8, fsz(c) * 2);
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
const bei = (k, name, extra = {}) => ({ name, typ: "blumen", ic: MODUS[k][4], d: { modus: k, ...extra } });
AB.themenBausteine.push({ fach: "schulgarten", fachName: "Schulgarten", thema: "blumen-zierpflanzen", themaName: "Blumen und Zierpflanzen", eintraege: [
  bei("leben", "Zu welcher Gruppe gehört die Blume?", { n: STD_N.leben }),
  bei("besonder", "Was ist das Besondere?", { n: 5 }),
  bei("jahr", "Das Jahr einer Sommerblume: Reihenfolge"),
  bei("richtig", "Richtig oder falsch?", { n: STD_N.richtig }),
] });
})();
