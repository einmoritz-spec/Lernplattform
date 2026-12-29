/* Kiebitz, Männchen im Prachtkleid. 30 cm, Spannweite 84 cm */
art("kiebitz", {
  name: "Kiebitz", latein: "Vanellus vanellus", laenge: 31, groesse: 52, nah: 6.4,
  kette: [[-9.4, 10, 1.1, 1.1], [-7, 10.2, 2.5, 1.08], [-3, 11.1, 3.5, 1.05], [1.4, 12.2, 4.0, 1.02], [5.4, 13.9, 3.5, 1], [7.6, 16.6, 2.6, .98], [8.4, 18.9, 2.1, .96], [9.8, 20.3, 2.15, .92]],
  halsAb: 4.4, kopfAb: 6.2,
  plus: [[11, 20.1, 0, 1.4, 1.4, 1.15, .9], [-.8, 9, 1.4, 1.2, 1.7, .95, 1.2]],
  schnabel: { ort: [1.10, -.12], winkel: -7, laenge: 2.5, unter: .96, form: [[0, .34, -.3, .26, -.04], [.4, .24, -.24, .18, -.03], [.75, .22, -.22, .14, -.02], [1, -.04, -.1, .03, -.07]], farbe: () => "#1c1b1c" },
  auge: { ort: [.50, .20], r: .16, farbe: "#2a1810", ring: "#e2dfd8" },
  bein: { ort: [-.8, 9.4, 1.5], lauf: 5, dicke: .23, zehe: 2.5, farbe: "#74433a", fuss: [.3, 0], neig: 8 },
  feder: { kopf: .46, rumpf: 1.25 },
  farbe(p) {
    const { x, y, z, s, v, kx, ky, kz, w } = p, dicht = c => (t, q) => t === .6 && !q ? V.mul(F(c), 1.12) : c, schwarz = { c: M("#15181b", "#20262a", w), b: .34, glanz: .5, l: 1.15 };
    if (s > .78) {
      if (ky > .38 && kx < -.35 && kx > -1.2 && kz < .34 && w > .62) return { c: "#15171a", l: 6 + (w - .62) * 18, b: .055, heb: 1.15 - w * .3 };
      if (ky > .42 && kx > -1.3) return schwarz;
      if (kx > .72 || kx > .30 && ky < -.42) return schwarz;
      if (linie([[.6, .08], [.1, -.16], [-.5, -.18]], kx, ky, .13) > .5) return { ...schwarz, l: .8 };
      if (kx > -.2 && ky < -.95) return schwarz;
      return { c: dicht(M("#e8e6df", "#d8d5cc", w)), b: .36 };
    }
    if (s > .62 && v > .15) return { c: dicht(M("#c9c6bc", "#a8a69b", w)), b: .36 };
    if (x > 4.2 + (y - 12) * -.22 + w * .5 && v < .55) return schwarz;
    if (x < -6 + w && v < .05) return { c: M("#9c5f38", "#ae7650", w), b: .4 };
    if (v < .02) return { c: dicht(M("#eceae5", "#e2e0da", w)), b: .4, l: 1.1 };
    return x < -6 ? { c: M("#a8764a", "#8a6a48", w), heb: 0, l: .8 } : { c: M("#323f2e", "#3f4c37", w), glanz: .6, b: .42, heb: 0 };
  },
  schwinge(g, i, n, seite) {
    if (g === "ST") return { c: (t) => t > .93 ? "#cfc6b6" : t > .52 && i < 5 ? "#17191b" : "#eceae5" };
    if (seite === "u") return g === "HS" || g === "AS" ? { c: (t) => g === "HS" && i < 4 && t > .84 ? "#cfcdc7" : "#1f2123" } : g === "UG" ? { c: "#26282a" } : { c: "#e9e7e2" };
    switch (g) {
      case "HS": return { c: (t) => n !== 7 && i < 4 && t > .84 ? "#d3d0c9" : "#17191c", glanz: .4 };
      case "AS": return { c: "#1b1f21", glanz: .5 };
      case "HD": return { c: "#1c2224", glanz: .6 };
      case "TF": return { c: M("#38432e", "#2f3b28", i / n), saum: ["#6d6545", .06], glanz: .6 };
      case "KD": return { c: M(i % 8 < 5 ? "#26383c" : "#3a2b3f", "#27403a", (i * 7 % 5) / 6), glanz: .7 };
      case "MD": return { c: M("#273f38", "#2d4432", i % 3 / 3), glanz: .7, saum: ["#53654a", .06] };
      default: return { c: M("#323f2c", "#3e4a33", i % 4 / 4), saum: ["#666242", .07], glanz: .6 };
    }
  },
  fluegel: { schulter: [6, 14.2], spitze: [-15.6, 9.6], hoehe: 6.4, flanke: .1, bogen: .055, schulterfedern: 1.1, schirm: .84, ende: .22, dicke: .024 },
  offen: { ort: [4.4, 14.6, 2.6], arm: 12, hand: 6, hs: [16.5, 19.5, 21, 21.4, 21, 19.8, 18.2, 16.6, 15.2, 14.4], breite: 1.7, tiefe: 13, nAS: 14, winkel: [14, 84, .8] },
  schwanz: { ort: [-8.4, 10], n: 12, laengen: [9, 9, 9, 8.8, 8.6], breite: 2.2, dach: .4, ruhe: 6, winkel: 14 },
  gleiten: { arm: 10, hand: -10, pfeil: -4, pfeilHand: 12, biegung: .03 },
  schlag: { amp: 42, hub: 8, falte: 30 },
  haltungen: {
    ruhe: {},
    picken: { kette: [[-9, 13.4], [-6.6, 12.8], [-2.8, 12.2], [1.6, 11.4], [5.6, 11.2, 3.5], [8.8, 9.6, 2.5], [10.9, 7, 2.05], [12.4, 5.2]], kopf: -78 },
    flug: { kette: [[-9.6, 14], [-7.2, 14, 2.2], [-3, 14, 3.3], [1.4, 14.2, 3.9], [5.6, 14.8, 3.4], [8.4, 15.6, 2.5], [10.4, 16.2, 2.1], [12.2, 16.8]], kopf: -16, beine: false, faecher: 34 },
  },
  bilder(l) {
    const H = this.haltungen, k = { gier: -20, neig: 6 }, R = H.ruhe;
    return [...l, { id: "x0", haltung: { ...R, bein: [{ x: 2.2 }, { x: -2.4 }] }, blick: k }, { id: "x1", haltung: { ...R, bein: [{ x: -1 }, { x: 1.6, y: 2 }] }, blick: k }, { id: "x2", haltung: H.picken, blick: k }];
  },
});
