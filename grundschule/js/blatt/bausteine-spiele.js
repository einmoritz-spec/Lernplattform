/* Arbeitsblatt – Spielkarten zum Ausschneiden: Memory, Domino und Kettenspiel „Ich habe – wer hat?“
   Paare: Aufgabe – Ergebnis (Rechenaufgaben ohne doppelte Ergebnisse), Bild – Wort und Bild – Bild (aus den Bildersätzen).
   Domino als Ringdomino (das letzte Kärtchen passt wieder an das erste) oder mit Start und Ziel. */
(() => {
"use strict";
const { txt, txtBreite, S, FARBE, PT, r2, mischen, baustein } = AB;
const L = FARBE.loes;

/* Bildersätze aus „Bild und Wort“ und den Steckbriefen (Fibeln); fürs Memory nur Sätze mit genug Bildern.
   Steckbriefe mit zweitem Bild (z. B. Baum und Blatt) bekommen es als f2 dazu. */
const MIN_BILDER = 8;
let ZWEI = false;
function zweitBilder() {
  if (ZWEI || !AB.STECKBRIEFE) return; ZWEI = true;
  const nach = new Map(AB.STECKBRIEFE.filter(x => x.bilder?.length > 1).map(x => [x.bilder[0].replace(/\.webp$/, ""), x.bilder[1].replace(/\.webp$/, "")]));
  for (const v of Object.values(AB.bildsaetze || {})) for (const it of v.items) if (nach.has(it.f) && it.f !== nach.get(it.f)) it.f2 = nach.get(it.f);
}
const SAETZE = () => { zweitBilder(); return Object.fromEntries(Object.entries(AB.bildsaetze || {}).filter(([k, v]) => v.items.length >= MIN_BILDER && !AB.bildsatzAus?.(k, v))); };
const satzVon = d => d.paare === "muell" ? AB.bildsaetze?.muell : SAETZE()[d.satz] || SAETZE().gartengeraete || Object.values(SAETZE())[0];
const quelle = (s, it, zwei) => s.ordner + (zwei ? it.f2 : it.f) + (s.endung ?? ".webp");
/* ---------- Müll und Mülltonnen (Praxis Grundschule 4/2025, M1 Müllsortierspiel, Westermann) ----------
   Zuordnung nach Verbraucherzentrale und Initiative „Mülltrennung wirkt“: Verpackungen aus Kunststoff, Metall und Verbund → Gelbe Tonne,
   Papier und Pappe → Papiertonne, Essensreste → Biotonne, alles andere (Taschentuch, Porzellan, Stifte) → Restmüll.
   Die kaputte Socke aus dem Material fehlt: Kleidung gehört in keine dieser Tonnen. */
const MUELL_ORDNER = "bilder/sachunterricht/muell/";
const TONNEN = { gelb: "Gelbe Tonne", papier: "Papiertonne", bio: "Biotonne", rest: "Restmüll" };
if (AB.PG && AB.bildsatz) AB.bildsatz("muell", AB.PG.muell); // nur mit Code: praxis-grundschule.js
const istMuell = d => d.paare === "muell";
const tonneBild = (d, t) => MUELL_ORDNER + "tonne-" + (t === "bio" ? "bio-" + (d.bio === "gruen" ? "gruen" : "braun") : t) + ".webp";
/* Reihenfolge so, dass nie zwei Teile derselben Tonne aufeinanderfolgen – sonst stünde auf einem Stein die Tonne neben ihrem eigenen Müll */
function muellReihe(l, ring) {
  const t = f => itemVon({ paare: "muell" }, f)?.t;
  for (let v = 0; v < 400; v++) {
    const r = mischen(l), ok = r.every((f, i) => (i === 0 ? (ring && r.length > 1 ? t(r[r.length - 1]) !== t(f) : true) : t(r[i - 1]) !== t(f)));
    if (ok) return r;
  }
  return mischen(l);
}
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
/* höchstens so viele Paare, wie es verschiedene Ergebnisse gibt (z. B. Plus bis 20: 4 … 20) */
const MAX_PAARE = { plus10: 9, minus10: 9, plus20: 17, minus20: 19, pm20: 20, geteilt: 9 };
const maxPaare = art => MAX_PAARE[art] || 24;
AB.SPIEL_RECHNEN = RECHNEN; AB.spielRechenPaare = rechenPaare;   // auch für den Rechenspaziergang (bausteine-knobeln.js)

/* ---------- gemeinsame Felder ---------- */
const PAARE = [["aufgabe", "Aufgabe – Ergebnis"], ["bildwort", "Bild – Wort"], ["bildbild", "Bild – Bild"], ["eigen", "Selbst eingeben"]];
const satzKey = d => istMuell(d) ? "muell" : d.satz;
const istBild = d => d.typ === "memory" || ["bildwort", "bildbild", "bildbildwort", "beidewort", "bildzwei", "zweiwort"].includes(d.paare);
/* Memory: jede Karte des Paars einzeln einstellbar – Bild, zweites Bild (z. B. Blatt statt Baum) oder Wort, Bild auf Wunsch mit Wort */
const SEITE_ALT = { bildwort: ["bild", "wort", 0, 0], bildbild: ["bild", "bild", 0, 0], bildbildwort: ["bild", "bild", 0, 1], beidewort: ["bild", "bild", 1, 1], bildzwei: ["bild", "bild2", 0, 0], zweiwort: ["bild", "bild2", 1, 1] };
function memSeiten(d) {
  if (!d.s1) { const a = SEITE_ALT[d.paare] || SEITE_ALT.bildwort; d.s1 = a[0]; d.s2 = a[1]; d.w1 = !!a[2]; d.w2 = !!a[3]; }
  if (!hatZwei(d)) { if (d.s1 === "bild2") d.s1 = "bild"; if (d.s2 === "bild2") d.s2 = "bild"; }
  if (d.s1 === "wort" && d.s2 === "wort") d.s2 = "bild";
  return [[d.s1, d.w1], [d.s2, d.w2]];
}
const zweiArt = d => d.typ === "memory" ? hatZwei(d) && (d.s1 === "bild2" || d.s2 === "bild2") : (d.paare === "bildzwei" || d.paare === "zweiwort");
/* Memory: nur Arten mit Bildern; „Baum und Blatt“ nur bei Sätzen mit zweitem Bild */
const MEMORY_PAARE = [["bildwort", "Bild – Wort"], ["bildbild", "Bild – gleiches Bild"], ["bildbildwort", "Bild – Bild mit Wort"], ["beidewort", "Beide mit Bild und Wort"]];
const hatZwei = d => satzVon(d).items.some(it => it.f2);
const satzFeld = { t: "katwahl", k: "satz", l: "Bilder", get o() { const g = {}; for (const [k, v] of Object.entries(SAETZE())) (g[v.kat || "Weitere"] ||= []).push([k, v.name]); return Object.entries(g); }, gen: true, wenn: istBild };
/* im Satz stehen immer alle Bilder; einzelne lassen sich ausblenden (mindestens eines bleibt) */
const bilderFeld = { t: "eigen", k: "bilder", l: "Bilder", wenn: d => istBild(d) || istMuell(d), html: d => { const s = satzVon(d), an = new Set(bilderVon(d));
  return `<div class="ab-seg mehr raster" style="--sp:2" data-mehrliste="bilder">${s.items.filter(it => !zweiArt(d) || it.f2).map(it => `<button data-v="${it.f}" class="${an.has(it.f) ? "an" : ""}">${it.w}</button>`).join("")}</div>`; } };
const bilderVon = d => { const s = satzVon(d), alle = s.items.filter(it => !zweiArt(d) || it.f2).map(it => it.f); if (d._satz !== satzKey(d) || !Array.isArray(d.bilder)) return alle; const l = d.bilder.filter(f => alle.includes(f)); return l.length ? l : alle; };
const eigenePaare = d => String(d.text || "").split("\n").map(z => z.trim()).filter(Boolean).map(z => { const i = z.indexOf("="); return i < 0 ? { a: z, e: "" } : { a: z.slice(0, i).trim(), e: z.slice(i + 1).trim() }; });
const felder = (o = {}) => [
  ...(o.paare ? [{ t: "wahl", k: "paare", l: "Paare", o: o.paare, gen: true, wenn: d => !hatZwei(d) },
    { t: "wahl", k: "paare", l: "Paare", o: [...o.paare, ["bildzwei", "Zwei Bilder (z. B. Baum – Blatt)"], ["zweiwort", "Zwei Bilder, beide mit Wort"]], gen: true, wenn: hatZwei }]
    : [{ t: "wahl", k: "paare", l: o.paareL || "Paare", o: [...PAARE, ...(o.mehrPaare || [])], gen: true }]),
  { t: "wahl", k: "rechnen", l: "Aufgaben", o: RECHNEN, gen: true, wenn: d => d.paare === "aufgabe" },
  /* Schieberegler endet dort, wo die gewählte Rechenart keine weiteren eindeutigen Paare mehr hergibt */
  ...[...new Set([...Object.values(MAX_PAARE), 24])].map(max => ({ t: "zahl", k: "n", l: o.nL || "Anzahl Paare", min: 3, max, gen: true, wenn: d => d.paare === "aufgabe" && maxPaare(d.rechnen || "plus20") === max })),
  { t: "zahl", k: "n", l: o.nL || "Anzahl Paare", min: 3, max: 17, gen: true, wenn: istMuell },
  { t: "wahl", k: "bio", l: "Biotonne", o: [["braun", "Braun"], ["gruen", "Grün"]], std: "braun", wenn: istMuell },
  { t: "an", k: "tonneWort", l: "Tonnen beschriften", standard: true, wenn: istMuell },
  { t: "an", k: "muellWort", l: "Wort unter dem Müll", standard: true, wenn: istMuell },
  { t: "lang", k: "text", l: o.textL || "Paare (Aufgabe = Antwort)", zeilen: 8, gen: true, wenn: d => d.paare === "eigen" },
  satzFeld, bilderFeld,
  ...(o.extra || []),
  { t: "an", k: "artikel", l: "Mit Artikel (der, die, das)", wenn: d => ["bildwort", "bildbildwort", "beidewort", "zweiwort"].includes(d.paare) || istMuell(d) && d.muellWort !== false },
  { t: "wuerfel", l: "Neu mischen" },
];
function erzeuge(d) {
  if (d.paare === "aufgabe") d.p = rechenPaare(d.rechnen || "plus20", Math.min(+d.n || 8, maxPaare(d.rechnen)));
  else if (d.paare === "eigen") d.p = eigenePaare(d);
  else if (istMuell(d)) {
    const l = bilderVon(d); d.bilder = l; d._satz = "muell";
    if (!d._muellGr) { d._muellGr = 1; if ((+d.gr || 22) < 30) d.gr = 30; }
    d.n = Math.max(3, Math.min(+d.n || 10, l.length)); d.p = muellReihe(mischen(l).slice(0, d.n), d.form !== "start").map(f => ({ f }));
  }
  else { if (d.typ !== "memory" && zweiArt(d) && !satzVon(d).items.some(it => it.f2)) d.paare = "bildwort"; const l = bilderVon(d); d.bilder = l; d._satz = d.satz; d.p = mischen(l).map(f => ({ f })); }
  if (d.paare === "aufgabe") d.n = d.p.length;
  d.mix = Array.from({ length: 2 * d.p.length + 2 }, () => Math.random());
}
const itemVon = (d, f) => satzVon(d).items.find(it => it.f === f);
const wortVon = (d, it) => (d.artikel && it.a ? it.a + " " : "") + it.w;

const passt = (t, w, h, c) => Math.min(c.size * 1.3, h * .42 / PT, (w - 4) / Math.max(1, txtBreite(t, { fam: c.fam, size: 1 })));
/* lange Namen (z. B. „Gestreifte Guatemala-Vogelspinne“) dürfen auf zwei Zeilen umbrechen – an Leerzeichen oder Bindestrich, möglichst gleich lang */
function umbruch(t, c) {
  const br = x => txtBreite(x, { fam: c.fam, size: 1 }); let best = null;
  for (let i = 1; i < t.length - 1; i++) {
    if (t[i] !== " " && t[i] !== "-") continue;
    const a = t.slice(0, t[i] === "-" ? i + 1 : i).trim(), b = t.slice(i + 1).trim(), m = Math.max(br(a), br(b));
    if (a && b && (!best || m < best.m)) best = { z: [a, b], m };
  }
  return best;
}
/* Schriftgröße für einen Text, bei Bedarf zweizeilig (teil.z) */
function groesse(teil, w, h, c) {
  const s1 = passt(teil.t, w, h, c); if (!teil.wrap || s1 >= c.size * .95) return { s: s1 };
  const u = umbruch(teil.t, c); if (!u) return { s: s1 };
  const s2 = Math.min(c.size * 1.3, h * .8 / (2.3 * PT), (w - 4) / Math.max(1, u.m));
  return s2 > s1 ? { s: s2, z: u.z } : { s: s1 };
}
/* alle Texte möglichst gleich groß; nur Ausreißer (sehr lange Wörter) werden kleiner */
function einheitlich(teile, w, h, c) {
  const ts = teile.filter(t => t && t.t); if (!ts.length) return;
  const gs = ts.map(t => groesse(t, w, h, c)), g = Math.max(Math.min(...gs.map(x => x.s)), c.size * .95);
  ts.forEach((t, i) => { t.sz = g; if (gs[i].z) { t.z = gs[i].z; t.zs = gs[i].s; } });
}
/* Inhalt einer Kartenhälfte zeichnen: {t: Text} oder {bild: item} */
function inhalt(d, c, x, y, w, h, teil) {
  if (!teil) return "";
  if (teil.leer) return txt(x + w / 2, y + h / 2 + c.size * PT * .3, teil.leer, { fam: c.fam, size: Math.min(c.size, h * .32 / PT), anchor: "mitte", b: true, farbe: FARBE.grau });
  if (teil.bild && teil.t) {
    /* Bild mit Wort darunter */
    const th = Math.min(h * .24, Math.max(4, (teil.sz || c.size) * PT * 1.5)), gw = w * .9, gh = h - th - 1.5, s = satzVon(d);
    const sz = Math.min(passt(teil.t, w, th / .42, c), teil.sz || 99);
    return S.bild(teil.src || quelle(s, teil.bild, teil.zwei), x + (w - gw) / 2, y + 1, gw, gh) + txt(x + w / 2, y + h - th * .35, teil.t, { fam: c.fam, size: sz, anchor: "mitte" });
  }
  /* Bild füllt die ganze Kartenhälfte (Seitenverhältnis bleibt) – breite Tiere werden sonst zu schmalen Streifen */
  if (teil.bild) { const bw = w * .9, bh = h * .84, s = satzVon(d); return S.bild(teil.src || quelle(s, teil.bild, teil.zwei), x + (w - bw) / 2, y + (h - bh) / 2, bw, bh); }
  const t = teil.t;
  if (teil.z) { const sz = Math.min(teil.sz || c.size, teil.zs || 99), zh = sz * PT * 1.15, y0 = y + h / 2 - zh / 2 + sz * PT * .35;
    return teil.z.map((z, i) => txt(x + w / 2, y0 + i * zh, z, { fam: c.fam, size: sz, anchor: "mitte" })).join(""); }
  const sz = Math.min(passt(t, w, h, c), teil.sz || 99);
  return txt(x + w / 2, y + h / 2 + sz * PT * .35, t, { fam: c.fam, size: sz, anchor: "mitte" });
}
/* beide Seiten eines Paares */
function seiten(d, p) {
  if (d.paare === "aufgabe" || d.paare === "eigen") return [{ t: p.a }, { t: p.e }];
  const it = itemVon(d, p.f); if (!it) return [{ t: "?" }, { t: "?" }];
  if (istMuell(d)) return [{ bild: it, ...(d.muellWort !== false ? { t: wortVon(d, it) } : {}) }, { bild: it, src: tonneBild(d, it.t), ...(d.tonneWort !== false ? { t: TONNEN[it.t] } : {}) }];
  if (d.typ === "memory") return memSeiten(d).map(([art, w]) => art === "wort" ? { t: wortVon(d, it) } : { bild: it, zwei: art === "bild2" && !!it.f2, ...(w ? { t: wortVon(d, it) } : {}) });
  if (d.paare === "bildbild") return [{ bild: it }, { bild: it }];
  if (d.paare === "bildbildwort") return [{ bild: it }, { bild: it, t: wortVon(d, it) }];
  if (d.paare === "beidewort") return [{ bild: it, t: wortVon(d, it) }, { bild: it, t: wortVon(d, it) }];
  if (d.paare === "bildzwei" && it.f2) return [{ bild: it }, { bild: it, zwei: true }];
  if (d.paare === "zweiwort" && it.f2) return [{ bild: it, t: wortVon(d, it) }, { bild: it, zwei: true, t: wortVon(d, it) }];
  return [{ bild: it }, { t: wortVon(d, it) }];
}
const nachMix = (arr, mix) => arr.map((x, i) => [x, mix?.[i] ?? Math.random()]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
const rotNr = (x, y, n, c) => txt(x, y, String(n), { fam: c.fam, size: Math.max(6, c.size * .55), anchor: "rechts", farbe: L });

/* ---------- Memory ---------- */
baustein("memory", {
  name: "Memory", kat: "quiz", ohneBeispiel: true, such: "memory paare kärtchen karten ausschneiden spiel aufgabe ergebnis bild wort einmaleins",
  ic: "M3 4h8v8H3zM13 4h8v8h-8zM3 14h8v6H3zM13 14h8v6h-8zM6 7.5h2M16 8h2",
  neu: () => ({ anw: "", sym: ["schneiden"], paare: "bild", s1: "bild", s2: "bild2", w1: false, w2: false, satz: "sb-baeume-laubbaeume", gr: 32 }),
  anw: "",
  f: [
    satzFeld,
    ...[1, 2].flatMap(n => {
      const l = n === 1 ? "Karte oben" : "Karte unten", o = [["bild", "Bild"], ["wort", "Wort"]], o2 = [["bild", "Bild"], ["bild2", "Zweites Bild (z. B. Blatt)"], ["wort", "Wort"]];
      return [{ t: "wahl", k: "s" + n, l, o, gen: true, wenn: d => (memSeiten(d), !hatZwei(d)) }, { t: "wahl", k: "s" + n, l, o: o2, gen: true, wenn: d => (memSeiten(d), hatZwei(d)) },
        { t: "an", k: "w" + n, l: "Wort unter dem Bild", wenn: d => d["s" + n] !== "wort" }];
    }),
    bilderFeld,
    { t: "an", k: "artikel", l: "Mit Artikel (der, die, das)", wenn: d => [1, 2].some(n => d["s" + n] === "wort" || d["w" + n]) || istMuell(d) },
    { t: "zahl", k: "gr", l: "Kartengröße (ca. mm)", min: 20, max: 60, step: 2 },
    { t: "wuerfel", l: "Neu mischen" },
  ],
  gen: erzeuge,
  blatt: () => AB.BOGEN_BLATT(6),
  /* Ausschneidebogen auf dem Papierraster (nur innen schneiden); jedes Paar steht senkrecht zusammen:
     oben die Aufgabe bzw. das Bild, direkt darunter die Antwort */
  render(d, c) {
    if (!d.p) erzeuge(d);
    const g = Math.max(20, +d.gr || 30), B0 = AB.bogen(c, d), paare = d.p.map(p => seiten(d, p));
    const sp = B0.ok ? Math.max(2, Math.round(B0.W / (g + 2 * B0.m))) : Math.max(1, Math.floor(c.w / g));
    const zeilen = B0.ok ? Math.max(2, 2 * Math.round(B0.H / (g + 2 * B0.m) / 2)) : Math.max(2, 2 * Math.floor(B0.Hc / (2 * g)));
    const K = AB.bogenKasten(c, d, sp, zeilen), proSeite = sp * zeilen, jeSeite = proSeite / 2, zelle = [];
    einheitlich(paare.flat(), K.w - 2, K.h - 2, c);
    paare.forEach((pa, i) => { const p = Math.floor(i / jeSeite), q = i % jeSeite, j = p * proSeite + 2 * Math.floor(q / sp) * sp + q % sp; zelle[j] = pa[0]; zelle[j + sp] = pa[1]; });
    return AB.kartenBogen(c, d, sp, zeilen, zelle.length, (i, w, h) => zelle[i] ? inhalt(d, c, 1, 1, w - 2, h - 2, zelle[i]) : null);
  },
});

/* ---------- Domino ---------- */
baustein("domino", {
  name: "Domino", kat: "quiz", ohneBeispiel: true, such: "domino ringdomino kärtchen karten ausschneiden spiel aufgabe ergebnis bild wort legen",
  ic: "M2 8h20v8H2zM12 8v8M5.5 11h3M15 10.5l2 3M17 10.5l-2 3",
  neu: () => ({ anw: "", sym: ["schneiden"], paare: "aufgabe", rechnen: "plus20", satz: "gartengeraete", n: 10, form: "ring", gr: 22, gemischt: true,
    text: "3 + 4 = 7\n8 + 5 = 13\n9 − 6 = 3\n2 · 6 = 12\n15 − 7 = 8\n4 · 5 = 20" }),
  anw: "",
  blatt: () => AB.BOGEN_BLATT(6),
  f: felder({ paareL: "Steine", nL: "Anzahl Steine", mehrPaare: AB.PG ? [["muell", "Müll – Mülltonne"]] : [], textL: "Steine (Aufgabe = Antwort) – die Antwort beginnt den nächsten Stein", extra: [{ t: "wahl", k: "form", l: "Form", o: [["ring", "Ring"], ["start", "Mit Start und Ziel"]], std: "ring" }, { t: "an", k: "gemischt", l: "Steine gemischt anordnen", standard: true }, { t: "zahl", k: "gr", l: "Kartenhöhe (mm)", min: 16, max: 40, step: 2 }] }),
  gen: erzeuge,
  render(d, c) {
    if (!d.p) erzeuge(d);
    const ring = d.form !== "start", n = d.p.length, S2 = d.p.map(p => seiten(d, p));
    /* Karte i: links die Antwort zu Paar i−1, rechts die Frage von Paar i */
    const karten = [];
    for (let i = 0; i < n; i++) karten.push({ i, l: i ? S2[i - 1][1] : ring ? S2[n - 1][1] : { leer: "Start" }, r: S2[i][0] });
    if (!ring) karten.push({ i: n, l: S2[n - 1][1], r: { leer: "Ziel" } });
    const reihe = d.gemischt === false ? karten : nachMix(karten, d.mix);
    const kh = Math.max(16, +d.gr || 22), wrap = istBild(d) || istMuell(d);
    reihe.forEach(ka => { ka.l = ka.l && { ...ka.l, wrap }; ka.r = ka.r && { ...ka.r, wrap }; });
    const texte = reihe.flatMap(ka => [ka.l, ka.r]).filter(t => t?.t);
    const breiteVon = t => { const voll = txtBreite(t.t, { fam: c.fam, size: c.size }), u = wrap && !t.bild && umbruch(t.t, c); return u ? Math.min(voll, u.m * c.size) : voll; };
    const noetig = Math.max(0, ...texte.map(breiteVon)) + 6, kw0 = istMuell(d) ? Math.min(c.w, kh * 2) : Math.min(wrap && !texte.some(t => t.bild) ? c.w / 2 : c.w, Math.max(kh * 2, noetig * 2));
    /* Ausschneidebogen auf dem Papierraster: so viele Steine je Zeile und Spalte, wie in Mindestgröße passen */
    const B0 = AB.bogen(c, d), sp = B0.ok ? Math.max(1, Math.floor(B0.W / (kw0 + 2 * B0.m))) : Math.max(1, Math.floor(c.w / kw0));
    const zeilen = B0.ok ? Math.max(1, Math.floor(B0.H / (kh + 2 * B0.m))) : Math.max(1, Math.floor(B0.Hc / (kh + 6)));
    const K = AB.bogenKasten(c, d, sp, zeilen), kw = K.w;
    einheitlich(reihe.flatMap(ka => [ka.l, ka.r]), kw / 2 - 2, K.h - 2, c);
    /* Müll-Domino: Beschriftungen gleich groß; nur sehr lange Wörter (mit Artikel) werden kleiner */
    if (istMuell(d)) { const ts = reihe.flatMap(ka => [ka.l, ka.r]).filter(t => t?.t), fit = t => (kw / 2 - 5) / Math.max(1, txtBreite(t.t, { fam: c.fam, size: 1 })),
        g = Math.max(Math.min(c.size, ...ts.map(fit)), c.size * .8); ts.forEach(t => { t.sz = Math.min(g, fit(t)); delete t.z; }); }
    return AB.kartenBogen(c, d, sp, zeilen, reihe.length, (m, w, h) => {
      const ka = reihe[m];
      return S.linie(w / 2, 2, w / 2, h - 2, { d: .3, farbe: FARBE.linie }) + inhalt(d, c, 1, 1, w / 2 - 2, h - 2, ka.l) + inhalt(d, c, w / 2 + 1, 1, w / 2 - 2, h - 2, ka.r)
        + (c.loes ? rotNr(w - 1.5, 4, ka.i + 1, c) : "");
    });
  },
});
/* ---------- Kettenspiel „Ich habe … – wer hat …?“ ----------
   Für die ganze Klasse: Jede Karte trägt oben eine Lösung und unten die nächste Frage. Wer die Lösung hat, liest vor und fragt weiter.
   Paare wie beim Domino; jede Lösung kommt nur einmal vor, sonst antworten zwei Kinder. „Ich habe“ und „Wer hat“ bleiben deutsch: Das ist der Sprechsatz. */
const KETTE_MAX = 30;
/* Eigene Paare: unvollständige Zeilen und doppelte Antworten fallen weg */
function ketteEindeutig(l) { const da = new Set(); return l.filter(p => p.a && p.e && !da.has(p.e.toLowerCase()) && da.add(p.e.toLowerCase())); }
const ketteAus = d => d.paare === "eigen" ? eigenePaare(d).filter(p => p.a).length - ketteEindeutig(eigenePaare(d)).length : 0;
const ketteMax = art => MAX_PAARE[art] || KETTE_MAX;
baustein("kette", {
  name: "Kettenspiel: Ich habe, wer hat?", kat: "quiz", ohneBeispiel: true, such: "kettenspiel ich habe wer hat karten ganze klasse kopfrechnen wortschatz sprechen zuhören spiel ausschneiden",
  ic: "M4 3h7v8H4zM13 13h7v8h-7zM11 7h5v6M5.5 8.5h4M14.5 18.5h4",
  neu: () => ({ anw: "", sym: ["schneiden"], paare: "aufgabe", rechnen: "mal", satz: "gartengeraete", n: 24, form: "ring", je: "8", gemischt: true,
    text: "das Gegenteil von groß = klein\ndas Gegenteil von hell = dunkel\ndas Gegenteil von laut = leise\ndas Gegenteil von schnell = langsam\ndas Gegenteil von alt = neu\ndas Gegenteil von warm = kalt" }),
  anw: "",
  blatt: () => AB.BOGEN_BLATT(6),
  f: [
    { t: "wahl", k: "paare", l: "Karten", o: [["aufgabe", "Aufgabe – Ergebnis"], ["bildwort", "Wort – Bild"], ["bildbild", "Bild – Bild"], ["eigen", "Selbst eingeben"]], gen: true },
    { t: "wahl", k: "rechnen", l: "Aufgaben", o: RECHNEN, gen: true, wenn: d => d.paare === "aufgabe" },
    ...[...new Set([...Object.values(MAX_PAARE), KETTE_MAX])].map(max => ({ t: "zahl", k: "n", l: "Anzahl der Karten", min: 4, max, gen: true, wenn: d => d.paare === "aufgabe" && ketteMax(d.rechnen || "mal") === max })),
    { t: "lang", k: "text", l: "Frage = Antwort (je Zeile eine Karte, jede Antwort nur einmal)", zeilen: 8, gen: true, wenn: d => d.paare === "eigen" },
    { t: "eigen", k: "hinweis", l: "", wenn: d => ketteAus(d) > 0, html: d => `<div class="ab-hinweise"><p>${ketteAus(d) === 1 ? "Eine Zeile fehlt" : ketteAus(d) + " Zeilen fehlen"} im Spiel: Antwort leer oder doppelt.</p></div>` },
    Object.create(satzFeld, { wenn: { value: d => ["bildwort", "bildbild"].includes(d.paare), enumerable: true } }),
    { ...bilderFeld, wenn: d => ["bildwort", "bildbild"].includes(d.paare) },
    { t: "wahl", k: "form", l: "Form", o: [["ring", "Ring"], ["start", "Mit Start und Ende"]], std: "ring" },
    { t: "wahl", k: "je", l: "Karten je Blatt", o: [["4", "4"], ["8", "8"], ["12", "12"]], std: "8" },
    { t: "an", k: "gemischt", l: "Karten gemischt anordnen", standard: true },
    { t: "wuerfel", l: "Neu mischen" },
  ],
  gen(d) {
    if (d.paare === "aufgabe") { d.n = Math.max(4, Math.min(+d.n || 24, ketteMax(d.rechnen))); d.p = rechenPaare(d.rechnen || "mal", d.n); d.n = d.p.length; }
    else if (d.paare === "eigen") d.p = ketteEindeutig(eigenePaare(d));
    else { const l = bilderVon(d); d.bilder = l; d._satz = d.satz; d.p = mischen(l).map(f => ({ f })); }
    d.mix = Array.from({ length: d.p.length + 1 }, () => Math.random());
  },
  render(d, c) {
    if (!d.p) this.gen(d);
    const ring = d.form !== "start", n = d.p.length;
    /* je Paar: [Frage, Lösung]; bei Bildern fragt das Wort (oder Bild) nach dem Bild */
    const P = d.p.map(p => { if (d.paare === "aufgabe" || d.paare === "eigen") return [{ t: p.a, wrap: true }, { t: p.e, wrap: true }];
      const it = itemVon(d, p.f); return !it ? [{ t: "?" }, { t: "?" }] : [d.paare === "bildbild" ? { bild: it } : { t: it.w, wrap: true }, { bild: it }]; });
    if (!n) return { h: 0, svg: "", br: [] };
    const karten = [];
    for (let i = 0; i < n; i++) karten.push({ i, hab: i ? P[i - 1][1] : ring ? P[n - 1][1] : null, frag: P[i][0] });
    if (!ring) karten.push({ i: n, hab: P[n - 1][1], frag: null });
    const reihe = d.gemischt === false ? karten : nachMix(karten, d.mix), [sp, zeilen] = { 4: [2, 2], 8: [2, 4], 12: [3, 4] }[d.je] || [2, 4];
    const K = AB.bogenKasten(c, d, sp, zeilen), kopf = 7.5, halb = K.h / 2;
    einheitlich(reihe.flatMap(k => [k.hab, k.frag]).filter(Boolean), K.w - 4, halb - kopf - 1, { ...c, size: c.size * 1.6 });
    const teil = (t, inh, y, w, h) => txt(w / 2, y + 5.6, t, { fam: c.fam, size: Math.min(c.size, 15), anchor: "mitte" }) + inhalt(d, { ...c, size: c.size * 1.6 }, 2, y + kopf, w - 4, h - kopf - 1, inh);
    const rand = (t, y, w, h) => txt(w / 2, y + h / 2 + c.size * PT * .5, t, { fam: c.fam, size: c.size * 1.4, b: true, anchor: "mitte" });
    return AB.kartenBogen(c, d, sp, zeilen, reihe.length, (m, w, h) => {
      const k = reihe[m], hh = h / 2;
      /* Die Frage ist grau hinterlegt: So sieht man auf einen Blick, was man hat und was man fragt */
      return (k.frag ? S.rect(0, hh, w, hh, { fill: "#eef1f4", farbe: "none", rx: 2 }) : "") + (k.hab ? teil("Ich habe", k.hab, 0, w, hh) : rand("Start", 0, w, hh))
        + (k.frag ? teil("Wer hat?", k.frag, hh, w, hh) : rand("Ende", hh, w, hh)) + (c.loes ? rotNr(w, 3.5, k.i + 1, c) : "");
    });
  },
});

/* Themenseite Müll: Domino direkt in der Bausteinliste */
AB.themenBausteine ||= [];
if (AB.PG) AB.themenBausteine.push({ fach: "sachunterricht", fachName: "Sachunterricht", thema: "muell", themaName: "Müll trennen, vermeiden und recyceln",
  eintraege: [{ name: "Müll-Domino: Welche Tonne?", typ: "domino", ic: "M2 8h20v8H2zM12 8v8M5 10h4l-.5 5h-3zM15 11h4", d: { paare: "muell", n: 10, gr: 30 } }] });
})();
