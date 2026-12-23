/* Arbeitsblatt – Deutsch (neue Formate): Stolperwörter, Lesemalblatt, Sachtext, Comic, Rechtschreibstrategien, Abschreibtext,
   Wörterbuch, Nomen, Adjektive steigern, Verben konjugieren, Satzzeichen */
(() => {
"use strict";
const { txt, txtBreite, satz, S, FARBE, PT, r2, baustein, lineatur, LINEATUR, mischen, zufall } = AB;
const L = FARBE.loes, G = FARBE.grau, T = FARBE.tinte;
const K = c => c.size * PT;
const g = (x, y, inner) => `<g transform="translate(${r2(x)} ${r2(y)})">${inner}</g>`;
const hit = (i, x, y, w, h) => `<rect data-item="${i}" x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" fill="#fff" fill-opacity="0"/>`;
const zeilen = t => String(t || "").split("\n").map(s => s.trim()).filter(Boolean);
const linArt = (d, c) => d.lin && LINEATUR[d.lin] ? d.lin : c.lin;
const standards = (d, anw, key) => { if (!d.anw || Object.values(anw).includes(d.anw)) d.anw = anw[key]; };
const kasten = (x, y, w, h, wert, c, o = {}) => S.rect(x, y, w, h, { d: .35, rx: 1, fill: o.fill }) + (c.loes && wert !== undefined && wert !== "" ? txt(x + w / 2, y + h / 2 + K(c) * .35, String(wert), { fam: c.fam, size: Math.min(c.size, o.max || c.size), farbe: L, anchor: "mitte" }) : "");
const wahlN = (arr, n) => mischen(arr).slice(0, n);
function zellen(c, items, zw, draw, abst = 6, vgap = 5) {
  if (!items.length) return { h: 10, svg: "", br: [] };
  const r = AB.raster(items.length, c.w, zw, abst), cells = items.map((it, i) => draw(it, i, r.zw)), rows = [];
  cells.forEach((cl, i) => { const z = r.pos(i).z; rows[z] = Math.max(rows[z] || 0, cl.h); });
  const ys = []; let y = 0; rows.forEach((h, z) => { ys[z] = y; y += h + vgap; });
  const lw = r.lw || 0;
  let svg = ""; cells.forEach((cl, i) => { const p = r.pos(i); svg += hit(i, p.x - lw, ys[p.z], r.zw + lw, rows[p.z]) + g(p.x, ys[p.z], cl.svg); });
  return { h: y - vgap, svg, br: [], teilLw: lw };
}

/* =====================================================================
   Stolperwörter
   ===================================================================== */
const STOLPER = {
  leicht: ["Die Katze trinkt [Stuhl].", "Der Vogel [Brot] auf dem Baum.", "Ich putze meine [Wolke].", "Im Winter schneit es und ist [heiß].", "Mama kocht eine leckere [Tür].", "Der Fisch schwimmt im [Haus].",
    "Ich schreibe mit dem [Eis].", "Das Auto hat vier [Ohren].", "Wir essen Suppe mit dem [Ball].", "Am Abend gehe ich ins [Regen].", "Die Kuh frisst [Schuhe].", "Der Hund [Tisch] laut."],
  mittel: ["Wenn es regnet, spanne ich den [Teller] auf.", "Der Bäcker backt jeden Morgen frische [Schrauben].", "Im Sommer baden wir gern im [Schnee].", "Zum Geburtstag bekommt Lena einen [Besen] zum Spielen.",
    "Nach der Schule machen wir unsere [Fenster].", "Die Bienen sammeln Nektar und machen daraus [Zahnpasta].", "Der Igel hält im Winter einen [Sonnenschlaf].", "Mit dem Zug fahren wir in den [Fisch].",
    "Die Lehrerin schreibt mit Kreide an die [Wiese].", "Im Herbst fallen die bunten [Reifen] von den Bäumen."],
  schwer: ["Ich [geht] heute zur Schule.", "Die Kinder [spielt] im Garten.", "Wir [esst] gern Pizza.", "Du [gehe] nach Hause.", "Er [lese] ein Buch.", "Das Mädchen [hüpfen] über die Pfütze.",
    "Der Hund [bellen] den Postboten an.", "Ihr [fahren] mit dem Rad zur Schule.", "Die Sonne [scheinen] am Himmel.", "Meine Schwester [malen] ein Bild."],
};
const ST_ANW = "Ein Wort passt nicht in den Satz. Streiche es durch.";
function stGen(d) {
  standards(d, { x: ST_ANW }, "x");
  const pool = d.liste === "eigen" ? zeilen(d.eigen) : d.liste === "mo" ? AB.stolperMo?.saetze || [] : STOLPER[d.liste || "leicht"];
  // „Mo im Wunderwald“ ist eine Geschichte: Reihenfolge bleibt
  d.items = d.liste === "mo" ? pool.slice(0, d.n || 8) : wahlN(pool, d.n || 8);
  const h = AB.stolperMo?.herkunft; if (d.liste === "mo") d.herkunft = h; else if (h && d.herkunft === h) delete d.herkunft;
}
baustein("stolper", {
  name: "Stolperwörter", kat: "deutsch", such: "stolperwörter stolpern blitzlesen wort zu viel lesen satz falsches wort durchstreichen lesetraining leseverständnis",
  ic: "M4 18h16M7 18v-4l3-3 2 2 4-5v10",
  neu: () => ({ anw: ST_ANW, liste: "leicht", n: 8, items: [], eigen: "Der Hund [Tisch] bellt." }),
  anw: ST_ANW,
  f: [{ t: "wahl", k: "liste", l: "Sätze", o: [["leicht", "Einfach (Klasse 1)"], ["mittel", "Mittel (Klasse 2/3)"], ["schwer", "Grammatik (Klasse 3/4)"], ["mo", "Geschichte: Mo im Wunderwald"], ["eigen", "Eigene Sätze"]], gen: true },
    { t: "lang", k: "eigen", l: "Eigene Sätze (Stolperwort in [ ])", zeilen: 5, gen: true, wenn: d => d.liste === "eigen" }, { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 20, gen: true }, { t: "wuerfel" }],
  gen: stGen,
  render(d, c) {
    if (!d.items) stGen(d);
    let y = 0, svg = "";
    d.items.forEach((s, i) => {
      const m = /^(.*)\[(.+?)\](.*)$/.exec(s) || [0, s, "", ""], runs = [{ t: `${i + 1}. `, b: true }, { t: m[1] }, c.loes ? { t: m[2], b: true, farbe: L } : { t: m[2] }, { t: m[3] }];
      const r = satz(runs, { w: c.w, size: c.size, fam: c.fam, y0: y }); svg += hit(i, 0, y, c.w, r.h) + r.svg; y += r.h + 4;
    });
    return { h: Math.max(10, y - 4), svg, br: [] };
  },
});

/* =====================================================================
   Lesemalblatt
   ===================================================================== */
const MALEN = ["Der Hase sitzt auf der Wiese.", "Die Sonne scheint über dem Haus.", "Ein Fisch schwimmt im Teich.", "Am Baum hängen drei rote Äpfel.", "Das Mädchen hat einen gelben Regenschirm.", "Ein Boot fährt auf dem See.",
  "Der Vogel sitzt im Nest.", "Die Katze schläft auf dem Sofa.", "Ein Junge fliegt mit einem Drachen.", "Zwei Schmetterlinge fliegen über die Blumen."];
const FARBEN = { rot: "#e5484d", blau: "#2d6cdf", gelb: "#ffd43b", grün: "#22a35a", orange: "#fb923c", lila: "#9b59b6", braun: "#8d5a2b", rosa: "#f48fb1", schwarz: "#222222", grau: "#9aa0a6" };
const FSAETZE = [["Die Sonne ist gelb.", "gelb"], ["Der Frosch ist grün.", "grün"], ["Das Meer ist blau.", "blau"], ["Die Erdbeere ist rot.", "rot"], ["Die Karotte ist orange.", "orange"], ["Der Baumstamm ist braun.", "braun"],
  ["Die Nacht ist schwarz.", "schwarz"], ["Die Pflaume ist lila.", "lila"], ["Das Schwein ist rosa.", "rosa"], ["Der Elefant ist grau.", "grau"]];
function lmGen(d) {
  standards(d, { malen: "Lies den Satz. Male ein Bild dazu.", farben: "Lies. Male das Kästchen in der richtigen Farbe aus." }, d.modus || "malen");
  if (d.modus === "farben" && d.n === 2) d.n = 6; else if (d.modus !== "farben" && d.n === 6) d.n = 2;
  d.items = d.modus === "farben" ? wahlN(FSAETZE, d.n || 6) : wahlN(MALEN, d.n || 2);
}
baustein("lesemal", {
  name: "Lesemalblatt", kat: "deutsch", such: "lesemalblatt lesen malen satz bild farben farbwörter erstlesen lesen lernen",
  ic: "M4 20l4-1 11-11-3-3L5 16zM14 6l3 3",
  neu: () => ({ anw: "Lies den Satz. Male ein Bild dazu.", modus: "malen", n: 2, items: [] }),
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["malen", "Satz lesen und Bild malen"], ["farben", "Farbwörter lesen und ausmalen"]], gen: true }, { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 10, gen: true }, { t: "wuerfel" }],
  eigen: {
    felder: [{ k: "eigenMalen", l: "Sätze (je Zeile einer)", z: 5, modi: ["malen"], beispiel: "Der Hase sitzt auf der Wiese.\nDie Sonne scheint über dem Haus.", platzhalter: "Ein Satz pro Zeile" },
      { k: "eigenFarben", l: "Sätze mit Farbwort (je Zeile einer)", z: 6, modi: ["farben"], beispiel: "Die Sonne ist gelb.\nDer Frosch ist grün.\nDas Meer ist blau.", platzhalter: "Das Farbwort im Satz wird erkannt" }],
    hinweis: d => d.modus === "farben" ? "Das Farbwort im Satz (rot, blau, gelb, grün …) bestimmt das Kästchen. Sonst: „Satz = Farbe“." : "Jede Zeile wird ein Satz mit Malfeld.",
    apply(d) {
      const fehl = [];
      if (d.modus === "farben") d.items = zeilen(d.eigenFarben).map(z => { const [sz, fw] = z.split(/\s*=\s*/), f = Object.keys(FARBEN).find(k => (fw ? fw.toLowerCase() === k : new RegExp("\\b" + k + "\\b", "i").test(sz))); if (!f) fehl.push(z); return f ? [sz, f] : null; }).filter(Boolean);
      else d.items = zeilen(d.eigenMalen);
      return fehl;
    },
  },
  gen: lmGen,
  render(d, c) {
    if (!d.items) lmGen(d);
    if (d.modus === "farben") return zellen(c, d.items, 80, ([s, f]) => { const r = satz(s, { w: 66, size: c.size, fam: c.fam }); const sz = 9; return { svg: r.svg + S.rect(68, Math.max(0, r.h / 2 - sz / 2), sz, sz, { d: .4, rx: 1, fill: c.loes ? FARBEN[f] : "#fff" }), h: Math.max(r.h, sz) }; }, 8, 6);
    return zellen(c, d.items, 82, (s) => { const r = satz(s, { w: 80, size: c.size, fam: c.fam }); const th = K(c) * 1.45 * 2 + .5; return { svg: r.svg + S.rect(0, th + 2, 80, 46, { d: .4, rx: 1.5 }), h: th + 48 }; }, 6, 6);
  },
});

