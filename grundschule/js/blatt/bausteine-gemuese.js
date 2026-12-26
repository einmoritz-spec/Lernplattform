/* Arbeitsblatt – Gemüse anbauen (Schulgarten): Zehrer, Nachbarn, Fruchtfolge, Beetplan, Rechnen.
   Inhalte nach Lehnert / Köhler / Benkowitz (2016), Kap. 2.4 und 2.10 (Tab. 4–7, S. 39–47, 67 f.) und der Nachbarschaftstabelle. */
(() => {
"use strict";
const { txt, txtBreite, satz, S, FARBE, PT, r2, mischen, baustein } = AB;
const L = FARBE.loes;

/* ---------- Daten ---------- */
const ZEHRER = {
  stark: ["Auberginen", "Gurken", "Kartoffeln", "Kohl", "Kürbis", "Lauch", "Rhabarber", "Sellerie", "Sonnenblumen", "Tagetes", "Tomaten", "Zucchini"],
  mittel: ["Fenchel", "Knoblauch", "Kohlrabi", "Melonen", "Möhren", "Paprika", "Radieschen", "Rote Bete", "Salat", "Spinat", "Schwarzwurzeln", "Zwiebeln"],
  schwach: ["Bohnen", "Erbsen", "Feldsalat", "Kräuter", "Kresse", "Rucola"],
};
const ZNAME = { stark: "Starkzehrer", mittel: "Mittelzehrer", schwach: "Schwachzehrer" };
const ZALLE = Object.entries(ZEHRER).flatMap(([k, l]) => l.map(n => [n, k]));
const zKlasse = n => ZALLE.find(x => x[0] === n)?.[1];
/* Tab. 5: Vorkultur → Hauptkultur → Nachkultur */
const FOLGE = [["Kohlrabi", "Erbsen, Bohnen", "Blumenkohl"], ["Kopfsalat", "Kartoffeln", "Feldsalat"], ["Kresse", "Kohlarten", "Lauch"],
  ["Möhren", "Kürbis, Zucchini", "Rosenkohl"], ["Radieschen", "Lauch, Zwiebeln", "Spinat"], ["Spinat", "Tomaten, Paprika", "Winterzwiebel"]];
const FOLGE_K = ["Vorkultur", "Hauptkultur", "Nachkultur"];
/* Tab. 7: Reihenabstand / Abstand in der Reihe (cm) */
const PLATZ = [["Kopfsalat", 25, 25], ["Kohlrabi", 25, 25], ["Möhren", 20, 4], ["Spinat", 20, 5], ["Buschbohnen", 40, 5], ["Rote Bete", 30, 10], ["Lauch", 25, 15]];
const SCHUL = ["Tomaten", "Kartoffeln", "Möhren", "Zwiebeln", "Gurken", "Erbsen", "Buschbohnen", "Kopfsalat", "Radieschen/Rettich", "Kohlrabi", "Erdbeeren", "Spinat", "Rote Bete", "Lauch", "Fenchel", "Stangenbohnen", "Zucchini", "Sellerie"];
const nb = () => window.NACHBARN || { namen: [], m: [] };
const wert = (a, b) => { const D = nb(), i = D.namen.indexOf(a), j = D.namen.indexOf(b); if (i < 0 || j < 0 || i === j) return "."; const v = D.m[i][j] !== "." ? D.m[i][j] : D.m[j][i]; return v || "."; };

const MODI = [
  ["zehrer", "Zehrer zuordnen", "Kreuze an: Starkzehrer, Mittelzehrer oder Schwachzehrer?", "ankreuzen", "M4 5h16v14H4zM4 10h16M9 5v14M15 5v14M10.5 13l1.5 1.5 3-3"],
  ["paare", "Gute oder schlechte Nachbarn?", "Kreuze an: Sind das gute oder schlechte Nachbarn?", "ankreuzen", "M3 5h7v7H3zM14 12h7v7h-7zM11 8.5h3M10 15h3"],
  ["beet", "Wer darf daneben wachsen?", "Kreise die guten Nachbarn ein. Streiche die schlechten Nachbarn durch.", "einkreisen", "M3 12a5 4 0 1 0 10 0 5 4 0 0 0-10 0M15 8l6 8M21 8l-6 8"],
  ["tabelle", "Nachbarschaftstabelle ausfüllen", "Trage ein: ✓ gute Nachbarn, ✕ schlechte Nachbarn, – keine Angabe.", "schreiben", "M4 4h16v16H4zM4 9.5h16M4 15h16M9.5 4v16M15 4v16"],
  ["folge", "Fruchtfolge ergänzen", "Ergänze die Fruchtfolge: Vorkultur, Hauptkultur, Nachkultur.", "schreiben", "M4 6h4v12H4zM10 6h4v12h-4zM16 6h4v12h-4zM8 12h2M14 12h2"],
  ["beetplan", "Beetplan zeichnen", "Plane das Beet. Zeichne für jede Pflanze einen Kasten.", "malen", "M3 4h18v16H3zM3 16h18M7 16v4M11 16v4M15 16v4"],
  ["rechnen", "Rechnen im Beet", "Rechne und schreibe die Antwort auf.", "schreiben", "M5 4h14v16H5zM8 8h8M8 12h3M13 12h3M8 16h3M13 16h3"],
];
const MODUS = Object.fromEntries(MODI.map(m => [m[0], m]));
const SYMS = MODI.map(m => m[3]);
const ANWS = MODI.map(m => m[2]);
const ist = (...m) => d => m.includes(d.modus);
const poolVon = d => d.modus === "zehrer" ? ZALLE.map(x => x[0]) : d.modus === "paare" || d.modus === "tabelle" || d.modus === "beet" ? (nb().namen.length ? nb().namen : SCHUL) : [];
const MIT_AUSWAHL = ["zehrer", "paare", "tabelle"];
const STD_N = { zehrer: 8, paare: 8, tabelle: 7, beet: 8, folge: 4, rechnen: 4 };

baustein("gemuese", {
  name: "Gemüse anbauen", kat: "sache", versteckt: true, such: "gemüse beet zehrer starkzehrer schwachzehrer nachbarn mischkultur fruchtfolge vorkultur hauptkultur nachkultur beetplan gießen regenwasser rechnen schulgarten",
  ic: "M4 5h16v14H4zM4 10h16M9 5v14M15 5v14M10.5 13l1.5 1.5 3-3",
  neu: () => ({ anw: ANWS[0], sym: ["ankreuzen"], modus: "zehrer", n: 8, items: [], fest: false, mitte: "Tomaten", art: "gemischt", vorg: false, speicher: true, loesText: true }),
  anw: ANWS[0],
  f: [
    { t: "wahl", k: "modus", l: "Aufgabe", o: MODI.map(m => [m[0], m[1]]), gen: true },
    { t: "wahl", k: "mitte", l: "Pflanze in der Mitte", o: (window.NACHBARN?.namen || SCHUL).map(n => [n, n]), gen: true, wenn: ist("beet") },
    { t: "zahl", k: "n", l: "Anzahl", min: 2, max: 14, gen: true, wenn: d => !["beetplan", "paare"].includes(d.modus) },
    { t: "wuerfel", l: "Neu mischen", wenn: d => d.modus !== "beetplan" },
    { t: "eigen", k: "items", l: "Pflanzen auswählen", wenn: d => MIT_AUSWAHL.includes(d.modus), html: d => { const an = new Set(d.items || []);
      return `<div class="ab-seg mehr raster" style="--sp:2" data-mehrliste="items">${poolVon(d).map(p => `<button data-v="${p}" class="${an.has(p) ? "an" : ""}">${p}</button>`).join("")}</div>`; } },
    { t: "an", k: "wahlFest", l: "Auswahl beim Mischen behalten", gen: true, wenn: d => MIT_AUSWAHL.includes(d.modus) },
    { t: "wahl", k: "art", l: "Rechenaufgaben", o: [["gemischt", "Gemischt"], ["giessen", "Gießwasser"], ["regen", "Regenwasser"], ["platz", "Platz im Beet"]], gen: true, wenn: ist("rechnen") },
    { t: "an", k: "vorg", l: "Tabelle ausgefüllt vorgeben", wenn: ist("tabelle") },
    { t: "an", k: "speicher", l: "Wörter vorgeben", wenn: ist("folge") },
  ],
  gen(d) {
    const m = MODUS[d.modus] || MODI[0], pool = poolVon(d);
    const sig = JSON.stringify([d.items, d.modus, +d.n, AB.behalten(d), d.mitte, d.art]);
    const nochmal = sig === d._sig;
    if (d._items && JSON.stringify(d.items) !== JSON.stringify(d._items)) d.wahlFest = true;
    const n = Math.max(2, Math.min(14, +d.n || STD_N[d.modus] || 6));
    if (MIT_AUSWAHL.includes(d.modus)) {
      let l = (d.items || []).filter(x => pool.includes(x));
      const grenze = d.modus === "paare" ? 14 : 14, nn = d.modus === "paare" ? Math.min(grenze, Math.max(4, l.length)) : n;
      if (!l.length || l.length < (d.items || []).length || (nochmal && !AB.behalten(d))) l = mischen(d.modus === "paare" ? pool.filter(p => SCHUL.includes(p)) : d.modus === "tabelle" ? pool.filter(p => SCHUL.includes(p)) : pool).slice(0, d.modus === "paare" ? 8 : n);
      else if (nochmal) l = mischen(l);
      else if (d._n != null && +d.n !== d._n && d.modus !== "paare") { if (n < l.length) l = l.slice(0, n); else l = [...l, ...mischen(pool.filter(x => !l.includes(x))).slice(0, n - l.length)]; }
      d.items = l; if (d.modus !== "paare") d.n = l.length; void nn;
    }
    d.mix = Array.from({ length: 60 }, () => Math.random());
    d.paarListe = d.modus === "paare" ? paareErzeugen(d) : [];
    d.kand = d.modus === "beet" ? kandidaten(d) : [];
    if (!d.anw || ANWS.includes(d.anw)) d.anw = m[2];
    if (!d.sym || !d.sym.length || (d.sym.length === 1 && SYMS.includes(d.sym[0]))) d.sym = [m[3]];
    d._items = [...(d.items || [])]; d._n = d.n; d._sig = JSON.stringify([d.items, d.modus, +d.n, AB.behalten(d), d.mitte, d.art]);
  },
  render(d, c) {
    if (!d.mix || (MIT_AUSWAHL.includes(d.modus) && (!d.items || !d.items.length)) || (d.modus === "paare" && !(d.paarListe || []).length) || (d.modus === "beet" && !(d.kand || []).length)) this.gen(d);
    else if (d._items && JSON.stringify(d.items) !== JSON.stringify(d._items) && d.modus !== "paare") { d.wahlFest = true; d.n = d.items.length; d._items = [...d.items]; d._n = d.n; }
    return (R[d.modus] || R.zehrer)(d, c);
  },
});

/* ---------- Aufgaben erzeugen ---------- */
function paareErzeugen(d) {
  const l = d.items || [], alle = [];
  for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) { const v = wert(l[i], l[j]); if (v !== ".") alle.push([l[i], l[j], v]); }
  const gut = mischen(alle.filter(p => p[2] === "g")), schlecht = mischen(alle.filter(p => p[2] === "r")), n = Math.max(2, Math.min(14, +d.n || 8));
  const ng = Math.min(gut.length, Math.ceil(n / 2)), ns = Math.min(schlecht.length, n - ng);
  return mischen([...gut.slice(0, ng), ...schlecht.slice(0, ns), ...gut.slice(ng, ng + Math.max(0, n - ng - ns))]).slice(0, n);
}
function kandidaten(d) {
  const D = nb(), i = D.namen.indexOf(d.mitte || "Tomaten"); if (i < 0) return [];
  const g = mischen(D.namen.filter((_, j) => D.m[i][j] === "g" || D.m[j][i] === "g")), r = mischen(D.namen.filter((_, j) => D.m[i][j] === "r" || D.m[j][i] === "r"));
  const n = Math.max(2, Math.min(14, +d.n || 8)), nr = Math.min(r.length, Math.floor(n / 2)), ng = Math.min(g.length, n - nr);
  return mischen([...g.slice(0, ng).map(x => [x, "g"]), ...r.slice(0, nr).map(x => [x, "r"])]);
}

/* ---------- Zeichenhilfen ---------- */
const fsz = c => c.size * PT;
const haken = (cx, cy, s, f = L) => `<path d="M${r2(cx - s * .45)} ${r2(cy)}l${r2(s * .3)} ${r2(s * .35)} ${r2(s * .6)} ${r2(-s * .8)}" fill="none" stroke="${f}" stroke-width=".6" stroke-linecap="round" stroke-linejoin="round"/>`;
const kreuz = (cx, cy, s, f = L) => S.linie(cx - s * .35, cy - s * .35, cx + s * .35, cy + s * .35, { farbe: f, d: .6 }) + S.linie(cx + s * .35, cy - s * .35, cx - s * .35, cy + s * .35, { farbe: f, d: .6 });
const kasten = (x, y, s) => S.rect(x, y, s, s, { farbe: FARBE.tinte, d: .35, rx: .8 });
const rot = (x, y, w, h, inner) => `<g transform="translate(${r2(x)} ${r2(y)}) rotate(-90)">${inner}</g>`;
const ordneZu = (id, n) => id;
void ordneZu;
const linie0 = (x1, y, x2) => S.linie(x1, y, x2, y, { farbe: FARBE.linie, d: .3 });

const R = {
  zehrer(d, c) {
    const l = d.items, o = { fam: c.fam, size: c.size }, os = { fam: c.fam, size: Math.min(c.size, 11) }, rh = Math.max(9, fsz(c) * 2.3), kh = rh * 1.05;
    const nw = Math.max(...l.map(p => txtBreite(p, o))) + 8, sw = (c.w - nw) / 3, cols = ["stark", "mittel", "schwach"];
    let svg = S.rect(.2, .2, c.w - .4, kh + l.length * rh, { farbe: FARBE.tinte, d: .35, rx: 1.5 }), y = 0; const br = [];
    cols.forEach((k, i) => { const t = ZNAME[k], sz = Math.min(os.size, (sw - 4) / Math.max(1, txtBreite(t, { ...os, size: 1 }))); svg += txt(nw + i * sw + sw / 2, kh / 2 + sz * PT * .35, t, { ...os, size: sz, anchor: "mitte", b: true }); });
    svg += S.linie(.2, kh, c.w - .2, kh, { farbe: FARBE.tinte, d: .35 });
    for (let i = 1; i <= 3; i++) if (i >= 1) svg += S.linie(nw + (i - 1) * sw, 0, nw + (i - 1) * sw, kh + l.length * rh, { farbe: FARBE.tinte, d: .3 });
    l.forEach((p, i) => {
      y = kh + i * rh;
      if (i) svg += S.linie(.2, y, c.w - .2, y, { farbe: FARBE.hell, d: .25 });
      svg += `<rect data-item="${i}" x="0" y="${r2(y)}" width="${r2(c.w)}" height="${r2(rh)}" fill="#fff" fill-opacity="0"/>`;
      svg += txt(4, y + rh / 2 + fsz(c) * .35, p, o);
      cols.forEach((k, j) => { const cx = nw + j * sw + sw / 2, s = Math.min(rh * .5, 5.5); svg += kasten(cx - s / 2, y + (rh - s) / 2, s); if (c.loes && zKlasse(p) === k) svg += haken(cx, y + rh / 2, s * 1.2); });
      br.push(y + rh);
    });
    return { h: kh + l.length * rh, svg, br };
  },
  paare(d, c) {
    const l = d.paarListe, o = { fam: c.fam, size: c.size }, rh = Math.max(10, fsz(c) * 2.5), s = 5, fl = txtBreite("schlechte Nachbarn", { ...o, size: c.size * .85 });
    const sp1 = c.w - fl - s - 6, sp0 = sp1 - txtBreite("gute Nachbarn", { ...o, size: c.size * .85 }) - s - 9;
    let svg = "", y = 0; const br = [];
    /* Schmalform: passt das längste Paar nicht vor die Ankreuzfelder, steht das Paar oben und die Felder darunter */
    const ok = { ...o, size: c.size * .85 }, gl = txtBreite("gute Nachbarn", ok), pw = Math.max(...l.map(p => txtBreite(`${p[0]} + ${p[1]}`, o)));
    if (pw + 3 > sp0) {
      const nebeneinander = s + 2 + gl + 6 + s + 2 + fl <= c.w, zr = 7.5;
      l.forEach((p, i) => {
        const k = AB.kopfZeilen(`${p[0]} + ${p[1]}`, c.w, o, 2), lh = k.size * PT * 1.15, th = k.z.length * lh + 3, ih = th + (nebeneinander ? 1 : 2) * zr + 1.5;
        svg += `<rect data-item="${i}" x="0" y="${r2(y)}" width="${r2(c.w)}" height="${r2(ih)}" fill="#fff" fill-opacity="0"/>`;
        k.z.forEach((t, j) => { svg += txt(0, y + 1.5 + j * lh + k.size * PT * .85, t, { ...o, size: k.size }); });
        [["gute Nachbarn", "g"], ["schlechte Nachbarn", "r"]].forEach(([t, kk], j) => {
          const x = nebeneinander && j ? s + 2 + gl + 6 : 0, yy = y + th + (nebeneinander ? 0 : j * zr);
          svg += kasten(x, yy + (zr - s) / 2, s) + txt(x + s + 2, yy + zr / 2 + fsz(c) * .3, t, ok);
          if (c.loes && p[2] === kk) svg += haken(x + s / 2, yy + zr / 2, s * 1.3);
        });
        y += ih; svg += S.linie(0, y, c.w, y, { farbe: FARBE.hell, d: .25 }); br.push(y);
      });
      return { h: y, svg, br };
    }
    l.forEach((p, i) => {
      svg += `<rect data-item="${i}" x="0" y="${r2(y)}" width="${r2(c.w)}" height="${r2(rh)}" fill="#fff" fill-opacity="0"/>`;
      svg += txt(0, y + rh / 2 + fsz(c) * .35, `${p[0]} + ${p[1]}`, o);
      [["gute Nachbarn", sp0, "g"], ["schlechte Nachbarn", sp1, "r"]].forEach(([t, x, k]) => { svg += kasten(x, y + (rh - s) / 2, s) + txt(x + s + 2, y + rh / 2 + fsz(c) * .3, t, { ...o, size: c.size * .85 }); if (c.loes && p[2] === k) svg += haken(x + s / 2, y + rh / 2, s * 1.3); });
      svg += S.linie(0, y + rh, c.w, y + rh, { farbe: FARBE.hell, d: .25 }); y += rh; br.push(y);
    });
    return { h: y, svg, br };
  },
  beet(d, c) {
    const l = d.kand, o = { fam: c.fam, size: c.size }, hm = 14, bw = Math.min(70, c.w * .5);
    let svg = S.rect((c.w - bw) / 2, 0, bw, hm, { fill: "#e6f5d6", farbe: FARBE.tinte, d: .4, rx: 3 }) + txt(c.w / 2, hm / 2 + fsz(c) * .38, d.mitte, { ...o, anchor: "mitte", b: true });
    const kw = Math.max(...l.map(p => txtBreite(p[0], o))) + 8, sp = Math.max(1, Math.min(l.length, Math.floor((c.w + 4) / (kw + 4)))), cw = (c.w - (sp - 1) * 4) / sp, rh = Math.max(12, fsz(c) * 2.6);
    const y0 = hm + 12; const br = [];
    l.forEach(([name, v], i) => {
      const x = (i % sp) * (cw + 4), y = y0 + Math.floor(i / sp) * (rh + 4), cx = x + cw / 2, cy = y + rh / 2, tw = txtBreite(name, o);
      svg += `<rect data-item="${i}" x="${r2(x)}" y="${r2(y)}" width="${r2(cw)}" height="${r2(rh)}" fill="#fff" fill-opacity="0"/>`;
      svg += S.rect(x, y, cw, rh, { farbe: FARBE.hell, d: .3, rx: 2.5 }) + txt(cx, cy + fsz(c) * .35, name, { ...o, anchor: "mitte" });
      if (c.loes) svg += v === "g" ? `<ellipse data-loes="kreis" cx="${r2(cx)}" cy="${r2(cy)}" rx="${r2(Math.min(cw / 2 - .5, tw / 2 + 4))}" ry="${r2(rh / 2 - .6)}" fill="none" stroke="#1d9a4a" stroke-width=".7"/>` : S.linie(cx - tw / 2 - 2, cy + 0.5, cx + tw / 2 + 2, cy + 0.5, { farbe: L, d: .8 });
    });
    const z = Math.ceil(l.length / sp); for (let r = 0; r < z; r++) br.push(y0 + r * (rh + 4) + rh);
    return { h: y0 + z * (rh + 4) - 4, svg, br };
  },
  tabelle(d, c) {
    const l = d.items, k = l.length, o = { fam: c.fam, size: Math.min(c.size, 12) }, nw = Math.max(...l.map(p => txtBreite(p, o))) + 5;
    const hh = Math.max(...l.map(p => txtBreite(p, o))) + 4, cs = Math.max(6, Math.min(10, (c.w - nw - 2) / k)), x0 = nw, leg = fsz(c) * 1.9;
    const aus = c.loes || d.vorg;
    let svg = "";
    const ty = hh + 1; void leg;
    l.forEach((p, i) => { svg += rot(x0 + i * cs + cs / 2 + fsz(c) * .3, ty - 1, hh, cs, txt(0, 0, p, o)); });
    const br = [];
    l.forEach((p, r) => {
      const y = ty + r * cs;
      svg += `<rect data-item="${r}" x="0" y="${r2(y)}" width="${r2(nw)}" height="${r2(cs)}" fill="#fff" fill-opacity="0"/>`;
      svg += txt(nw - 2.5, y + cs / 2 + fsz(c) * .33, p, { ...o, anchor: "rechts" });
      for (let q = 0; q < k; q++) {
        const x = x0 + q * cs;
        if (q === r) { svg += S.rect(x, y, cs, cs, { fill: FARBE.flaeche, farbe: FARBE.tinte, d: .3 }); continue; }
        if (q > r) continue;
        svg += S.rect(x, y, cs, cs, { farbe: FARBE.tinte, d: .3 });
        const v = wert(l[r], l[q]);
        if (aus) { const col = d.vorg && !c.loes ? FARBE.tinte : L; svg += v === "g" ? haken(x + cs / 2, y + cs / 2, cs * .7, col) : v === "r" ? kreuz(x + cs / 2, y + cs / 2, cs * .7, col) : txt(x + cs / 2, y + cs / 2 + fsz(c) * .3, "–", { ...o, anchor: "mitte", farbe: FARBE.grau }); }
      }
      br.push(y + cs);
    });
    return { h: ty + k * cs, svg, br };
  },
  folge(d, c) {
    const n = Math.min(FOLGE.length, Math.max(2, +d.n || 4)), o = { fam: c.fam, size: c.size }, os = { fam: c.fam, size: Math.min(c.size, 11) };
    const zeilen = mischen(FOLGE.map((_, i) => i)).slice(0, n), rh = Math.max(11, fsz(c) * 2.7), kh = rh, cw = c.w / 3, luecken = zeilen.map((_, i) => Math.floor(d.mix[i + 5] * 3));
    let y = 0, svg = "";
    if (d.speicher !== false) {
      const w = zeilen.map((z, i) => FOLGE[z][luecken[i]]), wm = mischen(w).join("  ·  ");
      const t = satz(wm, { w: c.w - 8, ...os, x0: 4, y0: 3, align: "mitte" });
      svg += S.rect(.2, .2, c.w - .4, t.h + 6, { farbe: FARBE.hell, rx: 2.5, d: .35 }) + t.svg; y += t.h + 11;
    }
    const y1 = y, br = [], FARBEN = ["#e6f5d6", "#fde9c8", "#dbe8fb"];
    /* Schmalform: passen Köpfe oder Pflanzen nicht in ein Drittel, wird jede Folge ein Block mit drei Zeilen (Schild links, Pflanze rechts) */
    const zuEng = [...FOLGE_K.map(t => txtBreite(t, { ...os, b: true }) + 3), ...zeilen.flatMap(z => FOLGE[z].map(w => txtBreite(w, o) * .85 + 3))].some(b0 => b0 > cw);
    if (zuEng) {
      const sw = Math.min(c.w * .45, Math.max(...FOLGE_K.map(t => txtBreite(t, { ...os, b: true }))) + 4), vx = sw + 2, vw = c.w - vx, zr = Math.max(8, fsz(c) * 2);
      /* einheitliche Schriftgröße je Spalte: Schilder gleich groß, Pflanzennamen gleich groß */
      const ks = { ...os, b: true, size: Math.min(...FOLGE_K.map(t => AB.kopfZeilen(t, sw - 2, { ...os, b: true }, 1).size)) };
      const vo = { ...o, size: Math.min(...zeilen.flatMap(z => FOLGE[z].map(w => AB.kopfZeilen(w, vw - 3, o, 2, zr - 1.5).size))) };
      zeilen.forEach((z, i) => {
        svg += `<rect data-item="${i}" x="0" y="${r2(y)}" width="${r2(c.w)}" height="${r2(3 * zr)}" fill="#fff" fill-opacity="0"/>`;
        FOLGE[z].forEach((w, j) => {
          const yy = y + j * zr;
          svg += S.rect(0, yy + .6, sw, zr - 1.2, { fill: FARBEN[j], farbe: "none", rx: 1.5 }) + AB.kopfZelle(0, yy, sw, zr, FOLGE_K[j], ks, 1);
          if (j === luecken[i]) { svg += linie0(vx, yy + zr - 2, c.w); if (c.loes) svg += AB.kopfZelle(vx, yy - 1, vw, zr, w, { ...vo, anchor: "links", farbe: L }, 2); }
          else svg += AB.kopfZelle(vx, yy, vw, zr, w, { ...vo, anchor: "links" }, 2);
        });
        y += 3 * zr + 3; br.push(y - 1.5);
      });
      return { h: y - 3, svg, br };
    }
    FOLGE_K.forEach((t, i) => { svg += S.rect(i * cw + .5, y1, cw - 1, kh, { fill: FARBEN[i], farbe: "none", rx: 2 }) + txt(i * cw + cw / 2, y1 + kh / 2 + fsz(c) * .35, t, { ...os, anchor: "mitte", b: true }); });
    y += kh + 2;
    zeilen.forEach((z, i) => {
      svg += `<rect data-item="${i}" x="0" y="${r2(y)}" width="${r2(c.w)}" height="${r2(rh)}" fill="#fff" fill-opacity="0"/>`;
      FOLGE[z].forEach((w, j) => {
        const cx = j * cw + cw / 2;
        if (j === luecken[i]) { svg += linie0(j * cw + 4, y + rh - 2.5, (j + 1) * cw - 4); if (c.loes) svg += txt(cx, y + rh - 3.6, w, { ...o, anchor: "mitte", farbe: L }); }
        else svg += txt(cx, y + rh / 2 + fsz(c) * .35, w, { ...o, anchor: "mitte" });
        if (j < 2) svg += txt((j + 1) * cw, y + rh / 2 + fsz(c) * .3, "→", { ...o, anchor: "mitte", farbe: FARBE.grau });
      });
      y += rh; br.push(y);
    });
    return { h: y, svg, br };
  },
  beetplan(d, c) {
    const o = { fam: c.fam, size: Math.min(c.size, 12) }, os = { fam: c.fam, size: Math.min(c.size, 11) };
    const monate = ["II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"], lw = 16, cw = Math.min(14, (c.w - lw) / 10), rh = 9, W = lw + cw * 10;
    const vorgabe = ["Spinat (Vorkultur): III bis IV", "Radieschen (Vorkultur): III bis IV", "Tomaten (Hauptkultur): VI bis VIII", "Tagetes (Hauptkultur): VI bis X", "Feldsalat (Nachkultur): IX bis X"];
    let svg = "", y = 0;
    const t = satz(vorgabe.join("\n"), { w: c.w, fam: c.fam, size: c.size, x0: 0, y0: 0 }); svg += t.svg; y += t.h + 5;
    const x0 = (c.w - W) / 2, y0 = y + 7;
    ["Vorkultur", "Hauptkultur", "Nachkultur"].forEach((tx, i) => { const a = [1, 4, 8][i], b = [4, 8, 10][i]; svg += txt(x0 + lw + (a + b) / 2 * cw, y0 - 3, tx, { ...os, anchor: "mitte", farbe: FARBE.grau, size: os.size * .85 }); });
    for (let r = 0; r <= 5; r++) svg += S.linie(x0, y0 + r * rh, x0 + W, y0 + r * rh, { farbe: FARBE.tinte, d: .3 });
    for (let q = 0; q <= 10; q++) svg += S.linie(x0 + lw + q * cw, y0, x0 + lw + q * cw, y0 + 5 * rh + 9, { farbe: q ? FARBE.hell : FARBE.tinte, d: .3 });
    svg += S.linie(x0, y0, x0, y0 + 5 * rh + 9, { farbe: FARBE.tinte, d: .3 }) + S.linie(x0 + W, y0, x0 + W, y0 + 5 * rh + 9, { farbe: FARBE.tinte, d: .3 }) + S.linie(x0, y0 + 5 * rh + 9, x0 + W, y0 + 5 * rh + 9, { farbe: FARBE.tinte, d: .3 });
    for (let r = 0; r < 5; r++) svg += txt(x0 + lw / 2, y0 + r * rh + rh / 2 + fsz(c) * .3, "20", { ...os, anchor: "mitte" });
    monate.forEach((m, q) => { svg += txt(x0 + lw + q * cw + cw / 2, y0 + 5 * rh + 6.2, m, { ...os, anchor: "mitte" }); });
    svg += txt(x0 + lw / 2, y0 + 5 * rh + 6.2, "cm", { ...os, anchor: "mitte" });
    if (c.loes) {
      const box = (q0, q1, r0, r1, t) => { const bx = x0 + lw + q0 * cw + 1, by = y0 + r0 * rh + 1; return S.rect(bx, by, (q1 - q0) * cw - 2, (r1 - r0) * rh - 2, { fill: "#ffffff", farbe: L, d: .5, rx: .8 }) + txt(bx + ((q1 - q0) * cw - 2) / 2, by + ((r1 - r0) * rh - 2) / 2 + fsz(c) * .3, t, { ...os, anchor: "mitte", farbe: L, size: Math.min(c.size, 13) }); };
      svg += box(1, 3, 0, 2, "Spinat") + box(1, 3, 2, 5, "Radieschen") + box(4, 7, 0, 4, "Tomaten") + box(4, 9, 4, 5, "Tagetes") + box(7, 9, 0, 4, "Feldsalat");
    }
    void o;
    return { h: y0 + 5 * rh + 11, svg, br: [y0 + 5 * rh + 11] };
  },
  rechnen(d, c) {
    const n = Math.max(2, Math.min(10, +d.n || 4)), o = { fam: c.fam, size: c.size }, br = [];
    const arten = d.art === "gemischt" || !d.art ? ["giessen", "regen", "platz"] : [d.art];
    const aufg = [];
    const bm = [2, 3, 4, 5, 6, 8, 10, 12], dm = [2, 3, 4, 5, 6, 8, 10];
    const platz = mischen(PLATZ);
    const push0 = aufg.push.bind(aufg); aufg.push = x => aufg.some(y => y[0] === x[0]) ? aufg.length : push0(x);
    for (let i = 0, k = 0; aufg.length < n && k < n * 8; k++, i = k) {
      const art = arten[i % arten.length], z = d.mix[(i * 3) % 60], z2 = d.mix[(i * 3 + 1) % 60];
      if (art === "giessen") { const a = bm[Math.floor(z * bm.length)]; aufg.push([`Ein Beet ist ${a} m² groß. Pro m² braucht es mindestens 10 Liter Wasser. Wie viel Wasser braucht das Beet mindestens?`, `${a * 10} Liter`]); }
      else if (art === "regen") { const a = dm[Math.floor(z2 * dm.length)]; aufg.push([`Ein Dach hat ${a} m². Im Sommerhalbjahr kommen pro m² etwa 300 Liter Regenwasser zusammen. Wie viel Regenwasser ist das?`, `${a * 300} Liter`]); }
      else { const p = platz[i % platz.length], rn = Math.floor(100 / p[1]), pr = Math.floor(100 / p[2]); aufg.push([`Für ${p[0]} rechnet man ${p[1]} cm Abstand zwischen den Reihen und ${p[2]} cm in der Reihe. Wie viele Pflanzen passen in ein Beet, das 1 m lang und 1 m breit ist? (nur ganze Reihen und Pflanzen)`, `${rn} Reihen · ${pr} Pflanzen je Reihe = ${rn * pr} Pflanzen`]); }
    }
    let y = 0, svg = "";
    aufg.forEach(([q, a], i) => {
      const t = satz(`${i + 1}) ${q}`, { w: c.w - 2, ...o, x0: 0, y0: 0 }); svg += `<rect data-item="${i}" x="0" y="${r2(y)}" width="${r2(c.w)}" height="${r2(t.h + 12)}" fill="#fff" fill-opacity="0"/>` + `<g transform="translate(0 ${r2(y)})">${t.svg}</g>`;
      y += t.h + 2; const ly = y + 6.5, tw = txtBreite("Antwort:", o);
      svg += txt(0, ly - 1.2, "Antwort:", { ...o, farbe: FARBE.grau }) + linie0(tw + 2, ly, c.w);
      if (c.loes) svg += txt(tw + 4, ly - 1.4, a, { ...o, farbe: L });
      y = ly + 5; br.push(y);
    });
    return { h: y - 3, svg, br };
  },
};

/* ---------- Bausteine nach Fach und Thema ---------- */
AB.themenBausteine ||= [];
AB.themenBausteine.push({ fach: "schulgarten", fachName: "Schulgarten", thema: "gemueseanbau", themaName: "Gemüse anbauen",
  eintraege: MODI.map(m => ({ name: m[1], typ: "gemuese", ic: m[4], d: { modus: m[0], n: STD_N[m[0]] || 6 } })) });
})();
