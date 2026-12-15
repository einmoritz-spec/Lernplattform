/* Arbeitsblatt – Spielkarten zum Ausschneiden: Memory und Domino
   Paare: Aufgabe – Ergebnis (Rechenaufgaben ohne doppelte Ergebnisse), Bild – Wort und Bild – Bild (aus den Bildersätzen).
   Domino als Ringdomino (das letzte Kärtchen passt wieder an das erste) oder mit Start und Ziel. */
(() => {
"use strict";
const { txt, txtBreite, S, FARBE, PT, r2, mischen, baustein } = AB;
const L = FARBE.loes, SCHNITT = { strich: "1.5 1", d: .3, farbe: FARBE.grau };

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
if (AB.bildsatz) AB.bildsatz("muell", {
  name: "Müll", kat: "Sachunterricht", thema: "sachunterricht/muell", ordner: MUELL_ORDNER, endung: ".webp", quelle: "Praxis Grundschule 4/2025, M1 (Westermann)",
  items: [
    ["apfelrest", "Apfelrest", "der", "bio"], ["bananenschale", "Bananenschale", "die", "bio"], ["moehrenschalen", "Möhrenschalen", "die", "bio"], ["keks", "Keks", "der", "bio"],
    ["joghurtbecher", "Joghurtbecher", "der", "gelb"], ["bonbonpapier", "Bonbonpapier", "das", "gelb"], ["plastiktuete", "Plastiktüte", "die", "gelb"], ["milchkarton", "Milchtüte", "die", "gelb"],
    ["saftkarton", "Saftpackung", "die", "gelb"], ["shampooflasche", "Shampooflasche", "die", "gelb"],
    ["pappkarton", "Karton", "der", "papier"], ["zeitung", "Zeitung", "die", "papier"], ["papierknaeuel", "Papierknäuel", "das", "papier"], ["klopapierrolle", "Klopapierrolle", "die", "papier"],
    ["taschentuch", "Taschentuch", "das", "rest"], ["tasse", "Tasse", "die", "rest"], ["filzstift", "Filzstift", "der", "rest"],
  ].map(([f, w, a, t]) => ({ f, w, a, t })),
});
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
  neu: () => ({ anw: "Schneide die Karten aus. Spielt Memory: Findet die Paare.", sym: ["schneiden"], paare: "bild", s1: "bild", s2: "bild2", w1: false, w2: false, satz: "sb-baeume-laubbaeume", gr: 32 }),
  anw: "Schneide die Karten aus. Spielt Memory: Findet die Paare.",
  f: [
    satzFeld,
    ...[1, 2].flatMap(n => {
      const l = n === 1 ? "Karte oben" : "Karte unten", o = [["bild", "Bild"], ["wort", "Wort"]], o2 = [["bild", "Bild"], ["bild2", "Zweites Bild (z. B. Blatt)"], ["wort", "Wort"]];
      return [{ t: "wahl", k: "s" + n, l, o, gen: true, wenn: d => (memSeiten(d), !hatZwei(d)) }, { t: "wahl", k: "s" + n, l, o: o2, gen: true, wenn: d => (memSeiten(d), hatZwei(d)) },
        { t: "an", k: "w" + n, l: "Wort unter dem Bild", wenn: d => d["s" + n] !== "wort" }];
    }),
    bilderFeld,
    { t: "an", k: "artikel", l: "Mit Artikel (der, die, das)" },
    { t: "zahl", k: "gr", l: "Kartengröße (mm)", min: 20, max: 60, step: 2 },
    { t: "wuerfel", l: "Neu mischen" },
  ],
  gen: erzeuge,
  /* jedes Paar steht senkrecht zusammen: oben die Aufgabe bzw. das Bild, direkt darunter die Antwort */
  render(d, c) {
    if (!d.p) erzeuge(d);
    const g = Math.max(20, +d.gr || 30), sp = Math.max(1, Math.floor(c.w / g)), k = Math.min(g, c.w / sp), x0 = (c.w - sp * k) / 2;
    const paare = d.p.map(p => seiten(d, p)), bloecke = Math.ceil(paare.length / sp);
    einheitlich(paare.flat(), k - 2, k - 2, c);
    let svg = "";
    paare.forEach(([a, b], i) => {
      const x = x0 + (i % sp) * k, y = Math.floor(i / sp) * 2 * k;
      svg += inhalt(d, c, x + 1, y + 1, k - 2, k - 2, a) + inhalt(d, c, x + 1, y + k + 1, k - 2, k - 2, b);
    });
    for (let bl = 0; bl < bloecke; bl++) {
      const m = Math.min(sp, paare.length - bl * sp), R = kartenRaster(2 * m, m, k, k, x0);
      svg += `<g transform="translate(0 ${r2(bl * 2 * k)})">${R.svg}</g>`;
    }
    return { h: bloecke * 2 * k, svg, kante: true, br: Array.from({ length: bloecke }, (_, z) => (z + 1) * 2 * k) };
  },
});

