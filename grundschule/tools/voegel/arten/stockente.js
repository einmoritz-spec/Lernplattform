/* Stockente, Männchen im Prachtkleid. 55 cm, Spannweite 90 cm */
art("stockente", {
  name: "Stockente", latein: "Anas platyrhynchos", laenge: 55, wasser: true, gruendelt: true,
  /* Mittellinie von hinten nach vorn: [x, y, Halbmesser, Breite] */
  kette: [[-21, 7, 2.2, 1.2], [-16, 5.5, 4.8, 1.25], [-8, 4.2, 7.2, 1.28], [1, 3.8, 8.0, 1.22], [9, 4.6, 7.0, 1.12], [13.5, 8.5, 5.0, 1], [15.4, 13.5, 3.5, .95], [16.6, 17.6, 3.4, .92], [18, 20.0, 3.5, .84]],
  halsAb: 4.6, kopfAb: 7,
  plus: [[20.2, 18.8, 0, 3, 2.5, 2.1, 1.6], [16.2, 18.6, 1, 2.6, 2.6, 1.8, 1.5]],
  schnabel: { ort: [.98, -.28], winkel: -16, laenge: 5.6, flach: true, form: [[0, 1.6, -1.15, 1.2, -.45], [.12, 1.25, -1.1, 1.1, -.5], [.35, .7, -.95, 1.05, -.45], [.65, .42, -.7, 1.25, -.25], [.86, .42, -.5, 1.25, -.12], [.95, .34, -.38, 1, -.05], [1, .05, -.1, .5, 0]], farbe: (t, h, z, ob) => t > .93 && Math.abs(z) < .4 ? "#2b2a22" : M(ob ? "#c9b53a" : "#b59d33", "#8f8c2c", ob ? .6 * (1 - t) : 0) },
  auge: { ort: [.12, .18], r: .155, farbe: "#3a2415" },
  bein: { ort: [-3, -1, 3.5], lauf: 4.5, dicke: .45, zehe: 5, farbe: "#e2722b", schwimm: true, fuss: [-2, -6] },
  feder: { kopf: .75, rumpf: 2.4 },
  farbe(p) {
    const { x, y, s, v, kx, ky, w } = p;
    if (s > .74) { const g = M("#0d4a34", "#14304f", weich(-.2, .9, -kx * .6 + ky * .3 + .1) * .55); return { c: M(g, "#1c7a4c", .35 * w), glanz: 1.5, b: .5 }; }
    if (s > .705) return { c: "#eeeae0", b: .6, l: .5 };
    if (x > 6.5 + (y - 4) * .25 + w * 1.4) return { c: M("#53291b", "#6d3a26", w), saum: ["#7d4a34", .10] };
    if (x < -17.5 + y * .25 + w) return { c: "#15191c", glanz: .6 };
    if (x < -14 + w * 1.2 && y < 8) return { c: "#ece9e2" };
    if (v > .55) return { c: M("#8d8880", "#6a5a4c", w * .5 + weich(4, -12, x) * .6), muster: ["#5d564e", 7, 9] };
    return { c: M("#cfccc6", "#bdb9b2", w * .6 + weich(.1, .6, v) * .5), muster: ["#97928b", 7, 10], l: 1.1 };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#b9b7b4", saum: ["#a19d99", .1] } : g === "ST" ? { c: "#e4e1da" } : { c: "#f0eeea" };
    switch (g) {
      case "HS": return { c: "#5b5049", saum: ["#8b8078", .12] };
      case "AS": return { c: (t) => t > .93 ? "#f4f2ee" : t > .85 ? "#111318" : t > .38 ? M("#2c3f9c", "#4a3f97", i / n) : "#6e655d", glanz: 1.2 };
      case "GD": return { c: (t) => t > .9 ? "#14161a" : t > .68 ? "#f1efea" : "#7d746c" };
      case "TF": return { c: M("#a59b90", "#7e6a5a", i / n), muster: ["#5e4c40", 1, .22] };
      case "SF": return { c: M("#c9c5bf", "#8a7564", i % 6 / 6), muster: i % 6 > 3 ? ["#5a473b", 1, .3] : ["#9b958e", 7, 12] };
      case "ST": return i < 1 ? { c: "#101316", glanz: .8 } : { c: "#dcd8d0", muster: ["#9c948b", 1, .3] };
      case "HD": return { c: "#6d645c" };
      default: return { c: "#857c74", saum: ["#978e86", .12] };
    }
  },
  fluegel: { schulter: [8.5, 7.2], spitze: [-23.5, 9.2], hoehe: 7.6, flanke: .12, bogen: .05, schulterfedern: 1.1, schirm: .74 },
  offen: { ort: [7, 8.5, 5.2], arm: 15, hand: 9, hs: [17.5, 18.2, 18, 17.2, 16.2, 15.2, 14.2, 13.4, 12.8, 12.4], breite: 1.35, tiefe: 12.5, nAS: 12, winkel: [8, 84, .8] },
  schwanz: { ort: [-20.5, 7.8], n: 14, laengen: [8.5, 9, 9, 8.5, 7.5, 6.5], breite: 2.4, ruhe: 9, winkel: 10, locke: q => q === 0 ? .8 : 0 },
  haltungen: { ruhe: { beine: false }, flug: { kette: [[-21, 7.5, 2.2], [-16, 6.6, 4.4], [-8, 6, 6.6], [1, 6, 7], [9, 7, 5.6], [14.5, 9, 3.8], [19, 11, 2.9], [23.5, 12.6, 3.1], [27, 13.4, 3.4]], beine: false, faecher: 26 } },
});
