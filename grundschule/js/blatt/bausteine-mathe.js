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
  ["Bis 1000 und weiter", [["plus1000", "Plus bis 1000"], ["minus1000", "Minus bis 1000"], ["pm1000", "Plus und Minus bis 1000"], ["zehnermal", "Mal mit Zehnerzahlen"], ["runden", "Runden"]]],
  ["Zahlen", [["vergleich20", "Vergleichen bis 20"], ["vergleich100", "Vergleichen bis 100"], ["vergleichterm", "Aufgaben vergleichen"], ["nachbar", "Nachbarzahlen"], ["zehnernachbar", "Nachbarzehner"], ["folge", "Zahlenfolgen"]]],
  ["Größen", [["geld", "Euro und Cent"], ["laenge", "Meter und Zentimeter"], ["gewicht", "Kilogramm und Gramm"], ["zeit", "Stunden und Minuten"]]],
  ["Eigene", [["eigene", "Eigene Aufgaben"]]],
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
/* eigene Zeilen: „3 + 4“, „12 − 5 = 7“, „3 + {4} = 7“ */
function eigene(text) {
  return String(text || "").split("\n").map(s => s.trim()).filter(Boolean).map(s => {
    if (/\{[^}]*\}/.test(s)) { const l = []; const t = s.replace(/\{([^}]*)\}/g, (_, x) => { l.push(x); return "{}"; }); return { t, l }; }
    const [a, e] = s.split("=");
    const v = e != null && e.trim() ? e.trim() : rechne(a);
    return { t: `${a.trim()} = {}`, l: [v == null ? "" : typeof v === "number" ? zahl(v) : v] };
  });
}
function paeckchenGen(d) {
  if (d.art === "eigene") { d.items = eigene(d.eigene); return; }
  const g = G[d.art] || G.plus20, out = [], gesehen = new Set();
  for (let i = 0; i < d.n * 6 && out.length < d.n; i++) { const it = g(d); if (gesehen.has(it.t) && i < d.n * 5) continue; gesehen.add(it.t); out.push(it); }
  d.items = out;
}
/* Aufgabe mit Lücken in Textstücke zerlegen */
function aufgabeRuns(it, o) {
  const runs = []; let li = 0;
  String(it.t).split(/(\{o?\})/).forEach(p => {
    if (p === "{}") { const l = String(it.l[li++] ?? ""); const w = Math.max(o.minW, txtBreite(l, { fam: o.fam, size: o.size }) + 4); runs.push(o.kasten || it.kasten ? { box: w, loes: l } : { luecke: w, loes: l }); }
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

baustein("paeckchen", {
  name: "Rechenpäckchen", kat: "mathe", such: "plus minus mal geteilt einmaleins aufgaben vergleichen nachbarzahlen zahlenfolge platzhalter größen", ic: "M4 6h3M5.5 4.5v3M4 12h3M4 18h3M10 6h2M10 12h2M10 18h2M15 6h5M15 12h5M15 18h5",
  neu: () => ({ anw: "Rechne.", art: "plus20", n: 12, sp: 3, form: "linie", reihe: 0, eigene: "3 + 4\n12 − 5\n6 · 7\n{8} + 5 = 13" }),
  anw: "Rechne.",
  f: [{ t: "katwahl", k: "art", l: "Aufgaben", o: ARTEN, gen: true },
    { t: "zahl", k: "reihe", l: "Einmaleins-Reihe (0 = gemischt)", min: 0, max: 10, gen: true, wenn: d => ["mal", "geteilt", "malgeteilt", "platzmal", "rest"].includes(d.art) },
    { t: "lang", k: "eigene", l: "Eigene Aufgaben (je Zeile; {x} = Lücke)", zeilen: 6, gen: true, wenn: d => d.art === "eigene" },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 60, gen: true, wenn: d => d.art !== "eigene" },
    { t: "zahl", k: "sp", l: "Spalten", min: 1, max: 6 },
    { t: "wahl", k: "form", l: "Antwortfeld", o: [["linie", "Linie"], ["kasten", "Kästchen"]] },
    { t: "wuerfel", wenn: d => d.art !== "eigene" }],
  gen: paeckchenGen,
  render(d, c) {
    if (!d.items) paeckchenGen(d);
    const its = d.items, sp = Math.max(1, Math.min(d.sp || 3, its.length || 1)), gap = 6;
    const o = { fam: c.fam, size: c.size, loes: c.loes, kasten: d.form === "kasten", minW: c.size * PT * 2.2 };
    const lh = c.size * PT * 2, cw = (c.w - gap * (sp - 1)) / sp;
    // gleiche Spalten untereinander: Aufgaben spaltenweise verteilen
    const proSp = Math.ceil(its.length / sp);
    let svg = ""; const br = [];
    for (let s = 0; s < sp; s++) {
      const teil = its.slice(s * proSp, (s + 1) * proSp);
      teil.forEach((it, i) => { svg += zeichneAufgabe(it, s * (cw + gap), i * lh + lh * .68, o).svg; });
    }
    for (let i = 1; i <= proSp; i++) br.push(i * lh);
    void breiteAufgabe;
    return { h: proSp * lh, svg, br };
  },
  word: (d, c, W) => {
    const its = d.items || [], sp = Math.max(1, Math.min(d.sp || 3, its.length || 1)), proSp = Math.ceil(its.length / sp);
    const o = { fam: c.fam, size: c.size, loes: c.loes, kasten: d.form === "kasten", minW: c.size * PT * 2.2 };
    const zeilen = [];
    for (let i = 0; i < proSp; i++) zeilen.push(Array.from({ length: sp }, (_, s) => { const it = its[s * proSp + i]; return { inhalt: [W.p(it ? aufgabeRuns(it, o).map(r => r.kreis ? { kreis: true, loes: r.loes } : r) : [], { loes: c.loes, nach: 4 })] }; }));
    return [W.tab(zeilen, { rahmen: false, breite: c.w })];
  },
});

/* ---------- Schriftlich rechnen (im Karo) ---------- */
const ziff = n => String(n).split("").map(Number);
function schriftGen(d) {
  const max = 10 ** (d.stellen || 3) - 1, min = 10 ** ((d.stellen || 3) - 1);
  d.items = Array.from({ length: d.n || 4 }, () => {
    if (d.op === "+") { const k = d.summanden || 2; const zs = Array.from({ length: k }, () => z(min, Math.floor(max / k))); return { zs }; }
    if (d.op === "−") { const a = z(Math.floor((min + max) / 2), max), b = z(Math.floor(min / 2) || 1, a - 1); return { zs: [a, b] }; }
    if (d.op === "·") { const b = d.zweistellig ? z(11, 39) : z(2, 9); const a = z(min, Math.min(max, Math.floor(99999 / b))); return { zs: [a, b] }; }
    const b = d.zweistellig ? z(11, 25) : z(2, 9), q = z(Math.ceil(min / b) + 1, Math.floor(max / b)); return { zs: [b * q, b], rest: d.mitRest ? z(1, b - 1) : 0 };
  }).map(it => (it.rest ? { zs: [it.zs[0] + it.rest, it.zs[1]] } : it));
}
/* Gitterbelegung einer Aufgabe: Liste von {r, c, t, farbe, klein} und Linien */
function schriftZellen(it, op, loes) {
  const out = [], linien = [];
  const setzeZahl = (r, endC, n, o = {}) => ziff(n).reverse().forEach((dg, i) => out.push({ r, c: endC - i, t: String(dg), ...o }));
  if (op === "+" || op === "−") {
    const zs = it.zs, e = op === "+" ? zs.reduce((a, b) => a + b, 0) : zs[0] - zs[1];
    const breite = Math.max(...zs.map(n => String(n).length), String(e).length) + 1, end = breite;
    zs.forEach((n, i) => setzeZahl(i, end, n));
    out.push({ r: zs.length - 1, c: end - String(zs[zs.length - 1]).length - 1 < 0 ? 0 : 0, t: op });
    const rU = zs.length, rE = zs.length + 1;
    linien.push({ r: rE, von: 0, bis: end + 1 });
    if (loes) {
      setzeZahl(rE, end, e, { farbe: L });
      // Überträge
      if (op === "+") { let u = 0; for (let i = 0; i < breite; i++) { const s = zs.reduce((a, n) => a + (ziff(n).reverse()[i] || 0), 0) + u; u = Math.floor(s / 10); if (u && i + 1 < String(e).length) out.push({ r: rU, c: end - i - 1, t: String(u), farbe: L, klein: true }); } }
      else { let u = 0; const a = ziff(zs[0]).reverse(), b = ziff(zs[1]).reverse(); for (let i = 0; i < a.length; i++) { const bb = (b[i] || 0) + u; u = a[i] < bb ? 1 : 0; if (u && i + 1 < a.length) out.push({ r: rU, c: end - i - 1, t: "1", farbe: L, klein: true }); } }
    }
    return { out, linien, rows: rE + 1, cols: end + 1 };
  }
  if (op === "·") {
    const [a, b] = it.zs, la = String(a).length, lb = String(b).length, off = 1;
    String(a).split("").forEach((t, i) => out.push({ r: 0, c: off + i, t }));
    out.push({ r: 0, c: off + la, t: "·" });
    String(b).split("").forEach((t, i) => out.push({ r: 0, c: off + la + 1 + i, t }));
    const end = off + la + lb;
    linien.push({ r: 1, von: 0, bis: end + 1 });
    let r = 1;
    if (lb === 1) { if (loes) setzeZahl(1, end, a * b, { farbe: L }); return { out, linien, rows: 2, cols: end + 1 }; }
    ziff(b).forEach((dg, k) => { if (loes) setzeZahl(r, off + la + 1 + k, a * dg, { farbe: L }); r++; });
    linien.push({ r, von: 0, bis: end + 1 });
    if (loes) setzeZahl(r, end, a * b, { farbe: L });
    return { out, linien, rows: r + 1, cols: end + 1 };
  }
  // Division
  const [a, b] = it.zs, sa = String(a), q = Math.floor(a / b), rest = a % b;
  sa.split("").forEach((t, i) => out.push({ r: 0, c: i, t }));
  const eq = sa.length + String(b).length + 1;
  out.push({ r: 0, c: sa.length, t: ":" });
  String(b).split("").forEach((t, i) => out.push({ r: 0, c: sa.length + 1 + i, t }));
  out.push({ r: 0, c: eq, t: "=" });
  if (!loes) return { out, linien, rows: 2 * String(q).length + 2, cols: eq + String(q).length + (rest ? 4 : 1) };
  String(q).split("").forEach((t, i) => out.push({ r: 0, c: eq + 1 + i, t, farbe: L }));
  if (rest) { out.push({ r: 0, c: eq + String(q).length + 1, t: "R", farbe: L }); String(rest).split("").forEach((t, i) => out.push({ r: 0, c: eq + String(q).length + 2 + i, t, farbe: L })); }
  // Schritte
  let pos = 0, cur = 0, r = 1;
  const digits = sa.split("").map(Number);
  while (pos < digits.length && cur * 10 + digits[pos] < b) { cur = cur * 10 + digits[pos]; pos++; }
  if (pos >= digits.length) return { out, linien, rows: 2, cols: eq + 6 };
  cur = cur * 10 + digits[pos];
  let ende = pos;
  while (true) {
    const p = Math.floor(cur / b) * b;
    out.push({ r, c: ende - String(p).length, t: "−", farbe: L });
    setzeZahl(r, ende, p, { farbe: L });
    linien.push({ r: r + 1, von: ende - String(Math.max(p, cur)).length, bis: ende + 1, farbe: L });
    const rr = cur - p; r++;
    pos++;
    if (pos < digits.length) { cur = rr * 10 + digits[pos]; ende = pos; setzeZahl(r, ende, cur, { farbe: L }); r++; }
    else { setzeZahl(r, ende, rr, { farbe: L }); r++; break; }
  }
  return { out, linien, rows: r, cols: eq + String(q).length + (rest ? 4 : 1) };
}
baustein("schriftlich", {
  name: "Schriftlich rechnen", kat: "mathe", such: "addieren subtrahieren multiplizieren dividieren karo", ic: "M5 4h14v16H5zM9 8h6M12 5v6M9 15h6M7 18h10",
  neu: () => ({ anw: "Rechne schriftlich.", op: "+", n: 4, stellen: 3, summanden: 2, zweistellig: false, mitRest: false }),
  anw: "Rechne schriftlich.",
  f: [{ t: "wahl", k: "op", l: "Rechenart", o: [["+", "Plus"], ["−", "Minus"], ["·", "Mal"], [":", "Geteilt"]], gen: true },
    { t: "wahl", k: "stellen", l: "Zahlen bis", o: [["2", "100"], ["3", "1 000"], ["4", "10 000"], ["5", "100 000"]], gen: true },
    { t: "wahl", k: "summanden", l: "Summanden", o: [["2", "2"], ["3", "3"]], gen: true, wenn: d => d.op === "+" },
    { t: "an", k: "zweistellig", l: "Zweistelliger Faktor/Teiler", gen: true, wenn: d => d.op === "·" || d.op === ":" },
    { t: "an", k: "mitRest", l: "Mit Rest", gen: true, wenn: d => d.op === ":" },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 16, gen: true }, { t: "wuerfel" }],
  gen(d) { d.stellen = +d.stellen; d.summanden = +d.summanden; schriftGen(d); },
  render(d, c) {
    if (!d.items) schriftGen(d);
    const k = 5, ops = d.items.map(it => schriftZellen(it, d.op, c.loes));
    const leer = d.items.map(it => schriftZellen(it, d.op, false));
    const cols = Math.max(...ops.map((o, i) => Math.max(o.cols, leer[i].cols))) + 2, rows = Math.max(...ops.map((o, i) => Math.max(o.rows, leer[i].rows))) + 1;
    const W = Math.floor(c.w / k) * k, proZ = Math.max(1, Math.floor(W / k / cols));
    const zeilen = Math.ceil(ops.length / proZ), H = zeilen * rows * k + k;
    let svg = S.karo(0, 0, W, H, k);
    const fs = k * .78 / PT;
    ops.forEach((o, i) => {
      const gx = (i % proZ) * cols + 1, gy = Math.floor(i / proZ) * rows + 1;
      for (const e of o.out) svg += txt((gx + e.c + .5) * k, (gy + e.r + (e.klein ? .55 : .8)) * k, e.t, { fam: c.fam, size: e.klein ? fs * .6 : fs, farbe: e.farbe || FARBE.tinte, anchor: "mitte" });
      for (const l of o.linien) svg += S.linie((gx + l.von) * k + .3, (gy + l.r) * k, (gx + l.bis) * k - .3, (gy + l.r) * k, { d: .45, farbe: l.farbe || FARBE.tinte });
    });
    const br = []; for (let i = 1; i <= zeilen; i++) br.push(i * rows * k + (i === zeilen ? k : 0));
    return { h: H, svg, br };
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
function mauerGen(d) {
  const st = d.stufen || 3, max = d.max || 20;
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
    else for (let t = 0; t < 300; t++) {
      const wahlZ = mischen(zellen).slice(0, st);
      if (rang(wahlZ.map(([r, c]) => koef[r][c])) === st) { sicht = wahlZ.map(([r, c]) => `${r},${c}`); break; }
    }
    return { reihen, sicht: sicht || unten.map((_, i) => `0,${i}`) };
  });
}
const binom = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
baustein("zahlenmauer", {
  name: "Zahlenmauer", kat: "mathe", ic: "M4 20h16M4 15h16M7 10h10M10 5h4M4 15v5M12 15v5M20 15v5M8 10v5M16 10v5M7 10v0M10 5v5M14 5v5",
  neu: () => ({ anw: "Rechne die Zahlenmauern aus.", stufen: 3, max: 20, n: 4, modus: "unten" }),
  anw: "Rechne die Zahlenmauern aus.",
  f: [{ t: "zahl", k: "stufen", l: "Stufen", min: 2, max: 6, gen: true }, { t: "zahl", k: "max", l: "Zahlen bis", min: 10, max: 10000, step: 10, gen: true },
    { t: "wahl", k: "modus", l: "Vorgegeben", o: [["unten", "Untere Reihe"], ["gemischt", "Gemischt"], ["leer", "Leer"]], gen: true },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 12, gen: true }, { t: "wuerfel" }],
  gen: mauerGen,
  render(d, c) {
    if (!d.items) mauerGen(d);
    const st = d.stufen, stellen = String(d.max).length;
    const bw = Math.max(11, stellen * 3.4 + 4) * Math.max(.8, c.size / 15), bh = bw * .62, mw = st * bw, gap = 8;
    const R = raster(d.items.length, c.w, mw, gap), mh = st * bh;
    let svg = "";
    d.items.forEach((m, i) => {
      const p = R.pos(i), ox = p.x + (R.zw - mw) / 2, oy = p.z * (mh + gap);
      m.reihen.forEach((r, ri) => r.forEach((v, ci) => {
        const xx = ox + ci * bw + ri * bw / 2, yy = oy + mh - (ri + 1) * bh;
        svg += S.rect(xx, yy, bw, bh, { d: .35 });
        const zeig = m.sicht.includes(`${ri},${ci}`);
        if (zeig || c.loes) svg += txt(xx + bw / 2, yy + bh * .7, zahl(v), { fam: c.fam, size: Math.min(c.size, bh * .62 / PT), anchor: "mitte", farbe: zeig ? FARBE.tinte : L });
      }));
    });
    const br = []; for (let i = 1; i <= R.zeilen; i++) br.push(i * (mh + gap) - gap);
    return { h: R.zeilen * (mh + gap) - gap, svg, br };
  },
});

/* ---------- Rechendreieck ---------- */
function dreieckGen(d) { d.items = Array.from({ length: d.n || 3 }, () => { const m = Math.floor((d.max || 20) / 2); return [z(1, m), z(1, m), z(1, m)]; }); }
baustein("rechendreieck", {
  name: "Rechendreieck", kat: "mathe", ic: "M12 3l9 16H3zM12 13l0-10M12 13l-4.5-2M12 13l4.5-2",
  neu: () => ({ anw: "Rechne die Rechendreiecke aus.", max: 20, n: 3, modus: "innen", punkte: false }),
  anw: "Rechne die Rechendreiecke aus.",
  f: [{ t: "zahl", k: "max", l: "Zahlen bis", min: 10, max: 1000, step: 10, gen: true }, { t: "wahl", k: "modus", l: "Gegeben", o: [["innen", "Innen"], ["aussen", "Außen"], ["gemischt", "Gemischt"]] },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 9, gen: true }, { t: "wuerfel" }],
  gen: dreieckGen,
  render(d, c) {
    if (!d.items) dreieckGen(d);
    const s = 46, h = s * .866, box = 13, bh = 8, gap = 8, ww = s + 2 * box, hh = h + bh + 6;
    const R = raster(d.items.length, c.w, ww, gap);
    const fs = Math.min(c.size, 5.6 / PT);
    let svg = "";
    d.items.forEach(([a, b, cc], i) => {
      const p = R.pos(i), ox = p.x + (R.zw - ww) / 2 + box, oy = p.z * (hh + gap) + 2;
      const A = [ox + s / 2, oy], Bp = [ox, oy + h], C = [ox + s, oy + h], Gx = ox + s / 2, Gy = oy + h * 2 / 3;
      const mid = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
      const mAB = mid(A, Bp), mBC = mid(Bp, C), mCA = mid(C, A);
      svg += S.pfad(`M${r2(A[0])} ${r2(A[1])}L${r2(Bp[0])} ${r2(Bp[1])}L${r2(C[0])} ${r2(C[1])}Z`, { d: .4 });
      svg += S.linie(Gx, Gy, mAB[0], mAB[1], { d: .3 }) + S.linie(Gx, Gy, mBC[0], mBC[1], { d: .3 }) + S.linie(Gx, Gy, mCA[0], mCA[1], { d: .3 });
      const innen = d.modus === "innen" ? [1, 1, 1] : d.modus === "aussen" ? [0, 0, 0] : [1, 0, 0];
      const aussen = d.modus === "innen" ? [0, 0, 0] : d.modus === "aussen" ? [1, 1, 1] : [0, 1, 0];
      const iP = [[Gx, oy + h * .38], [ox + s * .25, oy + h * .86], [ox + s * .75, oy + h * .86]];
      [a, b, cc].forEach((v, k) => { if (innen[k] || c.loes) svg += txt(iP[k][0], iP[k][1] + fs * PT * .35, String(v), { fam: c.fam, size: fs, anchor: "mitte", farbe: innen[k] ? FARBE.tinte : L }); });
      const sums = [[a + b, mAB, -1], [b + cc, mBC, 0], [a + cc, mCA, 1]];
      sums.forEach(([v, M, seite], k) => {
        const bx = seite === -1 ? M[0] - box - 1.5 : seite === 1 ? M[0] + 1.5 : M[0] - box / 2, by = seite === 0 ? M[1] + 2 : M[1] - bh / 2;
        svg += S.rect(bx, by, box, bh, { d: .35, rx: .8 });
        if (aussen[k] || c.loes) svg += txt(bx + box / 2, by + bh * .72, String(v), { fam: c.fam, size: fs, anchor: "mitte", farbe: aussen[k] ? FARBE.tinte : L });
      });
    });
    return { h: R.zeilen * (hh + gap) - gap, svg, br: Array.from({ length: R.zeilen }, (_, i) => (i + 1) * (hh + gap) - gap) };
  },
});

