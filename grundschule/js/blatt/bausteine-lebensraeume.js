/* Arbeitsblatt – Lebensräume im Garten (Schulgarten): Teichtiere nach Zeichnungen benennen, Teichzonen beschriften, Aussagen zu Teich, Totholz, Hecke und Trockenbiotopen prüfen.
   Inhalte nach Lehnert / Köhler / Benkowitz (2016), Kap. 4.1 (S. 78–90) und Material 3.5 (Zeichnungen © Artur Piestricow). */
(() => {
"use strict";
const { txt, txtBreite, satz, S, FARBE, PT, r2, mischen, baustein } = AB;
const L = FARBE.loes;

/* ---------- Daten ---------- */
/* Teichtiere: Zeichnungen aus Material 3.5 (Übersichtsblatt „Tiere im Teich“) – [Name, Datei, Höhe/Breite] */
const BD = "bilder/schulgarten/teich/";
const TIERE = [
  ["Strudelwürmer", "strudelwuermer", 266 / 342], ["Würmer", "wuermer", 282 / 379], ["Egel", "egel", 338 / 151], ["Wasserschnecken", "wasserschnecken", 290 / 346], ["Muscheln", "muscheln", 167 / 274],
  ["Rückenschwimmer", "rueckenschwimmer", 1], ["Eintagsfliegenlarven", "eintagsfliegenlarven", 286 / 131], ["Libellenlarven", "libellenlarven", 335 / 384], ["Schlammfliegenlarve", "schlammfliegenlarve", 323 / 152], ["Köcherfliegenlarve", "koecherfliegenlarve", 259 / 413],
  ["Mückenlarve", "muecklarve", 306 / 371], ["Wasserwanzen", "wasserwanzen", 268 / 414], ["Wasserkäfer", "wasserkaefer", 307 / 395], ["Wasserassel", "wasserrassel", 305 / 219], ["Fliegenlarve", "fliegenlarve", 328 / 372],
];
const TIER = n => TIERE.find(b => b[0] === n);
/* Teichprofil Abb. 45 (S. 80) ohne die Zonenbeschriftung; Zonenmitte als Anteil der Bildbreite */
const PROFIL = "bilder/schulgarten/lebensraeume/teichprofil-leer.png", PW = 1875, PH = 432;
const ZONEN = [["Sumpfzone", .178], ["Flachwasserzone", .39], ["Tiefwasserzone", .60]];
const RF = [
  ["Ein Schulteich sollte mindestens 30 m² groß sein.", 1],
  ["Ein Schulteich braucht eine Mindesttiefe von 70 cm, damit auch im Winter unter dem Eis Platz für die Tiere bleibt.", 1],
  ["Ein Schulteich sollte aus Sicherheitsgründen nicht tiefer als 100 cm sein.", 1],
  ["Der Teich sollte mindestens den halben Tag in der Sonne liegen.", 1],
  ["Ein Teich im tiefen Schatten unter Bäumen ist ideal.", 0, "Bäume werfen Schatten, stören mit Wurzeln und verlieren Laub. Der Teich braucht Sonne."],
  ["Goldfische gehören in einen naturnahen Schulteich.", 0, "Sie verdrängen wildlebende Tiere, fressen Wasserpflanzen und wühlen den Grund auf."],
  ["Im neuen Teich wachsen zuerst vor allem Algen. Das ist normal.", 1],
  ["Für die Bepflanzung verwendet man einheimische Arten.", 1],
  ["Wasserpflanzen darf man in der Natur ausgraben.", 0, "Viele sind selten und geschützt. Pflanzen bekommt man von Nachbarn, Tauschbörsen oder aus dem Handel."],
  ["Auf die Teichfolie kommt gedüngte Gartenerde.", 0, "Es kommt Sand, Kies oder Rohboden darauf. Gedüngte Erde führt zur Algenblüte."],
  ["Wasser wird erst nach dem Einsetzen der Pflanzen eingefüllt.", 1],
  ["Die Hälfte der Biomasse sollte man jährlich aus dem Teich entfernen.", 1],
  ["Ein Totholzstapel darf nicht höher als einen Meter sein.", 1],
  ["Über 1000 Käferarten sind auf Totholz angewiesen.", 1],
  ["Für eine Blumenwiese genügt es, nicht mehr zu mähen.", 0, "Der Boden muss abgemagert werden, zum Beispiel durch zweimal Mähen im Jahr und Entfernen des Heus."],
  ["Thuja und Kirschlorbeer sind gute Heckenpflanzen für den Schulgarten.", 0, "Nicht einheimische Arten sollte man vermeiden."],
  ["Vom 1. März bis zum 30. September verzichtet man auf den Heckenschnitt.", 1],
  ["Äste des Pfaffenhütchens eignen sich für Stockbrot.", 0, "Das Pfaffenhütchen ist giftig."],
  ["Eidechsen finden in einer Trockenmauer einen Lebensraum.", 1],
  ["Das Zimbelkraut sät sich selbst in Mauerspalten aus.", 1],
  ["Ein Kalkschotterbeet braucht viel Dünger.", 0, "Wenig Nährstoffe lassen konkurrenzschwache Magerarten wachsen."],
];
const RFT = ["richtig", "falsch"];

const MODI = [
  ["teichtiere", "Teichtiere benennen", "Wie heißt das Tier? Schreibe den Namen unter die Zeichnung.", "schreiben", "M4 12c4-6 12-6 16 0-4 6-12 6-16 0zM16 12h4"],
  ["teichzonen", "Teichprofil beschriften", "Wie heißen die Zonen des Teichs? Schreibe die Namen zu den Zahlen.", "schreiben", "M3 8c4 0 5 8 9 8s5-8 9-8M3 18h18"],
  ["richtig", "Richtig oder falsch?", "Kreuze an: Ist die Aussage richtig oder falsch?", "ankreuzen", "M4 12l5 5 11-11"],
];
const MODUS = Object.fromEntries(MODI.map(m => [m[0], m]));
const SYMS = MODI.map(m => m[3]);
const ANWS = MODI.map(m => m[2]);
const MIT_AUSWAHL = ["teichtiere", "richtig"];
const STD_N = { teichtiere: 6, richtig: 8 };
const poolVon = d => d.modus === "teichtiere" ? TIERE.map(b => b[0]) : d.modus === "richtig" ? RF.map(x => x[0]) : [];
const ist = (...m) => d => m.includes(d.modus);
const sigVon = d => JSON.stringify([d.items, d.modus, +d.n, !!d.fest]);
const FIX = {};

baustein("lebensraum", {
  name: "Lebensräume im Garten", kat: "sache", versteckt: true, such: "lebensraum biotop teich teichtiere teichzonen totholz hecke trockenmauer blumenwiese libelle schulgarten",
  ic: "M3 8c4 0 5 8 9 8s5-8 9-8M3 18h18",
  neu: () => ({ anw: ANWS[0], sym: [SYMS[0]], modus: "teichtiere", n: 6, items: [], fest: false, pro: 3, speicher: true, korr: false, erste: false, loesText: true }),
  anw: ANWS[0],
  f: [
    { t: "wahl", k: "modus", l: "Aufgabe", o: MODI.map(m => [m[0], m[1]]), gen: true },
    { t: "zahl", k: "n", l: "Anzahl", min: 2, max: 16, gen: true, wenn: d => MIT_AUSWAHL.includes(d.modus) },
    { t: "zahl", k: "pro", l: "Bilder pro Zeile", min: 2, max: 4, wenn: ist("teichtiere") },
    { t: "wuerfel", l: "Neu mischen" },
    { t: "eigen", k: "items", l: "Auswahl", wenn: d => MIT_AUSWAHL.includes(d.modus), html: d => { const an = new Set(d.items || []);
      return `<div class="ab-seg mehr raster" style="--sp:${d.modus === "teichtiere" ? 2 : 1}" data-mehrliste="items">${poolVon(d).map(p => `<button data-v="${p.replace(/"/g, "&quot;")}" class="${an.has(p) ? "an" : ""}">${p}</button>`).join("")}</div>`; } },
    { t: "an", k: "fest", l: "Auswahl beim Mischen behalten", gen: true, wenn: d => MIT_AUSWAHL.includes(d.modus) },
    { t: "an", k: "speicher", l: "Wörter vorgeben", wenn: ist("teichtiere", "teichzonen") },
    { t: "an", k: "korr", l: "Falsche Aussagen berichtigen", wenn: ist("richtig") },
  ],
  gen(d) {
    const m = MODUS[d.modus] || MODI[0], pool = poolVon(d);
    const nochmal = sigVon(d) === d._sig;
    if (d._items && JSON.stringify(d.items) !== JSON.stringify(d._items)) d.fest = true;
    const nmax = MIT_AUSWAHL.includes(d.modus) ? pool.length : 14, n = Math.max(2, Math.min(nmax, +d.n || STD_N[d.modus] || 6));
    if (MIT_AUSWAHL.includes(d.modus)) {
      let l = (d.items || []).filter(x => pool.includes(x));
      if (!l.length || (nochmal && !d.fest)) l = mischen(pool).slice(0, n);
      else if (nochmal) l = mischen(l);
      else if (d._n != null && +d.n !== d._n) { if (n < l.length) l = l.slice(0, n); else l = [...l, ...mischen(pool.filter(x => !l.includes(x))).slice(0, n - l.length)]; }
      d.items = l; d.n = l.length;
    }
    const len = FIX[d.modus] ? FIX[d.modus].length : Math.max((d.items || []).length, 2);
    let p; do { p = mischen([...Array(len).keys()]); } while (len > 2 && p.every((x, i) => x === i));
    d.perm = p; d.perm2 = mischen([...Array(len).keys()]);
    if (!d.anw || ANWS.includes(d.anw)) d.anw = m[2];
    if (!d.sym || !d.sym.length || (d.sym.length === 1 && SYMS.includes(d.sym[0]))) d.sym = [m[3]];
    d._items = [...(d.items || [])]; d._n = d.n; d._sig = sigVon(d);
  },
  render(d, c) {
    if (!d.perm || (MIT_AUSWAHL.includes(d.modus) && (!d.items || !d.items.length))) this.gen(d);
    else if (d._items && JSON.stringify(d.items) !== JSON.stringify(d._items) && MIT_AUSWAHL.includes(d.modus)) { d.fest = true; d.n = d.items.length; d._items = [...d.items]; d._n = d.n; d.perm = mischen([...Array(Math.max(d.items.length, 2)).keys()]); d.perm2 = mischen([...Array(Math.max(d.items.length, 2)).keys()]); }
    return (R[d.modus] || R.teichtiere)(d, c);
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
  richtig(d, c) { return zweiSpalten(d, c, d.items.map(t => { const x = RF.find(r => r[0] === t); return [t, x[1] ? 0 : 1, x[2]]; }), RFT, d.korr); },
  teichtiere(d, c) {
    const o = { fam: c.fam, size: c.size }, os = { fam: c.fam, size: Math.min(c.size, 11) }, l = d.items.map(n => TIER(n));
    const pro = Math.max(2, Math.min(4, +d.pro || 3)), gap = 5, cw = (c.w - gap * (pro - 1)) / pro, lh = Math.max(10, fsz(c) * 2.4);
    let y = 0, svg = ""; const br = [];
    if (d.speicher !== false) { const k = woerter(c, l.map(b => b[0]), os); svg += k.svg; y += k.h; }
    for (let z = 0; z * pro < l.length; z++) {
      const reihe = l.slice(z * pro, z * pro + pro), ih = Math.max(26, Math.min(48, Math.max(...reihe.map(b => cw * b[2]))));
      reihe.forEach((b, k) => {
        const i = z * pro + k, x = k * (cw + gap);
        svg += `<rect data-item="${i}" x="${r2(x)}" y="${r2(y)}" width="${r2(cw)}" height="${r2(ih + lh)}" fill="#fff" fill-opacity="0"/>`;
        svg += S.bild(BD + b[1] + ".png", x, y, cw, ih) + linie0(x, y + ih + lh - 2.4, x + cw);
        if (c.loes) { const sz = Math.min(c.size, (cw - 1) / Math.max(1, txtBreite(b[0], { ...o, size: 1 }))); svg += txt(x + cw / 2, y + ih + lh - 3.6, b[0], { ...o, size: sz, anchor: "mitte", farbe: L }); }
      });
      y += ih + lh + 3; br.push(y - 3);
    }
    return { h: y - 3, svg, br };
  },
  teichzonen(d, c) {
    const o = { fam: c.fam, size: c.size }, os = { fam: c.fam, size: Math.min(c.size, 11) }, w = c.w, h = w * PH / PW, s = Math.min(8, fsz(c) * 2);
    let y = 0, svg = ""; const br = [];
    if (d.speicher !== false) { const k = woerter(c, ZONEN.map(z => z[0]), os); svg += k.svg; y += k.h; }
    svg += S.bild(PROFIL, 0, y, w, h); y += h + 1;
    ZONEN.forEach((z, i) => { const cx = z[1] * w, cy = y + s / 2 + 1; svg += `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(s / 2)}" fill="#fff" stroke="${FARBE.tinte}" stroke-width=".4"/>` + txt(cx, cy + fsz(c) * .33, String(i + 1), { ...os, anchor: "mitte", b: true }); });
    y += s + 6; br.push(y);
    ZONEN.forEach((z, i) => {
      const rh = 12, lw = c.w * .6;
      svg += hit(i, y, rh, c.w) + `<circle cx="${r2(s / 2)}" cy="${r2(y + rh / 2)}" r="${r2(s / 2)}" fill="#fff" stroke="${FARBE.tinte}" stroke-width=".4"/>` + txt(s / 2, y + rh / 2 + fsz(c) * .33, String(i + 1), { ...os, anchor: "mitte", b: true }) + linie0(s + 4, y + rh - 2.4, lw);
      if (c.loes) { const sz = Math.min(c.size, (lw - s - 6) / Math.max(1, txtBreite(z[0], { ...o, size: 1 }))); svg += txt(s + 5, y + rh - 3.6, z[0], { ...o, size: sz, farbe: L }); }
      y += rh; br.push(y);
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
const bei = (k, name, extra = {}) => ({ name, typ: "lebensraum", ic: MODUS[k][4], d: { modus: k, ...extra } });
AB.themenBausteine.push({ fach: "schulgarten", fachName: "Schulgarten", thema: "lebensraeume-biotope", themaName: "Lebensräume im Garten: Biotope", eintraege: [
  bei("teichtiere", "Teichtiere benennen", { n: 6, pro: 3 }),
  bei("teichzonen", "Teichprofil beschriften"),
  bei("richtig", "Richtig oder falsch?", { n: 8 }),
] });
})();
