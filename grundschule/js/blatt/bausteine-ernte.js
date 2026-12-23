/* Arbeitsblatt – Ernten, Lagern und Verarbeiten (Schulgarten): Pflanzenteile, Lagerung, Ernteregeln, Reihenfolgen, Rechnen mit Rezepten, Rezeptkarte.
   Inhalte nach Lehnert / Köhler / Benkowitz (2016), Kap. 2.5 (S. 47–50) und Material 4.18–4.22. */
(() => {
"use strict";
const { txt, txtBreite, satz, S, FARBE, PT, r2, mischen, baustein } = AB;
const L = FARBE.loes;

/* ---------- Daten ---------- */
const TYPEN = { wurzel: "Wurzel- oder Sprossgemüse", blatt: "Blattgemüse", frucht: "Fruchtgemüse" };
const TKURZ = { wurzel: "Wurzel / Spross", blatt: "Blatt", frucht: "Frucht" };
const GEMUESE = [["Möhre", "wurzel"], ["Radieschen", "wurzel"], ["Rettich", "wurzel"], ["Sellerie", "wurzel"],
  ["Kopfsalat", "blatt"], ["Feldsalat", "blatt"], ["Spinat", "blatt"], ["Rucola", "blatt"], ["Kresse", "blatt"], ["Weißkohl", "blatt"], ["Rotkohl", "blatt"],
  ["Tomate", "frucht"], ["Paprika", "frucht"], ["Aubergine", "frucht"], ["Zucchini", "frucht"], ["Gurke", "frucht"], ["Bohne", "frucht"]];
const GNAMEN = GEMUESE.map(g => g[0]), GTYP = n => GEMUESE.find(g => g[0] === n)?.[1];

const LAGER = [["Kartoffeln", "dunkel lagern"], ["Möhren", "in Eimern mit feuchtem Sand"], ["Kohlköpfe", "im Keller an den Strünken aufhängen"],
  ["Feldsalat", "bleibt im Beet"], ["Lauch", "bleibt im Beet"], ["Rosenkohl", "bleibt im Beet"], ["Pastinaken", "bleibt im Beet"],
  ["Kürbisse", "vor dem ersten Frost ernten"], ["Rote Bete", "vor dem ersten Frost ernten"], ["Sellerie", "vor dem ersten Frost ernten"],
  ["Zwiebeln", "zu Zöpfen flechten"], ["Scharfe Paprika", "auffädeln und trocknen"], ["Tomaten im Spätsommer", "im Klassenzimmer nachreifen lassen"]];
const LNAMEN = LAGER.map(g => g[0]);

const RF = [
  ["Gemüse erntet man am besten direkt vor dem Verzehr.", 1],
  ["Wurzelgemüse, das gelagert werden soll, wäscht man vorher gründlich.", 0, "Man wäscht es nicht, sonst entstehen Verletzungen und es fault."],
  ["Kartoffeln lagert man hell.", 0, "Man lagert sie dunkel, sonst werden sie grün und giftig (Solanin)."],
  ["Zucchini erntet man, wenn sie möglichst riesig sind.", 0, "Etwa einen Tag nach der Blüte schmecken sie am besten."],
  ["Salat schneidet man mit scharfem Messer über der Erde ab.", 1],
  ["Fruchtgemüse wird nacheinander reif und deshalb mehrfach geerntet.", 1],
  ["Tomaten, Paprika und Auberginen sollen richtig reif sein.", 1],
  ["Zuckererbsen und Bohnen erntet man unreif, wenn die Samen noch klein sind.", 1],
  ["Feldsalat und Lauch müssen vor dem ersten Frost geerntet werden.", 0, "Sie sind winterhart und bleiben im Beet."],
  ["Kürbisse und Rote Bete erntet man vor dem ersten Frost.", 1],
  ["Faulige Stücke lässt man im Vorrat liegen.", 0, "Man liest sie sofort heraus, sonst stecken sie anderes an."],
  ["Apfelringe sollen weich und „labberig“ sein.", 0, "Sie müssen fest und kross sein."],
  ["Wurzelgemüse kann in feuchtem Sand im kühlen Keller überwintern.", 1],
  ["Möhren und Radieschen mit Kraut welken schneller.", 1],
  ["Wer eine Woche wartet, erntet immer besser.", 0, "Der Erntetermin kann überschritten sein: Salat schießt, Radieschen werden pelzig."],
  ["Der Vitamin-C-Gehalt von Kohlrabi sinkt im Licht und in der Wärme schnell.", 1],
];
const RFT = ["richtig", "falsch"];
const waehle = (d, pool, n) => { if (d.modus !== "richtig") return mischen(pool).slice(0, n); const r = mischen(RF.filter(x => x[1]).map(x => x[0])), f = mischen(RF.filter(x => !x[1]).map(x => x[0])); const nf = Math.min(f.length, Math.round(n / 2)), nr = Math.min(r.length, n - nf); return mischen([...r.slice(0, nr), ...f.slice(0, n - nr)]); };


const REIHEN = {
  moehre: ["Der Weg der Möhre", ["Eine Maschine erntet die Möhren und schneidet das Grün ab.", "Die Möhren fallen in einen Anhänger.", "In der Fabrik werden die Möhren auf ein Fließband abgeladen.", "Die Möhren werden gewaschen.", "Förderbänder transportieren die Möhren.", "Die Möhren werden nach Größe sortiert.", "Die Möhren werden verpackt."]],
  haende: ["Richtig Hände waschen", ["Uhren und Schmuck ablegen, Ärmel hochkrempeln, Hände nass machen.", "Hände einseifen, Handflächen und Handrücken einschäumen.", "Hände auch zwischen den Fingern gründlich reinigen.", "Hände gründlich abspülen und alle Seifenreste entfernen.", "Hände mit einem sauberen Tuch abtrocknen."]],
  quark: ["Aus Milch wird Quark", ["200 ml Milch in ein Glas gießen.", "4 Esslöffel Zitronensaft dazugeben und rühren, bis sich Flocken bilden.", "5 Minuten warten.", "Einen Filter auf ein zweites Glas stellen und die Milchmischung hineingießen.", "Warten, bis alles durch den Filter geflossen ist.", "Den Quark aus dem Filter in ein Schälchen geben – was übrig bleibt, ist Molke."]],
  wurzel: ["Wurzelgemüse ernten", ["Mit der Grabegabel den Boden lockern.", "Das Gemüse aus der Erde ziehen.", "Im Garteneimer einsammeln und waschen.", "Das Wasser mit den Erdresten zurück ins Beet gießen.", "Das Grüne abdrehen oder abschneiden."]],
  blatt: ["Blattgemüse ernten", ["Die Pflanze mit scharfem Messer über der Erde abschneiden.", "Welke und schmutzige Blätter sofort entfernen.", "Die geputzten Pflanzen in ein sauberes Gefäß legen.", "Den Abfall auf den Kompost bringen.", "Direkt vor der Zubereitung waschen."]],
  apfelringe: ["Apfelringe herstellen", ["Den Apfel schälen und angefaulte Stellen entfernen.", "Das Kerngehäuse ausstechen.", "Etwa 5 mm dicke Ringe schneiden.", "Die Ringe in Zitronensaft tauchen.", "Die Ringe dicht an dicht auf Backpapier legen.", "Bei 80 °C etwa 90 Minuten dörren, die Tür einen Spalt offen lassen.", "Fest und kross? Dann in eine dichte Dose füllen."]],
  kompott: ["Apfelkompott kochen", ["Die Äpfel schälen, vierteln und entkernen.", "Butter schmelzen und den Zucker goldbraun rösten.", "Nach dem Abkühlen Wasser zugeben und rühren.", "Die Äpfel zugeben und 10–15 Minuten weich kochen.", "Zimtstange und Sternanis entfernen.", "Heiß in ausgespülte Gläser füllen und fest zuschrauben.", "5–10 Minuten auf den Kopf stellen, dann beschriften."]],
  flamm: ["Flammkuchen", ["Die Zutaten zu einem glatten Teig kneten.", "Den Teig auf dem bemehlten Brett sehr dünn ausrollen.", "Den Teig mit gewürztem Schmand bestreichen.", "Die anderen Zutaten darauf verteilen.", "Den Flammkuchen auf den Brotschieber gleiten lassen.", "Den Flammkuchen in den heißen Ofen schieben."]],
  broetchen: ["Vollkornbrötchen", ["Die Hefe in warmem Wasser auflösen.", "Sirup oder Honig und das Mehl zugeben und verkneten.", "Den Teig 10 Minuten gehen lassen.", "Salz und Öl zugeben und den Teig glatt kneten.", "Den Teig teilen und runde Brötchen formen.", "Mit Wasser bestreichen, bestreuen und zugedeckt gehen lassen.", "Etwa 25 Minuten backen."]],
};
const REZ = {
  kompott: ["Apfelkompott", ["1 kg Äpfel", "25 g Butter", "100 g Zucker", "250 ml Wasser", "1 Zimtstange", "1 Sternanis"]],
  flamm: ["Flammkuchen (pro Portion)", ["100 g Mehl", "50 ml Wasser", "1 EL Öl", "1 TL Salz", "1 kleine Zwiebel", "50 g Speckwürfel oder Gemüsewürfel", "50 g Crème fraîche oder Schmand", "Salz, Pfeffer, Muskat"]],
  broetchen: ["Vollkornbrötchen (für 20)", ["300 g Weizenvollkornmehl", "300 g Weizenmehl Type 550", "1 EL Sirup oder Honig", "1 Würfel Hefe", "375 ml Wasser", "2 TL Salz", "3 EL Öl", "Samen oder Kräuter zum Bestreuen"]],
  apfelringe: ["Apfelringe", ["Äpfel", "Zitronensaft", "Backpapier"]],
};

const MODI = [
  ["typ", "Wurzel, Blatt oder Frucht?", "Kreuze an: Welchen Teil der Pflanze erntest du?", "ankreuzen", "M4 5h16v14H4zM4 10h16M9 5v14M15 5v14M10.5 13l1.5 1.5 3-3"],
  ["lager", "Wie lagert oder erntet man?", "Wie lagert man das Gemüse? Schreibe es dazu.", "schreiben", "M4 9l8-5 8 5v11H4zM9 20v-6h6v6"],
  ["richtig", "Richtig oder falsch?", "Kreuze an: Ist die Aussage richtig oder falsch?", "ankreuzen", "M4 12l5 5 11-11"],
  ["reihe", "Reihenfolge ordnen", "Bringe die Schritte in die richtige Reihenfolge. Schreibe die Zahlen davor.", "nummerieren", "M5 6h2M5 12h2M5 18h2M10 6h9M10 12h9M10 18h9"],
  ["rechnen", "Rezepte umrechnen", "Rechne und schreibe die Antwort auf.", "schreiben", "M5 4h14v16H5zM8 8h8M8 12h3M13 12h3M8 16h3M13 16h3"],
  ["rezept", "Rezeptkarte", "Schreibe die Schritte auf.", "schreiben", "M6 3h12v18H6zM9 8h6M9 12h6M9 16h4"],
];
const MODUS = Object.fromEntries(MODI.map(m => [m[0], m]));
const SYMS = MODI.map(m => m[3]);
const ANWS = MODI.map(m => m[2]);
const ist = (...m) => d => m.includes(d.modus);
const MIT_AUSWAHL = ["typ", "lager", "richtig"];
const STD_N = { typ: 8, lager: 7, richtig: 8, rechnen: 4 };
const NMAX = { typ: 14, lager: 13, richtig: 14, rechnen: 8 };
const poolVon = d => d.modus === "typ" ? GNAMEN : d.modus === "lager" ? LNAMEN : d.modus === "richtig" ? RF.map(x => x[0]) : [];

baustein("ernte", {
  name: "Ernten und Verarbeiten", kat: "sache", versteckt: true, such: "ernte ernten lagern lagerung kartoffeln solanin apfelringe apfelkompott flammkuchen brötchen rezept wurzelgemüse blattgemüse fruchtgemüse schulgarten",
  ic: "M4 9l8-5 8 5v11H4zM9 20v-6h6v6",
  neu: () => ({ anw: ANWS[0], sym: [SYMS[0]], modus: "typ", n: 8, items: [], fest: false, was: "wurzel", rez: "kompott", art: "gemischt", erste: false, korr: false, speicher: true, zutaten: true, loesText: true }),
  anw: ANWS[0],
  f: [
    { t: "wahl", k: "modus", l: "Aufgabe", o: MODI.map(m => [m[0], m[1]]), gen: true },
    { t: "wahl", k: "was", l: "Thema", o: Object.entries(REIHEN).map(([k, v]) => [k, v[0]]), gen: true, wenn: ist("reihe") },
    { t: "wahl", k: "rez", l: "Rezept", o: Object.entries(REZ).map(([k, v]) => [k, v[0]]), gen: true, wenn: ist("rezept") },
    { t: "wahl", k: "art", l: "Rechenaufgaben", o: [["gemischt", "Gemischt"], ["kompott", "Apfelkompott"], ["broetchen", "Brötchen"], ["flamm", "Flammkuchen"]], gen: true, wenn: ist("rechnen") },
    { t: "zahl", k: "n", l: "Anzahl", min: 2, max: 14, gen: true, wenn: d => MIT_AUSWAHL.includes(d.modus) || d.modus === "rechnen" },
    { t: "wuerfel", l: "Neu mischen", wenn: d => d.modus !== "rezept" },
    { t: "eigen", k: "items", l: "Auswahl", wenn: d => MIT_AUSWAHL.includes(d.modus), html: d => { const an = new Set(d.items || []);
      return `<div class="ab-seg mehr raster" style="--sp:${d.modus === "richtig" ? 1 : 2}" data-mehrliste="items">${poolVon(d).map(p => `<button data-v="${p.replace(/"/g, "&quot;")}" class="${an.has(p) ? "an" : ""}">${p}</button>`).join("")}</div>`; } },
    { t: "an", k: "wahlFest", l: "Auswahl beim Mischen behalten", gen: true, wenn: d => MIT_AUSWAHL.includes(d.modus) },
    { t: "an", k: "erste", l: "Schritt 1 vorgeben", wenn: ist("reihe") },
    { t: "an", k: "speicher", l: "Wörter vorgeben", wenn: ist("lager") },
    { t: "an", k: "korr", l: "Falsche Aussagen berichtigen", wenn: ist("richtig") },
    { t: "an", k: "zutaten", l: "Zutaten vorgeben", wenn: ist("rezept") },
  ],
  gen(d) {
    const m = MODUS[d.modus] || MODI[0], pool = poolVon(d);
    const sig = JSON.stringify([d.items, d.modus, +d.n, AB.behalten(d), d.was, d.rez, d.art]);
    const nochmal = sig === d._sig;
    if (d._items && JSON.stringify(d.items) !== JSON.stringify(d._items)) d.wahlFest = true;
    const nmax = NMAX[d.modus] || 14, n = Math.max(2, Math.min(nmax, +d.n || STD_N[d.modus] || 6));
    if (MIT_AUSWAHL.includes(d.modus)) {
      let l = (d.items || []).filter(x => pool.includes(x));
      if (!l.length || l.length < (d.items || []).length || (nochmal && !AB.behalten(d))) l = waehle(d, pool, n);
      else if (nochmal) l = mischen(l);
      else if (d._n != null && +d.n !== d._n) { if (n < l.length) l = l.slice(0, n); else l = [...l, ...mischen(pool.filter(x => !l.includes(x))).slice(0, n - l.length)]; }
      d.items = l; d.n = l.length;
    }
    const len = d.modus === "reihe" ? REIHEN[d.was || "wurzel"][1].length : 2;
    let p; do { p = mischen([...Array(len).keys()]); } while (len > 2 && p.every((x, i) => x === i));
    d.perm = p;
    d.mix = Array.from({ length: 30 }, () => Math.random());
    if (!d.anw || ANWS.includes(d.anw)) d.anw = m[2];
    if (!d.sym || !d.sym.length || (d.sym.length === 1 && SYMS.includes(d.sym[0]))) d.sym = [m[3]];
    d._items = [...(d.items || [])]; d._n = d.n; d._sig = JSON.stringify([d.items, d.modus, +d.n, AB.behalten(d), d.was, d.rez, d.art]);
  },
  render(d, c) {
    if (!d.perm || !d.mix || (MIT_AUSWAHL.includes(d.modus) && (!d.items || !d.items.length))) this.gen(d);
    else if (d._items && JSON.stringify(d.items) !== JSON.stringify(d._items) && MIT_AUSWAHL.includes(d.modus)) { d.wahlFest = true; d.n = d.items.length; d._items = [...d.items]; d._n = d.n; }
    return (R[d.modus] || R.typ)(d, c);
  },
});

/* ---------- Zeichenhilfen ---------- */
const fsz = c => c.size * PT;
const kreuz = (cx, cy, s, f = L) => S.linie(cx - s * .35, cy - s * .35, cx + s * .35, cy + s * .35, { farbe: f, d: .6 }) + S.linie(cx + s * .35, cy - s * .35, cx - s * .35, cy + s * .35, { farbe: f, d: .6 });
const kasten = (x, y, s) => S.rect(x, y, s, s, { farbe: FARBE.tinte, d: .35, rx: .8 });
const linie0 = (x1, y, x2) => S.linie(x1, y, x2, y, { farbe: FARBE.linie, d: .3 });
const hit = (i, y, h, w) => `<rect data-item="${i}" x="0" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" fill="#fff" fill-opacity="0"/>`;
const haken = (cx, cy, s, f = L) => `<path d="M${r2(cx - s * .45)} ${r2(cy)}l${r2(s * .3)} ${r2(s * .35)} ${r2(s * .6)} ${r2(-s * .8)}" fill="none" stroke="${f}" stroke-width=".6" stroke-linecap="round" stroke-linejoin="round"/>`;
void haken;

const R = {
  typ(d, c) {
    const l = d.items, o = { fam: c.fam, size: c.size }, os = { fam: c.fam, size: Math.min(c.size, 11) }, rh = Math.max(9, fsz(c) * 2.3), kh = rh * 1.1;
    const nw = Math.max(...l.map(p => txtBreite(p, o))) + 8, sw = (c.w - nw) / 3, cols = ["wurzel", "blatt", "frucht"];
    let svg = S.rect(.2, .2, c.w - .4, kh + l.length * rh, { farbe: FARBE.tinte, d: .35, rx: 1.5 }), y = 0; const br = [];
    cols.forEach((k, i) => { const t = TKURZ[k], sz = Math.min(os.size, (sw - 4) / Math.max(1, txtBreite(t, { ...os, size: 1 }))); svg += txt(nw + i * sw + sw / 2, kh / 2 + sz * PT * .35, t, { ...os, size: sz, anchor: "mitte", b: true }); });
    svg += S.linie(.2, kh, c.w - .2, kh, { farbe: FARBE.tinte, d: .35 });
    for (let i = 0; i < 3; i++) svg += S.linie(nw + i * sw, 0, nw + i * sw, kh + l.length * rh, { farbe: FARBE.tinte, d: .3 });
    l.forEach((p, i) => {
      y = kh + i * rh;
      if (i) svg += S.linie(.2, y, c.w - .2, y, { farbe: FARBE.hell, d: .25 });
      svg += hit(i, y, rh, c.w) + txt(4, y + rh / 2 + fsz(c) * .35, p, o);
      cols.forEach((k, j) => { const cx = nw + j * sw + sw / 2, s = Math.min(rh * .5, 5.5); svg += kasten(cx - s / 2, y + (rh - s) / 2, s); if (c.loes && GTYP(p) === k) svg += kreuz(cx, y + rh / 2, s * 1.3); });
      br.push(y + rh);
    });
    return { h: kh + l.length * rh, svg, br };
  },
  lager(d, c) {
    const l = d.items, o = { fam: c.fam, size: c.size }, os = { fam: c.fam, size: Math.min(c.size, 11) }, rh = Math.max(10.5, fsz(c) * 2.6), pw = Math.max(...l.map(p => txtBreite(p, o))) + 6;
    const ans = p => LAGER.find(x => x[0] === p)[1];
    let y = 0, svg = ""; const br = [];
    if (d.speicher !== false) {
      const w = [...new Set(l.map(ans))], wm = mischen(w).join("  ·  "), t = satz(wm, { w: c.w - 8, ...os, x0: 4, y0: 3, align: "mitte" });
      svg += S.rect(.2, .2, c.w - .4, t.h + 6, { farbe: FARBE.hell, rx: 2.5, d: .35 }) + t.svg; y += t.h + 11;
    }
    l.forEach((p, i) => {
      svg += hit(i, y, rh, c.w) + txt(0, y + rh - 3.2, p, o) + linie0(pw, y + rh - 2.2, c.w);
      if (c.loes) svg += txt(pw + 2, y + rh - 3.4, ans(p), { ...o, farbe: L });
      y += rh; br.push(y);
    });
    return { h: y, svg, br };
  },
  richtig(d, c) {
    const l = d.items.map(t => { const x = RF.find(r => r[0] === t); return [t, x[1] ? 0 : 1, x[2]]; }), korr = d.korr;
    const o = { fam: c.fam, size: c.size }, os = { fam: c.fam, size: c.size * .85 }, s = 5;
    const bw = RFT.map(t => txtBreite(t, os) + s + 4), sp1 = c.w - bw[1], sp0 = sp1 - bw[0] - 4, tw = sp0 - 5;
    let y = 8, svg = ""; const br = [];
    RFT.forEach((t, k) => { svg += txt(k ? sp1 : sp0, 4, t, { ...os, farbe: FARBE.grau }); });
    l.forEach(([t, a, k], i) => {
      const tt = satz(t, { w: tw, ...o, x0: 0, y0: 0 }), base = Math.max(10, tt.h + 4), rh = base + (korr ? 8 : 0), my = y + base / 2;
      svg += hit(i, y, rh, c.w) + `<g transform="translate(0 ${r2(y + (base - tt.h) / 2)})">${tt.svg}</g>`;
      [sp0, sp1].forEach((x, q) => { svg += kasten(x, my - s / 2, s); if (c.loes && a === q) svg += kreuz(x + s / 2, my, s * 1.3); });
      if (korr) { const ly = y + base + 5.5, w0 = txtBreite("Berichtigung:", os); svg += txt(0, ly - 1, "Berichtigung:", { ...os, farbe: FARBE.grau }) + linie0(w0 + 2, ly, c.w); if (c.loes && a === 1 && k) { const av = c.w - w0 - 4, tb = txtBreite(k, os); svg += txt(w0 + 3.5, ly - 1.2, k, { ...os, size: tb > av ? os.size * av / tb : os.size, farbe: L }); } }
      svg += S.linie(0, y + rh, c.w, y + rh, { farbe: FARBE.hell, d: .25 }); y += rh; br.push(y);
    });
    return { h: y, svg, br };
  },
  reihe(d, c) {
    const o = { fam: c.fam, size: c.size }, st = REIHEN[d.was || "wurzel"][1], s = Math.min(8, fsz(c) * 2);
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
  rechnen(d, c) {
    const n = Math.max(2, Math.min(8, +d.n || 4)), o = { fam: c.fam, size: c.size }, br = [];
    const arten = d.art === "gemischt" || !d.art ? ["kompott", "broetchen", "flamm"] : [d.art], aufg = [];
    const push0 = aufg.push.bind(aufg); aufg.push = x => aufg.some(y => y[0] === x[0]) ? aufg.length : push0(x);
    for (let i = 0, k = 0; aufg.length < n && k < n * 8; k++, i = k) {
      const art = arten[i % arten.length], z = d.mix[(i * 2) % 30];
      if (art === "kompott") { const k = [2, 3, 4, 5][Math.floor(z * 4)], w = ["Zucker", "Butter", "Wasser"][Math.floor(d.mix[(i * 2 + 1) % 30] * 3)], f = { Zucker: [100, "g"], Butter: [25, "g"], Wasser: [250, "ml"] }[w];
        aufg.push([`Für 1 kg Äpfel braucht man ${f[0]} ${f[1]} ${w === "Zucker" ? "Zucker" : w === "Butter" ? "Butter" : "Wasser"} für Apfelkompott. Wie viel ${w === "Wasser" ? "Wasser" : w} braucht man für ${k} kg Äpfel?`, `${k * f[0]} ${f[1]}`]); }
      else if (art === "broetchen") { const b = [40, 60, 80, 100][Math.floor(z * 4)], w = d.mix[(i * 2 + 1) % 30] < .5; aufg.push(w ? [`Für 20 Brötchen braucht man 375 ml Wasser. Wie viel Wasser braucht man für ${b} Brötchen?`, `${375 / 20 * b} ml`] : [`Für 20 Brötchen braucht man 300 g Vollkornmehl und 300 g Weizenmehl. Wie viel Mehl braucht man insgesamt für ${b} Brötchen?`, `${600 / 20 * b} g`]); }
      else { const p = [4, 6, 8, 10][Math.floor(z * 4)], w = d.mix[(i * 2 + 1) % 30] < .5; aufg.push(w ? [`Für eine Portion Flammkuchen braucht man 100 g Mehl. Wie viel Mehl braucht man für ${p} Portionen?`, `${p * 100} g`] : [`Für eine Portion Flammkuchen braucht man 50 g Crème fraîche. Wie viel braucht man für ${p} Portionen?`, `${p * 50} g`]); }
    }
    let y = 0, svg = "";
    aufg.forEach(([q, a], i) => {
      const t = satz(`${i + 1}) ${q}`, { w: c.w - 2, ...o, x0: 0, y0: 0 }); svg += hit(i, y, t.h + 12, c.w) + `<g transform="translate(0 ${r2(y)})">${t.svg}</g>`;
      y += t.h + 2; const ly = y + 6.5, tw = txtBreite("Antwort:", o);
      svg += txt(0, ly - 1.2, "Antwort:", { ...o, farbe: FARBE.grau }) + linie0(tw + 2, ly, c.w);
      if (c.loes) svg += txt(tw + 4, ly - 1.4, a, { ...o, farbe: L });
      y = ly + 5; br.push(y);
    });
    return { h: y - 3, svg, br };
  },
  rezept(d, c) {
    const o = { fam: c.fam, size: c.size }, os = { fam: c.fam, size: Math.min(c.size, 12) }, [titel, zut] = REZ[d.rez || "kompott"], steps = REIHEN[d.rez]?.[1] || [];
    let y = 0, svg = S.rect(.2, .2, c.w - .4, 11, { fill: "#fff3d6", farbe: FARBE.tinte, d: .4, rx: 2 }) + txt(c.w / 2, 7.6, titel, { ...o, anchor: "mitte", b: true }); y = 19;
    svg += txt(0, y, "Zutaten:", { ...o, b: true }); y += 3;
    if (d.zutaten !== false) {
      const sp = 2, cw = c.w / sp, rows = Math.ceil(zut.length / sp);
      zut.forEach((z, i) => { const t = satz("• " + z, { w: cw - 3, ...os, x0: 0, y0: 0 }); svg += `<g transform="translate(${r2((i % sp) * cw)} ${r2(y + Math.floor(i / sp) * 7 + 1)})">${t.svg}</g>`; });
      y += rows * 7 + 4;
    } else { for (let i = 0; i < 3; i++) { y += 8; svg += linie0(0, y, c.w); } y += 4; }
    svg += txt(0, y + 4, "So geht’s:", { ...o, b: true }); y += 8;
    const br = [];
    (steps.length ? steps : ["", "", "", ""]).forEach((t, i) => { svg += hit(i, y, 10, c.w) + txt(0, y + 7, `${i + 1}`, { ...o, farbe: FARBE.grau }) + linie0(6, y + 8, c.w); if (c.loes && t) svg += txt(8, y + 6.6, t, { ...os, farbe: L }); y += 10.5; br.push(y); });
    return { h: y, svg, br };
  },
};

/* ---------- Bausteine nach Fach und Thema ---------- */
AB.themenBausteine ||= [];
const EIN = [
  ...["typ", "lager", "richtig"].map(k => ({ name: MODUS[k][1], typ: "ernte", ic: MODUS[k][4], d: { modus: k, n: STD_N[k] } })),
  { name: "Wurzelgemüse ernten: Reihenfolge", typ: "ernte", ic: MODUS.reihe[4], d: { modus: "reihe", was: "wurzel" } },
  { name: "Blattgemüse ernten: Reihenfolge", typ: "ernte", ic: MODUS.reihe[4], d: { modus: "reihe", was: "blatt" } },
  { name: "Apfelringe: Reihenfolge", typ: "ernte", ic: MODUS.reihe[4], d: { modus: "reihe", was: "apfelringe" } },
  { name: "Apfelkompott: Reihenfolge", typ: "ernte", ic: MODUS.reihe[4], d: { modus: "reihe", was: "kompott" } },
  { name: "Brötchen backen: Reihenfolge", typ: "ernte", ic: MODUS.reihe[4], d: { modus: "reihe", was: "broetchen" } },
  { name: MODUS.rechnen[1], typ: "ernte", ic: MODUS.rechnen[4], d: { modus: "rechnen", n: 4 } },
  { name: MODUS.rezept[1], typ: "ernte", ic: MODUS.rezept[4], d: { modus: "rezept", rez: "kompott" } },
];
AB.themenBausteine.push({ fach: "schulgarten", fachName: "Schulgarten", thema: "ernte-verwertung", themaName: "Ernten, Lagern und Verarbeiten", eintraege: EIN });
})();
