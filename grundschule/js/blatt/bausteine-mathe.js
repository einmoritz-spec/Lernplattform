/* Arbeitsblatt – Mathe-Bausteine */
(() => {
"use strict";
const { satz, txt, txtBreite, S, FARBE, PT, r2, zufall: z, mischen, wahl, baustein, rechne, raster } = AB;
const L = FARBE.loes;
const zahl = n => { if (typeof n !== "number") return String(n); const s = Math.abs(n).toString(); const t = s.length > 4 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : s; return (n < 0 ? "−" : "") + t; };
const kom = (n, st = 2) => n.toFixed(st).replace(".", ",");
const auf = (a, op, b, e) => ({ t: `${zahl(a)} ${op} ${zahl(b)} = {}`, l: [zahl(e)] });

/* ---------- Rechenpäckchen ---------- */
const ARTEN = [
  ["Bis 10", [["plus10", "Plus bis 10"], ["minus10", "Minus bis 10"], ["pm10", "Plus und Minus bis 10"], ["zerlegen10", "Ergänzen bis 10"]]],
  ["Bis 20", [["plus20", "Plus bis 20"], ["minus20", "Minus bis 20"], ["pm20", "Plus und Minus bis 20"], ["zue", "Zehnerübergang"], ["platz20", "Platzhalter bis 20"], ["verdoppeln20", "Verdoppeln und Halbieren"]]],
  ["Bis 100", [["plus100", "Plus bis 100"], ["minus100", "Minus bis 100"], ["pm100", "Plus und Minus bis 100"], ["zehner100", "Mit Zehnerzahlen"], ["platz100", "Platzhalter bis 100"], ["ergaenzen100", "Ergänzen bis 100"]]],
  ["Einmaleins", [["mal", "Malaufgaben"], ["geteilt", "Geteiltaufgaben"], ["malgeteilt", "Mal und Geteilt"], ["platzmal", "Platzhalter Einmaleins"], ["rest", "Teilen mit Rest"], ["halbschr", "Halbschriftlich malnehmen"]]],
  ["Bis 1000 und weiter", [["plus1000", "Plus bis 1000"], ["minus1000", "Minus bis 1000"], ["pm1000", "Plus und Minus bis 1000"], ["pm1mio", "Plus und Minus bis 1 Million"], ["zehnermal", "Mal mit Zehnerzahlen"], ["runden", "Runden"]]],
  ["Zahlen", [["vergleich20", "Vergleichen bis 20"], ["vergleich100", "Vergleichen bis 100"], ["vergleichterm", "Aufgaben vergleichen"], ["nachbar", "Nachbarzahlen"], ["zehnernachbar", "Nachbarzehner"], ["folge", "Zahlenfolgen"]]],
  ["Größen", [["geld", "Euro und Cent"], ["laenge", "Meter und Zentimeter"], ["gewicht", "Kilogramm und Gramm"], ["zeit", "Stunden und Minuten"]]],
];
const ARTNAME = Object.fromEntries(ARTEN.flatMap(g => g[1]));
const pm = (a, b) => Math.random() < .5 ? a() : b();
const reiheVon = d => (d.reihe > 0 ? d.reihe : z(2, 10));
const G = {
  plus10: () => { const a = z(0, 9), b = z(1, 10 - a); return auf(a, "+", b, a + b); },
  minus10: () => { const a = z(2, 10), b = z(1, a); return auf(a, "−", b, a - b); },
  pm10: () => pm(G.plus10, G.minus10),
  zerlegen10: () => { const a = z(1, 9); return { t: `${a} + {} = 10`, l: [10 - a] }; },
  plus20: () => { const a = z(2, 17), b = z(1, 20 - a); return auf(a, "+", b, a + b); },
  minus20: () => { const a = z(5, 20), b = z(1, a - 1); return auf(a, "−", b, a - b); },
  pm20: () => pm(G.plus20, G.minus20),
  zue: () => pm(() => { const a = z(3, 9), b = z(11 - a, 9); return auf(a, "+", b, a + b); }, () => { const a = z(11, 18), b = z(a - 9, 9); return auf(a, "−", b, a - b); }),
  platz20: () => { const a = z(2, 12), b = z(1, 20 - a), e = a + b; return pm(() => ({ t: `${a} + {} = ${e}`, l: [b] }), () => pm(() => ({ t: `{} + ${b} = ${e}`, l: [a] }), () => ({ t: `${e} − {} = ${a}`, l: [b] }))); },
  verdoppeln20: () => { const a = z(1, 10); return pm(() => ({ t: `das Doppelte von ${a} = {}`, l: [2 * a] }), () => ({ t: `die Hälfte von ${2 * a} = {}`, l: [a] })); },
  plus100: () => { const a = z(11, 85), b = z(3, 99 - a); return auf(a, "+", b, a + b); },
  minus100: () => { const a = z(25, 99), b = z(3, a - 5); return auf(a, "−", b, a - b); },
  pm100: () => pm(G.plus100, G.minus100),
  zehner100: () => pm(() => { const a = z(11, 69), b = z(1, Math.floor((99 - a) / 10)) * 10; return auf(a, "+", b, a + b); }, () => { const a = z(31, 99), b = z(1, Math.floor(a / 10) - 1) * 10; return auf(a, "−", b, a - b); }),
  platz100: () => { const a = z(12, 70), b = z(5, 99 - a), e = a + b; return pm(() => ({ t: `${a} + {} = ${e}`, l: [b] }), () => ({ t: `${e} − {} = ${a}`, l: [b] })); },
  ergaenzen100: () => { const a = z(11, 89); return { t: `${a} + {} = 100`, l: [100 - a] }; },
  mal: d => { const a = reiheVon(d), b = z(1, 10); return Math.random() < .5 ? auf(b, "·", a, a * b) : auf(a, "·", b, a * b); },
  geteilt: d => { const b = reiheVon(d), q = z(1, 10); return auf(b * q, ":", b, q); },
  malgeteilt: d => pm(() => G.mal(d), () => G.geteilt(d)),
  platzmal: d => { const a = reiheVon(d), b = z(2, 10); return pm(() => ({ t: `{} · ${a} = ${a * b}`, l: [b] }), () => ({ t: `${b} · {} = ${a * b}`, l: [a] })); },
  rest: d => { const b = d.reihe > 2 ? d.reihe : z(3, 9), q = z(2, 9), r = z(1, b - 1); return { t: `${b * q + r} : ${b} = {} R {}`, l: [q, r] }; },
  halbschr: () => { const a = z(12, 49), b = z(3, 9); return auf(a, "·", b, a * b); },
  plus1000: () => { const a = z(110, 780), b = z(15, 999 - a); return auf(a, "+", b, a + b); },
  minus1000: () => { const a = z(300, 999), b = z(25, a - 20); return auf(a, "−", b, a - b); },
  pm1000: () => pm(G.plus1000, G.minus1000),
  // Kopfrechnen bis 1 Million mit Tausenderzahlen (Klasse 4)
  plus1mio: () => { const a = z(12, 880) * 1000, b = z(5, 999 - a / 1000) * 1000; return auf(a, "+", b, a + b); },
  minus1mio: () => { const a = z(150, 999) * 1000, b = z(5, a / 1000 - 10) * 1000; return auf(a, "−", b, a - b); },
  pm1mio: () => pm(G.plus1mio, G.minus1mio),
  zehnermal: () => { const a = z(2, 9), b = z(2, 9) * (Math.random() < .5 ? 10 : 100); return auf(a, "·", b, a * b); },
  runden: () => { const n = z(1000, 99999), s = wahl([10, 100, 1000]); return { t: `${zahl(n)} auf ${s === 10 ? "Zehner" : s === 100 ? "Hunderter" : "Tausender"}: {}`, l: [zahl(Math.round(n / s) * s)] }; },
  vergleich20: () => { const a = z(0, 20), b = Math.random() < .15 ? a : z(0, 20); return { t: `${a} {o} ${b}`, l: [a < b ? "<" : a > b ? ">" : "="] }; },
  vergleich100: () => { const a = z(10, 100), b = Math.random() < .15 ? a : (Math.random() < .5 ? Number(String(a).split("").reverse().join("")) || z(10, 99) : z(10, 100)); return { t: `${a} {o} ${b}`, l: [a < b ? "<" : a > b ? ">" : "="] }; },
  vergleichterm: () => { const a = z(2, 12), b = z(1, 8), c = z(5, 20); return { t: `${a} + ${b} {o} ${c}`, l: [a + b < c ? "<" : a + b > c ? ">" : "="] }; },
  nachbar: d => { const n = z(1, d.bis || 99); return { t: `{}   ${zahl(n)}   {}`, l: [zahl(n - 1), zahl(n + 1)], kasten: true }; },
  zehnernachbar: () => { const n = z(11, 99); if (n % 10 === 0) return G.zehnernachbar(); return { t: `{} < ${n} < {}`, l: [Math.floor(n / 10) * 10, Math.ceil(n / 10) * 10] }; },
  folge: () => { const s = z(1, 30), st = wahl([2, 3, 4, 5, 10]), minus = Math.random() < .3; const st0 = minus ? s + st * 7 : s; const f = Array.from({ length: 7 }, (_, i) => st0 + (minus ? -st : st) * i); return { t: f.slice(0, 4).join(", ") + ", {}, {}, {}", l: f.slice(4) }; },
  geld: () => { const e = z(1, 9), c = z(1, 19) * 5; return pm(() => ({ t: `${e},${String(c).padStart(2, "0")} € = {} ct`, l: [e * 100 + c] }), () => ({ t: `${e * 100 + c} ct = {} €`, l: [kom((e * 100 + c) / 100)] })); },
  laenge: () => { const m = z(1, 9), cm = z(5, 95); return pm(() => ({ t: `${m} m ${cm} cm = {} cm`, l: [m * 100 + cm] }), () => ({ t: `${m * 100 + cm} cm = {} m {} cm`, l: [m, cm] })); },
  gewicht: () => { const kg = z(1, 9), g = z(1, 9) * 100; return { t: `${kg} kg ${g} g = {} g`, l: [kg * 1000 + g] }; },
  zeit: () => { const h = z(1, 3), m = wahl([0, 15, 20, 30, 45]); return pm(() => ({ t: `${h} h ${m} min = {} min`, l: [h * 60 + m] }), () => ({ t: `${h * 60 + m} min = {} h {} min`, l: [h, m] })); },
};
/* eigene Zeilen: „3 + 4“, „12 − 5 = 7“, „3 + {4} = 7“, „17 : 5“ (mit Rest), „7 + 5 {>} 11“; fehl sammelt nicht Erkanntes */
function eigene(text, fehl = []) {
  // nur getippte Kurzformen glätten (3+4, 6*7, 12-5); so Geschriebenes bleibt, wie es ist (Buchaufgaben)
  const schoen = a => a.trim().replace(/(\d)\s*\*\s*(?=\d)/g, "$1 · ").replace(/(\d)\s*[-–]\s*(?=\d)/g, "$1 − ").replace(/(\d)([+·:×])(?=\d)/g, "$1 $2 ");
  return String(text || "").split("\n").map(s => s.trim()).filter(Boolean).map(s => {
    if (/\{[^}]*\}/.test(s)) { const l = []; const t = s.replace(/\{([^}]*)\}/g, (_, x) => { l.push(x); return "{}"; }); return { t, l }; }
    const [a, e] = s.split("=");
    if (e != null && e.trim()) return { t: `${schoen(a)} = {}`, l: [e.trim()] };
    const v = rechne(a), m = a.match(/^\s*(\d+)\s*[:÷]\s*(\d+)\s*$/);
    if (v != null && !Number.isInteger(v) && m && +m[2] > 0) return { t: `${schoen(a)} = {} R {}`, l: [Math.floor(m[1] / m[2]), m[1] % m[2]] };
    if (v == null && !/\d/.test(a)) { fehl.push(s); return null; }
    return { t: `${schoen(a)} = {}`, l: [v == null ? "" : typeof v === "number" ? zahl(v).replace(".", ",") : v] };
  }).filter(Boolean);
}
function paeckchenGen(d) {
  if (d.art === "eigene") { d.art = "plus20"; d.eigenAn = true; }
  if (d.eigenAn) { if (!d.items) d.items = eigene(d.eigene); return; } // sonst setzt mitEigenen (eigen.apply) die eigenen Aufgaben
  const g = G[d.art] || G.plus20, out = [], gesehen = new Set();
  for (let i = 0; i < d.n * 6 && out.length < d.n; i++) { const it = g(d); if (gesehen.has(it.t) && i < d.n * 5) continue; gesehen.add(it.t); out.push(it); }
  d.items = out;
}
/* Aufgabe mit Lücken in Textstücke zerlegen */
function aufgabeRuns(it, o) {
  const runs = []; let li = 0;
  String(it.t).split(/(\{o?\})/).forEach(p => {
    if (p === "{}") { const l = String(it.l[li++] ?? ""); const w = Math.max(o.minW, txtBreite(l, { fam: o.fam, size: o.size }) + (o.knapp ? 1.5 : 4)); runs.push(o.kasten || it.kasten ? { box: w, loes: l } : { luecke: w, loes: l }); }
    else if (p === "{o}") { const l = String(it.l[li++] ?? ""); runs.push({ t: " ", }, { kreis: true, loes: l }, { t: " " }); }
    else if (p) runs.push({ t: p });
  });
  return runs;
}
function zeichneAufgabe(it, x0, bl, o) {
  // gibt svg und breite zurück
  let xx = x0, svg = "";
  const d = o.size * PT;
  for (const r of aufgabeRuns(it, o)) {
    if (r.t != null) { svg += txt(xx, bl, r.t, { fam: o.fam, size: o.size }); xx += txtBreite(r.t, { fam: o.fam, size: o.size }); }
    else if (r.kreis) { const rr = d * .45; svg += S.kreis(xx + rr, bl - d * .3, rr, { d: .3 }); if (o.loes) svg += txt(xx + rr, bl, r.loes, { fam: o.fam, size: o.size, farbe: L, anchor: "mitte" }); xx += 2 * rr; }
    else {
      const w = r.box ?? r.luecke;
      if (r.box != null) svg += S.rect(xx + .4, bl - d * .86, w - .8, d * 1.12, { d: .3, rx: .6 });
      else svg += S.linie(xx + .4, bl + d * .18, xx + w - .4, bl + d * .18, { d: .3 });
      if (o.loes) svg += txt(xx + w / 2, bl, r.loes, { fam: o.fam, size: o.size, farbe: L, anchor: "mitte" });
      xx += w;
    }
  }
  return { svg, w: xx - x0 };
}
const breiteAufgabe = (it, o) => aufgabeRuns(it, o).reduce((s, r) => s + (r.t != null ? txtBreite(r.t, { fam: o.fam, size: o.size }) : r.kreis ? o.size * PT * .9 : (r.box ?? r.luecke)), 0);

const AUFBAU = [["zufall", "Gemischt"], ["entdecker", "Entdecker"], ["janein", "Ja oder nein"], ["stoerung", "Störung"], ["fortsetzen", "Fortsetzen"], ["erfinden", "Erfinden"]];
const STANDARD_ANW = ["Rechne.", ...Object.values(AB.PAECKCHEN_ANW)], STANDARD_FRAGE = [...Object.values(AB.PAECKCHEN_FRAGE), ...Object.values(AB.FRAGE_MUSTER)];
function paeckchenAlles(d) {
  if (d.art === "eigene") { d.art = "plus20"; d.eigenAn = true; } // ältere Blätter: „Eigene Aufgaben“ war eine Aufgabenart
  if (STANDARD_ANW.includes(d.anw ?? "Rechne.")) d.anw = d.aufbau && d.aufbau !== "zufall" ? AB.PAECKCHEN_ANW[d.aufbau] : "Rechne.";
  if (!d.aufbau || d.aufbau === "zufall") { d.packs = null; paeckchenGen(d); return; }
  if (!d.n || d.n > 8) d.n = 5;
  if (!AB.musterListe(d.op).some(m => m[0] === d.muster)) d.muster = AB.musterListe(d.op)[0][0];
  if (!d.frageText || STANDARD_FRAGE.includes(d.frageText)) d.frageText = d.aufbau === "entdecker" || d.aufbau === "fortsetzen" ? (AB.FRAGE_MUSTER[d.op + d.muster] || AB.PAECKCHEN_FRAGE.entdecker) : (AB.PAECKCHEN_FRAGE[d.aufbau] || AB.PAECKCHEN_FRAGE.entdecker);
  const auto = d._bedAuto;
  if (!d.bedingung || d.bedingung === auto) { d.bedingung = AB.musterName(d.op, d.muster); d._bedAuto = d.bedingung; }
  d.packs = AB.musterPaeckchen(d);
}
baustein("paeckchen", {
  name: "Rechenpäckchen", kat: "mathe", such: "plus minus mal geteilt einmaleins aufgaben vergleichen nachbarzahlen zahlenfolge platzhalter größen entdeckerpäckchen schöne päckchen muster", ic: "M4 6h3M5.5 4.5v3M4 12h3M4 18h3M10 6h2M10 12h2M10 18h2M15 6h5M15 12h5M15 18h5",
  neu: () => ({ anw: "Rechne.", aufbau: "zufall", art: "plus20", n: 12, sp: 3, form: "linie", reihe: 0, eigene: "3 + 4\n12 − 5\n6 · 7\n{8} + 5 = 13", op: "+", muster: "erster", bis: "20", schritt: "1", pk: 3, frage: false, fz: 2 }),
  anw: "Rechne.",
  f: [{ t: "wahl", k: "aufbau", l: "Aufbau", o: AUFBAU, gen: true },
    { t: "katwahl", k: "art", l: "Aufgaben", o: ARTEN, gen: true, wenn: d => !d.aufbau || d.aufbau === "zufall" },
    { t: "zahl", k: "reihe", l: "Einmaleins-Reihe (0 = gemischt)", min: 0, max: 10, gen: true, wenn: d => (!d.aufbau || d.aufbau === "zufall") ? ["mal", "geteilt", "malgeteilt", "platzmal", "rest"].includes(d.art) : (d.op === "·" || d.op === ":") },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 60, gen: true, wenn: d => !d.aufbau || d.aufbau === "zufall" },
    { t: "zahl", k: "sp", l: "Spalten", min: 1, max: 6, wenn: d => !d.aufbau || d.aufbau === "zufall" },
    { t: "wahl", k: "op", l: "Rechenart", o: [["+", "Plus"], ["−", "Minus"], ["·", "Mal"], [":", "Geteilt"]], gen: true, wenn: d => d.aufbau && d.aufbau !== "zufall" },
    { t: "katwahl", k: "muster", l: "Muster", o: d => [[{ "+": "Plus", "−": "Minus", "·": "Mal", ":": "Geteilt" }[d.op] || "Plus", AB.musterListe(d.op)]], gen: true, wenn: d => d.aufbau && d.aufbau !== "zufall" },
    { t: "wahl", k: "bis", l: "Zahlenraum bis", o: [["10", "10"], ["20", "20"], ["100", "100"], ["1000", "1 000"], ["10000", "10 000"], ["100000", "100 000"], ["1000000", "1 Mio."]], gen: true, wenn: d => d.aufbau && d.aufbau !== "zufall" },
    { t: "wahl", k: "schritt", l: "Schritt", o: [["1", "1"], ["2", "2"], ["5", "5"], ["10", "10"], ["zufall", "Gemischt"]], gen: true, wenn: d => d.aufbau && d.aufbau !== "zufall" && ["+erster", "+zweiter", "+beide", "+gegen", "−minuend", "−subtrahend", "−gleich", "−gegen"].includes(d.op + d.muster) },
    { t: "zahl", k: "n", l: "Aufgaben je Päckchen", min: 3, max: 10, gen: true, wenn: d => d.aufbau && d.aufbau !== "zufall" },
    { t: "zahl", k: "pk", l: "Päckchen", min: 1, max: 4, gen: true, wenn: d => d.aufbau && d.aufbau !== "zufall" },
    { t: "zahl", k: "stoerungen", l: "Störungen je Päckchen", min: 1, max: 3, gen: true, wenn: d => d.aufbau === "stoerung" },
    { t: "zahl", k: "vorgabe", l: "Vorgegebene Aufgaben", min: 2, max: 9, gen: true, wenn: d => d.aufbau === "fortsetzen" },
    { t: "text", k: "bedingung", l: "Bedingung zum Erfinden", wenn: d => d.aufbau === "erfinden" },
    { t: "wahl", k: "form", l: "Antwortfeld", o: [["linie", "Linie"], ["kasten", "Kästchen"]] },
    ...AB.FRAGE_FELDER(),
    { t: "wuerfel", wenn: d => !d.eigenAn || (d.aufbau && d.aufbau !== "zufall") }],
  gen: paeckchenAlles,
  teilListe: d => Array.isArray(d.packs) && d.aufbau && d.aufbau !== "zufall" ? "packs" : "items", // einzeln wählbar: je Päckchen
  warnung: d => d.aufbau && d.aufbau !== "zufall" && d.anders || "",
  eigen: {
    modusK: "aufbau", modi: ["zufall"], ohne: ["n", "art", "reihe"], titel: "Eigene Aufgaben",
    felder: [{ k: "eigene", l: "Eigene Aufgaben", z: 7, modi: ["zufall"], beispiel: "3 + 4\n12 − 5\n6 · 7\n{8} + 5 = 13", platzhalter: "je Zeile eine Aufgabe" }],
    hinweis: "Lücke woanders: {8} + 5 = 13 · Vergleichen: 7 + 5 {>} 11",
    apply(d) { if (d.aufbau && d.aufbau !== "zufall") return []; const fehl = []; d.items = eigene(d.eigene, fehl); d.packs = null; return fehl; },
  },
  render(d, c) {
    if ((!d.items && !d.packs) || (d.aufbau && d.aufbau !== "zufall" && d.packs?.some(p => !p.length))) paeckchenAlles(d);   // auch ältere Blätter mit leeren Kästen
    const gap = 6, o = { fam: c.fam, size: c.size, loes: c.loes, kasten: d.form === "kasten", minW: c.size * PT * 2.2 };
    const lh = c.size * PT * 2;
    let svg = "", h, teilFl = "", teilLw = 0, teilStd = "teil"; const br = [];
    if (d.packs && d.aufbau !== "zufall") {
      // Antwortlinie darf kürzer werden, damit sie nie an den Rahmen stößt; erst wenn sie nicht mehr reicht, rutschen Päckchen in die nächste Reihe
      const oKurz = { ...o, minW: Math.min(o.minW, c.size * PT * 1.2), knapp: true };
      const LW = AB.teilBreite(d, d.packs.length);
      const bPk = Math.max(10, ...d.packs.flat().map(it => breiteAufgabe(it, oKurz))) + 8 + LW;
      const sp = Math.max(1, Math.min(d.packs.length, Math.floor((c.w + gap) / (bPk + gap)))), cw = (c.w - gap * (sp - 1)) / sp - LW, n = Math.max(...d.packs.map(p => p.length)), pad = 2.5;
      const bedText = d.aufbau === "erfinden" ? (d.bedingung || "") : "", bedH = bedText ? c.size * PT * 1.5 : 0, jnH = d.aufbau === "janein" ? 8 : 0;
      const reiheH = (bedH + n * lh + 2 * pad + jnH) + gap;
      d.packs.forEach((pk, s0) => {
        const s = s0 % sp, ry = Math.floor(s0 / sp) * reiheH, x0 = s * (cw + LW + gap) + LW;
        teilFl += `<rect data-teil="${s0}" x="${r2(x0 - LW)}" y="${r2(ry)}" width="${r2(cw + LW)}" height="${r2(reiheH - gap)}" fill="none" stroke="none"/>`;
        svg += `<g transform="translate(0 ${r2(ry)})">`;
        svg += S.rect(x0, 0, cw, bedH + n * lh + 2 * pad + jnH, { farbe: "#c9ced4", d: .3, rx: 2 });
        if (bedText && pk.bedingung !== undefined) svg += satz(bedText, { w: cw - 6, size: c.size * .7, fam: c.fam, x0: x0 + 3, y0: pad, farbe: FARBE.grau, lh: 1.15 }).svg;
        if (jnH) {
          const y = bedH + n * lh + 2 * pad + 4.5, fsz = c.size * .75;
          [["ja", "ja"], ["nein", "nein"]].forEach(([t, v], j) => {
            const xx = x0 + 3 + j * 18;
            svg += S.rect(xx, y - 3.2, 3.6, 3.6, { d: .3, rx: .4 }) + txt(xx + 4.8, y, t, { fam: c.fam, size: fsz });
            if (c.loes && pk.janein === v) svg += S.pfad(`M${r2(xx + .5)} ${r2(y - 2.7)}l2.6 2.6M${r2(xx + 3.1)} ${r2(y - 2.7)}l-2.6 2.6`, { farbe: L, d: .5 });
          });
        }
        pk.forEach((it, i) => {
          const frei = cw - 6, wI = breiteAufgabe(it, o), oI = wI > frei ? { ...o, knapp: true, minW: Math.max(oKurz.minW, o.minW - (wI - frei)) } : o;
          const off = pk.bedingung !== undefined ? bedH : 0, bl = off + pad + i * lh + lh * .68, r = zeichneAufgabe(it, x0 + 3, bl, oI);
          svg += r.svg;
          if (c.loes && it.stoer) {
            svg += S.rect(x0 + 1.2, off + pad + i * lh + 1, Math.min(cw - 2.4, r.w + 4), lh - 1.5, { farbe: L, d: .45, rx: 1.5 });
            if (cw - r.w - 8 > txtBreite(it.richtig, { fam: c.fam, size: c.size * .7 })) svg += txt(x0 + cw - 2, bl, it.richtig, { fam: c.fam, size: c.size * .7, farbe: L, anchor: "rechts" });
          }
        });
        svg += "</g>";
      });
      const reihen = Math.ceil(d.packs.length / sp);
      h = reihen * reiheH - gap; teilLw = LW;
      for (let r = 1; r <= reihen; r++) br.push(r * reiheH - gap);
    } else {
      if (!d.items) paeckchenGen(d);
      // so viele Spalten wie eingestellt, aber nur so viele, wie bei dieser Breite ohne Verkleinern nebeneinanderpassen
      const LW = AB.teilBreite(d, (d.items || []).length);
      const its = d.items, bAuf = Math.max(10, ...its.map(it => breiteAufgabe(it, o) + c.size * PT * .8)) + LW, spPasst = Math.max(1, Math.floor((c.w + gap) / (bAuf + gap)));
      const sp = Math.max(1, Math.min(d.sp || 3, its.length || 1, spPasst)), cw = (c.w - gap * (sp - 1)) / sp;
      const proSp = Math.ceil(its.length / sp);
      // neben einem höheren Nachbarn: Zeilen etwas weiter auseinander, damit beide zusammen enden (höchstens anderthalbfach)
      const lhZ = c.hoehe > 0 && !d.frage && proSp > 1 ? Math.max(lh, Math.min(lh * 1.5, (c.hoehe - lh) / (proSp - 1))) : lh;
      // Gemischte Päckchen: Aufgaben direkt auf dem Blatt änderbar, die Lösung rechnet sich neu
      for (let s = 0; s < sp; s++) its.slice(s * proSp, (s + 1) * proSp).forEach((it, i) => {
        AB.txMeta(AB.loeseAufgabe(it.t) != null ? { frei: true, aufgabe: s * proSp + i } : null);
        svg += zeichneAufgabe(it, s * (cw + gap) + LW, i * lhZ + lh * .68, o).svg;
        teilFl += `<rect data-teil="${s * proSp + i}" x="${r2(s * (cw + gap))}" y="${r2(i * lhZ)}" width="${r2(cw)}" height="${r2(lh)}" fill="none" stroke="none"/>`;
      });
      teilLw = LW; teilStd = "spalte";
      AB.txMeta(null);
      for (let i = 1; i <= proSp; i++) br.push(Math.min(i * lhZ, (proSp - 1) * lhZ + lh));
      h = (proSp - 1) * lhZ + lh;
    }
    const f = AB.forscher(d, c, h);
    void breiteAufgabe;
    return { h: h + f.h, svg: svg + teilFl + f.svg, br: [...br, ...(f.br || [])], teilLw, teilStd };
  },
  word: (d, c, W) => {
    const o = { fam: c.fam, size: c.size, loes: c.loes, kasten: d.form === "kasten", minW: c.size * PT * 2.2 };
    const runs = it => it ? aufgabeRuns(it, o).map(r => r.kreis ? { kreis: true, loes: r.loes } : r).concat(c.loes && it.stoer ? [{ t: "   ✗ " + it.richtig, farbe: L, size: c.size * .7 }] : []) : [];
    let zeilen = [];
    if (d.packs && d.aufbau !== "zufall") {
      const n = Math.max(...d.packs.map(p => p.length));
      zeilen = [d.packs.map(pk => ({ inhalt: Array.from({ length: n }, (_, i) => W.p(runs(pk[i]), { loes: c.loes, nach: 3 })) }))];
    } else {
      const its = d.items || [], sp = Math.max(1, Math.min(d.sp || 3, its.length || 1)), proSp = Math.ceil(its.length / sp);
      for (let i = 0; i < proSp; i++) zeilen.push(Array.from({ length: sp }, (_, s) => ({ inhalt: [W.p(runs(its[s * proSp + i]), { loes: c.loes, nach: 4 })] })));
    }
    const out = [W.tab(zeilen, { rahmen: !!(d.packs && d.aufbau !== "zufall"), breite: c.w })];
    if (d.frage) out.push(W.p(d.frageText || "", { vor: 4 }), ...Array.from({ length: d.fz ?? 2 }, () => W.p("_".repeat(60), { farbe: "#9AA3AD" })));
    return out;
  },
});