/* =====================================================================
   Sachtext erschließen
   ===================================================================== */
const SACHTEXTE = {
  igel: { name: "Der Igel", abs: [["Nahrung", "Der Igel ist ein [Insektenfresser]. Er frisst [Käfer], [Würmer] und [Schnecken]. Meist geht er in der Dämmerung und nachts auf Futtersuche."], ["Stacheln", "Auf dem Rücken hat der Igel etwa 6 000 [Stacheln]. Bei Gefahr [rollt] er sich zu einer Kugel zusammen. So können ihn Feinde kaum verletzen."], ["Winterschlaf", "Im Winter findet ein Igel kaum Nahrung. Deshalb hält er einen [Winterschlaf] in einem Haufen aus Laub und Reisig. Dabei schlägt sein Herz nur noch sehr langsam."]],
    rf: [["Der Igel frisst am liebsten Nüsse.", 1], ["Ein Igel hat etwa 6 000 Stacheln.", 0], ["Im Winter hält der Igel einen Winterschlaf.", 0], ["Der Igel schläft nachts.", 1]],
    fr: [["Was frisst der Igel?", "Käfer, Würmer und Schnecken."], ["Was macht der Igel bei Gefahr?", "Er rollt sich zu einer Kugel zusammen."], ["Wo hält der Igel Winterschlaf?", "In einem Haufen aus Laub und Reisig."]] },
  biene: { name: "Die Honigbiene", abs: [["Das Bienenvolk", "In einem Bienenvolk lebt eine [Königin]. Im Sommer gehören bis zu 50 000 [Arbeiterinnen] dazu. Nur die Königin legt [Eier]."], ["Nektar und Pollen", "Die Bienen fliegen von Blüte zu Blüte. Sie sammeln [Nektar] und [Pollen]. Dabei bestäuben sie die Blüten."], ["Honig", "Aus dem Nektar machen die Bienen [Honig]. Sie lagern ihn in den Waben im Bienenstock. Davon ernähren sie sich im [Winter]."]],
    rf: [["Im Sommer leben bis zu 50 000 Bienen in einem Volk.", 0], ["Die Männchen legen die Eier.", 1], ["Bienen sammeln Nektar und Pollen.", 0], ["Bienen bestäuben beim Sammeln die Blüten.", 0]],
    fr: [["Wer legt die Eier?", "Die Königin."], ["Was sammeln die Bienen?", "Nektar und Pollen."], ["Wo lagern die Bienen den Honig?", "In den Waben."]] },
  wurm: { name: "Der Regenwurm", abs: [["Der Körper", "Der Regenwurm hat keine [Augen] und keine Beine. Sein Körper besteht aus vielen [Ringen]. Mit der [Haut] spürt er Licht und Feuchtigkeit."], ["Die Nahrung", "Regenwürmer fressen abgestorbene [Pflanzenteile] wie Laub. Sie ziehen die Blätter in ihre Gänge. Auch Erde nehmen sie auf."], ["Der Nutzen", "Durch die Gänge kommen Luft und Wasser in den Boden. Der Regenwurm [lockert] die Erde. Seine Ausscheidungen machen den Boden fruchtbar."]],
    rf: [["Der Regenwurm hat Augen wie ein Maulwurf.", 1], ["Der Regenwurm frisst Laub.", 0], ["Regenwürmer lockern den Boden.", 0], ["Der Regenwurm hat sechs Beine.", 1]],
    fr: [["Wie spürt der Regenwurm Licht?", "Mit der Haut."], ["Was frisst der Regenwurm?", "Abgestorbene Pflanzenteile."], ["Warum ist er nützlich?", "Er lockert den Boden."]] },
};
const SA_ANW = { markieren: "Lies den Text. Unterstreiche die wichtigen Wörter.", ueberschrift: "Welche Überschrift passt? Schreibe den Buchstaben in das Kästchen.", richtigfalsch: "Lies den Text. Stimmt der Satz? Kreuze an.", fragen: "Beantworte die Fragen mit einem Satz." };
baustein("sachtext", {
  name: "Sachtext erschließen", kat: "deutsch", such: "sachtext lesen erschließen schlüsselwörter überschrift richtig falsch fragen lesestrategie igel biene regenwurm",
  ic: "M5 4h14v16H5zM8 8h8M8 12h8M8 16h5",
  neu: () => ({ anw: SA_ANW.markieren, text: "igel", modus: "markieren", lin: "" }),
  f: [{ t: "wahl", k: "text", l: "Text", o: Object.entries(SACHTEXTE).map(([k, v]) => [k, v.name]), gen: true }, { t: "wahl", k: "modus", l: "Aufgabe", o: [["markieren", "Wichtige Wörter markieren"], ["ueberschrift", "Überschriften zuordnen"], ["richtigfalsch", "Richtig oder falsch"], ["fragen", "Fragen beantworten"]], gen: true }, { t: "lin", k: "lin", l: "Lineatur", wenn: d => d.modus === "fragen" }, { t: "wuerfel" }],
  eigen: {
    ohne: ["n", "text"],
    felder: [{ k: "eigenSach", l: "Text (1. Zeile Titel, dann je Zeile ein Absatz „Überschrift: Text“)", z: 9, platzhalter: "Wichtige Wörter in [eckigen Klammern]",
      beispiel: "Der Igel\nNahrung: Der Igel ist ein [Insektenfresser]. Er frisst [Käfer], [Würmer] und [Schnecken].\nStacheln: Auf dem Rücken hat der Igel etwa 6 000 [Stacheln]. Bei Gefahr [rollt] er sich zu einer Kugel zusammen.\nWinterschlaf: Im Winter hält der Igel einen [Winterschlaf] in einem Haufen aus Laub." },
      { k: "eigenRF", l: "Sätze: „Satz = richtig“ oder „= falsch“", z: 5, modi: ["richtigfalsch"], beispiel: "Der Igel frisst am liebsten Nüsse. = falsch\nEin Igel hat etwa 6 000 Stacheln. = richtig" },
      { k: "eigenFr", l: "Fragen: „Frage = Antwort“", z: 5, modi: ["fragen"], beispiel: "Was frisst der Igel? = Käfer, Würmer und Schnecken.\nWas macht der Igel bei Gefahr? = Er rollt sich zu einer Kugel zusammen." }],
    hinweis: "Schlüsselwörter in [ ] werden beim Markieren in der Lösung hervorgehoben. Überschriften zum Zuordnen stehen vor dem Doppelpunkt.",
    apply(d) {
      const z = zeilen(d.eigenSach), fehl = [], abs = z.slice(1).map((l, i) => { const m = /^([^:\[\]]{1,40}):\s*(.+)$/.exec(l); return m ? [m[1].trim(), m[2].trim()] : ["Absatz " + (i + 1), l]; });
      const paar = t => zeilen(t).map(l => { const q = l.split(/\s*=\s*/); if (q.length < 2 || !q[1]) { fehl.push(l); return null; } return [q[0].trim(), q.slice(1).join("=").trim()]; }).filter(Boolean);
      d.eigenSachtext = { name: z[0] || "Text", abs, rf: paar(d.eigenRF).map(([sz, a]) => [sz, /^(f|falsch|nein)/i.test(a) ? 1 : 0]), fr: paar(d.eigenFr) };
      let r; do r = mischen(abs.map((_, i) => i)); while (abs.length > 2 && r.every((v, i) => v === i)); d.reihe = r;
      return fehl;
    },
  },
  gen(d) { standards(d, SA_ANW, d.modus || "markieren"); d.reihe = mischen([0, 1, 2]); },
  render(d, c) {
    const T0 = d.eigenAn && d.eigenSachtext ? d.eigenSachtext : SACHTEXTE[d.text] || SACHTEXTE.igel, o = { fam: c.fam, size: c.size }; let svg = txt(0, 5, T0.name, { ...o, b: true, size: c.size * 1.1 }), y = 9;
    const ueb = d.modus === "ueberschrift", reihe = d.reihe || [0, 1, 2];
    if (ueb) { let x = 0; reihe.forEach((ai, q) => { const t = `${String.fromCharCode(65 + q)}  ${T0.abs[ai][0]}`, w = txtBreite(t, o) + 6; svg += S.rect(x, y, w, K(c) * 1.2 + 2, { d: .3, rx: 1.5, fill: "#fbfaf6" }) + txt(x + 3, y + K(c) * .95 + .8, t, o); x += w + 3; }); y += K(c) * 1.2 + 6; }
    T0.abs.forEach(([h, t], i) => {
      const mark = d.modus === "markieren" && c.loes, runs = []; t.split(/(\[[^\]]+\])/).forEach(p => { const m = /^\[(.+)\]$/.exec(p); if (m) runs.push(mark ? { t: m[1], b: true, farbe: L, u: true } : { t: m[1] }); else if (p) runs.push({ t: p }); });
      const w0 = ueb ? c.w - 12 : c.w, r = satz(runs, { w: w0, size: c.size, fam: c.fam, x0: ueb ? 12 : 0, y0: y });
      svg += r.svg; if (ueb) svg += kasten(0, y, 9, 9, String.fromCharCode(65 + reihe.indexOf(i)), c); y += r.h + 3;
    });
    if (d.modus === "richtigfalsch") { const tb = AB.kreuzTabelle(c, T0.rf.map(([s, a]) => [s, a]), ["richtig", "falsch"], { zeile: 9 }); svg += g(0, y + 2, tb.svg); y += tb.h + 2; }
    if (d.modus === "fragen") { const art = linArt(d, c); T0.fr.forEach(([q, a], i) => { svg += txt(0, y + K(c) * 1.1, `${i + 1}. ${q}`, { ...o, b: true }); y += K(c) * 1.5 + 1; const Lz = lineatur(art, c.w, 1); svg += g(0, y, Lz.svg + (c.loes ? AB.loesAufLinien(a, Lz, art, c) : "")); y += Lz.h + 4; }); }
    return { h: y, svg, br: [] };
  },
});

/* =====================================================================
   Sprechblasen und Comic
   ===================================================================== */
