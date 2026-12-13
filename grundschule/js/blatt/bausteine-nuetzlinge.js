/* Arbeitsblatt – Nützlinge und naturnaher Garten (Schulgarten): Förderung, Fanggeräte, Aussagen prüfen, Reihenfolgen, Begriffe, Bilder beschriften, Beobachtungsbogen.
   Inhalte nach Lehnert / Köhler / Benkowitz (2016), Kap. 2.9 (S. 64–67), 5.2–5.4 (S. 120–127) und Material 3.1–3.12. */
(() => {
"use strict";
const { txt, txtBreite, satz, S, FARBE, PT, r2, mischen, baustein } = AB;
const L = FARBE.loes;

/* ---------- Daten ---------- */
/* Hilfe für Tiere: [Maßnahme, Tier] (Buch S. 65–66) */
const HILFE = [
  ["Florfliegenkasten mit Holzwolle", "Florfliegen"],
  ["Umgekehrter, mit Holzwolle gefüllter Blumentopf im Obstbaum", "Ohrwürmer"],
  ["Blühstreifen mit Doldenblütlern", "Weichkäfer"],
  ["Reisig-, Laub- und Steinhaufen", "Spinnen"],
  ["Geschützte Sandfläche unter einem Dach", "Sandwespen und Sandbienen"],
  ["Nistkasten, einmal im Jahr gereinigt", "Singvögel"],
  ["Löcher in Hartholz bohren", "Wildbienen"],
];
/* Fanggeräte: [Wen fängt man?, Gerät] (Buch S. 121, 127) */
const GERAETE = [
  ["Am Boden lebende Tiere, z. B. Laufkäfer", "Barberfalle"],
  ["Fluginsekten an krautigen Pflanzen", "Kescher"],
  ["Käfer und Wanzen auf Sträuchern und Bäumen", "Klopfschirm"],
  ["Nachtaktive Insekten", "Lichtfalle"],
  ["Insekten mit besonderen Nahrungsansprüchen", "Köder"],
  ["Spinnen zum Einsaugen und Betrachten", "Exhaustor"],
];
const REIHEN = {
  ameisenloewe: ["Der Ameisenlöwe", ["Ein Insekt fällt in den Sandtrichter.", "Der Sand rutscht nach, das Insekt kommt nicht mehr hinaus.", "Aus der Trichtermitte wird weiterer Sand nach ihm geworfen.", "Am Trichtergrund ergreift der Ameisenlöwe es mit seinen Zangen.", "Er saugt das Insekt aus.", "Die leere Hülle schleudert er aus dem Trichter."]],
  nisthilfe: ["Nisthilfe für Wildbienen bauen", ["Schutzbrille und Schutzhandschuhe anziehen.", "Mit Bohrern von 2 bis 10 mm Löcher in den Hartholzklotz bohren. Das Holz nicht durchstoßen.", "Den Klotz umdrehen und Späne und Bohrmehl herausklopfen.", "Auf der Rückseite mit dem dicksten Bohrer ein 1 cm tiefes Loch bohren.", "Die Nisthilfe sonnig an einem Nagel aufhängen. Sie darf nicht wackeln.", "Ein Jahr lang beobachten, welche Wildbienen einziehen."]],
  kescher: ["Insektenkescher bauen", ["An beiden Seiten des Alubandes 3 cm abmessen und markieren.", "Das Aluband kreisrund biegen.", "Beide Enden an den Markierungen im rechten Winkel nach außen knicken.", "Aluband und Stiel mit der Schlauchschelle verbinden.", "Gardinenstoff zuschneiden und das Klettband aufkleben.", "Das Netz umschlagen und die offenen Seiten zusammennähen.", "Den Beutel mit dem Klettband am Aluband befestigen."]],
};
/* Aussagen: [Text, Antwort 0/1, Berichtigung] */
const RF = [
  ["Biozide schädigen auch Nützlinge und Bestäuber.", 1],
  ["Monokulturen helfen, Schädlinge klein zu halten.", 0, "Monokulturen fördern pflanzenfressende Insekten und Krankheitserreger."],
  ["Nistkästen für Vögel werden einmal im Jahr kontrolliert und gereinigt.", 1],
  ["Ohrwürmer fressen Blattläuse an Obstbäumen.", 1],
  ["Ohne Blattläuse gibt es keine Marienkäfer.", 1],
  ["Ameisen sind immer Nützlinge.", 0, "Sie halten Blattlauskolonien wie „Nutztiere“ und beschützen sie."],
  ["Ein Marienkäfer mit vielen Punkten ist älter als einer mit wenigen.", 0, "Die Punktzahl sagt nichts über das Alter."],
  ["Wildbienen am Nest zu beobachten ist ungefährlich, wenn man sie nicht anfasst.", 1],
  ["Alle Bohrlöcher einer Wildbienen-Nisthilfe sollen gleich groß sein.", 0, "Sie sollen verschieden groß sein (2 bis 10 mm), weil Wildbienen verschieden groß sind."],
  ["Der Ameisenlöwe ist die Larve der Ameisenjungfer.", 1],
  ["Neozoen sind Tiere, die schon immer bei uns leben.", 0, "Neozoen hat der Mensch bei uns eingeführt oder eingeschleppt."],
  ["Kinder mit Bienengift-Allergie dürfen direkt an den Bienen arbeiten.", 0, "Allergische Kinder dürfen nicht unmittelbar mit den Bienen arbeiten."],
  ["Fehlt eine wichtige Struktur wie Nahrung oder ein Versteck, bleiben die Tiere aus.", 1],
  ["Um Tiere aus dem Kescher zu holen, dreht man den Beutel zum Licht.", 1],
  ["Die Barberfalle fängt Fluginsekten.", 0, "Sie fängt am Boden lebende Tiere wie Laufkäfer."],
  ["Florfliegenkästen mit Holzwolle bieten ein Winterquartier.", 1],
];
const RFT = ["richtig", "falsch"];
const waehle = (d, pool, n) => { if (d.modus !== "richtig") return mischen(pool).slice(0, n); const r = mischen(RF.filter(x => x[1]).map(x => x[0])), f = mischen(RF.filter(x => !x[1]).map(x => x[0])); const nf = Math.min(f.length, Math.round(n / 2)), nr = Math.min(r.length, n - nf); return mischen([...r.slice(0, nr), ...f.slice(0, n - nr)]); };

const BEGRIFFE = [
  ["Nützling", "Tier, das dem Gärtner hilft"], ["Biozid", "Mittel gegen Schädlinge, Pilze und Bakterien"],
  ["Ameisenlöwe", "Larve der Ameisenjungfer"], ["Neozoon", "Tier, das der Mensch bei uns eingeführt hat"],
  ["Exhaustor", "Gerät, mit dem man kleine Tiere einsaugt"], ["Biotop", "Lebensraum von Tieren und Pflanzen"],
  ["Nisthilfe", "Ort, an dem Tiere wie Wildbienen oder Vögel ihr Nest bauen können"], ["Barberfalle", "Becher im Boden, der am Boden lebende Tiere fängt"]];
/* Bilder: [Name, Datei, Breite/Höhe, Gruppe] – Fotos aus dem Handbuch S. 66, 121, 124; Zeichnungen aus Material 3.1 und 3.2 */
const BD = "bilder/schulgarten/nuetzlinge/";
const GRUPPEN = { nisthilfen: "Nisthilfen", neozoen: "Neue Tiere im Garten", ameisen: "Ameisenlöwe und Ameisenjungfer", boden: "Bodentiere: mit bloßem Auge", lupe: "Bodentiere: mit der Lupe", mikro: "Bodentiere: mit dem Mikroskop", geraete: "Geräte zum Fangen und Untersuchen" };
const BILDER = [
  ["Hornissenkasten", "hornissenkasten", 200 / 299, "nisthilfen"], ["Hohle Stängel in Blechdose", "pflanzenstaengel-dose", 200 / 296, "nisthilfen"], ["Ziegel-Nisthilfe", "ziegel-nisthilfe", 205 / 303, "nisthilfen"], ["Wildbienenhotel", "wildbienenhotel", 630 / 486, "nisthilfen"],
  ["Ameisenlöwe", "ameisenloewe", 208 / 299, "ameisen"], ["Ameisenjungfer", "ameisenjungfer", 434 / 297, "ameisen"],
  ["Asiatischer Marienkäfer", "asiatischer-marienkaefer", 203 / 177, "neozoen"], ["Büffelzikade", "buffelzikade", 203 / 173, "neozoen"], ["Kartoffelkäfer", "kartoffelkaefer", 203 / 173, "neozoen"],
  ["Steinkriecher", "steinkriecher", 306 / 917, "boden"], ["Erdläufer", "erdlaeufer", 438 / 834, "boden"], ["Bandfüßer", "bandfuesser", 196 / 728, "boden"], ["Saftkugler", "saftkugler", 448 / 422, "boden"],
  ["Kugelassel", "kugelassel", 468 / 439, "boden"], ["Schnurfüßer", "schnurfuesser", 1153 / 288, "boden"], ["Regenwurm", "regenwurm", 1053 / 293, "boden"],
  ["Raubmilbe", "raubmilbe", 528 / 936, "lupe"], ["Hornmilbe", "hornmilbe", 432 / 588, "lupe"], ["Modermilbe", "modermilbe", 417 / 591, "lupe"], ["Schildkrötenmilbe", "schildkroetenmilbe", 381 / 388, "lupe"], ["Springschwanz", "springschwanz", 1000 / 681, "lupe"],
  ["Rädertierchen", "raedertierchen", 380 / 348, "mikro"], ["Milbe", "milbe-mikro", 398 / 286, "mikro"], ["Fadenwurm", "fadenwurm", 438 / 256, "mikro"], ["Ruderfußkrebs", "ruderfusskrebs", 362 / 395, "mikro"],
  ["Uhrglastierchen", "uhrglastierchen", 341 / 306, "mikro"], ["Schmelztierchen", "schmelztierchen", 408 / 314, "mikro"], ["Bärtierchen", "baertierchen", 367 / 294, "mikro"],
  ["Pinzette", "pinzette", 477 / 349, "geraete"], ["Lupe", "lupe", 464 / 411, "geraete"], ["Beobachtungsdose", "dosen", 223 / 396, "geraete"], ["Barberfalle", "barberfalle", 454 / 564, "geraete"],
  ["Kescher", "kescher", 565 / 462, "geraete"], ["Klopfschirm", "klopfschirm", 542 / 298, "geraete"], ["Wanne", "wanne", 530 / 313, "geraete"], ["Exhaustor", "exhaustor", 398 / 469, "geraete"], ["Lichtfalle", "lichtfalle", 197 / 582, "geraete"]];
const BILD = n => BILDER.find(b => b[0] === n);
const BGRUPPE = g => BILDER.filter(b => b[3] === g).map(b => b[0]);
/* Bodentiere: womit sieht man sie? (Material 3.1) und wovon leben sie? (Material 3.1, Text auf Blatt 3) */
const WOMIT = [...BGRUPPE("boden").map(n => [n, 0]), ...BGRUPPE("lupe").map(n => [n, 1]), ...BGRUPPE("mikro").map(n => [n, 2])];
const WOMITT = ["bloßes Auge", "Lupe", "Mikroskop"];
const ERN = [["Kugelassel", 0], ["Springschwanz", 1], ["Modermilbe", 1], ["Fadenwurm", 1], ["Erdläufer", 2], ["Raubmilbe", 2]];
const ERNT = ["Pflanzenabfall", "Bakterien und Pilze", "andere Tiere"];
/* Geräte mit eindeutiger Aufgabe (Buch S. 121, 127) */
const GBILD = ["Barberfalle", "Kescher", "Klopfschirm", "Lichtfalle", "Exhaustor"];
const GAUFG = { Barberfalle: "fängt am Boden lebende Tiere, z. B. Laufkäfer", Kescher: "fängt Fluginsekten an krautigen Pflanzen", Klopfschirm: "fängt Käfer und Wanzen von Sträuchern und Bäumen", Lichtfalle: "lockt nachtaktive Insekten an", Exhaustor: "saugt Spinnen und andere kleine Tiere ein" };
const PFLANZEN = { stockrose: "Stockrose", brennnessel: "Brennnessel", distel: "Distel", frei: "Eigene Pflanze" };

const MODI = [
  ["hilfe", "Wer wird gefördert?", "Welche Tiere helfen wir damit? Schreibe die Tiere dazu.", "schreiben", "M12 21v-7M12 14c-3 0-5-2-5-5 3 0 5 2 5 5zM12 14c3 0 5-2 5-5-3 0-5 2-5 5z"],
  ["geraet", "Welches Gerät fängt wen?", "Welches Gerät passt? Schreibe das Gerät dazu.", "schreiben", "M12 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12M12 15v6"],
  ["bild", "Bilder beschriften", "Wie heißt das? Schreibe den Namen unter das Bild.", "schreiben", "M4 4h7v7H4zM4 16h16M4 20h16M14 6h6M14 9h4"],
  ["geraetbild", "Gerät und Aufgabe verbinden", "Welches Gerät passt zu welcher Aufgabe? Schreibe den Buchstaben in das Kästchen.", "verbinden", "M4 7h6M14 17h6M10 7c4 0 0 10 4 10"],
  ["womit", "Womit erkennst du das Tier?", "Kreuze an: Womit kannst du das Tier erkennen?", "ankreuzen", "M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12M14.5 14.5L20 20"],
  ["ernaehrung", "Wovon leben die Bodentiere?", "Kreuze an: Wovon lebt das Tier?", "ankreuzen", "M4 12h16M12 4v16"],
  ["richtig", "Richtig oder falsch?", "Kreuze an: Ist die Aussage richtig oder falsch?", "ankreuzen", "M4 12l5 5 11-11"],
  ["reihe", "Reihenfolge ordnen", "Bringe die Schritte in die richtige Reihenfolge. Schreibe die Zahlen davor.", "nummerieren", "M5 6h2M5 12h2M5 18h2M10 6h9M10 12h9M10 18h9"],
  ["begriffe", "Begriffe erklären", "Was passt zusammen? Schreibe den Buchstaben in das Kästchen.", "verbinden", "M4 7h6M14 17h6M10 7c4 0 0 10 4 10"],
  ["beobachten", "Beobachtungsbogen: Tiere an einer Pflanze", "Suche an der Pflanze nach Tieren. Trage ein, was du findest.", "beobachten", "M4 5h16v14H4zM4 10h16M10 5v14"],
];
/* nicht mehr auswählbar (für Grundschulkinder wenig ergiebig), alte Blätter zeigen sie weiter an */
const ENTFERNT = ["womit"];
const MODUS = Object.fromEntries(MODI.map(m => [m[0], m]));
const SYMS = MODI.map(m => m[3]);
const ANWS = MODI.map(m => m[2]);
const ist = (...m) => d => m.includes(d.modus);
const MIT_AUSWAHL = ["hilfe", "geraet", "bild", "geraetbild", "womit", "ernaehrung", "richtig", "begriffe"];
const STD_N = { hilfe: 5, geraet: 5, bild: 4, geraetbild: 5, womit: 8, ernaehrung: 6, richtig: 8, begriffe: 6 };
const poolVon = d => d.modus === "hilfe" ? HILFE.map(x => x[0]) : d.modus === "geraet" ? GERAETE.map(x => x[0]) : d.modus === "bild" ? BGRUPPE(d.gruppe || "nisthilfen") : d.modus === "geraetbild" ? GBILD : d.modus === "womit" ? WOMIT.map(x => x[0]) : d.modus === "ernaehrung" ? ERN.map(x => x[0]) : d.modus === "richtig" ? RF.map(x => x[0]) : d.modus === "begriffe" ? BEGRIFFE.map(x => x[0]) : [];
const sigVon = d => JSON.stringify([d.items, d.modus, +d.n, !!d.fest, d.was, d.gruppe]);

baustein("nuetzlinge", {
  name: "Nützlinge und Tiere im Garten", kat: "sache", versteckt: true, such: "nützlinge nützling schädling tiere garten insekten wildbienen nisthilfe insektenhotel ohrwurm florfliege marienkäfer blattlaus kescher barberfalle neozoen ameisenlöwe biotop artenschutz stockrose schulgarten",
  ic: "M12 21v-7M12 14c-3 0-5-2-5-5 3 0 5 2 5 5zM12 14c3 0 5-2 5-5-3 0-5 2-5 5z",
  neu: () => ({ anw: ANWS[0], sym: [SYMS[0]], modus: "hilfe", n: 5, items: [], fest: false, was: "nisthilfe", pro: 3, gruppe: "nisthilfen", korr: false, speicher: true, pflanze: "stockrose", zeilen: 2, loesText: true }),
  anw: ANWS[0],
  f: [
    { t: "wahl", k: "modus", l: "Aufgabe", o: MODI.filter(m => !ENTFERNT.includes(m[0])).map(m => [m[0], m[1]]), gen: true },
    { t: "wahl", k: "was", l: "Thema", o: Object.entries(REIHEN).map(([k, v]) => [k, v[0]]), gen: true, wenn: ist("reihe") },
    { t: "wahl", k: "pflanze", l: "Pflanze", o: Object.entries(PFLANZEN), wenn: ist("beobachten") },
    { t: "zahl", k: "zeilen", l: "Zeilen pro Pflanzenteil", min: 1, max: 4, wenn: ist("beobachten") },
    { t: "wahl", k: "gruppe", l: "Bilder", o: Object.entries(GRUPPEN), gen: true, wenn: ist("bild") },
    { t: "zahl", k: "n", l: "Anzahl", min: 2, max: 16, gen: true, wenn: d => MIT_AUSWAHL.includes(d.modus) },
    { t: "zahl", k: "pro", l: "Bilder pro Zeile", min: 2, max: 4, wenn: ist("bild") },
    { t: "wuerfel", l: "Neu mischen", wenn: d => d.modus !== "beobachten" },
    { t: "eigen", k: "items", l: "Auswahl", wenn: d => MIT_AUSWAHL.includes(d.modus), html: d => { const an = new Set(d.items || []);
      return `<div class="ab-seg mehr raster" style="--sp:${["bild", "womit"].includes(d.modus) ? 2 : 1}" data-mehrliste="items">${poolVon(d).map(p => `<button data-v="${p.replace(/"/g, "&quot;")}" class="${an.has(p) ? "an" : ""}">${p}</button>`).join("")}</div>`; } },
    { t: "an", k: "fest", l: "Auswahl beim Mischen behalten", gen: true, wenn: d => MIT_AUSWAHL.includes(d.modus) },
    { t: "an", k: "erste", l: "Schritt 1 vorgeben", wenn: ist("reihe") },
    { t: "an", k: "speicher", l: "Wörter vorgeben", wenn: ist("hilfe", "geraet", "bild") },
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
    const len = d.modus === "reihe" ? REIHEN[d.was || "nisthilfe"][1].length : Math.max((d.items || []).length, 2);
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
    return (R[d.modus] || R.hilfe)(d, c);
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

const R = {
  hilfe(d, c) { return zuordnen(d, c, d.items.map(p => HILFE.find(x => x[0] === p))); },
  geraet(d, c) { return zuordnen(d, c, d.items.map(p => GERAETE.find(x => x[0] === p))); },
  richtig(d, c) { return zweiSpalten(d, c, d.items.map(t => { const x = RF.find(r => r[0] === t); return [t, x[1] ? 0 : 1, x[2]]; }), RFT, d.korr); },
  reihe(d, c) {
    const o = { fam: c.fam, size: c.size }, st = REIHEN[d.was || "nisthilfe"][1], s = Math.min(8, fsz(c) * 2);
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
      const reihe = l.slice(z * pro, z * pro + pro), ih = Math.max(30, Math.min(70, Math.max(...reihe.map(b => cw / b[2]))));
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
  womit(d, c) { return bildTabelle(d, c, d.items.map(n => [n, WOMIT.find(x => x[0] === n)[1]]), WOMITT); },
  ernaehrung(d, c) { return bildTabelle(d, c, d.items.map(n => [n, ERN.find(x => x[0] === n)[1]]), ERNT); },
  geraetbild(d, c) {
    const l = d.items, o = { fam: c.fam, size: c.size }, s = Math.min(8, fsz(c) * 2), iw = 46, ih = 26, bx = iw + 6, rx = bx + s + 10, rw = c.w - rx;
    const sh = d.perm2.slice(0, l.length), pos = k => sh.indexOf(k);
    let y = 0, svg = ""; const br = [];
    l.forEach((p, i) => {
      const j = sh[i], t = satz(`${BUCH[i]})  ${GAUFG[l[j]]}`, { w: rw, ...o, x0: 0, y0: 0 }), rh = Math.max(ih + 4, t.h + 4);
      svg += hit(i, y, rh, c.w) + S.bild(BD + BILD(p)[1] + ".png", 0, y + (rh - ih) / 2, iw, ih) + kasten(bx, y + (rh - s) / 2, s);
      if (c.loes) svg += txt(bx + s / 2, y + rh / 2 + fsz(c) * .36, BUCH[pos(i)], { ...o, anchor: "mitte", b: true, farbe: L });
      svg += `<g transform="translate(${r2(rx)} ${r2(y + (rh - t.h) / 2)})">${t.svg}</g>` + S.linie(0, y + rh, c.w, y + rh, { farbe: FARBE.hell, d: .25 });
      y += rh; br.push(y);
    });
    return { h: y, svg, br };
  },
  beobachten(d, c) {
    const o = { fam: c.fam, size: c.size }, os = { fam: c.fam, size: Math.min(c.size, 11) }, teile = ["Blatt", "Stängel", "Blüte", "Frucht / Same"], z = Math.max(1, Math.min(4, +d.zeilen || 2)), rh = 9.5;
    const cols = [["Pflanzenteil", .22], ["Tierart", .38], ["Anzahl", .14], ["Larve / Imago", .26]].map(([t, f]) => [t, f * c.w]);
    let y = 0, svg = ""; const br = [];
    const kopf = [["Pflanze", PFLANZEN[d.pflanze] && d.pflanze !== "frei" ? PFLANZEN[d.pflanze] : ""], ["Ort", ""], ["Datum", ""], ["Wetter", ""]];
    const kw = (c.w - 9) / 4;
    kopf.forEach(([l, e], i) => { const x = i * (kw + 3), w0 = txtBreite(l + ":", os); svg += txt(x, 8, l + ":", { ...os, farbe: FARBE.grau }) + linie0(x + w0 + 2, 9.2, x + kw); if (e) svg += txt(x + w0 + 3, 7.6, e, { ...os, farbe: FARBE.tinte }); });
    y = 15; br.push(y);
    const n = teile.length * z, th = rh + n * rh;
    svg += S.rect(.2, y + .2, c.w - .4, th - .4, { farbe: FARBE.tinte, d: .35, rx: 1.5 });
    let x = 0; cols.forEach(([t, w], i) => { svg += txt(x + w / 2, y + rh / 2 + fsz(c) * .3, t, { ...os, anchor: "mitte", b: true }); if (i) svg += S.linie(x, y, x, y + th, { farbe: FARBE.tinte, d: .3 }); x += w; });
    svg += S.linie(.2, y + rh, c.w - .2, y + rh, { farbe: FARBE.tinte, d: .35 });
    teile.forEach((t, k) => {
      const yy = y + rh + k * z * rh;
      svg += txt(3, yy + rh / 2 + fsz(c) * .3, t, { ...o, size: Math.min(c.size, (cols[0][1] - 4) / Math.max(1, txtBreite(t, { ...o, size: 1 }))) });
      for (let j = 0; j < z; j++) { const ly = yy + (j + 1) * rh; if (k < teile.length - 1 || j < z - 1) svg += S.linie(j === z - 1 ? .2 : cols[0][1], ly, c.w - .2, ly, { farbe: j === z - 1 ? FARBE.tinte : FARBE.hell, d: j === z - 1 ? .3 : .25 }); }
      br.push(yy + z * rh);
    });
    return { h: y + th, svg, br: [y, ...br.slice(1)].filter(v => v > y) };
  },
};

/* Bild und Name links, Ankreuzspalten rechts */
function bildTabelle(d, c, l, kopf) {
  const o = { fam: c.fam, size: c.size }, os = { fam: c.fam, size: Math.max(7, c.size * .8) }, s = 5, iw = 44, ih = 24;
  const bw = kopf.map(t => Math.max(txtBreite(t, os), s) + 4), tot = bw.reduce((a, b) => a + b, 0) + 3 * kopf.length;
  const xs = []; let x = c.w - tot; kopf.forEach((t, k) => { xs.push(x); x += bw[k] + 3; });
  let y = 0, svg = ""; const br = [];
  kopf.forEach((t, k) => { svg += txt(xs[k] + bw[k] / 2, 4, t, { ...os, anchor: "mitte", farbe: FARBE.grau }); });
  y = 8;
  l.forEach(([n, a], i) => {
    const b = BILD(n), rh = ih + 5, my = y + rh / 2;
    svg += hit(i, y, rh, c.w) + S.bild(BD + b[1] + ".png", 0, y + 2.5, iw, ih) + txt(iw + 5, my + fsz(c) * .35, n, o);
    xs.forEach((x0, q) => { const cx = x0 + bw[q] / 2 - s / 2; svg += kasten(cx, my - s / 2, s); if (c.loes && a === q) svg += kreuz(cx + s / 2, my, s * 1.3); });
    svg += S.linie(0, y + rh, c.w, y + rh, { farbe: FARBE.hell, d: .25 }); y += rh; br.push(y);
  });
  return { h: y, svg, br };
}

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
const bei = (k, name, extra = {}) => ({ name, typ: "nuetzlinge", ic: MODUS[k][4], d: { modus: k, ...extra } });
const EIN = [
  bei("hilfe", "Wer wird gefördert?", { n: STD_N.hilfe }),
  bei("geraet", "Welches Gerät fängt wen?", { n: STD_N.geraet }),
  bei("bild", "Nisthilfen beschriften", { n: 4, pro: 2, items: BGRUPPE("nisthilfen"), gruppe: "nisthilfen" }),
  bei("bild", "Neue Tiere im Garten beschriften", { n: 3, pro: 3, items: BGRUPPE("neozoen"), gruppe: "neozoen" }),
  bei("bild", "Bodentiere im Kompost beschriften", { n: 6, pro: 3, gruppe: "boden" }),
  bei("bild", "Winzige Bodentiere beschriften", { n: 6, pro: 3, gruppe: "mikro" }),
  bei("bild", "Fanggeräte beschriften", { n: 6, pro: 3, gruppe: "geraete" }),
  bei("geraetbild", "Gerät und Aufgabe verbinden", { n: 5 }),
  bei("ernaehrung", "Wovon leben die Bodentiere?", { n: 6 }),
  bei("richtig", "Richtig oder falsch?", { n: STD_N.richtig }),
  bei("reihe", "Der Ameisenlöwe: Reihenfolge", { was: "ameisenloewe" }),
  bei("reihe", "Nisthilfe bauen: Reihenfolge", { was: "nisthilfe" }),
  bei("reihe", "Insektenkescher bauen: Reihenfolge", { was: "kescher" }),
  bei("begriffe", "Begriffe erklären", { n: STD_N.begriffe }),
  bei("beobachten", "Beobachtungsbogen: Tiere an einer Pflanze"),
];
AB.themenBausteine.push({ fach: "schulgarten", fachName: "Schulgarten", thema: "nuetzlinge", themaName: "Nützlinge und naturnaher Garten", eintraege: EIN });
})();