/* ---------- Domino ---------- */
baustein("domino", {
  name: "Domino", kat: "quiz", ohneBeispiel: true, such: "domino ringdomino kärtchen karten ausschneiden spiel aufgabe ergebnis bild wort legen",
  ic: "M2 8h20v8H2zM12 8v8M5.5 11h3M15 10.5l2 3M17 10.5l-2 3",
  neu: () => ({ anw: "Schneide die Dominokarten aus. Lege sie so aneinander, dass immer zwei Seiten zusammenpassen.", sym: ["schneiden"], paare: "aufgabe", rechnen: "plus20", satz: "gartengeraete", n: 10, form: "ring", gr: 22, gemischt: true,
    text: "3 + 4 = 7\n8 + 5 = 13\n9 − 6 = 3\n2 · 6 = 12\n15 − 7 = 8\n4 · 5 = 20" }),
  anw: "Schneide die Dominokarten aus. Lege sie so aneinander, dass immer zwei Seiten zusammenpassen.",
  f: felder({ paareL: "Steine", nL: "Anzahl Steine", mehrPaare: [["muell", "Müll – Mülltonne"]], textL: "Steine (Aufgabe = Antwort) – die Antwort beginnt den nächsten Stein", extra: [{ t: "wahl", k: "form", l: "Form", o: [["ring", "Ring"], ["start", "Mit Start und Ziel"]], std: "ring" }, { t: "an", k: "gemischt", l: "Steine gemischt anordnen", standard: true }, { t: "zahl", k: "gr", l: "Kartenhöhe (mm)", min: 16, max: 40, step: 2 }] }),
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
    const noetig = Math.max(0, ...texte.map(breiteVon)) + 6, kw0 = istMuell(d) ? Math.min(c.w, kh * 2) : Math.min(wrap && !texte.some(t => t.bild) ? c.w / 2 : c.w, Math.max(kh * 2, noetig * 2)), sp = Math.max(1, Math.floor(c.w / kw0)), kw = Math.min(kw0 * 1.25, c.w / sp), x0 = (c.w - sp * kw) / 2;
    einheitlich(reihe.flatMap(ka => [ka.l, ka.r]), kw / 2 - 2, kh - 2, c);
    /* Müll-Domino: Beschriftungen gleich groß; nur sehr lange Wörter (mit Artikel) werden kleiner */
    if (istMuell(d)) { const ts = reihe.flatMap(ka => [ka.l, ka.r]).filter(t => t?.t), fit = t => (kw / 2 - 5) / Math.max(1, txtBreite(t.t, { fam: c.fam, size: 1 })),
        g = Math.max(Math.min(c.size, ...ts.map(fit)), c.size * .8); ts.forEach(t => { t.sz = Math.min(g, fit(t)); delete t.z; }); }
    let svg = "";
    reihe.forEach((ka, m) => {
      const x = x0 + (m % sp) * kw, y = Math.floor(m / sp) * kh;
      svg += S.linie(x + kw / 2, y + 2, x + kw / 2, y + kh - 2, { d: .3, farbe: FARBE.linie });
      svg += inhalt(d, c, x + 1, y + 1, kw / 2 - 2, kh - 2, ka.l) + inhalt(d, c, x + kw / 2 + 1, y + 1, kw / 2 - 2, kh - 2, ka.r);
      if (c.loes) svg += rotNr(x + kw - 1.5, y + 4, ka.i + 1, c);
    });
    const R = kartenRaster(reihe.length, sp, kw, kh, x0);
    return { h: R.zeilen * kh, svg: svg + R.svg, kante: true, br: Array.from({ length: R.zeilen }, (_, z) => (z + 1) * kh) };
  },
});
/* Themenseite Müll: Domino direkt in der Bausteinliste */
AB.themenBausteine ||= [];
AB.themenBausteine.push({ fach: "sachunterricht", fachName: "Sachunterricht", thema: "muell", themaName: "Müll trennen, vermeiden und recyceln",
  eintraege: [{ name: "Müll-Domino: Welche Tonne?", typ: "domino", ic: "M2 8h20v8H2zM12 8v8M5 10h4l-.5 5h-3zM15 11h4", d: { paare: "muell", n: 10, gr: 30 } }] });
})();