/* ---------- Schriftlich rechnen (im Karo) ---------- */
const ziff = n => String(n).split("").map(Number);
const SCHR_ANW = { zufall: "Rechne schriftlich.", umkehr: "Rechne schriftlich." };
const SCHR_FRAGE = { zufall: "Wie hast du gerechnet?", umkehr: "Was fällt dir bei den Ergebnissen auf? Begründe." };
function schriftGen(d) {
  standards(d, SCHR_ANW, SCHR_FRAGE, d.aufbau || "zufall");
  const max = 10 ** (d.stellen || 3) - 1, min = 10 ** ((d.stellen || 3) - 1);
  if (d.aufbau === "umkehr" && (d.op === "+" || d.op === "−")) {
    const um = n => +String(n).split("").reverse().join(""), gesehen = new Set();
    d.items = [];
    for (let t = 0; t < 500 && d.items.length < (d.n || 4); t++) {
      const a = z(min, max), b = um(a);
      if (String(a).endsWith("0") || a === b || gesehen.has(a)) continue;
      gesehen.add(a); gesehen.add(b);
      d.items.push({ zs: d.op === "−" ? [Math.max(a, b), Math.min(a, b)] : [a, b] });
    }
    return;
  }
  d.items = Array.from({ length: d.n || 4 }, () => {
    if (d.op === "+") { const k = d.summanden || 2; const zs = Array.from({ length: k }, () => z(min, Math.floor(max / k))); return { zs }; }
    if (d.op === "−") { const a = z(Math.floor((min + max) / 2), max), b = z(Math.floor(min / 2) || 1, a - 1); return { zs: [a, b] }; }
    if (d.op === "·") { const b = d.zweistellig ? z(11, 39) : z(2, 9); const a = z(min, Math.min(max, Math.floor(99999 / b))); return { zs: [a, b] }; }
    const b = d.zweistellig ? z(11, 25) : z(2, 9), q = z(Math.ceil(min / b) + 1, Math.floor(max / b)); return { zs: [b * q, b], rest: d.mitRest ? z(1, b - 1) : 0 };
  }).map(it => (it.rest ? { zs: [it.zs[0] + it.rest, it.zs[1]] } : it));
}
/* eigene oder geänderte Zahlen prüfen (leer = in Ordnung) */
function schriftPruefe(op, zs) {
  if (zs.some(v => !Number.isInteger(v) || v < 1)) return "Bitte ganze Zahlen ab 1";
  if (zs.some(v => v > 999999)) return "Höchstens 999 999";
  if (op === "+") return zs.length >= 2 && zs.length <= 4 ? "" : "Zwei bis vier Zahlen";
  if (zs.length !== 2) return "Zwei Zahlen";
  if (op === "−" && zs[0] <= zs[1]) return "Die erste Zahl muss größer sein";
  if (op === ":" && zs[1] > 99) return "Höchstens durch eine zweistellige Zahl teilen";
  if (op === ":" && zs[0] < zs[1]) return "Die erste Zahl muss größer sein";
  if (op === "·" && zs[1] > 999) return "Der zweite Faktor höchstens dreistellig";
  return "";
}
/* Gitterbelegung einer Aufgabe: Liste von {r, c, t, farbe, klein} und Linien */
/* Kommazahlen (Geld, Längen, Gewichte): it.k Nachkommastellen – die Zahlen stehen ganzzahlig in der kleinsten Einheit
   (2,48 € → 248); das Komma sitzt ohne eigenes Kästchen auf der Kästchengrenze; it.e Einheit hinter der Zahl */
const mitNull = (n, k) => k ? String(n).padStart(k + 1, "0") : String(n);
function schriftZellen(it, op, loes) {
  const out = [], linien = [], k = it.k || 0;
  const setzeZahl = (r, endC, n, o = {}) => { const t = mitNull(n, o.k ?? k); [...t].reverse().forEach((dg, i) => out.push({ r, c: endC - i, t: dg, ...o })); if ((o.k ?? k) && !o.ohneKomma) out.push({ r, c: endC - (o.k ?? k) + 1, komma: true, farbe: o.farbe }); };
  const einheit = (r, c0, o = {}) => { if (it.e) out.push({ r, c: c0, t: it.e, links: true, ...o }); };
  const lang = n => mitNull(n, k).length;
  if (op === "+" || op === "−") {
    const zs = it.zs, e = op === "+" ? zs.reduce((a, b) => a + b, 0) : zs.slice(1).reduce((a, b) => a - b, zs[0]);
    const breite = Math.max(...zs.map(lang), lang(e)) + 1, end = breite;
    zs.forEach((n, i) => { setzeZahl(i, end, n, { zi: i }); einheit(i, end + 1); });
    out.push({ r: zs.length - 1, c: 0, t: op });
    if (op === "−" && zs.length > 2) for (let i = 1; i < zs.length - 1; i++) out.push({ r: i, c: 0, t: op });
    const rU = zs.length, rE = zs.length + 1;
    linien.push({ r: rE, von: 0, bis: end + 1 });
    if (loes) {
      setzeZahl(rE, end, e, { farbe: L }); einheit(rE, end + 1, { farbe: L });
      // Überträge (beim Minus mit mehreren Zahlen: Ergänzungsverfahren, Übertrag kann 2 und mehr sein)
      const st = n => [...mitNull(n, k)].reverse().map(Number);
      if (op === "+") { let u = 0; for (let i = 0; i < breite; i++) { const s = zs.reduce((a, n) => a + (st(n)[i] || 0), 0) + u; u = Math.floor(s / 10); if (u && i + 1 < lang(e)) out.push({ r: rU, c: end - i - 1, t: String(u), farbe: L, klein: true }); } }
      else { let u = 0; const a = st(zs[0]); for (let i = 0; i < a.length; i++) { const bb = zs.slice(1).reduce((s, n) => s + (st(n)[i] || 0), 0) + u; u = a[i] < bb ? Math.ceil((bb - a[i]) / 10) : 0; if (u && i + 1 < a.length) out.push({ r: rU, c: end - i - 1, t: String(u), farbe: L, klein: true }); } }
    }
    return { out, linien, rows: rE + 1, cols: end + 1 + (it.e ? 2 : 0) };
  }
  if (op === "·") {
    const [a, b] = it.zs, sa = mitNull(a, k), la = sa.length, lb = String(b).length, off = 1;
    [...sa].forEach((t, i) => out.push({ r: 0, c: off + i, t, zi: 0 }));
    if (k) out.push({ r: 0, c: off + la - k, komma: true });
    let x = off + la; if (it.e) { out.push({ r: 0, c: x, t: it.e, links: true }); x += it.e.length > 1 ? 2 : 1; }
    out.push({ r: 0, c: x, t: "·" });
    String(b).split("").forEach((t, i) => out.push({ r: 0, c: x + 1 + i, t, zi: 1 }));
    const end = x + lb;
    linien.push({ r: 1, von: 0, bis: end + 1 });
    let r = 1;
    if (lb === 1) { if (loes) { setzeZahl(1, end, a * b, { farbe: L }); einheit(1, end + 1, { farbe: L }); } return { out, linien, rows: 2, cols: end + 1 + (it.e ? 2 : 0) }; }
    ziff(b).forEach((dg, j) => { if (loes) setzeZahl(r, x + 1 + j, a * dg, { farbe: L, k: 0 }); r++; });
    linien.push({ r, von: 0, bis: end + 1 });
    if (loes) { setzeZahl(r, end, a * b, { farbe: L }); einheit(r, end + 1, { farbe: L }); }
    return { out, linien, rows: r + 1, cols: end + 1 + (it.e ? 2 : 0) };
  }
  // Division
  const [a, b] = it.zs, sa = mitNull(a, k), q = Math.floor(a / b), rest = a % b, sq = mitNull(q, k);
  [...sa].forEach((t, i) => out.push({ r: 0, c: i, t, zi: 0 }));
  if (k) out.push({ r: 0, c: sa.length - k, komma: true });
  let x = sa.length; if (it.e) { out.push({ r: 0, c: x, t: it.e, links: true }); x += it.e.length > 1 ? 2 : 1; }
  const eq = x + String(b).length + 1;
  out.push({ r: 0, c: x, t: ":" });
  String(b).split("").forEach((t, i) => out.push({ r: 0, c: x + 1 + i, t, zi: 1 }));
  out.push({ r: 0, c: eq, t: "=" });
  const qEnde = eq + sq.length + (it.e ? (it.e.length > 1 ? 2 : 1) : 0);
  if (!loes) return { out, linien, rows: 2 * String(q).length + 2, cols: qEnde + (rest ? 4 : 1) };
  [...sq].forEach((t, i) => out.push({ r: 0, c: eq + 1 + i, t, farbe: L }));
  if (k) out.push({ r: 0, c: eq + 1 + sq.length - k, komma: true, farbe: L });
  if (it.e) out.push({ r: 0, c: eq + 1 + sq.length, t: it.e, links: true, farbe: L });
  if (rest) { out.push({ r: 0, c: qEnde + 1, t: "R", farbe: L }); String(rest).split("").forEach((t, i) => out.push({ r: 0, c: qEnde + 2 + i, t, farbe: L })); }
  // Schritte
  let pos = 0, cur = 0, r = 1;
  const digits = [...String(a)].map(Number), vor = sa.length - String(a).length;
  while (pos < digits.length && cur * 10 + digits[pos] < b) { cur = cur * 10 + digits[pos]; pos++; }
  if (pos >= digits.length) return { out, linien, rows: 2, cols: qEnde + 6 };
  cur = cur * 10 + digits[pos];
  let ende = pos;
  const S0 = { farbe: L, k: 0, ohneKomma: true };
  while (true) {
    const p = Math.floor(cur / b) * b, e0 = ende + vor;
    out.push({ r, c: e0 - String(p).length, t: "−", farbe: L });
    setzeZahl(r, e0, p, S0);
    linien.push({ r: r + 1, von: e0 - String(Math.max(p, cur)).length, bis: e0 + 1, farbe: L });
    const rr = cur - p; r++;
    pos++;
    if (pos < digits.length) { cur = rr * 10 + digits[pos]; ende = pos; setzeZahl(r, ende + vor, cur, S0); r++; }
    else { setzeZahl(r, e0, rr, S0); r++; break; }
  }
  return { out, linien, rows: r, cols: qEnde + (rest ? 4 : 1) };
}
baustein("schriftlich", {
  name: "Schriftlich rechnen", kat: "mathe", such: "addieren subtrahieren multiplizieren dividieren karo", ic: "M5 4h14v16H5zM9 8h6M12 5v6M9 15h6M7 18h10",
  neu: () => ({ anw: "Rechne schriftlich.", aufbau: "zufall", op: "+", n: 4, stellen: 3, summanden: 2, zweistellig: false, mitRest: false, frage: false, fz: 2 }),
  anw: "Rechne schriftlich.",
  f: [{ t: "wahl", k: "aufbau", l: "Aufbau", o: [["zufall", "Gemischt"], ["umkehr", "Umkehrzahlen"]], gen: true, wenn: d => d.op === "+" || d.op === "−" },
    { t: "wahl", k: "op", l: "Rechenart", o: [["+", "Plus"], ["−", "Minus"], ["·", "Mal"], [":", "Geteilt"]], gen: true },
    { t: "wahl", k: "stellen", l: "Zahlen bis", o: [["2", "100"], ["3", "1 000"], ["4", "10 000"], ["5", "100 000"]], gen: true },
    { t: "wahl", k: "summanden", l: "Summanden", o: [["2", "2"], ["3", "3"]], gen: true, wenn: d => d.op === "+" && d.aufbau !== "umkehr" },
    { t: "an", k: "zweistellig", l: "Zweistelliger Faktor/Teiler", gen: true, wenn: d => d.op === "·" || d.op === ":" },
    { t: "an", k: "mitRest", l: "Mit Rest", gen: true, wenn: d => d.op === ":" },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 16, gen: true }, { t: "zahl", k: "plusZ", l: "Zusätzliche Kästchenreihen", min: 0, max: 40 }, { t: "wuerfel" }],
  gen(d) { d.stellen = +d.stellen; d.summanden = +d.summanden; schriftGen(d); },
  zahlEdit(d, [i, zi], v) {
    const it = d.items?.[i]; if (!it || it.k) return false;
    if (!Number.isInteger(v) || v < 1) return "Bitte eine ganze Zahl ab 1"; if (v > 999999) return "Höchstens 999 999";
    const zs = it.zs.slice(); zs[zi] = v; const r = schriftPruefe(d.op, zs); if (r) return r;
    d.items[i] = { ...it, zs }; return true;
  },
  eigen: {
    titel: "Eigene Aufgaben", modusK: "op", ohne: ["n", "stellen", "summanden", "zweistellig", "mitRest", "aufbau"],
    felder: [{ k: "eigSchr", l: "Eigene Aufgaben", z: 4, beispiel: d => ({ "+": "345 + 278\n1 206 + 589", "−": "723 − 458\n1 000 − 274", "·": "256 · 3\n147 · 12", ":": "936 : 4\n875 : 7" })[d.op || "+"], platzhalter: "je Zeile eine Aufgabe" }],
    hinweis: d => d.op === ":" ? "Rest ist erlaubt" : d.op === "−" || d.op === "·" || d.op === ":" ? "" : "Auch mit drei Zahlen",
    apply(d) { const fehl = [], ok = []; for (const z0 of AB.eLesen.eZeilen(d.eigSchr)) { const a = AB.leseAufgabe(z0); if (!a || a.op !== (d.op || "+") || schriftPruefe(a.op, a.zs)) fehl.push(z0); else ok.push({ zs: a.zs }); } d.items = ok; return fehl; },
  },
  render(d, c) {
    if (!d.items) schriftGen(d);
    const k = 5, ops = d.items.map(it => schriftZellen(it, d.op, c.loes));
    const leer = d.items.map(it => schriftZellen(it, d.op, false));
    const cols = Math.max(...ops.map((o, i) => Math.max(o.cols, leer[i].cols))) + 2, rows = Math.max(...ops.map((o, i) => Math.max(o.rows, leer[i].rows))) + 1;
    const W = Math.floor(c.w / k) * k, proZ = Math.max(1, Math.floor(W / k / cols));
    const zeilen = Math.ceil(ops.length / proZ), H = zeilen * rows * k + k + (+d.plusZ || 0) * k;
    let svg = S.karo(0, 0, W, H, k);
    const fs = k * .78 / PT;
    ops.forEach((o, i) => {
      const gx = (i % proZ) * cols + 1, gy = Math.floor(i / proZ) * rows + 1;
      for (const e of o.out) {
        if (e.komma) { const xk = (gx + e.c) * k, yk = (gy + e.r + .8) * k; svg += `<path d="M${r2(xk + .1)} ${r2(yk - .45)}c.28.32.22.98-.55 1.45" fill="none" stroke="${e.farbe || FARBE.tinte}" stroke-width=".5" stroke-linecap="round"/>`; continue; }
        AB.txMeta(e.zi != null && !e.farbe && !d.items[i].k ? { z: [i, e.zi], alt: d.items[i].zs[e.zi] } : null);
        svg += txt((gx + e.c + (e.links ? .12 : .5)) * k, (gy + e.r + (e.klein ? .55 : .8)) * k, e.t, { fam: c.fam, size: e.klein ? fs * .6 : e.links && e.t.length > 1 ? fs * .8 : fs, farbe: e.farbe || FARBE.tinte, anchor: e.links ? undefined : "mitte" });
      }
      AB.txMeta(null);
      for (const l of o.linien) svg += S.linie((gx + l.von) * k + .3, (gy + l.r) * k, (gx + l.bis) * k - .3, (gy + l.r) * k, { d: .45, farbe: l.farbe || FARBE.tinte });
    });
    const br = []; for (let i = 1; i <= zeilen; i++) br.push(i * rows * k + (i === zeilen ? k : 0));
    svg += `<rect data-bsp="1" x="${k}" y="${k}" width="${(cols - 2) * k}" height="${(rows - 1) * k}" fill="none" stroke="none"/>`;
    return { h: H, svg, br, sternX: W - k / 2, zieh: { k: "plusZ", min: 0, max: 40, schritt: k, name: "Zusätzliche Kästchenreihen" } };
  },
});

/* ---------- Zahlenmauer ---------- */
function rang(vs) {
  const m = vs.map(v => [...v]); let r = 0; const n = m[0]?.length || 0;
  for (let c = 0; c < n && r < m.length; c++) {
    let p = m.findIndex((row, i) => i >= r && Math.abs(row[c]) > 1e-9); if (p < 0) continue;
    [m[r], m[p]] = [m[p], m[r]];
    for (let i = 0; i < m.length; i++) if (i !== r) { const f = m[i][c] / m[r][c]; for (let j = c; j < n; j++) m[i][j] -= f * m[r][j]; }
    r++;
  }
  return r;
}
const mauerAus = unten => { const reihen = [unten]; while (reihen[reihen.length - 1].length > 1) { const r = reihen[reihen.length - 1]; reihen.push(r.slice(1).map((v, i) => v + r[i])); } return reihen; };
const MAUER_ANW = { zufall: "Rechne die Zahlenmauern aus.", entdecken: "Rechne die Zahlenmauern aus.", ziel: "Finde verschiedene Zahlenmauern mit diesem Deckstein.", umordnen: "Rechne die Zahlenmauern aus." };
const MAUER_FRAGE = { zufall: "Was fällt dir auf?", entdecken: "Was passiert mit dem Deckstein? Begründe.", ziel: "Wie hast du die Mauern gefunden? Beschreibe deinen Trick.", umordnen: "Wann ist der Deckstein am größten? Begründe." };
function standards(d, anw, frage, key) {
  if (!d.anw || Object.values(anw).includes(d.anw)) d.anw = anw[key];
  if (!d.frageText || Object.values(frage).includes(d.frageText)) d.frageText = frage[key];
}
/* Entdecken: größte Anzahl und größter Schritt, die noch in den Zahlenraum passen; erst weniger Aufgaben, dann kleinerer Schritt */
function imRaum(n, sch, geht) {
  for (const s of [sch, ...[5, 2, 1].filter(x => x < sch)]) for (let k = n; k >= Math.min(3, n); k--) if (geht(k, s)) return [k, s];   // nur Schritte, die es zur Auswahl gibt
  for (let k = Math.min(2, n); k >= 1; k--) if (geht(k, 1)) return [k, 1];
  return [1, 1];
}
AB.imRaum = imRaum;
const RAUM_WARN = d => !d.passt || d.eigen ? "" : !d.passt[0] ? "Die Zahlen passen nicht in „Zahlen bis“" : `Damit die Zahlen passen: ${d.passt[0]} Aufgaben, Schritt ${d.passt[1]}`;
AB.raumWarnung = RAUM_WARN;
function mauerGen(d) {
  const st = d.stufen || 3, max = d.max || 20, auf = d.aufbau || "zufall";
  standards(d, MAUER_ANW, MAUER_FRAGE, auf);
  d.passt = null;
  const deck = u => u.reduce((a, v, i) => a + v * binom(st - 1, i), 0);
  if (auf === "entdecken") {
    const sch = +d.schritt || 1, pos = d.stein || "mitte";
    const mi = Math.floor((st - 1) / 2);
    // Veränderung je Grundstein: +1 = wächst, −1 = schrumpft (gegensinnig)
    const delta = i => pos === "links" ? +(i === 0) : pos === "rechts" ? +(i === st - 1) : pos === "alle" ? 1 : pos === "gegen" ? (i === 0 ? 1 : i === st - 1 ? -1 : 0) : pos === "mittegegen" && st === 3 ? (i === 1 ? 1 : -1) : +(i === mi);
    /* Anzahl und Schritt an „Zahlen bis“ koppeln: auch die letzte Mauer bleibt im Zahlenraum */
    const unten = (s, k) => Array.from({ length: st }, (_, i) => 1 + (delta(i) < 0 ? (k - 1) * s : 0));
    const geht = (u, s, k) => deck(u) <= max && deck(u.map((v, i) => v + delta(i) * (k - 1) * s)) <= max;
    const [k, s] = imRaum(d.n || 4, sch, (k, s) => geht(unten(s, k), s, k));
    const min = unten(s, k), hi = Math.max(2, Math.floor(max / 2 ** (st - 1)));
    let u0 = min; for (let t = 0; t < 400; t++) { const u = min.map(v => z(v, Math.max(v + 1, hi))); if (geht(u, s, k)) { u0 = u; break; } }
    d.items = Array.from({ length: k }, (_, q) => { const u = u0.map((v, i) => v + delta(i) * q * s); return { reihen: mauerAus(u), sicht: u.map((_, i) => `0,${i}`) }; });
    d.passt = k < (d.n || 4) || s < sch ? [k, s] : null;
    return;
  }
  if (auf === "ziel") {
    const ziel = Math.max(st, +d.ziel || 20), gesehen = new Set();
    d.items = Array.from({ length: d.n || 4 }, () => {
      let u;
      for (let t = 0; t < 2000; t++) { u = Array.from({ length: st - 1 }, () => z(0, Math.floor(ziel / binom(st - 1, Math.floor((st - 1) / 2))))); const rest = ziel - deck([...u, 0]); if (rest >= 0) { u.push(rest); if (!gesehen.has(u.join())) break; } }
      gesehen.add(u.join());
      return { reihen: mauerAus(u), sicht: [`${st - 1},0`] };
    });
    return;
  }
  if (auf === "umordnen") {
    const alle = b => { const perms = [], perm = (a, r = []) => { if (!a.length) { perms.push(r); return; } a.forEach((v, i) => perm([...a.slice(0, i), ...a.slice(i + 1)], [...r, v])); }; perm(b); return perms; };
    /* Grundsteine so wählen, dass jede Anordnung im Zahlenraum bleibt; erst wenn das nicht geht, mit 0 oder nur passende Anordnungen */
    const hi = Math.max(st, Math.floor(max / 2 ** (st - 1)));
    const ziehe = lo => { const b = new Set(); while (b.size < st) b.add(z(lo, Math.max(hi, lo + st - 1))); return alle([...b]); };
    let perms;
    for (let t = 0; t < 600; t++) { perms = ziehe(t < 300 ? 1 : 0); if (perms.every(u => deck(u) <= max)) break; }
    let gut = perms.filter(u => deck(u) <= max);
    if (!gut.length) gut = alle(Array.from({ length: st }, (_, i) => i)).filter(u => deck(u) <= max);
    if (!gut.length) gut = [perms.reduce((a, u) => deck(u) < deck(a) ? u : a)];
    d.items = mischen(gut).slice(0, d.n || 4).map(u => ({ reihen: mauerAus(u), sicht: u.map((_, i) => `0,${i}`) }));
    d.passt = d.items.some(it => it.reihen[st - 1][0] > max) ? [0, 0] : null;
    return;
  }
  d.items = Array.from({ length: d.n || 3 }, () => {
    let unten;
    for (let t = 0; t < 200; t++) { unten = Array.from({ length: st }, () => z(d.max > 100 ? 5 : 0, Math.max(1, Math.floor(max / 2 ** (st - 1))) )); const top = unten.reduce((a, v, i) => a + v * binom(st - 1, i), 0); if (top <= max && top > max * .35) break; }
    const reihen = [unten]; while (reihen[reihen.length - 1].length > 1) { const r = reihen[reihen.length - 1]; reihen.push(r.slice(1).map((v, i) => v + r[i])); }
    // Koeffizienten jeder Zelle bezogen auf die untere Reihe
    const koef = [unten.map((_, i) => unten.map((__, j) => +(i === j)))];
    while (koef[koef.length - 1].length > 1) { const r = koef[koef.length - 1]; koef.push(r.slice(1).map((v, i) => v.map((x, j) => x + r[i][j]))); }
    const zellen = reihen.flatMap((r, ri) => r.map((_, ci) => [ri, ci]));
    let sicht;
    if (d.modus === "unten") sicht = unten.map((_, i) => `0,${i}`);
    else if (d.modus === "leer") sicht = [];
    else for (let t = 0; t < 600; t++) {
      // Kinder rechnen Stein für Stein: aus zwei bekannten Steinen eines Dreiecks folgt der dritte
      const wahlZ = mischen(zellen).slice(0, st);
      if (rang(wahlZ.map(([r, c]) => koef[r][c])) === st && schrittweise(st, new Set(wahlZ.map(([r, c]) => `${r},${c}`)))) { sicht = wahlZ.map(([r, c]) => `${r},${c}`); break; }
    }
    return { reihen, sicht: sicht || unten.map((_, i) => `0,${i}`) };
  });
}
/* lösbar ohne Gleichungen? (immer zwei bekannte Steine eines Dreiecks ergeben den dritten) */
function schrittweise(st, bekannt) {
  const k = new Set(bekannt); let neu = true;
  while (neu) {
    neu = false;
    for (let r = 1; r < st; r++) for (let c = 0; c < st - r; c++) {
      const drei = [`${r},${c}`, `${r - 1},${c}`, `${r - 1},${c + 1}`], n = drei.filter(x => k.has(x)).length;
      if (n === 2) { drei.forEach(x => k.add(x)); neu = true; }
    }
  }
  return k.size === st * (st + 1) / 2;
}
const mauerRegeln = st => {
  const R = [];
  for (let r = 1; r < st; r++) for (let c = 0; c < st - r; c++) {
    const a = `${r - 1},${c}`, b = `${r - 1},${c + 1}`, t = `${r},${c}`;
    R.push(w => w[a] != null && w[b] != null ? [[t, w[a] + w[b]]] : w[t] != null && w[a] != null ? [[b, w[t] - w[a]]] : w[t] != null && w[b] != null ? [[a, w[t] - w[b]]] : null);
  }
  return R;
};
const binom = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
/* Selbst eintragen: Unbekannte sind die Grundsteine, Stein r,c = Σ binom(r, j−c)·Grundstein j */
const MAUER_SELBST = AB.linSelbst({
  wort: ["Mauer", "Mauern"], aus: ["aufbau", "modus", "stein", "schritt", "ziel"], zKey: z => `${z[1]},${z[2]}`,
  sig: d => "m" + d.stufen, vars: d => d.stufen,
  zellen: d => { const st = d.stufen, Z = {}; for (let r = 0; r < st; r++) for (let c = 0; c < st - r; c++) Z[`${r},${c}`] = Array.from({ length: st }, (_, j) => j >= c && j <= c + r ? binom(r, j - c) : 0); return Z; },
  hi: d => Math.max(3, Math.floor((d.max || 20) / 2 ** (d.stufen - 1))),
  extra: d => ({ reihen: mauerAus(Array(d.stufen).fill(0)) }),
});
/* ältere selbst eingetragene Mauern (eig + zus) übernehmen */
const mauerAlt = (d, m) => {
  if (!m?.eig || m.sig || m.reihen?.[0]?.length !== d.stufen) return;
  m.sig = "m" + d.stufen;
  if (m.zus) { const E = AB.propagiere(mauerRegeln(d.stufen), { ...m.eig, ...m.zus }); const u = m.reihen[0].map((_, c) => E.werte[`0,${c}`]); if (u.every(v => v != null)) m.los = u; delete m.zus; }
};
{ const p0 = MAUER_SELBST.passt; MAUER_SELBST.passt = (d, it) => { mauerAlt(d, it); return p0(d, it); }; }
baustein("zahlenmauer", {
  name: "Zahlenmauer", kat: "mathe", ic: "M4 20h16M4 15h16M7 10h10M10 5h4M4 15v5M12 15v5M20 15v5M8 10v5M16 10v5M7 10v0M10 5v5M14 5v5",
  neu: () => ({ anw: "Rechne die Zahlenmauern aus.", aufbau: "zufall", stufen: 3, max: 20, n: 4, modus: "unten", stein: "mitte", schritt: "1", ziel: 20, frage: false, fz: 2 }),
  anw: "Rechne die Zahlenmauern aus.",
  f: [{ t: "selbst" }, { t: "wahl", k: "aufbau", l: "Aufbau", o: [["zufall", "Gemischt"], ["entdecken", "Entdecken"], ["ziel", "Deckstein"], ["umordnen", "Umordnen"]], gen: true },
    { t: "wahl", k: "modus", l: "Vorgegeben", o: [["unten", "Untere Reihe"], ["gemischt", "Gemischt"], ["leer", "Leer"]], gen: true, wenn: d => !d.aufbau || d.aufbau === "zufall" },
    { t: "katwahl", k: "stein", l: "Veränderung", o: [["Grundsteine", [["links", "Linker Grundstein wächst"], ["mitte", "Mittlerer Grundstein wächst"], ["rechts", "Rechter Grundstein wächst"], ["alle", "Alle Grundsteine wachsen"], ["gegen", "Links wächst, rechts schrumpft"], ["mittegegen", "Mitte wächst, außen schrumpfen (3 Stufen)"]]]], gen: true, wenn: d => d.aufbau === "entdecken" },
    { t: "wahl", k: "schritt", l: "Um wie viel?", o: [["1", "1"], ["2", "2"], ["5", "5"], ["10", "10"]], gen: true, wenn: d => d.aufbau === "entdecken" },
    { t: "zahl", k: "ziel", l: "Deckstein", min: 3, max: 10000, gen: true, wenn: d => d.aufbau === "ziel" },
    { t: "zahl", k: "stufen", l: "Stufen", min: 2, max: 6, gen: true }, { t: "zahl", k: "max", l: "Zahlen bis", min: 10, max: 10000, step: 10, gen: true, wenn: d => d.aufbau !== "ziel" },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 12, gen: true }, { t: "zahl", k: "sh", l: "Steinhöhe (mm, 0 = passend)", min: 0, max: 25, gruppe: "aussehen" }, ...AB.FRAGE_FELDER(), { t: "wuerfel" }],
  selbst: MAUER_SELBST,
  gen: mauerGen,
  warnung: d => d.aufbau === "entdecken" || d.aufbau === "umordnen" ? RAUM_WARN(d) : "",
  zahlSperre: d => !!d.aufbau && d.aufbau !== "zufall",
  /* Stein ändern: ein Grundstein darunter gleicht die Differenz aus, alles darüber rechnet sich neu */
  zahlEdit(d, [i, ri, ci], v) {
    const m = d.items?.[i]; if (!m?.reihen || !Number.isInteger(v) || v < 0) return false;
    const st = m.reihen[0].length, unten = [...m.reihen[0]], delta = v - m.reihen[ri][ci];
    if (ri === 0) unten[ci] = v;
    else {
      const idx = Array.from({ length: ri + 1 }, (_, j) => ci + j), koef = j => binom(ri, j);
      const kand = idx.map((u, j) => [u, koef(j)]).filter(([u, kf]) => Number.isInteger(delta / kf) && unten[u] + delta / kf >= 0);
      if (!kand.length) return false;
      const [u, kf] = kand[0]; unten[u] += delta / kf;
    }
    if (unten.length !== st) return false;
    m.reihen = mauerAus(unten); return true;
  },
  render(d, c) {
    if (!d.items) mauerGen(d);
    const st = d.stufen, stellen = String(d.max).length;
    const bw0 = Math.max(11, stellen * 3.4 + 4) * Math.max(.8, c.size / 15), bw = +d.sh > 0 ? Math.min(c.w / st, Math.max(bw0, +d.sh / .62)) : bw0, bh = +d.sh > 0 ? +d.sh : bw * .62, mw = st * bw, gap = 8;
    const R = raster(d.items.length, c.w, mw, gap), mh = st * bh;
    const gy = AB.zeilenAbstand(c, d, R.zeilen, mh, gap);
    let svg = "";
    d.items.forEach((m, i) => {
      const p = R.pos(i), ox = p.x + (R.zw - mw) / 2, oy = p.z * (mh + gy);
      if (d.eigen) mauerAlt(d, m);
      const E = d.eigen && m.eig ? MAUER_SELBST.werte(d, m) : null;
      const reihen = E ? Array.from({ length: st }, (_, ri) => Array.from({ length: st - ri }, (_, ci) => E[`${ri},${ci}`] ?? null)) : m.reihen, sichtM = E ? Object.keys(m.eig) : m.sicht;
      reihen.forEach((r, ri) => r.forEach((v, ci) => {
        const xx = ox + ci * bw + ri * bw / 2, yy = oy + mh - (ri + 1) * bh, key = `${ri},${ci}`;
        svg += S.rect(xx, yy, bw, bh, { d: .35 });
        const zeig = sichtM.includes(key);
        AB.txMeta({ z: [i, ri, ci] });
        if (zeig || (c.loes && v != null)) svg += txt(xx + bw / 2, yy + bh * .7, zahl(v), { fam: c.fam, size: Math.min(c.size, bh * .62 / PT), anchor: "mitte", farbe: zeig ? FARBE.tinte : L });
        else if (E) { AB.txMeta({ z: [i, ri, ci], leer: true }); svg += txt(xx + bw / 2, yy + bh * .7, "0", { fam: c.fam, size: Math.min(c.size, bh * .62 / PT), anchor: "mitte", farbe: "transparent" }); }
        AB.txMeta(null);
      }));
      if (i === 0 && d.erkl === "element" && AB.erklEl) svg += AB.erklEl("zahlenmauer", { ox, oy, mh, bw, bh, fam: c.fam });
    });
    const br = []; for (let i = 1; i <= R.zeilen; i++) br.push(i * (mh + gy) - gy);
    return { h: R.zeilen * (mh + gy) - gy, svg, br };
  },
});

