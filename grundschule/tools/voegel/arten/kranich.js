/* Kranich. 115 cm, Spannweite 228 cm. Flugkörper 16 cm weiter vorn, damit die Beine hinten ansetzen */
art("kranich", {
  name: "Kranich", latein: "Grus grus", laenge: 116, groesse: 110, nah: 12, kreist: true, schraeglage: 14,
  kette: [[-22, 50, 2.8, 1.05], [-17.5, 52.8, 6, 1.05], [-9.5, 57.8, 9.2, 1.02], [0, 62.4, 10.2, 1], [7.6, 68, 8.3, .98], [11.8, 75.6, 5.2, .96], [12.6, 84, 3.5, .96], [11.4, 93, 2.7, .96], [10.8, 101.4, 2.45, .95], [12.4, 107.8, 2.45, .92], [16, 110.4, 2.75, .82]],
  halsAb: 5, kopfAb: 9.2,
  plus: [[18.6, 109.8, 0, 2.7, 1.9, 1.7, 1.4], [-3, 52, 3.4, 3, 5.8, 2.5, 2.8]],
  schnabel: { ort: [1.62, -.14], winkel: -7, laenge: 11, unter: .98, form: [[0, 1.1, -.95, .85, -.2], [.2, .9, -.82, .68, -.15], [.6, .6, -.55, .44, -.05], [.9, .26, -.25, .2, 0], [1, .02, -.06, .04, -.02]], farbe: (t, h, z, ob) => M("#7f7a68", "#a59a78", weich(.1, .8, t)) },
  auge: { ort: [.72, .22], r: .16, farbe: "#b5452c", ring: "#1c1a1a", pupille: .34 },
  bein: { ort: [-3, 55, 3.6], lauf: 25, dicke: .72, zehe: 7.6, farbe: "#2b2a2a", fuss: [.5, 0], neig: 5, flug: [-1.4, -.03] },
  feder: { kopf: .85, rumpf: 3.7 },
  farbe(p) {
    const { x, y, z, s, v, kx, ky, w } = p, dicht = c => (t, q) => t === .6 && !q ? V.mul(F(c), 1.1) : c;
    const schwarz = { c: M("#1d1f22", "#2a2c30", w), b: .28, l: 1.3, heb: .05 }, hell = { c: dicht(M("#e2e0da", "#d2d0ca", w)), b: .28, l: 1.3, heb: .05 };
    if (s > .915) {
      if (ky > .56 && kx > -1.1 && kx < .55) return { c: M("#a83a2c", "#8f2f25", w), l: .7, b: .35 };
      if (kx > .5 || ky > .5) return schwarz;
      if (linie([[.75, -.05], [-.3, -.10], [-1.4, -.5], [-1.9, -1.4], [-2.1, -2.6]], kx, ky, .52) > .5) return hell;
      return schwarz;
    }
    if (s > .60) {
      const e = w * .035;
      if (s > .665 + e && (v < .12 && v > -2 && s < .90 || v < -.1)) return schwarz;
      if (s > .74 + e) return hell;
      if (s > .665) return { c: M("#b9bbba", "#d2d1cc", weich(.67, .76, s) + w * .2), b: .3, l: 1.3 };
    }
    return { c: M(M("#969b9e", "#878c90", w), "#a5a9ab", weich(.2, -.7, v) * .6), saum: ["#a9adaf", .07], b: .38, l: 1.15, ...(x < -10 && v > -.3 ? { heb: 0, l: .7 } : {}) };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#33353a", saum: ["#28292d", .05] } : g === "ST" ? { c: "#6f7478" } : { c: M("#9ba0a3", "#8e9396", i % 3 / 3), saum: ["#b2b6b8", .08] };
    switch (g) {
      case "HS": return { c: "#212328", glanz: .3 };
      case "AS": return { c: "#2d3035", saum: ["#474b50", .05] };
      case "HD": return { c: "#3a3d42" };
      case "TF": return { c: (t, q) => M("#8b9093", "#24272c", weich(.42, .74, t + Math.abs(q) * .06)), saum: ["#5a5f64", .05] };
      case "ST": return { c: (t) => M("#565a5f", "#1f2226", weich(.3, .7, t)) };
      case "GD": return { c: M("#868b8f", "#92979a", i % 3 / 3), saum: ["#a9adaf", .08] };
      case "SF": return { c: M("#8f9396", "#9da1a3", i % 4 / 4), saum: ["#b4b7b8", .10] };
      default: return { c: M("#959a9d", "#a1a5a8", i % 4 / 4), saum: ["#b4b8b9", .10] };
    }
  },
  fluegel: { schulter: [9.6, 69.4], spitze: [-35, 38], hoehe: 18, flanke: 0, bogen: .075, schulterfedern: 1, schirm: 1.02, ende: .42, dicke: .024 },
  offen: { ort: [19.5, 64.4, 5.6], arm: 47, hand: 19, hs: [30, 37, 40, 40.5, 39, 36, 33.5, 32, 30.5, 29.5, 29], breite: 3.2, tiefe: 29, nAS: 20, winkel: [12, 84, .85], finger: 5 },
  schwanz: { ort: [-20.5, 51.4], n: 12, laengen: [17, 17, 16.6, 16, 15], breite: 5, dach: .6, ruhe: 9, winkel: 46 },
  gleiten: { arm: 7, hand: 1, pfeil: -3, pfeilHand: 6, biegung: .09 },
  schlag: { amp: 32, hub: 8, falte: 22 },
  haltungen: {
    ruhe: {},
    picken: { kette: [[-24.4, 57], [-19.6, 58], [-10.4, 60], [0, 61.4], [9, 60.8, 7.8], [17, 57.2, 5], [24.6, 50.4, 3.5], [30.4, 41.6], [34, 32], [36.6, 22.4], [39.2, 16.4]], kopf: -88 },
    flug: { kette: [[-18, 60.4], [-13.4, 60.8, 5], [-2, 61.4, 7.4], [11, 62.4, 8.6], [22, 63.4, 7.2], [32, 64.4, 4.8], [41.6, 65, 3.3], [51.4, 65.2, 2.6], [60.4, 65.2, 2.4], [67.4, 65.6], [71.4, 66.4]], kopf: -10, beine: "flug", faecher: 24 },
  },
  bilder(l) {
    const H = this.haltungen, k = { gier: -20, neig: 6 }, R = H.ruhe;
    return [...l.map(q => q.id === "s6" ? { ...q, haltung: { ...R, gier: -126, nick: -28 } } : q),
      { id: "x0", haltung: { ...R, bein: [{ x: 9 }, { x: -10 }] }, blick: k }, { id: "x1", haltung: { ...R, bein: [{ x: -4 }, { x: 6, y: 9 }] }, blick: k }, { id: "x2", haltung: H.picken, blick: k }];
  },
});