/* ---------- Zahlenhaus ---------- */
function hausGen(d) {
  d.items = Array.from({ length: d.n || 3 }, (_, i) => {
    const dach = d.dach > 0 ? d.dach : z(5, 20);
    const st = Array.from({ length: d.stockwerke || 5 }, () => { const a = z(0, dach); return [a, dach - a, Math.random() < .5 ? 0 : 1]; });
    return { dach, st };
  });
}
baustein("zahlenhaus", {
  name: "Zahlenhaus", kat: "mathe", such: "zerlegen zerlegungshaus", ic: "M4 10l8-6 8 6M5 10h14v10H5zM12 10v10M5 15h14",
  neu: () => ({ anw: "Fülle die Zahlenhäuser aus.", dach: 10, n: 3, stockwerke: 5, modus: "gemischt" }),
  anw: "Fülle die Zahlenhäuser aus.",
  f: [{ t: "zahl", k: "dach", l: "Dachzahl (0 = gemischt)", min: 0, max: 1000, gen: true }, { t: "zahl", k: "stockwerke", l: "Stockwerke", min: 2, max: 12, gen: true },
    { t: "wahl", k: "modus", l: "Gegeben", o: [["links", "Links"], ["gemischt", "Gemischt"], ["dach", "Nur Dach"]] }, { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 12, gen: true }, { t: "wuerfel" }],
  gen: hausGen,
  render(d, c) {
    if (!d.items) hausGen(d);
    const cw = Math.max(11, String(d.dach || 20).length * 3.4 + 4), hw = 2 * cw, zh = 8, dachH = 12, gap = 8;
    const hh = dachH + d.stockwerke * zh, R = raster(d.items.length, c.w, hw, gap);
    const fs = Math.min(c.size, 5.4 / PT);
    let svg = "";
    d.items.forEach((hs, i) => {
      const p = R.pos(i), ox = p.x + (R.zw - hw) / 2, oy = p.z * (hh + gap);
      svg += S.pfad(`M${r2(ox - 2)} ${r2(oy + dachH)}L${r2(ox + cw)} ${r2(oy + 1)}L${r2(ox + hw + 2)} ${r2(oy + dachH)}Z`, { d: .4 });
      svg += txt(ox + cw, oy + dachH - 2.6, String(hs.dach), { fam: c.fam, size: fs, anchor: "mitte" });
      hs.st.slice(0, d.stockwerke).forEach(([a, b, seite], k) => {
        const y = oy + dachH + k * zh;
        svg += S.rect(ox, y, cw, zh, { d: .35 }) + S.rect(ox + cw, y, cw, zh, { d: .35 });
        [a, b].forEach((v, j) => {
          const gegeben = d.modus === "links" ? j === 0 : d.modus === "gemischt" ? j === seite : false;
          if (gegeben || c.loes) svg += txt(ox + cw * j + cw / 2, y + zh * .72, String(v), { fam: c.fam, size: fs, anchor: "mitte", farbe: gegeben ? FARBE.tinte : L });
        });
      });
    });
    return { h: R.zeilen * (hh + gap) - gap, svg, br: Array.from({ length: R.zeilen }, (_, i) => (i + 1) * (hh + gap) - gap) };
  },
});