/* ---------- Rechendreieck ---------- */
const DREI_ANW = { zufall: "Rechne die Rechendreiecke aus.", entdecken: "Rechne die Rechendreiecke aus." };
const DREI_FRAGE = { zufall: "Was fällt dir auf?", entdecken: "Welche Außenzahlen verändern sich und warum? Begründe." };
function dreieckGen(d) {
  standards(d, DREI_ANW, DREI_FRAGE, d.aufbau || "zufall");
  const m = Math.floor((d.max || 20) / 2);
  d.passt = null;
  if (d.aufbau === "entdecken") {
    const max = d.max || 20, gegen = d.feld === "gegen", i0 = { oben: 0, links: 1, rechts: 2, gegen: 0 }[d.feld || "oben"];
    const [anz, sch] = AB.imRaum(d.n || 3, +d.schritt || 1, (k, s) => (k - 1) * s <= max - 2), span = (anz - 1) * sch;
    /* so ziehen, dass auch die größten Außenzahlen in „Zahlen bis“ bleiben */
    const zieh = (lo, hi) => z(lo, Math.max(lo, Math.min(m, hi)));
    const a = zieh(1, max - 1 - span), basis = [0, 0, 0];
    basis[i0] = a;
    if (gegen) { basis[1] = zieh(span, max - a); basis[2] = zieh(1, Math.min(max - a - span, max - basis[1])); }
    else { const [j, l] = [0, 1, 2].filter(i => i !== i0); basis[j] = zieh(1, max - a - span); basis[l] = zieh(1, Math.min(max - a - span, max - basis[j])); }
    d.items = Array.from({ length: anz }, (_, k) => basis.map((v, i) => i === i0 ? v + k * sch : gegen && i === 1 ? v - k * sch : v));
    d.passt = anz < (d.n || 3) || sch < (+d.schritt || 1) ? [anz, sch] : null;
    return;
  }
  d.items = Array.from({ length: d.n || 3 }, () => [z(1, m), z(1, m), z(1, m)]);
}
/* Selbst eintragen: Unbekannte sind die drei Innenzahlen, außen jeweils die Summe der beiden Nachbarn */
const DREI_SELBST = AB.linSelbst({
  wort: ["Dreieck", "Dreiecke"], aus: ["aufbau", "modus", "feld", "schritt"],
  sig: () => "d", vars: () => 3,
  zellen: () => ({ i0: [1, 0, 0], i1: [0, 1, 0], i2: [0, 0, 1], o0: [1, 1, 0], o1: [0, 1, 1], o2: [1, 0, 1] }),
  hi: d => Math.max(3, Math.floor((d.max || 20) / 2)),
});
baustein("rechendreieck", {
  name: "Rechendreieck", kat: "mathe", ic: "M12 3l9 16H3zM12 13l0-10M12 13l-4.5-2M12 13l4.5-2",
  neu: () => ({ anw: "Rechne die Rechendreiecke aus.", aufbau: "zufall", max: 20, n: 3, modus: "innen", feld: "oben", schritt: "1", frage: false, fz: 2 }),
  anw: "Rechne die Rechendreiecke aus.",
  f: [{ t: "selbst" }, { t: "wahl", k: "aufbau", l: "Aufbau", o: [["zufall", "Gemischt"], ["entdecken", "Entdecken"]], gen: true },
    { t: "wahl", k: "modus", l: "Gegeben", o: [["innen", "Innen"], ["aussen", "Außen"], ["gemischt", "Gemischt"]] },
    { t: "wahl", k: "feld", l: "Veränderung", o: [["oben", "Oben +"], ["links", "Links +"], ["rechts", "Rechts +"], ["gegen", "Oben +, links −"]], gen: true, wenn: d => d.aufbau === "entdecken" },
    { t: "wahl", k: "schritt", l: "Um wie viel?", o: [["1", "1"], ["2", "2"], ["5", "5"], ["10", "10"]], gen: true, wenn: d => d.aufbau === "entdecken" },
    { t: "zahl", k: "max", l: "Zahlen bis", min: 10, max: 1000000, step: 10, gen: true },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 9, gen: true }, ...AB.FRAGE_FELDER(), { t: "wuerfel" }],
  selbst: DREI_SELBST,
  teil: { modus: ["innen", "aussen", "gemischt"] }, // Gegeben je Aufgabe (nur beim Zeichnen)
  gen: dreieckGen,
  warnung: d => d.aufbau === "entdecken" ? AB.raumWarnung(d) : "",
  render(d, c) {
    if (!d.items) dreieckGen(d);
    const stellen = String(d.max || 20).length, fs = Math.min(c.size, 5.6 / PT);
    const bw = Math.max(14, stellen * 3.2 + 5), bh = 9, abst = 2.2;           // Außenkästen
    const sd = Math.max(50, stellen * 11);                                    // Seitenlänge
    const hd = sd * Math.sqrt(3) / 2;
    // Geometrie relativ zur linken unteren Ecke
    const A = [sd / 2, 0], Bp = [0, hd], C = [sd, hd], G = [sd / 2, hd * 2 / 3];
    const mid = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
    const seiten = [[A, Bp], [Bp, C], [C, A]].map(([P, Q]) => {
      const M = mid(P, Q); let nx = M[0] - G[0], ny = M[1] - G[1]; const l = Math.hypot(nx, ny); nx /= l; ny /= l;
      const aus = Math.abs(nx) * bw / 2 + Math.abs(ny) * bh / 2 + abst;
      return { M, box: [M[0] + nx * aus - bw / 2, M[1] + ny * aus - bh / 2] };
    });
    const xs = [0, sd, ...seiten.map(t => t.box[0]), ...seiten.map(t => t.box[0] + bw)], ys = [0, hd, ...seiten.map(t => t.box[1]), ...seiten.map(t => t.box[1] + bh)];
    const minX = Math.min(...xs), minY = Math.min(...ys), ww = Math.max(...xs) - minX, hh = Math.max(...ys) - minY, gap = 8;
    const R = raster(d.items.length, c.w, ww, gap);
    const gy = AB.zeilenAbstand(c, d, R.zeilen, hh, gap);
    // Mittelpunkte der drei Innenfelder (Viereck aus Ecke, zwei Seitenmitten und Schwerpunkt)
    const ecken = [A, Bp, C], feldM = ecken.map((E, i) => { const m1 = mid(E, ecken[(i + 1) % 3]), m2 = mid(E, ecken[(i + 2) % 3]); return [(E[0] + m1[0] + m2[0] + G[0]) / 4, (E[1] + m1[1] + m2[1] + G[1]) / 4]; });
    let svg = "";
    d.items.forEach((it, i) => {
      const W = d.eigen && it?.eig ? DREI_SELBST.werte(d, it) : null, [a, b, cc] = W ? [W.i0, W.i1, W.i2] : it;
      const p = R.pos(i), ox = p.x + (R.zw - ww) / 2 - minX, oy = p.z * (hh + gy) - minY;
      const P = q => `${r2(ox + q[0])} ${r2(oy + q[1])}`;
      svg += `<path d="M${P(A)}L${P(Bp)}L${P(C)}Z" fill="#fff" stroke="${FARBE.linie}" stroke-width=".45" stroke-linejoin="round"/>`;
      for (const t of seiten) svg += S.linie(ox + G[0], oy + G[1], ox + t.M[0], oy + t.M[1], { d: .35 });
      const dm = AB.teilWert(d, i, "modus"); // Gegeben – auch je Aufgabe einstellbar (def.teil)
      const innen = W ? [0, 1, 2].map(k => +(it.eig["i" + k] != null)) : dm === "innen" ? [1, 1, 1] : dm === "aussen" ? [0, 0, 0] : [1, 0, 0];
      const aussen = W ? [0, 1, 2].map(k => +(it.eig["o" + k] != null)) : dm === "innen" ? [0, 0, 0] : dm === "aussen" ? [1, 1, 1] : [0, 1, 0];
      /* Zahl zeichnen; selbst eingetragen: jedes Feld anklickbar (leer = unsichtbarer Platzhalter) */
      const feldTxt = (key, gegeben, v, x, y) => {
        if (W) AB.txMeta({ z: [i, key] });
        if (gegeben || (c.loes && v != null)) svg += txt(x, y, zahl(v), { fam: c.fam, size: fs, anchor: "mitte", farbe: gegeben ? FARBE.tinte : L });
        else if (W) { AB.txMeta({ z: [i, key], leer: true }); svg += txt(x, y, "0", { fam: c.fam, size: fs, anchor: "mitte", farbe: "transparent" }); }
        if (W) AB.txMeta(null);
      };
      [a, b, cc].forEach((v, k) => feldTxt("i" + k, innen[k], v, ox + feldM[k][0], oy + feldM[k][1] + fs * PT * .33));
      // Seite A–B grenzt an a und b, B–C an b und c, C–A an c und a
      (W ? [W.o0, W.o1, W.o2] : [a + b, b + cc, cc + a]).forEach((v, k) => {
        const [bx, by] = seiten[k].box;
        svg += S.rect(ox + bx, oy + by, bw, bh, { d: .4, rx: 1.2, fill: "#fff" });
        feldTxt("o" + k, aussen[k], v, ox + bx + bw / 2, oy + by + bh * .7);
      });
      if (i === 0 && d.erkl === "element" && AB.erklEl) svg += AB.erklEl("rechendreieck", { ox, oy, A, Bp, G, seite: seiten[0], bw, bh, abst, fam: c.fam });
    });
    return { h: R.zeilen * (hh + gy) - gy, svg, br: Array.from({ length: R.zeilen }, (_, i) => (i + 1) * (hh + gy) - gy) };
  },
});

/* ---------- Zahlenhaus ---------- */
/* n linke Zahlen zu einer Dachzahl: keine Zerlegung doppelt, solange die Dachzahl genug verschiedene hergibt */
function hausZahlen(dach, n) {
  if (dach + 1 <= n * 4) { let l = []; while (l.length < n) l = l.concat(mischen([...Array(dach + 1).keys()])); return l.slice(0, n); }
  const l = new Set(); while (l.size < n) l.add(z(0, dach)); return [...l];
}
function hausGen(d) {
  d.items = Array.from({ length: d.n || 3 }, (_, i) => {
    const dach = d.dach > 0 ? d.dach : z(5, 20);
    const st = d.modus === "geordnet" ? Array.from({ length: Math.min(dach + 1, 13) }, (_, a) => [a, dach - a, 0]) : hausZahlen(dach, d.stockwerke || 5).map(a => [a, dach - a, Math.random() < .5 ? 0 : 1]);
    return { dach, st };
  });
}
/* Selbst eintragen: Unbekannte sind Dachzahl und die linken Zahlen, rechts steht jeweils Dach − links */
const ZHAUS_SELBST = AB.linSelbst({
  wort: ["Haus", "Häuser"], aus: ["modus"], lo: 0,
  sig: d => "h" + (d.stockwerke || 5), vars: d => 1 + (d.stockwerke || 5),
  zellen: d => { const n = d.stockwerke || 5, Z = { d: [1, ...Array(n).fill(0)] }; for (let k = 0; k < n; k++) { Z["a" + k] = [0, ...Array.from({ length: n }, (_, j) => +(j === k))]; Z["b" + k] = [1, ...Array.from({ length: n }, (_, j) => -(j === k))]; } return Z; },
  felder: d => ["d", ...Array.from({ length: d.stockwerke || 5 }, (_, k) => ["a" + k, "b" + k]).flat()],
  // keine Zerlegung doppelt, solange die Dachzahl genug verschiedene hergibt
  ok: (d, u) => { const a = u.slice(1); return new Set(a).size === a.length || u[0] + 1 < a.length; },
  hi: (d, eig) => { if (eig.d != null) return eig.d; const n = d.stockwerke || 5; for (let k = 0; k < n; k++) if (eig["a" + k] != null && eig["b" + k] != null) return eig["a" + k] + eig["b" + k]; return d.dach > 0 ? d.dach : 10; },
});
baustein("zahlenhaus", {
  name: "Zahlenhaus", kat: "mathe", such: "zerlegen zerlegungshaus", ic: "M4 10l8-6 8 6M5 10h14v10H5zM12 10v10M5 15h14",
  neu: () => ({ anw: "Fülle die Zahlenhäuser aus.", dach: 10, n: 3, stockwerke: 5, modus: "gemischt" }),
  anw: "Fülle die Zahlenhäuser aus.",
  f: [{ t: "selbst" }, { t: "zahl", k: "dach", l: "Dachzahl (0 = gemischt)", min: 0, max: 1000000, gen: true, wenn: d => !d.eigen }, { t: "zahl", k: "stockwerke", l: "Stockwerke", min: 2, max: 12, gen: true },
    { t: "wahl", k: "modus", l: "Gegeben", o: [["links", "Links"], ["gemischt", "Gemischt"], ["dach", "Nur Dach"], ["geordnet", "Geordnet"]], gen: true }, { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 12, gen: true }, { t: "zahl", k: "sh", l: "Höhe der Stockwerke (mm, 0 = passend)", min: 0, max: 20, gruppe: "aussehen" }, ...AB.FRAGE_FELDER(), { t: "wuerfel" }],
  selbst: ZHAUS_SELBST,
  teil: { modus: ["links", "gemischt", "dach"] }, // Gegeben je Aufgabe (nur beim Zeichnen; „Geordnet“ ist ein Muster)
  gen: hausGen,
  render(d, c) {
    if (!d.items) hausGen(d);
    const groesste = d.eigen ? Math.max(20, ...d.items.flatMap(it => it?.eig ? [...Object.values(it.eig), ...(it.los || [])] : [])) : d.dach || 20;
    const zh = +d.sh > 0 ? Math.max(6, +d.sh) : 8, cw = Math.min((c.w - 4) / 2, Math.max(11, String(groesste).length * 3.4 + 4) * Math.max(1, zh / 8)), hw = 2 * cw, dachH = 12, gap = 8;
    const hh = dachH + d.stockwerke * zh, R = raster(d.items.length, c.w, hw, gap);
    const gy = AB.zeilenAbstand(c, d, R.zeilen, hh, gap);
    const fs = Math.min(c.size, 5.4 / PT);
    let svg = "";
    d.items.forEach((hs0, i) => {
      const W = d.eigen && hs0?.eig ? ZHAUS_SELBST.werte(d, hs0) : null, g = k => hs0.eig[k] != null;
      const hs = W ? { dach: W.d, st: Array.from({ length: d.stockwerke }, (_, k) => [W["a" + k], W["b" + k], 0]) } : hs0;
      const p = R.pos(i), ox = p.x + (R.zw - hw) / 2, oy = p.z * (hh + gy);
      const feldTxt = (key, gegeben, v, x, y, farbe0) => {
        if (W) AB.txMeta({ z: [i, key] });
        if (gegeben || (c.loes && v != null)) svg += txt(x, y, String(v), { fam: c.fam, size: fs, anchor: "mitte", farbe: gegeben ? farbe0 : L });
        else if (W) { AB.txMeta({ z: [i, key], leer: true }); svg += txt(x, y, "0", { fam: c.fam, size: fs, anchor: "mitte", farbe: "transparent" }); }
        if (W) AB.txMeta(null);
      };
      svg += S.pfad(`M${r2(ox - 2)} ${r2(oy + dachH)}L${r2(ox + cw)} ${r2(oy + 1)}L${r2(ox + hw + 2)} ${r2(oy + dachH)}Z`, { d: .4 });
      feldTxt("d", W ? g("d") : true, hs.dach, ox + cw, oy + dachH - 2.6, FARBE.tinte);
      hs.st.slice(0, d.stockwerke).forEach(([a, b, seite], k) => {
        const y = oy + dachH + k * zh;
        svg += S.rect(ox, y, cw, zh, { d: .35 }) + S.rect(ox + cw, y, cw, zh, { d: .35 });
        [a, b].forEach((v, j) => {
          const dm = AB.teilWert(d, i, "modus"), gegeben = W ? g((j ? "b" : "a") + k) : dm === "links" ? j === 0 : dm === "gemischt" ? j === seite : dm === "geordnet" ? k < 2 : false;
          feldTxt((j ? "b" : "a") + k, gegeben, v, ox + cw * j + cw / 2, y + zh * .72, FARBE.tinte);
        });
      });
    });
    return { h: R.zeilen * (hh + gy) - gy, svg, br: Array.from({ length: R.zeilen }, (_, i) => (i + 1) * (hh + gy) - gy) };
  },
});

/* ---------- Zahlenstrahl ---------- */
const STRAHL_ANW = { ablesen: "Welche Zahlen sind markiert?", eintragen: "Trage die Zahlen ein.", leer: "", mitte: "Welche Zahl liegt in der Mitte?", nachbar: "Ergänze die Nachbarzehner." };
const STRAHL_FRAGE = { ablesen: "Wie hast du die Zahlen gefunden?", eintragen: "Wie hast du die Stellen gefunden?", leer: "Was fällt dir auf?", mitte: "Wie findest du die Mitte? Erkläre.", nachbar: "Wie findest du die Nachbarzehner?" };
/* höchstens 150 Striche: mehr lässt sich nicht lesen (und „bis 1 Million“ in Einerschritten hielt den Editor an) */
function strahlMasse(d) {
  if (d.bis <= d.von) d.bis = d.von + 20 * d.schritt;
  if ((d.bis - d.von) / d.schritt <= 150) return;
  const roh = (d.bis - d.von) / 100, p = 10 ** Math.floor(Math.log10(roh));
  d.schritt = [1, 2, 5, 10].map(x => x * p).find(x => x >= roh) || roh; d.beschr = 10;
}
function strahlGen(d) {
  strahlMasse(d);
  standards(d, STRAHL_ANW, STRAHL_FRAGE, d.modus || "ablesen");
  const n = d.anzahl || 4, set = new Set();
  if (d.modus === "mitte" || d.modus === "nachbar") {
    const sch = d.schritt, sp = Math.round((d.bis - d.von) / sch), out = [];
    for (let t = 0; t < 400 && out.length < n; t++) {
      if (d.modus === "mitte") { const a = z(0, sp - 2), b = z(a + 2, sp); if ((b - a) % 2) continue; out.push([d.von + a * sch, d.von + b * sch]); }
      else { const v = d.von + z(1, sp - 1) * sch, gross = sch * d.beschr; if (v % gross === 0) continue; out.push([v, Math.floor(v / gross) * gross, Math.ceil(v / gross) * gross]); }
    }
    d.paare = out; d.marken = []; return;
  }
  if (d.folge) {
    const schritte = Math.round((d.bis - d.von) / d.schritt), k = Math.max(1, +d.folgeSchritt || 2);
    const start = z(1, Math.max(1, schritte - k * (n - 1) - 1));
    d.marken = Array.from({ length: n }, (_, i) => d.von + (start + i * k) * d.schritt).filter(v => v < d.bis);
    return;
  }
  const schritte = Math.round((d.bis - d.von) / d.schritt);
  const min = Math.max(2, Math.round(schritte / 14));
  /* zuerst Striche ohne Beschriftung; reicht das nicht, auch beschriftete (dort bleibt die Zahl weg) */
  for (let t = 0; t < 800 && set.size < n; t++) { const v = d.von + z(1, schritte - 1) * d.schritt; if ((t >= 400 || (v - d.von) % (d.beschr * d.schritt) !== 0) && [...set].every(w => Math.abs(w - v) >= min * d.schritt)) set.add(v); }
  d.marken = [...set].sort((a, b) => a - b);
}
baustein("zahlenstrahl", {
  name: "Zahlenstrahl", kat: "mathe", ic: "M3 14h18M5 11v6M9 12v4M13 11v6M17 12v4M21 14l-2-2M21 14l-2 2",
  neu: () => ({ anw: "Welche Zahlen sind markiert?", von: 0, bis: 20, schritt: 1, beschr: 5, anzahl: 4, modus: "ablesen" }),
  anw: "Welche Zahlen sind markiert?",
  f: [{ t: "zahl", k: "von", l: "Von", min: 0, max: 100000, gen: true }, { t: "zahl", k: "bis", l: "Bis", min: 1, max: 1000000, gen: true },
    { t: "zahl", k: "schritt", l: "Schritt je Strich", min: 1, max: 10000, gen: true }, { t: "zahl", k: "beschr", l: "Beschriftung (an jedem n-ten Strich)", min: 1, max: 50, gen: true },
    { t: "katwahl", k: "modus", l: "Aufgabe", o: [["Zahlen", [["ablesen", "Markierte Zahlen ablesen"], ["eintragen", "Zahlen eintragen"], ["leer", "Nur der Zahlenstrahl"]]], ["Entdecken", [["mitte", "Mitte zwischen zwei Zahlen"], ["nachbar", "Nachbarzehner/-hunderter"]]]], gen: true },
    { t: "zahl", k: "anzahl", l: "Anzahl", min: 0, max: 12, gen: true, wenn: d => d.modus !== "leer" },
    { t: "an", k: "folge", l: "In gleichen Abständen (Muster)", gen: true, wenn: d => ["ablesen", "eintragen"].includes(d.modus || "ablesen") }, { t: "zahl", k: "folgeSchritt", l: "Abstand (Striche)", min: 1, max: 50, gen: true, wenn: d => d.folge && ["ablesen", "eintragen"].includes(d.modus || "ablesen") }, { t: "wuerfel" }],
  gen: strahlGen,
  eigen: {
    felder: [{ k: "eigStrahl", l: "Zahlen am Zahlenstrahl", z: 3, modi: ["ablesen", "eintragen"], beispiel: d => [3, 8, 14, 17].map(i => d.von + i * d.schritt).filter(v => v < d.bis).join(", "), platzhalter: "z. B. 3, 8, 14" }],
    ohne: ["anzahl", "folge", "folgeSchritt"],
    hinweis: d => `Zahlen zwischen ${zahl(d.von)} und ${zahl(d.bis)}, auf einem Strich (Schritt ${zahl(d.schritt)}).`,
    apply(d) {
      const fehl = [], ok = new Set();
      for (const t of eZahlen(d.eigStrahl)) { const v = eZahl(t); if (v == null || v <= d.von || v >= d.bis || (v - d.von) % d.schritt) fehl.push(t); else ok.add(v); }
      if (ok.size) d.marken = [...ok].sort((a, b) => a - b);
      return fehl;
    },
  },
  render(d, c) {
    if (!d.marken || (d.bis - d.von) / d.schritt > 150 || d.bis <= d.von) strahlGen(d);
    const n = Math.max(1, Math.round((d.bis - d.von) / d.schritt)), x0 = 4, x1 = c.w - 6, dx = (x1 - x0) / n;
    const ab = d.modus === "ablesen", marken0 = d.marken || [];
    const gesucht = new Set(ab || d.modus === "eintragen" ? marken0 : []);   // gesuchte Zahlen nicht am Strahl verraten
    // Kästchen, die sich überlappen würden, eine Ebene höher setzen
    const ebene = []; let letzte = [-1e9, -1e9];
    marken0.forEach(v => { const xx = x0 + (v - d.von) / d.schritt * dx, bw = Math.max(9, String(v).length * 3 + 4); const e = xx - bw / 2 < letzte[0] + 1 ? 1 : 0; ebene.push(e); if (!e) letzte = [xx + bw / 2, letzte[1]]; });
    const zweiEbenen = ebene.includes(1), oben = ab ? (zweiEbenen ? 27 : 16) : 4, y = oben + 6;
    const fs = Math.min(c.size * .8, dx * d.beschr / PT / Math.max(2, String(d.bis).length) * 1.4);
    let svg = S.linie(x0 - 2, y, x1 + 4, y, { d: .45 }) + S.pfad(`M${r2(x1 + 1.5)} ${r2(y - 1.8)}L${r2(x1 + 4.2)} ${r2(y)}L${r2(x1 + 1.5)} ${r2(y + 1.8)}`, { d: .45 });
    for (let i = 0; i <= n; i++) {
      const xx = x0 + i * dx, gross = i % d.beschr === 0, mittel = d.beschr % 2 === 0 && i % (d.beschr / 2) === 0;
      svg += S.linie(xx, y - (gross ? 3 : mittel ? 2.2 : 1.4), xx, y + (gross ? 3 : mittel ? 2.2 : 1.4), { d: gross ? .4 : .25 });
      if (gross && !gesucht.has(d.von + i * d.schritt)) svg += txt(xx, y + 3 + fs * PT * 1.05, zahl(d.von + i * d.schritt), { fam: c.fam, size: fs, anchor: "mitte" });
    }
    let h = y + 4 + fs * PT * 1.3;
    const marken = d.marken || [];
    if (ab) marken.forEach((v, i) => {
      const xx = x0 + (v - d.von) / d.schritt * dx, bw = Math.max(9, String(v).length * 3 + 4);
      svg += S.pfad(`M${r2(xx)} ${r2(y - 3.2)}L${r2(xx)} ${r2(ebene[i] ? 9 : (zweiEbenen ? 20 : 9))}`, { d: .35 }) + S.pfad(`M${r2(xx - 1.2)} ${r2(y - 4.6)}L${r2(xx)} ${r2(y - 3.2)}L${r2(xx + 1.2)} ${r2(y - 4.6)}`, { d: .35 });
      const bh = 9, by = ebene[i] ? 0 : (zweiEbenen ? 11 : 0);
      svg += S.rect(xx - bw / 2, by, bw, bh, { d: .3, rx: .6, fill: "#fff" });
      if (c.loes) svg += txt(xx, by + bh * .72, zahl(v), { fam: c.fam, size: Math.min(c.size * .85, 4.6 / PT), anchor: "mitte", farbe: L });
    });
    if ((d.modus === "mitte" || d.modus === "nachbar") && d.paare) {
      const o = { fam: c.fam, size: c.size * .9, loes: c.loes, minW: 12 }, sp = 2, cw = c.w / sp, lh = c.size * PT * 2;
      d.paare.forEach((pp, i) => {
        const it = d.modus === "mitte" ? { t: `Mitte von ${zahl(pp[0])} und ${zahl(pp[1])}: {}`, l: [zahl((pp[0] + pp[1]) / 2)] } : { t: `{} < ${zahl(pp[0])} < {}`, l: [zahl(pp[1]), zahl(pp[2])] };
        svg += zeichneAufgabe(it, (i % sp) * cw, h + 2 + Math.floor(i / sp) * lh + lh * .7, o).svg;
      });
      h += 2 + Math.ceil(d.paare.length / sp) * lh;
    }
    if (d.modus === "eintragen" && marken.length) {
      const t = "Trage ein: " + marken.map(zahl).join(", ");
      svg += txt(0, h + c.size * PT, t, { fam: c.fam, size: c.size * .9 }); h += c.size * PT * 1.6;
      if (c.loes) marken.forEach(v => { const xx = x0 + (v - d.von) / d.schritt * dx; svg += S.pfad(`M${r2(xx)} ${r2(y - 7)}L${r2(xx)} ${r2(y - 1)}M${r2(xx - 1.3)} ${r2(y - 2.6)}L${r2(xx)} ${r2(y - 1)}L${r2(xx + 1.3)} ${r2(y - 2.6)}`, { farbe: L, d: .45 }) + txt(xx, y - 8, zahl(v), { fam: c.fam, size: fs, anchor: "mitte", farbe: L }); });
    }
    return { h, svg };
  },
});

