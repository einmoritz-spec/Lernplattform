/* Arbeitsblatt – Kräuter und Wildpflanzen (Schulgarten): Verwendung, Lebensdauer, Kräuterspirale, Wildpflanzen, Aussagen prüfen, Reihenfolgen, Begriffe, Pesto umrechnen.
   Inhalte nach Lehnert / Köhler / Benkowitz (2016), Kap. 4.2.2 (S. 91–97), 4.2.8 (S. 115–116), 5.1 (S. 117–119) und Material 4.6–4.12. */
(() => {
"use strict";
const { txt, txtBreite, satz, S, FARBE, PT, r2, mischen, baustein } = AB;
const L = FARBE.loes;

/* ---------- Daten ---------- */
/* Verwendung: [Kraut, Verwendung] (Tab. 16, S. 94–95) – jede Verwendung gehört nur zu einem Kraut der Liste (Salbei, Zitronenmelisse u. a. fehlen mit Absicht: Tee und Fleisch passen zu mehreren) */
const VERW = [
  ["Basilikum", "Soßen und Pizza"], ["Schnittlauch", "Frischkäse"], ["Pfefferminze", "Tee"], ["Lavendel", "Duftkissen und Bäder"],
  ["Liebstöckel", "Suppenwürze"], ["Dill", "Gurken und Fisch"], ["Majoran", "Fleisch und Wurst"], ["Gartenkerbel", "Frankfurter Grüne Soße"],
];
/* Gruppen nach Wuchs und Lebensdauer (Sprachecke S. 92): Name -> Spalte */
const LEBEN = [["Borretsch", 0], ["Dill", 0], ["Gartenkresse", 0], ["Petersilie", 1], ["Kümmel", 1], ["Fenchel", 1], ["Liebstöckel", 2], ["Estragon", 2], ["Meerrettich", 2], ["Rosmarin", 3], ["Thymian", 3], ["Salbei", 3], ["Lavendel", 3]];
const LEBENT = ["einjährig", "zweijährig", "Staude", "Zwergstrauch"];
/* Platz in der Kräuterspirale (S. 96, Abb. 54): Mittelmeer = Südseite, gemäßigt = Nordseite, Teich */
const SPIR = [["Rosmarin", 0], ["Lavendel", 0], ["Salbei", 0], ["Thymian", 0], ["Winterbohnenkraut", 0], ["Petersilie", 1], ["Schnittlauch", 1], ["Gartenkerbel", 1], ["Brunnenkresse", 2], ["Wasserminze", 2]];
const SPIRT = ["Mittelmeer (Süden)", "gemäßigt (Norden)", "Teich"];
/* Wildpflanzen (Tab. 26, S. 118): 0 essbar, 1 stark giftig */
const WILD = [["Giersch", 0], ["Gänseblümchen", 0], ["Vogelmiere", 0], ["Knoblauchsrauke", 0], ["Zurückgekrümmter Fuchsschwanz", 0], ["Kleinblütiges Knopfkraut", 0], ["Viermänniges Schaumkraut", 0], ["Garten-Wolfsmilch", 1], ["Gewöhnliches Greiskraut", 1]];
const WILDT = ["essbar", "stark giftig"];
/* Mittelmeerkräuter: Fotos aus Material 4.8 (Reihenfolge laut Bildunterschriften) */
const BD = "bilder/schulgarten/kraeuter/";
const BILDER = [["Rosmarin", "rosmarin", 203 / 333], ["Lavendel", "lavendel", 175 / 333], ["Salbei", "salbei", 208 / 334], ["Thymian", "thymian", 182 / 332], ["Ysop", "ysop", 183 / 334], ["Bohnenkraut", "bohnenkraut", 174 / 332]];
const BILD = n => BILDER.find(b => b[0] === n);
/* Kräuterspirale Abb. 54 (S. 96): Platz der Namen im Plan [Mitte x, Mitte y, Breite] bei 1100 × 785 Punkten */
const SLOTS = {"Gartenkerbel": [441, 82, 108], "Schnittlauch": [580, 87, 106], "Majoran": [596, 116, 69], "Zimbelkraut": [810, 139, 104], "Petersilie": [328, 162, 76], "Basilikum": [620, 186, 83], "Ysop": [730, 213, 39], "Rosmarin": [518, 233, 78], "Sommerbohnenkraut": [298, 243, 179], "Winterbohnenkraut": [703, 265, 110], "Knoblauch": [251, 312, 62], "Salbei": [540, 302, 51], "Lavendel": [433, 342, 74], "Zitronenmelisse": [262, 376, 137], "Schwarzkümmel": [686, 380, 137], "Weißer Mauerpfeffer": [837, 412, 118], "Thymian": [492, 423, 71], "Koriander": [644, 441, 83], "Zitronenthymian": [576, 467, 141], "Brunnenkresse": [308, 439, 124], "Wasserminze": [312, 556, 111]};
const SPLAN = BD + "kraeuterspirale-leer.png", SW = 1100, SH = 785;
const SPNAMEN = Object.keys(SLOTS);
/* Aussagen: [Text, Antwort 0/1, Berichtigung] */
const RF = [
  ["Kräuter sind botanisch nicht oder nur wenig verholzte Pflanzen.", 1],
  ["Rosmarin ist ein einjähriges Kraut.", 0, "Rosmarin ist ein Zwergstrauch (Halbstrauch) und mehrjährig."],
  ["Wärmebedürftige Mittelmeerkräuter pflanzt man auf die Nordseite der Spirale.", 0, "Sie kommen auf die sonnige, warme Südseite."],
  ["Brunnenkresse und Wasserminze wachsen im Teich der Kräuterspirale.", 1],
  ["Eine Rettungsrampe im Teich verhindert, dass Tiere ertrinken.", 1],
  ["Der Duft der Kräuter entsteht in den Öldrüsen der Blätter.", 1],
  ["Petersilie sät man jedes Jahr an dieselbe Stelle.", 0, "Man sät Petersilie nicht mehrfach an derselben Stelle aus."],
  ["In der Natur gibt es kein Unkraut.", 1],
  ["Wildpflanzen konkurrieren mit Nutzpflanzen um Wasser, Mineralstoffe und Licht.", 1],
  ["Die Garten-Wolfsmilch ist ein gutes Wildgemüse.", 0, "Die Garten-Wolfsmilch ist stark giftig und reizt die Haut."],
  ["Tödliche Vergiftungen entstehen eher durch Verwechslungen als durch Naschen.", 1],
  ["Bei einer Vergiftung gibt man Milch und Salzwasser.", 0, "Man gibt keine Milch und führt kein Erbrechen mit Salzwasser herbei."],
  ["Giftpflanzen müssen aus dem Schulgarten entfernt werden.", 0, "Die Kinder sollen sie kennenlernen, um Gefahren richtig einzuschätzen."],
  ["Einheimische Wildpflanzen bieten Insekten Nahrung und Lebensraum.", 1],
  ["Man isst im Garten nur Pflanzen, die man sicher kennt.", 1],
];
const RFT = ["richtig", "falsch"];
const waehle = (d, pool, n) => { if (d.modus !== "richtig") return mischen(pool).slice(0, n); const r = mischen(RF.filter(x => x[1]).map(x => x[0])), f = mischen(RF.filter(x => !x[1]).map(x => x[0])); const nf = Math.min(f.length, Math.round(n / 2)), nr = Math.min(r.length, n - nf); return mischen([...r.slice(0, nr), ...f.slice(0, n - nr)]); };

const BEGRIFFE = [
  ["Kraut", "Pflanze, die man zum Würzen oder für Tee nutzt"], ["Ätherisches Öl", "Duftstoff aus den Öldrüsen der Blätter"],
  ["Öldrüse", "winzige Stelle im Blatt, die Duftöl bildet"], ["Kräuterspirale", "schneckenförmig gewendeltes Kräuterbeet aus Steinen"],
  ["Drainage", "Schicht aus Schotter, durch die Wasser abfließt"], ["Staude", "mehrjährige Pflanze"],
  ["Zwergstrauch", "kleiner, verholzender Strauch wie der Rosmarin"], ["Wildpflanze", "Pflanze, die von selbst wächst"],
  ["Zeigerpflanze", "Pflanze, die etwas über den Boden verrät"], ["Samenbank", "Samen von Wildpflanzen, die im Boden liegen"],
  ["Rettungsrampe", "Stein im Teich, über den Tiere wieder herauskommen"],
];
const REIHEN = {
  spirale: ["Kräuterspirale bauen", ["Den Umriss mit Schnüren und Zeltheringen auf dem Boden markieren.", "Den 80 cm tiefen Teich ausheben und die Wanne auf ein Sandbett setzen.", "Entlang der Schnur die Steine setzen, Fugen überdeckend.", "Das Innere mit Bauschutt oder Schotter auffüllen.", "In der mittleren Windung die Drainageschicht einfüllen.", "Unten Sand, darauf komposthaltige Gartenerde füllen.", "Gießen, damit sich das Erdreich setzt, und den Schwund ersetzen.", "Nach den Standortansprüchen bepflanzen."]],
  turm: ["Kräuterturm bauen", ["Töpfe in unterschiedlicher Größe bereitstellen.", "Den größten Topf halb mit Pflanzerde füllen.", "Den nächst kleineren Topf daraufsetzen und wieder halb füllen.", "So weitermachen, bis der kleinste Topf oben steht.", "Alle Töpfe bis zum Rand füllen, mindestens 8 cm Pflanzstreifen pro Etage lassen.", "Die Kräuter einpflanzen und angießen."]],
  pesto: ["Pesto alla Genovese zubereiten", ["Basilikum pflücken und beschädigte Blätter aussortieren.", "Die Blätter waschen.", "Das Wasser in der Salatschleuder entfernen und die Blätter trocken tupfen.", "Blätter, Knoblauch und Pinienkerne sehr fein schneiden und Öl dazugeben.", "Alles gut vermischen.", "Das Pesto unter die Spaghetti rühren.", "Den geriebenen Parmesan darüberstreuen."]],
};
/* Pesto alla Genovese für 20 Personen (Material 4.11): [Zutat, Menge in Einheit] */
const PESTO = [["Basilikum", 200, "g"], ["Olivenöl", 200, "ml"], ["Pinienkerne", 20, "g"], ["Knoblauch", 20, "g"], ["Salz", 10, "g"], ["Spaghetti", 2000, "g"], ["Parmesan", 200, "g"]];

const MODI = [
  ["verwendung", "Wofür nimmt man das Kraut?", "Wofür verwendet man das Kraut? Schreibe die Verwendung dazu.", "schreiben", "M12 21v-7M12 14c-3 0-5-2-5-5 3 0 5 2 5 5zM12 14c3 0 5-2 5-5-3 0-5 2-5 5z"],
  ["lebensdauer", "Zu welcher Gruppe gehört das Kraut?", "Kreuze an: Zu welcher Gruppe gehört das Kraut?", "ankreuzen", "M4 12h16M12 4v16"],
  ["spirale", "Wohin in die Kräuterspirale?", "Kreuze an: Wohin pflanzt du das Kraut in der Kräuterspirale?", "ankreuzen", "M12 12m-1 0a1 1 0 1 0 2 0M12 12c0-3 4-3 4 0s-6 4-6-1 8-6 9 0"],
  ["spiralebild", "Kräuterspirale beschriften", "Welches Kraut steht wo? Schreibe die Namen zu den Nummern.", "schreiben", "M12 12m-1 0a1 1 0 1 0 2 0M12 12c0-3 4-3 4 0s-6 4-6-1 8-6 9 0"],
  ["bild", "Mittelmeerkräuter beschriften", "Wie heißt das Kraut? Schreibe den Namen unter das Bild.", "schreiben", "M4 4h7v7H4zM4 16h16M4 20h16M14 6h6M14 9h4"],
  ["wild", "Essbar oder giftig?", "Kreuze an: Ist die Wildpflanze essbar oder stark giftig?", "ankreuzen", "M4 12l5 5 11-11"],
  ["richtig", "Richtig oder falsch?", "Kreuze an: Ist die Aussage richtig oder falsch?", "ankreuzen", "M4 12l5 5 11-11"],
  ["reihe", "Reihenfolge ordnen", "Bringe die Schritte in die richtige Reihenfolge. Schreibe die Zahlen davor.", "nummerieren", "M5 6h2M5 12h2M5 18h2M10 6h9M10 12h9M10 18h9"],
  ["begriffe", "Begriffe erklären", "Was passt zusammen? Schreibe den Buchstaben in das Kästchen.", "verbinden", "M4 7h6M14 17h6M10 7c4 0 0 10 4 10"],
  ["pesto", "Pesto-Rezept umrechnen", "Rechne das Rezept für die angegebene Zahl der Personen um.", "rechnen", "M5 6h14M5 12h14M5 18h14"],
];
/* nicht mehr auswählbar (für Grundschulkinder wenig ergiebig), alte Blätter zeigen sie weiter an */
const ENTFERNT = ["wild"];
const MODUS = Object.fromEntries(MODI.map(m => [m[0], m]));
const SYMS = MODI.map(m => m[3]);
const ANWS = MODI.map(m => m[2]);
const ist = (...m) => d => m.includes(d.modus);
const MIT_AUSWAHL = ["verwendung", "lebensdauer", "spirale", "spiralebild", "bild", "wild", "richtig", "begriffe"];
const STD_N = { verwendung: 6, lebensdauer: 8, spirale: 8, spiralebild: 8, bild: 6, wild: 6, richtig: 8, begriffe: 6 };
const poolVon = d => d.modus === "verwendung" ? VERW.map(x => x[0]) : d.modus === "lebensdauer" ? LEBEN.map(x => x[0]) : d.modus === "spirale" ? SPIR.map(x => x[0]) : d.modus === "spiralebild" ? SPNAMEN : d.modus === "bild" ? BILDER.map(b => b[0]) : d.modus === "wild" ? WILD.map(x => x[0]) : d.modus === "richtig" ? RF.map(x => x[0]) : d.modus === "begriffe" ? BEGRIFFE.map(x => x[0]) : [];
const sigVon = d => JSON.stringify([d.items, d.modus, +d.n, !!d.fest, d.was, d.personen]);

baustein("kraeuter", {
  name: "Kräuter und Wildpflanzen", kat: "sache", versteckt: true, such: "kräuter wildpflanzen kräuterspirale kräuterturm basilikum thymian rosmarin salbei lavendel minze pesto unkraut giftpflanzen essbar zeigerpflanzen mittelmeer duft ätherisches öl schulgarten",
  ic: "M12 21v-7M12 14c-3 0-5-2-5-5 3 0 5 2 5 5zM12 14c3 0 5-2 5-5-3 0-5 2-5 5z",
  neu: () => ({ anw: ANWS[0], sym: [SYMS[0]], modus: "verwendung", n: 6, items: [], fest: false, was: "spirale", pro: 3, personen: 10, korr: false, speicher: true, loesText: true }),
  anw: ANWS[0],
  f: [
    { t: "wahl", k: "modus", l: "Aufgabe", o: MODI.filter(m => !ENTFERNT.includes(m[0])).map(m => [m[0], m[1]]), gen: true },
    { t: "wahl", k: "was", l: "Thema", o: Object.entries(REIHEN).map(([k, v]) => [k, v[0]]), gen: true, wenn: ist("reihe") },
    { t: "zahl", k: "personen", l: "Personen", min: 2, max: 40, wenn: ist("pesto") },
    { t: "zahl", k: "n", l: "Anzahl", min: 2, max: 16, gen: true, wenn: d => MIT_AUSWAHL.includes(d.modus) },
    { t: "zahl", k: "pro", l: "Bilder pro Zeile", min: 2, max: 4, wenn: ist("bild") },
    { t: "wuerfel", l: "Neu mischen", wenn: d => d.modus !== "pesto" },
    { t: "eigen", k: "items", l: "Auswahl", wenn: d => MIT_AUSWAHL.includes(d.modus), html: d => { const an = new Set(d.items || []);
      return `<div class="ab-seg mehr raster" style="--sp:${["bild", "wild", "begriffe", "spiralebild"].includes(d.modus) ? 2 : 1}" data-mehrliste="items">${poolVon(d).map(p => `<button data-v="${p.replace(/"/g, "&quot;")}" class="${an.has(p) ? "an" : ""}">${p}</button>`).join("")}</div>`; } },
    { t: "an", k: "fest", l: "Auswahl beim Mischen behalten", gen: true, wenn: d => MIT_AUSWAHL.includes(d.modus) },
    { t: "an", k: "erste", l: "Schritt 1 vorgeben", wenn: ist("reihe") },
    { t: "an", k: "speicher", l: "Wörter vorgeben", wenn: ist("verwendung", "bild", "spiralebild") },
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
    const len = d.modus === "reihe" ? REIHEN[d.was || "spirale"][1].length : Math.max((d.items || []).length, 2);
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
    return (R[d.modus] || R.verwendung)(d, c);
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
  verwendung(d, c) { return zuordnen(d, c, d.items.map(p => VERW.find(x => x[0] === p))); },
  lebensdauer(d, c) { return textTabelle(d, c, d.items.map(n => [n, LEBEN.find(x => x[0] === n)[1]]), LEBENT); },
  spirale(d, c) { return textTabelle(d, c, d.items.map(n => [n, SPIR.find(x => x[0] === n)[1]]), SPIRT); },
  wild(d, c) { return textTabelle(d, c, d.items.map(n => [n, WILD.find(x => x[0] === n)[1]]), WILDT, "Iss nie etwas, was du nicht sicher kennst!"); },
  richtig(d, c) { return zweiSpalten(d, c, d.items.map(t => { const x = RF.find(r => r[0] === t); return [t, x[1] ? 0 : 1, x[2]]; }), RFT, d.korr); },
  reihe(d, c) {
    const o = { fam: c.fam, size: c.size }, st = REIHEN[d.was || "spirale"][1], s = Math.min(8, fsz(c) * 2);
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
  begriffe(d, c) {
    const l = d.items, o = { fam: c.fam, size: c.size }, s = Math.min(8, fsz(c) * 2), lw = Math.max(...l.map(p => txtBreite(p, o))) + s + 8, rx = lw + 8, rw = c.w - rx;
    const sh = d.perm2.slice(0, l.length), pos = k => sh.indexOf(k);
    let y = 0, svg = ""; const br = [];
    l.forEach((p, i) => {
      const j = sh[i], ej = BEGRIFFE.find(b => b[0] === l[j]);
      const t = satz(`${BUCH[i]})  ${ej[1]}`, { w: rw, ...o, x0: 0, y0: 0 }), rh = Math.max(s + 4, t.h + 4);
      svg += hit(i, y, rh, c.w) + txt(0, y + rh / 2 + fsz(c) * .35, p, o) + kasten(lw - s, y + (rh - s) / 2, s);
      if (c.loes) svg += txt(lw - s / 2, y + rh / 2 + fsz(c) * .36, BUCH[pos(i)], { ...o, anchor: "mitte", b: true, farbe: L });
      svg += `<g transform="translate(${r2(rx)} ${r2(y + (rh - t.h) / 2)})">${t.svg}</g>` + S.linie(0, y + rh, c.w, y + rh, { farbe: FARBE.hell, d: .25 });
      y += rh; br.push(y);
    });
    return { h: y, svg, br };
  },
  bild(d, c) {
    const o = { fam: c.fam, size: c.size }, os = { fam: c.fam, size: Math.min(c.size, 11) }, l = d.items.map(n => BILD(n));
    const pro = Math.max(2, Math.min(4, +d.pro || 3)), gap = 5, cw = (c.w - gap * (pro - 1)) / pro, lh = Math.max(10, fsz(c) * 2.4);
    let y = 0, svg = ""; const br = [];
    if (d.speicher !== false) { const k = woerter(c, l.map(b => b[0]), os); svg += k.svg; y += k.h; }
    for (let z = 0; z * pro < l.length; z++) {
      const reihe = l.slice(z * pro, z * pro + pro), ih = Math.max(30, Math.min(60, Math.max(...reihe.map(b => cw * b[2]))));
      reihe.forEach((b, k) => {
        const i = z * pro + k, x = k * (cw + gap);
        svg += `<rect data-item="${i}" x="${r2(x)}" y="${r2(y)}" width="${r2(cw)}" height="${r2(ih + lh)}" fill="#fff" fill-opacity="0"/>`;
        svg += S.bild(BD + b[1] + ".png", x, y, cw, ih) + linie0(x, y + ih + lh - 2.4, x + cw);
        if (c.loes) { const sz = Math.min(c.size, (cw - 1) / Math.max(1, txtBreite(b[0], { ...o, size: 1 }))); svg += txt(x + cw / 2, y + ih + lh - 3.6, b[0], { ...o, size: sz, anchor: "mitte", farbe: L }); }
      });
      y += ih + lh + 4; br.push(y);
    }
    return { h: y - 4, svg, br };
  },
  spiralebild(d, c) {
    const o = { fam: c.fam, size: c.size }, os = { fam: c.fam, size: Math.min(c.size, 11) }, l = d.items;
    const w = Math.min(c.w, 175), x0 = (c.w - w) / 2, k = w / SW, ih = SH * k;
    let y = 0, svg = ""; const br = [];
    if (d.speicher !== false) { const kk = woerter(c, l, os); svg += kk.svg; y += kk.h; }
    svg += S.bild(SPLAN, x0, y, w, ih);
    SPNAMEN.forEach(n => {
      const [cx, cy, sw] = SLOTS[n], i = l.indexOf(n), X = x0 + cx * k, Y = y + cy * k;
      if (i < 0) { const sz = Math.min(17 * k / PT, (sw * k + 4) / Math.max(1, txtBreite(n, { ...o, size: 1 }))); svg += txt(X, Y + sz * PT * .35, n, { ...o, size: sz, anchor: "mitte", farbe: FARBE.tinte }); }
      else svg += S.rect(X - 3.2, Y - 3.2, 6.4, 6.4, { farbe: FARBE.tinte, d: .4, rx: 3.2 }) + txt(X, Y + 1.2, String(i + 1), { ...o, size: Math.min(c.size, 9), anchor: "mitte", b: true });
    });
    y += ih + 3; br.push(y);
    const sp = 2, cw = (c.w - 6) / sp, rh = 10, rows = Math.ceil(l.length / sp);
    l.forEach((n, i) => {
      const col = i % sp, row = Math.floor(i / sp), x = col * (cw + 6), yy = y + row * rh;
      svg += `<rect data-item="${i}" x="${r2(x)}" y="${r2(yy)}" width="${r2(cw)}" height="${rh}" fill="#fff" fill-opacity="0"/>` + txt(x, yy + 7, `${i + 1}`, { ...o, b: true }) + linie0(x + 7, yy + 8, x + cw);
      if (c.loes) { const sz = Math.min(c.size, (cw - 9) / Math.max(1, txtBreite(n, { ...o, size: 1 }))); svg += txt(x + 8, yy + 6.8, n, { ...o, size: sz, farbe: L }); }
    });
    y += rows * rh;
    br.push(y);
    return { h: y, svg, br };
  },
  pesto(d, c) {
    const o = { fam: c.fam, size: c.size }, os = { fam: c.fam, size: Math.max(7, c.size * .8) }, N = Math.max(2, Math.min(40, +d.personen || 10)), rh = 11;
    const zahl = v => String(Math.round(v * 100) / 100).replace(".", ",");
    const cols = [["Zutat", .34], ["für 20 Personen", .33], [`für ${N} Personen`, .33]].map(([t, f]) => [t, f * c.w]);
    let svg = "", y = 0; const br = [];
    svg += S.rect(.2, .2, c.w - .4, rh * (PESTO.length + 1) - .4, { farbe: FARBE.tinte, d: .35, rx: 1.5 });
    let x = 0; cols.forEach(([t, w], i) => { svg += txt(x + w / 2, rh / 2 + fsz(c) * .3, t, { ...os, anchor: "mitte", b: true }); if (i) svg += S.linie(x, 0, x, rh * (PESTO.length + 1), { farbe: FARBE.tinte, d: .3 }); x += w; });
    svg += S.linie(.2, rh, c.w - .2, rh, { farbe: FARBE.tinte, d: .35 });
    PESTO.forEach(([n, m, e], i) => {
      const yy = rh * (i + 1), mid = yy + rh / 2 + fsz(c) * .33;
      svg += hit(i, yy, rh, c.w) + txt(3, mid, n, o) + txt(cols[0][1] + cols[1][1] / 2, mid, `${zahl(m)} ${e}`, { ...o, anchor: "mitte" });
      if (c.loes) svg += txt(cols[0][1] + cols[1][1] + cols[2][1] / 2, mid, `${zahl(m * N / 20)} ${e}`, { ...o, anchor: "mitte", farbe: L });
      if (i < PESTO.length - 1) svg += S.linie(.2, yy + rh, c.w - .2, yy + rh, { farbe: FARBE.hell, d: .25 });
      br.push(yy + rh);
    });
    return { h: rh * (PESTO.length + 1), svg, br };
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
const bei = (k, name, extra = {}) => ({ name, typ: "kraeuter", ic: MODUS[k][4], d: { modus: k, ...extra } });
const EIN = [
  bei("verwendung", "Wofür nimmt man das Kraut?", { n: STD_N.verwendung }),
  bei("lebensdauer", "Zu welcher Gruppe gehört das Kraut?", { n: STD_N.lebensdauer }),
  bei("spirale", "Wohin in die Kräuterspirale?", { n: STD_N.spirale }),
  bei("spiralebild", "Kräuterspirale beschriften", { n: 8 }),
  bei("bild", "Mittelmeerkräuter beschriften", { n: 6, pro: 3, items: BILDER.map(b => b[0]) }),
  bei("richtig", "Richtig oder falsch?", { n: STD_N.richtig }),
  bei("reihe", "Kräuterspirale bauen: Reihenfolge", { was: "spirale" }),
  bei("reihe", "Kräuterturm bauen: Reihenfolge", { was: "turm" }),
  bei("reihe", "Pesto zubereiten: Reihenfolge", { was: "pesto" }),
  bei("begriffe", "Begriffe erklären", { n: STD_N.begriffe }),
  bei("pesto", "Pesto-Rezept umrechnen", { personen: 10 }),
];
AB.themenBausteine.push({ fach: "schulgarten", fachName: "Schulgarten", thema: "kraeuter-wildpflanzen", themaName: "Kräuter und Wildpflanzen", eintraege: EIN });
})();
