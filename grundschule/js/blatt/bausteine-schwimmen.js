/* Arbeitsblatt – Schwimmen und Sinken (Sachunterricht): Wo bleibt es im Wasser?, Gleich große Würfel, Unser Boot aus Knete
   Material statt Größe, gleich große Würfel, Verdrängung nach Möller und Wyssen 2017 (S. 20–25). Die Sprechblasen zum Schiff stehen bei „Was denkt ihr?“ (bausteine-luft.js).
   Würfelgewichte: gerechnet für 4 cm Kantenlänge (64 cm³) mit üblichen Dichten; Tropenholz = Pockholz (Balsaholz würde schwimmen). Zeichnungen: eigene. */
(() => {
"use strict";
const { txt, satz, S, FARBE, PT, r2, baustein } = AB;
const T = (t, o, c) => AB.satzSprache ? AB.satzSprache(t, o, c) : satz(t, o);
const L = FARBE.loes, G = "#222", GR = "#dfe5ea", gr = GR, fsz = c => c.size * PT;
const pf = (d, o = {}) => `<path d="${d}" fill="${o.fill || "none"}" stroke="${o.farbe || G}" stroke-width="${o.d ?? .5}" stroke-linecap="round" stroke-linejoin="round"${o.s ? ` stroke-dasharray="${o.s}"` : ""}/>`;
const kr = (x, y, r, o = {}) => `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(r)}" fill="${o.fill || "none"}" stroke="${o.farbe || G}" stroke-width="${o.d ?? .5}"/>`;
const re = (x, y, w, h, o = {}) => `<rect x="${r2(x)}" y="${r2(y)}" width="${r2(w)}" height="${r2(h)}" rx="${o.rx ?? 1.2}" fill="${o.fill || "none"}" stroke="${o.farbe || G}" stroke-width="${o.d ?? .5}"/>`;
const satzT = (c, s, x, y, w, o = {}) => T(s, { w, fam: c.fam, size: o.size || c.size, x0: x, y0: y, lh: 1.3, farbe: o.farbe, align: o.align }, c);
const g = (x, y, k, t) => `<g transform="translate(${r2(x)} ${r2(y)}) scale(${r2(k * 1000) / 1000})">${t}</g>`;
/* Nummer im Kreis mit Text daneben */
function schritt(c, nr, text, y) {
  const t = satzT(c, text, 12, y + 1.2, c.w - 12), h = Math.max(9, t.h + 1.2);
  return { svg: (c.aufgabeNr ? txt(1.5, y + 6.6, AB.teilName(nr - 1), { fam: c.fam, size: c.size }) : kr(5, y + 4.4, 4, { d: .6 }) + txt(5, y + 6.6, String(nr), { fam: c.fam, size: c.size, anchor: "mitte" })) + t.svg, h };
}

/* =====================================================================
   1. Wo bleibt es im Wasser? – Dinge nach Material
   ===================================================================== */
// Bezugsgröße 24 x 14, f = Strichfarbe
const DING = {
  Klotz: f => pf("M3 5 l4 -3 h14 v7 l-4 3 h-14z M3 5 h14 v7 M17 5 l4 -3", { d: .6, farbe: f, fill: "#fff" }) + pf("M5 7.500 h9 M6 9.700 h7", { d: .3, farbe: f }),
  "Brett mit Löchern": f => re(0, 4, 24, 6, { d: .6, farbe: f, fill: "#fff", rx: .6 }) + [4, 9.300, 14.700, 20].map(x => kr(x, 7, 1.300, { d: .5, farbe: f })).join(""),
  Zahnstocher: f => pf("M4 7 l3 -.6 h10 l3 .6 -3 .6 h-10z", { d: .5, farbe: f, fill: "#fff" }),
  Löffel: f => `<ellipse cx="5" cy="7" rx="4.500" ry="3" fill="#fff" stroke="${f || G}" stroke-width=".6"/>` + pf("M9.500 6.500 L23 5.800 V8.200 L9.500 7.500", { d: .6, farbe: f, fill: "#fff" }),
  Nagel: f => pf("M3 4.500 V9.500 M3 6.200 H18 L22 7 18 7.800 H3", { d: .6, farbe: f, fill: "#fff" }),
  Münze: f => kr(12, 7, 4.500, { d: .6, farbe: f, fill: "#fff" }) + kr(12, 7, 3.400, { d: .3, farbe: f }) + pf("M11.300 6 l1 -1 v4", { d: .5, farbe: f }),
  Kerze: f => re(3, 4, 16, 6, { d: .6, farbe: f, fill: "#fff", rx: .8 }) + pf("M19 7 q2 -.5 3 .5", { d: .6, farbe: f }) + pf("M5 5.800 h9", { d: .3, farbe: f }),
  Wachsstück: f => pf("M9 9.500 l-.5 -3 2.500 -1.500 3.500 .5 1 2.500 -1.500 2z", { d: .6, farbe: f, fill: "#fff" }),
  "großer Stein": f => pf("M3 11 q-2 -5 3 -7.500 q6 -3 12 0 q5 3 3 7.500 q-9 2 -18 0z", { d: .6, farbe: f, fill: "#fff" }) + pf("M8 5.500 q3 -1.500 6 -.5", { d: .3, farbe: f }),
  Kiesel: f => `<ellipse cx="12" cy="8" rx="3" ry="2" fill="#fff" stroke="${f || G}" stroke-width=".6"/>`,
};
/* Material, Dinge, schwimmt */
const BECKEN = [["Alles aus Holz", ["Klotz", "Brett mit Löchern", "Zahnstocher"], 1], ["Alles aus Metall", ["Löffel", "Nagel", "Münze"], 0], ["Alles aus Wachs", ["Kerze", "Wachsstück"], 1], ["Alles aus Stein", ["großer Stein", "Kiesel"], 0]];
const TIEF = { Klotz: 7, "Brett mit Löchern": 7.5, Zahnstocher: 7, Kerze: 7.5, Wachsstück: 7.5, Löffel: 9.5, Nagel: 9, Münze: 11.5, "großer Stein": 11.8, Kiesel: 10 };
const WB_ANW = "Vermute, probiere aus und zeichne ein, wo es bleibt.", AUF = "Was fällt dir auf?", GLEICH = "Dinge aus demselben Material verhalten sich hier gleich, egal ob sie groß oder klein sind oder Löcher haben.";
baustein("wasserbecken", {
  name: "Wo bleibt es im Wasser?", kat: "sache", versteckt: true, ohneBeispiel: true, such: "schwimmen sinken wasser material holz metall wachs stein vermuten versuch becken",
  ic: "M3 5v13a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5M3 10h18M8 8h5v4H8zM15 17h3",
  neu: () => ({ anw: WB_ANW, sym: ["forschen", "zeichnen"], teil: "alle" }),
  anw: WB_ANW,
  f: [{ t: "wahl", k: "teil", l: "Material", o: [["alle", "Alle vier (halbe Breite: zwei)"], ["a", "Holz und Metall"], ["b", "Wachs und Stein"]], std: "alle" }],
  render(d, c) {
    const halb = c.w < 120, lese = !!AB.blattSprache(c), br = [], sp = halb ? 1 : 2, w = halb ? c.w : 84;
    const liste = d.teil === "b" ? BECKEN.slice(2) : d.teil === "a" || halb ? BECKEN.slice(0, 2) : BECKEN;
    const th = lese && (halb || liste.length > 2) ? 36 : 44;
    let s = "", y = 0;
    for (let i = 0; i < liste.length; i += sp) {
      const zeile = liste.slice(i, i + sp).map(([titel, dinge, oben], j) => { const x = j * (c.w - w); return { x, dinge, oben, cw: w / dinge.length, t: satzT(c, titel, x, y, w, { size: c.size * 1.1, align: "mitte" }) }; });
      const y1 = y + Math.max(...zeile.map(z => z.t.h)) + 1; let nh = 0;
      for (const z of zeile) { s += z.t.svg; z.dinge.forEach((t, j) => { const mx = z.x + z.cw * (j + .5), n = satzT(c, t, mx - z.cw / 2, y1 + 15, z.cw, { size: c.size * .7, align: "mitte" }); s += g(mx - 12, y1, 1, DING[t]()) + n.svg; nh = Math.max(nh, n.h); }); }
      const ty = y1 + 15 + nh + 2;
      for (const { x, dinge, oben, cw } of zeile) {
        s += `<path d="M${r2(x + 1)} ${r2(ty + 10)} H${r2(x + w - 1)} V${r2(ty + th - 3)} q0 3 -3 3 H${r2(x + 4)} q-3 0 -3 -3z" fill="${GR}" opacity=".6"/>`;
        s += pf(`M${r2(x + 1)} ${r2(ty)} V${r2(ty + th - 3)} q0 3 3 3 H${r2(x + w - 4)} q3 0 3 -3 V${r2(ty)}`, { d: .8 }) + pf(`M${r2(x + 1)} ${r2(ty + 10)} H${r2(x + w - 1)}`);
        if (c.loes) dinge.forEach((t, j) => { s += g(x + cw * (j + .5) - 12, oben ? ty + 10 - TIEF[t] : ty + th - TIEF[t] - .4, 1, DING[t](L)); });
      }
      y = ty + th + 6; br.push(y - 3);
    }
    const q = satzT(c, AUF, 0, y, c.w); s += q.svg; y += q.h;
    if (c.loes) { const l = satzT(c, GLEICH, 0, y + 1, c.w, { farbe: L, size: c.size * .95 }); s += l.svg; return { h: y + Math.max(l.h + 2, 23), svg: s, br }; }
    const n = lese ? 1 : 2; for (let i = 1; i <= n; i++) s += S.linie(0, y + i * 11, c.w, y + i * 11, { d: .3 });
    return { h: y + n * 11 + 1, svg: s, br };
  },
});

/* =====================================================================
   2. Gleich große Würfel – Gewichte vergleichen
   ===================================================================== */
const WUERFEL = [["Buchenholz", 45, "h"], ["Eisen", 504, "e"], ["Wachs", 58, "w"], ["Stein", 173, "s"], ["Fichtenholz", 29, "f"], ["Wasser", 64, "a"], ["Styropor", 1, "p"], ["Tropenholz", 80, "d"]];
function wuerfel(x, y, a) {
  let m = "";
  if (a === "h") m = pf("M3 13 h12 M4 17 h11 M3 21 h10 M6 25 h9", { d: .3 });
  if (a === "f") m = pf("M3 13 q6 -2 13 0 M3 18 q6 -2 13 0 M3 23 q6 -2 13 0", { d: .3 });
  if (a === "d") m = [12, 14, 16, 18, 20, 22, 24, 26].map(v => pf(`M2 ${v} h15`, { d: .45, farbe: "#555" })).join("");
  if (a === "s") m = [[5, 13], [10, 15], [14, 12], [7, 19], [13, 20], [4, 24], [10, 25], [15, 24]].map(([a, b]) => pf(`M${a} ${b} l1.200 -.8 .8 1 -1 .8z`, { d: .3, fill: "#999" })).join("");
  if (a === "p") m = [[5, 13], [9.500, 13], [14, 13], [5, 18], [9.500, 18], [14, 18], [5, 23], [9.500, 23], [14, 23]].map(([a, b]) => kr(a, b, 2, { d: .25 })).join("");
  if (a === "a") m = pf("M3 14 q1.600 -1.500 3.200 0 t3.200 0 3.200 0 3.200 0 M3 20 q1.600 -1.500 3.200 0 t3.200 0 3.200 0 3.200 0", { d: .4 });
  if (a === "w") m = pf("M5 12 q-1 5 0 8 M12 12 v4", { d: .3 });
  const f = a === "e" ? "#8b939b" : a === "a" ? gr : "#fff";
  return g(x, y, 1, pf("M1 10 L8 4 H25 V21 L18 28 H1z", { d: .7, fill: f }) + m + pf("M1 10 H18 V28 M18 10 L25 4", { d: .7 }));
}
const WG_ANW = "Alle Würfel sind gleich groß.", W1 = "Vermute: Welche Würfel schwimmen? Kreise sie ein.", W2 = "Probiert es aus. Vergleicht dann die Gewichte. Was fällt euch auf?", W3 = "Ein Würfel aus Plastik ist genauso groß und wiegt 60 g.",
  JA = "Er schwimmt.", NEIN = "Er sinkt.", WEIL = "weil", REGEL = "Die Würfel, die leichter sind als der Würfel aus Wasser, schwimmen. Die schwereren sinken.", GRUND = "er leichter ist als genauso viel Wasser (64 g).";
baustein("wuerfelgewicht", {
  name: "Gleich große Würfel", kat: "sache", versteckt: true, ohneBeispiel: true, such: "schwimmen sinken dichte gewicht würfel holz eisen wachs styropor wasser vergleichen",
  ic: "M3 9l5-4h8v9l-5 4H3zM3 9h8v9M11 9l5-4M18 12h3v6h-6",
  neu: () => ({ anw: WG_ANW, sym: ["forschen", "schreiben"], plastik: true }),
  anw: WG_ANW,
  f: [{ t: "an", k: "plastik", l: "Frage zum Plastikwürfel", standard: true }],
  render(d, c) {
    const halb = c.w < 120, eng = halb && !!AB.blattSprache(c), br = [], cw = c.w / 4, k = eng ? .52 : halb ? .66 : 1, ls = c.size * (eng ? .82 : .95);
    let s = "", y = 0;
    for (let r = 0; r < 2; r++) {
      const zeile = WUERFEL.slice(r * 4, r * 4 + 4).map(([n, gw, a], i) => ({ x: i * cw, gw, a, t: satzT(c, n, i * cw + .5, y + 31 * k, cw - 1, { size: c.size * (halb ? .6 : .9), align: "mitte" }) }));
      const nh = Math.max(...zeile.map(z => z.t.h)), h = 31 * k + nh + fsz(c) * 1.25 + 1.5;
      for (const { x, gw, a, t } of zeile) {
        s += re(x + .6, y + .3, cw - 1.8, h, { rx: 3, d: .4, farbe: "#999" }) + g(x + (cw - 26 * k) / 2 - .3, y - 1 * k, k, wuerfel(0, 0, a)) + t.svg + txt(x + cw / 2 - .3, y + 31 * k + nh + fsz(c), gw + " g", { fam: c.fam, size: c.size * (halb ? .9 : 1), anchor: "mitte" });
        if (c.loes && gw < 64) s += re(x + .6, y + .3, cw - 1.8, h, { rx: 3, d: 1.2, farbe: L });
      }
      y += h + 3;
    }
    y += 2; br.push(y - 1);
    let t = schritt(c, 1, W1, y); s += t.svg; y += t.h + 2;
    t = schritt(c, 2, W2, y); s += t.svg; y += t.h;
    if (c.loes) { const l = satzT(c, REGEL, eng ? 0 : 12, y + 1, c.w - (eng ? 0 : 12), { farbe: L, size: ls }); s += l.svg; y += Math.max(l.h + 4, eng ? 14 : 26); }
    else { const n = eng ? 1 : 2; for (let i = 1; i <= n; i++) s += S.linie(0, y + i * 11, c.w, y + i * 11, { d: .3 }); y += n * 11 + 4; }
    br.push(y - 2);
    if (d.plastik === false) return { h: y - 3, svg: s, br };
    t = schritt(c, 3, W3, y); s += t.svg; y += t.h + 1;
    const x2 = halb ? 55 : 74, a = satzT(c, JA, halb ? 8 : 20, y, 36), b = satzT(c, NEIN, x2, y, 36);
    s += re(halb ? 0 : 12, y + .6, 5, 5, { rx: 1 }) + re(x2 - 8, y + .6, 5, 5, { rx: 1 }) + a.svg + b.svg;
    if (c.loes) s += pf(`M${halb ? 1 : 13} ${r2(y + 3)} l1.500 1.700 3 -4`, { farbe: L, d: 1 });
    y += Math.max(a.h, b.h) + 3;
    const wx = halb ? 0 : 12, ww = AB.blattSprache(c) ? 25 : 14, w = satzT(c, WEIL, wx, y, ww); s += w.svg;
    if (c.loes) { const l = satzT(c, GRUND, wx + ww, y, c.w - wx - ww, { farbe: L, size: ls }); s += l.svg; y += Math.max(w.h, l.h); }
    else { s += S.linie(wx + ww, y + fsz(c) * 1.15, c.w, y + fsz(c) * 1.15, { d: .3 }); y += Math.max(w.h, fsz(c) * 1.3); }
    return { h: y + 1, svg: s, br };
  },
});

/* =====================================================================
   3. Unser Boot aus Knete – bauen, zählen, verändern
   ===================================================================== */
const KB_ANW = "Baut, zählt und verändert.", K1 = "Baut ein Boot, das viele Murmeln trägt.", K2 = "Nehmt immer gleich viel Knete.", SO = "So haben wir es gebaut:", NEUER = "Das haben wir geändert:", MURMELN = "Murmeln", MEIST = "Welches Boot trägt am meisten? Woran liegt das?",
  BOOT = ["Boot 1", "Boot 2", "Boot 3"], KLOES = "Zum Beispiel: ein breiter Boden und hohe Ränder. So wird viel Wasser weggedrückt.";
const murmel = (x, y, r = 2.7) => kr(x, y, r, { d: .6, fill: "#fff" }) + pf(`M${r2(x - r * .45)} ${r2(y - r * .2)} q${r2(r * .35)} ${r2(-r * .55)} ${r2(r * .8)} ${r2(-r * .37)}`, { d: .35 });
baustein("knetboot", {
  name: "Unser Boot aus Knete", kat: "sache", versteckt: true, ohneBeispiel: true, such: "schwimmen sinken knete boot murmeln schiff bauen wettbewerb verdrängung",
  ic: "M3 12h18l-3 6H6zM8 9a1.5 1.5 0 1 0 3 0a1.500 1.500 0 1 0-3 0M13 9a1.500 1.500 0 1 0 3 0a1.500 1.500 0 1 0-3 0",
  neu: () => ({ anw: KB_ANW, sym: ["forschen", "zeichnen"], boote: 3 }),
  anw: KB_ANW,
  f: [{ t: "zahl", k: "boote", l: "Boote (halbe Breite: höchstens zwei)", min: 1, max: 3 }],
  render(d, c) {
    const halb = c.w < 120, lese = !!AB.blattSprache(c), br = [], eng = halb && lese, n = Math.min(halb ? 2 : 3, Math.max(1, +d.boote || 3));
    const tx = halb ? 4 : 50, gross = { size: c.size * (halb ? 1 : 1.15) };
    const a = satzT(c, K1, tx, 5, c.w - tx - 4, gross), b = satzT(c, K2, tx, 5 + a.h, c.w - tx - 4, gross), kh = Math.max(halb ? 0 : 27, a.h + b.h + 8);
    let s = re(.3, .3, c.w - .6, kh, { rx: 4, d: .7 }) + a.svg + b.svg;
    if (!halb) s += g(0, (kh - 27) / 2, 1, pf("M8 20 q-3 -9 5 -12 q8 -4 13 2 q5 6 1 10 q-9 3 -19 0z", { d: .7, fill: GR }) + pf("M13 11 q4 -2 7 0", { d: .4 }) + murmel(34, 18.5) + murmel(39.5, 18.5) + murmel(36.8, 13.8));
    let y = kh + (lese ? 4 : 6); br.push(y - 2);
    for (let i = 0; i < n; i++) {
      const t = satzT(c, BOOT[i], 0, y, c.w); s += t.svg; y += t.h + .5;
      const fh = halb ? (lese ? 27 : 37) : lese ? 34 : 40, fw = halb ? c.w - .6 : 108, rx = halb ? 0 : 116, rw = halb ? c.w : 57.5;
      s += re(.3, y, fw, fh, { rx: 3, farbe: "#555" });
      if (!halb) s += re(rx, y, rw, fh, { rx: 3, d: .4, farbe: "#999" });
      const ry = eng ? y - t.h - .5 : halb ? y + fh + 2 : y + 3, px = eng ? 34 : halb ? 0 : 5, ml = satzT(c, MURMELN, rx + px + 32, ry + 1, rw - px - 32, { size: c.size * .8 });
      s += murmel(rx + px + 4, ry + 4, 3.3) + S.linie(rx + px + 11, ry + 7, rx + px + 29, ry + 7, { d: .4 }) + ml.svg;
      const zx = eng ? 0 : px, zy = eng ? y + fh + 1 : ry + Math.max(9, ml.h + 2), q = satzT(c, i ? NEUER : SO, rx + zx, zy, rw - 2 * zx, { size: c.size * .78 });
      const ly = Math.max(zy + q.h + 8, halb ? 0 : y + fh - 4); s += q.svg + S.linie(rx + zx, ly, rx + rw - zx, ly, { d: .3 });
      y = halb ? ly + 5 : Math.max(y + fh, ly + 3) + (lese ? 3 : 5); br.push(y - 2);
    }
    const m = satzT(c, MEIST, 0, y, c.w); s += m.svg; y += m.h;
    if (c.loes) { const l = satzT(c, KLOES, 0, y + 1, c.w, { farbe: L, size: c.size * (eng ? .8 : .95) }); s += l.svg; return { h: y + Math.max(l.h + 2, 14), svg: s, br }; }
    const z = lese ? 1 : 2; for (let i = 1; i <= z; i++) s += S.linie(0, y + i * 11, c.w, y + i * 11, { d: .3 });
    return { h: y + z * 11 + 1, svg: s, br };
  },
});

AB.festeTexte = [...(AB.festeTexte || []), ...BECKEN.flatMap(b => [b[0], ...b[1]]), AUF, GLEICH, ...WUERFEL.map(w => w[0]), W1, W2, W3, JA, NEIN, WEIL, REGEL, GRUND, K1, K2, SO, NEUER, MURMELN, MEIST, KLOES, ...BOOT];

/* ---------- Im Editor: Sachunterricht → Schwimmen und Sinken ---------- */
AB.themenBausteine ||= [];
const E = (name, typ, d) => ({ name, typ, ic: AB.B[typ]?.ic, d });
AB.themenBausteine.push({ fach: "sachunterricht", fachName: "Sachunterricht", thema: "schwimmen-sinken", themaName: "Schwimmen und Sinken", eintraege: [
  E("Wo bleibt es im Wasser?", "wasserbecken", {}),
  E("Gleich große Würfel", "wuerfelgewicht", {}),
  E("Unser Boot aus Knete", "knetboot", {}),
  E("Was denkt ihr? Schiff", "denkblasen", { thema: "schiff" }),
] });
})();