/* ---------- Hundertertafel ---------- */
const TAFEL_ANW = { luecken: "Ergänze die fehlenden Zahlen.", leer: "Trage die Zahlen ein.", ausschnitt: "Ergänze die Ausschnitte aus der Hundertertafel.", reihe: "Male alle Zahlen der Reihe an.", muster: "Ergänze die fehlenden Zahlen." };
const TAFEL_FRAGE = { luecken: "Was fällt dir auf?", leer: "Was fällt dir auf?", ausschnitt: "Wie findest du die Nachbarzahlen? Erkläre.", reihe: "Welches Muster entsteht? Begründe.", muster: "Beschreibe das Muster. Wie geht es weiter?" };
function tafelGen(d) {
  const n = d.zeilen * d.spalten;
  standards(d, TAFEL_ANW, TAFEL_FRAGE, d.modus || "luecken");
  if (d.modus === "muster") {
    d.mart ||= "vielfache"; d.reihe ||= 3;
    const out = [];
    for (let i = 0; i < n; i++) { const v = d.start + i, r = Math.floor(i / d.spalten), s = i % d.spalten;
      if ((d.mart === "spalte" && s === (d.reihe || 3) - 1) || (d.mart === "diagonale" && r === s) || (d.mart === "vielfache" && v % (d.reihe || 3) === 0) || (d.mart === "treppe" && (s === r || s === r + 1))) out.push(i); }
    d.items = out; return;
  }
  if (d.modus === "ausschnitt") { d.items = Array.from({ length: d.n || 4 }, () => z(d.start + d.spalten + 1, d.start + n - d.spalten - 2)).map(v => (v - d.start) % d.spalten === 0 || (v - d.start + 1) % d.spalten === 0 ? v + (((v - d.start) % d.spalten === 0) ? 1 : -1) : v); return; }
  const k = Math.round(n * (d.luecken || 30) / 100);
  d.items = mischen([...Array(n).keys()]).slice(0, k);
}
baustein("hundertertafel", {
  name: "Hundertertafel", kat: "mathe", such: "zahlentafel tausenderbuch ausschnitt", ic: "M4 4h16v16H4zM4 9h16M4 14h16M9 4v16M14 4v16",
  neu: () => ({ anw: "Ergänze die fehlenden Zahlen.", start: 1, zeilen: 10, spalten: 10, luecken: 35, modus: "luecken", n: 4 }),
  anw: "Ergänze die fehlenden Zahlen.",
  f: [{ t: "wahl", k: "modus", l: "Art", o: [["luecken", "Lücken"], ["leer", "Leer"], ["ausschnitt", "Ausschnitte"], ["reihe", "Reihe anmalen"], ["muster", "Muster"]], gen: true },
    { t: "wahl", k: "mart", l: "Muster", o: [["vielfache", "Reihe"], ["spalte", "Spalte"], ["diagonale", "Diagonale"], ["treppe", "Treppe"]], gen: true, wenn: d => d.modus === "muster" },
    { t: "zahl", k: "reihe", l: "Reihe bzw. Spalte", min: 2, max: 10, gen: true, wenn: d => d.modus === "reihe" || (d.modus === "muster" && (d.mart === "vielfache" || d.mart === "spalte")) },
    { t: "zahl", k: "start", l: "Beginnt mit", min: 0, max: 99999, gen: true }, { t: "zahl", k: "zeilen", l: "Zeilen", min: 1, max: 20, gen: true },
    { t: "zahl", k: "spalten", l: "Spalten", min: 2, max: 10, gen: true },
    { t: "zahl", k: "luecken", l: "Lücken (%)", min: 5, max: 95, step: 5, gen: true, wenn: d => d.modus === "luecken" },
    { t: "zahl", k: "n", l: "Ausschnitte", min: 1, max: 12, gen: true, wenn: d => d.modus === "ausschnitt" }, ...AB.FRAGE_FELDER(), { t: "wuerfel", wenn: d => d.modus !== "reihe" && d.modus !== "muster" }],
  gen: tafelGen,
  eigen: {
    felder: [{ k: "eigTafel", l: "Diese Zahlen bleiben leer", z: 3, modi: ["luecken"], beispiel: "12, 23, 34, 45, 56, 67, 78, 89", platzhalter: "z. B. 12, 23, 34" },
      { k: "eigAus", l: "Ausschnitte um diese Zahlen", z: 2, modi: ["ausschnitt"], beispiel: "34, 57, 72, 88", platzhalter: "z. B. 34, 57" }],
    ohne: ["luecken", "n"],
    hinweis: d => d.modus === "ausschnitt" ? "Die Zahl steht in der Mitte des Ausschnitts, nicht am Rand der Tafel." : `Zahlen von ${zahl(d.start)} bis ${zahl(d.start + d.zeilen * d.spalten - 1)}.`,
    apply(d) {
      const fehl = [], n = d.zeilen * d.spalten, ok = [];
      for (const t of eZahlen(d.modus === "ausschnitt" ? d.eigAus : d.eigTafel)) {
        const v = eZahl(t), i = v == null ? -1 : v - d.start;
        if (d.modus === "ausschnitt") { const r = Math.floor(i / d.spalten), sp = i % d.spalten; if (i < 0 || r < 1 || r > d.zeilen - 2 || sp < 1 || sp > d.spalten - 2) fehl.push(t); else ok.push(v); }
        else if (i < 0 || i >= n) fehl.push(t); else if (!ok.includes(i)) ok.push(i);
      }
      if (ok.length) d.items = ok;
      return fehl;
    },
  },
  render(d, c) {
    if (!d.items) tafelGen(d);
    const stellen = String(d.start + d.zeilen * d.spalten).length, k = Math.min(c.w / d.spalten, Math.max(9, stellen * 3 + 3), 15);
    const fs = Math.min(c.size, k * .5 / PT * (stellen > 3 ? .8 : 1), (k - 1.4) / Math.max(.01, AB.txtBreite(zahl(d.start + d.zeilen * d.spalten), { fam: c.fam, size: 1 })));
    if (d.modus === "ausschnitt") {
      const pw = 3 * k, gap = 8, R = raster(d.items.length, c.w, pw, gap); let svg = "";
      d.items.forEach((v, i) => {
        const p = R.pos(i), ox = p.x + (R.zw - pw) / 2, oy = p.z * (pw + gap);
        [[0, -1], [-1, 0], [0, 0], [1, 0], [0, 1]].forEach(([dx, dy]) => {
          const xx = ox + (dx + 1) * k, yy = oy + (dy + 1) * k, w = v + dx + dy * d.spalten;
          svg += S.rect(xx, yy, k, k, { d: .35 });
          if (!dx && !dy) svg += txt(xx + k / 2, yy + k * .66, zahl(w), { fam: c.fam, size: fs, anchor: "mitte" });
          else if (c.loes) svg += txt(xx + k / 2, yy + k * .66, zahl(w), { fam: c.fam, size: fs, anchor: "mitte", farbe: L });
        });
      });
      return { h: R.zeilen * (pw + gap) - gap, svg, br: Array.from({ length: R.zeilen }, (_, i) => (i + 1) * (pw + gap) - gap) };
    }
    const ox = (c.w - k * d.spalten) / 2, versteckt = new Set(d.modus === "leer" ? [...Array(d.zeilen * d.spalten).keys()] : d.modus === "reihe" ? [] : d.items);
    let svg0 = "";
    if (d.modus === "reihe" && c.loes) for (let i = 0; i < d.zeilen * d.spalten; i++) if ((d.start + i) % (d.reihe || 3) === 0) svg0 += S.rect(ox + (i % d.spalten) * k + .4, Math.floor(i / d.spalten) * k + .4, k - .8, k - .8, { fill: "#fbd3cf", farbe: "none" });
    let svg = svg0;
    for (let r = 0; r < d.zeilen; r++) for (let s = 0; s < d.spalten; s++) {
      const i = r * d.spalten + s, xx = ox + s * k, yy = r * k;
      svg += S.rect(xx, yy, k, k, { d: .3 });
      if (!versteckt.has(i) || c.loes) svg += txt(xx + k / 2, yy + k * .66, zahl(d.start + i), { fam: c.fam, size: fs, anchor: "mitte", farbe: versteckt.has(i) ? L : FARBE.tinte });
    }
    if (d.spalten === 10 && d.zeilen >= 2) { svg += S.linie(ox + 5 * k, 0, ox + 5 * k, d.zeilen * k, { d: .6 }); if (d.zeilen >= 10) svg += S.linie(ox, 5 * k, ox + 10 * k, 5 * k, { d: .6 }); }
    return { h: d.zeilen * k, svg, br: Array.from({ length: d.zeilen }, (_, i) => (i + 1) * k) };
  },
});

/* ---------- Stellenwerttafel ---------- */
const STELLEN = { HZE: ["H", "Z", "E"], ZE: ["Z", "E"], THZE: ["T", "H", "Z", "E"], ZTTHZE: ["ZT", "T", "H", "Z", "E"], HTZTTHZE: ["HT", "ZT", "T", "H", "Z", "E"], MHTZTTHZE: ["M", "HT", "ZT", "T", "H", "Z", "E"] };
const STW_ANW = { zahl: "Trage die Zahlen in die Stellenwerttafel ein.", ziffern: "Schreibe die Zahlen.", punkte: "Schreibe die Zahlen.", summe: "Lege mit den Plättchen verschiedene Zahlen.", dazu: "Ein Plättchen kommt dazu. Schreibe die Zahlen.", verschieben: "Ein Plättchen wird verschoben. Schreibe die Zahlen.",
  kleer: "Schreibe auf jedes Kärtchen eine Zahl. Schneide aus.", kzahl: "Trage die Zahlen in die Stellenwerttafel ein. Schneide aus.", kziffern: "Schreibe die Zahlen. Schneide aus." };
const STW_FRAGE = { zahl: "Was fällt dir auf?", ziffern: "Was fällt dir auf?", punkte: "Was fällt dir auf?", summe: "Wie viele Zahlen gibt es? Wie weißt du, dass du alle hast?", dazu: "Wie verändert sich die Zahl? Begründe.", verschieben: "Um wie viel verändert sich die Zahl? Begründe.", kleer: "Wie hast du die Kärtchen geordnet?", kzahl: "Wie hast du die Kärtchen geordnet?", kziffern: "Wie hast du die Kärtchen geordnet?" };
/* Aufgabe als Schlüssel für Anweisung und Forscherfrage; Kärtchen haben eigene */
const stwArt = (d, m) => d.form !== "karten" ? m : stwLeer(d) ? "kleer" : m === "zahl" ? "kzahl" : m === "ziffern" || m === "punkte" ? "kziffern" : m;
function stwGen(d) {
  const st = STELLEN[d.stellen] || STELLEN.HZE, n = st.length, m = d.modus || "zahl", anz = d.n || 4;
  standards(d, STW_ANW, STW_FRAGE, stwArt(d, m));
  const ziffern = v => String(v).padStart(n, "0").split("").map(Number);
  if (m === "summe") {
    const p = Math.max(1, +d.plaettchen || 3), alle = [];
    const lege = (v, rest, stelle) => { if (stelle === 1) { alle.push(v * 10 + rest); return; } for (let k = 0; k <= rest; k++) lege(v * 10 + k, rest - k, stelle - 1); };
    lege(0, p, n);   // p ist höchstens 9, passt also immer auf eine Stelle
    d.anzahlMoeglich = alle.length;
    d.items = mischen(alle).slice(0, anz).sort((x, y) => y - x);
    return;
  }
  let pos = st.includes(d.spalte) ? n - 1 - st.indexOf(d.spalte) : 0;
  /* an einer Stelle liegen höchstens 9 Plättchen: so viele Zeilen wie 0 bis 9 */
  const reihen = Math.min(10, anz);
  if (m === "dazu") {
    const start = z(10 ** (n - 2) || 1, 10 ** n - 1); let v = start;
    const dig = ziffern(v)[n - 1 - pos]; if (dig + reihen - 1 > 9) v -= (dig + reihen - 1 - 9) * 10 ** pos;
    d.items = Array.from({ length: reihen }, (_, k) => v + k * 10 ** pos); return;
  }
  if (m === "verschieben") {
    const p0 = Math.min(pos, n - 2), p1 = p0 + 1;
    const zz = ziffern(z(10 ** (n - 2) || 1, 10 ** n - 1)); zz[n - 1 - p0] = z(reihen - 1, 9); zz[n - 1 - p1] = z(0, 10 - reihen);
    const v = Number(zz.join(""));
    d.items = Array.from({ length: reihen }, (_, k) => v + k * (10 ** p1 - 10 ** p0)); return;
  }
  d.items = Array.from({ length: anz }, () => z(10 ** (n - 1), 10 ** n - 1));
}
/* Farben je Stelle: Ziffern in der Farbe ihrer Stelle (Standard Einer grün, Zehner blau, Hunderter rot …), je Stelle änderbar */
const STW_PALETTE = [["#2e9e4f", "Grün"], ["#2d6cdf", "Blau"], ["#d23c3c", "Rot"], ["#e0a400", "Gelb"], ["#8b5cf6", "Lila"], ["#f08a24", "Orange"], ["#8a939d", "Grau"]];
const STW_STD = { E: "#2e9e4f", Z: "#2d6cdf", H: "#d23c3c", T: "#2e9e4f", ZT: "#2d6cdf", HT: "#d23c3c", M: "#2e9e4f" };
const stwFarbe = (d, x) => d.farben && d.farben !== "aus" ? (d["f" + x] || STW_STD[x]) : null;
const hell = (hex, a = .13) => { const n = parseInt(hex.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255, m = v => Math.round(255 - (255 - v) * a); return `rgb(${m(r)},${m(g)},${m(b)})`; };
const stwLeer = d => d.form === "karten" && !!d.leer && !d.eigenAn;   // eigene Zahlen gehen vor
/* Kärtchen zum Ausschneiden: je Kärtchen eine kleine Stellenwerttafel und eine Schreiblinie für die Zahl; je mehr Stellen, desto breiter */
function stwKarten(d, c, art, loesArt) {
  const st = STELLEN[d.stellen] || STELLEN.HZE, n = st.length, fb = st.map(x => stwFarbe(d, x)), leer = stwLeer(d), fs = Math.min(c.size, 5.4 / PT), o = { fam: c.fam, size: fs };
  const lt = 3, innen = 4, anzahl = leer ? d.n || 4 : d.items.length, je = Math.max(1, Math.min(n > 4 ? 2 : 3, Math.floor((c.w + lt) / (n * 10 + 2 * innen + lt))));
  const kw = Math.min(je === 1 ? 110 : 90, (c.w - (je - 1) * lt) / je), zw = (kw - 2 * innen) / n, kh = 9, rh = 15, KH = innen + kh + rh + 15, ox = (c.w - je * kw - (je - 1) * lt) / 2, br = [];
  let svg = "";
  for (let i = 0; i < anzahl; i++) {
    const x = ox + (i % je) * (kw + lt), y = Math.floor(i / je) * (KH + lt), tx = x + innen, ty = y + innen, zy = ty + kh + rh + 10.5, v = leer ? null : d.items[i];
    svg += S.rect(x, y, kw, KH, { farbe: "#777777", d: .3, strich: "2.4 1.6" });
    st.forEach((s, k) => {
      const cx = tx + k * zw;
      svg += S.rect(cx, ty, zw, kh, { fill: fb[k] ? hell(fb[k], .22) : "#eef1f4", d: .35 }) + S.rect(cx, ty + kh, zw, rh, { d: .35 }) + txt(cx + zw / 2, ty + kh * .72, s, { ...o, b: true, anchor: "mitte", farbe: fb[k] || FARBE.tinte });
    });
    const zt = "Zahl", zb = txtBreite(zt, o) + 2.5;
    svg += txt(tx, zy, zt, o) + S.linie(tx + zb, zy + .8, x + kw - innen, zy + .8, { d: .35 });
    if (v != null) {
      const da = art !== "leer" ? art : c.loes ? loesArt : null, dg = String(v).padStart(n, " "); let t = "";
      if (da) [...dg].forEach((ch, k) => {
        if (ch === " ") return;
        const cx = tx + k * zw + zw / 2, cy = ty + kh + rh / 2, farbe = art === "leer" ? L : fb[k] || FARBE.linie;
        if (da === "ziffern") t += txt(cx, cy + fs * PT * .35, ch, { ...o, anchor: "mitte", farbe });
        else for (let j = 0; j < +ch; j++) { const inZeile = Math.min(3, +ch - Math.floor(j / 3) * 3); t += S.kreis(cx + (j % 3 - (inZeile - 1) / 2) * 3, cy + (Math.floor(j / 3) - (Math.ceil(+ch / 3) - 1) / 2) * 3.6, 1.2, { fill: farbe, farbe: "none" }); }
      });
      if (d.modus === "zahl" || !d.modus || c.loes) t += txt((tx + zb + x + kw - innen) / 2, zy, zahl(v), { ...o, anchor: "mitte", farbe: d.modus === "zahl" || !d.modus ? FARBE.tinte : L });
      svg += t;
      if (!i) svg += `<rect data-bsp="1" x="${tx.toFixed(2)}" y="${(ty + kh).toFixed(2)}" width="${(kw - 2 * innen).toFixed(2)}" height="${(rh + 12).toFixed(2)}" fill="#fff" fill-opacity="0"/>`;
    }
    if (i % je === je - 1 || i === anzahl - 1) br.push(y + KH + lt);
  }
  return { h: br[br.length - 1], svg, br };
}
baustein("stellenwert", {
  name: "Stellenwerttafel", kat: "mathe", such: "stellentafel hunderter zehner einer plättchen zahlenkärtchen kärtchen ausschneiden million", ic: "M3 6h18v12H3zM3 10h18M9 6v12M15 6v12",
  neu: () => ({ anw: STW_ANW.zahl, stellen: "HZE", n: 4, modus: "zahl", plaettchen: 3, spalte: "E", frage: false, fz: 2 }),
  anw: STW_ANW.zahl,
  f: [{ t: "wahl", k: "stellen", l: "Stellen", o: [["ZE", "Z E"], ["HZE", "H Z E"], ["THZE", "T H Z E"], ["ZTTHZE", "bis ZT"], ["HTZTTHZE", "bis HT"], ["MHTZTTHZE", "bis M"]], gen: true },
    { t: "wahl", k: "form", l: "Form", o: [["tafel", "Tafel"], ["karten", "Kärtchen"]], std: "tafel", gen: true },
    { t: "an", k: "leer", l: "Leere Kärtchen", wenn: d => d.form === "karten", gen: true },
    { t: "katwahl", k: "modus", l: "Aufgabe", o: [["Übertragen", [["zahl", "Zahl gegeben: in die Tafel"], ["ziffern", "Ziffern gegeben: Zahl schreiben"], ["punkte", "Plättchen gegeben: Zahl schreiben"]]], ["Entdecken", [["summe", "Zahlen mit n Plättchen finden"], ["dazu", "Ein Plättchen dazulegen"], ["verschieben", "Ein Plättchen nach links verschieben"]]]], gen: true, wenn: d => !stwLeer(d) },
    { t: "zahl", k: "plaettchen", l: "Plättchen", min: 1, max: 9, gen: true, wenn: d => d.modus === "summe" && !stwLeer(d) },
    { t: "eigen", k: "spalte", l: "Stelle", html: d => `<div class="ab-seg" data-k="spalte" data-gen>${(STELLEN[d.stellen] || STELLEN.HZE).slice(d.modus === "verschieben" ? 1 : 0).map(x => `<button data-v="${x}" class="${(d.spalte || "E") === x ? "an" : ""}">${x}</button>`).join("")}</div>`, wenn: d => (d.modus === "dazu" || d.modus === "verschieben") && !stwLeer(d) },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 15, gen: true },
    { t: "info", wenn: d => !stwLeer(d) && (d.modus === "dazu" || d.modus === "verschieben") && d.n > 10, html: () => `<div class="ab-warn"><small>Höchstens 10 Zeilen, dann ist die Stelle voll.</small></div>` },
    { t: "wahl", k: "zahlPos", l: "Zahl", o: [["rechts", "Rechts"], ["links", "Links"]], std: "rechts", wenn: d => d.form !== "karten" },
    { t: "wahl", k: "plus", l: "Plus zwischen den Stellen", o: [["aus", "Aus"], ["erste", "Erste Zeile"], ["alle", "Alle Zeilen"]], std: "aus", wenn: d => d.form !== "karten" },
    { t: "wahl", k: "farben", l: "Farben je Stelle", o: [["aus", "Aus"], ["an", "An"]], std: "aus" },
    { t: "eigen", k: "stwFarben", l: "Farbe je Stelle", wenn: d => d.farben && d.farben !== "aus", html: d => (STELLEN[d.stellen] || STELLEN.HZE).map(x => `<div class="ab-f reihe"><label style="min-width:28px">${x}</label><div class="ab-seg ab-farbseg" data-k="f${x}">${STW_PALETTE.map(([v, n]) => `<button data-v="${v}" data-tip="${n}" class="${stwFarbe(d, x) === v ? "an" : ""}" style="--f:${v}"></button>`).join("")}</div></div>`).join("") },
    { t: "wuerfel" }],
  gen: stwGen,
  eigen: {
    felder: [{ k: "eigStw", l: "Zahlen", z: 3, modi: ["zahl", "ziffern", "punkte"], beispiel: d => ({ ZE: "47, 80, 36", HZE: "352, 407, 690", THZE: "2 418, 3 056, 7 300" }[d.stellen] || "45 213, 70 806"), platzhalter: "z. B. 352, 407" }],
    modusK: "modus", ohne: ["n"],
    hinweis: d => `Zahlen mit höchstens ${(STELLEN[d.stellen] || STELLEN.HZE).length} Stellen.`,
    apply(d) { const n = (STELLEN[d.stellen] || STELLEN.HZE).length, fehl = [], ok = []; for (const t of AB.eLesen.eZahlen(d.eigStw)) { const v = AB.eLesen.eZahl(t); if (v == null || v < 1 || v >= 10 ** n) fehl.push(t); else ok.push(v); } if (ok.length) d.items = ok; return fehl; },
  },
  render(d, c) {
    if (!d.items || d.items.some(v => v < 0)) stwGen(d);   // ältere Blätter mit negativen Zahlen neu bilden
    const st = STELLEN[d.stellen] || STELLEN.HZE, n = st.length, m = d.modus || "zahl";
    const tafel = { zahl: "leer", ziffern: "ziffern", punkte: "punkte", summe: "leer", dazu: "punkte", verschieben: "punkte" }[m] || "leer";
    const loesTafel = m === "summe" ? "punkte" : "ziffern", zahlDa = m === "zahl";
    if (d.form === "karten") {
      const k = stwKarten(d, c, tafel, loesTafel);
      if (m === "summe" && c.loes && !stwLeer(d)) { k.svg += txt(c.w / 2, k.h + 3, `Es gibt ${d.anzahlMoeglich} Zahlen mit ${d.plaettchen} Plättchen.`, { fam: c.fam, size: c.size * .75, farbe: L, anchor: "mitte" }); k.h += 5; }
      return k;
    }
    const pk = tafel === "punkte" || loesTafel === "punkte" && c.loes;
    const zw = Math.min(30, (c.w * .62) / n), zahlW = Math.min(45, c.w - n * zw), rh = pk ? 12 : 9, kh = 8;
    const W = n * zw + zahlW, ox = (c.w - W) / 2, fs = Math.min(c.size, 5.4 / PT);
    // Zahl-Spalte rechts (Standard) oder links
    const links = d.zahlPos === "links", sx = links ? ox + zahlW : ox, zx = links ? ox : ox + n * zw;
    const fb = st.map(x => stwFarbe(d, x)), Hges = kh + d.items.length * rh;
    let svg = S.rect(ox, 0, W, kh, { fill: "#eef1f4", farbe: "none" });
    fb.forEach((f, i) => { if (f) svg += S.rect(sx + i * zw, 0, zw, kh, { fill: hell(f, .22), farbe: "none" }); });
    void Hges;
    st.forEach((x, i) => { svg += txt(sx + i * zw + zw / 2, kh * .7, x, { fam: c.fam, size: fs, b: true, anchor: "mitte", farbe: fb[i] || FARBE.tinte }); });
    svg += txt(zx + zahlW / 2, kh * .7, "Zahl", { fam: c.fam, size: fs, b: true, anchor: "mitte" });
    const punkte = (cx, y, k, farbe) => { let o = ""; for (let j = 0; j < k; j++) o += S.kreis(cx - (Math.min(5, k) - 1) * 1.35 + (j % 5) * 2.7, y + rh / 2 + (k > 5 ? (j < 5 ? -1.5 : 1.5) : 0), 1.15, { fill: farbe, farbe: "none" }); return o; };
    d.items.forEach((v, r) => {
      const y = kh + r * rh, dg = String(v).padStart(n, " ").split("");
      dg.forEach((ch, i) => {
        if (ch === " ") return;
        const cx = sx + i * zw + zw / 2, art = tafel !== "leer" ? tafel : c.loes ? loesTafel : null, farbe = fb[i] || (tafel !== "leer" ? FARBE.linie : L);
        // farbige Lösungen als Lösung markieren (für „Erstes als Beispiel“)
        const lo = tafel === "leer" && fb[i] ? ' data-loes="1"' : "";
        if (art === "punkte") svg += lo ? `<g${lo}>${punkte(cx, y, +ch, farbe)}</g>` : punkte(cx, y, +ch, farbe);
        else if (art === "ziffern") svg += lo ? `<g${lo}>${txt(cx, y + rh * .7, ch, { fam: c.fam, size: fs, anchor: "mitte", farbe })}</g>` : txt(cx, y + rh * .7, ch, { fam: c.fam, size: fs, anchor: "mitte", farbe });
      });
      if (zahlDa || c.loes) {
        const t = zahl(v), grund = zahlDa ? FARBE.tinte : L;
        if (!fb.some(Boolean)) svg += txt(zx + zahlW / 2, y + rh * .68, t, { fam: c.fam, size: fs, anchor: "mitte", farbe: grund });
        else {
          // Ziffern in der Farbe ihrer Stelle (von rechts gezählt), Leerzeichen bleiben
          let x = zx + zahlW / 2 - txtBreite(t, { fam: c.fam, size: fs }) / 2, stelle = [...t].filter(ch => /\d/.test(ch)).length;
          let zs = "";
          for (const ch of t) { const w = txtBreite(ch, { fam: c.fam, size: fs }); if (/\d/.test(ch)) { stelle--; zs += txt(x, y + rh * .68, ch, { fam: c.fam, size: fs, farbe: fb[n - 1 - stelle] || grund }); } x += w; }
          svg += zahlDa ? zs : `<g data-loes="1">${zs}</g>`;
        }
      }
    });
    let H = kh + d.items.length * rh;
    // erste Zeile als Beispiel: die ganze Zeile (alle Stellen und die Zahl)
    if (d.items.length) svg += `<rect data-bsp="1" x="${ox.toFixed(2)}" y="${kh.toFixed(2)}" width="${W.toFixed(2)}" height="${rh.toFixed(2)}" fill="#fff" fill-opacity="0"/>`;
    for (let r = 0; r <= d.items.length + 1; r++) { const y = r === 0 ? 0 : kh + (r - 1) * rh; svg += S.linie(ox, y, ox + W, y, { d: r <= 1 ? .45 : .3 }); }
    svg += S.linie(ox, 0, ox, H, { d: .45 }) + S.linie(ox + W, 0, ox + W, H, { d: .45 });
    for (let i = 0; i <= n; i++) { const xx = sx + i * zw; if (Math.abs(xx - ox) > .01 && Math.abs(xx - ox - W) > .01) svg += S.linie(xx, 0, xx, H, { d: (links ? i === 0 : i === n) ? .45 : .3 }); }
    // Plus auf den Linien zwischen den Stellen: 3 + 4 + 5 – zeigt, dass die Zahl aus T + H + Z + E besteht
    if (d.plus && d.plus !== "aus") {
      const zeilen = d.plus === "erste" ? 1 : d.items.length, rp = Math.min(2.1, zw * .14);
      for (let r = 0; r < zeilen; r++) for (let i = 1; i < n; i++) {
        const x = sx + i * zw, y = kh + r * rh + rh / 2;
        svg += S.kreis(x, y, rp, { fill: "#fff", farbe: FARBE.linie, d: .3 }) + S.linie(x - rp * .55, y, x + rp * .55, y, { d: .35 }) + S.linie(x, y - rp * .55, x, y + rp * .55, { d: .35 });
      }
    }
    if (m === "summe" && c.loes) { svg += txt(ox, H + 4.5, `Es gibt ${d.anzahlMoeglich} Zahlen mit ${d.plaettchen} Plättchen.`, { fam: c.fam, size: c.size * .75, farbe: L }); H += 6; }
    return { h: H, svg, br: d.items.map((_, r) => kh + (r + 1) * rh) };
  },
});