/* ---------- Zahlenstrahl ---------- */
function strahlGen(d) {
  const n = d.anzahl || 4, set = new Set();
  const schritte = Math.round((d.bis - d.von) / d.schritt);
  const min = Math.max(2, Math.round(schritte / 14));
  for (let t = 0; t < 400 && set.size < n; t++) { const v = d.von + z(1, schritte - 1) * d.schritt; if ((v - d.von) % (d.beschr * d.schritt) !== 0 && [...set].every(w => Math.abs(w - v) >= min * d.schritt)) set.add(v); }
  d.marken = [...set].sort((a, b) => a - b);
}
baustein("zahlenstrahl", {
  name: "Zahlenstrahl", kat: "mathe", ic: "M3 14h18M5 11v6M9 12v4M13 11v6M17 12v4M21 14l-2-2M21 14l-2 2",
  neu: () => ({ anw: "Welche Zahlen sind markiert?", von: 0, bis: 20, schritt: 1, beschr: 5, anzahl: 4, modus: "ablesen" }),
  anw: "Welche Zahlen sind markiert?",
  f: [{ t: "zahl", k: "von", l: "Von", min: 0, max: 100000, gen: true }, { t: "zahl", k: "bis", l: "Bis", min: 1, max: 1000000, gen: true },
    { t: "zahl", k: "schritt", l: "Schritt je Strich", min: 1, max: 10000, gen: true }, { t: "zahl", k: "beschr", l: "Beschriftung alle … Striche", min: 1, max: 50, gen: true },
    { t: "wahl", k: "modus", l: "Aufgabe", o: [["ablesen", "Ablesen"], ["eintragen", "Eintragen"], ["leer", "Nur Strahl"]] },
    { t: "zahl", k: "anzahl", l: "Markierungen", min: 0, max: 12, gen: true }, { t: "wuerfel" }],
  gen: strahlGen,
  render(d, c) {
    if (!d.marken) strahlGen(d);
    const n = Math.max(1, Math.round((d.bis - d.von) / d.schritt)), x0 = 4, x1 = c.w - 6, dx = (x1 - x0) / n;
    const ab = d.modus === "ablesen", marken0 = d.marken || [];
    // Kästchen, die sich überlappen würden, eine Ebene höher setzen
    const ebene = []; let letzte = [-1e9, -1e9];
    marken0.forEach(v => { const xx = x0 + (v - d.von) / d.schritt * dx, bw = Math.max(9, String(v).length * 3 + 4); const e = xx - bw / 2 < letzte[0] + 1 ? 1 : 0; ebene.push(e); if (!e) letzte = [xx + bw / 2, letzte[1]]; });
    const zweiEbenen = ebene.includes(1), oben = ab ? (zweiEbenen ? 27 : 16) : 4, y = oben + 6;
    const fs = Math.min(c.size * .8, dx * d.beschr / PT / Math.max(2, String(d.bis).length) * 1.4);
    let svg = S.linie(x0 - 2, y, x1 + 4, y, { d: .45 }) + S.pfad(`M${r2(x1 + 1.5)} ${r2(y - 1.8)}L${r2(x1 + 4.2)} ${r2(y)}L${r2(x1 + 1.5)} ${r2(y + 1.8)}`, { d: .45 });
    for (let i = 0; i <= n; i++) {
      const xx = x0 + i * dx, gross = i % d.beschr === 0, mittel = d.beschr % 2 === 0 && i % (d.beschr / 2) === 0;
      svg += S.linie(xx, y - (gross ? 3 : mittel ? 2.2 : 1.4), xx, y + (gross ? 3 : mittel ? 2.2 : 1.4), { d: gross ? .4 : .25 });
      if (gross) svg += txt(xx, y + 3 + fs * PT * 1.05, zahl(d.von + i * d.schritt), { fam: c.fam, size: fs, anchor: "mitte" });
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
    if (d.modus === "eintragen" && marken.length) {
      const t = "Trage ein: " + marken.map(zahl).join(", ");
      svg += txt(0, h + c.size * PT, t, { fam: c.fam, size: c.size * .9 }); h += c.size * PT * 1.6;
      if (c.loes) marken.forEach(v => { const xx = x0 + (v - d.von) / d.schritt * dx; svg += S.pfad(`M${r2(xx)} ${r2(y - 7)}L${r2(xx)} ${r2(y - 1)}M${r2(xx - 1.3)} ${r2(y - 2.6)}L${r2(xx)} ${r2(y - 1)}L${r2(xx + 1.3)} ${r2(y - 2.6)}`, { farbe: L, d: .45 }) + txt(xx, y - 8, zahl(v), { fam: c.fam, size: fs, anchor: "mitte", farbe: L }); });
    }
    return { h, svg };
  },
});

/* ---------- Hundertertafel ---------- */
function tafelGen(d) {
  const n = d.zeilen * d.spalten;
  if (d.modus === "ausschnitt") { d.items = Array.from({ length: d.n || 4 }, () => z(d.start + d.spalten + 1, d.start + n - d.spalten - 2)).map(v => (v - d.start) % d.spalten === 0 || (v - d.start + 1) % d.spalten === 0 ? v + (((v - d.start) % d.spalten === 0) ? 1 : -1) : v); return; }
  const k = Math.round(n * (d.luecken || 30) / 100);
  d.items = mischen([...Array(n).keys()]).slice(0, k);
}
baustein("hundertertafel", {
  name: "Hundertertafel", kat: "mathe", such: "zahlentafel tausenderbuch ausschnitt", ic: "M4 4h16v16H4zM4 9h16M4 14h16M9 4v16M14 4v16",
  neu: () => ({ anw: "Ergänze die fehlenden Zahlen.", start: 1, zeilen: 10, spalten: 10, luecken: 35, modus: "luecken", n: 4 }),
  anw: "Ergänze die fehlenden Zahlen.",
  f: [{ t: "wahl", k: "modus", l: "Art", o: [["luecken", "Lücken"], ["leer", "Leer"], ["ausschnitt", "Ausschnitte"]], gen: true },
    { t: "zahl", k: "start", l: "Beginnt mit", min: 0, max: 99999, gen: true }, { t: "zahl", k: "zeilen", l: "Zeilen", min: 1, max: 20, gen: true },
    { t: "zahl", k: "spalten", l: "Spalten", min: 2, max: 10, gen: true },
    { t: "zahl", k: "luecken", l: "Lücken (%)", min: 5, max: 95, step: 5, gen: true, wenn: d => d.modus === "luecken" },
    { t: "zahl", k: "n", l: "Ausschnitte", min: 1, max: 12, gen: true, wenn: d => d.modus === "ausschnitt" }, { t: "wuerfel" }],
  gen: tafelGen,
  render(d, c) {
    if (!d.items) tafelGen(d);
    const stellen = String(d.start + d.zeilen * d.spalten).length, k = Math.min(c.w / d.spalten, Math.max(9, stellen * 3 + 3), 15);
    const fs = Math.min(c.size, k * .5 / PT * (stellen > 3 ? .8 : 1));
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
    const ox = (c.w - k * d.spalten) / 2, versteckt = new Set(d.modus === "leer" ? [...Array(d.zeilen * d.spalten).keys()] : d.items);
    let svg = "";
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
const STELLEN = { HZE: ["H", "Z", "E"], ZE: ["Z", "E"], THZE: ["T", "H", "Z", "E"], ZTTHZE: ["ZT", "T", "H", "Z", "E"], HTZTTHZE: ["HT", "ZT", "T", "H", "Z", "E"] };
function stwGen(d) { const st = STELLEN[d.stellen] || STELLEN.HZE; d.items = Array.from({ length: d.n || 4 }, () => z(10 ** (st.length - 1), 10 ** st.length - 1)); }
baustein("stellenwert", {
  name: "Stellenwerttafel", kat: "mathe", such: "stellentafel hunderter zehner einer", ic: "M3 6h18v12H3zM3 10h18M9 6v12M15 6v12",
  neu: () => ({ anw: "Trage die Zahlen in die Stellenwerttafel ein.", stellen: "HZE", n: 4, modus: "zahl" }),
  anw: "Trage die Zahlen in die Stellenwerttafel ein.",
  f: [{ t: "wahl", k: "stellen", l: "Stellen", o: [["ZE", "Z E"], ["HZE", "H Z E"], ["THZE", "T H Z E"], ["ZTTHZE", "bis ZT"], ["HTZTTHZE", "bis HT"]], gen: true },
    { t: "wahl", k: "modus", l: "Gegeben", o: [["zahl", "Zahl"], ["ziffern", "Ziffern"], ["punkte", "Plättchen"]] },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 15, gen: true }, { t: "wuerfel" }],
  gen: stwGen,
  render(d, c) {
    if (!d.items) stwGen(d);
    const st = STELLEN[d.stellen] || STELLEN.HZE, n = st.length;
    const zw = Math.min(30, (c.w * .62) / n), zahlW = Math.min(45, c.w - n * zw), rh = d.modus === "punkte" ? 12 : 9, kh = 8;
    const W = n * zw + zahlW, ox = (c.w - W) / 2, fs = Math.min(c.size, 5.4 / PT);
    let svg = S.rect(ox, 0, W, kh, { fill: "#eef1f4", farbe: "none" });
    st.forEach((s, i) => { svg += txt(ox + i * zw + zw / 2, kh * .7, s, { fam: c.fam, size: fs, b: true, anchor: "mitte" }); });
    svg += txt(ox + n * zw + zahlW / 2, kh * .7, "Zahl", { fam: c.fam, size: fs, b: true, anchor: "mitte" });
    d.items.forEach((v, r) => {
      const y = kh + r * rh, dg = String(v).padStart(n, " ").split("");
      dg.forEach((ch, i) => {
        if (ch === " ") return;
        const cx = ox + i * zw + zw / 2;
        if (d.modus === "punkte") {
          const k = +ch, sp = k > 5 ? 5 : k, pr = 1.15;
          for (let j = 0; j < k; j++) svg += S.kreis(cx - (Math.min(5, k) - 1) * 1.35 + (j % 5) * 2.7, y + rh / 2 + (k > 5 ? (j < 5 ? -1.5 : 1.5) : 0), pr, { fill: FARBE.linie, farbe: "none" });
          void sp;
          if (c.loes) svg += txt(ox + n * zw + zahlW / 2, y + rh * .68, zahl(v), { fam: c.fam, size: fs, anchor: "mitte", farbe: L });
        } else if (d.modus === "ziffern") {
          svg += txt(cx, y + rh * .7, ch, { fam: c.fam, size: fs, anchor: "mitte" });
          if (c.loes && i === 0) svg += txt(ox + n * zw + zahlW / 2, y + rh * .7, zahl(v), { fam: c.fam, size: fs, anchor: "mitte", farbe: L });
        } else if (c.loes) svg += txt(cx, y + rh * .7, ch, { fam: c.fam, size: fs, anchor: "mitte", farbe: L });
      });
      if (d.modus === "zahl") svg += txt(ox + n * zw + zahlW / 2, y + rh * .7, zahl(v), { fam: c.fam, size: fs, anchor: "mitte" });
    });
    const H = kh + d.items.length * rh;
    for (let r = 0; r <= d.items.length + 1; r++) { const y = r === 0 ? 0 : kh + (r - 1) * rh; svg += S.linie(ox, y, ox + W, y, { d: r <= 1 ? .45 : .3 }); }
    for (let i = 0; i <= n + 1; i++) { const xx = i <= n ? ox + i * zw : ox + W; svg += S.linie(xx, 0, xx, H, { d: i === n || i === 0 || i === n + 1 ? .45 : .3 }); }
    return { h: H, svg, br: d.items.map((_, r) => kh + (r + 1) * rh) };
  },
});

/* ---------- Uhr ---------- */
const STUNDENWORT = ["zwölf", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf"];
function uhrGen(d) {
  d.items = Array.from({ length: d.n || 6 }, () => {
    const h = z(1, 12);
    const m = { stunde: 0, halb: wahl([0, 30]), viertel: wahl([0, 15, 30, 45]), "5min": z(0, 11) * 5, minute: z(0, 59) }[d.genau] ?? 0;
    return [h, m];
  });
}
const zeitText = (h, m, art) => {
  if (art === "digital") return `${h}:${String(m).padStart(2, "0")} Uhr`;
  const n = STUNDENWORT[h % 12 + 1] === undefined ? "" : STUNDENWORT[(h % 12) + 1];
  if (m === 0) return `${STUNDENWORT[h]} Uhr`;
  if (m === 30) return `halb ${n}`;
  if (m === 15) return `Viertel nach ${STUNDENWORT[h]}`;
  if (m === 45) return `Viertel vor ${n}`;
  if (m < 30) return `${m} nach ${STUNDENWORT[h]}`;
  return `${60 - m} vor ${n}`;
};
function uhrSvg(cx, cy, r, h, m, zeiger, farbe, c) {
  let s = S.kreis(cx, cy, r, { d: .5 });
  for (let i = 0; i < 60; i++) { const a = i * Math.PI / 30, gross = i % 5 === 0; s += S.linie(cx + Math.sin(a) * r * (gross ? .84 : .91), cy - Math.cos(a) * r * (gross ? .84 : .91), cx + Math.sin(a) * r * .97, cy - Math.cos(a) * r * .97, { d: gross ? .4 : .2 }); }
  for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; s += txt(cx + Math.sin(a) * r * .68, cy - Math.cos(a) * r * .68 + r * .09, String(i), { fam: c.fam, size: r * .25 / PT, anchor: "mitte" }); }
  if (zeiger) {
    const am = m * Math.PI / 30, ah = ((h % 12) + m / 60) * Math.PI / 6;
    s += `<line x1="${r2(cx)}" y1="${r2(cy)}" x2="${r2(cx + Math.sin(ah) * r * .5)}" y2="${r2(cy - Math.cos(ah) * r * .5)}" stroke="${farbe}" stroke-width="${r2(r * .065)}" stroke-linecap="round"/>`;
    s += `<line x1="${r2(cx)}" y1="${r2(cy)}" x2="${r2(cx + Math.sin(am) * r * .78)}" y2="${r2(cy - Math.cos(am) * r * .78)}" stroke="${farbe}" stroke-width="${r2(r * .04)}" stroke-linecap="round"/>`;
  }
  return s + S.kreis(cx, cy, r * .045, { fill: FARBE.linie, farbe: "none" });
}
baustein("uhr", {
  name: "Uhr", kat: "mathe", such: "uhrzeit zeit ablesen", ic: "M12 3a9 9 0 1 0 .01 0M12 7v5l3 2",
  neu: () => ({ anw: "Wie spät ist es?", n: 6, genau: "halb", modus: "ablesen", text: "wort", groesse: 32 }),
  anw: "Wie spät ist es?",
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["ablesen", "Ablesen"], ["zeichnen", "Zeiger zeichnen"]] },
    { t: "wahl", k: "genau", l: "Genauigkeit", o: [["stunde", "Volle"], ["halb", "Halbe"], ["viertel", "Viertel"], ["5min", "5 Minuten"], ["minute", "Minute"]], gen: true },
    { t: "wahl", k: "text", l: "Uhrzeit als", o: [["wort", "Worte"], ["digital", "Ziffern"]] },
    { t: "zahl", k: "groesse", l: "Größe (mm)", min: 20, max: 80, step: 2 },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 16, gen: true }, { t: "wuerfel" }],
  gen: uhrGen,
  render(d, c) {
    if (!d.items) uhrGen(d);
    const D = d.groesse || 32, r = D / 2, unten = 11, gap = 8, R = raster(d.items.length, c.w, D, gap), hh = D + unten;
    const fs = Math.min(c.size, 5.2 / PT);
    let svg = "";
    d.items.forEach(([h, m], i) => {
      const p = R.pos(i), cx = p.x + R.zw / 2, cy = p.z * (hh + gap) + r;
      const zeig = d.modus === "ablesen";
      svg += uhrSvg(cx, cy, r, h, m, zeig || c.loes, zeig ? FARBE.linie : L, c);
      const ly = cy + r + 8, bw = Math.min(R.zw, 40);
      if (zeig) {
        svg += S.linie(cx - bw / 2, ly, cx + bw / 2, ly, { d: .3 });
        if (c.loes) svg += txt(cx, ly - 1.2, zeitText(h, m, d.text), { fam: c.fam, size: fs, anchor: "mitte", farbe: L });
      } else svg += txt(cx, ly - 1.2, zeitText(h, m, d.text), { fam: c.fam, size: fs, anchor: "mitte" });
    });
    return { h: R.zeilen * (hh + gap) - gap, svg, br: Array.from({ length: R.zeilen }, (_, i) => (i + 1) * (hh + gap) - gap) };
  },
});