const CO_ANW = { blasen: "Zeichne ins Bild. Schreibe in die Blasen.", erzaehl: "Zeichne zu jedem Kasten ein Bild.", begriffe: "Wie heißen die Teile eines Comics? Schreibe die Begriffe auf." };
const sprechblase = (x, y, w, h, fuss = 1) => S.pfad(`M${r2(x + 4)} ${r2(y)}H${r2(x + w - 4)}Q${r2(x + w)} ${r2(y)} ${r2(x + w)} ${r2(y + 4)}V${r2(y + h - 4)}Q${r2(x + w)} ${r2(y + h)} ${r2(x + w - 4)} ${r2(y + h)}H${r2(x + w / 2 + 6 * fuss + 4)}L${r2(x + w / 2 + 8 * fuss)} ${r2(y + h + 6)}L${r2(x + w / 2 + 2 * fuss)} ${r2(y + h)}H${r2(x + 4)}Q${r2(x)} ${r2(y + h)} ${r2(x)} ${r2(y + h - 4)}V${r2(y + 4)}Q${r2(x)} ${r2(y)} ${r2(x + 4)} ${r2(y)}z`, { d: .4, fill: "#fff" });
const denkblase = (x, y, w, h) => { let s = `<ellipse cx="${r2(x + w / 2)}" cy="${r2(y + h / 2)}" rx="${r2(w / 2)}" ry="${r2(h / 2)}" fill="#fff" stroke="${T}" stroke-width=".4" stroke-dasharray="1.4 1"/>`; s += S.kreis(x + w / 2 - 6, y + h + 3, 2, { d: .35, fill: "#fff" }) + S.kreis(x + w / 2 - 10, y + h + 7, 1.2, { d: .35, fill: "#fff" }); return s; };
function comicBegriffe(c) {
  const o = { fam: c.fam, size: c.size }, W = Math.min(c.w, 120), H = 62; let svg = S.rect(0, 0, W, H, { d: .6, fill: "#fff" });
  svg += S.rect(2, 2, 46, 9, { d: .35, fill: "#fff3c4" }) + txt(4, 8, "Am Morgen …", { ...o, size: c.size * .7 });
  svg += sprechblase(8, 18, 40, 14) + txt(28, 27, "Guten Morgen!", { ...o, size: c.size * .65, anchor: "mitte" });
  svg += denkblase(66, 14, 42, 18) + txt(87, 25, "Ich habe Hunger.", { ...o, size: c.size * .6, anchor: "mitte" });
  svg += S.kreis(30, 45, 4, { d: .4, fill: "#fff" }) + S.linie(30, 49, 30, 58, { d: .5 }) + S.kreis(88, 45, 4, { d: .4, fill: "#fff" }) + S.linie(88, 49, 88, 58, { d: .5 });
  const kw = txtBreite("KNURR!", { ...o, size: c.size * .9, b: true }); svg += txt(W - 6 - kw, H - 5, "KNURR!", { ...o, size: c.size * .9, b: true });
  const ch = (x, y, t) => S.kreis(x, y, 3.2, { d: .4, fill: "#fff", farbe: "#2d6cdf" }) + txt(x, y + 1.3, t, { ...o, size: c.size * .65, b: true, anchor: "mitte", farbe: "#2d6cdf" });
  svg += ch(50, 4, "A") + ch(50, 20, "B") + ch(112, 16, "C") + ch(W - 12 - kw, H - 7.5, "D") + ch(W - 3, 3, "E");
  const names = [["A", "Erzählkasten"], ["B", "Sprechblase"], ["C", "Denkblase"], ["D", "Soundwort"], ["E", "Panel"]]; let y = H + 8;
  svg += txt(0, y - 2, "", o); names.forEach(([b, n], i) => { const x = (i % 2) * (c.w / 2), yy = y + Math.floor(i / 2) * 11; svg += txt(x, yy + 5.5, b + " =", { ...o, b: true, farbe: "#2d6cdf" }) + S.linie(x + 12, yy + 6.5, x + c.w / 2 - 6, yy + 6.5, { d: .3 }) + (c.loes ? txt(x + 13, yy + 5.5, n, { ...o, farbe: L }) : ""); });
  return { h: y + 33, svg };
}
baustein("comic", {
  name: "Sprechblasen und Comic", kat: "deutsch", such: "comic sprechblase denkblase erzählkasten panel soundwort bildergeschichte schreiben zeichnen",
  ic: "M4 5h16v10H12l-4 4v-4H4z",
  neu: () => ({ anw: CO_ANW.blasen, modus: "blasen", n: 4, erzaehl: "Am Morgen steht Lisa auf.\nDraußen regnet es.\nLisa nimmt ihren Schirm.\nPlötzlich scheint die Sonne!" }),
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["blasen", "Panels mit Blasen füllen"], ["erzaehl", "Zu Erzählkästen zeichnen"], ["begriffe", "Comic-Begriffe benennen"]], gen: true },
    { t: "zahl", k: "n", l: "Panels", min: 2, max: 6, wenn: d => d.modus === "blasen" }, { t: "lang", k: "erzaehl", l: "Erzählkästen (je Zeile ein Panel)", zeilen: 5, wenn: d => d.modus === "erzaehl" }, { t: "wuerfel" }],
  gen(d) { standards(d, CO_ANW, d.modus || "blasen"); },
  render(d, c) {
    const o = { fam: c.fam, size: c.size };
    if (d.modus === "begriffe") { const r = comicBegriffe(c); return { h: r.h, svg: r.svg, br: [] }; }
    const caps = d.modus === "erzaehl" ? zeilen(d.erzaehl) : Array.from({ length: d.n || 4 }, () => ""), n = caps.length, sp = n >= 5 ? 3 : 2, gap = 5, pw = (c.w - gap * (sp - 1)) / sp, ph = pw * .78; let svg = "";
    caps.forEach((cap, i) => {
      const x = (i % sp) * (pw + gap), y = Math.floor(i / sp) * (ph + gap + 4); let s = S.rect(0, 0, pw, ph, { d: .6, fill: "#fff" });
      if (d.modus === "erzaehl") { const r = satz(cap, { w: pw - 6, size: c.size * .85, fam: c.fam, x0: 3, y0: 3 }); s += S.rect(0, 0, pw, r.h + 5, { d: .4, fill: "#fff3c4" }) + r.svg; }
      else if (i % 3 === 1) s += denkblase(pw * .12, 4, pw * .6, ph * .3); else s += sprechblase(pw * .1, 4, pw * .62, ph * .28, i % 2 ? -1 : 1);
      svg += hit(i, x, y, pw, ph) + g(x, y, s);
    });
    return { h: Math.ceil(n / sp) * (ph + gap + 4) - gap, svg, br: [] };
  },
});

/* =====================================================================
   Rechtschreibstrategien zuordnen
   ===================================================================== */
const STRAT = [["Schwingen", ["Sonne", "Katze", "Mutter", "Affe", "Tasse", "Kette"], "#2d6cdf"], ["Verlängern", ["Hund", "Wald", "Berg", "Korb", "Brot", "Kind"], "#22a35a"], ["Ableiten", ["Hände", "Bäume", "Häuser", "Mäuse", "Bäcker", "Träume"], "#fb923c"], ["Merken", ["Vogel", "Vater", "Käse", "Uhr", "Fahrrad", "viel"], "#9b59b6"]];
/* Duden „So schreibe ich fehlerfrei“ S. 33 (Strategie Nachdenken): Strategien und Farben wie im Buch; Wörter aus den Lösungen S. 72–73 */
const STRAT_D = [["Verlängern", ["aufregend", "mutig", "rund", "schräg", "das Pferd", "der Rand", "wund", "der Korb", "lieb", "grob", "der Tag", "es klebt", "sie lag", "du trägst"], "#e5484d"],
  ["Verwandte suchen", ["schwärmt", "kämpfen", "Räuber", "ärmlich", "täglich", "Äste", "Kälte", "trägt", "schläft", "Läuse", "Nächte", "Zäune", "Häuser", "Wärme"], "#2d6cdf"],
  ["Zerlegen", ["Ausbildung", "beendet", "Vorrat", "verregnet", "aussprechen", "Annahmestelle", "Auffahrt", "beerdigen", "Ausstieg", "Abbiegung", "Vorrunde", "Enttäuschung", "Aussicht", "abbrennen"], "#22a35a"],
  ["Den langen und kurzen Vokal unterscheiden", ["schwimmt", "Ritter", "stellten", "Knappe", "Wolke", "Hütte", "Katze", "Schiffe", "trennen", "Tante", "stolpern", "offen", "fassen", "Fenster"], "#d6336c"]];
const ST = d => d.system === "duden" ? STRAT_D : STRAT;
const STR_ANW = ["Welche Strategie hilft? Kreuze an.", "Sortiere die Wörter nach der Strategie."];
const stAnw = d => { if (!d.anw || STR_ANW.includes(d.anw) || d.anw === STRAT5_ANW[0]) d.anw = d.modus === "uebersicht" ? STRAT5_ANW[0] : d.modus === "sortieren" ? STR_ANW[1] : STR_ANW[0]; };
const SSYM = [(x, y) => S.pfad(`M${x - 5} ${y}Q${x} ${y + 6} ${x + 5} ${y}`, { d: .5, fill: "none", farbe: "#fff" }), (x, y) => S.linie(x - 5, y + 2, x + 5, y + 2, { d: .5, farbe: "#fff" }) + S.pfad(`M${x + 2} ${y - 1}L${x + 5} ${y + 2}L${x + 2} ${y + 5}`, { d: .5, fill: "none", farbe: "#fff" }), (x, y) => S.linie(x - 4, y + 5, x + 4, y - 3, { d: .5, farbe: "#fff" }) + S.pfad(`M${x} ${y - 3}H${x + 4}V${y + 1}`, { d: .5, fill: "none", farbe: "#fff" }), (x, y) => AB.stern(x, y + 1, 4.5, "#fff", "#fff")];
/* Duden „So schreibe ich fehlerfrei“ S. 4: die fünf Rechtschreibstrategien. Eigene schlichte Zeichen (Linien-Piktogramme in einer Farbfamilie, abschaltbar) –
   nicht die Kinderfiguren des Hefts. Wortlaut wie im Heft: „Mitsprechen – Wörter deutlich mitsprechen“ usw. */
