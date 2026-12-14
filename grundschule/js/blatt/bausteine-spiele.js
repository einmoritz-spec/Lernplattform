/* Arbeitsblatt – Spielkarten zum Ausschneiden: Memory und Domino
   Paare: Aufgabe – Ergebnis (Rechenaufgaben ohne doppelte Ergebnisse), Bild – Wort und Bild – Bild (aus den Bildersätzen).
   Domino als Ringdomino (das letzte Kärtchen passt wieder an das erste) oder mit Start und Ziel. */
(() => {
"use strict";
const { txt, txtBreite, S, FARBE, PT, r2, mischen, baustein } = AB;
const L = FARBE.loes, SCHNITT = { strich: "1.5 1", d: .3, farbe: FARBE.grau };

const SAETZE = () => AB.bildsaetze || {};
const satzVon = d => SAETZE()[d.satz] || SAETZE().gartengeraete || Object.values(SAETZE())[0];
const quelle = (s, it) => s.ordner + it.f + (s.endung || ".png");
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

/* ---------- Rechenaufgaben ---------- */
const RECHNEN = [
  ["plus10", "Plus bis 10"], ["minus10", "Minus bis 10"], ["plus20", "Plus bis 20"], ["minus20", "Minus bis 20"], ["pm20", "Plus und minus bis 20"],
  ["plus100", "Plus bis 100"], ["minus100", "Minus bis 100"], ["mal", "Einmaleins"], ["geteilt", "Geteilt (Einmaleins)"], ["malgeteilt", "Mal und geteilt"],
];
function aufgabe(art) {
  const p = (m, min = 1) => { const a = rnd(min, m - min), b = rnd(min, m - a); return [`${a} + ${b}`, a + b]; };
  const m = (max) => { const a = rnd(2, max), b = rnd(1, a - 1); return [`${a} − ${b}`, a - b]; };
  const mal = () => { const a = rnd(2, 10), b = rnd(2, 10); return [`${a} · ${b}`, a * b]; };
  const gt = () => { const a = rnd(2, 10), b = rnd(2, 10); return [`${a * b} : ${a}`, b]; };
  const z = { plus10: () => p(10), minus10: () => m(10), plus20: () => p(20, 2), minus20: () => m(20), plus100: () => p(100, 5), minus100: () => { const a = rnd(20, 100), b = rnd(5, a - 5); return [`${a} − ${b}`, a - b]; },
    mal, geteilt: gt };
  if (art === "pm20") return Math.random() < .5 ? z.plus20() : z.minus20();
  if (art === "malgeteilt") return Math.random() < .5 ? mal() : gt();
  return (z[art] || z.plus20)();
}
/* n Paare mit verschiedenen Ergebnissen (sonst wäre beim Spielen nicht eindeutig, was zusammengehört) */
function rechenPaare(art, n) {
  const ergs = new Set(), auf = new Set(), out = [];
  for (let t = 0; out.length < n && t < 3000; t++) { const [a, e] = aufgabe(art); if (ergs.has(e) || auf.has(a)) continue; ergs.add(e); auf.add(a); out.push({ a, e: String(e) }); }
  return out;
}
const maxPaare = art => ({ plus10: 9, minus10: 9, plus20: 16, minus20: 18, pm20: 18 }[art] || 24);

/* ---------- gemeinsame Felder ---------- */
const PAARE = [["aufgabe", "Aufgabe – Ergebnis"], ["bildwort", "Bild – Wort"], ["bildbild", "Bild – Bild"]];
const satzFeld = { t: "katwahl", k: "satz", l: "Bilder", get o() { const g = {}; for (const [k, v] of Object.entries(SAETZE())) (g[v.kat || "Weitere"] ||= []).push([k, v.name]); return Object.entries(g); }, gen: true, wenn: d => d.paare !== "aufgabe" };
const felder = (extra = []) => [
  { t: "wahl", k: "paare", l: "Paare", o: PAARE, gen: true },
  { t: "wahl", k: "rechnen", l: "Aufgaben", o: RECHNEN, gen: true, wenn: d => d.paare === "aufgabe" },
  satzFeld,
  { t: "zahl", k: "n", l: "Anzahl Paare", min: 3, max: 24, gen: true },
  ...extra,
  { t: "an", k: "artikel", l: "Mit Artikel (der, die, das)", wenn: d => d.paare === "bildwort" },
  { t: "wuerfel", l: "Neu mischen" },
];
function erzeuge(d) {
  if (d.paare === "aufgabe") { d.p = rechenPaare(d.rechnen || "plus20", Math.min(+d.n || 8, maxPaare(d.rechnen))); }
  else { const s = satzVon(d); d.p = mischen(s.items).slice(0, Math.min(+d.n || 8, s.items.length)).map(it => ({ f: it.f })); }
  d.n = d.p.length;
  d.mix = Array.from({ length: 2 * d.p.length + 2 }, () => Math.random());
}
const itemVon = (d, f) => satzVon(d).items.find(it => it.f === f);
const wortVon = (d, it) => (d.artikel && it.a ? it.a + " " : "") + it.w;

const passt = (t, w, h, c) => Math.min(c.size * 1.3, h * .42 / PT, (w - 4) / Math.max(1, txtBreite(t, { fam: c.fam, size: 1 })));
/* alle Texte möglichst gleich groß; nur Ausreißer (sehr lange Wörter) werden kleiner */
function einheitlich(teile, w, h, c) {
  const ts = teile.filter(t => t && t.t); if (!ts.length) return;
  const g = Math.max(Math.min(...ts.map(t => passt(t.t, w, h, c))), c.size * .95);
  ts.forEach(t => { t.sz = g; });
}
/* Inhalt einer Kartenhälfte zeichnen: {t: Text} oder {bild: item} */
function inhalt(d, c, x, y, w, h, teil) {
  if (!teil) return "";
  if (teil.leer) return txt(x + w / 2, y + h / 2 + c.size * PT * .3, teil.leer, { fam: c.fam, size: Math.min(c.size, h * .32 / PT), anchor: "mitte", b: true, farbe: FARBE.grau });
  if (teil.bild) { const g = Math.min(w, h) * .8, s = satzVon(d); return S.bild(quelle(s, teil.bild), x + (w - g) / 2, y + (h - g) / 2, g, g); }
  const t = teil.t, sz = Math.min(passt(t, w, h, c), teil.sz || 99);
  return txt(x + w / 2, y + h / 2 + sz * PT * .35, t, { fam: c.fam, size: sz, anchor: "mitte" });
}
/* beide Seiten eines Paares */
function seiten(d, p) {
  if (d.paare === "aufgabe") return [{ t: p.a }, { t: p.e }];
  const it = itemVon(d, p.f); if (!it) return [{ t: "?" }, { t: "?" }];
  return d.paare === "bildbild" ? [{ bild: it }, { bild: it }] : [{ bild: it }, { t: wortVon(d, it) }];
}
const nachMix = (arr, mix) => arr.map((x, i) => [x, mix?.[i] ?? Math.random()]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
const rotNr = (x, y, n, c) => txt(x, y, String(n), { fam: c.fam, size: Math.max(6, c.size * .55), anchor: "rechts", farbe: L });

/* Raster aus Karten mit gestrichelten Schnittlinien (gemeinsame Kanten nur einmal) */
function kartenRaster(n, sp, kw, kh, x0) {
  const zeilen = Math.ceil(n / sp), voll = n % sp || sp; let svg = "";
  for (let z = 0; z <= zeilen; z++) { const bis = z === zeilen ? voll : z === 0 ? Math.min(sp, n) : sp; svg += S.linie(x0, z * kh, x0 + bis * kw, z * kh, SCHNITT); }
  for (let s = 0; s <= Math.min(sp, n); s++) { const tief = s <= voll ? zeilen : zeilen - 1; svg += S.linie(x0 + s * kw, 0, x0 + s * kw, tief * kh, SCHNITT); }
  return { svg, zeilen };
}

/* ---------- Memory ---------- */
baustein("memory", {
  name: "Memory", kat: "quiz", ohneBeispiel: true, such: "memory paare kärtchen karten ausschneiden spiel aufgabe ergebnis bild wort einmaleins",
  ic: "M3 4h8v8H3zM13 4h8v8h-8zM3 14h8v6H3zM13 14h8v6h-8zM6 7.5h2M16 8h2",
  neu: () => ({ anw: "Schneide die Karten aus. Spielt Memory: Findet die Paare.", sym: ["schneiden"], paare: "aufgabe", rechnen: "plus20", satz: "gartengeraete", n: 8, gr: 30 }),
  anw: "Schneide die Karten aus. Spielt Memory: Findet die Paare.",
  f: felder([{ t: "zahl", k: "gr", l: "Kartengröße (mm)", min: 20, max: 60, step: 2 }]),
  gen: erzeuge,
  render(d, c) {
    if (!d.p) erzeuge(d);
    const g = Math.max(20, +d.gr || 30), sp = Math.max(1, Math.floor(c.w / g)), k = Math.min(g, c.w / sp), x0 = (c.w - sp * k) / 2;
    const karten = nachMix(d.p.flatMap((p, i) => seiten(d, p).map(s => ({ s, i }))), d.mix);
    einheitlich(karten.map(ka => ka.s), k - 2, k - 2, c);
    let svg = "";
    karten.forEach((ka, n) => {
      const x = x0 + (n % sp) * k, y = Math.floor(n / sp) * k;
      svg += inhalt(d, c, x + 1, y + 1, k - 2, k - 2, ka.s);
      if (c.loes) svg += rotNr(x + k - 1.5, y + 4, ka.i + 1, c);
    });
    const R = kartenRaster(karten.length, sp, k, k, x0);
    return { h: R.zeilen * k, svg: svg + R.svg, br: Array.from({ length: R.zeilen }, (_, z) => (z + 1) * k) };
  },
});

/* ---------- Domino ---------- */
baustein("domino", {
  name: "Domino", kat: "quiz", ohneBeispiel: true, such: "domino ringdomino kärtchen karten ausschneiden spiel aufgabe ergebnis bild wort legen",
  ic: "M2 8h20v8H2zM12 8v8M5.5 11h3M15 10.5l2 3M17 10.5l-2 3",
  neu: () => ({ anw: "Schneide die Dominokarten aus. Lege sie so aneinander, dass immer zwei Seiten zusammenpassen.", sym: ["schneiden"], paare: "aufgabe", rechnen: "plus20", satz: "gartengeraete", n: 10, form: "ring", gr: 22 }),
  anw: "Schneide die Dominokarten aus. Lege sie so aneinander, dass immer zwei Seiten zusammenpassen.",
  f: felder([{ t: "wahl", k: "form", l: "Form", o: [["ring", "Ring"], ["start", "Mit Start und Ziel"]], std: "ring" }, { t: "zahl", k: "gr", l: "Kartenhöhe (mm)", min: 16, max: 40, step: 2 }]),
  gen: erzeuge,
  render(d, c) {
    if (!d.p) erzeuge(d);
    const ring = d.form !== "start", n = d.p.length, S2 = d.p.map(p => seiten(d, p));
    /* Karte i: links die Antwort zu Paar i−1, rechts die Frage von Paar i */
    const karten = [];
    for (let i = 0; i < n; i++) karten.push({ i, l: i ? S2[i - 1][1] : ring ? S2[n - 1][1] : { leer: "Start" }, r: S2[i][0] });
    if (!ring) karten.push({ i: n, l: S2[n - 1][1], r: { leer: "Ziel" } });
    const reihe = nachMix(karten, d.mix);
    const kh = Math.max(16, +d.gr || 22), texte = reihe.flatMap(ka => [ka.l, ka.r]).filter(t => t?.t);
    const noetig = Math.max(0, ...texte.map(t => txtBreite(t.t, { fam: c.fam, size: c.size }))) + 6, kw0 = Math.min(c.w, Math.max(kh * 2, noetig * 2)), sp = Math.max(1, Math.floor(c.w / kw0)), kw = Math.min(kw0 * 1.25, c.w / sp), x0 = (c.w - sp * kw) / 2;
    reihe.forEach(ka => { ka.l = ka.l && { ...ka.l }; ka.r = ka.r && { ...ka.r }; });
    einheitlich(reihe.flatMap(ka => [ka.l, ka.r]), kw / 2 - 2, kh - 2, c);
    let svg = "";
    reihe.forEach((ka, m) => {
      const x = x0 + (m % sp) * kw, y = Math.floor(m / sp) * kh;
      svg += S.linie(x + kw / 2, y + 2, x + kw / 2, y + kh - 2, { d: .3, farbe: FARBE.linie });
      svg += inhalt(d, c, x + 1, y + 1, kw / 2 - 2, kh - 2, ka.l) + inhalt(d, c, x + kw / 2 + 1, y + 1, kw / 2 - 2, kh - 2, ka.r);
      if (c.loes) svg += rotNr(x + kw - 1.5, y + 4, ka.i + 1, c);
    });
    const R = kartenRaster(reihe.length, sp, kw, kh, x0);
    return { h: R.zeilen * kh, svg: svg + R.svg, br: Array.from({ length: R.zeilen }, (_, z) => (z + 1) * kh) };
  },
});
})();