/* ---------- Geld ---------- */
const GELD = [[10000, "100 €", "s", "#a8d5a2"], [5000, "50 €", "s", "#f3c08b"], [2000, "20 €", "s", "#a9c6ee"], [1000, "10 €", "s", "#f1a7a0"], [500, "5 €", "s", "#cfcfcf"],
  [200, "2 €", "m2"], [100, "1 €", "m1"], [50, "50 ct", "g", 4.3], [20, "20 ct", "g", 4], [10, "10 ct", "g", 3.6], [5, "5 ct", "k", 3.8], [2, "2 ct", "k", 3.4], [1, "1 ct", "k", 3]];
function zerlege(betrag) {
  const out = []; let r = betrag;
  for (const g of GELD) while (r >= g[0]) { out.push(g); r -= g[0]; }
  // ein Stück zur Abwechslung aufteilen
  return out;
}
function geldGen(d) {
  const max = (d.max || 10) * 100;
  d.items = Array.from({ length: d.n || 4 }, () => { let v = z(d.max > 20 ? 500 : 30, max); if (!d.cent) v = Math.max(100, Math.round(v / 100) * 100); else v = Math.round(v / 5) * 5; return v; });
}
const euro = v => v % 100 === 0 ? `${v / 100} €` : v < 100 ? `${v} ct` : `${kom(v / 100)} €`;
function geldStueck(g, xx, y) {
  const [, name, art] = g;
  if (art === "s") { const w = 22, h = 11.5; return { w, h, svg: S.rect(xx, y, w, h, { fill: g[3], d: .3, rx: .8 }) + S.rect(xx + 1.5, y + 1.5, w - 3, h - 3, { d: .2, rx: .5 }) + txt(xx + w / 2, y + h * .66, name, { fam: "Andika", size: 9.5, b: true, anchor: "mitte" }) }; }
  const r = art === "m2" ? 4.7 : art === "m1" ? 4.4 : g[3];
  const aussen = art === "m2" ? "#d9d9d9" : art === "m1" ? "#e8c35a" : art === "g" ? "#e8c35a" : "#d08a5b";
  const innen = art === "m2" ? "#e8c35a" : art === "m1" ? "#d9d9d9" : null;
  let svg = S.kreis(xx + r, y + r, r, { fill: aussen, d: .3 });
  if (innen) svg += S.kreis(xx + r, y + r, r * .68, { fill: innen, d: .2 });
  svg += txt(xx + r, y + r + r * .28, name.replace(" ct", "").replace(" €", "€"), { fam: "Andika", size: r * .62 / PT * (art === "k" || art === "g" ? 1 : .95), b: true, anchor: "mitte" });
  return { w: 2 * r, h: 2 * r, svg };
}
baustein("geld", {
  name: "Geld", kat: "mathe", such: "euro cent münzen scheine", ic: "M9 8a5 5 0 1 0 .01 0M15 9a5 5 0 1 1-2 9.6",
  neu: () => ({ anw: "Wie viel Geld ist es?", n: 4, max: 10, cent: true, modus: "zaehlen" }),
  anw: "Wie viel Geld ist es?",
  f: [{ t: "wahl", k: "modus", l: "Aufgabe", o: [["zaehlen", "Zählen"], ["legen", "Legen"]] }, { t: "zahl", k: "max", l: "Bis … Euro", min: 1, max: 200, gen: true },
    { t: "an", k: "cent", l: "Mit Cent", gen: true }, { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 10, gen: true }, { t: "wuerfel" }],
  gen: geldGen,
  render(d, c) {
    if (!d.items) geldGen(d);
    const fs = Math.min(c.size, 5.4 / PT), zeilenH = [];
    let svg = "", y = 0;
    d.items.forEach(v => {
      const stuecke = zerlege(v); let xx = 0, h = 10, zeilenY = y, maxH = 0; const teile = [];
      let maxX = 0;
      for (const g of stuecke) { const s = geldStueck(g, 0, 0); if (xx + s.w > c.w - 45) { zeilenY += maxH + 2; xx = 0; maxH = 0; } teile.push({ g, x: xx, y: zeilenY }); xx += s.w + 1.6; maxH = Math.max(maxH, s.h); maxX = Math.max(maxX, xx); }
      const ax = Math.min(c.w - 42, maxX + 4);
      h = zeilenY - y + maxH;
      if (d.modus === "zaehlen") {
        for (const t of teile) svg += geldStueck(t.g, t.x, t.y).svg;
        svg += txt(ax, y + h / 2 + 2, "=", { fam: c.fam, size: c.size }) + S.linie(ax + 6, y + h / 2 + 3, ax + 36, y + h / 2 + 3, { d: .3 });
        if (c.loes) svg += txt(ax + 21, y + h / 2 + 1.8, euro(v), { fam: c.fam, size: fs, anchor: "mitte", farbe: L });
      } else {
        const bh = Math.max(16, h + 4);
        svg += txt(0, y + bh / 2 + 2, euro(v), { fam: c.fam, size: c.size, b: true }) + S.rect(30, y, c.w - 30, bh, { d: .3, rx: 1.5, strich: "1.5 1" });
        if (c.loes) { let lx = 33; for (const t of teile) { const s = geldStueck(t.g, lx, y + 2 + (t.y - y)); svg += `<g opacity=".75">${s.svg}</g>`; lx += s.w + 1.6; if (lx > c.w - 20) lx = 33; } }
        h = bh;
      }
      y += h + 6; zeilenH.push(y - 6);
    });
    return { h: y - 6, svg, br: zeilenH };
  },
});