const STRAT5_ANW = ["Die fünf Rechtschreibstrategien heißen:", "Wörter deutlich mitsprechen", "Über Wörter gründlich nachdenken", "Wörter üben und sich merken", "Wörter im Wörterbuch nachschlagen", "Wörter genau kontrollieren"];
const SZD_FARBE = ["#1f8a7e", "#23809f", "#2f6fb3", "#4a5eb0", "#6350a8"];
/* Zeichen i an Mitte (x, y) mit Linienfarbe f; Mund · Denkblase · Zettel · aufgeschlagenes Buch · Lupe */
const SZD = [
  (x, y, f) => S.pfad(`M${x - 4.2} ${y}Q${x} ${y - 3.8} ${x + 4.2} ${y}Q${x} ${y + 3.8} ${x - 4.2} ${y}Z`, { d: .55, farbe: f }) + S.linie(x - 4.2, y, x + 4.2, y, { d: .45, farbe: f }),
  (x, y, f) => `<ellipse cx="${r2(x)}" cy="${r2(y - 1.3)}" rx="4.6" ry="3.2" fill="none" stroke="${f}" stroke-width=".55"/>` + S.kreis(x - 2.2, y + 3.1, .95, { d: .5, farbe: f }) + S.kreis(x - 3.8, y + 4.7, .5, { d: .5, farbe: f }),
  (x, y, f) => S.pfad(`M${x - 3.4} ${y - 4.4}H${x + 1.4}L${x + 3.4} ${y - 2.4}V${y + 4.4}H${x - 3.4}Z`, { d: .55, farbe: f }) + S.linie(x - 1.7, y - .6, x + 1.7, y - .6, { d: .45, farbe: f }) + S.linie(x - 1.7, y + 1.6, x + 1.7, y + 1.6, { d: .45, farbe: f }),
  (x, y, f) => S.pfad(`M${x} ${y - 2.6}Q${x - 2.4} ${y - 3.8} ${x - 4.8} ${y - 2.8}V${y + 3}Q${x - 2.4} ${y + 2} ${x} ${y + 3.2}Q${x + 2.4} ${y + 2} ${x + 4.8} ${y + 3}V${y - 2.8}Q${x + 2.4} ${y - 3.8} ${x} ${y - 2.6}Z`, { d: .55, farbe: f }) + S.linie(x, y - 2.6, x, y + 3.2, { d: .45, farbe: f }),
  (x, y, f) => S.kreis(x - 1, y - 1, 3.1, { d: .6, farbe: f }) + S.linie(x + 1.3, y + 1.3, x + 4.4, y + 4.4, { d: .8, farbe: f, rund: true }),
];
const SZD_NAME = ["Mitsprechen", "Nachdenken", "Merken", "Nachschlagen", "Kontrollieren"];
/* Zeichen als Kreis mit Zeichnung; farbig = Farbfamilie, sonst grau */
AB.strategieZeichen = (i, x, y, r = 6, farbig = true) => S.kreis(x, y, r, { fill: farbig ? SZD_FARBE[i] : "#fff", farbe: farbig ? SZD_FARBE[i] : "#6b7785", d: farbig ? 0 : .5 }) + `<g transform="translate(${r2(x)} ${r2(y)}) scale(.82) translate(${r2(-x)} ${r2(-y)})">${SZD[i](x, y, farbig ? "#fff" : "#4b5563")}</g>`;
function strategienUebersicht(d, c) {
  const o = { fam: c.fam, size: c.size }, farbig = d.farbig !== false, r = 5.6, nb = Math.max(...SZD_NAME.map(n => txtBreite(n, { ...o, b: true }))), dx = 2 * r + 4 + nb + 6, sp = AB.satzSprache || ((t, oo) => satz(t, oo));
  let svg = "", y = 0; const br = [];
  SZD_NAME.forEach((n, i) => {
    const t = sp(STRAT5_ANW[i + 1], { w: Math.max(30, c.w - dx), size: c.size, fam: c.fam, x0: 0, y0: 0 }, c), rh = Math.max(2 * r + 3, t.h + 3);
    svg += AB.strategieZeichen(i, r + .5, y + rh / 2, r, farbig) + txt(2 * r + 4, y + rh / 2 + K(c) * .33, n, { ...o, b: true, farbe: farbig ? SZD_FARBE[i] : T }) + g(dx, y + (rh - t.h) / 2, t.svg);
    y += rh; if (i < 4) { svg += S.linie(0, y, c.w, y, { d: .2, farbe: "#d5dbe2" }); br.push(y); }
  });
  return { h: y, svg, br };
}
baustein("strategien", {
  name: "Rechtschreibstrategien", kat: "deutsch", such: "rechtschreibstrategien schwingen verlängern ableiten merken rechtschreibung zuordnen",
  ic: "M5 7h5M5 12h5M5 17h5M14 7l5 5-5 5",
  neu: () => ({ anw: "Welche Strategie hilft? Kreuze an.", modus: "kreuzen", system: "fresch", n: 8, umfang: "alle", items: [] }),
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["kreuzen", "Strategie ankreuzen"], ["sortieren", "Wörter in Spalten schreiben"], ["uebersicht", "Die fünf Strategien (Duden)"]], gen: true }, { t: "wahl", k: "system", l: "Strategien nach", o: [["fresch", "FRESCH"], ["duden", "Duden (So schreibe ich fehlerfrei)"]], gen: true, wenn: d => d.modus !== "uebersicht" }, { t: "wahl", k: "umfang", l: "Strategien", o: [["alle", "Alle vier"], ["drei", "Ohne Schwingen"]], gen: true, wenn: d => d.modus !== "uebersicht" && d.system !== "duden" }, { t: "zahl", k: "n", l: "Wörter", min: 3, max: 16, gen: true, wenn: d => d.modus !== "uebersicht" }, { t: "an", k: "farbig", l: "Farbig", wenn: d => d.modus === "uebersicht" }, { t: "wuerfel", wenn: d => d.modus !== "uebersicht" }],
  eigen: {
    ohne: ["n", "umfang"],
    felder: [{ k: "eigenWoerter", modi: ["kreuzen", "sortieren"], l: "Wörter: „Wort = Strategie“ (je Zeile eins)", z: 8, platzhalter: "Hund = Verlängern", beispiel: "Sonne = Schwingen\nHund = Verlängern\nHände = Ableiten\nVogel = Merken" }],
    hinweis: d => d.system === "duden" ? "Strategie: Verlängern, Verwandte suchen, Zerlegen oder Vokal (der Anfang genügt)." : "Strategie: Schwingen, Verlängern, Ableiten oder Merken (der Anfangsbuchstabe genügt).",
    apply(d) {
      const fehl = [];
      d.items = zeilen(d.eigenWoerter).map(z => { const q = z.split(/\s*[=:,]\s*/), w = q[0], k = (q[1] || "").toLowerCase(), T = ST(d), i = k ? T.findIndex(s => s[0].toLowerCase().startsWith(k) || (k.startsWith("vokal") && /Vokal/.test(s[0]))) : -1; if (!w || i < 0) { fehl.push(z); return null; } return [w, i]; }).filter(Boolean);
      d.umfang = d.system === "duden" || d.items.some(t => t[1] === 0) ? "alle" : "drei"; stAnw(d); return fehl;
    },
  },
  gen(d) {
    const st = ST(d).map((s, i) => [s, i]).filter(([s, i]) => d.system === "duden" || d.umfang !== "drei" || i > 0), pool = []; st.forEach(([s, i]) => s[1].forEach(w => pool.push([w, i])));
    d.items = wahlN(pool, d.n || 8); stAnw(d);
  },
  render(d, c) {
    if (d.modus === "uebersicht") return strategienUebersicht(d, c);
    const o = { fam: c.fam, size: c.size }, T = ST(d), idx = d.system !== "duden" && d.umfang === "drei" ? [1, 2, 3] : [0, 1, 2, 3], items = d.items || [];
    /* Name der Strategie im Kopf der Spalte: einzeilig, wenn er passt (auch etwas kleiner); sonst zweizeilig – nie abgeschnitten */
    const kopfText = (cw, i) => {
      const t = T[i][0], x0 = d.system === "duden" ? 2.5 : 12, avail = cw - x0 - 1.5, s0 = c.size * .85, ob = sz => ({ ...o, size: sz, b: true, farbe: "#fff" }), w0 = txtBreite(t, ob(s0)), ein = s0 * Math.min(1, avail / w0);
      if (ein >= c.size * .6 || !t.includes(" ")) return txt(x0, 6.8, t, ob(Math.max(ein, c.size * .4)));
      const ws = t.split(" "); let best = null;
      for (let k = 1; k < ws.length; k++) { const a = ws.slice(0, k).join(" "), b = ws.slice(k).join(" "), w = Math.max(txtBreite(a, ob(s0)), txtBreite(b, ob(s0))); if (!best || w < best.w) best = { a, b, w }; }
      const z = Math.min(c.size * .62, s0 * avail / best.w);
      return txt(x0, 4.3, best.a, ob(z)) + txt(x0, 8.3, best.b, ob(z));
    };
    const head = (cw, i) => S.rect(0, 0, cw, 10, { fill: T[i][2], d: 0, rx: 1.5 }) + (d.system === "duden" ? "" : SSYM[i](5.5, 5)) + kopfText(cw, i);
    if (d.modus === "sortieren") {
      const cw = (c.w - 4 * (idx.length - 1)) / idx.length; let svg = "", lh = K(c) * 1.2 + 4; const mx = Math.max(...idx.map(i => items.filter(t => t[1] === i).length), 2);
      idx.forEach((i, q) => { const x = q * (cw + 4); svg += g(x, 0, head(cw, i)); for (let r = 0; r < mx; r++) { const y = 10 + (r + 1) * lh; svg += S.linie(x, y, x + cw, y, { farbe: "#aab", d: .3 }); } items.filter(t => t[1] === i).forEach((t, r) => { if (c.loes) svg += txt(x + 1, 10 + (r + 1) * lh - 1.2, t[0], { ...o, farbe: L }); }); });
      const bk = []; let x = 0, y = 10 + (mx + 1) * lh + 5; svg += txt(0, y - 1, "", o); const kc = mischen(items.map(t => t[0])); let xx = 0, yy = y; kc.forEach(wd => { const w = txtBreite(wd, o) + 6; if (xx + w > c.w) { xx = 0; yy += K(c) * 1.2 + 4; } svg += S.rect(xx, yy, w, K(c) * 1.2 + 2, { d: .3, rx: 1.5, fill: "#fbfaf6" }) + txt(xx + 3, yy + K(c) * .95 + .8, wd, o); xx += w + 2.5; });
      return { h: yy + K(c) * 1.2 + 2, svg, br: [] };
    }
    const kopf = idx.map(i => T[i][0]), tb = AB.kreuzTabelle(c, items.map(([w, i]) => [w, idx.indexOf(i)]), kopf, { zeile: 9 });
    return { h: tb.h, svg: tb.svg, br: [] };
  },
});

/* =====================================================================
   Abschreibtext
   ===================================================================== */