/* ---------- Uhr ---------- */
const STUNDENWORT = ["zwölf", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf"];
const UHR_ANW = { ablesen: "Wie spät ist es?", zeichnen: "Zeichne die Zeiger ein.", spanne: "Wie lange dauert es?" };
const UHR_FRAGE = { ablesen: "Wie hast du die Uhrzeit abgelesen?", zeichnen: "Worauf musst du beim kleinen Zeiger achten?", spanne: "Wie hast du die Zeitspanne bestimmt?" };
function uhrGen(d) {
  standards(d, UHR_ANW, UHR_FRAGE, d.modus || "ablesen");
  if (d.modus === "spanne") {
    const ab = [15, 30, 45, 60, 90, 120, 20, 25, 40];
    d.items = Array.from({ length: d.n || 4 }, () => { const h = z(1, 11), m = { stunde: 0, halb: wahl([0, 30]), viertel: wahl([0, 15, 30, 45]), "5min": z(0, 11) * 5, minute: z(0, 59) }[d.genau] ?? 0; const dauer = d.genau === "stunde" ? 60 * z(1, 3) : d.genau === "halb" ? 30 * z(1, 5) : d.genau === "viertel" ? 15 * z(1, 8) : wahl(ab); return [h, m, dauer]; });
    return;
  }
  if (d.folge) {
    const ab = +d.abstand || 15, m0 = { stunde: 0, halb: wahl([0, 30]), viertel: wahl([0, 15, 30, 45]), "5min": z(0, 11) * 5, minute: z(0, 59) }[d.genau] ?? 0;
    let t = z(1, 12) * 60 + m0;
    d.items = Array.from({ length: d.n || 6 }, () => { const h = Math.floor(t / 60) % 12 || 12, m = t % 60; t += ab; return [h, m]; });
    return;
  }
  d.items = Array.from({ length: d.n || 6 }, () => {
    const h = z(1, 12);
    const m = { stunde: 0, halb: wahl([0, 30]), viertel: wahl([0, 15, 30, 45]), "5min": z(0, 11) * 5, minute: z(0, 59) }[d.genau] ?? 0;
    return [h, m];
  });
}
/* Uhrzeit in Worten, wie man sie spricht:
   volle Stunde „drei Uhr“ (aber „ein Uhr“), „fünf nach drei“, „Viertel nach drei“, „zwanzig nach drei“, „fünf vor halb vier“, „halb vier“,
   „fünf nach halb vier“, „zwanzig vor vier“, „Viertel vor vier“; minutengenau „sieben Minuten nach drei“.
   Sprechweise „halb“: 20 nach = „zehn vor halb“, 40 = „zehn nach halb“. Regional (Ost/Süd): „viertel vier“, „dreiviertel vier“. */
const ZW = ["", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf", "dreizehn", "vierzehn", "fünfzehn", "sechzehn", "siebzehn", "achtzehn", "neunzehn", "zwanzig"];
const zahlwort = n => n <= 20 ? ZW[n] : (n % 10 ? (n % 10 === 1 ? "ein" : ZW[n % 10]) + "und" : "") + ["", "", "zwanzig", "dreißig", "vierzig", "fünfzig"][Math.floor(n / 10)];
const minWort = n => n === 1 ? "eine Minute" : zahlwort(n) + " Minuten";
const zeitText = (h, m, art, o = {}) => {
  if (art === "digital") return `${h}:${String(m).padStart(2, "0")} Uhr`;
  const st = STUNDENWORT[h % 12 || 12], nx = STUNDENWORT[(h % 12) + 1];
  if (m === 0) return `${h % 12 === 1 ? "ein" : st} Uhr`;
  if (m === 30) return `halb ${nx}`;
  if (o.regional && m === 15) return `viertel ${nx}`;
  if (o.regional && m === 45) return `dreiviertel ${nx}`;
  if (m === 15) return `Viertel nach ${st}`;
  if (m === 45) return `Viertel vor ${nx}`;
  if (m % 5 === 0) {
    if (m === 25) return `fünf vor halb ${nx}`;
    if (m === 35) return `fünf nach halb ${nx}`;
    if (m === 20) return o.halb ? `zehn vor halb ${nx}` : `zwanzig nach ${st}`;
    if (m === 40) return o.halb ? `zehn nach halb ${nx}` : `zwanzig vor ${nx}`;
    return m < 30 ? `${zahlwort(m)} nach ${st}` : `${zahlwort(60 - m)} vor ${nx}`;
  }
  return m < 30 ? `${minWort(m)} nach ${st}` : `${minWort(60 - m)} vor ${nx}`;
};
const zeitSatz = (h, m, d) => `Es ist ${zeitText(h, m, d.text, { halb: d.sprech === "halb", regional: d.sprech === "regional" })}.`;
function uhrSvg(cx, cy, r, h, m, zeiger, farbe, c, farbeLang) {   // farbeLang: langer Zeiger vorgegeben, auch ohne zeiger
  let s = S.kreis(cx, cy, r, { d: .5 });
  for (let i = 0; i < 60; i++) { const a = i * Math.PI / 30, gross = i % 5 === 0; s += S.linie(cx + Math.sin(a) * r * (gross ? .84 : .91), cy - Math.cos(a) * r * (gross ? .84 : .91), cx + Math.sin(a) * r * .97, cy - Math.cos(a) * r * .97, { d: gross ? .4 : .2 }); }
  for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; s += txt(cx + Math.sin(a) * r * .68, cy - Math.cos(a) * r * .68 + r * .09, String(i), { fam: c.fam, size: r * .25 / PT, anchor: "mitte" }); }
  if (zeiger || farbeLang) {
    const am = m * Math.PI / 30, ah = ((h % 12) + m / 60) * Math.PI / 6;
    if (zeiger) s += `<line x1="${r2(cx)}" y1="${r2(cy)}" x2="${r2(cx + Math.sin(ah) * r * .5)}" y2="${r2(cy - Math.cos(ah) * r * .5)}" stroke="${farbe}" stroke-width="${r2(r * .065)}" stroke-linecap="round"/>`;
    s += `<line x1="${r2(cx)}" y1="${r2(cy)}" x2="${r2(cx + Math.sin(am) * r * .78)}" y2="${r2(cy - Math.cos(am) * r * .78)}" stroke="${farbeLang || farbe}" stroke-width="${r2(r * .04)}" stroke-linecap="round"/>`;
  }
  return s + S.kreis(cx, cy, r * .045, { fill: FARBE.linie, farbe: "none" });
}
/* eigene Einträge: Zeilen, Zahlen und Geldbeträge lesen (für „Eigene Einträge schreiben“) */
const eZeilen = t => String(t || "").split(/\n|;/).map(z => z.trim()).filter(Boolean);
const eZahlen = t => String(t || "").split(/[\n;,]+|\s{2,}/).map(z => z.trim()).filter(Boolean);
const eZahl = t => { const m = String(t).replace(/\s/g, "").replace(/\.(?=\d{3}\b)/g, "").match(/^\d+$/); return m ? +m[0] : null; };
const eCent = t => { const s = String(t).trim().toLowerCase().replace(/\s+/g, ""); let m = s.match(/^(\d+)(?:ct|cent)$/); if (m) return +m[1];
  m = s.match(/^(\d+)(?:[,.](\d{1,2}))?(?:€|euro)?$/); if (!m) return null; return +m[1] * 100 + (m[2] ? +(m[2].length === 1 ? m[2] + "0" : m[2]) : 0); };
const eZeit = t => { const m = String(t).trim().match(/^(\d{1,2})(?:[:.](\d{2}))?\s*(?:uhr)?$/i); if (!m) return null; const h = +m[1], mi = +(m[2] || 0); return h <= 24 && mi < 60 ? [h, mi] : null; };
AB.eLesen = { eZeilen, eZahlen, eZahl, eCent, eZeit };
baustein("uhr", {
  name: "Uhr", kat: "mathe", such: "uhrzeit zeit ablesen", ic: "M12 3a9 9 0 1 0 .01 0M12 7v5l3 2",
  neu: () => ({ anw: "Wie spät ist es?", n: 6, genau: "halb", modus: "ablesen", text: "wort", sprech: "", satz: true, groesse: 32 }),
  anw: "Wie spät ist es?",
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["ablesen", "Ablesen"], ["zeichnen", "Zeiger zeichnen"], ["spanne", "Zeitspanne"]], gen: true },
    { t: "wahl", k: "genau", l: "Genauigkeit", o: [["stunde", "Volle"], ["halb", "Halbe"], ["viertel", "Viertel"], ["5min", "5 Minuten"], ["minute", "Minute"]], gen: true },
    { t: "wahl", k: "text", l: "Uhrzeit als", o: [["wort", "Worte"], ["digital", "Ziffern"]], wenn: d => d.modus !== "spanne" },
    { t: "wahl", k: "sprech", l: "Sprechweise", o: [["", "zwanzig nach"], ["halb", "zehn vor halb"], ["regional", "viertel / dreiviertel"]], std: "", wenn: d => d.text !== "digital" && d.modus !== "spanne" && !["stunde", "halb"].includes(d.genau) },
    { t: "an", k: "satz", l: "Als ganzer Satz („Es ist …“)", standard: true },
    { t: "an", k: "lang", l: "Langer Zeiger ist schon da", gruppe: "hilfen", wenn: d => d.modus === "zeichnen" },
    { t: "zahl", k: "groesse", l: "Größe (mm)", min: 20, max: 80, step: 2 },
    { t: "an", k: "folge", l: "Zeitfolge (gleicher Abstand)", gen: true, wenn: d => d.modus !== "spanne" }, { t: "wahl", k: "abstand", l: "Abstand", o: [["5", "5 min"], ["15", "15 min"], ["30", "30 min"], ["60", "1 h"], ["90", "1½ h"]], std: "15", gen: true, wenn: d => d.folge && d.modus !== "spanne" },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 16, gen: true }, { t: "wuerfel" }],
  gen: uhrGen,
  eigen: {
    felder: [{ k: "eigUhr", l: "Uhrzeiten (je Zeile eine)", z: 6, modi: ["ablesen", "zeichnen"], beispiel: "7:45\n12:30\n3:15\n9:05", platzhalter: "z. B. 7:45" },
      { k: "eigSpanne", l: "Zeitspannen (je Zeile: von – bis)", z: 5, modi: ["spanne"], beispiel: "7:45 – 8:30\n9:15 – 11:00\n2:50 – 3:20", platzhalter: "z. B. 7:45 – 8:30" }],
    ohne: ["n", "genau", "folge", "abstand"],
    hinweis: d => d.modus === "spanne" ? "Je Zeile Anfang und Ende, z. B. 7:45 – 8:30." : "Je Zeile eine Uhrzeit, z. B. 7:45 oder 19.45.",
    apply(d) {
      const fehl = [], uhr = ([h, m]) => [h % 12 || 12, m];
      const it = d.modus === "spanne"
        ? eZeilen(d.eigSpanne).map(z => { const [a, b] = z.split(/\s*[–—-]\s*|\s+bis\s+/i), A = eZeit(a || ""), E = eZeit(b || ""); if (!A || !E) { fehl.push(z); return null; } let dauer = E[0] * 60 + E[1] - A[0] * 60 - A[1]; while (dauer <= 0) dauer += 720; return [...uhr(A), dauer]; })
        : eZeilen(d.eigUhr).map(z => { const A = eZeit(z); if (!A) fehl.push(z); return A && uhr(A); });
      const ok = it.filter(Boolean); if (ok.length) d.items = ok;
      return fehl;
    },
  },
  render(d, c) {
    if (!d.items) uhrGen(d);
    if (d.modus === "spanne") {
      const D = Math.min(d.groesse || 32, 30), r = D / 2, unten = 11, gap = 10, ww = 2 * D + 14, R = raster(d.items.length, c.w, ww, gap), hh = D + unten, fs = Math.min(c.size, 5.2 / PT);
      const gy = AB.zeilenAbstand(c, d, R.zeilen, hh, gap);
      let svg = "";
      d.items.forEach(([h, m, dauer], i) => {
        const p = R.pos(i), ox = p.x + (R.zw - ww) / 2, cy = p.z * (hh + gy) + r;
        const t2 = h * 60 + m + (dauer || 0), h2 = Math.floor(t2 / 60) % 12 || 12, m2 = t2 % 60;
        svg += uhrSvg(ox + r, cy, r, h, m, true, FARBE.linie, c) + uhrSvg(ox + D + 14 + r, cy, r, h2, m2, true, FARBE.linie, c);
        svg += S.pfad(`M${r2(ox + D + 2)} ${r2(cy)}L${r2(ox + D + 12)} ${r2(cy)}M${r2(ox + D + 9.5)} ${r2(cy - 2)}L${r2(ox + D + 12)} ${r2(cy)}L${r2(ox + D + 9.5)} ${r2(cy + 2)}`, { d: .45 });
        const ly = cy + r + 8, vor = d.satz !== false ? "Es dauert" : "Wie lange?", wv = txtBreite(vor, { fam: c.fam, size: fs * .9 }) + 2;
        svg += txt(ox, ly - 1.2, vor, { fam: c.fam, size: fs * .9 }) + S.linie(ox + wv, ly, ox + ww - (d.satz !== false ? 2 : 0), ly, { d: .3 }) + (d.satz !== false ? txt(ox + ww - 1.2, ly - 1.2, ".", { fam: c.fam, size: fs }) : "");
        if (c.loes) svg += txt(ox + wv + 2, ly - 1.2, dauer % 60 === 0 ? `${dauer / 60} h` : dauer > 60 ? `${Math.floor(dauer / 60)} h ${dauer % 60} min` : `${dauer} min`, { fam: c.fam, size: fs, farbe: L });
      });
      return { h: R.zeilen * (hh + gy) - gy, svg, br: Array.from({ length: R.zeilen }, (_, i) => (i + 1) * (hh + gy) - gy) };
    }
    const D = d.groesse || 32, r = D / 2, gap = 8, zeig = d.modus === "ablesen", satz0 = d.satz !== false;
    const fs = Math.min(c.size, 5.2 / PT), fsT = fs * .92, lhT = fsT * PT * 1.35, opt = { halb: d.sprech === "halb", regional: d.sprech === "regional" };
    const R0 = raster(d.items.length, c.w, Math.max(D, 40), gap), W = Math.min(R0.zw, 54);
    // Ablesen: Schreibplatz – bei 5-Minuten- und Minutenangaben in Worten zwei Zeilen, damit genug Platz zum Schreiben ist
    const nZ = zeig && d.text !== "digital" && (d.genau === "5min" || d.genau === "minute") ? 2 : 1, zAbst = 8;
    // Zeiger zeichnen: Satz unter der Uhr, einheitliche Schrift, bei Bedarf zweizeilig
    const zeilenVon = t => AB.umbrechen(t, W, { fam: c.fam, size: fsT });
    const texte = zeig ? [] : d.items.map(([h, m]) => satz0 ? zeitSatz(h, m, d) : zeitText(h, m, d.text, opt));
    const nT = zeig ? 0 : Math.min(2, Math.max(1, ...texte.map(t => zeilenVon(t).length)));
    const unten = zeig ? 11 + (nZ - 1) * zAbst : 5 + nT * lhT, hh = D + unten, R = R0;
    let svg = "";
    d.items.forEach(([h, m], i) => {
      const p = R.pos(i), cx = p.x + R.zw / 2, cy = p.z * (hh + gap) + r, x0 = cx - W / 2;
      svg += uhrSvg(cx, cy, r, h, m, zeig || c.loes, zeig ? FARBE.linie : L, c, !zeig && d.lang ? FARBE.linie : "");
      const ly = cy + r + 8;
      if (zeig) {
        const vor = satz0 ? "Es ist" : "", wv = vor ? txtBreite(vor, { fam: c.fam, size: fs }) + 1.5 : 0;
        if (vor) svg += txt(x0, ly - 1.2, vor, { fam: c.fam, size: fs });
        const segs = Array.from({ length: nZ }, (_, z) => ({ x: z ? x0 : x0 + wv, w: W - (z ? 0 : wv) - (satz0 && z === nZ - 1 ? 2.2 : 0), y: ly + z * zAbst }));
        segs.forEach(s => { svg += S.linie(s.x, s.y, s.x + s.w, s.y, { d: .3 }); });
        if (satz0) { const s = segs[nZ - 1]; svg += txt(s.x + s.w + .6, s.y - 1.2, ".", { fam: c.fam, size: fs }); }
        if (c.loes) {
          // Lösung auf die Linien verteilen, Wort für Wort
          const t = zeitText(h, m, d.text, opt), o = { fam: c.fam, size: fsT, farbe: L }, w = t.split(" ");
          let si = 0, zeile = "";
          const raus = () => { if (zeile && segs[si]) svg += txt(segs[si].x + 1.5, segs[si].y - 1.2, zeile, { ...o, size: Math.min(fsT, fsT * (segs[si].w - 2) / Math.max(1, txtBreite(zeile, o))) }); zeile = ""; si++; };
          for (const wort of w) { const neu = zeile ? zeile + " " + wort : wort; if (zeile && si < segs.length - 1 && txtBreite(neu, o) > segs[si].w - 3) { raus(); zeile = wort; } else zeile = neu; }
          raus();
        }
      } else zeilenVon(texte[i]).slice(0, 2).forEach((t, z, arr) => {
        const o = { fam: c.fam, size: fsT, anchor: "mitte" }, tw = txtBreite(t, o);
        svg += txt(cx, ly - 2 + z * lhT, t, { ...o, size: tw > W ? fsT * W / tw : fsT });
        void arr;
      });
    });
    return { h: R.zeilen * (hh + gap) - gap, svg, br: Array.from({ length: R.zeilen }, (_, i) => (i + 1) * (hh + gap) - gap) };
  },
});

/* ---------- Geld ---------- */
/* Euro-Münzen und -Scheine: Farben und Größenverhältnisse wie das echte Geld
   Münzen (Durchmesser mm): 1 ct 16,25 · 2 ct 18,75 · 5 ct 21,25 · 10 ct 19,75 · 20 ct 22,25 · 50 ct 24,25 · 1 € 23,25 · 2 € 25,75
   Scheine (Europa-Serie, mm): 5 € 120×62 · 10 € 127×67 · 20 € 133×72 · 50 € 140×77 · 100 € 147×77 · 200 € 153×77 */
const GELD = [
  [20000, "200", "s", { bild: "bilder/geld/200euro.webp", ratio: 0.508, w: 153, h: 77, f: "#f3dd99", a: "#8a5a1e", b: "#e2c46f" }],
  [10000, "100", "s", { bild: "bilder/geld/100euro.webp", ratio: 0.523, w: 147, h: 77, f: "#cfe39a", a: "#4f7a25", b: "#b4d176" }],
  [5000, "50", "s", { bild: "bilder/geld/50euro.webp", ratio: 0.562, w: 140, h: 77, f: "#f6c08d", a: "#b5571f", b: "#eea56c" }],
  [2000, "20", "s", { bild: "bilder/geld/20euro.webp", ratio: 0.537, w: 133, h: 72, f: "#bcd0ef", a: "#2f4f9a", b: "#9fb8e4" }],
  [1000, "10", "s", { bild: "bilder/geld/10euro.webp", ratio: 0.522, w: 127, h: 67, f: "#f2b6ae", a: "#a8342c", b: "#e99a91" }],
  [500, "5", "s", { bild: "bilder/geld/5euro.webp", ratio: 0.517, w: 120, h: 62, f: "#cfd6cf", a: "#56655d", b: "#b7c2b9" }],
  [200, "2", "m2", { bild: "bilder/geld/2euro.webp", d: 25.75 }], [100, "1", "m1", { bild: "bilder/geld/1euro.webp", d: 23.25 }],
  [50, "50", "g", { bild: "bilder/geld/50ct.webp", d: 24.25 }], [20, "20", "g", { bild: "bilder/geld/20ct.webp", d: 22.25, blume: true }], [10, "10", "g", { bild: "bilder/geld/10ct.webp", d: 19.75 }],
  [5, "5", "k", { bild: "bilder/geld/5ct.webp", d: 21.25 }], [2, "2", "k", { bild: "bilder/geld/2ct.webp", d: 18.75 }], [1, "1", "k", { bild: "bilder/geld/1ct.webp", d: 16.25 }],
];
function zerlege(betrag, ohne = []) {
  const out = []; let r = betrag;
  for (const g of GELD) { if (ohne.includes(g[0])) continue; while (r >= g[0]) { out.push(g); r -= g[0]; } }
  // ein Stück zur Abwechslung aufteilen
  return out;
}
const GELD_ANW = { zaehlen: "Wie viel Geld ist es?", legen: "Lege den Betrag mit möglichst wenigen Münzen und Scheinen.", verschieden: "Lege den Betrag auf verschiedene Arten.", wechsel: "Wie viel Rückgeld gibt es?" };
const GELD_FRAGE = { zaehlen: "Wie hast du gezählt?", legen: "Woran erkennst du, dass es weniger nicht geht?", verschieden: "Wie hast du verschiedene Möglichkeiten gefunden?", wechsel: "Wie hast du das Rückgeld gerechnet?" };
/* verschiedene Zerlegungen, die mit den wenigsten Stücken zuerst: immer wieder ein Stück in kleinere wechseln.
   Volle Euro werden erst dann in Cent gewechselt, wenn es sonst zu wenige Möglichkeiten gibt. */