/* ---------- Zwanzigerfeld / Plättchen ---------- */
function feldGen(d) { const max = d.feld === "10" ? 10 : d.feld === "100" ? 100 : 20; d.items = Array.from({ length: d.n || 4 }, () => z(1, max)); }
baustein("zwanzigerfeld", {
  name: "Zwanzigerfeld", kat: "mathe", such: "zehnerfeld hunderterfeld plättchen mengen anzahl", ic: "M3 7h18v10H3zM3 12h18M13 7v10M6 9.5h.01M9 9.5h.01",
  neu: () => ({ anw: "Wie viele Plättchen sind es?", feld: "20", n: 4, modus: "anzahl" }),
  anw: "Wie viele Plättchen sind es?",
  f: [{ t: "wahl", k: "feld", l: "Feld", o: [["10", "Zehner"], ["20", "Zwanziger"], ["100", "Hunderter"]], gen: true },
    { t: "wahl", k: "modus", l: "Aufgabe", o: [["anzahl", "Anzahl schreiben"], ["malen", "Plättchen malen"]] }, { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 12, gen: true }, { t: "wuerfel" }],
  gen: feldGen,
  render(d, c) {
    if (!d.items) feldGen(d);
    const sp = d.feld === "100" ? 10 : 10, zl = d.feld === "10" ? 1 : d.feld === "20" ? 2 : 10, k = d.feld === "100" ? 5 : 6.5;
    const fw = sp * k, fh = zl * k, bw = 14, gap = 10, ww = fw + bw + 6, R = raster(d.items.length, c.w, ww, gap), hh = fh;
    const fs = Math.min(c.size, 5.4 / PT);
    let svg = "";
    d.items.forEach((v, i) => {
      const p = R.pos(i), ox = p.x + (R.zw - ww) / 2, oy = p.z * (hh + gap);
      svg += S.rect(ox, oy, fw, fh, { d: .45 });
      for (let s = 1; s < sp; s++) svg += S.linie(ox + s * k, oy, ox + s * k, oy + fh, { d: s === 5 ? .6 : .25 });
      for (let r = 1; r < zl; r++) svg += S.linie(ox, oy + r * k, ox + fw, oy + r * k, { d: r === 5 ? .6 : .25 });
      const zeig = d.modus === "anzahl";
      for (let j = 0; j < v; j++) { const r = Math.floor(j / sp), s = j % sp; if (zeig || c.loes) svg += S.kreis(ox + s * k + k / 2, oy + r * k + k / 2, k * .36, { fill: zeig ? "#d8483e" : L, farbe: "none" }); }
      const bx = ox + fw + 6, by = oy + fh / 2 - 4.5;
      if (zeig) { svg += S.rect(bx, by, bw, 9, { d: .35, rx: .8 }); if (c.loes) svg += txt(bx + bw / 2, by + 6.4, String(v), { fam: c.fam, size: fs, anchor: "mitte", farbe: L }); }
      else svg += txt(bx + bw / 2, by + 6.4, String(v), { fam: c.fam, size: fs, anchor: "mitte", b: true });
    });
    return { h: R.zeilen * (hh + gap) - gap, svg, br: Array.from({ length: R.zeilen }, (_, i) => (i + 1) * (hh + gap) - gap) };
  },
});

