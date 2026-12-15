/* Arbeitsblatt – Gärtnern ohne Garten (Schulgarten): Schichten eines Hochbeets beschriften, mit Pflanzquadraten rechnen, ein Beet planen.
   Inhalte nach Lehnert / Köhler / Benkowitz (2016), Kap. 3.1 (S. 70–72), Abb. 38, und Material 2.5 „Pflanzquadrate“. */
(() => {
"use strict";
const { txt, txtBreite, satz, S, FARBE, PT, r2, mischen, baustein } = AB;
const L = FARBE.loes;

/* ---------- Daten ---------- */
/* Abb. 38: [Wort, x-Anteil, y-Anteil, Zusatz] – Zusatz = Vlies und Maschendraht (abschaltbar) */
const HB = { bild: "bilder/schulgarten/ohnegarten/hochbeet-schichten.webp", w: 514, h: 382 };
const SCHICHTEN = [
  ["grober Gehölzschnitt", .39, .68, 0], ["grobe Gartenabfälle mit Rohkompost", .545, .46, 0], ["Gartenerde mit Reifkompost", .67, .232, 0],
  ["Vlies", .31, .43, 1], ["Maschendraht", .185, .69, 1],
];
/* Material 2.5: Pflanzen pro Feld (25 cm × 25 cm) */
const QUADRAT = [
  [16, ["Radieschen", "Möhren", "Zwiebeln", "Rucola"]],
  [9, ["Rettich", "Spinat", "Buschbohnen", "Erbsen", "Dill", "Petersilie"]],
  [4, ["Rote Bete", "Mairübchen", "Knoblauch", "Basilikum", "Salat"]],
  [1, ["Tomaten", "Auberginen", "Paprika", "Brokkoli", "Fenchel", "Kartoffeln", "Rotkohl", "Sellerie", "Mangold", "Gurken"]],
];
const PRO = n => QUADRAT.find(q => q[1].includes(n))[0];

const MODI = [
  ["schichten", "Hochbeet-Schichten beschriften", "Was gehört wohin? Schreibe die Namen zu den Zahlen.", "schreiben", "M3 20h18M5 20V9h14v11M5 13h14M5 16.5h14"],
  ["quadrate", "Rechnen mit Pflanzquadraten", "Rechne und schreibe die Antwort auf.", "schreiben", "M4 4h16v16H4zM12 4v16M4 12h16"],
  ["plan", "Beet mit Pflanzquadraten planen", "Plane das Beet. Schreibe in jedes Feld, was dort wächst. Rechne aus, wie viele Pflanzen du brauchst.", "schreiben", "M4 4h16v16H4zM9.3 4v16M14.6 4v16M4 9.3h16M4 14.6h16"],
];
const MODUS = Object.fromEntries(MODI.map(m => [m[0], m]));
const SYMS = MODI.map(m => m[3]);
const ANWS = MODI.map(m => m[2]);
const ist = (...m) => d => m.includes(d.modus);
const sigVon = d => JSON.stringify([d.modus, +d.n, d.art, +d.felder, d.zusatz !== false]);

/* Rechenaufgaben aus Material 2.5 */
function aufgaben(n, art) {
  const arten = art === "gemischt" || !art ? ["mini", "gross", "felder"] : [art], out = [];
  const zieh = g => { const q = QUADRAT.find(x => x[0] === g); return mischen(q[1])[0]; };
  for (let k = 0; out.length < n && k < n * 20; k++) {
    const a = arten[k % arten.length];
    let q, l;
    if (a === "mini") {
      const gr = mischen([16, 9, 4, 1, 4, 1]).slice(0, 3), f = mischen([[2, 1, 1], [1, 2, 1], [1, 1, 2]])[0];
      const teile = gr.map((g, i) => [zieh(g), f[i]]).filter((x, i, s) => s.findIndex(y => y[0] === x[0]) === i);
      if (teile.length < 3) continue;
      q = `Ein Mini-Hochbeet hat 4 Felder. Du pflanzt ${teile.map(([p, z]) => `${z} ${z === 1 ? "Feld" : "Felder"} ${p}`).join(", ").replace(/, ([^,]*)$/, " und $1")}. Wie viele Pflanzen brauchst du?`;
      l = `${teile.map(([p, z]) => `${z} · ${PRO(p)}`).join(" + ")} = ${teile.reduce((s, [p, z]) => s + z * PRO(p), 0)} Pflanzen`;
    } else if (a === "gross") {
      const p = zieh(mischen([16, 9, 4])[0]), z = mischen([2, 3, 4, 5])[0];
      q = `Ein Beet mit 1 m Kantenlänge hat 16 Felder. In ${z} Felder pflanzt du ${p}. Wie viele Pflanzen sind das?`;
      l = `${z} · ${PRO(p)} = ${z * PRO(p)} Pflanzen`;
    } else {
      const g = mischen([16, 9, 4])[0], p = zieh(g), z = mischen([2, 3, 4])[0];
      q = `Du hast ${z * g} Pflanzen ${p}. Wie viele Felder brauchst du dafür?`;
      l = `${z * g} : ${g} = ${z} Felder`;
    }
    if (!out.some(x => x[0] === q)) out.push([q, l]);
  }
  return out;
}

baustein("hochbeet", {
  name: "Gärtnern ohne Garten", kat: "sache", versteckt: true, such: "hochbeet schichten pflanzquadrate square gardening beet planen mini-hochbeet gärtnern ohne garten rechnen schulgarten",
  ic: "M3 20h18M5 20V9h14v11M5 13h14M5 16.5h14",
  neu: () => ({ anw: ANWS[0], sym: [SYMS[0]], modus: "schichten", n: 4, art: "gemischt", felder: 4, zusatz: true, speicher: true, tabelle: true }),
  anw: ANWS[0],
  f: [
    { t: "wahl", k: "modus", l: "Aufgabe", o: MODI.map(m => [m[0], m[1]]), gen: true },
    { t: "wahl", k: "art", l: "Rechenaufgaben", o: [["gemischt", "Gemischt"], ["mini", "Mini-Hochbeet"], ["gross", "Großes Beet"], ["felder", "Felder berechnen"]], gen: true, wenn: ist("quadrate") },
    { t: "zahl", k: "n", l: "Anzahl", min: 2, max: 8, gen: true, wenn: ist("quadrate") },
    { t: "wahl", k: "felder", l: "Beetgröße", o: [["4", "Mini-Hochbeet: 4 Felder"], ["16", "1 m × 1 m: 16 Felder"]], gen: true, wenn: ist("plan") },
    { t: "wuerfel", l: "Neu mischen" },
    { t: "an", k: "zusatz", l: "Vlies und Maschendraht", gen: true, wenn: ist("schichten") },
    { t: "an", k: "speicher", l: "Wörter vorgeben", wenn: ist("schichten") },
    { t: "an", k: "tabelle", l: "Tabelle Pflanzen pro Feld zeigen", wenn: ist("quadrate", "plan") },
  ],
  gen(d) {
    const m = MODUS[d.modus] || MODI[0];
    if (d.modus === "quadrate") d.aufg = aufgaben(Math.max(2, Math.min(8, +d.n || 4)), d.art);
    const len = SCHICHTEN.filter(s => d.zusatz !== false || !s[3]).length;
    d.perm = mischen([...Array(len).keys()]);
    if (!d.anw || ANWS.includes(d.anw)) d.anw = m[2];
    if (!d.sym || !d.sym.length || (d.sym.length === 1 && SYMS.includes(d.sym[0]))) d.sym = [m[3]];
    d._sig = sigVon(d);
  },
  render(d, c) {
    if (!d.perm || sigVon(d) !== d._sig || (d.modus === "quadrate" && !d.aufg)) this.gen(d);
    return (R[d.modus] || R.schichten)(d, c);
  },
});

/* ---------- Zeichenhilfen ---------- */
const fsz = c => c.size * PT;
const linie0 = (x1, y, x2) => S.linie(x1, y, x2, y, { farbe: FARBE.linie, d: .3 });
const hit = (i, y, h, w, x = 0) => `<rect data-item="${i}" x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" fill="#fff" fill-opacity="0"/>`;
const kreis = (cx, cy, s, t, os) => `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(s / 2)}" fill="#fff" stroke="${FARBE.tinte}" stroke-width=".4"/>` + txt(cx, cy + s * .2, t, { ...os, anchor: "mitte", b: true });
function woerter(c, w, os) {
  const t = satz(mischen(w).join("  ·  "), { w: c.w - 8, ...os, x0: 4, y0: 3, align: "mitte" });
  return { h: t.h + 11, svg: S.rect(.2, .2, c.w - .4, t.h + 6, { farbe: FARBE.hell, rx: 2.5, d: .35 }) + t.svg };
}
/* Tabelle aus Material 2.5 */
function tabelle(c, y0) {
  const o = { fam: c.fam, size: Math.min(c.size, 11) }, ob = { ...o, b: true }, lw = 30, tw = c.w - lw - 4;
  let y = y0, svg = "";
  const kopf = satz("Pflanzen in einem Feld (25 cm × 25 cm)", { w: c.w, ...ob, x0: 0, y0: 0 });
  svg += `<g transform="translate(0 ${r2(y)})">${kopf.svg}</g>`; y += kopf.h + 2;
  const top = y;
  QUADRAT.forEach(([z, l]) => {
    const t = satz(l.join(", "), { w: tw - 4, ...o, x0: 0, y0: 0 }), rh = Math.max(8, t.h + 3);
    svg += txt(lw / 2, y + rh / 2 + o.size * PT * .35, `${z} ${z === 1 ? "Pflanze" : "Pflanzen"}`, { ...ob, anchor: "mitte" }) + `<g transform="translate(${r2(lw + 4)} ${r2(y + (rh - t.h) / 2)})">${t.svg}</g>`;
    y += rh; svg += S.linie(0, y, c.w, y, { farbe: FARBE.hell, d: .25 });
  });
  svg += S.rect(.2, top - 1, c.w - .4, y - top + 1, { farbe: FARBE.tinte, d: .3, rx: 1.5 }) + S.linie(lw + 1, top - 1, lw + 1, y, { farbe: FARBE.hell, d: .3 });
  return { y: y + 5, svg };
}

const R = {
  schichten(d, c) {
    const o = { fam: c.fam, size: c.size }, os = { fam: c.fam, size: Math.min(c.size, 11) }, s = Math.min(8, fsz(c) * 2);
    const l = SCHICHTEN.filter(x => d.zusatz !== false || !x[3]), f = d.perm.filter(k => k < l.length).map(k => l[k]);
    const w = Math.min(c.w * .52, 100), h = w * HB.h / HB.w, lx = w + 6, lw = c.w - lx;
    let y = 0, svg = ""; const br = [];
    if (d.speicher !== false) { const k = woerter(c, f.map(z => z[0]), os); svg += k.svg; y += k.h; }
    svg += S.bild(HB.bild, 0, y, w, h);
    f.forEach((z, i) => { svg += kreis(z[1] * w, y + z[2] * h, s, String(i + 1), os); });
    const rh = Math.min(14, (h - 2) / f.length);
    f.forEach((z, i) => {
      const yy = y + 2 + i * rh;
      svg += hit(i, yy, rh, lw, lx) + kreis(lx + s / 2, yy + rh / 2, s, String(i + 1), os) + linie0(lx + s + 3, yy + rh - 2.4, c.w);
      if (c.loes) { const sz = Math.min(c.size, (lw - s - 5) / Math.max(1, txtBreite(z[0], { ...o, size: 1 }))); svg += txt(lx + s + 4, yy + rh - 3.6, z[0], { ...o, size: sz, farbe: L }); }
    });
    y += Math.max(h, f.length * rh + 2) + 2; br.push(y);
    return { h: y, svg, br };
  },
  quadrate(d, c) {
    const o = { fam: c.fam, size: c.size };
    let y = 0, svg = ""; const br = [];
    if (d.tabelle !== false) { const t = tabelle(c, 0); svg += t.svg; y = t.y; br.push(y); }
    (d.aufg || []).forEach(([q, a], i) => {
      const t = satz(`${i + 1}) ${q}`, { w: c.w - 2, ...o, x0: 0, y0: 0 }); svg += hit(i, y, t.h + 12, c.w) + `<g transform="translate(0 ${r2(y)})">${t.svg}</g>`;
      y += t.h + 2; const ly = y + 6.5, tw = txtBreite("Antwort:", o);
      svg += txt(0, ly - 1.2, "Antwort:", { ...o, farbe: FARBE.grau }) + linie0(tw + 2, ly, c.w);
      if (c.loes) { const sz = Math.min(c.size, (c.w - tw - 4) / Math.max(1, txtBreite(a, { ...o, size: 1 }))); svg += txt(tw + 3, ly - 1.2, a, { ...o, size: sz, farbe: L }); }
      y = ly + 5; br.push(y);
    });
    return { h: y, svg, br };
  },
  plan(d, c) {
    const o = { fam: c.fam, size: c.size }, os = { fam: c.fam, size: Math.min(c.size, 11) }, ob = { ...os, b: true }, nf = +d.felder === 16 ? 4 : 2;
    let y = 0, svg = ""; const br = [];
    if (d.tabelle !== false) { const t = tabelle(c, 0); svg += t.svg; y = t.y; br.push(y); }
    /* Raster links, Rechentabelle rechts daneben – reicht der Platz nicht (unter 55 mm), steht die Tabelle unter dem Raster */
    const neben = c.w - Math.min(c.w * (nf === 4 ? .62 : .5), nf === 4 ? 110 : 80) - 6 >= 55;
    const g = neben ? Math.min(c.w * (nf === 4 ? .62 : .5), nf === 4 ? 110 : 80) : Math.min(c.w, nf === 4 ? 80 : 60), z = g / nf, gx = neben ? 0 : (c.w - g) / 2;
    for (let i = 0; i < nf; i++) for (let k = 0; k < nf; k++) svg += S.rect(gx + k * z, y + i * z, z, z, { farbe: FARBE.tinte, d: .35 });
    svg += S.rect(gx, y, g, g, { farbe: FARBE.tinte, d: .7 });
    const lab = nf === 4 ? "1 m × 1 m: 16 Felder" : "50 cm × 50 cm: 4 Felder";
    svg += txt(gx + g / 2, y + g + 4.5, lab, { ...os, size: Math.min(os.size, g / Math.max(1, txtBreite(lab, { ...os, size: 1 }))), anchor: "mitte", farbe: FARBE.grau });
    if (!neben) { y += g + 9; br.push(y); }
    const tx = neben ? g + 6 : 0, tw = c.w - tx, cols = [["Pflanze", .4], ["Felder", .17], ["pro Feld", .2], ["Pflanzen", .23]].map(([t, f]) => [t, f * tw]), rh = 9, rows = nf === 4 ? 6 : 4;
    const kh = AB.kopfHoehe(cols, ob, rh), TH = kh + rh * rows;
    let x = tx; cols.forEach(([t, w], i) => { svg += AB.kopfZelle(x, y, w, kh, t, ob); if (i) svg += S.linie(x, y, x, y + TH, { farbe: FARBE.tinte, d: .3 }); x += w; });
    for (let r = 0; r < rows; r++) svg += S.linie(tx, y + kh + r * rh, c.w, y + kh + r * rh, { farbe: r === 0 ? FARBE.tinte : FARBE.hell, d: r === 0 ? .35 : .25 });
    svg += S.rect(tx, y, tw, TH, { farbe: FARBE.tinte, d: .35, rx: 1.2 });
    const ty = y + TH + 7;
    svg += txt(tx, ty, "Insgesamt:", { ...o, farbe: FARBE.grau }) + linie0(tx + txtBreite("Insgesamt:", o) + 2, ty + 1.2, c.w);
    y += neben ? Math.max(g + 7, ty - y + 4) : ty - y + 4; br.push(y);
    return { h: y, svg, br };
  },
};

/* ---------- Bausteine nach Fach und Thema ---------- */
AB.themenBausteine ||= [];
const bei = (k, name, extra = {}) => ({ name, typ: "hochbeet", ic: MODUS[k][4], d: { modus: k, ...extra } });
AB.themenBausteine.push({ fach: "schulgarten", fachName: "Schulgarten", thema: "gaertnern-ohne-garten", themaName: "Gärtnern ohne Garten", eintraege: [
  bei("schichten", "Hochbeet-Schichten beschriften"),
  bei("quadrate", "Rechnen mit Pflanzquadraten", { n: 4 }),
  bei("plan", "Beet mit Pflanzquadraten planen"),
] });
})();