const ABTEXTE = { garten: ["Im Garten blüht die Sonnenblume. Sie wächst jeden Tag ein Stück.", "Ein [Vogel] sitzt auf dem Zaun und singt sein Lied.", "Die Bienen summen von Blüte zu Blüte."], schule: ["In der Schule lernen wir lesen, schreiben und rechnen.", "In der Pause spielen die Kinder auf dem Hof.", "Bald beginnen die [Ferien]. Dann fahren wir ans Meer."], winter: ["Im Winter liegt [viel] Schnee.", "Die Kinder bauen einen Schneemann.", "Am Abend trinken wir heißen Tee."] };
const AB_SCHRITTE = [["Lesen", "#2d6cdf"], ["Merken", "#22a35a"], ["Schreiben", "#fb923c"], ["Vergleichen", "#9b59b6"]];
baustein("abschreiben", {
  name: "Abschreibtext", kat: "deutsch", such: "abschreiben abschreibtext merkwörter lesen merken schreiben vergleichen schreiben üben lineatur",
  ic: "M5 5h8v14H5zM15 8h4M15 12h4M15 16h4",
  neu: () => ({ anw: "Schreibe den Text ab. Die Merkwörter sind unterstrichen.", wahl: "garten", text: "", lin: "", schritte: true }),
  f: [{ t: "wahl", k: "wahl", l: "Text", o: [["garten", "Im Garten"], ["schule", "In der Schule"], ["winter", "Im Winter"], ["eigen", "Eigener Text"]] }, { t: "lang", k: "text", l: "Eigener Text (je Zeile ein Abschnitt, Merkwörter in [ ])", zeilen: 5, wenn: d => d.wahl === "eigen" },
    { t: "an", k: "schritte", l: "Abschreib-Schritte zeigen" }, { t: "lin", k: "lin", l: "Lineatur" }],
  render(d, c) {
    const o = { fam: c.fam, size: c.size }, art = linArt(d, c), abs = d.wahl === "eigen" ? zeilen(d.text) : (ABTEXTE[d.wahl] || ABTEXTE.garten); let svg = "", y = 0; const br = [];
    if (d.schritte !== false) { let x = 0; AB_SCHRITTE.forEach(([n, col], i) => { svg += S.kreis(x + 3.2, 3.5, 3.2, { fill: col, d: 0 }) + txt(x + 3.2, 4.8, String(i + 1), { ...o, size: c.size * .65, b: true, anchor: "mitte", farbe: "#fff" }) + txt(x + 8, 4.8, n, { ...o, size: c.size * .75, farbe: G }); x += 10 + txtBreite(n, { ...o, size: c.size * .75 }) + 6; }); y = 11; }
    abs.forEach((t, i) => {
      const runs = []; t.split(/(\[[^\]]+\])/).forEach(p => { const m = /^\[(.+)\]$/.exec(p); if (m) runs.push({ t: m[1], u: true, b: true }); else if (p) runs.push({ t: p }); });
      const r = satz(runs, { w: c.w, size: c.size, fam: c.fam, y0: y }); svg += hit(i, 0, y, c.w, r.h) + r.svg; y += r.h + 2;
      const plain = t.replace(/[\[\]]/g, ""), n = Math.max(1, Math.ceil(txtBreite(plain, o) * 1.08 / c.w)), Lz = lineatur(art, c.w, n); svg += g(0, y, Lz.svg + (c.loes ? AB.loesAufLinien(plain, Lz, art, c) : "")); y += Lz.h + 5; if (i < abs.length - 1) br.push(y - 2.5);
    });
    return { h: y - 5, svg, br };
  },
});

/* =====================================================================
   Im Wörterbuch nachschlagen
   ===================================================================== */
const WBP = ["Apfel", "Ball", "Baum", "Biene", "Brot", "Dach", "Dorf", "Ei", "Eis", "Fahrrad", "Fisch", "Frosch", "Gans", "Garten", "Haus", "Hund", "Igel", "Insel", "Jacke", "Katze", "Kind", "Lampe", "Maus", "Mond", "Nase", "Nest", "Ofen", "Oma", "Papier", "Pilz", "Rad", "Regen", "Sand", "Schiff", "Sonne", "Tasche", "Tisch", "Uhr", "Vogel", "Wald", "Wasser", "Zahn", "Zug"].sort((a, b) => a.localeCompare(b, "de"));
const WB_ANW = { seite: "Schau auf die Wörterbuchseite. Steht das Wort auf dieser Seite?", finden: "Auf welcher Seite steht das Wort? Schreibe den Buchstaben." };
function wbGen(d) {
  standards(d, WB_ANW, d.modus || "seite"); const N = WBP.length;
  if (d.modus === "finden") { const cut = [0, Math.round(N / 3), Math.round(2 * N / 3), N]; d.seiten = [0, 1, 2].map(i => [cut[i], cut[i + 1] - 1]); d.items = wahlN(WBP.map((w, i) => [w, i]), d.n || 5).map(([w, i]) => [w, d.seiten.findIndex(s => i >= s[0] && i <= s[1])]); return; }
  const a = zufall(6, N - 18), s = [a, a + 9]; d.seiten = [s];
  const inn = wahlN(WBP.slice(s[0], s[1] + 1), Math.ceil((d.n || 6) / 2)), aus = wahlN([...WBP.slice(0, s[0]), ...WBP.slice(s[1] + 1)], Math.floor((d.n || 6) / 2));
  d.items = mischen([...inn.map(w => [w, 0]), ...aus.map(w => [w, 1])]);
}
baustein("woerterbuch", {
  name: "Im Wörterbuch nachschlagen", kat: "deutsch", such: "wörterbuch nachschlagen leitwörter alphabet abc seite suchen",
  ic: "M5 4h12a2 2 0 012 2v14H7a2 2 0 01-2-2zM9 8h6",
  neu: () => ({ anw: WB_ANW.seite, modus: "seite", n: 6, items: [], seiten: [] }),
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["seite", "Steht das Wort auf der Seite?"], ["finden", "Auf welcher Seite steht es?"]], gen: true }, { t: "zahl", k: "n", l: "Wörter", min: 2, max: 10, gen: true }, { t: "wuerfel" }],
  eigen: {
    ohne: ["n"],
    felder: [{ k: "eigenWoerter", l: "Wörter (je Zeile eins)", z: 6, platzhalter: "Ein Wort pro Zeile", beispiel: "Hund\nApfel\nSonne\nFisch\nIgel\nZahn" }],
    hinweis: d => d.modus === "finden" ? "Die Seiten teilen das Wörterbuch alphabetisch in drei Teile; die Lösung wird automatisch bestimmt." : "Die Seite wird passend zu deinen Wörtern gewählt; „ja“ oder „nein“ steht in der Lösung.",
    apply(d) {
      const ws = zeilen(d.eigenWoerter), cmp = (a, b) => a.localeCompare(b, "de"), N = WBP.length;
      if (d.modus === "finden") { const cut = [0, Math.round(N / 3), Math.round(2 * N / 3), N]; d.seiten = [0, 1, 2].map(i => [cut[i], cut[i + 1] - 1]); d.items = ws.map(w => { let p = 0; d.seiten.forEach((q, i) => { if (cmp(w, WBP[q[0]]) >= 0) p = i; }); return [w, p]; }); return []; }
      const m = [...ws].sort(cmp)[Math.floor(ws.length / 2)] || "M", idx = Math.max(0, WBP.findIndex(w => cmp(w, m) >= 0)), a = Math.max(0, Math.min(N - 10, (idx < 0 ? N - 10 : idx) - 4));
      d.seiten = [[a, a + 9]]; d.items = ws.map(w => [w, cmp(w, WBP[a]) >= 0 && cmp(w, WBP[a + 9]) <= 0 ? 0 : 1]); return [];
    },
  },
  gen: wbGen,
  render(d, c) {
    if (!d.items || !d.seiten || !d.seiten.length) wbGen(d);
    const o = { fam: c.fam, size: c.size }, S0 = d.seiten, pw = d.modus === "finden" ? (c.w - 8) / 3 : Math.min(70, c.w / 2.4), bh = K(c) * 1.2 + 2.5;
    let svg = "", h = 0; const rowsMax = 12;
    S0.forEach((s, i) => { const x = i * (pw + 4), ws = WBP.slice(s[0], s[1] + 1), lead = `${ws[0]} – ${ws[ws.length - 1]}`; let t = S.rect(0, 0, pw, (d.modus === "finden" ? 8 : 8 + 0) + (d.modus === "finden" ? 0 : ws.length * (K(c) * 1.1 + 1.2)) + 2, { d: .45, rx: 1.5, fill: "#fffdf5" }) + S.rect(0, 0, pw, 8, { fill: "#f1e6c8", d: .45, rx: 1.5 }) + (d.modus === "finden" ? txt(3, 5.6, String.fromCharCode(65 + i), { ...o, b: true, farbe: "#2d6cdf" }) : "") + txt(d.modus === "finden" ? 10 : 3, 5.6, lead, { ...o, size: c.size * .8, b: true });
      if (d.modus !== "finden") ws.forEach((w, q) => t += txt(3, 8 + (q + 1) * (K(c) * 1.1 + 1.2) - 1, w, { ...o, size: c.size * .9 })); else t += txt(3, 14, "", o); svg += g(x, 0, t); h = Math.max(h, d.modus === "finden" ? 8 : 10 + ws.length * (K(c) * 1.1 + 1.2)); });
    if (d.modus === "seite") { const x0 = pw + 12; (d.items || []).forEach(([w, ist], i) => { const y = i * (bh + 3); svg += txt(x0, y + bh / 2 + K(c) * .33, w, o) + kasten(Math.min(x0 + 44, c.w - 14), y, 14, bh, ist === 0 ? "ja" : "nein", c, { max: c.size * .8 }); }); h = Math.max(h, (d.items || []).length * (bh + 3)); }
    else { let y = 14; (d.items || []).forEach(([w, p], i) => { svg += txt(0, y + bh / 2 + K(c) * .33, `${i + 1}. ${w}`, o) + kasten(36, y, 10, bh, String.fromCharCode(65 + p), c); y += bh + 3; }); h = y; }
    return { h, svg, br: [] };
  },
});

/* =====================================================================
   Nomen
   ===================================================================== */