/* ---------- Punktefeld / Spiegeln ---------- */
function spiegelGen(d) {
  const hw = Math.floor(d.breite / 2), pkte = [];
  if (d.achse === "keine") { d.figur = []; return; }
  // Linienzug von der Achse weg und zurück, entlang der Achse fortschreitend (überschneidungsfrei)
  const lang = d.achse === "senkrecht" ? d.hoehe : d.breite, kurz = d.achse === "senkrecht" ? hw : Math.floor(d.hoehe / 2);
  const n = Math.min(z(3, 5), Math.max(2, lang - 1));
  const ps = mischen([...Array(Math.max(1, lang - 1)).keys()].map(i => i + 1)).slice(0, n + 1).sort((x, y) => x - y);
  pkte.push([0, ps[0]]);
  for (let i = 1; i < ps.length - 1; i++) pkte.push([z(1, Math.max(1, kurz - 1)), ps[i]]);
  pkte.push([0, ps[ps.length - 1]]);
  d.figur = pkte;
}
baustein("punktfeld", {
  name: "Spiegeln und Zeichnen", kat: "mathe", such: "punktefeld geobrett karo symmetrie achse geometrie", ic: "M12 3v18M5 7h.01M5 12h.01M5 17h.01M8 9.5h.01M16 9.5h.01M19 7h.01M19 12h.01M19 17h.01",
  neu: () => ({ anw: "Zeichne das Spiegelbild.", art: "karo", breite: 16, hoehe: 10, achse: "senkrecht", k: 5 }),
  anw: "Zeichne das Spiegelbild.",
  f: [{ t: "wahl", k: "art", l: "Raster", o: [["karo", "Karo"], ["punkte", "Punkte"]] }, { t: "wahl", k: "achse", l: "Spiegelachse", o: [["senkrecht", "Senkrecht"], ["waagerecht", "Waagerecht"], ["keine", "Keine"]], gen: true },
    { t: "zahl", k: "breite", l: "Breite (Kästchen)", min: 4, max: 40, step: 2, gen: true }, { t: "zahl", k: "hoehe", l: "Höhe (Kästchen)", min: 2, max: 40, step: 2, gen: true },
    { t: "wahl", k: "k", l: "Kästchen", o: [["5", "5 mm"], ["7", "7 mm"], ["10", "10 mm"]] }, { t: "wuerfel", wenn: d => d.achse !== "keine" }],
  gen: spiegelGen,
  render(d, c) {
    if (!d.figur) spiegelGen(d);
    const k = +d.k || 5, bw = Math.min(d.breite, Math.floor(c.w / k)), W = bw * k, H = d.hoehe * k, ox = (c.w - W) / 2;
    let svg = "";
    if (d.art === "karo") svg += S.karo(ox, 0, W, H, k, { farbe: "#a9b6c2" });
    else for (let i = 0; i <= bw; i++) for (let j = 0; j <= d.hoehe; j++) svg += S.kreis(ox + i * k, j * k, .35, { fill: FARBE.linie, farbe: "none" });
    if (d.achse !== "keine") {
      const ax = ox + Math.floor(bw / 2) * k, ay = Math.floor(d.hoehe / 2) * k;
      if (d.achse === "senkrecht") svg += S.linie(ax, -2, ax, H + 2, { d: .7, farbe: "#2d6cdf" });
      else svg += S.linie(ox - 2, ay, ox + W + 2, ay, { d: .7, farbe: "#2d6cdf" });
      const punkt = ([q, p], sp) => d.achse === "senkrecht" ? [ax + (sp ? q : -q) * k, p * k] : [ox + p * k, ay + (sp ? q : -q) * k];
      const zug = (sp, farbe) => S.pfad((d.figur || []).map((pt, i) => { const [xx, yy] = punkt(pt, sp); return (i ? "L" : "M") + r2(xx) + " " + r2(yy); }).join(""), { farbe, d: .6 });
      svg += zug(false, FARBE.tinte);
      if (c.loes) svg += zug(true, L);
    }
    return { h: H, svg };
  },
});

