/* Arbeitsblatt – Kletterpflanzen (Schulgarten): Kletterstrategien zuordnen, Kletterorgane auf Fotos benennen, Bohnentipi bauen, Aussagen prüfen.
   Inhalte nach Lehnert / Köhler / Benkowitz (2016), Kap. 4.2.6 (S. 107–110) mit Tab. 20 und Material 4.23–4.25. */
(() => {
"use strict";
const { txt, txtBreite, satz, S, FARBE, PT, r2, mischen, baustein } = AB;
const L = FARBE.loes;

/* ---------- Daten ---------- */
/* Strategie laut Tab. 20 (S. 110); nur Arten, die das Buch eindeutig einer Gruppe zuordnet. Gruppen: 0 Winder, 1 Ranker, 2 Haftkletterer, 3 Spreizklimmer, 4 Spaltenkletterer */
const STRAT = [
  ["Ackerwinde", 0], ["Zaunwinde", 0], ["Prunkwinde", 0], ["Stangenbohne", 0], ["Geißblatt", 0], ["Schwarzäugige Susanne", 0],
  ["Erbse", 1], ["Zaunwicke", 1], ["Vogelwicke", 1], ["Waldrebe", 1],
  ["Efeu", 2], ["Jungfernrebe", 2], ["Kletterhortensie", 2], ["Kriechspindel", 2],
  ["Kletterrose", 3], ["Brombeere", 3], ["Klettenlabkraut", 3],
  ["Zimbelkraut", 4],
];
const STRATT = ["Winder", "Ranker", "Haftkletterer", "Spreizklimmer", "Spaltenkletterer"];
/* Fotos aus Abb. 65 (S. 108) und S. 109: [Name, Datei, Höhe/Breite, Kletterorgan laut Bildunterschrift] */
const BD = "bilder/schulgarten/klettern/";
const BILDER = [
  ["Efeu (junger Spross)", "efeu-haftwurzel-krautig", 367 / 207, "Haftwurzeln"], ["Efeu (alter Stamm)", "efeu-haftwurzel-verholzt", 308 / 205, "Haftwurzeln"],
  ["Jungfernrebe", "jungfernrebe-haftscheiben", 1, "Haftscheiben"], ["Kletterrose", "kletterrose-stachel", 268 / 204, "Stacheln"],
  ["Waldrebe", "waldrebe", 230 / 204, "Blattstielranke"], ["Kletterhortensie", "kletterhortensie", 359 / 207, "Haftwurzeln"], ["Zimbelkraut", "zimbelkraut", 1, "Spaltenkletterer"],
];
const BILD = n => BILDER.find(b => b[0] === n);
/* Bohnentipi (Material 4.23) */
const TIPI = ["Die Stangen am dünnen Ende durchbohren.", "Den Draht durch die Löcher führen und zu einem Ring verbinden.", "Die Stangen im Kreis aufstellen und die Stellen mit Hölzchen markieren.", "Das Gestell zur Seite stellen.", "An den Markierungen etwa 20 cm tiefe Löcher graben.", "Die Stangen in die Löcher stellen und die Löcher mit Erde füllen.", "Um jede Stange etwa 6 Bohnensamen 2 cm tief legen."];
const RF = [
  ["Kletterpflanzen sind „Lichtjäger“.", 1],
  ["Alle Kletterpflanzen halten sich mit Ranken fest.", 0, "Es gibt Winder, Ranker, Haftkletterer, Spreizklimmer und Spaltenkletterer."],
  ["Eine Kürbisranke rollt sich nach einer Berührung nach etwa 10 Minuten ein.", 1],
  ["Efeu hält sich mit Haftwurzeln fest.", 1],
  ["Die Jungfernrebe klettert mit Haftscheiben.", 1],
  ["Kletterrosen können sich mit ihren Stacheln festhaken.", 1],
  ["Die Waldrebe klettert mit Blattstielranken.", 1],
  ["Die Stangen eines Bohnentipis sind oben mit Draht verbunden.", 1],
  ["Beim Bohnentipi legt man die Bohnensamen 20 cm tief.", 0, "Die Samen liegen etwa 2 cm tief, die Löcher für die Stangen sind etwa 20 cm tief."],
  ["Hölzer für einen Rosenbogen dürfen dauerhaft in der Erde stehen.", 0, "Sie sollen keinen dauerhaften Erdkontakt haben, sonst faulen sie."],
  ["Himbeeren und Brombeeren müssen angebunden werden.", 1],
  ["Wandbegrünungen sind auch Lebensräume für Tiere.", 1],
  ["Efeu klettert mit Ranken.", 0, "Efeu hält sich mit Haftwurzeln fest."],
  ["Die Jungfernrebe hält sich mit Stacheln fest.", 0, "Sie klettert mit Haftscheiben."],
  ["Die Stangenbohne braucht keine Kletterhilfe.", 0, "Sie windet sich an Stangen hoch, zum Beispiel am Bohnentipi."],
  ["Kletterpflanzen wachsen vom Licht weg.", 0, "Sie sind „Lichtjäger“ und wachsen zum Licht."],
];
const RFT = ["richtig", "falsch"];
const waehle = (d, pool, n) => { if (d.modus !== "richtig") return mischen(pool).slice(0, n); const r = mischen(RF.filter(x => x[1]).map(x => x[0])), f = mischen(RF.filter(x => !x[1]).map(x => x[0])); const nf = Math.min(f.length, Math.round(n / 2)), nr = Math.min(r.length, n - nf); return mischen([...r.slice(0, nr), ...f.slice(0, n - nr)]); };


const MODI = [
  ["strategie", "Wie klettert die Pflanze?", "Kreuze an: Wie klettert die Pflanze?", "ankreuzen", "M12 21V8M12 8c-3 0-5-2-5-5M12 14c3 0 5-2 5-5"],
  ["bild", "Kletterorgane auf Fotos", "Wie klettert die Pflanze? Schreibe es unter das Foto.", "schreiben", "M4 4h7v7H4zM4 16h16M4 20h16M14 6h6M14 9h4"],
  ["tipi", "Ein Bohnentipi bauen", "Bringe die Schritte in die richtige Reihenfolge. Schreibe die Zahlen davor.", "nummerieren", "M5 6h2M5 12h2M5 18h2M10 6h9M10 12h9M10 18h9"],
  ["richtig", "Richtig oder falsch?", "Kreuze an: Ist die Aussage richtig oder falsch?", "ankreuzen", "M4 12l5 5 11-11"],
];
const MODUS = Object.fromEntries(MODI.map(m => [m[0], m]));
const SYMS = MODI.map(m => m[3]);
const ANWS = MODI.map(m => m[2]);
const MIT_AUSWAHL = ["strategie", "bild", "richtig"];
const STD_N = { strategie: 8, bild: 6, richtig: 8 };
const poolVon = d => d.modus === "strategie" ? STRAT.map(x => x[0]) : d.modus === "bild" ? BILDER.map(b => b[0]) : d.modus === "richtig" ? RF.map(x => x[0]) : [];
const ist = (...m) => d => m.includes(d.modus);
const sigVon = d => JSON.stringify([d.items, d.modus, +d.n, !!d.fest]);
const FIX = { tipi: TIPI };

baustein("klettern", {
  name: "Kletterpflanzen", kat: "sache", versteckt: true, such: "kletterpflanzen klettern efeu bohne bohnentipi rosenbogen ranke haftwurzel wandbegrünung hopfen spalier schulgarten",
  ic: "M12 21V8M12 8c-3 0-5-2-5-5M12 14c3 0 5-2 5-5",
  neu: () => ({ anw: ANWS[0], sym: [SYMS[0]], modus: "strategie", n: 8, items: [], fest: false, pro: 3, speicher: true, korr: false, erste: false, loesText: true }),
  anw: ANWS[0],
  f: [
    { t: "wahl", k: "modus", l: "Aufgabe", o: MODI.map(m => [m[0], m[1]]), gen: true },
    { t: "zahl", k: "n", l: "Anzahl", min: 2, max: 16, gen: true, wenn: d => MIT_AUSWAHL.includes(d.modus) },
    { t: "zahl", k: "pro", l: "Bilder pro Zeile", min: 2, max: 4, wenn: ist("bild") },
    { t: "wuerfel", l: "Neu mischen" },
    { t: "eigen", k: "items", l: "Auswahl", wenn: d => MIT_AUSWAHL.includes(d.modus), html: d => { const an = new Set(d.items || []);
      return `<div class="ab-seg mehr raster" style="--sp:${["bild", "strategie"].includes(d.modus) ? 2 : 1}" data-mehrliste="items">${poolVon(d).map(p => `<button data-v="${p.replace(/"/g, "&quot;")}" class="${an.has(p) ? "an" : ""}">${p}</button>`).join("")}</div>`; } },
    { t: "an", k: "fest", l: "Auswahl beim Mischen behalten", gen: true, wenn: d => MIT_AUSWAHL.includes(d.modus) },
    { t: "an", k: "erste", l: "Schritt 1 vorgeben", wenn: ist("tipi") },
    { t: "an", k: "speicher", l: "Wörter vorgeben", wenn: ist("bild") },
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
    return (R[d.modus] || R.strategie)(d, c);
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
  strategie(d, c) { return textTabelle(d, c, d.items.map(n => [n, STRAT.find(x => x[0] === n)[1]]), STRATT); },
  richtig(d, c) { return zweiSpalten(d, c, d.items.map(t => { const x = RF.find(r => r[0] === t); return [t, x[1] ? 0 : 1, x[2]]; }), RFT, d.korr); },
  tipi(d, c) {
    const o = { fam: c.fam, size: c.size }, st = TIPI, s = Math.min(8, fsz(c) * 2);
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
  bild(d, c) {
    const o = { fam: c.fam, size: c.size }, os = { fam: c.fam, size: Math.min(c.size, 11) }, l = d.items.map(n => BILD(n));
    const pro = Math.max(2, Math.min(4, +d.pro || 3)), gap = 5, cw = (c.w - gap * (pro - 1)) / pro, nh = Math.max(7, fsz(c) * 1.6), lh = nh + Math.max(10, fsz(c) * 2.2);
    let y = 0, svg = ""; const br = [];
    if (d.speicher !== false) { const k = woerter(c, [...new Set(l.map(b => b[3]))], os); svg += k.svg; y += k.h; }
    for (let z = 0; z * pro < l.length; z++) {
      const reihe = l.slice(z * pro, z * pro + pro), ih = Math.max(30, Math.min(58, Math.max(...reihe.map(b => cw * b[2]))));
      reihe.forEach((b, k) => {
        const i = z * pro + k, x = k * (cw + gap), ly = y + ih + lh;
        svg += `<rect data-item="${i}" x="${r2(x)}" y="${r2(y)}" width="${r2(cw)}" height="${r2(ih + lh)}" fill="#fff" fill-opacity="0"/>`;
        svg += S.bild(BD + b[1] + ".png", x, y, cw, ih);
        svg += txt(x + cw / 2, y + ih + fsz(c) * 1.1 + 1, b[0], { ...os, anchor: "mitte", farbe: FARBE.grau }) + linie0(x, ly - 2.4, x + cw);
        if (c.loes) { const sz = Math.min(c.size, (cw - 1) / Math.max(1, txtBreite(b[3], { ...o, size: 1 }))); svg += txt(x + cw / 2, ly - 3.6, b[3], { ...o, size: sz, anchor: "mitte", farbe: L }); }
      });
      y += ih + lh + 3; br.push(y - 3);
    }
    return { h: y - 3, svg, br };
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
const bei = (k, name, extra = {}) => ({ name, typ: "klettern", ic: MODUS[k][4], d: { modus: k, ...extra } });
AB.themenBausteine.push({ fach: "schulgarten", fachName: "Schulgarten", thema: "kletterpflanzen", themaName: "Kletterpflanzen", eintraege: [
  bei("strategie", "Wie klettert die Pflanze?", { n: 8 }),
  bei("bild", "Kletterorgane auf Fotos", { n: 6, pro: 3 }),
  bei("tipi", "Ein Bohnentipi bauen: Reihenfolge"),
  bei("richtig", "Richtig oder falsch?", { n: 8 }),
] });
})();
