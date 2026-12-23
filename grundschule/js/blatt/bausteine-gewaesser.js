/* Arbeitsblatt – Am und im Wasser (Sachunterricht): Wer lebt wo?, Aufbau beschriften (Zeichnungen der Umschlagklappen),
   Pflanzenzonen am See, Von der Quelle zur Mündung, Biber–Bisam–Nutria und Bildersätze aus den Artporträts.
   Inhalte nach Th. Gretler, Tiere und Pflanzen am Wasser, Kosmos 2023 (Kürzel tpw); Ober-/Mittel-/Unterlauf zusätzlich nach der
   Gewässerfibel des BMLEH (gwf S. 48–49). Fotos und Lebensräume aus daten/arten/tpw.json (aus inhalte/arten/tpw/*.md). */
(() => {
"use strict";
const { txt, txtBreite, satz, S, FARBE, PT, r2, mischen, baustein, lineatur, lineaturGroesse, LINEATUR, umbrechen } = AB;
const L = FARBE.loes;
const BUCH = "Th. Gretler, Tiere und Pflanzen am Wasser, Kosmos 2023";
const GWF = "Gewässerfibel (BMLEH 2025)";

/* ---------- Artdaten (Lebensraum, Fotos) – einmal laden und merken ---------- */
let TPW = null;
function tpw() {
  if (TPW) return TPW;
  TPW = new Map();
  try { const x = new XMLHttpRequest(); x.open("GET", "daten/arten/tpw.json", false); x.send(); for (const a of JSON.parse(x.responseText).arten) TPW.set(a.id, a); } catch { /* ohne Daten: leer */ }
  return TPW;
}
/* Hauptfoto einer Art: das erste Foto, das das Tier bzw. die Pflanze selbst zeigt (nicht Larve, Laich, Fraßspuren …) */
const NEBEN = /larve|laich|kaulquappe|bäume|fressplatz|muschelbank|eingegraben|mehrere/i;
function hauptbild(a) { const l = a?.bilder || []; const b = l.find(x => !NEBEN.test(x.titel || "")) || l[0]; return b ? { src: b.src, r: (b.b || 16) / (b.h || 9), foto: b.foto || "" } : null; }

/* ---------- Zeichenhilfen ---------- */
const fsz = c => c.size * PT;
const hit = (i, x, y, w, h) => `<rect data-item="${i}" x="${r2(x)}" y="${r2(y)}" width="${r2(Math.max(1, w))}" height="${r2(Math.max(1, h))}" fill="#fff" fill-opacity="0"/>`;
const kasten = (x, y, s) => S.rect(x, y, s, s, { farbe: FARBE.tinte, d: .35, rx: .8 });
const kreuz = (cx, cy, s) => S.linie(cx - s * .35, cy - s * .35, cx + s * .35, cy + s * .35, { farbe: L, d: .6 }) + S.linie(cx + s * .35, cy - s * .35, cx - s * .35, cy + s * .35, { farbe: L, d: .6 });
const punkt = (x, y) => S.kreis(x, y, 1, { fill: FARBE.linie, farbe: "none" });
const g = (x, y, s) => `<g transform="translate(${r2(x)} ${r2(y)})">${s}</g>`;
/* Foto ganz zeigen (nie beschneiden): im Rahmen w × h einpassen, mittig */
function foto(b, x, y, w, h, ausr = "mitte") {
  if (!b) return "";
  const fw = Math.min(w, h * b.r), fh = fw / b.r, fx = x + (w - fw) / 2, fy = ausr === "unten" ? y + h - fh : y + (h - fh) / 2;
  return `<image href="${b.src}" x="${r2(fx)}" y="${r2(fy)}" width="${r2(fw)}" height="${r2(fh)}" preserveAspectRatio="xMidYMid meet"/>`;
}
/* Wörterkasten (gemischte Wörter) */
function speicher(c, woerter) {
  const o = { fam: c.fam, size: Math.min(c.size, 13) }, abst = 8, reihen = [[]]; let bx = 0;
  for (const w of woerter) { const b = txtBreite(w, o); if (bx && bx + abst + b > c.w - 8) { reihen.push([]); bx = 0; } reihen[reihen.length - 1].push([w, b]); bx += (bx ? abst : 0) + b; }
  const lh = o.size * PT * 1.7, hh = reihen.length * lh + 3;
  let svg = S.rect(.2, .2, c.w - .4, hh, { farbe: FARBE.hell, rx: 2.5, d: .35 });
  reihen.forEach((r, z) => { const ges = r.reduce((s, [, b]) => s + b, 0) + abst * (r.length - 1); let x = (c.w - ges) / 2;
    for (const [w, b] of r) { svg += txt(x, 1.5 + z * lh + lh * .5 + o.size * PT * .36, w, o); x += b + abst; } });
  return { svg, h: hh + 4.5 };
}
/* kleine graue Quellenzeile */
function quellZeile(c, y, t) {
  const q = satz(t, { w: c.w, fam: c.fam, size: c.size * .58, farbe: FARBE.grau, lh: 1.25, x0: 0, y0: y + c.size * PT * .35, ohneHilfe: true });
  return { svg: q.svg, h: q.h + c.size * PT * .45 };
}
const fotografen = l => { const f = [...new Set(l.map(b => b?.foto).filter(Boolean).flatMap(x => x.split(/\s*\/\s*/)))]; return f.length ? " · Fotos: " + (f.length > 4 ? f.slice(0, 4).join(", ") + " u. a." : f.join(", ")) : ""; };
const teileFuer = (...a) => AB.teileFuer(...a);
/* kurze Schreibfelder: Standard einfache Linie („4“), wählbar kariert, frei oder wie das Blatt (AB.kurzFeld in bausteine-sache2.js) */
const linG = (d, c) => { if (d.lin == null) d.lin = "4"; return d.lin && LINEATUR[d.lin] ? d.lin : c.lin; };
const KF = (d, c, w, z, o) => AB.kurzFeld(linG(d, c), w, z, c, o);
const probeKF = (d, c) => AB.kurzFeld(linG(d, c), 40, 1, c, { probe: true });
const LIN_F = (wenn) => ({ t: "lin", k: "lin", l: "Schreiblinien", wenn });
const NR_F = (wenn) => ({ t: "wahl", k: "nrFeld", l: "Zahlen schreiben", o: [["frei", "In Kästchen"], ["k5", "Kariert"]], wenn });
/* Wort auf eine Linie setzen, passend verkleinert */
function aufLinie(t, x, y, w, size, fam, farbe = L, anchor) {
  const tb = txtBreite(t, { fam, size }), sz = tb > w ? size * w / tb : size;
  return txt(anchor === "mitte" ? x + w / 2 : x, y, t, { fam, size: sz, farbe, ...(anchor === "mitte" ? { anchor: "mitte" } : {}) });
}
/* Auswahl: Liste aus einem Vorrat, mit Anzahl, Mischen und „Auswahl beim Mischen behalten“ (wie die übrigen Themen-Bausteine) */
function auswahlGen(d, pool, nStd, waehle, extraSig = []) {
  const sig = JSON.stringify([d.items, +d.n, AB.behalten(d), ...extraSig]), nochmal = sig === d._sig;
  if (d._items && JSON.stringify(d.items) !== JSON.stringify(d._items)) d.wahlFest = true;
  const n = Math.max(1, Math.min(pool.length, +d.n || nStd));
  let l = (d.items || []).filter(x => pool.includes(x));
  if (d._pool !== JSON.stringify(extraSig)) { if (!AB.behalten(d) || !l.length) l = []; }
  if (!l.length || (nochmal && !AB.behalten(d))) l = waehle(pool, n);
  else if (nochmal) l = mischen(l);
  else if (d._n != null && +d.n !== d._n) { if (n < l.length) l = l.slice(0, n); else l = [...l, ...mischen(pool.filter(x => !l.includes(x))).slice(0, n - l.length)]; }
  d.items = l; d.n = l.length; d._items = [...l]; d._n = d.n; d._pool = JSON.stringify(extraSig);
  d._sig = JSON.stringify([d.items, +d.n, AB.behalten(d), ...extraSig]);
  d.mix = Array.from({ length: 40 }, () => Math.random());
}
/* per Rechtsklick entfernte Elemente: Auswahl fest übernehmen */
function auswahlRender(d) { if (d._items && JSON.stringify(d.items) !== JSON.stringify(d._items)) { d.wahlFest = true; d.n = d.items.length; d._items = [...d.items]; d._n = d.n; d._sig = JSON.stringify([d.items, +d.n, AB.behalten(d), ...JSON.parse(d._pool || "[]")]); } }
const auswahlFeld = (pool, sp = 2) => ({ t: "eigen", k: "items", l: "Auswahl", html: d => { const an = new Set(d.items || []);
  return `<div class="ab-seg mehr raster" style="--sp:${sp}" data-mehrliste="items">${pool(d).map(([v, n]) => `<button data-v="${String(v).replace(/"/g, "&quot;")}" class="${an.has(v) ? "an" : ""}">${n}</button>`).join("")}</div>`; } });
/* Reihenfolge mischen, möglichst ohne dass etwas an seinem Platz bleibt */
function gemischt(n, mix) {
  const o = [...Array(n).keys()].sort((a, b) => (mix?.[a] ?? Math.random()) - (mix?.[b] ?? Math.random()));
  for (let r = 0; r < 4 && n > 1; r++) for (let i = 0; i < n; i++) if (o[i] === i) { const j = (i + 1) % n; [o[i], o[j]] = [o[j], o[i]]; }
  return o;
}
const ANW_SYM = (d, ANWS, SYMS, a, s) => { if (!d.anw || ANWS.includes(d.anw)) d.anw = a; if (!d.sym || !d.sym.length || (d.sym.length === 1 && SYMS.includes(d.sym[0]))) d.sym = [s]; };

/* ---------- Lebensraum-Symbole (wie die Steckbrief-Karten: Teich, See, Bach, Fluss, Meer) ---------- */
const LRM = {
  T: ["Teich", "#2f8a4e", "#e4f2e8", '<ellipse cx="12" cy="16" rx="10" ry="4.5"/><path d="M9 16V6"/><rect x="7.7" y="3" width="2.6" height="5" rx="1.3"/><path d="M14 15c0-3 1-5 3-7"/>'],
  S: ["See", "#16808a", "#e0f1f2", '<path d="M2 12.5 7 6l3.5 4 2.5-3 9 5.5"/><path d="M2 16.5c2.5 0 3.5-1.2 5-1.2s2.5 1.2 5 1.2 3.5-1.2 5-1.2 2.5 1.2 5 1.2"/><path d="M5 20.5c2 0 2.8-1 4-1s2 1 4 1 2.8-1 4-1 2 1 3 1"/>'],
  B: ["Bach", "#3c9fd6", "#e5f3fb", '<path d="M2 10c2.5 0 3-3 5.5-3S10 12 13 12s3-3.5 5.5-3.5H22"/><ellipse cx="6.5" cy="17.5" rx="2.4" ry="1.5"/><ellipse cx="13.5" cy="18.5" rx="2.8" ry="1.7"/><ellipse cx="19.8" cy="16.8" rx="1.7" ry="1.2"/>'],
  F: ["Fluss", "#2566b0", "#e2ebf6", '<path d="M2 7.5c3 0 3-3 6-3s3 6 6 6 2-3 4-3"/><path d="M2 14.5c3 0 3-3 6-3s3 6 6 6 2-3 4-3"/><path d="M19 11h3.5m-2-2 2 2-2 2"/>'],
  M: ["Meer", "#1d4f91", "#e1e8f3", '<path d="M2 18c2.5 0 3.5-1.5 5-1.5S9.5 18 12 18s3.5-1.5 5-1.5 2.5 1.5 5 1.5"/><path d="M3 14c1-5 5-9 10-9 4 0 6 3 4.5 5.5-1 1.6-3.5 1.6-4-.5"/>'],
};
/* Farben abschaltbar: GRAU = true zeichnet die Lebensraum-Marken und Spaltenköpfe in Grau (druckerfreundlich) */
let GRAU = false;
const LRF = (code, k) => GRAU ? (k === 1 ? "#7d868f" : "#f1f3f4") : LRM[code][k];
function lrSym(code, x, y, gr) {
  const m0 = LRM[code]; if (!m0) return "";
  const m = [m0[0], LRF(code, 1), LRF(code, 2), m0[3]];
  return `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(gr)}" height="${r2(gr)}" rx="${r2(gr * .28)}" fill="${m[2]}"/><g transform="translate(${r2(x + gr * .12)} ${r2(y + gr * .12)}) scale(${r2(gr * .76 / 24 * 1000) / 1000})" fill="none" stroke="${m[1]}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${m[3]}</g>`;
}
/* Symbole nebeneinander, mittig um cx */
const lrSyms = (codes, cx, y, gr) => { const w = codes.length * gr + (codes.length - 1) * gr * .2; return codes.map((k, i) => lrSym(k, cx - w / 2 + i * gr * 1.2, y, gr)).join(""); };

/* Tabelle zum Ankreuzen: Zeilen (Foto und/oder Name) × Spalten (Symbole/Foto und Name im Kopf); mehrere Kreuze je Zeile möglich.
   kopf: [{ t, sym?: [Codes], bild? }], zeilen: [{ t, bild?, ok: [Spalten] }] */
function kreuzTabelle(c, kopf, zeilen, o = {}) {
  const n = kopf.length, s = 5, gap = c.w < 120 ? 1.5 : 2, hs = c.size * .8, oh = { fam: c.fam, size: hs };
  const wortMax = t => Math.max(0, ...String(t).split(/\s+/).map(w => txtBreite(w, oh)));
  const kopfBild = kopf.some(k => k.bild), symH = kopf.some(k => k.sym) ? Math.min(7, fsz(c) * 1.35) : 0;
  let cw = Math.max(s + 4, ...kopf.map(k => wortMax(k.t) + 2), kopfBild ? 24 : 0, symH ? symH * 2.6 : 0);
  const mitBild = zeilen.some(z => z.bild), nurBild = mitBild && zeilen.every(z => !z.t);
  const pw = mitBild ? (nurBild ? 32 : 26) * (c.w < 120 ? (nurBild ? .7 : .55) : 1) : 0, ph = mitBild ? pw * .58 : 0;
  const twMin = nurBild ? 0 : Math.min(c.w * .45, Math.max(30, ...zeilen.map(z => wortMax(z.t || ""))));
  const platz = c.w - pw - (pw ? 2.5 : 0) - twMin - 3;
  if (n * cw + (n - 1) * gap > platz) cw = Math.max(s + 2.5, (platz - (n - 1) * gap) / n);
  /* zu schmal für waagerechte Spaltenköpfe (ohne Fotos): Köpfe senkrecht stellen statt winzig zu schreiben */
  const senk = !kopfBild && kopf.some(k => wortMax(k.t) + 2 > cw * 1.25);
  if (senk) cw = Math.max(s + 3, symH + 1, hs * PT * 1.6);
  const spW = n * cw + (n - 1) * gap, x0 = c.w - spW, tw = Math.max(10, x0 - pw - (pw ? 2.5 : 0) - 3);
  let y = 0, svg = "";
  // Kopf
  if (senk) {
    const hk = { fam: c.fam, size: hs, farbe: o.kopfFarbe || FARBE.grau }, kw = Math.max(...kopf.map(k => txtBreite(k.t, hk))), kh = kw + (symH ? symH + 1.5 : 0) + 1;
    kopf.forEach((k, i) => { const cx = x0 + i * (cw + gap) + cw / 2;
      if (symH) svg += lrSyms(k.sym || [], cx, 0, Math.min(symH, cw - 1));
      svg += `<g transform="translate(${r2(cx + hs * PT * .35)} ${r2(kh)}) rotate(-90)">${txt(0, 0, k.t, hk)}</g>`; });
    y = kh + 2;
  }
  const kt = senk ? [] : kopf.map(k => satz(k.t, { w: cw, fam: c.fam, size: wortMax(k.t) + 2 > cw ? hs * cw / (wortMax(k.t) + 2) : hs, lh: 1.1, align: "mitte", farbe: o.kopfFarbe || FARBE.grau, b: !!o.kopfFett, x0: 0, y0: 0 }));
  const bh = kopfBild ? Math.min(16, cw * .62) : 0, kh = senk ? 0 : bh + (bh ? 1.5 : 0) + symH + (symH ? 1.2 : 0) + Math.max(...kt.map(t => t.h));
  if (!senk) kopf.forEach((k, i) => {
    const x = x0 + i * (cw + gap); let yy = kh - kt[i].h - (symH ? symH + 1.2 : 0) - (bh ? bh + 1.5 : 0);
    if (bh) { svg += foto(k.bild, x, yy, cw, bh, "unten"); yy += bh + 1.5; }
    if (symH) { svg += lrSyms(k.sym || [], x + cw / 2, yy, Math.min(symH, (cw - 1) / Math.max(1, (k.sym || []).length * 1.2 - .2))); yy += symH + 1.2; }
    svg += g(x, yy, kt[i].svg);
  });
  if (!senk) y = kh + 2; const br = [];
  /* ein einzelnes Wort passt nicht in die Textspalte: etwas kleiner (höchstens auf 80 %), statt mitten im Wort zu trennen */
  const lw0 = Math.max(0, ...zeilen.map(z => Math.max(0, ...String(z.t || "").split(/\s+/).map(w => txtBreite(w, { fam: c.fam, size: c.size })))));
  const ot = { fam: c.fam, size: lw0 > tw ? Math.max(c.size * .8, c.size * tw / lw0) : c.size };
  zeilen.forEach((z, i) => {
    const tt = z.t ? satz(z.t, { w: tw, ...ot, x0: 0, y0: 0 }) : { h: 0, svg: "" };
    const rh = Math.max(o.zeile || 10, tt.h + 4, ph + 2.5), my = y + rh / 2;
    svg += hit(i, 0, y, c.w, rh);
    if (pw) svg += foto(z.bild, 0, my - ph / 2, pw, ph);
    if (z.t) svg += g(pw ? pw + 2.5 : 0, my - tt.h / 2, tt.svg);
    kopf.forEach((_, q) => { const cx = x0 + q * (cw + gap) + cw / 2; svg += kasten(cx - s / 2, my - s / 2, s); if (c.loes && z.ok.includes(q)) svg += kreuz(cx, my, s * 1.3); });
    svg += S.linie(0, y + rh, c.w, y + rh, { farbe: FARBE.hell, d: .25 }); y += rh; br.push(y);
  });
  return { h: y, svg, br };
}

/* =====================================================================
   1. Wer lebt wo?
   ===================================================================== */
const GRUPPEN = [["alle", "Gemischt"], ["Säugetiere", "Säugetiere"], ["Vögel", "Vögel"], ["Reptilien und Amphibien", "Amphibien und Reptilien"], ["Fische", "Fische"], ["Wirbellose", "Wirbellose"], ["Pflanzen", "Pflanzen"]];
/* Spalten: grob (stehend / fließend / Meer) oder genau (Teich, See, Bach, Fluss, Meer) */
const GROB = [["st", "stehendes Gewässer", ["T", "S"]], ["fl", "fließendes Gewässer", ["B", "F"]], ["me", "Meer", ["M"]]];
const GENAU = ["T", "S", "B", "F", "M"].map(k => [k, LRM[k][0], [k]]);
const spaltenVon = d => d.ebene === "genau" ? GENAU : GROB;
const okVon = (d, a) => spaltenVon(d).map((s, i) => s[2].some(k => (a.lr || []).includes(k)) ? i : -1).filter(i => i >= 0);
function wlwPool(d) {
  const l = [...tpw().values()].filter(a => a.kern && a.bilder?.length && (a.lr || []).length && (d.gruppe === "alle" || !d.gruppe || a.gruppe === d.gruppe));
  return l.filter(a => d.ebene === "genau" || d.eindeutig === false || okVon(d, a).length === 1);
}
/* ausgewogen: reihum aus den Spalten wählen, damit nicht fast alles „Meer“ ist */
function wlwWaehle(d) {
  return (pool, n) => {
    const A = tpw(), nach = spaltenVon(d).map((_, i) => mischen(pool.filter(id => okVon(d, A.get(id))[0] === i)));
    const out = []; let k = Math.floor(Math.random() * nach.length);
    while (out.length < n && nach.some(x => x.length)) { const q = nach[k % nach.length]; if (q.length) out.push(q.shift()); k++; }
    return mischen(out);
  };
}
const WLW_MODI = [
  ["tabelle", "Ankreuzen", "Wo leben die Tiere und Pflanzen? Kreuze an.", "ankreuzen", "M3 4h18v16H3zM3 9h18M9 4v16M15 4v16"],
  ["sortieren", "Einsortieren", "Wo leben sie? Schreibe die Namen in die richtige Spalte.", "schreiben", "M3 4h5v16H3zM10 4h5v16h-5zM17 4h4v16h-4z"],
  ["verbinden", "Verbinden", "Wo leben sie? Verbinde.", "verbinden", "M5 6.6a1.4 1.4 0 1 0 .01 0M19 16.6a1.4 1.4 0 1 0 .01 0M7 8c4 2 7 6 10 8"],
];
const WLW_NUM = "Wo leben sie? Schreibe die Nummern in die richtige Spalte.";
const WLW_ANW = [...WLW_MODI.map(m => m[2]), WLW_NUM, "Wo leben die Tiere? Kreuze an.", "Wo leben die Pflanzen? Kreuze an."];
const WLW_SYM = WLW_MODI.map(m => m[3]);
const nameVon = a => a.name;
baustein("werlebtwo", {
  name: "Wer lebt wo?", kat: "sache", versteckt: true, such: "wer lebt wo lebensraum teich see bach fluss meer stehendes fließendes gewässer zuordnen ankreuzen sortieren tiere pflanzen wasser",
  ic: "M2 18c2.5 0 3.5-1.5 5-1.5S9.5 18 12 18s3.5-1.5 5-1.5 2.5 1.5 5 1.5M8 13V6M16 13V4M5 9h6M13 7h6",
  neu: () => ({ anw: WLW_MODI[0][2], sym: ["ankreuzen"], modus: "tabelle", ebene: "grob", eindeutig: true, gruppe: "alle", n: 8, items: [], fest: false, zeige: "beides", quelle: true, lin: "4", nrFeld: "frei" }),
  anw: WLW_MODI[0][2],
  stufen: { leicht: { ebene: "grob", eindeutig: true, modus: "tabelle" }, mittel: { ebene: "grob", eindeutig: false, modus: "tabelle" }, knifflig: { ebene: "genau", modus: "tabelle" } },
  f: [
    { t: "wahl", k: "modus", l: "Aufgabe", o: WLW_MODI.map(m => [m[0], m[1]]), gen: true },
    { t: "wahl", k: "ebene", l: "Lebensräume", o: [["grob", "Stehend · fließend · Meer"], ["genau", "Teich · See · Bach · Fluss · Meer"]], gen: true },
    { t: "an", k: "eindeutig", l: "Nur Arten aus einem Lebensraum", gen: true, wenn: d => d.ebene !== "genau" },
    { t: "wahl", k: "gruppe", l: "Gruppe", o: GRUPPEN, gen: true },
    { t: "wahl", k: "zeige", l: "Zeigen", o: [["beides", "Foto und Name"], ["bild", "Nur Foto"], ["wort", "Nur Name"]], gen: true },
    { t: "zahl", k: "n", l: "Anzahl", min: 2, max: 16, gen: true },
    { t: "an", k: "farbig", l: "Farbig", standard: true },
    { t: "wuerfel", l: "Neu mischen" },
    auswahlFeld(d => wlwPool(d).map(a => [a.id, a.name]).sort((a, b) => a[1].localeCompare(b[1], "de"))),
    { t: "an", k: "wahlFest", l: "Auswahl beim Mischen behalten", gen: true },
    LIN_F(d => d.modus === "sortieren" && d.zeige === "wort"), NR_F(d => d.modus === "sortieren" && d.zeige !== "wort"),
    { t: "an", k: "quelle", l: "Quelle angeben" },
  ],
  gen(d) {
    const pool = wlwPool(d).map(a => a.id);
    auswahlGen(d, pool, 8, wlwWaehle(d), [d.modus, d.ebene, d.eindeutig !== false, d.gruppe]);
    const m = WLW_MODI.find(x => x[0] === d.modus) || WLW_MODI[0];
    const pfl = d.gruppe === "Pflanzen", tiere = d.gruppe !== "alle" && !pfl;
    let a = m[2];
    if (d.modus === "sortieren" && d.zeige !== "wort") a = WLW_NUM;
    if (d.modus === "tabelle" && tiere) a = "Wo leben die Tiere? Kreuze an.";
    if (d.modus === "tabelle" && pfl) a = "Wo leben die Pflanzen? Kreuze an.";
    ANW_SYM(d, WLW_ANW, WLW_SYM, a, m[3]);
  },
  render(d, c) {
    GRAU = d.farbig === false;
    if (!d.items?.length) this.gen(d); else auswahlRender(d);
    const A = tpw(), l = d.items.map(id => A.get(id)).filter(Boolean);
    if (!l.length) return { h: 10, svg: txt(0, 6, "Keine passenden Arten.", { fam: c.fam, size: c.size * .85, farbe: FARBE.grau }), br: [] };
    const r = (WLW_R[d.modus] || WLW_R.tabelle)(d, c, l);
    if (d.quelle !== false) {
      const seiten = [...new Set(l.map(a => a.seiten))].sort((a, b) => parseInt(a) - parseInt(b));
      const q = quellZeile(c, r.h, "Quelle: " + BUCH + ", S. " + seiten.join(", ") + (d.zeige !== "wort" ? fotografen(l.map(hauptbild)) : ""));
      r.svg += q.svg; r.h += q.h;
    }
    return r;
  },
});
const WLW_R = {
  tabelle(d, c, l) {
    const sp = spaltenVon(d), zb = d.zeige !== "wort", zn = d.zeige !== "bild";
    return kreuzTabelle(c, sp.map(s => ({ t: s[1], sym: s[2] })), l.map(a => ({ t: zn ? nameVon(a) : "", bild: zb ? hauptbild(a) : null, ok: okVon(d, a) })));
  },
  sortieren(d, c, l) {
    const sp = spaltenVon(d), k = sp.length, nummern = d.zeige !== "wort", o = { fam: c.fam, size: c.size };
    let y = 0, svg = ""; const br = [];
    // oben: Wörter oder nummerierte Bildkarten
    if (!nummern) { const ws = speicher(c, gemischt(l.length, d.mix).map(i => nameVon(l[i]))); svg += ws.svg; y += ws.h; }
    else {
      const mitName = d.zeige === "beides", kw0 = mitName ? 30 : 26, R = AB.raster(l.length, c.w, kw0, 4), kh = R.zw * .6, nh = mitName ? fsz(c) * .85 * 2.4 : 0;
      l.forEach((a, i) => {
        const p = R.pos(i), x = p.x, yy = y + p.z * (kh + nh + 4);
        svg += hit(i, x, yy, R.zw, kh + nh) + foto(hauptbild(a), x, yy, R.zw, kh);
        svg += S.kreis(x + 2.6, yy + 2.6, 2.4, { fill: "#fff", farbe: FARBE.tinte, d: .35 }) + txt(x + 2.6, yy + 2.6 + fsz(c) * .27, String(i + 1), { fam: c.fam, size: c.size * .7, anchor: "mitte", b: true });
        if (mitName) { const t = satz(nameVon(a), { w: R.zw, fam: c.fam, size: c.size * .78, align: "mitte", lh: 1.1, x0: x, y0: 0 }); svg += g(0, yy + kh + 1, t.svg); }
      });
      y += R.zeilen * (kh + nh + 4) + 1; br.push(y);
    }
    // Spalten: Namen auf Schreiblinien; Nummern frei (Kasten) oder kariert
    const gap = 3, cw = (c.w - gap * (k - 1)) / k, pr = probeKF(d, c), gs = pr.size;
    const inh0 = sp.map((_, q) => l.map((a, i) => okVon(d, a).includes(q) ? (nummern ? String(i + 1) : nameVon(a)) : null).filter(x => x != null));
    const wv0 = cw - 6 - (cw - 4 >= 30 ? pr.x0 || 0 : 0);
    const inh = nummern ? inh0 : inh0.map(l0 => l0.flatMap(t => teileFuer(t, wv0, gs, c.fam)));
    const symH = Math.min(7, fsz(c) * 1.35), ks = c.size * .85, kt = sp.map(s => satz(s[1], { w: cw - 3, fam: c.fam, size: ks, b: true, align: "mitte", lh: 1.1, x0: 0, y0: 0 }));
    const kh = symH + 1.5 + Math.max(...kt.map(t => t.h)) + 2.5;
    /* Nummern: Platz für alle Nummern (je Ziffer ein Kästchen bzw. Zeilen mit Komma) und eine Reihe Luft */
    const karo = d.nrFeld === "k5", kz = 5, kSp = Math.max(2, Math.floor((cw - 4) / kz));
    const karoPos = q => { const out = []; let r = 0, x = 0; for (const t of inh[q]) { if (x && x + 1 + t.length > kSp) { r++; x = 0; } else if (x) x++; out.push([t, r, x]); x += t.length; } return { out, zeilen: r + 1 }; };
    const nrZ = q => karo ? karoPos(q).zeilen : Math.max(1, Math.ceil(txtBreite(inh[q].join(", "), { fam: c.fam, size: c.size }) / (cw - 8)));
    const zeilenN = nummern ? Math.max(...sp.map((_, q) => nrZ(q))) + 1 : Math.max(2, Math.max(...inh.map(x => x.length)) + 1);
    const bodyH = nummern ? (karo ? zeilenN * 2 * kz : zeilenN * fsz(c) * 1.9 + 3) : KF(d, c, cw - 4, zeilenN, { probe: true }).h;
    sp.forEach((s, q) => {
      const x = q * (cw + gap), farbe = LRF(s[2][0], 1), yb = y + kh + 2;
      svg += S.rect(x, y, cw, kh + bodyH + 4, { farbe, d: .45, rx: 2 }) + `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(cw)}" height="${r2(kh)}" rx="2" fill="${LRF(s[2][0], 2)}"/>`;
      svg += lrSyms(s[2], x + cw / 2, y + 1.5, symH) + g(x + 1.5, y + symH + 2.8, kt[q].svg);
      if (!nummern) {
        const Lz = KF(d, c, cw - 4, zeilenN, { ohneRahmen: true }); svg += g(x + 2, yb, Lz.svg);
        if (c.loes) inh[q].forEach((t, j) => { if (Lz.grund[j] != null) svg += aufLinie(t, x + 2 + (Lz.x0 || 0) + 1, yb + Lz.grund[j], cw - 6 - (Lz.x0 || 0), gs, c.fam); });
      } else if (karo) {
        const bwK = kSp * kz, xk = x + (cw - bwK) / 2;
        svg += S.karo(xk, yb, bwK, zeilenN * 2 * kz, kz, { farbe: "#9fb0bf", d: .18 });
        if (c.loes) { const oz = { fam: c.fam, size: kz / PT * .78, farbe: L, anchor: "mitte" };
          for (const [t, r, x0] of karoPos(q).out) [...t].forEach((ch, j) => { svg += txt(xk + (x0 + j + .5) * kz, yb + (2 * r + 1) * kz + kz * .82, ch, oz); }); }
      } else if (c.loes) {
        const t = satz(inh[q].join(", "), { w: cw - 8, fam: c.fam, size: c.size, farbe: L, align: "mitte", lh: 1.9, x0: x + 4, y0: yb + 1.5, ohneHilfe: true }); svg += t.svg;
      }
    });
    y += kh + bodyH + 6; br.push(y);
    return { h: y, svg, br };
  },
  verbinden(d, c, l) {
    const sp = spaltenVon(d), zb = d.zeige !== "wort", zn = d.zeige !== "bild", o = { fam: c.fam, size: c.size };
    const pw = zb ? (zn ? 22 : 28) : 0, ph = pw * .58, nw = zn ? Math.min(c.w * .4, Math.max(...l.map(a => txtBreite(nameVon(a), o))) + 2) : 0;
    const lw = pw + (pw && nw ? 2.5 : 0) + nw, rh = Math.max(10, ph + 3, fsz(c) * 1.9), H = l.length * rh;
    const symH = Math.min(7, fsz(c) * 1.35), zw = Math.max(...sp.map(s => txtBreite(s[1], { ...o, size: c.size * .9 }))) , rw = Math.min(c.w * .34, Math.max(26, zw + 2));
    const rx = c.w - rw, dx1 = lw + 3, dx2 = rx - 3.5;
    let svg = "";
    const pos = l.map((a, i) => i * rh + rh / 2);
    l.forEach((a, i) => {
      const my = pos[i];
      svg += hit(i, 0, i * rh, dx1 + 2, rh);
      if (pw) svg += foto(hauptbild(a), 0, my - ph / 2, pw, ph);
      if (nw) { const t = satz(nameVon(a), { w: nw, ...o, x0: 0, y0: 0 }); svg += g(pw ? pw + 2.5 : 0, my - t.h / 2, t.svg); }
      svg += punkt(dx1, my);
    });
    // Ziele: gleichmäßig über die Höhe verteilt
    const kh = symH + 1.2 + fsz(c) * 2.3, schritt = Math.max(kh + 4, H / sp.length), y0 = Math.max(0, (H - schritt * sp.length) / 2);
    const ziel = sp.map((s, q) => {
      const yy = y0 + q * schritt + (schritt - kh) / 2, my = yy + kh / 2;
      svg += `<rect x="${r2(rx)}" y="${r2(yy)}" width="${r2(rw)}" height="${r2(kh)}" rx="2" fill="${LRF(s[2][0], 2)}"/>` + lrSyms(s[2], rx + rw / 2, yy + 1.2, symH);
      const t = satz(s[1], { w: rw - 2, fam: c.fam, size: c.size * .9, align: "mitte", lh: 1.05, b: true, x0: 0, y0: 0 }); svg += g(rx + 1, yy + symH + 2, t.svg);
      svg += punkt(dx2, my); return my;
    });
    if (c.loes) l.forEach((a, i) => okVon(d, a).forEach(q => { svg += S.linie(dx1 + 1.3, pos[i], dx2 - 1.3, ziel[q], { farbe: L, d: .45 }); }));
    const h = Math.max(H, y0 + schritt * sp.length);
    return { h, svg, br: [] };
  },
};

/* =====================================================================
   2. Aufbau beschriften – Zeichnungen der Umschlagklappen (Pflanze, Vogel, Insekt, Schnecke)
   Positionen der Original-Beschriftungen (Anteile der Bildbreite/-höhe), in der Reihenfolge des Buchs.
   a = wo die Hinweislinie ansetzt: l = links (Feld wächst nach rechts), r = rechts (Feld wächst nach links), m = mittig.
   z = Zeilen wie im Buch; die Klammer-Zeile (Fachwort) erscheint nur, wenn „Fachwörter in Klammern“ an ist.
   ===================================================================== */
const KL = "bilder/sachunterricht/gewaesser-tpw/gewaesser-erkunden/";
const AUFBAU = {
  pflanze: { name: "Aufbau einer Pflanze", bild: KL + "pflanze-aufbau-leer.webp", px: [1212, 1940], gr: 175, oben: .1, seite: "321", l: [
    ["Blüte", .8255, .1318, .0624, .0234, "l"], ["Kelch", .8255, .1809, .0642, .0234, "l"], ["Stängel", .8255, .23, .0901, .0234, "l"], ["Narbe", .8255, .2792, .073, .0234, "l"],
    ["Griffel", .8255, .3283, .0748, .0234, "l"], ["Kronblatt", .8255, .3774, .1125, .0234, "l"], ["Staubblatt", .8255, .4278, .1248, .0234, "l"], ["Fruchtknoten", .8255, .4676, .1576, .0234, "l"],
    ["Kelchblatt", .8255, .5167, .1201, .0234, "l"], ["Staubbeutel", .8255, .6027, .1443, .0234, "l"], ["Staubfaden", .8255, .6553, .1372, .0234, "l"], ["Blattrand", .8255, .7361, .1119, .0234, "l"],
    ["Blattnerven", .8255, .7764, .139, .0234, "l"], ["Wurzel", .8255, .8975, .083, .0234, "l"], ["Blatt", .487, .7624, .0644, .0233, "r"]] },
  vogel: { name: "Vogel", bild: KL + "vogel-aufbau-leer.webp", px: [1195, 1368], gr: 130, seite: "322", l: [
    ["Hinterkopf", .8487, .1752, .1264, .0326, "l"], ["Nacken", .8487, .3117, .0893, .0326, "l"], ["Rücken", .8487, .4483, .0868, .0326, "l"], ["Bürzel", .8487, .5849, .0745, .0326, "l"],
    ["Schwanz", .8487, .6874, .1054, .0326, "l"], ["Scheitel", .2326, .0243, .0934, .0326, "r"], ["Ohrdecken", .4113, .0263, .1295, .0326, "l"]] },
  insekt: { name: "Insekt", bild: KL + "insekt-aufbau-leer.webp", px: [806, 606], gr: 95, seite: "322", l: [
    ["Kopf", .026, .1945, .0823, .0736, "r"], [["Brust", "(Thorax)"], .026, .3191, .1038, .0736, "r", .0771], ["Flügeldeckel", .026, .5645, .1331, .0736, "r"],
    [["Mundwerkzeug", "(Mandibeln)"], .7126, -.0081, .2891, .0736, "l", .0759], ["Facettenaugen", .7126, .2625, .2634, .0736, "l"], ["Antenne", .7126, .3864, .151, .0736, "l"],
    [["3 Beinpaare", "(6 Beine)"], .7077, .5978, .213, .0736, "l", .0771]] },
  schnecke: { name: "Schnecke", bild: KL + "schnecke-aufbau-leer.webp", px: [679, 545], gr: 90, oben: .04, seite: "322", l: [
    ["Auge", .1493, .1807, .1108, .0819, "l"], ["Fühler", .2842, .2611, .1305, .0819, "l"], ["Fühler", .0765, .8739, .1305, .0819, "m"],
    ["Kopf", .4083, .8739, .0978, .0819, "m"], ["Fuß", .8835, .8739, .077, .0819, "m"], ["Gehäuse", .7839, .0695, .1843, .0819, "m"]] },
};
/* Beschriftung als Datensatz: Zeilen je nach Klammer-Schalter */
const zeilenVonL = (b, klammer) => Array.isArray(b[0]) ? (klammer ? b[0] : [b[0][0]]) : [b[0]];
const wortVonL = (b, klammer) => zeilenVonL(b, klammer).join(" ");
const AB_MODI = [
  ["felder", "Auf dem Bild", "Beschrifte die Zeichnung.", "schreiben"],
  ["nummern", "Nummern und Liste", "Schreibe die Namen zu den Zahlen.", "schreiben"],
];
const AB_ANW = AB_MODI.map(m => m[2]), AB_SYMS = AB_MODI.map(m => m[3]);
baustein("aufbaubild", {
  name: "Aufbau beschriften", kat: "sache", versteckt: true, such: "beschriften aufbau pflanze blüte vogel insekt käfer schnecke körperteile zeichnung wortspeicher",
  ic: "M7 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM11 9h5M16 9h5M7 13v7M14 15h7",
  neu: () => ({ anw: AB_MODI[0][2], sym: ["schreiben"], bild: "pflanze", modus: "felder", n: 15, leer: [], speicher: true, klammer: false, gr: 0, quelle: true, lin: "4" }),
  anw: AB_MODI[0][2],
  f: [
    { t: "wahl", k: "bild", l: "Zeichnung", o: Object.entries(AUFBAU).map(([k, v]) => [k, v.name]), gen: true },
    { t: "wahl", k: "modus", l: "Schreiben", o: AB_MODI.map(m => [m[0], m[1]]), gen: true },
    { t: "zahl", k: "n", l: "Lücken", min: 1, max: 15, gen: true },
    { t: "wuerfel", l: "Andere Lücken" },
    { t: "an", k: "speicher", l: "Wortspeicher" },
    { t: "an", k: "klammer", l: "Fachwörter in Klammern", wenn: d => d.bild === "insekt" },
    { t: "zahl", k: "gr", l: "Bildhöhe (mm)", min: 40, max: 240, step: 5 },
    LIN_F(d => d.modus === "nummern"),
    { t: "an", k: "quelle", l: "Quelle angeben" },
  ],
  gen(d) {
    const B = AUFBAU[d.bild] || AUFBAU.pflanze, k = B.l.length, sig = JSON.stringify([d.bild, +d.n]), nochmal = sig === d._sig;
    if (d._bild && d._bild !== d.bild) { d.n = k; d.gr = 0; }
    const n = Math.max(1, Math.min(k, +d.n || k));
    let l = (d.leer || []).filter(i => i < k);
    if (nochmal || (d._bild && d._bild !== d.bild) || !l.length) l = mischen([...Array(k).keys()]).slice(0, n);
    else if (l.length > n) l = l.slice(0, n); else if (l.length < n) l = [...l, ...mischen([...Array(k).keys()].filter(i => !l.includes(i))).slice(0, n - l.length)];
    d.leer = l.sort((a, b) => a - b); d.n = n; d._bild = d.bild; d._sig = JSON.stringify([d.bild, +d.n]);
    d.mix = Array.from({ length: 20 }, () => Math.random());
    const m = AB_MODI.find(x => x[0] === d.modus) || AB_MODI[0];
    ANW_SYM(d, AB_ANW, AB_SYMS, m[2], m[3]);
  },
  render(d, c) {
    if (!Array.isArray(d.leer) || !d.leer.length || d._bild !== d.bild) this.gen(d);
    const B = AUFBAU[d.bild] || AUFBAU.pflanze, klammer = !!d.klammer && d.bild === "insekt";
    let y = 0, svg = "";
    const leer = new Set(d.leer), lzw = d.leer.map(i => wortVonL(B.l[i], klammer));
    if (d.speicher !== false) { const ws = speicher(c, gemischt(lzw.length, d.mix).map(i => lzw[i])); svg += ws.svg; y += ws.h; }
    const r = d.modus === "nummern" ? aufbauNummern(d, c, B, leer, klammer) : aufbauFelder(d, c, B, leer, klammer);
    const y0 = y; svg += g(0, y, r.svg); y += r.h;
    if (d.quelle !== false) { const q = quellZeile(c, y, "Zeichnung: " + BUCH + ", S. " + B.seite); svg += q.svg; y += q.h; }
    return { h: y, svg, br: (r.br || []).map(b => b + y0).filter(b => b < y - 8) };
  },
});
/* Bildgröße so, dass Bild und Schreibfelder in die Breite passen */
function bildMasse(c, B, d, felder) {
  const ar = B.px[0] / (B.px[1] * (1 - (B.oben || 0)));
  let H = Math.max(30, +d.gr || B.gr), W = H * ar, bx = 0;
  for (let it = 0; it < 6; it++) {
    let lo = 0, hi = W;
    for (const f of felder(W, H)) { lo = Math.min(lo, f.x0); hi = Math.max(hi, f.x1); }
    const ges = hi - lo;
    if (ges <= c.w + .01) { bx = -lo + (c.w - ges) / 2; break; }
    const k = (c.w - (ges - W) * .0) / ges; H *= Math.min(.99, k); W = H * ar;
  }
  return { W, H, bx };
}
/* Zeichnung ohne den leeren Rand oben (dort stand im Buch die Überschrift); H = sichtbare Höhe */
let BID = 0;
function bildOhneRand(B, x, y, W, H) {
  const ob = B.oben || 0; if (!ob) return S.bild(B.bild, x, y, W, H);
  const HV = H / (1 - ob), id = "gwb" + (++BID) + Math.random().toString(36).slice(2, 6);
  return `<clipPath id="${id}"><rect x="${r2(x)}" y="${r2(y)}" width="${r2(W)}" height="${r2(H)}"/></clipPath><image href="${B.bild}" x="${r2(x)}" y="${r2(y - ob * HV)}" width="${r2(W)}" height="${r2(HV)}" preserveAspectRatio="xMidYMid meet" clip-path="url(#${id})"/>`;
}
function aufbauFelder(d, c, B, leer, klammer) {
  const o = { fam: c.fam, size: c.size };
  /* Platz zum Schreiben: etwa anderthalbmal so lang wie das gedruckte Wort; Felder mit gleichem Ansatz (eine Spalte) gleich lang */
  const need = (b, i) => Math.max(...zeilenVonL(b, klammer).map(t => txtBreite(t, o))) * (leer.has(i) ? 1.45 : 1.02) + 3;
  const spalte = b => b[5] + Math.round(b[1] * 20);
  const felder = (W, H) => {
    const lang = {}; B.l.forEach((b, i) => { if (b[5] !== "m") lang[spalte(b)] = Math.max(lang[spalte(b)] || 0, need(b, i)); });
    /* rechtsbündige Felder einer Spalte beginnen links an derselben Stelle */
    const rechts = {}; B.l.forEach(b => { if (b[5] === "l") rechts[spalte(b)] = Math.max(rechts[spalte(b)] ?? 0, b[1] * W + Math.max(b[3] * W, lang[spalte(b)])); });
    const links = {}; B.l.forEach(b => { if (b[5] === "r") links[spalte(b)] = Math.min(links[spalte(b)] ?? 1e9, b[1] * W + b[3] * W - lang[spalte(b)]); });
    return B.l.map((b, i) => {
      const zl = zeilenVonL(b, klammer), x = b[1] * W, w0 = b[3] * W, a = b[5];
      const x0 = a === "l" ? x : a === "r" ? Math.min(x, links[spalte(b)]) : x + w0 / 2 - Math.max(w0, need(b, i)) / 2;
      const lw = a === "l" ? Math.max(w0, rechts[spalte(b)] - x) : a === "r" ? x + w0 - x0 : Math.max(w0, need(b, i));
      const HV = H / (1 - (B.oben || 0));
      return { i, zl, x0, x1: x0 + lw, w: lw, y: (b[2] - (B.oben || 0)) * HV, h: b[4] * HV, dz: (b[6] || b[4]) * HV };
    });
  };
  const { W, H, bx } = bildMasse(c, B, d, felder), F = felder(W, H);
  let oben = 0, unten = H; for (const f of F) { oben = Math.min(oben, f.y - 1); unten = Math.max(unten, f.y + f.dz * (f.zl.length - 1) + f.h + 1.5); }
  const dy = -oben;
  let svg = bildOhneRand(B, bx, dy, W, H), bsp = "";
  const erstes = F.find(f => leer.has(f.i));
  for (const f of F) {
    f.zl.forEach((t, j) => {
      const base = dy + f.y + f.h * .8 + j * f.dz, sz = Math.min(c.size, f.h / PT * 1.05);
      if (leer.has(f.i)) {
        svg += S.linie(bx + f.x0, base + .6, bx + f.x1, base + .6, { farbe: FARBE.linie, d: .3 });
        if (c.loes) svg += aufLinie(t, bx + f.x0 + .5, base, f.w - 1, sz, c.fam);
      } else svg += aufLinie(t, bx + f.x0 + .5, base, f.w - 1, sz, c.fam, FARBE.tinte);
    });
    if (f === erstes) bsp = `<rect data-bsp="1" x="${r2(bx + f.x0 - .5)}" y="${r2(dy + f.y - 1)}" width="${r2(f.w + 1)}" height="${r2(f.h + f.dz * (f.zl.length - 1) + 2.5)}" fill="none" stroke="none"/>`;
  }
  return { h: unten + dy + 1, svg: svg + bsp };
}
function aufbauNummern(d, c, B, leer, klammer) {
  const ob = B.oben || 0, ar = B.px[0] / (B.px[1] * (1 - ob)), o = { fam: c.fam, size: c.size };
  let H = Math.max(30, +d.gr || B.gr), W = H * ar; if (W > c.w) { W = c.w; H = W / ar; }
  const HV = H / (1 - ob), bx = (c.w - W) / 2, rN = Math.min(3, Math.max(2.2, fsz(c) * .55)), dy = Math.max(0, ...B.l.map(b => -(b[2] - ob) * HV + 1));
  let svg = bildOhneRand(B, bx, dy, W, H), nr = 0; const num = new Map();
  B.l.forEach((b, i) => {
    const x = b[1] * W, w0 = b[3] * W, yy = dy + (b[2] - ob) * HV, hh = b[4] * HV, a = b[5];
    if (!leer.has(i)) { zeilenVonL(b, klammer).forEach((t, j) => { svg += aufLinie(t, bx + x, yy + hh * .8 + j * (b[6] || b[4]) * HV, Math.max(w0, txtBreite(t, o)), Math.min(c.size, hh / PT * 1.05), c.fam, FARBE.tinte); }); return; }
    num.set(i, ++nr);
    const cx = bx + (a === "l" ? x + rN : a === "r" ? x + w0 - rN : x + w0 / 2), cy = yy + hh * .5;
    svg += S.kreis(cx, cy, rN, { fill: "#fff", farbe: FARBE.tinte, d: .4 }) + txt(cx, cy + rN * .42, String(nr), { fam: c.fam, size: rN / PT * 1.05, anchor: "mitte", b: true });
  });
  let y = dy + H + 4;
  const pr = probeKF(d, c), gs = pr.size, liste = [...num.entries()];
  const ns = rN * 1.15, hausW = pr.x0 || 0;
  const ww = Math.max(...liste.map(([i]) => txtBreite(wortVonL(B.l[i], klammer), { fam: c.fam, size: gs }))) * 1.15 + ns * 2 + 6 + hausW;
  const sp = Math.max(1, Math.min(3, liste.length, Math.floor((c.w + 6) / (ww + 6)))), cw = (c.w - 6 * (sp - 1)) / sp, zeilen = Math.ceil(liste.length / sp);
  const br = [y - 2]; for (let z = 1; z <= zeilen; z++) br.push(y + z * (pr.h + 2));
  liste.forEach(([i, n], k) => {
    const s0 = Math.floor(k / zeilen), z = k % zeilen, x = s0 * (cw + 6), Lz = KF(d, c, cw - ns * 2 - 3, 1), yy = y + z * (Lz.h + 2);
    svg += S.kreis(x + ns, yy + Lz.grund[0] - fsz(c) * .35, ns, { fill: "#fff", farbe: FARBE.tinte, d: .4 }) + txt(x + ns, yy + Lz.grund[0] - fsz(c) * .35 + ns * .42, String(n), { fam: c.fam, size: ns / PT * 1.05, anchor: "mitte", b: true });
    svg += g(x + ns * 2 + 3, yy, Lz.svg);
    if (c.loes) svg += aufLinie(wortVonL(B.l[i], klammer), x + ns * 2 + 3 + (Lz.x0 || 0) + 1, yy + Lz.grund[0], cw - ns * 2 - 5 - (Lz.x0 || 0), gs, c.fam);
    if (k === 0) svg += `<rect data-bsp="1" x="${r2(x)}" y="${r2(yy)}" width="${r2(cw)}" height="${r2(Lz.h)}" fill="none" stroke="none"/>`;
  });
  const lh = pr.h + 2;
  return { h: y + zeilen * lh, svg, br };
}

/* =====================================================================
   3. Pflanzenzonen am See (Zeichnung S. 15): die vier Pflanzenzonen beschriften, Pflanzen zuordnen
   ===================================================================== */
const PZ_BILD = "bilder/sachunterricht/gewaesser-tpw/teich-see/pflanzenzonen-beschriften.webp", PZ_PX = [724, 596];
/* Zonenspalten der Zeichnung: Mitte (Anteil der Breite), Höhe der Zahl (dort stand im Buch die senkrechte Beschriftung) */
const ZONEN = [["Röhrichtgürtel", .163, .70], ["Schwimmblattzone", .339, .70], ["Unterwasserpflanzengürtel", .472, .70], ["Unterseeische Wiesen", .604, .70]];
/* Pflanzen mit der Zone, die das Buch nennt (tpw 15–16; Steckbriefe) */
const PZ_PFL = [
  ["tpw-schilfrohr", 0], ["tpw-breitblaettriger-rohrkolben", 0], ["tpw-gewoehnlicher-wasserdost", 0], ["tpw-kalmus", 0],
  ["tpw-weisse-seerose", 1], ["tpw-gelbe-teichrose", 1], ["tpw-wasser-knoeterich", 1], ["tpw-gewoehnliche-seekanne", 1], ["tpw-schwimmendes-laichkraut", 1],
  ["tpw-raues-hornblatt", 2], ["tpw-quirlblaettriges-tausendblatt", 2], ["tpw-durchwachsenes-laichkraut", 2], ["tpw-krauses-laichkraut", 2],
  ["tpw-armleuchteralge", 3],
];
const PZ_ANW = ["Wie heißen die Pflanzenzonen? Schreibe die Namen zu den Zahlen.", "In welcher Zone wächst die Pflanze? Kreuze an.", "Wie heißen die Pflanzenzonen? Schreibe die Namen zu den Zahlen. In welcher Zone wächst die Pflanze? Kreuze an."];
baustein("pflanzenzonen", {
  name: "Pflanzenzonen am See", kat: "sache", versteckt: true, such: "pflanzenzonen see teich ufer röhricht schilf seerose schwimmblatt unterwasserpflanzen armleuchteralge beschriften zuordnen",
  ic: "M3 8h18M5 8V4M7 8V3M12 8c0-1.5 2-1.5 2 0M3 8c5 4 10 9 18 12",
  neu: () => ({ anw: PZ_ANW[0], sym: ["schreiben"], zonen: true, pflanzen: false, speicher: true, n: 6, items: [], fest: false, zeige: "beides", quelle: true, lin: "4" }),
  anw: PZ_ANW[0],
  f: [
    { t: "an", k: "zonen", l: "Zonen beschriften", gen: true, wenn: d => d.pflanzen },
    { t: "an", k: "speicher", l: "Wortspeicher", wenn: d => d.zonen !== false },
    { t: "an", k: "pflanzen", l: "Pflanzen zuordnen", gen: true },
    { t: "wahl", k: "zeige", l: "Pflanzen", o: [["beides", "Foto und Name"], ["wort", "Nur Name"]], wenn: d => d.pflanzen },
    { t: "zahl", k: "n", l: "Anzahl", min: 2, max: 14, gen: true, wenn: d => d.pflanzen },
    { t: "wuerfel", l: "Neu mischen", wenn: d => d.pflanzen },
    { ...auswahlFeld(() => PZ_PFL.map(([id]) => [id, tpw().get(id)?.name || id])), wenn: d => d.pflanzen },
    { t: "an", k: "wahlFest", l: "Auswahl beim Mischen behalten", gen: true, wenn: d => d.pflanzen },
    LIN_F(d => d.zonen !== false),
    { t: "an", k: "quelle", l: "Quelle angeben" },
  ],
  gen(d) {
    if (d.zonen === false && !d.pflanzen) d.zonen = true;
    /* ausgewogen: reihum aus den Zonen */
    const waehle = (pool, n) => { const nach = [0, 1, 2, 3].map(z => mischen(pool.filter(id => PZ_PFL.find(p => p[0] === id)[1] === z))), out = []; let k = 0; while (out.length < n && nach.some(x => x.length)) { const q = nach[k++ % 4]; if (q.length) out.push(q.shift()); } return mischen(out); };
    auswahlGen(d, PZ_PFL.map(p => p[0]), 6, waehle, []);
    const a = d.zonen !== false && d.pflanzen ? PZ_ANW[2] : d.pflanzen ? PZ_ANW[1] : PZ_ANW[0];
    ANW_SYM(d, PZ_ANW, ["schreiben", "ankreuzen"], a, d.pflanzen && d.zonen === false ? "ankreuzen" : "schreiben");
  },
  render(d, c) {
    if (d.pflanzen && !d.items?.length) this.gen(d); else auswahlRender(d);
    const zon = d.zonen !== false, o = { fam: c.fam, size: c.size };
    let y = 0, svg = "";
    if (zon && d.speicher !== false) { const ws = speicher(c, gemischt(4, d.mix).map(i => ZONEN[i][0])); svg += ws.svg; y += ws.h; }
    // Zeichnung mit Zahlen in den Zonenspalten
    const pr = probeKF(d, c), gs = pr.size, ns0 = Math.min(3.4, Math.max(2.4, fsz(c) * .6)) * 1.1;
    const hausW = pr.x0 || 0;
    /* Liste neben der Zeichnung nur, wenn die Namen in voller Lineatur-Größe auf die Linien passen */
    const listeW = Math.max(...ZONEN.map(z => txtBreite(z[0], { fam: c.fam, size: gs }))) + ns0 * 2 + 3 + hausW + 3;
    const ar = PZ_PX[0] / PZ_PX[1], wNeben = c.w - listeW - 6, neben = zon && wNeben >= 70;
    const W = neben ? Math.min(wNeben, 110) : Math.min(c.w, zon ? 120 : 105, 95 * ar), H = W / ar, bx = neben ? 0 : (c.w - W) / 2, rN = Math.min(3.4, Math.max(2.4, fsz(c) * .6));
    svg += S.bild(PZ_BILD, bx, y, W, H);
    ZONEN.forEach((z, i) => { const cx = bx + z[1] * W, cy = y + z[2] * H; svg += S.kreis(cx, cy, rN, { fill: "#fff", farbe: FARBE.tinte, d: .45 }) + txt(cx, cy + rN * .42, String(i + 1), { fam: c.fam, size: rN / PT * 1.05, anchor: "mitte", b: true }); });
    let yNach = y + H + 4;
    if (zon) {
      const lx = neben ? W + 6 : 0, lw = neben ? c.w - W - 6 : c.w, ns = rN * 1.1;
      const lh0 = pr.h, ges = 4 * (lh0 + 2) - 2;
      let ly = neben ? y + Math.max(0, (H - ges) / 2) : y + H + 4;
      ZONEN.forEach((z, i) => {
        const hw = hausW && lw - ns * 2 - 3 >= 30 ? hausW : 0, teile = teileFuer(z[0], lw - ns * 2 - 6 - hw, gs, c.fam);
        const Lz = KF(d, c, lw - ns * 2 - 3, teile.length), cy = ly + Lz.grund[0] - fsz(c) * .35;
        svg += S.kreis(lx + ns, cy, ns, { fill: "#fff", farbe: FARBE.tinte, d: .4 }) + txt(lx + ns, cy + ns * .42, String(i + 1), { fam: c.fam, size: ns / PT * 1.05, anchor: "mitte", b: true });
        svg += g(lx + ns * 2 + 3, ly, Lz.svg);
        if (c.loes) teile.forEach((t, j) => { svg += aufLinie(t, lx + ns * 2 + 3 + (Lz.x0 || 0) + 1, ly + Lz.grund[j], lw - ns * 2 - 5 - (Lz.x0 || 0), gs, c.fam); });
        if (i === 0) svg += `<rect data-bsp="1" x="${r2(lx)}" y="${r2(ly)}" width="${r2(lw)}" height="${r2(Lz.h)}" fill="none" stroke="none"/>`;
        ly += Lz.h + 2;
      });
      yNach = Math.max(y + H + 4, ly + 2);
    } else {
      // ohne Beschriften: Namen der Zonen als Legende unter der Zeichnung
      const t = satz(ZONEN.map((z, i) => `${i + 1} ${z[0]}`).join("   ·   "), { w: c.w, fam: c.fam, size: c.size * .85, align: "mitte", x0: 0, y0: 0 });
      svg += g(0, y + H + 2, t.svg); yNach = y + H + 2 + t.h + 3;
    }
    y = yNach;
    const br = [y];
    if (d.pflanzen) {
      const A = tpw(), l = d.items.map(id => [A.get(id), PZ_PFL.find(p => p[0] === id)?.[1]]).filter(x => x[0]);
      /* Spaltenköpfe: nur die Zahlen der Zeichnung (die Namen stehen in der Liste bzw. Legende) */
      const kopf = ZONEN.map((z, i) => ({ t: "Zone " + (i + 1) }));
      const t = kreuzTabelle(c, kopf, l.map(([a, z]) => ({ t: a.name, bild: d.zeige !== "wort" ? hauptbild(a) : null, ok: [z] })));
      svg += g(0, y + 2, t.svg); t.br.forEach(b => br.push(y + 2 + b)); y += t.h + 2;
    }
    if (d.quelle !== false) {
      const l = d.pflanzen ? d.items.map(id => tpw().get(id)).filter(Boolean) : [];
      const seiten = ["15", ...new Set(l.map(a => a.seiten))];
      const q = quellZeile(c, y, "Zeichnung und Inhalte: " + BUCH + ", S. " + seiten.join(", ") + (d.pflanzen && d.zeige !== "wort" ? fotografen(l.map(hauptbild)) : ""));
      svg += q.svg; y += q.h;
    }
    return { h: y, svg, br };
  },
});

/* =====================================================================
   4. Von der Quelle zur Mündung
   Merkmale nach gwf 48–49 (Ober-, Mittel-, Unterlauf, Mündung) und tpw 24–31 (Quelle, Gefälle, Fischregionen).
   ===================================================================== */
const LAUF = ["Quelle", "Oberlauf", "Mittellauf", "Unterlauf", "Mündung"];
/* Aussagen mit den passenden Abschnitten (0 Quelle … 4 Mündung) */
const LAUF_AUSSAGEN = [
  ["Hier tritt Grundwasser aus dem Boden.", [0]],
  ["Das Wasser ist das ganze Jahr ungefähr gleich kühl.", [0]],
  ["Hier leben meist noch keine Fische.", [0]],
  ["Das Wasser fließt schnell.", [1]],
  ["Das Wasser ist kühl und hat viel Sauerstoff.", [1]],
  ["Am Grund liegen Steine und Kies.", [1]],
  ["Der Bach hat ein starkes Gefälle.", [1]],
  ["Hier lebt die Forelle.", [1]],
  ["Die Strömung lässt nach.", [2]],
  ["Kies und Sand lagern sich ab.", [2]],
  ["Das Wasser fließt langsam.", [3, 4]],
  ["Am Grund liegen Sand und Schlamm.", [3]],
  ["Das Wasser hat weniger Sauerstoff.", [3]],
  ["Hier wachsen mehr Wasserpflanzen.", [3]],
  ["Das Wasser ist im Sommer warm.", [3, 4]],
  ["Das Wasser ist trüb und manchmal leicht salzig.", [4]],
];
/* Gegensätze: Oberlauf | Unterlauf */
const GEGEN = [
  ["Strömung", "schnell", "langsam"], ["Wasser", "kühl", "warm"], ["Sauerstoff", "viel", "weniger"], ["Grund", "Steine und Kies", "Sand und Schlamm"],
  ["Gefälle", "stark", "gering"], ["Breite", "schmal", "breit"], ["Wasserpflanzen", "weniger", "mehr"],
];
/* Leitfische der Fischregionen (tpw 24–25), von der Quelle zur Mündung */
const LEITFISCHE = [["tpw-bachforelle", 1, "Forellenregion"], ["tpw-aesche", 2, "Äschenregion"], ["tpw-barbe", 3, "Barbenregion"], ["tpw-brachse", 4, "Brachsenregion"], ["tpw-kaulbarsch", 5, "Kaulbarsch- und Flunderregion"], ["tpw-flunder", 5, "Kaulbarsch- und Flunderregion"]];
const FL_MODI = [
  ["ordnen", "Abschnitte ordnen", "Wie heißen die Abschnitte von der Quelle bis zur Mündung? Schreibe sie in die Kästchen.", "schreiben", "M4 4h6v4H4zM9 10h6v4H9zM14 16h6v4h-6zM7 8v2M12 14v2"],
  ["nummern", "Abschnitte nummerieren", "Was kommt zuerst? Nummeriere von der Quelle bis zur Mündung.", "nummerieren", "M4 6h3M4 12h3M4 18h3M10 6h10M10 12h10M10 18h10"],
  ["merkmale", "Merkmale ankreuzen", "Wo passt die Aussage? Kreuze an.", "ankreuzen", "M3 4h18v16H3zM3 9h18M13 4v16M17 4v16"],
  ["gegensatz", "Oberlauf oder Unterlauf?", "Wie ist es im Oberlauf, wie im Unterlauf? Kreise ein.", "einkreisen", "M3 12a5 4 0 1 0 10 0 5 4 0 0 0-10 0M15 9h6v6h-6z"],
  ["fische", "Leitfische ordnen", "Welcher Fisch lebt wo? Nummeriere von der Quelle (1) bis zur Mündung (5).", "nummerieren", "M3 12c3-4 9-4 12 0-3 4-9 4-12 0zM15 12l5-3v6z"],
  ["fischregion", "Leitfische verbinden", "Welcher Fisch gibt der Region den Namen? Verbinde.", "verbinden", "M3 12c3-4 9-4 12 0-3 4-9 4-12 0zM17 8h4M17 16h4"],
];
const FL_ANW = FL_MODI.map(m => m[2]), FL_SYM = FL_MODI.map(m => m[3]);
const lauf = d => LAUF.map((t, i) => i).filter(i => d.ende !== false || (i > 0 && i < 4));
baustein("flusslauf", {
  name: "Von der Quelle zur Mündung", kat: "sache", versteckt: true, such: "quelle mündung oberlauf mittellauf unterlauf bach fluss strömung gefälle fischregion leitfisch forelle äsche barbe brachse flunder ordnen",
  ic: "M4 3c1 4 4 5 7 7s5 5 6 11M4 3h3M17 21h4",
  neu: () => ({ anw: FL_MODI[0][2], sym: ["schreiben"], modus: "ordnen", ende: true, speicher: true, n: 8, items: [], fest: false, kaulbarsch: false, zeige: "beides", quelle: true, lin: "4", nrFeld: "frei" }),
  anw: FL_MODI[0][2],
  stufen: { leicht: { modus: "ordnen" }, mittel: { modus: "merkmale" }, knifflig: { modus: "fische" } },
  f: [
    { t: "wahl", k: "modus", l: "Aufgabe", o: FL_MODI.map(m => [m[0], m[1]]), gen: true },
    { t: "an", k: "ende", l: "Mit Quelle und Mündung", gen: true, wenn: d => ["ordnen", "nummern", "merkmale"].includes(d.modus) },
    { t: "an", k: "speicher", l: "Wortspeicher", wenn: d => d.modus === "ordnen" },
    { t: "an", k: "farbig", l: "Farbig", standard: true, wenn: d => d.modus === "ordnen" },
    { t: "wahl", k: "farbe", l: "Farben", o: Object.entries(AB.FARBFAMILIEN || {}).map(([k, v]) => [k, v.name]), std: "blau", wenn: d => d.modus === "ordnen" && d.farbig !== false },
    { t: "zahl", k: "n", l: "Anzahl", min: 2, max: 16, gen: true, wenn: d => ["merkmale", "gegensatz"].includes(d.modus) },
    { t: "wuerfel", l: "Neu mischen" },
    { ...auswahlFeld(d => d.modus === "gegensatz" ? GEGEN.map(x => [x[0], x[0]]) : flPool(d).map(t => [t, t]), 1), wenn: d => ["merkmale", "gegensatz"].includes(d.modus) },
    { t: "an", k: "wahlFest", l: "Auswahl beim Mischen behalten", gen: true, wenn: d => ["merkmale", "gegensatz"].includes(d.modus) },
    { t: "an", k: "kaulbarsch", l: "Auch den Kaulbarsch", gen: true, wenn: d => ["fische", "fischregion"].includes(d.modus) },
    { t: "wahl", k: "zeige", l: "Fische", o: [["beides", "Foto und Name"], ["bild", "Nur Foto"]], wenn: d => ["fische", "fischregion"].includes(d.modus) },
    LIN_F(d => d.modus === "ordnen"), NR_F(d => ["nummern", "fische"].includes(d.modus)),
    { t: "an", k: "quelle", l: "Quelle angeben" },
  ],
  gen(d) {
    if (d.modus === "merkmale") auswahlGen(d, flPool(d), 8, (p, n) => { const L0 = lauf(d), nach = L0.map(i => mischen(p.filter(t => LAUF_AUSSAGEN.find(a => a[0] === t)[1].filter(q => L0.includes(q))[0] === i))), out = []; let k = 0; while (out.length < n && nach.some(x => x.length)) { const q = nach[k++ % nach.length]; if (q.length) out.push(q.shift()); } return mischen(out); }, [d.modus, d.ende !== false]);
    else if (d.modus === "gegensatz") auswahlGen(d, GEGEN.map(x => x[0]), 6, (p, n) => mischen(p).slice(0, n), [d.modus]);
    d.mix = Array.from({ length: 40 }, () => Math.random());
    d.dreh = Array.from({ length: 10 }, () => Math.random() < .5);
    const m = FL_MODI.find(x => x[0] === d.modus) || FL_MODI[0];
    ANW_SYM(d, FL_ANW, FL_SYM, m[2], m[3]);
  },
  render(d, c) {
    if (["merkmale", "gegensatz"].includes(d.modus) && !d.items?.length) this.gen(d); else auswahlRender(d);
    if (!d.mix) this.gen(d);
    const r = (FL_R[d.modus] || FL_R.ordnen)(d, c);
    if (d.quelle !== false) {
      const fisch = ["fische", "fischregion"].includes(d.modus);
      const t = fisch ? "Quelle: " + BUCH + ", S. 24–25, 130–151" + fotografen(flFische(d).map(x => hauptbild(tpw().get(x[0])))) : d.modus === "gegensatz" ? "Quelle: " + BUCH + ", S. 24–31; " + GWF + ", S. 48–49" : "Quelle: " + GWF + ", S. 48–49; " + BUCH + ", S. 24–28";
      const q = quellZeile(c, r.h, t); r.svg += q.svg; r.h += q.h;
    }
    return r;
  },
});
function flPool(d) { const L0 = lauf(d); return LAUF_AUSSAGEN.filter(a => a[1].some(q => L0.includes(q))).map(a => a[0]); }
const flFische = d => LEITFISCHE.filter(x => d.kaulbarsch || x[0] !== "tpw-kaulbarsch");
const pfeil = (x1, y1, x2, y2, farbe = "#8a96a3") => { const a = Math.atan2(y2 - y1, x2 - x1), s = 2; return S.linie(x1, y1, x2, y2, { farbe, d: .45 }) + S.pfad(`M${r2(x2 - s * Math.cos(a - .5))} ${r2(y2 - s * Math.sin(a - .5))}L${r2(x2)} ${r2(y2)}L${r2(x2 - s * Math.cos(a + .5))} ${r2(y2 - s * Math.sin(a + .5))}`, { farbe, d: .45 }); };
const FL_R = {
  /* Treppe von oben links (Quelle) nach unten rechts (Mündung), wie ein Fluss vom Berg ins Tal */
  ordnen(d, c) {
    const L0 = lauf(d), n = L0.length, pr = probeKF(d, c), gs = pr.size;
    let y = 0, svg = "";
    if (d.speicher !== false) { const ws = speicher(c, gemischt(n, d.mix).map(i => LAUF[L0[i]])); svg += ws.svg; y += ws.h; }
    const need = Math.max(...L0.map(i => txtBreite(LAUF[i], { fam: c.fam, size: gs }))) + 8 + (pr.x0 || 0);
    const bw = Math.min(c.w, Math.max(need + 6, Math.min(44, c.w * .3))), bh = pr.h + 4;
    const dx = n > 1 ? (c.w - bw) / (n - 1) : 0, dy = bh + 5;
    /* Töne einer Farbfamilie von der Quelle (hell) zur Mündung (kräftig); „Farbig“ aus = grau */
    const FV = AB.farbVerlauf(d.farbig === false ? null : d.farbe || "blau", 5), farben = FV.rand;
    L0.forEach((li, k) => {
      const x = k * dx, yy = y + k * dy, Lz = KF(d, c, bw - 6, 1, { ohneRahmen: true });
      svg += S.rect(x, yy, bw, bh, { fill: FV.fuell[li], farbe: farben[li], d: .6, rx: 2 }) + g(x + 3, yy + 2, Lz.svg);
      if (c.loes) svg += aufLinie(LAUF[li], x + 3 + (Lz.x0 || 0) + 1, yy + 2 + Lz.grund[0], bw - 8 - (Lz.x0 || 0), gs, c.fam);
      if (k < n - 1) { const nx = (k + 1) * dx, ax = nx < x + bw - 6 ? (nx + x + bw) / 2 : null; svg += ax != null ? pfeil(ax, yy + bh + .4, ax, yy + dy - .4, farben[li]) : pfeil(x + bw * .5, yy + bh + .4, nx + 4, yy + dy - .4, farben[li]); }
    });
    return { h: y + (n - 1) * dy + bh, svg, br: [] };
  },
  nummern(d, c) {
    const L0 = lauf(d), n = L0.length, ord = gemischt(n, d.mix), o = { fam: c.fam, size: c.size }, s = 6;
    const sk = d.nrFeld === "k5" ? 10 : s, items = ord.map(i => [LAUF[L0[i]], i + 1]), ww = Math.max(...items.map(x => txtBreite(x[0], o))) + sk + 4;
    const R = AB.raster(n, c.w, ww, 6); let svg = "";
    const rh = Math.max(s + 4, fsz(c) * 2);
    items.forEach(([t, nr], k) => { const p = R.pos(k), yy = p.z * rh, kb = AB.nrKasten(d.nrFeld, p.x, yy + (rh - (d.nrFeld === "k5" ? 5 : s)) / 2, s, nr, c, c.loes);
      svg += hit(k, p.x, yy, R.zw, rh) + kb.svg + txt(p.x + kb.w + 3, yy + rh / 2 + fsz(c) * .33, t, o); });
    return { h: R.zeilen * rh, svg, br: [] };
  },
  merkmale(d, c) {
    const L0 = lauf(d);
    return kreuzTabelle(c, L0.map(i => ({ t: LAUF[i] })), d.items.map(t => { const a = LAUF_AUSSAGEN.find(x => x[0] === t); return { t, ok: a ? a[1].map(q => L0.indexOf(q)).filter(q => q >= 0) : [] }; }), { kopfFarbe: FARBE.tinte });
  },
  gegensatz(d, c) {
    const o = { fam: c.fam, size: c.size }, rows = d.items.map(k => GEGEN.find(x => x[0] === k)).filter(Boolean);
    const lw = Math.min(c.w * .3, Math.max(...rows.map(r => txtBreite(r[0], { ...o, b: true }))) + 3), cw = (c.w - lw) / 2, rh = Math.max(11, fsz(c) * 2.4);
    let svg = "", y = 0; const br = [];
    ["Oberlauf", "Unterlauf"].forEach((t, q) => { svg += txt(lw + q * cw + cw / 2, fsz(c) * .8, t, { ...o, b: true, anchor: "mitte" }); });
    y = fsz(c) * 1.3;
    rows.forEach((r, i) => {
      const my = y + rh / 2, dreh = d.dreh?.[GEGEN.indexOf(r) % 10], paar = dreh ? [r[2], r[1]] : [r[1], r[2]];
      svg += hit(i, 0, y, c.w, rh) + txt(0, my + fsz(c) * .33, r[0], { ...o, b: true });
      for (let q = 0; q < 2; q++) {
        const x = lw + q * cw, sz = Math.min(c.size, c.size * (cw - 10) / Math.max(1, txtBreite(paar[0] + paar[1], o) + 8)), oo = { ...o, size: sz };
        const w1 = txtBreite(paar[0], oo), w2 = txtBreite(paar[1], oo), lu = (cw - w1 - w2) / 3, xs = [x + lu, x + 2 * lu + w1];
        paar.forEach((t, k) => { svg += txt(xs[k], my + sz * PT * .33, t, oo);
          const richtig = t === r[1 + q];
          if (c.loes && richtig) { const w = k ? w2 : w1; svg += `<ellipse cx="${r2(xs[k] + w / 2)}" cy="${r2(my)}" rx="${r2(w / 2 + 2.4)}" ry="${r2(sz * PT * .75)}" fill="none" stroke="${L}" stroke-width=".5"/>`; } });
        if (q === 0) svg += S.linie(x + cw, y + 1.5, x + cw, y + rh - 1.5, { farbe: FARBE.hell, d: .25 });
      }
      svg += S.linie(0, y + rh, c.w, y + rh, { farbe: FARBE.hell, d: .25 }); y += rh; br.push(y);
    });
    return { h: y, svg, br };
  },
  fische(d, c) {
    const A = tpw(), F = flFische(d), ord = gemischt(F.length, d.mix), o = { fam: c.fam, size: c.size }, s = 6, mitName = d.zeige !== "bild";
    let y = 0, svg = "";
    // Hinweis-Leiste: Quelle → Mündung
    const hz = fsz(c) * 1.6; svg += txt(0, hz * .7, "1 = Quelle", { ...o, size: c.size * .85, farbe: FARBE.grau }) + txt(c.w, hz * .7, "Mündung = 5", { ...o, size: c.size * .85, farbe: FARBE.grau, anchor: "rechts" });
    svg += pfeil(txtBreite("1 = Quelle", { ...o, size: c.size * .85 }) + 4, hz * .45, c.w - txtBreite("Mündung = 5", { ...o, size: c.size * .85 }) - 4, hz * .45);
    y = hz + 3;
    const R = AB.raster(F.length, c.w, 40, 5), ph = R.zw / 2.39, nh = mitName ? fsz(c) * 1.5 : 0;
    ord.forEach((fi, k) => {
      const [id, nr] = F[fi], a = A.get(id), p = R.pos(k), yy = y + p.z * (ph + nh + s + 6);
      svg += hit(k, p.x, yy, R.zw, ph + nh + s + 3) + foto(hauptbild(a), p.x, yy, R.zw, ph);
      if (mitName) svg += txt(p.x + R.zw / 2, yy + ph + fsz(c) * 1.05, a.name, { ...o, anchor: "mitte" });
      const kw = d.nrFeld === "k5" ? 10 : s; svg += AB.nrKasten(d.nrFeld, p.x + R.zw / 2 - kw / 2, yy + ph + nh + 1.5, s, nr, c, c.loes).svg;
    });
    return { h: y + R.zeilen * (ph + nh + s + 6) - 4, svg, br: [] };
  },
  fischregion(d, c) {
    const A = tpw(), F = flFische(d), ord = gemischt(F.length, d.mix), o = { fam: c.fam, size: c.size };
    const reg = [...new Set(LEITFISCHE.map(x => x[2]))], zn = d.zeige !== "bild";
    const pw = 30, ph = pw / 2.39, nw = zn ? Math.max(...F.map(x => txtBreite(A.get(x[0]).name, o))) + 2 : 0, lw = pw + (nw ? 2.5 + nw : 0);
    const rw = Math.min(c.w * .42, Math.max(...reg.map(t => txtBreite(t, o))) + 2), rx = c.w - rw, rh = Math.max(ph + 3, 11), H = F.length * rh;
    let svg = ""; const pos = [];
    ord.forEach((fi, k) => { const a = A.get(F[fi][0]), my = k * rh + rh / 2; pos[fi] = my;
      svg += hit(k, 0, k * rh, lw + 4, rh) + foto(hauptbild(a), 0, my - ph / 2, pw, ph) + (nw ? txt(pw + 2.5, my + fsz(c) * .33, a.name, o) : "") + punkt(lw + 3, my); });
    const schritt = H / reg.length, ziel = reg.map((t, q) => { const my = q * schritt + schritt / 2, tt = satz(t, { w: rw, ...o, x0: 0, y0: 0 }); svg += punkt(rx - 3.5, my) + g(rx, my - tt.h / 2, tt.svg); return my; });
    if (c.loes) F.forEach((x, fi) => { svg += S.linie(lw + 4.3, pos[fi], rx - 4.8, ziel[reg.indexOf(x[2])], { farbe: L, d: .45 }); });
    return { h: H, svg, br: [] };
  },
};

/* =====================================================================
   5. Biber, Bisam oder Nutria? (Fischotter optional) – Merkmale aus den Steckbriefen (tpw 56–61)
   ok = Spalten [Biber, Bisam, Nutria, Fischotter]; otter: false = Aussage weglassen, wenn der Fischotter dabei ist (Buch sagt dazu nichts)
   ===================================================================== */
const NAGER = [["tpw-biber", "Biber"], ["tpw-bisam", "Bisam"], ["tpw-nutria", "Nutria"], ["tpw-fischotter", "Fischotter"]];
const NAGER_AUSSAGEN = [
  ["Sein Schwanz ist breit und flach wie eine Kelle.", [0], true],
  ["Sein Schwanz ist seitlich flach.", [1], true],
  ["Sein Schwanz ist rund.", [2], false],
  ["Sein Schwanz läuft spitz zu.", [3], "nurOtter"],
  ["Es hat Schwimmhäute.", [0, 1, 2, 3], true],
  ["Beim Schwimmen sieht man nur den Kopf.", [0], false],
  ["Beim Schwimmen sieht man den ganzen Rücken.", [1], false],
  ["Beim Schwimmen sieht man Kopf, Rücken und Schwanz.", [2], false],
  ["Es ist ein Nagetier.", [0, 1, 2], true],
  ["Es frisst nur Pflanzen.", [0, 2], true],
  ["Es frisst vor allem Fische.", [3], "nurOtter"],
  ["Es fällt Bäume und baut Dämme.", [0], true],
  ["Es ist am Tag unterwegs.", [2], true],
  ["Der Eingang zu seiner Wohnung liegt unter Wasser.", [0, 1], false],
  ["Es stammt aus Amerika und wurde bei uns eingeführt.", [1, 2], true],
  ["Es kann bis zu 8 Minuten unter Wasser bleiben.", [3], "nurOtter"],
];
const nagerPool = d => NAGER_AUSSAGEN.filter(a => d.otter ? a[2] !== false : a[2] !== "nurOtter").map(a => a[0]);
const BB_MODI = [
  ["tabelle", "Merkmale ankreuzen", "Zu welchem Tier passt das? Kreuze an.", "ankreuzen", "M3 4h18v16H3zM3 9h18M11 4v16M16 4v16"],
  ["wer", "Wer ist das?", "Welches Tier ist gemeint? Schreibe den Namen auf die Linie.", "schreiben", "M4 6h10M4 10h8M4 16h6M13 16h7"],
];
const BB_ANW = BB_MODI.map(m => m[2]), BB_SYM = BB_MODI.map(m => m[3]);
baustein("nager", {
  name: "Biber, Bisam oder Nutria?", kat: "sache", versteckt: true, such: "biber bisam nutria fischotter vergleich merkmale schwanz kelle schwimmen nagetier eingeführt säugetiere wasser",
  ic: "M3 14c0-4 3-7 8-7s7 3 7 6l3 1-3 2c-1 2-4 3-7 3-5 0-8-2-8-5zM8 11h.01",
  neu: () => ({ anw: BB_MODI[0][2], sym: ["ankreuzen"], modus: "tabelle", otter: false, fotos: true, n: 8, items: [], fest: false, quelle: true, lin: "4" }),
  anw: BB_MODI[0][2],
  f: [
    { t: "wahl", k: "modus", l: "Aufgabe", o: BB_MODI.map(m => [m[0], m[1]]), gen: true },
    { t: "an", k: "otter", l: "Fischotter dazunehmen", gen: true },
    { t: "an", k: "fotos", l: "Fotos zeigen" },
    { t: "zahl", k: "n", l: "Anzahl", min: 2, max: 16, gen: true },
    { t: "wuerfel", l: "Neu mischen" },
    auswahlFeld(d => nagerPool(d).map(t => [t, t]), 1),
    { t: "an", k: "wahlFest", l: "Auswahl beim Mischen behalten", gen: true },
    LIN_F(d => d.modus === "wer"),
    { t: "an", k: "quelle", l: "Quelle angeben" },
  ],
  gen(d) {
    let pool = nagerPool(d);
    if (d.modus === "wer") pool = pool.filter(t => NAGER_AUSSAGEN.find(a => a[0] === t)[1].length === 1);
    /* jedes Tier soll vorkommen: reihum nach dem ersten passenden Tier wählen */
    const waehle = (p, n) => { const k = d.otter ? 4 : 3, nach = [...Array(k).keys()].map(q => mischen(p.filter(t => NAGER_AUSSAGEN.find(a => a[0] === t)[1][0] === q))), out = []; let i = 0; while (out.length < n && nach.some(x => x.length)) { const q = nach[i++ % k]; if (q.length) out.push(q.shift()); } return mischen(out); };
    auswahlGen(d, pool, 8, waehle, [d.modus, !!d.otter]);
    const m = BB_MODI.find(x => x[0] === d.modus) || BB_MODI[0];
    ANW_SYM(d, BB_ANW, BB_SYM, m[2], m[3]);
  },
  render(d, c) {
    if (!d.items?.length) this.gen(d); else auswahlRender(d);
    const A = tpw(), tiere = NAGER.slice(0, d.otter ? 4 : 3).map(([id, n]) => ({ t: n, bild: d.fotos !== false ? hauptbild(A.get(id)) : null }));
    const zeilen = d.items.map(t => { const a = NAGER_AUSSAGEN.find(x => x[0] === t); return { t, ok: a ? a[1].filter(q => q < tiere.length) : [] }; });
    let r;
    if (d.modus === "wer") r = nagerWer(d, c, tiere, zeilen);
    else r = kreuzTabelle(c, tiere, zeilen, { kopfFarbe: FARBE.tinte, kopfFett: true });
    if (d.quelle !== false) { const q = quellZeile(c, r.h, "Quelle: " + BUCH + ", S. 56–57" + (d.otter ? ", 60–61" : "") + (d.fotos !== false ? fotografen(tiere.map(t => t.bild)) : "")); r.svg += q.svg; r.h += q.h; }
    return r;
  },
});
function nagerWer(d, c, tiere, zeilen) {
  const o = { fam: c.fam, size: c.size }, pr = probeKF(d, c), gs = pr.size;
  let y = 0, svg = ""; const br = [];
  // oben die Tiere mit Fotos (oder nur Namen) als Wortspeicher
  if (d.fotos !== false) {
    const k = tiere.length, gap = 5, w = Math.min(42, (c.w - gap * (k - 1)) / k), x0 = (c.w - (k * w + gap * (k - 1))) / 2, ph = w * .62;
    tiere.forEach((t, i) => { const x = x0 + i * (w + gap); svg += foto(t.bild, x, 0, w, ph, "unten") + txt(x + w / 2, ph + fsz(c) * 1.05, t.t, { ...o, anchor: "mitte", b: true }); });
    y = ph + fsz(c) * 1.6 + 3;
  } else { const ws = speicher(c, tiere.map(t => t.t)); svg += ws.svg; y += ws.h; }
  const nw = Math.max(...tiere.map(t => txtBreite(t.t, { fam: c.fam, size: gs }))) + 6 + (pr.x0 || 0), lw = Math.min(c.w * .42, Math.max(36, nw)), tw = c.w - lw - 4;
  zeilen.forEach((z, i) => {
    const t = satz(z.t, { w: tw, ...o, x0: 0, y0: 0 }), Lz = KF(d, c, lw, 1), rh = Math.max(t.h + 3, Lz.h + 1);
    svg += hit(i, 0, y, c.w, rh) + g(0, y + (rh - t.h) / 2, t.svg) + g(c.w - lw, y + (rh - Lz.h) / 2, Lz.svg);
    if (c.loes && z.ok.length) svg += aufLinie(tiere[z.ok[0]].t, c.w - lw + (Lz.x0 || 0) + 1, y + (rh - Lz.h) / 2 + Lz.grund[0], lw - 2 - (Lz.x0 || 0), gs, c.fam);
    y += rh; br.push(y);
  });
  return { h: y, svg, br };
}

/* =====================================================================
   6. Bildersätze aus den Artporträts (Bild und Wort, Memory, Domino)
   f = Foto (Pfad unter bilder/sachunterricht/tpw/ ohne Endung), w = Name, a = Artikel – Daten aus daten/arten/tpw.json
   ===================================================================== */
if (AB.bildsatz) {
  const satz6 = (id, name, items) => AB.bildsatz(id, { name, kat: "Am und im Wasser", thema: "sachunterricht/gewaesser", ordner: "bilder/sachunterricht/tpw/", endung: ".webp",
    quelle: "Fotos aus " + BUCH, items: items.map(([f, w, a]) => ({ f, w, a })) });
  satz6("gw-teich", "Tiere am Teich", [
    ["amphibien/teichfrosch-a", "Teichfrosch", "der"], ["amphibien/erdkroete", "Erdkröte", "die"], ["amphibien/grasfrosch", "Grasfrosch", "der"], ["amphibien/teichmolch", "Teichmolch", "der"],
    ["amphibien/ringelnatter", "Ringelnatter", "die"], ["voegel/stockente-a", "Stockente", "die"], ["voegel/blaesshuhn", "Blässhuhn", "das"], ["voegel/teichhuhn", "Teichhuhn", "das"],
    ["voegel/graureiher", "Graureiher", "der"], ["wirbellose/gelbrandkaefer", "Gelbrandkäfer", "der"], ["wirbellose/rueckenschwimmer", "Rückenschwimmer", "der"], ["wirbellose/gemeiner-wasserlaeufer", "Gemeiner Wasserläufer", "der"],
    ["wirbellose/posthornschnecke", "Posthornschnecke", "die"], ["wirbellose/spitzschlammschnecke", "Spitzschlammschnecke", "die"], ["wirbellose/plattbauch-libelle-a", "Plattbauch-Libelle", "die"], ["wirbellose/wasserspinne", "Wasserspinne", "die"]]);
  satz6("gw-voegel-see", "Vögel am See", [
    ["voegel/hoeckerschwan", "Höckerschwan", "der"], ["voegel/graugans", "Graugans", "die"], ["voegel/stockente-a", "Stockente", "die"], ["voegel/reiherente", "Reiherente", "die"],
    ["voegel/tafelente-a", "Tafelente", "die"], ["voegel/haubentaucher", "Haubentaucher", "der"], ["voegel/zwergtaucher", "Zwergtaucher", "der"], ["voegel/kormoran", "Kormoran", "der"],
    ["voegel/graureiher", "Graureiher", "der"], ["voegel/blaesshuhn", "Blässhuhn", "das"], ["voegel/teichhuhn", "Teichhuhn", "das"], ["voegel/lachmoewe", "Lachmöwe", "die"],
    ["voegel/eisvogel", "Eisvogel", "der"], ["voegel/teichrohrsaenger", "Teichrohrsänger", "der"], ["voegel/rohrammer-a", "Rohrammer", "die"], ["voegel/fischadler", "Fischadler", "der"]]);
  satz6("gw-insekten", "Libellen und Wasserinsekten", [
    ["wirbellose/blaufluegel-prachtlibelle", "Blauflügel-Prachtlibelle", "die"], ["wirbellose/gebaenderte-prachtlibelle", "Gebänderte Prachtlibelle", "die"], ["wirbellose/fruehe-adonislibelle", "Frühe Adonislibelle", "die"], ["wirbellose/grosse-pechlibelle", "Große Pechlibelle", "die"],
    ["wirbellose/hufeisen-azurjungfer", "Hufeisen-Azurjungfer", "die"], ["wirbellose/blaugruene-mosaikjungfer", "Blaugrüne Mosaikjungfer", "die"], ["wirbellose/grosse-koenigslibelle", "Große Königslibelle", "die"], ["wirbellose/plattbauch-libelle-a", "Plattbauch-Libelle", "die"],
    ["wirbellose/vierfleck-libelle", "Vierfleck-Libelle", "die"], ["wirbellose/gemeine-eintagsfliege", "Gemeine Eintagsfliege", "die"], ["wirbellose/koecherfliege", "Köcherfliege", "die"], ["wirbellose/gemeiner-wasserlaeufer", "Gemeiner Wasserläufer", "der"],
    ["wirbellose/rueckenschwimmer", "Rückenschwimmer", "der"], ["wirbellose/wasserskorpion", "Wasserskorpion", "der"], ["wirbellose/gelbrandkaefer", "Gelbrandkäfer", "der"], ["wirbellose/stechmuecke", "Stechmücke", "die"]]);
  satz6("gw-fische-bach", "Fische im Bach", [
    ["fische/bachforelle", "Bachforelle", "die"], ["fische/regenbogenforelle", "Regenbogenforelle", "die"], ["fische/aesche", "Äsche", "die"], ["fische/groppe", "Groppe", "die"],
    ["fische/elritze", "Elritze", "die"], ["fische/doebel", "Döbel", "der"], ["fische/gruendling", "Gründling", "der"], ["fische/dreistachliger-stichling", "Dreistachliger Stichling", "der"],
    ["fische/moderlieschen", "Moderlieschen", "das"], ["fische/flussbarsch", "Flussbarsch", "der"], ["fische/aal", "Aal", "der"], ["fische/atlantischer-lachs", "Atlantischer Lachs", "der"]]);
  satz6("gw-strand", "Am Strand gefunden", [
    ["wirbellose/ohrenqualle-a", "Ohrenqualle", "die"], ["wirbellose/kompassqualle", "Kompassqualle", "die"], ["wirbellose/wattwurm-b", "Wattwurm", "der"], ["wirbellose/gewoehnliche-strandschnecke", "Gewöhnliche Strandschnecke", "die"],
    ["wirbellose/wellhornschnecke-a", "Wellhornschnecke", "die"], ["wirbellose/miesmuschel-b", "Miesmuschel", "die"], ["wirbellose/pazifische-auster", "Pazifische Auster", "die"], ["wirbellose/essbare-herzmuschel", "Essbare Herzmuschel", "die"],
    ["wirbellose/sandklaffmuschel-b", "Sandklaffmuschel", "die"], ["wirbellose/gewoehnlicher-seestern", "Gewöhnlicher Seestern", "der"], ["wirbellose/strandseeigel", "Strandseeigel", "der"], ["wirbellose/einsiedlerkrebs", "Einsiedlerkrebs", "der"],
    ["wirbellose/gewoehnliche-strandkrabbe-a", "Gewöhnliche Strandkrabbe", "die"], ["wirbellose/taschenkrebs", "Taschenkrebs", "der"], ["pflanzen/blasentang", "Blasentang", "der"], ["pflanzen/meersalat", "Meersalat", "der"]]);
  satz6("gw-ufer", "Pflanzen am Ufer", [
    ["pflanzen/schilfrohr", "Schilfrohr", "das"], ["pflanzen/breitblaettriger-rohrkolben", "Breitblättriger Rohrkolben", "der"], ["pflanzen/sumpf-schwertlilie", "Sumpf-Schwertlilie", "die"], ["pflanzen/blut-weiderich", "Blut-Weiderich", "der"],
    ["pflanzen/echtes-maedesuess", "Echtes Mädesüß", "das"], ["pflanzen/sumpf-dotterblume", "Sumpf-Dotterblume", "die"], ["pflanzen/wasser-minze", "Wasser-Minze", "die"], ["pflanzen/gewoehnlicher-wasserdost", "Gewöhnlicher Wasserdost", "der"],
    ["pflanzen/sumpf-vergissmeinnicht", "Sumpf-Vergissmeinnicht", "das"], ["pflanzen/gewoehnlicher-froschloeffel", "Gewöhnlicher Froschlöffel", "der"], ["pflanzen/gewoehnliches-pfeilkraut", "Gewöhnliches Pfeilkraut", "das"], ["pflanzen/schwarz-erle", "Schwarz-Erle", "die"],
    ["pflanzen/silber-weide", "Silber-Weide", "die"], ["pflanzen/kalmus", "Kalmus", "der"], ["pflanzen/echter-baldrian", "Echter Baldrian", "der"], ["pflanzen/teich-schachtelhalm", "Teich-Schachtelhalm", "der"]]);
  satz6("gw-saeuger", "Säugetiere am Wasser", [
    ["saeugetiere/biber-b", "Biber", "der"], ["saeugetiere/bisam", "Bisam", "der"], ["saeugetiere/nutria", "Nutria", "die"], ["saeugetiere/wanderratte", "Wanderratte", "die"],
    ["saeugetiere/schermaus", "Schermaus", "die"], ["saeugetiere/wasserspitzmaus", "Wasserspitzmaus", "die"], ["saeugetiere/wasserfledermaus", "Wasserfledermaus", "die"], ["saeugetiere/fischotter", "Fischotter", "der"],
    ["saeugetiere/waldiltis", "Waldiltis", "der"], ["saeugetiere/seehund", "Seehund", "der"], ["saeugetiere/kegelrobbe", "Kegelrobbe", "die"], ["saeugetiere/schweinswal", "Schweinswal", "der"]]);
  satz6("gw-amphibien", "Frösche, Kröten, Molche", [
    ["amphibien/grasfrosch", "Grasfrosch", "der"], ["amphibien/moorfrosch-b", "Moorfrosch", "der"], ["amphibien/teichfrosch-a", "Teichfrosch", "der"], ["amphibien/kleiner-wasserfrosch", "Kleiner Wasserfrosch", "der"],
    ["amphibien/europaeischer-laubfrosch", "Europäischer Laubfrosch", "der"], ["amphibien/erdkroete", "Erdkröte", "die"], ["amphibien/kreuzkroete", "Kreuzkröte", "die"], ["amphibien/wechselkroete", "Wechselkröte", "die"],
    ["amphibien/knoblauchkroete", "Knoblauchkröte", "die"], ["amphibien/gelbbauchunke", "Gelbbauchunke", "die"], ["amphibien/bergmolch-a", "Bergmolch", "der"], ["amphibien/teichmolch", "Teichmolch", "der"],
    ["amphibien/kammmolch", "Kammmolch", "der"], ["amphibien/fadenmolch", "Fadenmolch", "der"], ["amphibien/feuersalamander", "Feuersalamander", "der"]]);
}

/* ---------- Im Editor: Sachunterricht → Am und im Wasser ---------- */
AB.themenBausteine ||= [];
const E = (name, typ, d) => ({ name, typ, ic: AB.B[typ]?.ic, d });
AB.themenBausteine.push({ fach: "sachunterricht", fachName: "Sachunterricht", thema: "gewaesser", themaName: "Am und im Wasser", eintraege: [
  E("Wer lebt wo? Ankreuzen", "werlebtwo", { modus: "tabelle" }),
  E("Wer lebt wo? Einsortieren", "werlebtwo", { modus: "sortieren", zeige: "wort" }),
  E("Wer lebt wo? Verbinden", "werlebtwo", { modus: "verbinden" }),
  E("Aufbau einer Pflanze beschriften", "aufbaubild", { bild: "pflanze" }),
  E("Vogel beschriften", "aufbaubild", { bild: "vogel" }),
  E("Insekt beschriften", "aufbaubild", { bild: "insekt" }),
  E("Schnecke beschriften", "aufbaubild", { bild: "schnecke" }),
  E("Pflanzenzonen am See", "pflanzenzonen", { zonen: true, pflanzen: false }),
  E("Pflanzen den Zonen zuordnen", "pflanzenzonen", { zonen: false, pflanzen: true }),
  E("Von der Quelle zur Mündung: ordnen", "flusslauf", { modus: "ordnen" }),
  E("Fluss: Merkmale ankreuzen", "flusslauf", { modus: "merkmale" }),
  E("Oberlauf oder Unterlauf?", "flusslauf", { modus: "gegensatz" }),
  E("Leitfische ordnen", "flusslauf", { modus: "fische" }),
  E("Biber, Bisam oder Nutria?", "nager", { modus: "tabelle" }),
  E("Vom Laich zum Frosch", "kreislauf", { vorlage: "frosch" }),
  E("Tiere und Pflanzen: Bild und Wort", "bildwort", { satz: "gw-teich", modus: "verbinden" }),
  E("Tiere und Pflanzen: Memory", "memory", { satz: "gw-teich", s1: "bild", s2: "wort" }),
] });
})();