/* ---------- Rechentabelle ---------- */
function tabGen(d) {
  const max = d.max || 10;
  d.oben = mischen([...Array(max).keys()].map(i => i + 1)).slice(0, d.spalten || 4);
  d.links = mischen([...Array(max).keys()].map(i => i + 1)).slice(0, d.zeilen || 4);
}
baustein("rechentabelle", {
  name: "Rechentabelle", kat: "mathe", such: "plustabelle maltabelle einmaleins", ic: "M4 4h16v16H4zM4 9h16M9 4v16M5.5 6.5h2M6.5 5.5v2",
  neu: () => ({ anw: "Fülle die Tabelle aus.", op: "+", max: 10, zeilen: 4, spalten: 4 }),
  anw: "Fülle die Tabelle aus.",
  f: [{ t: "wahl", k: "op", l: "Rechenart", o: [["+", "Plus"], ["·", "Mal"]] }, { t: "zahl", k: "max", l: "Zahlen bis", min: 5, max: 100, gen: true },
    { t: "zahl", k: "zeilen", l: "Zeilen", min: 1, max: 10, gen: true }, { t: "zahl", k: "spalten", l: "Spalten", min: 1, max: 10, gen: true }, { t: "wuerfel" }],
  gen: tabGen,
  render(d, c) {
    if (!d.oben) tabGen(d);
    const sp = d.oben.length + 1, zl = d.links.length + 1, k = Math.min(16, c.w / sp), h = 9, ox = (c.w - sp * k) / 2;
    const fs = Math.min(c.size, 5.4 / PT);
    let svg = S.rect(ox, 0, sp * k, h, { fill: "#eef1f4", farbe: "none" }) + S.rect(ox, 0, k, zl * h, { fill: "#eef1f4", farbe: "none" });
    svg += txt(ox + k / 2, h * .7, d.op, { fam: c.fam, size: fs, b: true, anchor: "mitte" });
    d.oben.forEach((v, i) => { svg += txt(ox + (i + 1.5) * k, h * .7, String(v), { fam: c.fam, size: fs, b: true, anchor: "mitte" }); });
    d.links.forEach((v, j) => {
      svg += txt(ox + k / 2, (j + 1) * h + h * .7, String(v), { fam: c.fam, size: fs, b: true, anchor: "mitte" });
      if (c.loes) d.oben.forEach((o, i) => { svg += txt(ox + (i + 1.5) * k, (j + 1) * h + h * .7, String(d.op === "+" ? v + o : v * o), { fam: c.fam, size: fs, anchor: "mitte", farbe: L }); });
    });
    for (let i = 0; i <= sp; i++) svg += S.linie(ox + i * k, 0, ox + i * k, zl * h, { d: i <= 1 || i === sp ? .45 : .3 });
    for (let j = 0; j <= zl; j++) svg += S.linie(ox, j * h, ox + sp * k, j * h, { d: j <= 1 || j === zl ? .45 : .3 });
    return { h: zl * h, svg };
  },
});

AB.paeckchenArten = ARTEN; AB.paeckchenName = ARTNAME;
})();
