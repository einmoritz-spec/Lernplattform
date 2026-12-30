/* Weißstorch. 102 cm, Spannweite 165 cm. Flugkörper 14 cm weiter vorn, damit die Beine hinten ansetzen */
/* Flügelunterseite kühler: im warmen Licht von unten wird helles Weiß und Grau sonst beige. schwingeRoh: ohne das, für das 3D-Modell mit eigenem Licht */
Vogel.kuehl ??= (...ids) => { for (const id of ids) { const a = ARTEN[id], f = a.schwingeRoh = a.schwinge, k = c => typeof c === "function" ? (t, q) => k(c(t, q)) : F(c).map((x, i) => Math.min(1, x * [.95, .99, 1.06][i])); a.schwinge = function (...q) { const r = f.apply(this, q); return q[3] === "u" ? { ...r, c: k(r.c), ...(r.saum ? { saum: [k(r.saum[0]), r.saum[1]] } : {}) } : r; }; } };
art("weissstorch", {
  name: "Weißstorch", latein: "Ciconia ciconia", laenge: 102, groesse: 100, nah: 10, kreist: true, schraeglage: 14,
  kette: [[-20, 37, 2.6, 1.05], [-16, 40, 5.6, 1.05], [-8.5, 45.5, 8.6, 1.02], [0, 50.8, 9.4, 1], [6.6, 56.4, 7.8, .98], [10, 63.4, 5.2, .96], [10.4, 71, 3.6, .96], [9.4, 78, 3.0, .96], [10.4, 84, 2.95, .94], [13.8, 87, 3.2, .84]],
  halsAb: 5, kopfAb: 8.3,
  plus: [[16.6, 86.2, 0, 2.9, 2.3, 2, 1.6], [-3, 40.6, 3.2, 3, 5.4, 2.4, 2.6]],
  schnabel: { ort: [1.52, -.22], winkel: -20, laenge: 17, unter: .99, form: [[0, 1.6, -1.35, 1.15, -.25], [.15, 1.35, -1.2, .98, -.2], [.5, .85, -.8, .66, -.08], [.85, .34, -.36, .3, 0], [1, .02, -.06, .04, -.02]], farbe: (t, h, z, ob) => ({ c: M(ob ? "#b53a26" : "#a93422", "#c44e35", t), glanz: .3 }) },
  auge: { ort: [.86, .18], r: .175, farbe: "#3a2a20", ring: "#1a1615", pupille: .55 },
  bein: { ort: [-3, 44, 3.4], lauf: 20, dicke: .68, zehe: 6.8, farbe: "#b0432f", fuss: [.5, 0], neig: 5, flug: [-1.36, -.02] },
  feder: { kopf: .95, rumpf: 3.4 },
  farbe(p) {
    const { x, y, s, v, kx, ky, w } = p, dicht = c => (t, q) => t === .6 && !q ? V.mul(F(c), 1.12) : c;
    if (s > .86 && oval(1.02, .12, .40, .21, kx, ky, .15) > .5) return { c: "#1f1b1a", kahl: true, glanz: .1 };
    if (s > .5 && !(v < -.2 && s < .66)) return { c: dicht(M("#ebe8e0", "#e2ddd2", w * .6 + .1)), b: .3, l: 1.3, heb: .06 };
    if (x > 2 && v < -.1) return { c: dicht(M("#ebe8e1", "#e1ddd3", w)), b: .2, l: 1.9, heb: .09 };
    return { c: dicht(M("#e9e7e1", "#e0ddd6", w)), saum: ["#d8d5cd", .06], b: .42, l: 1.15, ...(x < -9 && v > -.3 ? { heb: 0, l: .7 } : {}) };
  },
  schwinge(g, i, n, seite) {
    const schwarz = { c: M("#1b1c20", "#26272b", i % 3 / 3), glanz: .5, saum: ["#3a3b40", .05] }, weiss = { c: M("#eae8e2", "#e2dfd8", i % 3 / 3), saum: ["#cfccc4", .08] };
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#2a2a2c", saum: ["#1f1f21", .05] } : g === "UG" && n === 11 ? { c: "#36363a" } : weiss;
    if (g === "AS") return { c: (t, q) => q > .25 && t > .3 ? "#55565b" : "#1f2024", glanz: .4 };
    if (g === "HS" || g === "HD" || g === "GD" || g === "TF") return schwarz;
    return weiss;
  },
  fluegel: { schulter: [9, 57.8], spitze: [-30, 34.5], hoehe: 17.5, flanke: 0, bogen: .05, schulterfedern: .95, schirm: .82, ende: .22, dicke: .02 },
  offen: { ort: [17.5, 51.6, 5], arm: 34, hand: 13.5, hs: [23, 28, 30.5, 31, 30, 28, 26, 25, 24, 23.5, 23], breite: 2.7, tiefe: 23.5, nAS: 18, winkel: [14, 84, .85], finger: 6, decke: .56 },
  schwanz: { ort: [-18.5, 38.4], n: 12, laengen: [16, 16, 15.6, 15, 14], breite: 4.6, dach: .5, ruhe: 7, winkel: 34 },
  gleiten: { arm: 6, hand: 3, pfeil: -4, pfeilHand: 5, biegung: .10 },
  schlag: { amp: 32, hub: 8, falte: 24 },
  haltungen: {
    ruhe: {},
    picken: { kette: [[-22.4, 44], [-17.8, 45], [-9, 47.2], [0, 49.2], [8.4, 48.8, 7.2], [15.6, 45.6, 4.9], [22, 40, 3.7], [27, 33], [30.4, 26.4], [33.4, 22.6]], kopf: -72 },
    flug: { kette: [[-17, 48.4], [-12, 48.6, 4.6], [-1, 49, 6.8], [10.6, 50, 7.8], [20.5, 51, 6.6], [29, 52, 4.6], [37, 52.8, 3.3], [44.6, 53.2, 2.6], [51, 53.4, 2.5], [54.6, 54.6]], kopf: -3, beine: "flug", faecher: 30 },
  },
  bilder(l) {
    const H = this.haltungen, k = { gier: -20, neig: 6 }, R = H.ruhe;
    return [...l.map(q => q.id === "s6" ? { ...q, haltung: { ...R, gier: -126, nick: -26 } } : q),
      { id: "x0", haltung: { ...R, bein: [{ x: 7 }, { x: -8 }] }, blick: k }, { id: "x1", haltung: { ...R, bein: [{ x: -3 }, { x: 5, y: 7 }] }, blick: k }, { id: "x2", haltung: H.picken, blick: k }];
  },
});
Vogel.kuehl("weissstorch");
