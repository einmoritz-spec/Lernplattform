/* Stockente, Männchen im Prachtkleid. 57 cm, Spannweite 90 cm */
art("stockente", {
  name: "Stockente", latein: "Anas platyrhynchos", laenge: 57, wasser: true, gruendelt: true, linie: 1.7,
  /* Mittellinie von hinten nach vorn: [x, y, Halbmesser, Breite] */
  kette: [[-22, 8.2, 1.9, 1.2], [-17, 6.4, 4.2, 1.28], [-9, 4.3, 6.9, 1.3], [0, 3.6, 7.7, 1.26], [8.5, 4.2, 6.8, 1.16], [13.4, 8, 4.6, 1.02], [15.4, 12.6, 3.15, .95], [16.6, 16.2, 3.15, .9], [18, 18.4, 3.4, .84]],
  halsAb: 4.6, kopfAb: 7,
  /* Stirn, Wange, Scheitel; dann die Erpellocken am Bürzel */
  plus: [[20.4, 17.4, 0, 2.6, 2.1, 1.9, 1.6], [17.2, 16.9, 1, 3, 2.4, 1.9, 1.5], [16.2, 18.4, 0, 2.6, 2.5, 2.2, 1.4],
    [-22.3, 10.2, .3, 1, .55, .6, .7], [-23.4, 11, .35, .6, .6, .5, .5], [-23.8, 12, .4, .45, .62, .45, .4], [-23.3, 12.9, .45, .55, .45, .42, .4], [-22.4, 13.1, .45, .5, .4, .4, .4], [-21.7, 12.5, .45, .36, .45, .36, .4]],
  schnabel: { ort: [.72, -.24], winkel: -17, laenge: 7.2, flach: true, bogen: .03, form: [[0, 1.6, -1.3, 1.1, -.8], [.2, 1.45, -1.25, 1.06, -.82], [.36, .95, -1.15, 1.05, -.78], [.54, .5, -1.02, 1.14, -.7], [.74, .28, -.9, 1.28, -.6], [.88, .2, -.78, 1.24, -.5], [.96, .05, -.66, .92, -.45], [1, -.2, -.5, .45, -.4]],
    farbe: (t, h, z, ob) => { const c = ob ? M("#aa9a38", "#8a872e", weich(.6, 1, h) * .55 + weich(.25, .1, t) * .3) : "#9c8a38"; return t > .92 && Math.abs(z) < .55 ? "#24231d" : ob && oval(.43, .74, .035, .1, t, h) > .5 ? "#3a3715" : c; } },
  auge: { ort: [.22, .2], r: .15, farbe: "#33200f", ring: "#0c1a14" },
  bein: { ort: [-3, -1, 3.5], lauf: 4.5, dicke: .45, zehe: 5, farbe: "#d9682a", schwimm: true, fuss: [-2, -6] },
  feder: { kopf: .55, rumpf: 1.75 }, streu: .07,
  farbe(p) {
    const { x, y, s, v, kx, ky, w } = p;
    if (x < -21 && y > 10.2) return { c: "#0f1416", glanz: .9, l: .45 };
    if (s > .735) return { c: M(M("#0b4030", "#1b2f55", weich(-.1, 1, -kx * .55 - ky * .5) * .7), "#146b45", .3 * w), glanz: 1.3, b: .4 };
    if (s > .705) return { c: "#e9e6dd", b: .5, l: .45 };
    if (x > 7.6 + (y - 4) * .22 + w * .7) return { c: M("#371f1b", "#4a2a21", w), saum: ["#5d3a2e", .08], l: .8 };
    if (x < -16.4 + (y - 4) * .1 || v > .45 && x < -13) return { c: "#121619", glanz: .5, l: .8 };
    if (x < -14 + (y - 4) * .1 && v < .45) return { c: "#dcd9d2", b: .62 };
    if (v > .55) return { c: M("#857d73", "#5e4f43", w * .4 + weich(4, -10, x) * .7), muster: ["#6d645b", 7, 9] };
    return { c: M("#aba8a2", "#9b9892", w * .6 + weich(.1, .6, v) * .4), muster: ["#96928c", 7, 13] };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#a9a7a5", saum: ["#908c89", .1] } : g === "ST" ? { c: "#d8d5cf" } : { c: "#e4e2de" };
    switch (g) {
      case "HS": return { c: M("#564b44", "#6a5e55", i / n), saum: ["#83776d", .1] };
      case "AS": return { c: (t) => t > .94 ? "#efede8" : t > .86 ? "#101217" : t > .38 ? M("#22307a", "#3a3179", i / n) : "#6a6159", glanz: 1 };
      case "GD": return { c: (t) => t > .9 ? "#14161a" : t > .70 ? "#ebe8e2" : "#766d65" };
      case "TF": return { c: M("#958a7e", "#6d5a4b", i / n), muster: ["#574739", 1, .16], saum: ["#a99d90", .07] };
      case "SF": return i > 5 ? { c: M("#aaa6a0", "#9d968e", i % 6 / 5), muster: ["#8d877f", 1, .05], saum: ["#b3afa8", .06] } : { c: M("#8f867b", "#75614f", i / 5), muster: ["#5f4c3d", 1, .14] };
      case "ST": return i < 1 ? { c: "#6e6860" } : { c: "#d6d2ca", muster: ["#8f877d", 1, .3] };
      case "HD": return { c: "#665c54" };
      default: return { c: "#7d746c", saum: ["#8f867d", .12] };
    }
  },
  fluegel: { schulter: [8.6, 6.1], spitze: [-22.5, 12], hoehe: 6.2, flanke: .42, bogen: 0, schulterfedern: 1.5, schirm: .84, ende: .2 },
  offen: { ort: [7, 8, 5.2], arm: 14.5, hand: 8.5, hs: [16.8, 17.4, 17.2, 16.6, 15.8, 14.9, 14, 13.3, 12.8, 12.4], breite: 1.9, tiefe: 12.5, nAS: 12, winkel: [6, 84, .85] },
  schwanz: { ort: [-21, 8.4], n: 16, laengen: [7.6, 7.6, 7.4, 7, 6.2, 5.2], breite: 2.3, ruhe: 11, winkel: -9 },
  schlag: { amp: 38, hub: 5, falte: 34 },
  haltungen: {
    ruhe: { beine: false },
    flug: { kette: [[-22, 7, 1.9], [-17, 6.2, 4], [-9, 5.6, 6.2], [0, 5.8, 6.7], [8.5, 6.8, 5.5], [14.5, 8.4, 3.7], [19.4, 9.8, 2.6], [24, 11, 2.7], [27.4, 11.8, 3.4]], beine: false, faecher: 24, schwanz: 7, kopf: 4 },
    schlaf: { kette: [[-22, 8.2, 1.9], [-17, 6.4, 4.2], [-9, 4.3, 6.9], [0, 3.6, 7.7], [8.5, 4.2, 7], [12.4, 7.2, 5.2], [12.6, 10.6, 4], [10.8, 13, 3.4], [9.4, 14.6, 3.4]], gier: 166, nick: -15, beine: false },
    putzen: { kette: [[-22, 8.2, 1.9], [-17, 6.4, 4.2], [-9, 4.3, 6.9], [0, 3.6, 7.7], [8.5, 4.2, 6.8], [13.4, 8, 4.6], [15, 11.8, 3.3], [15, 14.6, 3.1], [15.6, 16.4, 3.4]], gier: -128, nick: -40, beine: false },
    gruendeln: { kette: [[-22, 8.2, 1.9], [-17, 6.4, 4.2], [-9, 4.3, 6.9], [0, 3.6, 7.7], [8.5, 4.2, 6.8], [14.6, 2.2, 4.3], [19.6, -1.2, 2.8], [23.4, -4.4, 2.8], [25.4, -6.6, 3.4]], nick: 0, kopf: -42, beine: false },
  },
});
/* Weibchen: braun geschuppt, dunkler Augenstreif, Schnabel orange mit dunklem Sattel */
art("stockente-w", {
  ...ARTEN.stockente, name: "Stockente Weibchen", laenge: 54, schlag: { amp: 33, hub: 3, falte: 34 }, plus: ARTEN.stockente.plus.slice(0, 3),
  schnabel: { ...ARTEN.stockente.schnabel, farbe: (t, h, z, ob) => { const f = weich(.42, .7, h + .12 * Math.sin(t * 21)) * (ob ? 1 : 0) * (1 - weich(.72, .9, t)); return t > .93 && Math.abs(z) < .5 ? "#3a2f22" : M(M("#b9692c", "#a35f30", t), "#3b372c", f * .9); } },
  auge: { ort: [.22, .2], r: .15, farbe: "#33200f", ring: "#2a2018" },
  farbe(p) {
    const { x, y, s, v, kx, ky, w } = p;
    if (s > .72) { const k = weich(.5, .68, ky + kx * .16), a = linie([[-1.3, .1], [-.3, .22], [.9, -.02]], kx, ky, .12), h = weich(.0, -.7, ky);
      return { c: M(M(M("#a58c6a", "#8a7253", w), "#b8a27e", h * .6), "#3b2d21", Math.max(k * .85, a * .9)), muster: ["#5a4632", 1, .2 - .1 * h], b: .34 }; }
    if (x < -18) return { c: "#cbb894", muster: ["#6a5237", 1, .35] };
    if (v > .4) return { c: M("#3f3023", "#4b3a2a", w), saum: ["#a3865e", .11], l: 1.1 };
    const f = weich(4, 11, x + w * 2); return { c: M("#554029", "#453422", w), saum: [M("#b0936b", "#9f7f57", f), .17], muster: ["#a88a62", 5, .5], l: 1.3 - .5 * f };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u" || g === "AS" || g === "GD" || g === "HS" || g === "HD") return ARTEN.stockente.schwinge(g, i, n, seite);
    if (g === "ST") return { c: "#cdbd9f", muster: ["#7a6348", 5, .55] };
    if (g === "TF") return { c: "#4d3c2c", saum: ["#a98d68", .1] };
    if (g === "SF") return { c: M("#3e2f22", "#4b3928", i % 3 / 2), saum: ["#b3966c", .11], muster: ["#8c704b", 5, .45] };
    return { c: "#5d4c3c", saum: ["#9c8364", .13] };
  },
});