function zerlegungen(v, anzahl) {
  const suche = cent => {
    const key = a => a.map(g => g[0]).join(), start = zerlege(v), offen = [start], da = new Set([key(start)]), out = [];
    while (offen.length && out.length < anzahl) {
      offen.sort((a, b) => a.length - b.length); const a = offen.shift(); out.push(a);
      a.forEach((g, i) => {
        if (i && a[i - 1][0] === g[0] || !cent && g[0] <= 100) return;
        const kl = zerlege(g[0], GELD.filter(x => x[0] >= g[0]).map(x => x[0])); if (!kl.length) return;
        const neu = [...a.slice(0, i), ...a.slice(i + 1), ...kl].sort((p, q) => q[0] - p[0]), k = key(neu);
        if (!da.has(k)) { da.add(k); offen.push(neu); }
      });
    }
    return out;
  };
  const euroNur = v % 100 === 0 ? suche(false) : [];
  return euroNur.length >= anzahl ? euroNur : suche(true);
}
function geldGen(d) {
  standards(d, GELD_ANW, GELD_FRAGE, d.modus || "zaehlen");
  const max = (d.max || 10) * 100;
  if (d.modus === "wechsel") {
    d.items = Array.from({ length: d.n || 4 }, () => { const schein = [500, 1000, 2000, 5000].find(s => s >= Math.min(max, 5000) / 4 && s <= Math.max(500, max)) || 1000; const zahlt = [500, 1000, 2000, 5000].filter(s => s <= Math.max(500, max)); const sc = wahl(zahlt); const preis = Math.round(z(Math.floor(sc * .3), sc - 5) / 5) * 5; void schein; return { preis: d.cent === false ? Math.max(1, Math.min(sc / 100 - 1, Math.round(preis / 100))) * 100 : preis, schein: sc }; });
    return;
  }
  d.items = Array.from({ length: d.n || 4 }, () => { let v = z(d.max > 20 ? 500 : 30, max); if (!d.cent) v = Math.max(100, Math.round(v / 100) * 100); else v = Math.round(v / 5) * 5; return v; });
}
const euro = v => v % 100 === 0 ? `${v / 100} €` : v < 100 ? `${v} ct` : `${kom(v / 100)} €`;
const MK = .8, SK = .26;   // Maßstab Münzen / Scheine
const METALL = {
  k: { f: "#d38a5f", rand: "#a65c34", hell: "#e6a983", t: "#6e3417" },         // Kupfer
  g: { f: "#e7c45e", rand: "#b88f22", hell: "#f3da8e", t: "#6b5010" },         // Nordisches Gold
  s: { f: "#d9dde1", rand: "#9aa2aa", hell: "#eef0f2", t: "#3c4248" },         // Silber (Neusilber)
};
function blume(cx, cy, r, n = 7) { // „Spanische Blume“ der 20-Cent-Münze: sieben Einkerbungen
  let p = "";
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + .82) / n) * 2 * Math.PI - Math.PI / 2, am = ((i + .91) / n) * 2 * Math.PI - Math.PI / 2, a2 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
    const P = (a, rr) => `${r2(cx + rr * Math.cos(a))} ${r2(cy + rr * Math.sin(a))}`;
    p += (i ? "L" : "M") + P(a0, r) + `A${r2(r)} ${r2(r)} 0 0 1 ` + P(a1, r) + "Q" + P(am, r * .86) + " " + P(a2, r);
  }
  return p + "Z";
}
function muenze(g, xx, y) {
  const [, wert, art, o] = g, r = o.d * MK / 2, cx = xx + r, cy = y + r;
  const aussen = art === "m2" ? METALL.s : art === "m1" ? METALL.g : art === "k" ? METALL.k : METALL.g;
  const innen = art === "m2" ? METALL.g : art === "m1" ? METALL.s : null;
  let svg = o.blume ? `<path d="${blume(cx, cy, r)}" fill="${aussen.f}" stroke="${aussen.rand}" stroke-width=".3"/>` : S.kreis(cx, cy, r, { fill: aussen.f, farbe: aussen.rand, d: .3 });
  svg += S.kreis(cx, cy, r * .86, { farbe: aussen.rand, d: .15 });
  svg += `<path d="M${r2(cx - r * .62)} ${r2(cy - r * .42)}A${r2(r * .75)} ${r2(r * .75)} 0 0 1 ${r2(cx + r * .1)} ${r2(cy - r * .74)}" fill="none" stroke="${aussen.hell}" stroke-width="${r2(r * .1)}" stroke-linecap="round"/>`;
  if (innen) svg += S.kreis(cx, cy, r * .68, { fill: innen.f, farbe: innen.rand, d: .2 });
  const tf = (innen || aussen).t;
  svg += txt(cx - r * .05, cy + r * .18, wert, { fam: "Andika", size: r * (wert.length > 1 ? .78 : .95) / PT, b: true, anchor: "mitte", farbe: tf });
  svg += txt(cx, cy + r * .58, art === "m1" || art === "m2" ? "EURO" : "CENT", { fam: "Andika", size: r * .3 / PT, b: true, anchor: "mitte", farbe: tf });
  return { w: 2 * r, h: 2 * r, svg };
}
function schein(g, xx, y) {
  const [, wert, , o] = g, w = o.w * SK, h = o.h * SK;
  let svg = S.rect(xx, y, w, h, { fill: o.f, farbe: o.a, d: .25, rx: .8 });
  svg += `<rect x="${r2(xx)}" y="${r2(y)}" width="${r2(w * .12)}" height="${r2(h)}" fill="${o.b}"/>`;
  // Bauwerk (Fenster/Tor) als Umriss rechts
  const bx = xx + w * .7, bw = w * .16, by = y + h * .3, bh = h * .58;
  svg += `<path d="M${r2(bx)} ${r2(by + bh)}V${r2(by + bw / 2)}A${r2(bw / 2)} ${r2(bw / 2)} 0 0 1 ${r2(bx + bw)} ${r2(by + bw / 2)}V${r2(by + bh)}" fill="${o.b}" stroke="${o.a}" stroke-width=".3"/>`;
  svg += `<path d="M${r2(bx + bw * .3)} ${r2(by + bh)}V${r2(by + bw * .7)}A${r2(bw * .2)} ${r2(bw * .2)} 0 0 1 ${r2(bx + bw * .7)} ${r2(by + bw * .7)}V${r2(by + bh)}" fill="none" stroke="${o.a}" stroke-width=".25"/>`;
  // EU-Flagge
  svg += `<rect x="${r2(xx + w * .15)} " y="${r2(y + h * .1)}" width="${r2(w * .1)}" height="${r2(h * .13)}" fill="#2a4a9b"/>`;
  svg += txt(xx + w * .15, y + h * .62, wert, { fam: "Andika", size: h * .42 / PT, b: true, farbe: o.a });
  svg += txt(xx + w * .15, y + h * .86, "EURO", { fam: "Andika", size: h * .15 / PT, b: true, farbe: o.a });
  svg += txt(xx + w * .95, y + h * .22, wert, { fam: "Andika", size: h * .15 / PT, b: true, farbe: o.a, anchor: "rechts" });
  return { w, h, svg };
}
/* Originalbilder (Münzen freigestellt, Scheine verkleinert – deutlich unter 75 % der Originalgröße) */
let geldSerie = "euro";   // „euro“ = Europa-Serie (Fotos), „neu“ = Entwürfe der neuen Serie (EZB, 14.12.2026)
function geldBild(g, xx, y) {
  const o = g[3];
  if (g[2] === "s" && geldSerie === "neu") { const w = o.w * SK, h = w * 9 / 16; return { w, h, svg: S.bild(`bilder/geld/neu/${g[1]}-v.webp`, xx, y, w, h) + S.rect(xx, y, w, h, { farbe: "#00000033", d: .15, rx: .3 }) }; }
  if (g[2] === "s") { const w = o.w * SK, h = w * o.ratio; return { w, h, svg: S.bild(o.bild, xx, y, w, h) + S.rect(xx, y, w, h, { farbe: "#00000033", d: .15, rx: .3 }) }; }
  const w = o.d * MK; return { w, h: w, svg: S.bild(o.bild, xx, y, w, w) };
}
const geldStueck = (g, xx, y) => g[3].bild ? geldBild(g, xx, y) : g[2] === "s" ? schein(g, xx, y) : muenze(g, xx, y);
baustein("geld", {
  name: "Geld", kat: "mathe", such: "euro cent münzen scheine", ic: "M9 8a5 5 0 1 0 .01 0M15 9a5 5 0 1 1-2 9.6",
  neu: () => ({ anw: GELD_ANW.zaehlen, n: 4, max: 10, cent: true, modus: "zaehlen", serie: "euro", arten: 3, frage: false, fz: 2 }),
  anw: GELD_ANW.zaehlen,
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["zaehlen", "Zählen"], ["legen", "Wenigste"], ["verschieden", "Verschieden"], ["wechsel", "Rückgeld"]], gen: true },
    { t: "zahl", k: "arten", l: "Möglichkeiten", min: 2, max: 4, wenn: d => d.modus === "verschieden" }, { t: "zahl", k: "max", l: "Bis … Euro", min: 1, max: 1000, gen: true },
    { t: "an", k: "cent", l: "Mit Cent", gen: true }, { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 10, gen: true },
    { t: "wahl", k: "serie", l: "Scheine", o: [["euro", "Europa-Serie"], ["neu", "Neue Serie (Entwurf)"]] }, { t: "wuerfel" }],
  gen: geldGen,
  eigen: {
    felder: [{ k: "eigGeld", l: "Beträge (je Zeile einer)", z: 5, modi: ["zaehlen", "legen", "verschieden"], beispiel: "3,45 €\n12 €\n80 ct\n7,90 €", platzhalter: "z. B. 3,45 € oder 80 ct" },
      { k: "eigWechsel", l: "Preis und bezahlt mit (je Zeile)", z: 4, modi: ["wechsel"], beispiel: "3,45 € / 5 €\n7,80 € / 10 €\n14,25 € / 20 €", platzhalter: "z. B. 3,45 € / 5 €" }],
    ohne: ["n", "max", "cent"],
    hinweis: d => d.modus === "wechsel" ? "Je Zeile Preis und Schein, z. B. 3,45 € / 5 € (Schein: 5, 10, 20, 50 €)." : "Je Zeile ein Betrag, z. B. 3,45 € oder 80 ct (bis 1000 €).",
    apply(d) {
      const fehl = [], ok = [];
      if (d.modus === "wechsel") for (const z0 of eZeilen(d.eigWechsel)) { const [a, b] = z0.split(/\s*\/\s*|\s+mit\s+/i), p = eCent(a || ""), sc = eCent(b || ""); if (p == null || ![500, 1000, 2000, 5000].includes(sc) || p <= 0 || p >= sc) fehl.push(z0); else ok.push({ preis: p, schein: sc }); }
      else for (const z0 of eZeilen(d.eigGeld)) { const v = eCent(z0); if (v == null || v <= 0 || v > 100000) fehl.push(z0); else ok.push(v); }
      if (ok.length) d.items = ok;
      return fehl;
    },
  },
  render(d, c) {
    geldSerie = d.serie === "neu" ? "neu" : "euro";
    const r = this.render0(d, c);
    if (geldSerie === "neu" && r.h > 0) {
      const q = satz("Neue Serie: Entwurf der EZB (Atelier Goppel-Toperngpong), 14.12.2026 – die Maße stehen noch nicht fest.", { w: c.w, fam: c.fam, size: c.size * .62, farbe: FARBE.grau, x0: 0, y0: r.h + 4, ohneHilfe: true });
      return { ...r, h: r.h + 4 + q.h, svg: r.svg + q.svg };
    }
    return r;
  },
  render0(d, c) {
    if (!d.items) geldGen(d);
    const fs = Math.min(c.size, 5.4 / PT), zeilenH = [];
    let svg = "", y = 0;
    if (d.modus === "wechsel") {
      d.items.forEach(it => {
        const sc = GELD.find(g => g[0] === it.schein), bild = geldStueck(sc, 0, 0), h = bild.h;
        svg += txt(0, y + h / 2 + 2, "Preis: " + euro(it.preis), { fam: c.fam, size: c.size });
        const x1 = 48; svg += txt(x1, y + h / 2 + 2, "Ich zahle mit", { fam: c.fam, size: c.size * .85 }) + geldStueck(sc, x1 + 30, y).svg;
        const x2 = x1 + 34 + bild.w; svg += txt(x2, y + h / 2 + 2, "Rückgeld:", { fam: c.fam, size: c.size * .85 }) + S.linie(x2 + 20, y + h / 2 + 2.8, c.w, y + h / 2 + 2.8, { d: .3 });
        if (c.loes) svg += txt(x2 + 22, y + h / 2 + 1.6, euro(it.schein - it.preis), { fam: c.fam, size: fs, farbe: L });
        y += h + 7; zeilenH.push(y - 7);
      });
      return { h: y - 7, svg, br: zeilenH };
    }
    if (d.modus === "verschieden") {
      d.items.forEach(v => {
        const arten = zerlegungen(v, d.arten || 3), n = Math.max(1, Math.min(d.arten || 3, arten.length)), bw = (c.w - 30 - (n - 1) * 3) / n;
        const hoehe = Math.max(22, ...arten.map(a => { let xx = 0, zy = 0, mh = 0; for (const g of a) { const m2 = geldStueck(g, 0, 0); if (xx + m2.w > bw - 4) { zy += mh + 1; xx = 0; mh = 0; } xx += m2.w + 1; mh = Math.max(mh, m2.h); } return zy + mh + 4; }));
        svg += txt(0, y + hoehe / 2 + 2, euro(v), { fam: c.fam, size: c.size, b: true });
        for (let k2 = 0; k2 < n; k2++) {
          const bx = 30 + k2 * (bw + 3); svg += S.rect(bx, y, bw, hoehe, { d: .3, rx: 1.5, strich: "1.5 1" });
          if (c.loes && arten[k2]) { let xx = 0, zy = 0, mh = 0, inner = ""; for (const g of arten[k2]) { const m2 = geldStueck(g, 0, 0); if (xx + m2.w > bw - 4) { zy += mh + 1; xx = 0; mh = 0; } inner += geldStueck(g, xx, zy).svg; xx += m2.w + 1; mh = Math.max(mh, m2.h); } svg += `<g transform="translate(${r2(bx + 2)} ${r2(y + 2)})" opacity=".85">${inner}</g>`; }
        }
        y += hoehe + 6; zeilenH.push(y - 6);
      });
      return { h: y - 6, svg, br: zeilenH };
    }
    d.items.forEach(v => {
      const stuecke = zerlege(v), legen = d.modus !== "zaehlen", x0 = legen ? 34 : 0, breite = c.w - (legen ? 36 : 46);
      // in Zeilen umbrechen, jede Zeile vertikal mittig
      const zeilen = [[]]; let xx = 0;
      for (const g of stuecke) { const m = geldStueck(g, 0, 0); if (xx + m.w > breite && xx > 0) { zeilen.push([]); xx = 0; } zeilen[zeilen.length - 1].push({ g, x: xx, m }); xx += m.w + 1.8; }
      const hoehen = zeilen.map(z => Math.max(...z.map(t => t.m.h))), maxX = Math.max(...zeilen.map(z => z.reduce((a, t) => Math.max(a, t.x + t.m.w), 0)));
      const h = hoehen.reduce((a, b) => a + b, 0) + (zeilen.length - 1) * 2;
      const bild = () => { let s2 = "", yy = 0; zeilen.forEach((z, i) => { for (const t of z) s2 += geldStueck(t.g, t.x, yy + (hoehen[i] - t.m.h) / 2).svg; yy += hoehen[i] + 2; }); return s2; };
      if (!legen) {
        const ax = Math.min(c.w - 42, maxX + 5), my = y + h / 2;
        svg += `<g transform="translate(0 ${r2(y)})">${bild()}</g>`;
        svg += txt(ax, my + 1.8, "=", { fam: c.fam, size: c.size }) + S.linie(ax + 6, my + 2.6, ax + 36, my + 2.6, { d: .3 });
        if (c.loes) svg += txt(ax + 21, my + 1.6, euro(v), { fam: c.fam, size: fs, anchor: "mitte", farbe: L });
        y += h + 6; zeilenH.push(y - 6);
      } else {
        const bh = Math.max(16, h + 5);
        svg += txt(0, y + bh / 2 + 2, euro(v), { fam: c.fam, size: c.size, b: true }) + S.rect(x0 - 3, y, c.w - x0 + 3, bh, { d: .3, rx: 1.5, strich: "1.5 1" });
        if (c.loes) svg += `<g transform="translate(${r2(x0)} ${r2(y + (bh - h) / 2)})" opacity=".8">${bild()}</g>`;
        y += bh + 6; zeilenH.push(y - 6);
      }
    });
    return { h: y - 6, svg, br: zeilenH };
  },
});

/* ---------- Zwanzigerfeld / Plättchen ---------- */
const FELD_ANW = { anzahl: "Wie viele Plättchen sind es?", malen: "Male die Plättchen.", zerlegen: "Zerlege die Zahl. Male rot und blau und schreibe die Aufgabe.", verdoppeln: "Rechne. Nutze die Verdopplung.", ergaenzen: "Wie viele fehlen bis zur vollen Reihe?" };
const FELD_FRAGE = { anzahl: "Wie hast du die Anzahl schnell gesehen?", malen: "Wie hast du gemalt, damit man die Zahl schnell sieht?", zerlegen: "Hast du alle Zerlegungen gefunden? Woran erkennst du das?", verdoppeln: "Wie hilft dir die Verdopplungsaufgabe?", ergaenzen: "Wie hast du die fehlenden Plättchen gesehen?" };
function feldGen(d) {
  const m = d.modus || "anzahl", max = d.feld === "10" ? 10 : d.feld === "100" ? 100 : 20;
  standards(d, FELD_ANW, FELD_FRAGE, m);
  if (m === "zerlegen") { const n = Math.min(max, Math.max(2, +d.zahl || 7)); d.items = Array.from({ length: Math.min(n + 1, d.n || n + 1) }, (_, a) => ({ v: n, a: d.ordnung === "zufall" ? z(0, n) : n - a })); return; }
  if (m === "verdoppeln") { d.items = Array.from({ length: d.n || 4 }, () => { const k = z(2, Math.floor(Math.min(max, 20) / 2) - (d.fast ? 1 : 0)); return { a: k, b: d.fast ? k + (Math.random() < .5 ? 1 : -1) : k }; }); return; }
  if (m === "ergaenzen") { const ziel = max === 100 ? 100 : max === 20 ? 20 : 10; d.items = Array.from({ length: d.n || 4 }, () => ({ v: z(1, ziel - 1), ziel })); return; }
  d.items = Array.from({ length: d.n || 4 }, () => ({ v: z(1, max) }));
}
baustein("zwanzigerfeld", {
  name: "Zwanzigerfeld", kat: "mathe", such: "zehnerfeld hunderterfeld plättchen mengen anzahl zerlegen verdoppeln", ic: "M3 7h18v10H3zM3 12h18M13 7v10M6 9.5h.01M9 9.5h.01",
  neu: () => ({ anw: FELD_ANW.anzahl, feld: "20", n: 4, modus: "anzahl", zahl: 7, ordnung: "geordnet", fast: false, frage: false, fz: 2 }),
  anw: FELD_ANW.anzahl,
  f: [{ t: "wahl", k: "feld", l: "Feld", o: [["10", "Zehner"], ["20", "Zwanziger"], ["100", "Hunderter"]], gen: true, wenn: d => d.modus !== "zerlegen" },
    { t: "katwahl", k: "modus", l: "Aufgabe", o: [["Anzahlen", [["anzahl", "Anzahl schreiben"], ["malen", "Plättchen malen"]]], ["Entdecken", [["zerlegen", "Zahl zerlegen (alle Zerlegungen)"], ["verdoppeln", "Verdoppeln und fast verdoppeln"], ["ergaenzen", "Ergänzen bis zur vollen Reihe"]]]], gen: true },
    { t: "zahl", k: "zahl", l: "Zahl zum Zerlegen", min: 2, max: 20, gen: true, wenn: d => d.modus === "zerlegen" },
    { t: "wahl", k: "ordnung", l: "Reihenfolge", o: [["geordnet", "Geordnet"], ["zufall", "Gemischt"]], gen: true, wenn: d => d.modus === "zerlegen" },
    { t: "an", k: "fast", l: "Fast verdoppeln (Nachbaraufgaben)", gen: true, wenn: d => d.modus === "verdoppeln" },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 21, gen: true }, { t: "wuerfel" }],
  gen: feldGen,
  eigen: {
    felder: [{ k: "eigFeld", l: "Zahlen", z: 3, modi: ["anzahl", "malen", "ergaenzen"], beispiel: d => d.feld === "10" ? "3, 7, 5, 9" : d.feld === "100" ? "34, 58, 71, 90" : "7, 12, 15, 19", platzhalter: "z. B. 7, 12, 15" },
      { k: "eigDoppel", l: "Aufgaben (je Zeile eine)", z: 4, modi: ["verdoppeln"], beispiel: "6 + 6\n6 + 7\n8 + 8\n8 + 9", platzhalter: "z. B. 6 + 7" }],
    ohne: ["n", "fast"],
    hinweis: d => d.modus === "verdoppeln" ? "Je Zeile eine Verdopplung oder Fast-Verdopplung, z. B. 6 + 6 oder 6 + 7." : `Zahlen bis ${d.feld === "10" ? 10 : d.feld === "100" ? 100 : 20}.`,
    apply(d) {
      const fehl = [], max = d.feld === "10" ? 10 : d.feld === "100" ? 100 : 20, ziel = max, ok = [];
      if (d.modus === "verdoppeln") for (const z0 of eZeilen(d.eigDoppel)) { const m = z0.replace(/\s/g, "").match(/^(\d+)\+(\d+)$/); if (!m || +m[1] + +m[2] > Math.min(max, 20) * 2 || +m[1] < 1 || +m[2] < 1 || Math.abs(+m[1] - +m[2]) > 1) fehl.push(z0); else ok.push({ a: +m[1], b: +m[2] }); }
      else for (const t of eZahlen(d.eigFeld)) { const v = eZahl(t); if (v == null || v < 1 || v > max || (d.modus === "ergaenzen" && v >= ziel)) fehl.push(t); else ok.push(d.modus === "ergaenzen" ? { v, ziel } : { v }); }
      if (ok.length) d.items = ok;
      return fehl;
    },
  },
  render(d, c) {
    if (!d.items || typeof d.items[0] !== "object") feldGen(d);
    const m = d.modus || "anzahl";
    const zl0 = d.feld === "10" ? 1 : d.feld === "20" ? 2 : 10;
    const zl = m === "verdoppeln" ? 2 : m === "zerlegen" ? Math.ceil(Math.max(...d.items.map(x => x.v)) / 10) : zl0;
    const sp = 10, k = zl > 2 ? 5 : 6.5, fw = sp * k, fh = zl * k, gap = 10, fs = Math.min(c.size, 5.4 / PT);
    const o = { fam: c.fam, size: c.size * .9, loes: c.loes, minW: 8 };
    const rechts = m === "anzahl" || m === "malen" ? 20 : 44, ww = fw + rechts, R = raster(d.items.length, c.w, ww, gap), hh = fh;
    const gy = AB.zeilenAbstand(c, d, R.zeilen, hh, gap);
    let svg = "";
    const punkt = (ox, oy, j, farbe, voll = true) => { const r = Math.floor(j / sp), s = j % sp; return S.kreis(ox + s * k + k / 2, oy + r * k + k / 2, k * .36, voll ? { fill: farbe, farbe: "none" } : { farbe: "#9aa3ad", d: .3 }); };
    d.items.forEach((it, i) => {
      const p = R.pos(i), ox = p.x + (R.zw - ww) / 2, oy = p.z * (hh + gy);
      svg += S.rect(ox, oy, fw, fh, { d: .45 });
      for (let s2 = 1; s2 < sp; s2++) svg += S.linie(ox + s2 * k, oy, ox + s2 * k, oy + fh, { d: s2 === 5 ? .6 : .25 });
      for (let r = 1; r < zl; r++) svg += S.linie(ox, oy + r * k, ox + fw, oy + r * k, { d: r === 5 ? .6 : .25 });
      const ex = ox + fw + 5, ey = oy + fh / 2 + c.size * PT * .32;
      if (m === "anzahl" || m === "malen") {
        const zeig = m === "anzahl";
        for (let j = 0; j < it.v; j++) if (zeig || c.loes) svg += punkt(ox, oy, j, zeig ? "#d8483e" : L);
        const bx = ex, by = oy + fh / 2 - 4.5;
        if (zeig) { svg += S.rect(bx, by, 14, 9, { d: .35, rx: .8 }); if (c.loes) svg += txt(bx + 7, by + 6.4, String(it.v), { fam: c.fam, size: fs, anchor: "mitte", farbe: L }); }
        else svg += txt(bx + 7, by + 6.4, String(it.v), { fam: c.fam, size: fs, anchor: "mitte", b: true });
      } else if (m === "zerlegen") {
        for (let j = 0; j < it.v; j++) svg += c.loes ? punkt(ox, oy, j, j < it.a ? "#d8483e" : "#2d6cdf") : punkt(ox, oy, j, null, false);
        svg += zeichneAufgabe({ t: `{} + {} = ${it.v}`, l: [it.a, it.v - it.a] }, ex, ey, o).svg;
      } else if (m === "verdoppeln") {
        for (let j = 0; j < it.a; j++) svg += punkt(ox, oy, j, "#d8483e");
        for (let j = 0; j < it.b; j++) svg += punkt(ox, oy, 10 + j, "#2d6cdf");
        svg += zeichneAufgabe({ t: `${it.a} + ${it.b} = {}`, l: [it.a + it.b] }, ex, ey, o).svg;
      } else if (m === "ergaenzen") {
        for (let j = 0; j < it.ziel; j++) if (j < it.v) svg += punkt(ox, oy, j, "#d8483e"); else if (c.loes) svg += punkt(ox, oy, j, "#2d6cdf");
        svg += zeichneAufgabe({ t: `${it.v} + {} = ${it.ziel}`, l: [it.ziel - it.v] }, ex, ey, o).svg;
      }
    });
    return { h: R.zeilen * (hh + gy) - gy, svg, br: Array.from({ length: R.zeilen }, (_, i) => (i + 1) * (hh + gy) - gy) };
  },
});

/* ---------- Punktefeld / Spiegeln ----------
   Schwierigkeit (nach PIKAS / Fachdidaktik Symmetrie): leicht = nur Kästchenlinien (waagerecht/senkrecht), wenige Ecken, Figur liegt an der Achse;
   mittel = auch schräge Linien; knifflig = mehr Ecken, schräge Linien in verschiedenen Steigungen, Teile, die nicht an der Achse liegen.
   Motive: echte Gegenstände als halbe Figur. Jede Figur = Liste von Linienzügen aus Punkten [q, p]:
   q = Abstand von der Achse (Kästchen), p = Zeile von oben. Bei zwei Achsen: Viertel, q und p = Abstand von den Achsen. */