const MZ = [["Hund", "Hunde"], ["Katze", "Katzen"], ["Haus", "Häuser"], ["Baum", "Bäume"], ["Kind", "Kinder"], ["Maus", "Mäuse"], ["Buch", "Bücher"], ["Ei", "Eier"], ["Auto", "Autos"], ["Apfel", "Äpfel"], ["Blume", "Blumen"], ["Stuhl", "Stühle"], ["Tisch", "Tische"], ["Ball", "Bälle"], ["Vogel", "Vögel"], ["Mann", "Männer"], ["Fuß", "Füße"], ["Bett", "Betten"], ["Schule", "Schulen"], ["Uhr", "Uhren"], ["Hand", "Hände"], ["Fisch", "Fische"]];
const ART = [["Hund", "der"], ["Katze", "die"], ["Haus", "das"], ["Baum", "der"], ["Kind", "das"], ["Maus", "die"], ["Buch", "das"], ["Ei", "das"], ["Auto", "das"], ["Apfel", "der"], ["Blume", "die"], ["Stuhl", "der"], ["Tisch", "der"], ["Ball", "der"], ["Vogel", "der"], ["Bett", "das"], ["Schule", "die"], ["Uhr", "die"], ["Hand", "die"], ["Fisch", "der"], ["Sonne", "die"], ["Mond", "der"], ["Wasser", "das"], ["Tür", "die"], ["Fenster", "das"]];
const ZN = [["Haus", "Tür", "die"], ["Apfel", "Baum", "der"], ["Hand", "Tasche", "die"], ["Wasser", "Ball", "der"], ["Zahn", "Bürste", "die"], ["Regen", "Schirm", "der"], ["Tisch", "Bein", "das"], ["Eis", "Becher", "der"], ["Haus", "Tier", "das"], ["Fuß", "Ball", "der"], ["Kuh", "Stall", "der"], ["Garten", "Tor", "das"], ["Schnee", "Mann", "der"], ["Brot", "Dose", "die"], ["Sand", "Burg", "die"], ["Auto", "Tür", "die"]];
const NO_ANW = { mehrzahl: "Schreibe die Mehrzahl auf.", artikel: "Welcher Artikel passt? Kreuze an.", zusammen: "Setze die Nomen zusammen. Der Artikel richtet sich nach dem letzten Nomen." };
baustein("nomen", {
  name: "Nomen", kat: "deutsch", such: "nomen substantive einzahl mehrzahl artikel der die das zusammengesetzte nomen grundwort bestimmungswort",
  ic: "M5 18V6l8 12V6M17 6h2v12",
  neu: () => ({ anw: NO_ANW.mehrzahl, modus: "mehrzahl", n: 8, items: [] }),
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["mehrzahl", "Einzahl und Mehrzahl"], ["artikel", "Artikel"], ["zusammen", "Zusammengesetzte Nomen"]], gen: true },
    { t: "wahl", k: "gsg", l: "Wörter", std: "", get o() { return [["", "Zufall"], ...AB.gsgOptionen("nm", "nmMZ")]; }, gen: true, wenn: d => !d.eigenAn && AB.gsgOptionen("nm", "nmMZ").length > 0 },
    { t: "zahl", k: "n", l: "Anzahl", min: 2, max: 16, gen: true }, { t: "wuerfel" }],
  eigen: {
    felder: [{ k: "eigenMZ", l: "Nomen: „Einzahl, Mehrzahl“ (je Zeile)", z: 6, modi: ["mehrzahl"], platzhalter: "Hund, Hunde", beispiel: "Hund, Hunde\nHaus, Häuser\nKind, Kinder\nBlume, Blumen" },
      { k: "eigenART", l: "Nomen mit Artikel (je Zeile)", z: 6, modi: ["artikel"], platzhalter: "der Hund", beispiel: "der Hund\ndie Katze\ndas Haus\ndie Sonne" },
      { k: "eigenZN", l: "Zusammensetzung: „Haus + Tür“ (je Zeile)", z: 6, modi: ["zusammen"], platzhalter: "Haus + Tür", beispiel: "Haus + Tür\nApfel + Baum\nZahn + Bürste" }],
    hinweis: d => d.modus === "zusammen" ? "Der Artikel richtet sich nach dem letzten Nomen und wird, wenn er bekannt ist, ergänzt. Sonst: „Haus + Tür = die“." : d.modus === "artikel" ? "Je Zeile ein Nomen mit seinem Artikel – oder nur das Nomen, dann steht der Artikel aus dem Wörterbuch da." : "Aus Zeilen wie „Hund, Hunde“ wird die Tabelle (steht nur „Hund“ da, kommt die Mehrzahl aus dem Wörterbuch); jede vierte Zeile wird umgekehrt gefragt.",
    apply(d) {
      const fehl = [], art = w => (ART.find(a => a[0].toLowerCase() === w.toLowerCase()) || [])[1] || (a => a && a.artikel && !a.mehrdeutig ? a.artikel : undefined)(AB.wb?.(w, { nomen: true })), ohneArt = t => t.replace(/^(der|die|das)\s+/i, "").trim();
      if (d.modus === "artikel") d.items = zeilen(d.eigenART).map(z => { const a = /^(der|die|das)\s+(.+)$/i.exec(z), b = /^(.+?)\s*[,;–-]\s*(der|die|das)$/i.exec(z); if (a) return [a[2].trim(), a[1].toLowerCase()]; if (b) return [b[1].trim(), b[2].toLowerCase()]; if (art(z)) return [z, art(z)]; fehl.push(z); return null; }).filter(Boolean);
      else if (d.modus === "zusammen") d.items = zeilen(d.eigenZN).map(z => { const m = /^(.+?)\s*\+\s*([^=,;\s]+)\s*(?:[=,;]\s*(.*))?$/.exec(z); if (!m) { fehl.push(z); return null; } const a = ohneArt(m[1]), b = m[2], ar = ((m[3] || "").match(/\b(der|die|das)\b/i) || [])[1] || art(b) || (ZN.find(q => q[1].toLowerCase() === b.toLowerCase()) || [])[2]; if (!ar) { fehl.push(z + " (Artikel fehlt)"); return null; } return [a, b, ar.toLowerCase()]; }).filter(Boolean);
      else { let n = 0; d.items = zeilen(d.eigenMZ).map(z => { const q = z.split(/\s*[,;–\/]\s*|\s+-\s+/).map(t => t.trim()).filter(Boolean); if (q.length === 1) { const w = AB.wb?.(q[0], { nomen: true }); if (w && w.mehrzahl && !w.mehrdeutig) q.push(w.mehrzahl); } if (q.length < 2) { fehl.push(z); return null; } return [q[0], q[1], n++ % 4 === 3 ? 1 : 0]; }).filter(Boolean); }
      return fehl;
    },
  },
  gen(d) {
    standards(d, NO_ANW, d.modus || "mehrzahl");
    const gsg = AB.gsgIst(d.gsg) ? AB.gsgWahl("nm", d.gsg, d.n || 8, { mehrzahl: "nmMZ", artikel: "nmART", zusammen: "nmZN" }[d.modus || "mehrzahl"]) : null;   // Duden Grundschulgrammatik
    AB.gsgHerkunft(d, gsg);
    if (gsg) { d.items = gsg.items.map((r, i) => d.modus === "mehrzahl" ? [r[0], r[1], i % 4 === 3 ? 1 : 0] : r); return; }
    d.items = wahlN(d.modus === "artikel" ? ART : d.modus === "zusammen" ? ZN : MZ, d.n || 8).map((r, i) => d.modus === "mehrzahl" ? [r[0], r[1], i % 4 === 3 ? 1 : 0] : r);
  },
  render(d, c) {
    const o = { fam: c.fam, size: c.size }, bh = K(c) * 1.2 + 2.5, it = d.items || [];
    if (d.modus === "artikel") { const tb = AB.kreuzTabelle(c, it.map(([w, a]) => [w, ["der", "die", "das"].indexOf(a)]), ["der", "die", "das"], { zeile: 9 }); return { h: tb.h, svg: tb.svg, br: [] }; }
    if (d.modus === "zusammen") return zellen(c, it, 80, ([a, b, ar]) => { const t = `${a} + ${b} =`; return { svg: txt(0, bh / 2 + K(c) * .35, t, o) + kasten(txtBreite(t, o) + 3, 0, 46, bh, `${ar} ${a}${b.toLowerCase()}`, c, { max: c.size * .9 }), h: bh }; }, 6, 3);
    const cw = c.w / 2, hh = K(c) * 1.2 + 3; let svg = S.rect(0, 0, cw, hh, { fill: "#eef1f4", d: .35 }) + S.rect(cw, 0, cw, hh, { fill: "#eef1f4", d: .35 }) + txt(3, hh * .7, "Einzahl", { ...o, b: true, size: c.size * .85 }) + txt(cw + 3, hh * .7, "Mehrzahl", { ...o, b: true, size: c.size * .85 });
    it.forEach(([e, m, rev], i) => { const y = hh + i * hh; svg += S.rect(0, y, cw, hh, { d: .3 }) + S.rect(cw, y, cw, hh, { d: .3 });
      svg += rev ? (c.loes ? txt(3, y + hh * .7, e, { ...o, farbe: L }) : "") + txt(cw + 3, y + hh * .7, m, o) : txt(3, y + hh * .7, e, o) + (c.loes ? txt(cw + 3, y + hh * .7, m, { ...o, farbe: L }) : ""); });
    return { h: hh * (it.length + 1), svg, br: it.map((_, i) => hh * (i + 2)) };
  },
});

/* =====================================================================
   Adjektive steigern
   ===================================================================== */
