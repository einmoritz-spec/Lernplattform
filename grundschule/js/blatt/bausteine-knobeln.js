/* Arbeitsblatt – Knobeln und Bewegen: Futoshiki (Größer-kleiner-Rätsel), Lese-Logical, Rechen- und Lesespaziergang.
   Alle Rätsel sind geprüft: Es gibt immer genau eine Lösung, und kein Hinweis ist überflüssig. */
(() => {
"use strict";
const { satz, txt, txtBreite, S, FARBE, PT, r2, mischen, wahl, baustein, raster } = AB;
const L = FARBE.loes;

/* =====================================================================
   Futoshiki: lateinisches Quadrat mit < und > zwischen den Feldern
   ===================================================================== */
const FU_ANW = "Setze die Zahlen ein. In jeder Zeile und in jeder Spalte kommt jede Zahl genau einmal vor. Beachte die Zeichen < und >.";
/* Nachbarpaare: [Feld a, Feld b]; b steht rechts neben oder unter a */
const fuPaare = n => { const p = []; for (let r = 0; r < n; r++) for (let s = 0; s < n; s++) { const i = r * n + s; if (s < n - 1) p.push([i, i + 1]); if (r < n - 1) p.push([i, i + n]); } return p; };
/* zählt Lösungen, hört bei 2 auf; das Feld mit den wenigsten Möglichkeiten zuerst */
function fuZaehle(n, vor, zeichen) {
  const f = [...vor], bei = Array.from({ length: n * n }, () => []); let z = 0;
  for (const [a, b, kl] of zeichen) { bei[a].push([b, kl]); bei[b].push([a, !kl]); }
  const moegl = i => { const r = Math.floor(i / n), s = i % n, out = [];
    for (let v = 1; v <= n; v++) {
      let ok = true;
      for (let k = 0; k < n && ok; k++) if (f[r * n + k] === v || f[k * n + s] === v) ok = false;
      if (ok) for (const [j, kl] of bei[i]) if (f[j] ? (kl ? v >= f[j] : v <= f[j]) : (kl ? v === n : v === 1)) { ok = false; break; }
      if (ok) out.push(v);
    } return out; };
  const rek = () => {
    let best = -1, bm = null;
    for (let i = 0; i < n * n; i++) if (!f[i]) { const m = moegl(i); if (!m.length) return; if (!bm || m.length < bm.length) { best = i; bm = m; } }
    if (best < 0) { z++; return; }
    for (const v of bm) { f[best] = v; rek(); if (z > 1) break; }
    f[best] = 0;
  };
  rek(); return z;
}
function fuRaetsel(n, stufe) {
  const zy = mischen([...Array(n).keys()]), sy = mischen([...Array(n).keys()]), w = mischen([...Array(n).keys()]).map(x => x + 1);
  const l = Array.from({ length: n * n }, (_, i) => w[(zy[Math.floor(i / n)] + sy[i % n]) % n]);
  let zeichen = fuPaare(n).map(([a, b]) => [a, b, l[a] < l[b]]), vor = [...l];
  /* erst Zahlen, dann Zeichen wegnehmen, solange die Lösung eindeutig bleibt; leicht: mehr Zahlen, dafür weniger Zeichen */
  const minZahl = { leicht: n, mittel: Math.ceil(n / 2), schwer: 0 }[stufe] ?? n, minZei = { leicht: n, mittel: n + 1, schwer: n + 2 }[stufe] ?? n;
  for (const i of mischen([...Array(n * n).keys()])) { if (vor.filter(Boolean).length <= minZahl) break; const v = vor[i]; vor[i] = 0; if (fuZaehle(n, vor, zeichen) !== 1) vor[i] = v; }
  for (const z of mischen([...zeichen])) { if (zeichen.length <= minZei) break; const rest = zeichen.filter(x => x !== z); if (fuZaehle(n, vor, rest) === 1) zeichen = rest; }
  return { l, vor, zeichen };
}
baustein("futoshiki", {
  name: "Größer-kleiner-Rätsel (Futoshiki)", kat: "mathe", such: "futoshiki sudoku größer kleiner vergleichen knobeln rätsel logik zeichen",
  ic: "M3 5h6v6H3zM15 5h6v6h-6zM3 15h6v6H3zM15 15h6v6h-6zM13.5 6l-3 2 3 2",
  neu: () => ({ anw: FU_ANW, gr: "4", schwer: "leicht", n: 2 }),
  anw: FU_ANW,
  f: [{ t: "wahl", k: "gr", l: "Größe", o: [["3", "3 × 3"], ["4", "4 × 4"], ["5", "5 × 5"]], gen: true },
    { t: "wahl", k: "schwer", l: "Schwierigkeit", o: [["leicht", "Leicht"], ["mittel", "Mittel"], ["schwer", "Schwer"]], gen: true },
    { t: "zahl", k: "n", l: "Anzahl", min: 1, max: 8, gen: true }, { t: "wuerfel" }],
  gen(d) { const n = +d.gr || 4; d.items = Array.from({ length: d.n || 2 }, () => ({ n, ...fuRaetsel(n, d.schwer) })); },
  stufen: { leicht: { gr: "4", schwer: "leicht" }, mittel: { gr: "4", schwer: "mittel" }, knifflig: { gr: "5", schwer: "mittel" } },
  render(d, c) {
    if (!d.items) this.gen(d);
    const n = d.items[0].n, k = c.w < 120 || n > 4 ? 10 : 12, lk = k / 2, iw = n * k + (n - 1) * lk, gap = 12, R = raster(d.items.length, c.w, iw, gap), fs = Math.min(c.size * 1.15, k * .6 / PT);
    let svg = "";
    const kopf = satz([{ t: "Zahlen: ", b: true }, { t: Array.from({ length: n }, (_, i) => i + 1).join(", ") }], { w: c.w, size: c.size * .9, fam: c.fam }), y0 = kopf.h + 3;
    svg += kopf.svg;
    d.items.forEach((it, q) => {
      const p = R.pos(q), ox = p.x + (R.zw - iw) / 2, oy = y0 + p.z * (iw + gap), X = i => ox + (i % n) * (k + lk), Y = i => oy + Math.floor(i / n) * (k + lk);
      it.l.forEach((v, i) => { const da = !!it.vor[i]; svg += S.rect(X(i), Y(i), k, k, { d: .4, rx: 1, fill: da ? "#eef1f4" : "#fff" }) + (da || c.loes ? txt(X(i) + k / 2, Y(i) + k / 2 + fs * PT * .35, String(v), { fam: c.fam, size: fs, anchor: "mitte", farbe: da ? FARBE.tinte : L }) : ""); });
      /* Die Spitze zeigt immer zur kleineren Zahl, auch zwischen zwei Zeilen */
      for (const [a, b, kl] of it.zeichen) {
        const waag = b === a + 1, mx = waag ? X(b) - lk / 2 : X(a) + k / 2, my = waag ? Y(a) + k / 2 : Y(b) - lk / 2, s = 1.35, r = kl ? 1 : -1;
        svg += S.pfad(waag ? `M${r2(mx + r * s)} ${r2(my - 1.9)}L${r2(mx - r * s)} ${r2(my)}L${r2(mx + r * s)} ${r2(my + 1.9)}` : `M${r2(mx - 1.9)} ${r2(my + r * s)}L${r2(mx)} ${r2(my - r * s)}L${r2(mx + 1.9)} ${r2(my + r * s)}`, { d: .6, farbe: FARBE.tinte });
      }
    });
    return { h: y0 + R.zeilen * (iw + gap) - gap, svg, br: Array.from({ length: R.zeilen }, (_, i) => y0 + (i + 1) * (iw + gap) - gap) };
  },
});

/* =====================================================================
   Lese-Logical: Häuser oder Zelte in einer Reihe, Hinweise lesen, Tabelle füllen, anmalen
   ===================================================================== */
const LO_ANW = "Lies die Hinweise genau. Fülle die Tabelle aus. Male die Bilder in der richtigen Farbe an.";
const NAMEN = ["Mia", "Ben", "Lea", "Ali", "Nora", "Emil", "Mila", "Tom"];   // keine Namen auf s, z oder x (Mias Haus)
const FARBEN = { rot: "#e58a80", blau: "#8fb4e3", "grün": "#94c79a", gelb: "#f3dc7c" };
const SZENEN = {
  haeuser: { name: "Häuser", ding: "Haus", dritte: "Tier", werte: { Hund: ["dem Hund", "einen Hund", "keinen Hund", "Der Hund"], Katze: ["der Katze", "eine Katze", "keine Katze", "Die Katze"], Hamster: ["dem Hamster", "einen Hamster", "keinen Hamster", "Der Hamster"], Vogel: ["dem Vogel", "einen Vogel", "keinen Vogel", "Der Vogel"] },
    hat: (n, w) => `${n} hat ${w[1]}.`, nicht: (n, w) => `${n} hat ${w[2]}.`, farbe: (f, w) => `${w[3]} wohnt im ${f}en Haus.`, farbeNicht: (f, w) => `${w[3]} wohnt nicht im ${f}en Haus.` },
  zelte: { name: "Zelte", ding: "Zelt", dritte: "Obst", werte: { "Äpfel": ["den Äpfeln"], Birnen: ["den Birnen"], Kirschen: ["den Kirschen"], Bananen: ["den Bananen"] },
    hat: (n, w, k) => `${n} isst gern ${k}.`, nicht: (n, w, k) => `${n} isst keine ${k}.`, farbe: (f, w, k) => `Im ${f}en Zelt liegen ${k}.`, farbeNicht: (f, w, k) => `Im ${f}en Zelt liegen keine ${k}.` },
};
const permus = a => a.length <= 1 ? [a] : a.flatMap((x, i) => permus([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]));
const ORT = { 3: ["ganz links", "in der Mitte", "ganz rechts"], 4: ["ganz links", "an zweiter Stelle von links", "an zweiter Stelle von rechts", "ganz rechts"] };
/* Welt = [Farben, Namen, Dritte] je Platz; Hinweis = { t: Satz, ok: Welt → wahr/falsch, art } */
function loHinweise(sz, W, n, schwer) {
  const D = sz.ding, H = [], wo = (w, a, v) => w[a].indexOf(v);
  const wer = [v => `Das ${v}e ${D}`, v => `${v}s ${D}`, v => `Das ${D} mit ${sz.werte[v][0]}`], dat = [v => `dem ${v}en ${D}`, v => `${v}s ${D}`, v => `dem ${D} mit ${sz.werte[v][0]}`];
  for (let a = 0; a < 3; a++) for (let p = 0; p < n; p++) {
    const v = W[a][p]; H.push({ art: "ort", t: `${wer[a](v)} steht ${ORT[n][p]}.`, ok: w => wo(w, a, v) === p });
    for (let b = 0; b < 3; b++) for (let q = 0; q < n; q++) {
      const u = W[b][q]; if (a === b && p === q) continue;
      if (q === p + 1) H.push({ art: "links", t: `${wer[a](v)} steht direkt links neben ${dat[b](u)}.`, ok: w => wo(w, a, v) + 1 === wo(w, b, u) });
      if (q === p - 1) H.push({ art: "links", t: `${wer[a](v)} steht direkt rechts neben ${dat[b](u)}.`, ok: w => wo(w, a, v) - 1 === wo(w, b, u) });
      if (schwer && Math.abs(q - p) === 1) H.push({ art: "neben", t: `${wer[a](v)} steht neben ${dat[b](u)}.`, ok: w => Math.abs(wo(w, a, v) - wo(w, b, u)) === 1 });
    }
  }
  for (let p = 0; p < n; p++) for (let q = 0; q < n; q++) {
    const [f, , ] = [W[0][p]], nm = W[1][q], x = W[2][q], w3 = sz.werte[x], gl = p === q;
    if (!gl && !schwer) continue; const art = gl ? "paar" : "nicht";
    H.push({ art, t: `${nm}s ${D} ist ${gl ? "" : "nicht "}${f}.`, ok: w => (wo(w, 0, f) === wo(w, 1, nm)) === gl });
    H.push({ art, t: (gl ? sz.farbe : sz.farbeNicht)(f, w3, x), ok: w => (wo(w, 0, f) === wo(w, 2, x)) === gl });
    const n2 = W[1][p]; H.push({ art, t: (gl ? sz.hat : sz.nicht)(n2, w3, x), ok: w => (wo(w, 1, n2) === wo(w, 2, x)) === gl });
  }
  return H;
}
function loGen(d) {
  const sz = SZENEN[d.szene] || SZENEN.haeuser, n = +d.gr === 4 ? 4 : 3, schwer = d.schwer === "schwer";
  const listen = [mischen(Object.keys(FARBEN)), mischen(NAMEN), mischen(Object.keys(sz.werte))].map(l => l.slice(0, n));
  const P = listen.map(permus), alle = P[0].flatMap(a => P[1].flatMap(b => P[2].map(e => [a, b, e]))), W = listen;
  const max = { ort: schwer ? 1 : 2, nicht: 2, neben: 2, links: 3, paar: 9 };
  let best = null;
  for (let v = 0; v < 12; v++) {
    /* Hinweise dazunehmen, die noch etwas ausschließen, bis eine Lösung bleibt; danach überflüssige streichen */
    let rest = alle; const wahlH = [], zahl = {};
    for (const h of mischen(loHinweise(sz, W, n, schwer))) {
      if (rest.length === 1) break; if ((zahl[h.art] || 0) >= max[h.art]) continue;
      const r = rest.filter(h.ok); if (r.length === rest.length) continue;
      rest = r; wahlH.push(h); zahl[h.art] = (zahl[h.art] || 0) + 1;
    }
    if (rest.length !== 1) continue;
    let H = wahlH; for (const h of [...wahlH]) { const o = H.filter(x => x !== h); let r = alle; for (const x of o) r = r.filter(x.ok); if (r.length === 1) H = o; }
    if (!best || Math.abs(H.length - (n + 2)) < Math.abs(best.length - (n + 2))) best = H;
  }
  if (!best) return loGen(d);
  d.lo = { n, W, szene: d.szene, hin: mischen(best).map(h => h.t), speicher: W.map(l => mischen(l)) };
}
/* Haus bzw. Zelt als Umriss zum Anmalen */
function loBild(szene, x, y, w, h, farbe) {
  const f = { d: .5, farbe: FARBE.tinte, fill: farbe || "#fff" }, weiss = { d: .4, farbe: FARBE.tinte, fill: "#fff" };
  if (szene === "zelte") return S.pfad(`M${r2(x)} ${r2(y + h)}L${r2(x + w / 2)} ${r2(y)}L${r2(x + w)} ${r2(y + h)}Z`, f) + S.pfad(`M${r2(x + w * .36)} ${r2(y + h)}L${r2(x + w / 2)} ${r2(y + h * .32)}L${r2(x + w * .64)} ${r2(y + h)}Z`, weiss);
  const dh = h * .38;
  return S.rect(x + w * .08, y + dh, w * .84, h - dh, f) + S.pfad(`M${r2(x)} ${r2(y + dh)}L${r2(x + w / 2)} ${r2(y)}L${r2(x + w)} ${r2(y + dh)}Z`, f)
    + S.rect(x + w * .6, y + h * .6, w * .18, h * .4, weiss) + S.rect(x + w * .2, y + h * .54, w * .24, h * .2, weiss);
}
baustein("logical", {
  name: "Lese-Logical", kat: "deutsch", such: "logical logikrätsel lesen leseverstehen knobeln rätsel hinweise tabelle häuser zelte",
  ic: "M3 11l4-4 4 4v7H3zM13 11l4-4 4 4v7h-8zM3 21h18",
  neu: () => ({ anw: LO_ANW, szene: "haeuser", gr: "3", schwer: "leicht" }),
  anw: LO_ANW,
  f: [{ t: "wahl", k: "szene", l: "Bilder", o: Object.entries(SZENEN).map(([k, v]) => [k, v.name]), gen: true },
    { t: "wahl", k: "gr", l: "Anzahl der Bilder", o: [["3", "3"], ["4", "4"]], gen: true },
    { t: "wahl", k: "schwer", l: "Hinweise", o: [["leicht", "Leicht"], ["schwer", "Schwer (auch „nicht“ und „neben“)"]], gen: true }, { t: "wuerfel" }],
  gen: loGen,
  stufen: { leicht: { gr: "3", schwer: "leicht" }, mittel: { gr: "4", schwer: "leicht" }, knifflig: { gr: "4", schwer: "schwer" } },
  render(d, c) {
    if (!d.lo) loGen(d);
    const { n, W, hin, speicher } = d.lo, sz = SZENEN[d.lo.szene] || SZENEN.haeuser, o = { fam: c.fam, size: c.size }; let svg = "", y = 0; const br = [];
    hin.forEach((t, i) => { const s = satz(t, { ...o, w: c.w - 9, x0: 9, y0: y, lh: 1.45 }), g = s.zeilen[0].grund; /* Kästchen zum Abhaken */ svg += S.rect(1, g - 4, 4.6, 4.6, { d: .4, rx: .8 }) + s.svg; y += s.h + .8; br.push(y); });
    y += 3; br.length = Math.max(0, br.length - 1);
    const zk = ["Farbe", "Name", sz.dritte], lw = Math.max(...zk.map(t => txtBreite(t, { ...o, b: true }))) + 5, sw = (c.w - lw) / n, bh = Math.min(30, sw * .8), bw = Math.min(sw - 6, bh * 1.15), zh = Math.max(10, c.size * PT * 2);
    for (let i = 0; i < n; i++) svg += loBild(d.lo.szene, lw + i * sw + (sw - bw) / 2, y, bw, bh, c.loes ? FARBEN[W[0][i]] : "");
    y += bh + 2;
    zk.forEach((t, r) => {
      svg += S.rect(0, y, lw, zh, { d: .35, fill: "#eef1f4" }) + txt(2.5, y + zh / 2 + c.size * PT * .35, t, { ...o, b: true });
      for (let i = 0; i < n; i++) svg += S.rect(lw + i * sw, y, sw, zh, { d: .35 }) + (c.loes ? txt(lw + (i + .5) * sw, y + zh / 2 + c.size * PT * .35, W[r][i], { ...o, size: Math.min(c.size, (sw - 3) / Math.max(1, txtBreite(W[r][i], { fam: c.fam, size: 1 }))), anchor: "mitte", farbe: L }) : "");
      y += zh;
    });
    /* alle Wörter vorgeben: Ein Wert, der in keinem Hinweis steht, bleibt sonst unlösbar */
    let ys = y + 5.5, sv = "";
    speicher.forEach((l, i) => { const s = satz(l.join(", "), { ...o, w: c.w - lw - 3, x0: lw, y0: ys }); sv += txt(2.5, s.zeilen[0].grund, zk[i] + ":", { ...o, b: true }) + s.svg; ys += s.h + .6; });
    svg += S.rect(0, y + 4, c.w, ys - y - 2, { fill: "#fff8de", farbe: "#e0a400", d: .35, rx: 2 }) + sv; y = ys + 2;
    return { h: y, svg, br };
  },
});

/* =====================================================================
   Rechen- und Lesespaziergang: Karten hängen im Raum, der Laufzettel führt zum Lösungswort
   ===================================================================== */
const SG_ANW = "Löse die Aufgabe. Suche die Karte mit der Lösung im Raum. Schreibe den Buchstaben auf.";
const sgWort = d => (String(d.wort || "").toUpperCase().match(/[A-ZÄÖÜ]/g) || []).slice(0, 12);
const sgEigen = d => { const da = new Set(); return String(d.text || "").split("\n").map(z => { const i = z.indexOf("="); return i < 0 ? null : { a: z.slice(0, i).trim(), e: z.slice(i + 1).trim() }; }).filter(p => p && p.a && p.e && !da.has(p.e.toLowerCase()) && da.add(p.e.toLowerCase())); };
baustein("spaziergang", {
  name: "Rechen- und Lesespaziergang", kat: "quiz", ohneBeispiel: true, such: "rechenspaziergang lesespaziergang laufzettel karten raum bewegung lösungswort suchen",
  ic: "M12 21s-6-5.5-6-10a6 6 0 0 1 12 0c0 4.5-6 10-6 10zM10 11h4M12 9v4",
  neu: () => ({ anw: SG_ANW, sym: ["schreiben"], art: "aufgabe", rechnen: "plus20", wort: "SCHULE", teil: "beides",
    text: "Es bellt und bewacht das Haus. = Hund\nEs schnurrt und fängt Mäuse. = Katze\nEs gibt Milch und frisst Gras. = Kuh\nEs legt Eier und gackert. = Huhn\nEs trägt Wolle und blökt. = Schaf\nEs wiehert und kann schnell laufen. = Pferd" }),
  anw: SG_ANW,
  f: [{ t: "wahl", k: "art", l: "Aufgaben", o: [["aufgabe", "Rechnen"], ["eigen", "Selbst eingeben"]], gen: true },
    { t: "wahl", k: "rechnen", l: "Rechenart", o: AB.SPIEL_RECHNEN, gen: true, wenn: d => d.art !== "eigen" },
    { t: "lang", k: "text", l: "Aufgabe = Lösung (je Zeile eine, jede Lösung nur einmal)", zeilen: 8, gen: true, wenn: d => d.art === "eigen" },
    { t: "text", k: "wort", l: "Lösungswort (3 bis 12 Buchstaben, je Buchstabe eine Aufgabe)", gen: true },
    { t: "wahl", k: "teil", l: "Aufs Blatt", o: [["beides", "Laufzettel und Karten"], ["zettel", "Nur Laufzettel"], ["karten", "Nur Karten"]], std: "beides" }, { t: "wuerfel" }],
  gen(d) {
    let w = sgWort(d); if (w.length < 3) w = [..."SCHULE"];
    d.p = (d.art === "eigen" ? sgEigen(d) : AB.spielRechenPaare(d.rechnen || "plus20", w.length)).slice(0, w.length).map((p, i) => ({ ...p, b: w[i] }));
    d.voll = d.p.length === w.length; d.lw = w.length; d.mix = mischen(d.p.map((_, i) => i));
  },
  render(d, c) {
    if (!d.p) this.gen(d);
    const o = { fam: c.fam, size: c.size }; let svg = "", y = 0; const br = [];
    if (d.voll === false) { const s = satz(`Für das Lösungswort fehlen noch ${d.lw - d.p.length} Aufgaben.`, { ...o, w: c.w, farbe: L }); svg += s.svg; y += s.h + 2; }
    if (d.teil !== "karten") {
      const nr = 10, bb = c.w < 120 ? 20 : 26, lw = Math.min(50, c.w * .3), aw = c.w - nr - bb - lw, kh = 9;
      let x = 0; for (const [t, w] of [["Nr.", nr], ["Aufgabe", aw], ["Lösung", lw], ["Buchstabe", bb]]) { svg += S.rect(x, y, w, kh, { d: .35, fill: "#eef1f4" }) + txt(x + w / 2, y + kh / 2 + c.size * PT * .3, t, { ...o, size: Math.min(c.size * .85, (w - 1.5) / txtBreite(t, { fam: c.fam, size: 1, b: true })), b: true, anchor: "mitte" }); x += w; }
      y += kh;
      d.p.forEach((p, i) => {
        const s = satz(p.a, { ...o, w: aw - 5, x0: nr + 2.5, y0: 0 }), h = Math.max(c.w < 120 ? 11 : 13, s.h + 3), g = y + h / 2 + c.size * PT * .35;
        svg += S.rect(0, y, nr, h, { d: .35 }) + S.rect(nr, y, aw, h, { d: .35 }) + S.rect(nr + aw, y, lw, h, { d: .35 }) + S.rect(nr + aw + lw, y, bb, h, { d: .35 })
          + txt(nr / 2, g, String(i + 1), { ...o, anchor: "mitte", farbe: FARBE.grau }) + S.g(0, y + (h - s.h) / 2, s.svg);
        if (c.loes) svg += txt(nr + aw + lw / 2, g, p.e, { ...o, size: Math.min(c.size, (lw - 3) / Math.max(1, txtBreite(p.e, { fam: c.fam, size: 1 }))), anchor: "mitte", farbe: L }) + txt(nr + aw + lw + bb / 2, g, p.b, { ...o, b: true, anchor: "mitte", farbe: L });
        y += h; br.push(y);
      });
      y += 5; const lab = AB.labelSprache(0, y + 7, "Lösungswort:", { ...o, b: true }, c, c.w * .4), kb = Math.min(10, (c.w - lab.w - 4) / d.p.length);
      svg += lab.svg; d.p.forEach((p, i) => { svg += S.rect(lab.w + 4 + i * kb, y, kb, 10, { d: .45 }) + (c.loes ? txt(lab.w + 4 + (i + .5) * kb, y + 5 + c.size * PT * .35, p.b, { ...o, b: true, anchor: "mitte", farbe: L }) : ""); });
      y += 10; if (br.length) br.pop();
    }
    if (d.teil !== "zettel") {
      if (d.teil !== "karten") { y += 8; br.push(y - 4); }
      /* Karten füllen eigene Seiten: Der Laufzettel wird für alle kopiert, die Karten nur einmal gedruckt */
      const sp = 2, reihen = Math.ceil(d.mix.length / sp), jeSeite = Math.min(4, reihen), kw = c.w / sp, kh = AB.bogen(c, d).Hc / jeSeite, my = kh / 2 - 24;
      d.mix.forEach((q, i) => {
        const p = d.p[q], x = (i % sp) * kw, yy = y + Math.floor(i / sp) * kh, gs = Math.min(c.size * 2.4, (kw - 10) / Math.max(1, txtBreite(p.e, { fam: c.fam, size: 1 })));
        svg += S.rect(x + .5, yy + .5, kw - 1, kh - 1, { farbe: FARBE.linie, d: .35, strich: "1.6 1.2" }) + txt(x + kw / 2, yy + my + 19 + gs * PT * .35, p.e, { fam: c.fam, size: gs, anchor: "mitte" })
          + S.kreis(x + kw / 2, yy + my + 37, 6.5, { d: .5, fill: "#eef1f4" }) + txt(x + kw / 2, yy + my + 37 + c.size * 1.2 * PT * .35, p.b, { fam: c.fam, size: c.size * 1.2, b: true, anchor: "mitte" });
        if (i % (sp * jeSeite) === sp * jeSeite - 1 && i < d.mix.length - 1) br.push(yy + kh);
      });
      y += reihen * kh;
    }
    return { h: y, svg, br };
  },
});
})();