const MOTIVE = {
  // leicht: nur Kästchenlinien
  burg: { name: "Burg", stufe: "leicht", z: [[[0, 1], [1, 1], [1, 0], [2, 0], [2, 1], [3, 1], [3, 0], [4, 0], [4, 8], [0, 8]], [[1, 8], [1, 6], [0, 6]]] },
  pokal: { name: "Pokal", stufe: "leicht", z: [[[0, 0], [3, 0], [3, 3], [2, 3], [2, 4], [1, 4], [1, 7], [2, 7], [2, 8], [0, 8]]] },
  tanne1: { name: "Tannenbaum", stufe: "leicht", z: [[[0, 0], [1, 0], [1, 2], [2, 2], [2, 4], [3, 4], [3, 6], [4, 6], [4, 7], [1, 7], [1, 9], [0, 9]]] },
  roboter: { name: "Roboter", stufe: "leicht", z: [[[0, 0], [2, 0], [2, 3], [1, 3], [1, 4], [4, 4], [4, 6], [5, 6], [5, 8], [4, 8], [4, 9], [3, 9], [3, 12], [1, 12], [1, 9], [0, 9]], [[1, 1], [1, 2]]] },
  // mittel: auch schräge Linien
  haus: { name: "Haus", stufe: "mittel", z: [[[0, 0], [5, 5], [4, 5], [4, 10], [0, 10]], [[1, 10], [1, 7], [0, 7]], [[2, 6], [3, 6], [3, 8], [2, 8], [2, 6]]] },
  rakete: { name: "Rakete", stufe: "mittel", z: [[[0, 0], [1, 1], [2, 3], [2, 9], [4, 11], [4, 13], [2, 12], [1, 12], [1, 13], [0, 13]], [[0, 4], [1, 4], [1, 6], [0, 6]]] },
  tanne: { name: "Tannenbaum", stufe: "mittel", z: [[[0, 0], [2, 3], [1, 3], [3, 6], [2, 6], [4, 9], [1, 9], [1, 11], [0, 11]]] },
  krone: { name: "Krone", stufe: "mittel", z: [[[0, 1], [1, 4], [2, 2], [3, 4], [4, 0], [4, 7], [0, 7]]] },
  herz: { name: "Herz", stufe: "mittel", z: [[[0, 2], [1, 1], [2, 0], [3, 0], [4, 1], [5, 3], [5, 4], [0, 9]]] },
  // knifflig: viele Ecken, verschiedene Schrägen, Teile ohne Achsenkontakt
  schmetterling: { name: "Schmetterling", stufe: "knifflig", z: [[[0, 3], [1, 3], [1, 10], [0, 11]], [[1, 4], [3, 1], [6, 1], [7, 3], [5, 6], [1, 6]], [[1, 7], [5, 7], [6, 9], [4, 11], [2, 10], [1, 8]], [[1, 3], [2, 0]]] },
  blume: { name: "Blume", stufe: "knifflig", z: [[[0, 0], [1, 1], [2, 0], [3, 2], [4, 3], [3, 4], [4, 5], [2, 6], [1, 7], [0, 6]], [[0, 7], [1, 7], [1, 13], [0, 13]], [[1, 11], [3, 9], [5, 9], [4, 11], [1, 12]]] },
  katze: { name: "Katze", stufe: "knifflig", z: [[[0, 2], [2, 2], [3, 0], [4, 3], [5, 5], [5, 8], [3, 10], [0, 10]], [[1, 5], [2, 4], [3, 5], [2, 6], [1, 5]], [[0, 7], [1, 7], [0, 8]], [[3, 7], [7, 6]], [[3, 8], [7, 9]]] },
  flugzeug: { name: "Flugzeug", stufe: "knifflig", z: [[[0, 0], [1, 1], [1, 5], [7, 8], [7, 9], [1, 8], [1, 11], [3, 13], [3, 14], [0, 14]]] },
};
// Motive für zwei Achsen (Viertel oben links, q/p = Abstand von der senkrechten/waagerechten Achse)
const MOTIVE2 = {
  kreuz: { name: "Plus", stufe: "leicht", z: [[[0, 5], [2, 5], [2, 2], [5, 2], [5, 0]]] },
  fenster: { name: "Fenster", stufe: "leicht", z: [[[0, 5], [4, 5], [4, 0]], [[0, 3], [2, 3], [2, 0]]] },
  stern4: { name: "Stern", stufe: "mittel", z: [[[0, 6], [1, 1], [6, 0]]] },
  raute: { name: "Raute", stufe: "mittel", z: [[[0, 6], [4, 0]], [[0, 3], [2, 0]]] },
  stern8: { name: "Stern mit acht Zacken", stufe: "knifflig", z: [[[0, 6], [1, 2], [4, 4], [2, 1], [6, 0]]] },
  bluete: { name: "Blüte", stufe: "knifflig", z: [[[0, 4], [1, 6], [3, 6], [3, 3], [6, 3], [6, 1], [4, 0]], [[0, 1], [1, 1], [1, 0]]] },
};
const motivListe = (zwei, stufe) => Object.entries(zwei ? MOTIVE2 : MOTIVE).filter(([, m]) => !stufe || m.stufe === stufe);
const STUFE_N = { leicht: [2, 3], mittel: [3, 5], knifflig: [5, 7] };
/* zufälliger Linienzug in der gewählten Schwierigkeit */
function zufallsZug(lang, kurz, stufe) {
  const [a, b] = STUFE_N[stufe] || STUFE_N.mittel, n = Math.min(z(a, b), Math.max(2, lang - 1));
  const ps = mischen([...Array(Math.max(1, lang - 1)).keys()].map(i => i + 1)).slice(0, n + 1).sort((x, y) => x - y);
  const extra = stufe === "knifflig" && kurz >= 6 && lang >= 5;
  // bei „knifflig“ bleibt der Linienzug näher an der Achse, damit daneben ein Teil ohne Achsenkontakt Platz hat
  const qmax = Math.max(1, extra ? Math.floor((kurz - 1) / 2) : kurz - 1);
  if (stufe === "leicht") {
    // Treppe aus Kästchenlinien: waagerecht weg von der Achse, senkrecht weiter
    const qs = ps.slice(0, -1).map(() => z(1, qmax)), pk = [[0, ps[0]]];
    qs.forEach((q, i) => { pk.push([q, ps[i]], [q, ps[i + 1]]); });
    pk.push([0, ps[ps.length - 1]]);
    return [pk];
  }
  const pk = [[0, ps[0]]];
  for (let i = 1; i < ps.length - 1; i++) pk.push([z(1, qmax), ps[i]]);
  pk.push([0, ps[ps.length - 1]]);
  const zuege = [pk];
  if (extra) {
    // zusätzlich ein oder zwei Teilfiguren, die Achse und Linienzug nicht berühren – in wechselnden Formen und Lagen
    const FORMEN = [
      [[0, 0], [2, 0], [0, 2], [0, 0]], [[0, 0], [2, 2], [0, 2], [0, 0]], [[0, 0], [3, 0], [0, 2], [0, 0]], [[0, 0], [2, 0], [1, 2], [0, 0]],
      [[0, 0], [2, 0], [2, 1], [0, 1], [0, 0]], [[0, 0], [1, 0], [1, 3], [0, 3], [0, 0]], [[0, 0], [2, 0], [2, 2], [0, 2], [0, 0]],
      [[1, 0], [2, 1], [1, 2], [0, 1], [1, 0]], [[0, 0], [2, 0], [3, 2], [1, 2], [0, 0]], [[0, 0], [1, 0], [1, 2], [2, 2], [2, 3], [0, 3], [0, 0]],
      [[0, 0], [0, 3], [2, 2], [0, 1]], [[0, 1], [1, 0], [2, 1], [1, 3], [0, 1]],
    ];
    const frei = [qmax + 2, kurz - 2], belegt = [];
    const anzahl = lang >= 10 && Math.random() < .5 ? 2 : 1;
    for (let t = 0; t < 40 && belegt.length < anzahl; t++) {
      let f = wahl(FORMEN).map(p => [...p]);
      const w = Math.max(...f.map(p => p[0])), h = Math.max(...f.map(p => p[1]));
      if (Math.random() < .5) f = f.map(([q, p]) => [w - q, p]);
      if (Math.random() < .5) f = f.map(([q, p]) => [q, h - p]);
      if (frei[1] - w < frei[0] || lang - 1 - h < 1) continue;
      const q0 = z(frei[0], frei[1] - w), p0 = z(1, lang - 1 - h);
      if (belegt.some(([a, b]) => p0 <= b + 1 && p0 + h >= a - 1)) continue;
      belegt.push([p0, p0 + h]); zuege.push(f.map(([q, p]) => [q0 + q, p0 + p]));
    }
  }
  return zuege;
}
const zuegeVon = f => !f || !f.length ? [] : Array.isArray(f[0][0]) ? f : [f];
function spiegelGen(d) {
  const hw = Math.floor(d.breite / 2), stufe = d.stufe || "mittel";
  if (!d.anw || ["Zeichne das Spiegelbild.", "Zeichne die Spiegelachse ein.", "Spiegle an beiden Achsen."].includes(d.anw)) d.anw = d.modus === "finden" && d.achse !== "zwei" ? "Zeichne die Spiegelachse ein." : d.achse === "zwei" ? "Spiegle an beiden Achsen." : "Zeichne das Spiegelbild.";
  d.motivName = "";
  if (d.achse === "keine" && d.anw === "Zeichne das Spiegelbild.") d.anw = "";   // nur Raster: nichts zu spiegeln
  if (d.achse === "keine") { d.figur = []; return; }
  // welche Hälfte (bzw. welches Viertel) ist vorgegeben: ergänzt wird auf der anderen Seite
  const sw = d.seite || "zufall";
  if (d.achse === "zwei") {
    const alle = [[1, 1], [-1, 1], [1, -1], [-1, -1]], [sx, sy] = sw === "a" ? alle[0] : sw === "b" ? wahl(alle.slice(1)) : wahl(alle);
    d.sx = sx; d.sy = sy;
  } else { d.sx = sw === "a" ? 1 : sw === "b" ? -1 : (Math.random() < .5 ? 1 : -1); d.sy = 1; }
  const zwei = d.achse === "zwei";
  if (d.figurArt === "eigen") {
    // selbst gezeichnete halbe Figur (bzw. Viertel) – sie steht auf dem Blatt auf der Seite, auf der sie gezeichnet wurde
    if (d.achse === "zwei") { d.sx = d.sy = 1; d.seite = "a"; }
    else { if (d.seite !== "b") d.seite = "a"; d.sx = d.seite === "b" ? -1 : 1; }
    const o = spiegelEdOpt(d);
    // Seite gewechselt: die gezeichnete Figur mitspiegeln, damit sie an der Achse bleibt
    if (d.eigSx && d.eigSx !== d.sx && d.achse !== "zwei") AB.figEd.liste(d, "eigLinien").forEach(e => { e.p = (e.p || []).map(([x, y]) => d.achse === "senkrecht" ? [o.w - x, y] : [x, o.h - y]); });
    d.eigSx = d.sx;
    const zs = AB.figEd.fertig(d, "eigLinien", true).map(e => e.zu ? [...e.p, e.p[0]] : e.p), li = d.sx === 1;
    d.figur = zs.map(zz => zz.map(([x, y]) => d.achse === "senkrecht" ? [li ? o.w - x : x, y] : d.achse === "waagerecht" ? [li ? o.h - y : y, x] : [o.w - x, o.h - y]));
    return;
  }
  if (d.figurArt === "motiv") {
    const liste = d.motiv && (zwei ? MOTIVE2 : MOTIVE)[d.motiv] ? [[d.motiv, (zwei ? MOTIVE2 : MOTIVE)[d.motiv]]] : motivListe(zwei, stufe);
    const [, m] = wahl(liste.length ? liste : motivListe(zwei));
    const zs = m.z, mq = Math.max(...zs.flat().map(p => p[0])), mp = Math.max(...zs.flat().map(p => p[1]));
    // Raster groß genug machen: halbe Breite > größter Abstand, Höhe > Motivhöhe
    if (zwei) { d.breite = Math.max(d.breite, 2 * (mq + 2)); d.hoehe = Math.max(d.hoehe, 2 * (mp + 2)); d.figur = zs; }
    else if (d.achse === "senkrecht") {
      d.breite = Math.max(d.breite, 2 * (mq + 2)); d.hoehe = Math.max(d.hoehe, mp + 2);
      const off = Math.floor((d.hoehe - mp) / 2); d.figur = zs.map(zz => zz.map(([q, p]) => [q, p + off]));
    } else {
      // waagerechte Achse: Motiv liegt (um 90° gedreht), Achse in der Mitte der Höhe
      d.hoehe = Math.max(d.hoehe, 2 * (mq + 2)); d.breite = Math.max(d.breite, mp + 2);
      const off = Math.floor((Math.min(d.breite, 40) - mp) / 2); d.figur = zs.map(zz => zz.map(([q, p]) => [q, mp - p + off]));
    }
    d.motivName = m.name;
    return;
  }
  if (zwei) {
    // Linienzug im Viertel oben links: von der senkrechten zur waagerechten Achse, ohne Überschneidung
    const qx = hw, qy = Math.floor(d.hoehe / 2), lo = stufe === "leicht" ? 1 : 2, hi = stufe === "knifflig" ? 4 : stufe === "leicht" ? 2 : 3;
    const n = Math.max(1, Math.min(z(lo, hi), qx - 2, qy - 2));
    const qs = mischen([...Array(Math.max(1, qx - 2)).keys()].map(i => i + 1)).slice(0, n).sort((a, b) => a - b);
    const ps = mischen([...Array(Math.max(1, qy - 2)).keys()].map(i => i + 1)).slice(0, n).sort((a, b) => b - a);
    if (stufe === "leicht") {
      // Treppe aus Kästchenlinien
      const pk = [[0, ps[0] + 1 > qy - 1 ? qy - 1 : ps[0] + 1]];
      qs.forEach((q, i) => { pk.push([q, pk[pk.length - 1][1]], [q, ps[i + 1] ?? 0]); });
      if (pk[pk.length - 1][1] !== 0) pk.push([pk[pk.length - 1][0], 0]);
      d.figur = [pk]; return;
    }
    d.figur = [[[0, Math.min(qy - 1, (ps[0] || 1) + 1)], ...qs.map((q, i) => [q, ps[i] ?? 1]), [Math.min(qx - 1, (qs[qs.length - 1] || 1) + 1), 0]]];
    return;
  }
  const lang = d.achse === "senkrecht" ? d.hoehe : d.breite, kurz = d.achse === "senkrecht" ? hw : Math.floor(d.hoehe / 2);
  d.figur = zufallsZug(lang, kurz, stufe);
}
/* Zeichenfläche für eigene Spiegelfiguren: senkrecht = linke Hälfte (Achse rechts), waagerecht = obere Hälfte (Achse unten), zwei = Viertel oben links */
const spiegelEdOpt = d => {
  const hw = Math.floor((+d.breite || 16) / 2), hh = Math.floor((+d.hoehe || 12) / 2);
  const re = d.seite === "b"; // rechte bzw. untere Hälfte
  return d.achse === "senkrecht" ? { w: hw, h: +d.hoehe || 12, offen: true, achsen: re ? { links: true } : { rechts: true }, wort: "Linie" }
    : d.achse === "waagerecht" ? { w: +d.breite || 16, h: hh, offen: true, achsen: re ? { oben: true } : { unten: true }, wort: "Linie" }
    : { w: hw, h: hh, offen: true, achsen: { rechts: true, unten: true }, wort: "Linie" };
};
baustein("punktfeld", {
  name: "Spiegeln und Zeichnen", kat: "mathe", such: "punktefeld geobrett karo symmetrie achse geometrie", ic: "M12 3v18M5 7h.01M5 12h.01M5 17h.01M8 9.5h.01M16 9.5h.01M19 7h.01M19 12h.01M19 17h.01",
  neu: () => ({ anw: "Zeichne das Spiegelbild.", art: "karo", breite: 16, hoehe: 12, achse: "senkrecht", k: 5, modus: "spiegeln", figurArt: "motiv", motiv: "", stufe: "mittel" }),
  anw: "Zeichne das Spiegelbild.",
  f: [{ t: "wahl", k: "art", l: "Raster", o: [["karo", "Karo"], ["punkte", "Punkte"]] }, { t: "wahl", k: "achse", l: "Spiegelachse", o: [["senkrecht", "Senkrecht"], ["waagerecht", "Waagerecht"], ["zwei", "Zwei Achsen"], ["keine", "Keine"]], gen: true },
    { t: "wahl", k: "modus", l: "Aufgabe", o: [["spiegeln", "Spiegelbild zeichnen"], ["finden", "Achse finden"]], gen: true, wenn: d => d.achse === "senkrecht" || d.achse === "waagerecht" },
    { t: "wahl", k: "figurArt", l: "Figur", o: [["motiv", "Gegenstand"], ["zufall", "Zufällige Linien"], ["eigen", "Eigene Figur"]], gen: true, wenn: d => d.achse !== "keine" },
    { t: "wahl", k: "seite", l: "Gezeichnet wird", o: [["a", "Links"], ["b", "Rechts"]], gen: true, wenn: d => d.achse === "senkrecht" && d.figurArt === "eigen" },
    { t: "wahl", k: "seite", l: "Gezeichnet wird", o: [["a", "Oben"], ["b", "Unten"]], gen: true, wenn: d => d.achse === "waagerecht" && d.figurArt === "eigen" },
    { t: "eigen", k: "eigLinien", l: "Halbe Figur an der Achse zeichnen", wenn: d => d.achse !== "keine" && d.figurArt === "eigen", html: d => AB.figEd.html(d, "eigLinien", spiegelEdOpt(d)) },
    { t: "katwahl", k: "motiv", l: "Gegenstand", o: d => [["Zufällig", [["", "Passend zur Schwierigkeit"]]], ...[["leicht", "Leicht (nur Kästchenlinien)"], ["mittel", "Mittel (auch schräge Linien)"], ["knifflig", "Knifflig (viele Ecken, Teile ohne Achse)"]].map(([st, n]) => [n, motivListe(d.achse === "zwei", st).map(([k, m]) => [k, m.name])])], gen: true, wenn: d => d.achse !== "keine" && d.figurArt === "motiv" },
    { t: "wahl", k: "seite", l: "Vorgegeben ist", o: [["zufall", "Abwechselnd"], ["a", "Links"], ["b", "Rechts"]], std: "zufall", gen: true, wenn: d => d.achse === "senkrecht" && d.modus !== "finden" && d.figurArt !== "eigen" },
    { t: "wahl", k: "seite", l: "Vorgegeben ist", o: [["zufall", "Abwechselnd"], ["a", "Oben"], ["b", "Unten"]], std: "zufall", gen: true, wenn: d => d.achse === "waagerecht" && d.modus !== "finden" && d.figurArt !== "eigen" },
    { t: "wahl", k: "seite", l: "Vorgegeben ist", o: [["zufall", "Abwechselnd"], ["a", "Oben links"], ["b", "Anderes Viertel"]], std: "zufall", gen: true, wenn: d => d.achse === "zwei" && d.figurArt !== "eigen" },
    { t: "zahl", k: "breite", l: "Breite (Kästchen)", min: 4, max: 40, step: 2, gen: true }, { t: "zahl", k: "hoehe", l: "Höhe (Kästchen)", min: 2, max: 40, step: 2, gen: true },
    { t: "wahl", k: "k", l: "Kästchen", o: [["5", "5 mm"], ["7", "7 mm"], ["10", "10 mm"]] }, { t: "wuerfel", wenn: d => d.achse !== "keine" }],
  gen: spiegelGen,
  aktion: AB.figEd.aktion,
  render(d, c) {
    if (!d.figur) spiegelGen(d);
    const k = +d.k || 5, bw = Math.min(d.breite, Math.floor(c.w / k)), W = bw * k, H = d.hoehe * k, ox = (c.w - W) / 2;
    let svg = "";
    if (d.art === "karo") svg += S.karo(ox, 0, W, H, k, { farbe: "#a9b6c2" });
    else for (let i = 0; i <= bw; i++) for (let j = 0; j <= d.hoehe; j++) svg += S.kreis(ox + i * k, j * k, .35, { fill: FARBE.linie, farbe: "none" });
    if (d.achse === "zwei") {
      const ax = ox + Math.floor(bw / 2) * k, ay = Math.floor(d.hoehe / 2) * k;
      svg += S.linie(ax, -2, ax, H + 2, { d: .7, farbe: "#2d6cdf" }) + S.linie(ox - 2, ay, ox + W + 2, ay, { d: .7, farbe: "#2d6cdf" });
      const zug = (sx, sy, farbe) => zuegeVon(d.figur).map(zz => S.pfad(zz.map(([q, p], i) => (i ? "L" : "M") + r2(ax + sx * q * k) + " " + r2(ay + sy * p * k)).join(""), { farbe, d: .6 })).join("");
      const vx = -(d.sx || 1), vy = -(d.sy || 1);
      svg += zug(vx, vy, FARBE.tinte);
      if (c.loes) svg += [[1, 1], [1, -1], [-1, 1], [-1, -1]].filter(([a, b]) => a !== vx || b !== vy).map(([a, b]) => zug(a, b, L)).join("");
      return { h: H, svg, sternX: d.art === "karo" ? ox + W - k / 2 : ox + W, zieh: { k: "hoehe", min: 2, max: 40, schritt: 2 * k, stufe: 2, genKleiner: true, name: "Höhe (Kästchen)" } };
    }
    if (d.achse !== "keine") {
      const ax = ox + Math.floor(bw / 2) * k, ay = Math.floor(d.hoehe / 2) * k, finden = d.modus === "finden";
      const achse = farbe => d.achse === "senkrecht" ? S.linie(ax, -2, ax, H + 2, { d: .7, farbe, strich: finden ? "2 1" : null }) : S.linie(ox - 2, ay, ox + W + 2, ay, { d: .7, farbe, strich: finden ? "2 1" : null });
      if (!finden) svg += achse("#2d6cdf"); else if (c.loes) svg += achse(L);
      const sg = finden ? 1 : (d.sx || 1), punkt = ([q, p], sp) => d.achse === "senkrecht" ? [ax + (sp ? q : -q) * sg * k, p * k] : [ox + p * k, ay + (sp ? q : -q) * sg * k];
      const zug = (sp, farbe) => zuegeVon(d.figur).map(zz => S.pfad(zz.map((pt, i) => { const [xx, yy] = punkt(pt, sp); return (i ? "L" : "M") + r2(xx) + " " + r2(yy); }).join(""), { farbe, d: .6 })).join("");
      svg += zug(false, FARBE.tinte);
      if (finden) svg += zug(true, FARBE.tinte); else if (c.loes) svg += zug(true, L);
    }
    return { h: H, svg, sternX: d.art === "karo" ? ox + W - k / 2 : ox + W, zieh: { k: "hoehe", min: 2, max: 40, schritt: 2 * k, stufe: 2, genKleiner: true, name: "Höhe (Kästchen)" } };
  },
});

/* ---------- Rechenquadrat mit Ohren (PIKAS) ----------
   Innenzahlen in zwei Spalten, alle Zeilen haben dieselbe Summe; die Ohren links und rechts sind die Spaltensummen. */
const RQ_ANW = { gleich: "Finde Rechenquadrate, bei denen beide Ohren gleich sind.", folge: "Lege die Zahlen so, dass ein Rechenquadrat mit Ohren entsteht.", gesamt: "Alle vier Innenzahlen zusammen ergeben die Zahl unter dem Quadrat. Finde Rechenquadrate.", innen: "Rechne die Ohrenzahlen aus.", teil: "Ergänze die fehlenden Zahlen.", ohren: "Finde passende Innenzahlen.", pruefen: "Ist es ein Rechenquadrat mit Ohren? Kreuze an.", entdecken: "Rechne die Ohrenzahlen aus.", leer: "Erfinde eigene Rechenquadrate mit Ohren." };
const RQ_FRAGE = { gleich: "Wann sind beide Ohren gleich? Begründe.", folge: "Wie hast du die Zahlen verteilt? Klappt das mit allen Zahlen, die aufeinander folgen?", gesamt: "Warum ist die Summe aller Innenzahlen immer gerade?", innen: "Was fällt dir bei den Ohrenzahlen auf? Begründe.", teil: "Wie hast du die fehlenden Zahlen gefunden? Beschreibe.", ohren: "Gibt es mehrere Lösungen? Warum?", pruefen: "Woran erkennst du ein Rechenquadrat mit Ohren?", entdecken: "Was passiert mit den Ohren? Begründe.", leer: "Warum sind beide Ohrenzahlen immer gerade oder beide ungerade?" };
function rqGen(d) {
  const auf = d.aufbau || "innen", zl = +d.zeilen || 2, max = +d.max || 20;
  standards(d, RQ_ANW, RQ_FRAGE, auf);
  const smax = Math.max(2, Math.floor(max / zl));
  const neu = S0 => { const Sx = S0 ?? z(Math.min(4, smax), smax); const xs = new Set(); while (xs.size < Math.min(zl, Sx - 1)) xs.add(Sx >= 4 ? z(1, Sx - 1) : z(0, Sx)); const rows = [...xs]; while (rows.length < zl) rows.push(z(0, Sx)); return { S: Sx, z: rows.map(x => [x, Sx - x]) }; };
  const alle = () => [...Array(zl * 2).keys()];
  const sichtTeil = q => {
    // eindeutig lösbar: Gleichungen = gleiche Zeilensummen, gegebene Zahlen, gegebene Ohren
    for (let t = 0; t < 400; t++) {
      const innen = mischen(alle()).slice(0, z(Math.max(1, zl * 2 - 3), zl * 2 - 1)), ohren = mischen(["o0", "o1"]).slice(0, z(0, 2));
      const gl = [];
      for (let r = 1; r < zl; r++) gl.push(alle().map(i => (Math.floor(i / 2) === 0 ? 1 : 0) - (Math.floor(i / 2) === r ? 1 : 0)));
      innen.forEach(i => gl.push(alle().map(j => +(j === i))));
      ohren.forEach(o => gl.push(alle().map(j => +(j % 2 === +o[1]))));
      if (d.zsumme) gl.push(alle().map(j => +(Math.floor(j / 2) === 0)));
      if (rang(gl) === zl * 2) return new Set([...innen.map(i => "i" + i), ...ohren, ...(d.zsumme ? ["s"] : [])]);
    }
    return new Set(alle().map(i => "i" + i));
  };
  const n = d.n || 4;
  if (auf === "entdecken") {
    const sch = +d.schritt || 1, art = zl > 2 && d.veraendern === "diagonal" ? "links" : (d.veraendern || "links");
    if (art === "tausch") {
      // Paare: Spalten getauscht (Ohren tauschen) und Zeilen getauscht (nichts ändert sich)
      d.items = [];
      while (d.items.length < Math.max(2, n)) { const q = neu(); const sp = q.z.map(r => [r[1], r[0]]), zt = [...q.z].reverse(); d.items.push({ z: q.z, sicht: new Set(alle().map(i => "i" + i)) }, { z: d.items.length % 4 === 0 ? sp : zt, sicht: new Set(alle().map(i => "i" + i)) }); }
      d.items = d.items.slice(0, Math.max(2, n + n % 2));
    } else {
      // gegensinnig: linke Spalte wächst, rechte schrumpft – die Zeilensumme bleibt gleich
      const platz = (n - 1) * sch;
      let b = neu(Math.max(2, Math.floor(smax / 2)));
      if (art === "gegen") { const S0 = Math.max(platz + 2, b.S); b = { S: S0, z: Array.from({ length: zl }, () => { const x = z(0, S0 - platz); return [x, S0 - x]; }) }; }
      d.items = Array.from({ length: n }, (_, k) => {
        const rows = b.z.map((r, ri) => art === "links" ? [r[0] + k * sch, r[1]] : art === "rechts" ? [r[0], r[1] + k * sch] : art === "gegen" ? [r[0] + k * sch, r[1] - k * sch] : ri === 0 ? [r[0] + k * sch, r[1]] : [r[0], r[1] + k * sch]);
        return { z: rows, sicht: new Set(alle().map(i => "i" + i)) };
      });
    }
  } else if (auf === "gleich") {
    // beide Ohren gleich: bei 2 Zeilen ist das genau dann so, wenn die Zahlen über Kreuz gleich sind
    d.items = Array.from({ length: n }, () => { for (let t = 0; t < 400; t++) { const q = neu(); const sp = [0, 1].map(j => q.z.reduce((a, r) => a + r[j], 0)); if (sp[0] === sp[1]) return { ...q, sicht: new Set(["o0", "o1"]) }; } const a = z(1, 5), b = z(1, 5); return { z: [[a, b], [b, a]], sicht: new Set(["o0", "o1"]) }; });
  } else if (auf === "folge") {
    // aufeinanderfolgende Zahlen (Abstand 1 oder 2): kleinste und größte Zahl in eine Zeile, usw.
    const sch = +d.schritt || 1;
    d.items = Array.from({ length: n }, () => {
      const st = z(0, Math.max(0, Math.floor(max / 2) - 2 * zl * sch)), zahlen = Array.from({ length: 2 * zl }, (_, i) => st + i * sch);
      const rows = Array.from({ length: zl }, (_, i) => Math.random() < .5 ? [zahlen[i], zahlen[2 * zl - 1 - i]] : [zahlen[2 * zl - 1 - i], zahlen[i]]);
      return { z: mischen(rows), sicht: new Set(), label: zahlen.map(zahl).join("   ") };
    });
  } else if (auf === "gesamt") {
    // Summe aller Innenzahlen = Zeilen · Zeilensumme (bei 2 Zeilen also immer gerade)
    const T = Math.max(zl * 2, Math.round((+d.gesamt || 20) / zl) * zl);
    if (zl === 3 && d.frageText === RQ_FRAGE.gesamt) d.frageText = "Warum lässt sich die Summe aller Innenzahlen immer durch 3 teilen?";
    d.items = Array.from({ length: n }, () => ({ ...neu(T / zl), sicht: new Set(), label: "zusammen " + zahl(T) }));
  } else d.items = Array.from({ length: n }, (_, k) => {
    const q = neu();
    if (auf === "innen") q.sicht = new Set(alle().map(i => "i" + i));
    else if (auf === "teil") q.sicht = sichtTeil(q);
    else if (auf === "ohren") q.sicht = new Set(["o0", "o1", ...(d.zsumme ? ["s"] : [])]);
    else if (auf === "leer") q.sicht = new Set();
    else if (auf === "pruefen") {
      q.sicht = new Set([...alle().map(i => "i" + i), "o0", "o1"]);
      if (k % 2 === 1 || Math.random() < .3) { const r = z(0, zl - 1), c = z(0, 1), dd = [-3, -2, -1, 1, 2, 3].filter(x => q.z[r][c] + x >= 0)[z(0, 4)] || 1; q.fehler = { r, c, alt: q.z[r][c] }; q.z[r][c] += dd; q.falsch = true; }
    }
    return q;
  });
  d.items.forEach(q => { q.sicht = [...q.sicht]; });
}
/* Selbst eintragen: Unbekannte sind die Innenzahlen (Zeile r, Spalte j → r·2+j); alle Zeilen haben dieselbe Summe,
   Ohren = Spaltensummen, drittes Ohr = Zeilensumme */
