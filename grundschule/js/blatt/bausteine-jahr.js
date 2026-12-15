/* Arbeitsblatt – Gartenjahr und Kreisläufe (Schulgarten): Wasserkreislauf beschriften, Entwicklung des Marienkäfers benennen und ordnen.
   Inhalte nach Lehnert / Köhler / Benkowitz (2016), Kap. 6.7.2 (S. 159–161), Abb. 88 und Abb. 89. */
(() => {
"use strict";
const { txt, txtBreite, satz, S, FARBE, PT, r2, mischen, baustein } = AB;
const L = FARBE.loes;

/* ---------- Daten ---------- */
const BD = "bilder/schulgarten/jahr/";
/* Abb. 89 ohne Beschriftung: [Wort, x-Anteil, y-Anteil] der leeren Schildfelder */
const WASSER = { bild: BD + "wasserkreislauf-leer.webp", w: 1086, h: 768, felder: [["Niederschlag", .205, .342], ["Verdunstung", .783, .372], ["Meer", .841, .677], ["Grundwasser", .23, .814]] };
/* Abb. 88: Stadien des Asiatischen Marienkäfers in der richtigen Reihenfolge – [Name, Datei, Breite/Höhe, Dauer] */
const KAEFER = [["Ei", "mk-ei", 252 / 136, "2–7 Tage"], ["Larve", "mk-larve", 134 / 250, "21 Tage"], ["Puppe", "mk-puppe", 258 / 164, "7 Tage"], ["Käfer", "mk-kaefer", 154 / 148, ""]];

const MODI = [
  ["wasser", "Wasserkreislauf beschriften", "Wie heißen die Teile des Wasserkreislaufs? Schreibe die Namen zu den Zahlen.", "schreiben", "M12 3c3 4 5 7 5 10a5 5 0 0 1-10 0c0-3 2-6 5-10z"],
  ["kaefer", "Entwicklung des Marienkäfers", "Wie heißt die Entwicklungsstufe? Schreibe den Namen darunter. Nummeriere die Reihenfolge: Beginne mit dem Ei.", "nummerieren", "M12 5a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM12 5v14M8 9h0M16 9h0M8 14h0M16 14h0"],
];
const MODUS = Object.fromEntries(MODI.map(m => [m[0], m]));
const SYMS = MODI.map(m => m[3]);
const ANWS = MODI.map(m => m[2]);
const ist = (...m) => d => m.includes(d.modus);
const sigVon = d => JSON.stringify([d.modus]);

baustein("gartenjahr", {
  name: "Gartenjahr und Kreisläufe", kat: "sache", versteckt: true, such: "gartenjahr kreislauf wasserkreislauf niederschlag verdunstung grundwasser marienkäfer entwicklung ei larve puppe käfer metamorphose schulgarten",
  ic: "M12 3c3 4 5 7 5 10a5 5 0 0 1-10 0c0-3 2-6 5-10z",
  neu: () => ({ anw: ANWS[0], sym: [SYMS[0]], modus: "wasser", speicher: true, dauer: false, erste: false }),
  anw: ANWS[0],
  f: [
    { t: "wahl", k: "modus", l: "Aufgabe", o: MODI.map(m => [m[0], m[1]]), gen: true },
    { t: "wuerfel", l: "Neu mischen" },
    { t: "an", k: "speicher", l: "Wörter vorgeben" },
    { t: "an", k: "dauer", l: "Dauer der Stufen angeben", wenn: ist("kaefer") },
    { t: "an", k: "erste", l: "Ei schon nummerieren", wenn: ist("kaefer") },
  ],
  gen(d) {
    const m = MODUS[d.modus] || MODI[0], len = d.modus === "kaefer" ? KAEFER.length : WASSER.felder.length;
    let p; do { p = mischen([...Array(len).keys()]); } while (p.every((x, i) => x === i));
    d.perm = p;
    if (!d.anw || ANWS.includes(d.anw)) d.anw = m[2];
    if (!d.sym || !d.sym.length || (d.sym.length === 1 && SYMS.includes(d.sym[0]))) d.sym = [m[3]];
    d._sig = sigVon(d);
  },
  render(d, c) {
    if (!d.perm || sigVon(d) !== d._sig) this.gen(d);
    return (R[d.modus] || R.wasser)(d, c);
  },
});

/* ---------- Zeichenhilfen ---------- */
const fsz = c => c.size * PT;
const linie0 = (x1, y, x2) => S.linie(x1, y, x2, y, { farbe: FARBE.linie, d: .3 });
const hit = (i, y, h, w, x = 0) => `<rect data-item="${i}" x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" fill="#fff" fill-opacity="0"/>`;
const kreis = (cx, cy, s, t, os) => `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(s / 2)}" fill="#fff" stroke="${FARBE.tinte}" stroke-width=".4"/>` + txt(cx, cy + s * .2, t, { ...os, anchor: "mitte", b: true });
const kasten = (x, y, s) => S.rect(x, y, s, s, { farbe: FARBE.tinte, d: .35, rx: .8 });
function woerter(c, w, os) {
  const t = satz(mischen(w).join("  ·  "), { w: c.w - 8, ...os, x0: 4, y0: 3, align: "mitte" });
  return { h: t.h + 11, svg: S.rect(.2, .2, c.w - .4, t.h + 6, { farbe: FARBE.hell, rx: 2.5, d: .35 }) + t.svg };
}
/* nummerierte Schreibzeilen in zwei Spalten */
function zeilen(d, c, namen, y0) {
  const o = { fam: c.fam, size: c.size }, os = { fam: c.fam, size: Math.min(c.size, 11) }, s = Math.min(8, fsz(c) * 2), rh = 12, sp = 2, cw = (c.w - 8) / sp;
  let svg = "", y = y0; const br = [];
  for (let z = 0; z * sp < namen.length; z++) {
    namen.slice(z * sp, z * sp + sp).forEach((n, k) => {
      const i = z * sp + k, x = k * (cw + 8);
      svg += hit(i, y, rh, cw, x) + kreis(x + s / 2, y + rh / 2, s, String(i + 1), os) + linie0(x + s + 3, y + rh - 2.4, x + cw);
      if (c.loes) { const sz = Math.min(c.size, (cw - s - 5) / Math.max(1, txtBreite(n, { ...o, size: 1 }))); svg += txt(x + s + 4, y + rh - 3.6, n, { ...o, size: sz, farbe: L }); }
    });
    y += rh; br.push(y);
  }
  return { y, svg, br };
}

const R = {
  wasser(d, c) {
    const os = { fam: c.fam, size: Math.min(c.size, 11) }, s = Math.min(8, fsz(c) * 2), w = c.w * .86, h = w * WASSER.h / WASSER.w, x0 = (c.w - w) / 2;
    const f = d.perm.map(k => WASSER.felder[k]);
    let y = 0, svg = ""; const br = [];
    if (d.speicher !== false) { const k = woerter(c, f.map(z => z[0]), os); svg += k.svg; y += k.h; }
    svg += S.bild(WASSER.bild, x0, y, w, h);
    f.forEach((z, i) => { svg += kreis(x0 + z[1] * w, y + z[2] * h, s, String(i + 1), os); });
    y += h + 5; br.push(y);
    const zl = zeilen(d, c, f.map(z => z[0]), y);
    return { h: zl.y, svg: svg + zl.svg, br: [...br, ...zl.br] };
  },
  kaefer(d, c) {
    const o = { fam: c.fam, size: c.size }, os = { fam: c.fam, size: Math.min(c.size, 11) }, l = d.perm.map(k => [...KAEFER[k], k]);
    const pro = 4, gap = 5, cw = (c.w - gap * (pro - 1)) / pro, ih = Math.min(34, cw * .9), s = Math.min(8, fsz(c) * 2), lh = Math.max(10, fsz(c) * 2.4);
    let y = 0, svg = ""; const br = [];
    if (d.speicher !== false) { const k = woerter(c, KAEFER.map(b => b[0]), os); svg += k.svg; y += k.h; }
    l.forEach((b, i) => {
      const x = i * (cw + gap), bw = Math.min(cw, ih * b[2]), bh = bw / b[2];
      svg += hit(i, y, ih + lh + s + 4, cw, x) + S.bild(BD + b[1] + ".webp", x + (cw - bw) / 2, y + (ih - bh) / 2, bw, bh);
      if (d.dauer && b[3]) svg += txt(x + cw / 2, y + ih + 3.5, b[3], { ...os, size: Math.min(os.size, 9), anchor: "mitte", farbe: FARBE.grau });
      const ly = y + ih + (d.dauer ? 6 : 1) + lh;
      svg += linie0(x, ly - 2.4, x + cw);
      if (c.loes) { const sz = Math.min(c.size, (cw - 1) / Math.max(1, txtBreite(b[0], { ...o, size: 1 }))); svg += txt(x + cw / 2, ly - 3.6, b[0], { ...o, size: sz, anchor: "mitte", farbe: L }); }
      const kx = x + cw / 2 - s / 2, ky = ly + 2;
      svg += kasten(kx, ky, s);
      if (c.loes || (d.erste && b[4] === 0)) svg += txt(kx + s / 2, ky + s / 2 + fsz(c) * .36, String(b[4] + 1), { ...o, anchor: "mitte", b: true, farbe: c.loes ? L : FARBE.tinte });
    });
    y += ih + (d.dauer ? 6 : 1) + lh + s + 4; br.push(y);
    return { h: y, svg, br };
  },
};

/* ---------- Bausteine nach Fach und Thema ---------- */
AB.themenBausteine ||= [];
const bei = (k, name, extra = {}) => ({ name, typ: "gartenjahr", ic: MODUS[k][4], d: { modus: k, ...extra } });
AB.themenBausteine.push({ fach: "schulgarten", fachName: "Schulgarten", thema: "gartenjahr-klima", themaName: "Das Gartenjahr, Wetter und Wasser", eintraege: [
  bei("wasser", "Wasserkreislauf beschriften"),
  bei("kaefer", "Entwicklung des Marienkäfers"),
] });
})();