const ADJ = [["schnell", "schneller", "schnellsten"], ["groß", "größer", "größten"], ["klein", "kleiner", "kleinsten"], ["alt", "älter", "ältesten"], ["jung", "jünger", "jüngsten"], ["lang", "länger", "längsten"], ["kurz", "kürzer", "kürzesten"], ["stark", "stärker", "stärksten"], ["warm", "wärmer", "wärmsten"], ["kalt", "kälter", "kältesten"], ["hoch", "höher", "höchsten"], ["nah", "näher", "nächsten"], ["gut", "besser", "besten"], ["schön", "schöner", "schönsten"], ["leicht", "leichter", "leichtesten"], ["hell", "heller", "hellsten"], ["laut", "lauter", "lautesten"], ["hart", "härter", "härtesten"], ["klug", "klüger", "klügsten"]];
const GEGEN = [["groß", "klein"], ["alt", "jung"], ["schnell", "langsam"], ["hell", "dunkel"], ["warm", "kalt"], ["laut", "leise"], ["dick", "dünn"], ["lang", "kurz"], ["hart", "weich"], ["schwer", "leicht"], ["nass", "trocken"], ["stark", "schwach"], ["hoch", "niedrig"], ["reich", "arm"]];
const SG_ANW = { tabelle: "Steigere die Adjektive.", gegensatz: "Schreibe das Gegenteil auf." };
const UMLADJ = new Set(["alt", "jung", "lang", "kurz", "stark", "schwach", "warm", "kalt", "hart", "klug", "arm", "dumm", "scharf", "krank", "grob", "fromm"]);
const SPEZADJ = { gut: ["besser", "besten"], gern: ["lieber", "liebsten"], viel: ["mehr", "meisten"], nah: ["näher", "nächsten"], hoch: ["höher", "höchsten"], groß: ["größer", "größten"] };
/* Steigerung eines Adjektivs: bekannte Formen aus der Liste, sonst nach den Regeln (Umlaut bei den üblichen Wörtern, -est nach d/t/s/ß/x/z/sch) */
function steigerung(w) {
  const l = w.toLowerCase(), bek = ADJ.find(a => a[0].toLowerCase() === l); if (bek) return [...bek];
  if (SPEZADJ[l]) return [w, ...SPEZADJ[l]];
  const st = UMLADJ.has(l) ? l.replace(/([aou])([^aou]*)$/, (m, v, r) => ({ a: "ä", o: "ö", u: "ü" }[v]) + r) : l;
  const komp = /el$/.test(st) ? st.slice(0, -2) + "ler" : /eu(er)$/.test(st) ? st.slice(0, -2) + "rer" : st + "er";
  return [w, komp, st + (/(?:[dtsßxz]|sch)$/.test(st) ? "esten" : "sten")];
}
baustein("steigern", {
  name: "Adjektive steigern", kat: "deutsch", such: "adjektive steigern grundform komparativ superlativ vergleichsstufe höchststufe gegensatz gegenteil eigenschaftswörter",
  ic: "M4 19l5-5 4 3 7-10M15 7h5v5",
  neu: () => ({ anw: SG_ANW.tabelle, modus: "tabelle", n: 6, items: [], gemischt: false }),
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["tabelle", "Steigerung"], ["gegensatz", "Gegensätze"]], gen: true }, { t: "an", k: "gemischt", l: "Auch andere Formen vorgeben", gen: true, wenn: d => d.modus === "tabelle" },
    { t: "wahl", k: "gsg", l: "Adjektive", std: "", get o() { return [["", "Zufall"], ...AB.gsgOptionen("st")]; }, gen: true, wenn: d => d.modus === "tabelle" && !d.eigenAn && AB.gsgOptionen("st").length > 0 },
    { t: "zahl", k: "n", l: "Anzahl", min: 2, max: 14, gen: true }, { t: "wuerfel" }],
  eigen: {
    felder: [{ k: "eigenST", l: "Adjektive (je Zeile eins, Formen werden ergänzt)", z: 7, modi: ["tabelle"], platzhalter: "schnell", beispiel: "schnell\ngroß\nalt\nkalt" },
      { k: "eigenGG", l: "Gegensätze: „groß, klein“ (je Zeile)", z: 7, modi: ["gegensatz"], platzhalter: "groß, klein", beispiel: "groß, klein\nalt, jung\nhell, dunkel" }],
    hinweis: d => d.modus === "gegensatz" ? "Je Zeile zwei Wörter, getrennt durch Komma oder Strich." : "Ein Adjektiv genügt, die Formen werden ergänzt. Für Sonderfälle alle drei Formen schreiben: „gut, besser, besten“.",
    apply(d) {
      const fehl = [], teile = z => z.split(/\s*(?:,|;|→|–|-|\/)\s*/).filter(Boolean);
      if (d.modus === "gegensatz") d.items = zeilen(d.eigenGG).map(z => { const q = teile(z); if (q.length !== 2) { fehl.push(z); return null; } return [q[0], q[1], 0]; }).filter(Boolean);
      else { let n = 0; d.items = zeilen(d.eigenST).map(z => { const q = teile(z); let f; if (q.length === 1) f = steigerung(q[0]); else if (q.length === 3) f = [q[0], q[1], q[2].replace(/^am\s+/i, "")]; else { fehl.push(z); return null; } return [...f, d.gemischt ? 1 + n++ % 2 : 0]; }).filter(Boolean); }
      return fehl;
    },
  },
  gen(d) {
    standards(d, SG_ANW, d.modus || "tabelle");
    const gsg = d.modus !== "gegensatz" && AB.gsgIst(d.gsg) ? AB.gsgWahl("st", d.gsg, d.n || 6) : null;   // Duden Grundschulgrammatik
    AB.gsgHerkunft(d, gsg);
    if (gsg) { d.items = gsg.items.map(r => [...r, d.gemischt ? zufall(1, 2) : 0]); return; }
    d.items = wahlN(d.modus === "gegensatz" ? GEGEN : ADJ, d.n || 6).map(r => d.modus === "gegensatz" ? [r[0], r[1], zufall(0, 1)] : [...r, d.gemischt ? zufall(1, 2) : 0]);
  },
  render(d, c) {
    const o = { fam: c.fam, size: c.size }, it = d.items || [], bh = K(c) * 1.2 + 2.5;
    if (d.modus === "gegensatz") return zellen(c, it, 78, ([a, b, rev]) => { const sh = rev ? b : a, ant = rev ? a : b, tw = txtBreite(sh, o); return { svg: txt(0, bh / 2 + K(c) * .35, sh, { ...o, b: true }) + txt(tw + 3, bh / 2 + K(c) * .35, "↔", o) + kasten(tw + 11, 0, 34, bh, ant, c), h: bh }; }, 6, 3);
    const cw = c.w / 3, hh = K(c) * 1.2 + 3, hd = ["Grundform", "Vergleichsstufe", "Höchststufe"]; let svg = ""; hd.forEach((h, i) => svg += S.rect(i * cw, 0, cw, hh, { fill: "#eef1f4", d: .35 }) + txt(3 + i * cw, hh * .7, h, { ...o, b: true, size: c.size * .85 }));
    it.forEach((r, i) => { const y = hh + i * hh; [r[0], r[1], "am " + r[2]].forEach((w, q) => { const vis = q === 0 || r[3] === q; svg += S.rect(q * cw, y, cw, hh, { d: .3 }) + (vis ? txt(q * cw + 3, y + hh * .7, w, o) : c.loes ? txt(q * cw + 3, y + hh * .7, w, { ...o, farbe: L }) : ""); }); });
    return { h: hh * (it.length + 1), svg, br: it.map((_, i) => hh * (i + 2)) };
  },
});

/* =====================================================================
   Verben konjugieren
   ===================================================================== */
const PERS = ["ich", "du", "er/sie/es", "wir", "ihr", "sie"];
function konj(v) {
  const inf = v[0], er = v[1];
  if (/eln$/.test(inf) && er === inf.slice(0, -1) + "t") { const b = inf.slice(0, -1); return [b.slice(0, -2) + "le", b + "st", b + "t", inf, b + "t", inf]; }
  if (/ern$/.test(inf) && er === inf.slice(0, -1) + "t") { const b = inf.slice(0, -1); return [b + "e", b + "st", b + "t", inf, b + "t", inf]; }
  const MODAL = { dürfen: "darf", können: "kann", mögen: "mag", müssen: "muss", sollen: "soll", wollen: "will", wissen: "weiß" };
  if (MODAL[inf]) { const m = MODAL[inf], st = inf.slice(0, -2); return [m, m + (/[sß]$/.test(m) ? "t" : "st"), m, inf, st + "t", inf]; }
  if (inf === "basteln") return ["bastle", "bastelst", "bastelt", "basteln", "bastelt", "basteln"];
  if (inf === "klettern") return ["klettere", "kletterst", "klettert", "klettern", "klettert", "klettern"];
  const stamm = inf.slice(0, -2), reg = er === stamm + "t" || er === stamm + "et";
  const du = reg ? (/[sßxz]$|tz$/.test(stamm) ? stamm + "t" : /[dt]$/.test(stamm) ? stamm + "est" : stamm + "st") : (/st$/.test(er) ? er : er.replace(/t$/, "") + "st");
  const ihr = /[dt]$/.test(stamm) ? stamm + "et" : stamm + "t";
  return [stamm + "e", du, er, inf, ihr, inf];
}
const KJ_ANW = { tabelle: "Schreibe die Verbformen auf.", grundform: "Schreibe die Grundform auf." };
/* eigene Verben: bekannte aus der Liste, sonst regelmäßig gebildet oder mit angegebener er/sie/es-Form */
function eigenVerb(inf, er) {
  const bek = (AB.VERBEN || []).find(v => v[0] === inf); if (bek && !er) return bek;
  const st = inf.replace(/e?n$/, ""), et = /(?:[dt]|(?:ch|[bdfgkpt])[nm])$/.test(st), reg = st + (et ? "et" : "t");
  return [inf, er || reg, "", "hat", "", (er || reg) === reg ? 1 : 0];
}
baustein("konjugieren", {
  name: "Verben konjugieren", kat: "deutsch", such: "verben konjugieren personalformen ich du er sie es wir ihr grundform infinitiv beugen verbformen",
  ic: "M5 5h6M5 10h6M5 15h6M5 20h6M14 5l5 7-5 7",
  neu: () => ({ anw: KJ_ANW.tabelle, modus: "tabelle", verben: "alle", n: 4, items: [] }),
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["tabelle", "Personalformen"], ["grundform", "Grundform finden"]], gen: true }, { t: "wahl", k: "verben", l: "Verben", o: [["alle", "Gemischt"], ["regel", "Regelmäßig"], ["unregel", "Unregelmäßig"]], gen: true }, { t: "wahl", k: "gsg", l: "Verben aus", std: "", get o() { return [["", "Zufall"], ...AB.gsgOptionen("kj")]; }, gen: true, wenn: d => !d.eigenAn && AB.gsgOptionen("kj").length > 0 },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 14, gen: true }, { t: "wuerfel" }],
  gen(d) {
    standards(d, KJ_ANW, d.modus || "tabelle"); const pool = (AB.VERBEN || []).filter(v => d.verben === "regel" ? v[5] : d.verben === "unregel" ? !v[5] : true);
    const gsg = AB.gsgIst(d.gsg) ? AB.gsgWahl("kj", d.gsg, d.modus === "grundform" ? (d.n || 6) : Math.min(d.n || 3, 5), "kj", e => pool.some(v => v[0] === e[0])) : null;   // Duden Grundschulgrammatik: Verben aus dem Verb-Kapitel
    AB.gsgHerkunft(d, gsg);
    if (gsg) { d.items = gsg.items.map(([inf]) => { const v = pool.find(x => x[0] === inf); return [v[0], zufall(0, 5), v[1], v[5]]; }); return; }
    d.items = wahlN(pool, d.modus === "grundform" ? (d.n || 6) : Math.min(d.n || 3, 5)).map(v => [v[0], zufall(0, 5), v[1], v[5]]);
  },
  eigen: {
    felder: [{ k: "eigenVB", l: "Verben (je Zeile eins)", z: 6, platzhalter: "spielen", beispiel: "spielen\nlaufen\nlesen\nmalen" }],
    hinweis: "Die Formen werden ergänzt. Unregelmäßige Verben, die nicht bekannt sind, so schreiben: „fangen, fängt“ (Infinitiv, er/sie/es).",
    apply(d) {
      d.ev = {}; const P = [1, 3, 2, 4, 0, 5], fehl = [];
      d.items = zeilen(d.eigenVB).map((z, i) => { const [inf, er] = z.split(/\s*[,;]\s*/); if (!/^[a-zäöüß]{3,}en$|^[a-zäöüß]{2,}(eln|ern)$/i.test(inf || "")) { fehl.push(z); return null; } const v = eigenVerb(inf, er); d.ev[inf] = v; return [inf, P[i % 6], v[1], v[5]]; }).filter(Boolean);
      return fehl;
    },
  },
  render(d, c) {
    const o = { fam: c.fam, size: c.size }, it = d.items || [], V = { ...Object.fromEntries((AB.VERBEN || []).map(v => [v[0], v])), ...(d.eigenAn ? d.ev : {}) }, bh = K(c) * 1.2 + 2.5;
    if (d.modus === "grundform") return zellen(c, it, 80, ([inf, p]) => { const f = konj(V[inf])[p], t = `${["ich", "du", "er", "wir", "ihr", "sie"][p]} ${f} →`, tw = txtBreite(t, o); return { svg: txt(0, bh / 2 + K(c) * .35, t, o) + kasten(tw + 3, 0, 34, bh, inf, c), h: bh }; }, 6, 3);
    /* Pronomenspalte nur so breit wie nötig; Verbspalten mindestens 16 mm – sonst Tabelle in Blöcke untereinander teilen */
    const op = { ...o, size: c.size * .8 }, lw = Math.min(24, Math.max(...PERS.map(pn => txtBreite(pn, op))) + 4), hh = K(c) * 1.2 + 3;
    const proBlock = Math.max(1, Math.min(it.length, Math.floor((c.w - lw) / 16))), cw = Math.min(40, (c.w - lw) / proBlock), gap = 5;
    let svg = ""; const br = [];
    for (let b0 = 0; b0 < it.length; b0 += proBlock) {
      const y0 = (b0 / proBlock) * (hh * 7 + gap), teil = it.slice(b0, b0 + proBlock);
      teil.forEach(([inf], q) => { const x = lw + q * cw; svg += S.rect(x, y0, cw, hh, { fill: "#eef1f4", d: .35 }) + AB.kopfZelle(x, y0, cw, hh, inf, { ...o, b: true, size: c.size * .85 }, 1); });
      PERS.forEach((pn, r) => { const y = y0 + hh + r * hh; svg += S.rect(0, y, lw, hh, { fill: "#f6f7f9", d: .3 }) + txt(2, y + hh * .7, pn, { ...op, farbe: G }); teil.forEach(([inf, p], q) => { const x = lw + q * cw, f = konj(V[inf])[r], vor = r === p; svg += S.rect(x, y, cw, hh, { d: .3 }) + (vor ? AB.kopfZelle(x, y, cw, hh, f, o, 1) : c.loes ? AB.kopfZelle(x, y, cw, hh, f, { ...o, farbe: L }, 1) : ""); }); });
      if (b0 + proBlock < it.length) br.push(y0 + hh * 7 + gap / 2);
    }
    return { h: Math.ceil(it.length / proBlock) * (hh * 7 + gap) - gap, svg, br };
  },
});