const RQ_SELBST = AB.linSelbst({
  anw: "Ergänze die fehlenden Zahlen.", wort: ["Quadrat", "Quadrate"], aus: ["aufbau", "veraendern", "schritt", "gesamt"], lo: 0,
  sig: d => "q" + (+d.zeilen || 2) + (d.zsumme ? "s" : ""), vars: d => 2 * (+d.zeilen || 2),
  zellen: d => {
    const zl = +d.zeilen || 2, n = 2 * zl, e = i => Array.from({ length: n }, (_, j) => +(j === i)), Z = {};
    for (let i = 0; i < n; i++) Z["i" + i] = e(i);
    Z.o0 = Array.from({ length: n }, (_, j) => +(j % 2 === 0)); Z.o1 = Array.from({ length: n }, (_, j) => +(j % 2 === 1));
    if (d.zsumme) Z.s = Array.from({ length: n }, (_, j) => +(j < 2));
    return Z;
  },
  regeln: d => { const zl = +d.zeilen || 2, n = 2 * zl; return Array.from({ length: zl - 1 }, (_, r) => [Array.from({ length: n }, (_, j) => (j < 2 ? 1 : 0) - (Math.floor(j / 2) === r + 1 ? 1 : 0)), 0]); },
  hi: d => Math.max(3, Math.floor((+d.max || 20) / (+d.zeilen || 2))),
});
baustein("rechenquadrat", {
  name: "Rechenquadrat mit Ohren", kat: "mathe", such: "rechenquadrate ohren zeilensumme spaltensumme pikas", ic: "M8 5h8v14H8zM8 12h8M12 5v14M8 12a3 3.5 0 1 1 0-.01M16 12a3 3.5 0 1 0 0-.01",
  neu: () => ({ anw: RQ_ANW.innen, aufbau: "innen", zeilen: 2, max: 20, n: 3, zsumme: false, veraendern: "links", schritt: "1", frage: false, fz: 2 }),
  anw: RQ_ANW.innen,
  f: [{ t: "selbst" }, { t: "katwahl", k: "aufbau", l: "Aufgabe", o: [["Aufgabentypen", [["innen", "Ohren ausrechnen"], ["teil", "Fehlende Zahlen ergänzen"], ["ohren", "Innenzahlen zu den Ohren finden"], ["pruefen", "Prüfen: ja oder nein?"], ["entdecken", "Operativ verändern"], ["leer", "Selbst erfinden"]]], ["Forschen", [["gleich", "Beide Ohren gleich"], ["folge", "Aufeinanderfolgende Zahlen legen"], ["gesamt", "Summe aller Innenzahlen gegeben"]]]], gen: true },
    { t: "zahl", k: "gesamt", l: "Summe aller Innenzahlen (gerade)", min: 4, max: 10000, step: 2, gen: true, wenn: d => d.aufbau === "gesamt" },
    { t: "wahl", k: "zeilen", l: "Zahlen je Spalte", o: [["2", "2"], ["3", "3"]], gen: true },
    { t: "zahl", k: "max", l: "Ohrenzahlen bis", min: 4, max: 100000, gen: true },
    { t: "an", k: "zsumme", l: "Drittes Ohr: Zeilensumme", gen: true },
    { t: "wahl", k: "veraendern", l: "Was verändert sich?", o: [["links", "Linke Spalte wächst"], ["rechts", "Rechte Spalte wächst"], ["diagonal", "Diagonal wachsen"], ["gegen", "Links wächst, rechts schrumpft"], ["tausch", "Spalten oder Zeilen tauschen"]], gen: true, wenn: d => d.aufbau === "entdecken" },
    { t: "wahl", k: "schritt", l: "Um wie viel?", o: [["1", "1"], ["2", "2"], ["5", "5"], ["10", "10"]], gen: true, wenn: d => d.aufbau === "entdecken" || d.aufbau === "folge" },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 12, gen: true }, ...AB.FRAGE_FELDER(), { t: "wuerfel" }],
  selbst: RQ_SELBST,
  gen: rqGen,
  render(d, c) {
    if (!d.items) rqGen(d);
    const qs = d.items.map(q0 => { if (!(d.eigen && q0?.eig)) return q0; const W = RQ_SELBST.werte(d, q0), zl0 = +d.zeilen || 2; return { z: Array.from({ length: zl0 }, (_, r) => [W["i" + 2 * r], W["i" + (2 * r + 1)]]), sicht: Object.keys(q0.eig), W }; });
    const zl = qs[0]?.z.length || 2, stellen = String(d.max || 20).length;
    const maxOhr = Math.max(...qs.flatMap(q => q.W ? [q.W.o0 ?? 0, q.W.o1 ?? 0, ...Object.values(q.W).map(v => v ?? 0)] : [0, 1].map(j => q.z.reduce((a, rr) => a + rr[j], 0))), 1);
    let k = Math.max(11, stellen * 3.2 + 4); const fs = Math.min(c.size, 11 * .5 / PT);
    // Ohren: Halbkreise, deren gerade Seite an der Quadratseite liegt (bei 3 Zeilen etwas größer)
    const zw = txtBreite(String(maxOhr), { fam: c.fam, size: fs }), noetig = (zw / 2 + 1.4) / .44;
    // Ohr nie höher als das Quadrat: lieber die Kästchen etwas größer machen
    k = Math.max(k, noetig * 2 / zl / .92);
    const r0 = Math.min(zl * k / 2 * .92, Math.max(k * .8, noetig, zl > 2 ? k * 1.2 : 0)), rz = Math.max(k * .62, (zw / 2 + 1.2) / .5);
    const pruefen = !d.eigen && d.aufbau === "pruefen", oben = d.zsumme ? rz + 1 : 0, pruefH = pruefen ? 9 : qs.some(q => q.label) ? 8 : 0;
    const ww = 2 * k + 2 * r0 + 2, hh = oben + zl * k + pruefH, gap = 9, R = raster(d.items.length, c.w, ww, gap);
    const gy = AB.zeilenAbstand(c, d, R.zeilen, hh, gap);
    let svg = "";
    qs.forEach((q, i) => {
      const W = q.W, p = R.pos(i), ox = p.x + (R.zw - ww) / 2 + r0 + 1, oy = p.z * (hh + gy) + oben, my = oy + zl * k / 2;
      const zeige = (key, v, cx, cy) => {
        const g = q.sicht.includes(key); if (W) AB.txMeta({ z: [i, key] });
        if (g || (c.loes && (W || d.aufbau !== "leer") && v != null && !Number.isNaN(v))) svg += txt(cx, cy + fs * PT * .35, zahl(v), { fam: c.fam, size: fs, anchor: "mitte", farbe: g ? FARBE.tinte : L });
        else if (W) { AB.txMeta({ z: [i, key], leer: true }); svg += txt(cx, cy + fs * PT * .35, "0", { fam: c.fam, size: fs, anchor: "mitte", farbe: "transparent" }); }
        if (W) AB.txMeta(null);
      };
      const halb = (dpath) => { svg += `<path d="${dpath}" fill="#fff" stroke="${FARBE.linie}" stroke-width=".4" stroke-linejoin="round"/>`; };
      const sp = W ? [W.o0, W.o1] : [0, 1].map(j => q.z.reduce((a, rr) => a + rr[j], 0));
      halb(`M${r2(ox)} ${r2(my - r0)}A${r2(r0)} ${r2(r0)} 0 0 0 ${r2(ox)} ${r2(my + r0)}Z`);
      halb(`M${r2(ox + 2 * k)} ${r2(my - r0)}A${r2(r0)} ${r2(r0)} 0 0 1 ${r2(ox + 2 * k)} ${r2(my + r0)}Z`);
      zeige("o0", sp[0], ox - r0 * .44, my); zeige("o1", sp[1], ox + 2 * k + r0 * .44, my);
      if (d.zsumme) { halb(`M${r2(ox + k - rz)} ${r2(oy)}A${r2(rz)} ${r2(rz)} 0 0 1 ${r2(ox + k + rz)} ${r2(oy)}Z`); zeige("s", W ? W.s : q.z[0][0] + q.z[0][1], ox + k, oy - rz * .42); }
      svg += S.rect(ox, oy, 2 * k, zl * k, { d: .45, fill: "#fff" }) + S.linie(ox + k, oy, ox + k, oy + zl * k, { d: .35 });
      for (let r = 1; r < zl; r++) svg += S.linie(ox, oy + r * k, ox + 2 * k, oy + r * k, { d: .35 });
      q.z.forEach((row, r) => row.forEach((v, j) => zeige("i" + (r * 2 + j), v, ox + j * k + k / 2, oy + r * k + k / 2)));
      // Berichtigung (Lösung): falsche Innenzahl und das passende Ohr durchstreichen, richtige Zahl rot daneben
      if (c.loes && pruefen && q.fehler) {
        const { r, c: sc, alt } = q.fehler, falschV = q.z[r][sc], neuOhr = sp[sc] - falschV + alt;
        const streiche = (cx, cy, v, neu, links) => {
          const w = txtBreite(zahl(v), { fam: c.fam, size: fs }) / 2 + .8, h = fs * PT * .45;
          svg += S.linie(cx - w, cy + h, cx + w, cy - h, { farbe: L, d: .45 });
          svg += txt(links ? cx - w - .3 : cx + w + .3, cy - h - .4, zahl(neu), { fam: c.fam, size: fs * .78, anchor: links ? "rechts" : "links", farbe: L });
        };
        streiche(ox + sc * k + k / 2 - k * .12, oy + r * k + k / 2, falschV, alt);
        streiche(sc ? ox + 2 * k + r0 * .44 : ox - r0 * .44, my, sp[sc], neuOhr, !sc);
      }
      if (i === 0 && d.erkl === "element" && AB.erklEl) svg += AB.erklEl("rechenquadrat", { ox, oy, k, r0, my, zl, fam: c.fam });
      if (q.label) svg += txt(ox + k, oy + zl * k + 6, q.label, { fam: c.fam, size: c.size * .8, anchor: "mitte", farbe: FARBE.tinte });
      if (pruefen) {
        const y = oy + zl * k + 6.5, f = c.size * .75;
        [["ja", false], ["nein", true]].forEach(([t, falsch], j) => {
          const x0 = ox + j * k * 1.05 - (j ? 0 : 2);
          svg += S.rect(x0, y - 3.2, 3.6, 3.6, { d: .3, rx: .4 }) + txt(x0 + 4.8, y, t, { fam: c.fam, size: f });
          if (c.loes && !!q.falsch === falsch) svg += S.pfad(`M${r2(x0 + .5)} ${r2(y - 2.7)}l2.6 2.6M${r2(x0 + 3.1)} ${r2(y - 2.7)}l-2.6 2.6`, { farbe: L, d: .5 });
        });
      }
    });
    return { h: R.zeilen * (hh + gy) - gy, svg, br: Array.from({ length: R.zeilen }, (_, i) => (i + 1) * (hh + gy) - gy) };
  },
});

/* ---------- Rechentabelle ---------- */
// Oben und links haben eigene Zahlenräume: bei Mal z. B. oben große Zahlen, links das kleine Einmaleins
function tabGen(d) {
  if (d.maxL == null) d.maxL = d.op === "·" ? 10 : d.max || 10;
  const mo = d.max || 10, ml = d.maxL || 10, ns = d.spalten || 4, nz = d.zeilen || 4;
  const reihe = (n, m) => { const a = z(1, Math.max(1, m - n + 1)); return Array.from({ length: n }, (_, i) => a + i); };
  const verschieden = (n, m) => { const s = new Set(), lo = m > 100 ? Math.ceil(m / 10) : 1; let v = 0; while (s.size < Math.min(n, m - lo + 1) && v++ < 999) s.add(z(lo, m)); return [...s]; };
  d.oben = d.geordnet ? reihe(ns, mo) : verschieden(ns, mo);
  d.links = d.geordnet ? reihe(nz, ml) : verschieden(nz, ml);
}
/* Selbst eintragen: Felder o0… (oben), l0… (links), c{Zeile}_{Spalte}; Plus linear, Mal über Teilungsregeln */
const tabMasse = d => [+d.spalten || 4, +d.zeilen || 4];
const tabVerschieden = a => new Set(a).size === a.length; // Randzahlen oben bzw. links nie doppelt
const tabFelder = d => { const [sp, zl] = tabMasse(d), f = Array.from({ length: sp }, (_, i) => "o" + i); for (let j = 0; j < zl; j++) { f.push("l" + j); for (let i = 0; i < sp; i++) f.push(`c${j}_${i}`); } return f; };
const TAB_PLUS = AB.linSelbst({
  wort: ["Tabelle", "Tabellen"], sig: d => "t+" + tabMasse(d).join("x"), vars: d => tabMasse(d)[0] + tabMasse(d)[1],
  zellen: d => { const [sp, zl] = tabMasse(d), n = sp + zl, e = i => Array.from({ length: n }, (_, j) => +(j === i)), Z = {};
    for (let i = 0; i < sp; i++) Z["o" + i] = e(i); for (let j = 0; j < zl; j++) { Z["l" + j] = e(sp + j); for (let i = 0; i < sp; i++) Z[`c${j}_${i}`] = e(i).map((x, k) => x + e(sp + j)[k]); } return Z; },
  felder: tabFelder, hi: d => Math.max(3, Math.min(+d.max || 10, +d.maxL || 10)),
  ok: (d, u) => { const [sp] = tabMasse(d); return tabVerschieden(u.slice(0, sp)) && tabVerschieden(u.slice(sp)); },
});
const tabMalRegeln = d => { const [sp, zl] = tabMasse(d), R = []; for (let j = 0; j < zl; j++) for (let i = 0; i < sp; i++) { const l = "l" + j, o = "o" + i, c = `c${j}_${i}`;
  R.push(w => w[l] != null && w[o] != null ? [[c, w[l] * w[o]]] : w[c] != null && w[l] > 0 && w[c] % w[l] === 0 ? [[o, w[c] / w[l]]] : w[c] != null && w[o] > 0 && w[c] % w[o] === 0 ? [[l, w[c] / w[o]]] : null); } return R; };
const TAB_MAL = {
  sig: d => "t·" + tabMasse(d).join("x"),
  fertig: (d, it) => !!it.zus,
  loesen(d, it, opt = {}) {
    if (opt.pref && it.zus) { const E = AB.propagiere(tabMalRegeln(d), { ...(it.vl || {}), ...it.eig, ...it.zus }); if (!E.konflikt && tabFelder(d).every(k => E.werte[k] != null)) return true; }
    const [sp, zl] = tabMasse(d), frei = [...Array.from({ length: sp }, (_, i) => "o" + i), ...Array.from({ length: zl }, (_, j) => "l" + j)], alle = tabFelder(d);
    const hi = Math.max(2, Math.min(+d.max || 10, +d.maxL || 10)), rand = w => tabVerschieden(Array.from({ length: sp }, (_, i) => w["o" + i])) && tabVerschieden(Array.from({ length: zl }, (_, j) => w["l" + j]));
    const ex = AB.ergaenzeZufall(tabMalRegeln(d), { ...(it.vl || {}), ...it.eig }, frei, 1, Math.max(hi, sp, zl), alle, rand) || AB.ergaenzeZufall(tabMalRegeln(d), { ...(it.vl || {}), ...it.eig }, frei, 1, Math.max(hi, sp, zl), alle);
    if (ex) { it.zus = ex; return true; } delete it.zus; return false;
  },
  pruefe: (d, it, eig) => AB.propagiere(tabMalRegeln(d), eig).konflikt != null ? "widerspruch" : "",
  werte: (d, it) => AB.propagiere(tabMalRegeln(d), { ...(it.vl || {}), ...it.eig, ...(it.zus || {}) }).werte,
  alle(d, it) { const [sp, zl] = tabMasse(d), e = { ...(it.vl || {}), ...it.eig }, C = Math.min(100, Math.max(+d.max || 10, +d.maxL || 10, ...Object.values(e).map(Number)));
    return AB.propAlle(tabMalRegeln(d), e, [...Array.from({ length: sp }, (_, i) => "o" + i), ...Array.from({ length: zl }, (_, j) => "l" + j)], 1, C + 1, tabFelder(d), w => tabFelder(d).every(k => w[k] >= 1)); },
  setze(it, x) { it.zus = x; },
};
const tabS = d => d.op === "·" ? TAB_MAL : TAB_PLUS, tabSig = d => "t" + (d.op === "·" ? "·" : "+") + tabMasse(d).join("x");
function tabSelbstRender(d, c) {
  const it = d.items[0], W = TAB_SELBST.werte(d, it), [spN, zlN] = tabMasse(d), sp = spN + 1, zl = zlN + 1;
  const alle = Object.values(W).filter(v => v != null), breit = Math.max(2, ...alle.map(v => zahl(v).length), String(d.max || 10).length);
  const k = Math.min(Math.max(14, breit * 2.6 + 6), (c.w - 14) / sp), k0 = k;
  const fs = Math.min(c.size, (k - 3) / (breit * .55) / PT), h = Math.max(9, fs * PT * 2), Wd = k0 + spN * k, ox = (c.w - Wd) / 2;
  const xm = i => ox + k0 + (i + .5) * k, ym = j => j * h + h / 2 + fs * PT * .35;
  let svg = S.rect(ox, 0, Wd, h, { fill: "#eef1f4", farbe: "none" }) + S.rect(ox, 0, k0, zl * h, { fill: "#eef1f4", farbe: "none" });
  svg += txt(ox + k0 / 2, ym(0), d.op, { fam: c.fam, size: fs * 1.1, b: true, anchor: "mitte" });
  const zelle = (key, x, y, b) => {
    const v = W[key], g = it.eig[key] != null; AB.txMeta({ z: [0, key] });
    if (g || (c.loes && v != null)) svg += txt(x, y, zahl(v), { fam: c.fam, size: fs, b, anchor: "mitte", farbe: g ? FARBE.tinte : L });
    else { AB.txMeta({ z: [0, key], leer: true }); svg += txt(x, y, "0", { fam: c.fam, size: fs, anchor: "mitte", farbe: "transparent" }); }
    AB.txMeta(null);
  };
  for (let i = 0; i < spN; i++) zelle("o" + i, xm(i), ym(0), true);
  for (let j = 0; j < zlN; j++) { zelle("l" + j, ox + k0 / 2, ym(j + 1), true); for (let i = 0; i < spN; i++) zelle(`c${j}_${i}`, xm(i), ym(j + 1), false); }
  for (let i = 0; i <= sp; i++) { const x = i === 0 ? ox : ox + k0 + (i - 1) * k; svg += S.linie(x, 0, x, zl * h, { d: i <= 1 || i === sp ? .45 : .3 }); }
  for (let j = 0; j <= zl; j++) svg += S.linie(ox, j * h, ox + Wd, j * h, { d: j <= 1 || j === zl ? .45 : .3 });
  return { h: zl * h, svg, br: Array.from({ length: zl }, (_, j) => (j + 1) * h) };
}
const TAB_SELBST = {
  wort: ["Tabelle", "Tabellen"], einzeln: true, aus: ["geordnet"],
  leer: d => ({ eig: {}, sig: tabSig(d) }), passt: (d, it) => it.sig === tabSig(d), felder: tabFelder,
  fertig: (d, it) => tabS(d).fertig(d, it), offen: it => { delete it.los; delete it.zus; },
  alle: (d, it) => tabS(d).alle(d, it), setze: (it, x, d) => tabS(d).setze(it, x),
  loesen: (d, it, opt) => tabS(d).loesen(d, it, opt), pruefe: (d, it, eig) => tabS(d).pruefe(d, it, eig), werte: (d, it) => tabS(d).werte(d, it),
};
baustein("rechentabelle", {
  name: "Rechentabelle", kat: "mathe", such: "plustabelle maltabelle einmaleins", ic: "M4 4h16v16H4zM4 9h16M9 4v16M5.5 6.5h2M6.5 5.5v2",
  neu: () => ({ anw: "Fülle die Tabelle aus.", op: "+", max: 10, maxL: 10, zeilen: 4, spalten: 4 }),
  anw: "Fülle die Tabelle aus.",
  f: [{ t: "selbst" }, { t: "wahl", k: "op", l: "Rechenart", o: [["+", "Plus"], ["·", "Mal"]], gen: true },
    { t: "zahl", k: "max", l: "Zahlen oben bis", min: 5, max: 1000000, gen: true }, { t: "zahl", k: "maxL", l: "Zahlen links bis", min: 2, max: 1000000, gen: true },
    { t: "zahl", k: "zeilen", l: "Zeilen", min: 1, max: 10, gen: true }, { t: "zahl", k: "spalten", l: "Spalten", min: 1, max: 10, gen: true },
    { t: "an", k: "geordnet", l: "Zahlen der Reihe nach (Muster entdecken)", gen: true }, ...AB.FRAGE_FELDER(), { t: "wuerfel" }],
  selbst: TAB_SELBST,
  gen: tabGen,
  render(d, c) {
    if (d.eigen && d.items?.[0]?.eig) return tabSelbstRender(d, c);
    if (!d.oben || d.maxL == null) tabGen(d);
    const erg = (v, o) => d.op === "+" ? v + o : v * o;
    const lang = a => Math.max(...a.map(v => zahl(v).length));
    const sErg = zahl(erg(Math.max(...d.links), Math.max(...d.oben))).length, sOben = lang(d.oben), sLinks = lang(d.links);
    const breit = Math.max(sErg, sOben), sp = d.oben.length + 1, zl = d.links.length + 1;
    // Spaltenbreite nach dem längsten Eintrag; Schrift erst kleiner, wenn die Seite zu schmal wird
    const k = Math.min(Math.max(14, breit * 2.6 + 6), (c.w - Math.max(14, sLinks * 2.6 + 6)) / (sp - 1));
    const k0 = Math.min(Math.max(14, sLinks * 2.6 + 6), c.w - k * (sp - 1));
    const fsFuer = (st, w) => Math.min(c.size, (w - 3) / (st * .55) / PT);
    const fs = fsFuer(breit, k), fsL = Math.min(fs * 1.15, fsFuer(sLinks, k0)), h = Math.max(9, fs * PT * 2), W = k0 + (sp - 1) * k, ox = (c.w - W) / 2;
    const xm = i => ox + k0 + (i + .5) * k, ym = j => j * h + h / 2 + fs * PT * .35;
    let svg = S.rect(ox, 0, W, h, { fill: "#eef1f4", farbe: "none" }) + S.rect(ox, 0, k0, zl * h, { fill: "#eef1f4", farbe: "none" });
    svg += txt(ox + k0 / 2, ym(0), d.op, { fam: c.fam, size: fsL, b: true, anchor: "mitte" });
    d.oben.forEach((v, i) => { svg += txt(xm(i), ym(0), zahl(v), { fam: c.fam, size: fs, b: true, anchor: "mitte" }); });
    d.links.forEach((v, j) => {
      svg += txt(ox + k0 / 2, ym(j + 1), zahl(v), { fam: c.fam, size: fsL, b: true, anchor: "mitte" });
      if (c.loes) d.oben.forEach((o, i) => { svg += txt(xm(i), ym(j + 1), zahl(erg(v, o)), { fam: c.fam, size: fs, anchor: "mitte", farbe: L }); });
    });
    for (let i = 0; i <= sp; i++) { const x = i === 0 ? ox : ox + k0 + (i - 1) * k; svg += S.linie(x, 0, x, zl * h, { d: i <= 1 || i === sp ? .45 : .3 }); }
    for (let j = 0; j <= zl; j++) svg += S.linie(ox, j * h, ox + W, j * h, { d: j <= 1 || j === zl ? .45 : .3 });
    return { h: zl * h, svg, br: Array.from({ length: zl }, (_, j) => (j + 1) * h) };
  },
});

/* Word: Tabellen als echte Word-Tabellen (bearbeitbar, Zeilen und Spalten lassen sich ändern) */
AB.B.rechentabelle.word = (d, c, W) => {
  if (!d.oben || d.maxL == null) tabGen(d);
  const erg = (v, o) => d.op === "+" ? v + o : v * o, grau = "EEF1F4";
  const zelle = (t, o = {}) => ({ inhalt: [W.p(t === "" ? "" : [{ t, b: o.b, farbe: o.farbe }], { align: "mitte" })], fill: o.fill });
  const breit = Math.max(...[...d.oben, ...d.links, erg(Math.max(...d.links), Math.max(...d.oben))].map(v => zahl(v).length)), k = Math.max(14, breit * 2.6 + 6);
  const zeilen = [[zelle(d.op, { b: true, fill: grau }), ...d.oben.map(v => zelle(zahl(v), { b: true, fill: grau }))],
    ...d.links.map(v => [zelle(zahl(v), { b: true, fill: grau }), ...d.oben.map(o => zelle(c.loes ? zahl(erg(v, o)) : "", { farbe: L }))])];
  return [W.tab(zeilen, { rahmen: true, mitte: true, breite: Math.min(c.w, k * (d.oben.length + 1)), zeilenH: Math.max(9, c.size * PT * 2) }), ...W.frage(d)];
};
AB.B.hundertertafel.word = (d, c, W) => {
  if (d.modus === "ausschnitt") return null; // Kreuze aus Feldern bleiben ein Bild
  if (!d.items) tafelGen(d);
  const versteckt = new Set(d.modus === "leer" ? [...Array(d.zeilen * d.spalten).keys()] : d.modus === "reihe" ? [] : d.items);
  const stellen = String(d.start + d.zeilen * d.spalten).length, k = Math.min(c.w / d.spalten, Math.max(9, stellen * 3 + 3), 15);
  const fs = Math.min(c.size, k * .5 / PT * (stellen > 3 ? .8 : 1)), zeilen = [];
  for (let r = 0; r < d.zeilen; r++) zeilen.push(Array.from({ length: d.spalten }, (_, s) => {
    const i = r * d.spalten + s, v = d.start + i, weg = versteckt.has(i);
    return { inhalt: [W.p(!weg || c.loes ? [{ t: zahl(v), farbe: weg ? L : undefined }] : "", { align: "mitte", size: fs })], fill: d.modus === "reihe" && c.loes && v % (d.reihe || 3) === 0 ? "FBD3CF" : undefined };
  }));
  return [W.tab(zeilen, { rahmen: true, mitte: true, breite: k * d.spalten, zeilenH: k }), ...W.frage(d)];
};
for (const typ of ["zahlenmauer", "rechendreieck", "zahlenhaus", "hundertertafel", "rechentabelle", "rechenquadrat", "schriftlich", "zahlenstrahl", "stellenwert", "uhr", "geld", "zwanzigerfeld", "punktfeld"]) {
  const def = AB.B[typ], orig = def.render;
  if (!def.f.some(f => f.k === "frage")) { const w = def.f.findIndex(f => f.t === "wuerfel"); def.f.splice(w < 0 ? def.f.length : w, 0, ...AB.FRAGE_FELDER()); }
  def.render = function (d, c) { const r = orig.call(this, d, c), f = AB.forscher(d, c, r.h); return f.h ? { h: r.h + f.h, svg: r.svg + f.svg, br: [...(r.br || []), r.h, ...f.br] } : r; };
}
const STUFEN = {
  paeckchen: { leicht: { bis: "20", schritt: "1", art: "plus20", stoerungen: 1, vorgabe: 3 }, mittel: { bis: "100", schritt: "10", art: "pm100", stoerungen: 1, vorgabe: 3 }, knifflig: { bis: "1000", schritt: "zufall", art: "pm1000", stoerungen: 2, vorgabe: 2 } },
  schriftlich: { leicht: { stellen: 3, summanden: 2 }, mittel: { stellen: 4, summanden: 2 }, knifflig: { stellen: 5, summanden: 3, zweistellig: true } },
  zahlenmauer: { leicht: { stufen: 3, max: 20, modus: "unten" }, mittel: { stufen: 3, max: 100, modus: "gemischt" }, knifflig: { stufen: 4, max: 1000, modus: "gemischt" } },
  rechendreieck: { leicht: { max: 20, modus: "innen" }, mittel: { max: 100, modus: "gemischt" }, knifflig: { max: 1000, modus: "aussen" } },
  rechenquadrat: { leicht: { aufbau: "innen", max: 20 }, mittel: { aufbau: "teil", max: 100 }, knifflig: { aufbau: "ohren", max: 100 } },
  zahlenhaus: { leicht: { dach: 10, modus: "links" }, mittel: { dach: 20, modus: "gemischt" }, knifflig: { dach: 100, modus: "gemischt" } },
  zahlenstrahl: { leicht: { von: 0, bis: 20, schritt: 1, beschr: 5 }, mittel: { von: 0, bis: 100, schritt: 1, beschr: 10 }, knifflig: { von: 0, bis: 1000, schritt: 10, beschr: 10 } },
  hundertertafel: { leicht: { start: 1, luecken: 20, modus: "luecken" }, mittel: { start: 1, luecken: 45, modus: "luecken" }, knifflig: { start: 901, luecken: 70, modus: "luecken" } },
  stellenwert: { leicht: { stellen: "ZE" }, mittel: { stellen: "HZE" }, knifflig: { stellen: "ZTTHZE" } },
  uhr: { leicht: { genau: "halb" }, mittel: { genau: "viertel" }, knifflig: { genau: "minute" } },
  geld: { leicht: { max: 10, cent: false }, mittel: { max: 20, cent: true }, knifflig: { max: 200, cent: true } },
  zwanzigerfeld: { leicht: { feld: "10" }, mittel: { feld: "20" }, knifflig: { feld: "100" } },
  punktfeld: { leicht: { motiv: "" }, mittel: { motiv: "" }, knifflig: { motiv: "" } },
  rechentabelle: { leicht: { op: "+", max: 10, maxL: 10 }, mittel: { op: "·", max: 10, maxL: 10 }, knifflig: { op: "·", max: 1000, maxL: 10 } },
};
for (const [typ, st] of Object.entries(STUFEN)) AB.B[typ].stufen = st;
/* „Fassungen“ und die Sterne bleiben im Zahlenraum der Klasse (Kl. 1 bis 20, Kl. 2 bis 100, Kl. 3 bis 1 000; gilt für alle Bausteine) */
AB.stufeKlasse = (typ, st, klasse) => {
  const lim = { 1: 20, 2: 100, 3: 1000 }[klasse]; if (!lim || !st) return st;
  const w = { ...st }, deckel = (k, hi) => { if (w[k] != null && +w[k] > hi) w[k] = typeof w[k] === "string" ? String(hi) : hi; };
  for (const k of ["max", "bis", "dach"]) deckel(k, lim);
  if (typ === "rechentabelle" && w.op === "·") deckel("max", +AB.KLASSEN.rechentabelle[klasse].max);
  if (typ === "zahlenmauer" && lim <= 100) deckel("stufen", 3);
  if (typ === "hundertertafel") deckel("start", lim > 100 ? lim - 99 : 1);
  if (typ === "schriftlich" && klasse == 3) deckel("stellen", 3);
  if (typ === "zwanzigerfeld" && lim < 100) deckel("feld", 20);
  if (typ === "stellenwert" || typ === "wuerfelmaterial") { const reihe = ["ZE", "HZE", "THZE", "ZTTHZE", "HTZTTHZE", "MHTZTTHZE"], hoch = AB.KLASSEN.stellenwert[klasse].stellen; if (reihe.indexOf(w.stellen) > reihe.indexOf(hoch)) w.stellen = hoch; }
  if (typ === "zahlenstrahl" && lim < 1000) { const k = AB.KLASSEN.zahlenstrahl[klasse]; w.schritt = k.schritt; w.beschr = k.beschr; }
  if (typ === "paeckchen" && w.art) w.art = w.art.replace(/\d+$/, z => Math.min(+z, lim));
  return w;
};
AB.paeckchenArten = ARTEN; AB.paeckchenName = ARTNAME; AB.zeichneAufgabe = zeichneAufgabe; AB.aufgabeRuns = aufgabeRuns;
})();