/* =====================================================================
   Satzarten und Satzzeichen
   ===================================================================== */
/* Beispielsätze: [Satz, Satzart] – Satzart 0 Aussage, 1 Frage, 2 Aufforderung, 3 Ausruf (Duden Grundschulgrammatik S. 106: vier Satzarten); das Satzzeichen folgt aus der Satzart (Aufforderung hier mit „!“) */
const SZ = { ".": ["Der Hund läuft durch den Garten", "Wir fahren morgen zu Oma", "Die Sonne scheint", "Mia liest ein Buch", "Es regnet seit Stunden", "Ich esse einen Apfel"], "?": ["Wo ist mein Stift", "Kommst du mit", "Wie alt bist du", "Hast du Hunger", "Wann beginnt der Film", "Was machst du heute"], "!": ["Pass auf", "Komm sofort her", "Hilf mir bitte", "Hör auf damit", "Mach das Fenster zu"], "!!": ["Das ist ja toll", "Wie schnell du rennst", "Du hast aber schöne Haare", "Wie hoch der Turm ist"] };
const SZ_ART = { ".": 0, "?": 1, "!": 2, "!!": 3 }, SZ_ARTEN = ["Aussage", "Frage", "Aufforderung", "Ausruf"], SZ_KOPF = ["Aussage", "Frage", "Aufforderung", "Ausrufesatz"];
/* Satzart eines Eintrags [Satz, Zeichen, Art?]: ohne Angabe (ältere Blätter, eigene Sätze) folgt sie dem Zeichen; „!“ gilt dann als Aufforderung */
const szArt = e => e[2] ?? Math.max(0, [".", "?", "!"].indexOf(e[1]));
const KOMMA = [["Im Korb liegen Äpfel", "Birnen", "Pflaumen", "und Kirschen"], ["Tim", "Lena", "Ali", "und Mia spielen im Garten"], ["Ich brauche Stifte", "Hefte", "Papier", "und ein Lineal"], ["Wir sehen Kühe", "Pferde", "Schafe", "und Ziegen auf der Weide"], ["Im Zoo gibt es Löwen", "Elefanten", "Affen", "und Giraffen"], ["Der Kuchen ist süß", "lecker", "und warm"], ["Am Montag", "am Dienstag", "oder am Freitag hat Tim Sport"]];
const SZ_ANW = { einsetzen: "Setze das richtige Satzzeichen ein.", satzart: "Welche Satzart ist es? Kreuze an.", komma: "Setze die fehlenden Kommas." };
baustein("satzzeichen", {
  name: "Satzarten und Satzzeichen", kat: "deutsch", such: "satzzeichen satzarten punkt fragezeichen ausrufezeichen aussagesatz fragesatz aufforderungssatz komma aufzählung",
  ic: "M8 18a1 1 0 100-2 1 1 0 000 2zM16 6v7M16 17v1M5 6c0-2 5-2 5 1s-3 3-3 6",
  neu: () => ({ anw: SZ_ANW.einsetzen, modus: "einsetzen", arten: "vier", n: 6, items: [] }),
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["einsetzen", "Satzzeichen einsetzen"], ["satzart", "Satzart bestimmen"], ["komma", "Kommas bei Aufzählungen"]], gen: true }, { t: "wahl", k: "gsg", l: "Sätze", std: "", get o() { return [["", "Zufall"], ...AB.gsgOptionen("sz")]; }, gen: true, wenn: d => d.modus !== "komma" && !d.eigenAn && AB.gsgOptionen("sz").length > 0 },
    { t: "wahl", k: "arten", l: "Satzarten", o: [["vier", "Vier (mit Ausrufesatz)"], ["drei", "Drei (Aussage, Frage, Aufforderung)"]], std: "vier", gen: true, wenn: d => d.modus === "satzart" },
    { t: "zahl", k: "n", l: "Anzahl", min: 2, max: 12, gen: true }, { t: "wuerfel" }],
  eigen: {
    felder: [{ k: "eigenSatz", l: "Sätze (je Zeile einer, Satzzeichen am Ende; Satzart bei Bedarf in Klammern: {Aufforderung} {Ausruf})", z: 6, modi: ["einsetzen", "satzart"], platzhalter: "Wo ist mein Stift?", beispiel: "Der Hund läuft durch den Garten.\nWo ist mein Stift?\nPass auf!\nWie schnell die Zeit vergeht! {Ausruf}\nMia liest ein Buch." },
      { k: "eigenKomma", l: "Sätze mit Kommas (je Zeile einer)", z: 6, modi: ["komma"], platzhalter: "Im Zoo gibt es Löwen, Elefanten und Affen.", beispiel: "Im Zoo gibt es Löwen, Elefanten, Affen und Giraffen.\nAm Montag, am Dienstag oder am Freitag hat Tim Sport.\nIch bleibe zu Hause, weil es regnet." }],
    hinweis: d => d.modus === "komma" ? "Schreibe die Sätze richtig mit Kommas. Auf dem Blatt stehen sie ohne Kommas, die Lösung setzt sie rot ein." : "Das Satzzeichen am Ende wird zum Kästchen (ohne Satzzeichen gilt ein Punkt).",
    apply(d) {
      if (d.modus === "komma") { d.items = zeilen(d.eigenKomma).map(z => z.replace(/\s*[.!?]\s*$/, "").split(/\s*,\s*/).filter(Boolean)); return []; }
      d.items = zeilen(d.eigenSatz).map(z => {
        const k = /\s*\{\s*(Aussage|Frage|Aufforderung|Ausruf)\w*\s*\}\s*$/i.exec(z), art = k ? SZ_ARTEN.findIndex(a => a.toLowerCase() === k[1].toLowerCase()) : undefined, m = /^(.*?)\s*([.!?])?$/.exec(k ? z.slice(0, k.index) : z);
        return art === undefined ? [m[1], m[2] || "."] : [m[1], m[2] || ".", art];
      }); return [];
    },
  },
  gen(d) {
    standards(d, SZ_ANW, d.modus || "einsetzen");
    /* Duden Grundschulgrammatik S. 106: vier Satzarten; jeder Satz trägt seine Satzart (3. Stelle). Aufforderungen mit Punkt gibt es nur beim Satzart-Bestimmen (beim Einsetzen wäre auch „!“ richtig); Ausrufesätze nur bei vier Satzarten */
    const vier = d.arten !== "drei", gsg = d.modus !== "komma" && AB.gsgIst(d.gsg) ? AB.gsgWahl("sz", d.gsg, d.n || 6, "sz", ([, z, art]) => (vier || art < 3) && (d.modus === "satzart" || !(art === 2 && z === "."))) : null;
    AB.gsgHerkunft(d, gsg);
    if (gsg) { d.items = gsg.items; return; }
    if (d.modus === "komma") { d.items = wahlN(KOMMA, Math.min(d.n || 5, 7)); return; }
    d.items = wahlN(Object.entries(SZ).filter(([z]) => vier || z !== "!!").flatMap(([z, a]) => a.map(s => [s, z === "!!" ? "!" : z, SZ_ART[z]])), d.n || 6); },
  render(d, c) {
    const o = { fam: c.fam, size: c.size }, it = d.items || [], bh = K(c) * 1.2 + 2.5;
    if (d.modus === "satzart") { const vier = d.arten !== "drei", tb = AB.kreuzTabelle(c, it.filter(e => vier || szArt(e) < 3).map(e => [e[0] + e[1], szArt(e)]), SZ_KOPF.slice(0, vier ? 4 : 3), { zeile: 9 }); return { h: tb.h, svg: tb.svg, br: [] }; }
    if (d.modus === "komma") {
      let svg = "", y = 0;
      it.forEach((parts, i) => {
        const runs = [];
        parts.forEach((t, q) => { runs.push({ t }); if (q < parts.length - 1) { if (c.loes && !/^(und|oder) /.test(parts[q + 1])) runs.push({ t: ",", b: true, farbe: L }); runs.push({ t: " " }); } });
        runs.push({ t: "." });
        const r = satz(runs, { w: c.w, size: c.size, fam: c.fam, y0: y, lh: 1.7 }); svg += hit(i, 0, y, c.w, r.h) + r.svg; y += r.h + 5;
      });
      return { h: Math.max(10, y - 5), svg, br: [] };
    }
    // Zellen so breit wie der längste Satz; passt er nicht in eine Zeile, stehen die Sätze untereinander und brechen um
    const zw = Math.max(40, ...it.map(([s]) => txtBreite(s, o) + 12));
    if (zw > c.w) {
      let svg = "", y = 0; const br = [];
      it.forEach(([s, z], i) => { const r = satz([{ t: s + " " }, { box: 8, loes: z }], { w: c.w, size: c.size, fam: c.fam, y0: y, lh: 1.7, loes: c.loes }); svg += hit(i, 0, y, c.w, r.h) + r.svg; y += r.h + 3; br.push(y - 3); });
      return { h: Math.max(10, y - 3), svg, br };
    }
    return zellen(c, it, Math.min(c.w, zw), ([s, z]) => { const tw = txtBreite(s, o); return { svg: txt(0, bh / 2 + K(c) * .35, s, o) + kasten(tw + 2, 0, 8, bh, z, c), h: bh }; }, 6, 4);
  },
});
})();
