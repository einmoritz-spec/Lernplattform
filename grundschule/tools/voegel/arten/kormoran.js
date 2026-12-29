/* Kormoran im Prachtkleid. 88 cm, Spannweite 138 cm. Liegt tief im Wasser (Linie y = 25), stehend Füße bei y = 0 */
art("kormoran", {
  name: "Kormoran", latein: "Phalacrocorax carbo", laenge: 86, groesse: 76, nah: 7.4, wasser: true, sitzt: true, taucht: true, linie: 25,
  kette: [[-24, 25.6, 2.2, 1.3], [-19, 24.8, 4.8, 1.25], [-10, 24.2, 7.6, 1.18], [0, 24.4, 8.6, 1.1], [9, 26, 7.4, 1.05], [14.2, 30.6, 4.9, 1], [15.4, 37, 3.4, 1], [14.4, 43.5, 2.8, 1], [15, 49, 2.7, .95], [17.8, 51.4, 2.75, .86]],
  halsAb: 5, kopfAb: 8.2,
  plus: [[20.4, 51.2, 0, 2.4, 1.9, 1.6, 1.4], [15.2, 51.8, 0, 1.8, 1.7, 1.2, 1.2], [18.6, 49.6, 0, 2, 1.6, 1.5, 1.2]],
  schnabel: { ort: [1.62, -.10], winkel: 6, laenge: 7.4, unter: .93, form: [[0, 1.05, -1.0, .95, -.35], [.15, .8, -.9, .8, -.35], [.45, .52, -.66, .55, -.2], [.78, .46, -.5, .42, -.12], [.9, .5, -.36, .38, -.2], [.97, .1, -.62, .2, -.58], [1, -.55, -.95, .06, -.93]], farbe: (t, h, z, ob) => ob ? M("#55534d", "#8b867a", weich(.95, .3, h) * .8 + .1) : M("#c9a04a", "#a39c8c", weich(.05, .4, t)) },
  auge: { ort: [.86, .22], r: .17, farbe: "#1f8f74", ring: "#1a2a28", pupille: .5 },
  bein: { ort: [-2, 15.5, 4], lauf: 6.2, dicke: .72, zehe: 8, farbe: "#232323", schwimm: true, fuss: [1, 0], neig: 20, hose: 2.7, hoseFarbe: "#182021" },
  feder: { kopf: .75, rumpf: 2.5 },
  farbe(p) {
    const { x, y, s, v, kx, ky, w, r } = p;
    if (s > .82) {
      if (kx > .95 && ky < .55 && flaeche([[.95, .5], [2.6, .35], [2.6, -1.4], [1.15, -1.1], [.9, -.4]], kx, ky, .08) > .5) return { c: M("#d9a531", "#c98a2c", weich(-.2, -1, ky)), kahl: true, glanz: .1 };
      if (oval(.52, -.72, .85, .72, kx, ky, .2) > .45 + w * .1) return { c: M("#e4e0d5", "#d2cdc0", w), l: .9 };
      if (kx < .4 && ky > -1.8 && w > .86) return { c: "#a9aba5", l: 1.5, b: .16 };
      return { c: M("#14191d", "#1f2a2e", w), glanz: .8, b: .3, l: 1.25 };
    }
    if (p.z > 3.2 && oval(-5, 18.4, 3.4, 2.8, x, y, .2) > .5) return { c: M("#e6e3da", "#d2cec4", w), l: 1.1 };
    if (s > .6) return { c: M("#141b1f", "#1d2c33", w), glanz: 1, b: .32, l: 1.2 };
    return { c: M("#141b1f", "#1b2a31", w), glanz: .9, b: .42, ...(x < -8 && v > -.2 ? { heb: 0, l: .7 } : {}) };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" || g === "ST" ? { c: "#4a4844", saum: ["#33312f", .06] } : { c: "#2b2d2d" };
    switch (g) {
      case "HS": return { c: (t) => M("#3b3a35", "#1c1e1f", weich(.2, .8, t)), glanz: .4 };
      case "AS": return { c: "#35332e", saum: ["#1a1c1d", .12], glanz: .4 };
      case "HD": return { c: "#3c3a34", saum: ["#1a1d1e", .14] };
      case "ST": return { c: M("#33363a", "#25282b", i / n), muster: ["#15181a", 1, .10], glanz: .3 };
      default: return { c: M("#4b4539", "#3d3a32", i % 5 / 5), saum: ["#12171a", .20], glanz: .3 };
    }
  },
  fluegel: { schulter: [9.6, 28.2], spitze: [-26, 27], hoehe: 11.2, flanke: .10, bogen: .05, schulterfedern: .85, schirm: .8, ende: .2, dicke: .024 },
  offen: { ort: [5.4, 28, 4.6], arm: 28, hand: 13, hs: [19, 22.5, 23.5, 23, 21.5, 20, 19, 18, 17.4, 17], breite: 2.1, tiefe: 17.5, nAS: 16, winkel: [12, 84, .85], decke: .62 },
  schwanz: { ort: [-19.8, 25.2], n: 14, laengen: [17, 16.6, 15.6, 14, 12, 10], breite: 2.6, dach: .5, ruhe: 9, winkel: 4 },
  schlag: { amp: 38, hub: 8, falte: 26 },
  haltungen: {
    ruhe: { beine: false, nick: 6 },
    sitz: { kette: [[-13.6, 9.6], [-10.4, 13.2], [-5.4, 18.8], [.2, 24.4], [5.4, 29.8], [8.6, 35.6], [8.4, 41.4], [7.2, 46.8], [8.2, 51.6], [11, 53.6]], schwanz: -14 },
    trocknen: { kette: [[-10.4, 7.4], [-8.4, 11.6], [-4.4, 17.8], [.4, 24], [4.6, 30], [7, 36.4], [6.6, 42.6], [5.2, 48.4], [6.4, 53.2], [9.2, 55.2]], schwanz: 4, faecher: 20 },
    putzen: { beine: false, kette: [[], [], [], [], [], [15, 31], [16.8, 37], [15.8, 42.6], [13, 45.6], [10, 45.4]], gier: -116, nick: -42 },
    schlaf: { beine: false, kette: [[], [], [], [], [], [13.8, 30], [14.8, 34], [13.4, 37.4], [10.8, 39.2], [7.8, 38.8]], gier: 162, nick: -20 },
    flug: { kette: [[-24, 26], [-19, 26, 4], [-10, 25.8, 6.4], [0, 26.4, 7.4], [9, 27.6, 6], [16.4, 28.4, 4.1], [23.4, 28.6, 3], [30, 29.4, 2.6], [35.6, 30.8], [38.8, 32]], kopf: -14, beine: false, faecher: 22 },
  },
  bilder(l) {
    const H = this.haltungen, S = H.sitz, T = H.trocknen, fl = d => ({ ...T, fluegel: { arm: 14 + d, hand: -34 - d * .6, pfeil: -8, pfeilHand: 14 + d * .5, dreh: 62 + d, biegung: .04 } }), k = { gier: -52, neig: 5 };
    const T0 = { beine: false, kette: [[], [], [], [], [9.4, 26.6], [16.4, 30.6], [21.6, 32.4, 3.3], [26.4, 30.4, 2.7], [29, 26], [29.8, 23]], kopf: -95 }, T1 = { beine: false, kette: [[], [], [], [], [], [16.4, 28], [23.4, 29], [30, 29.4], [35.6, 29.6], [39, 29.8]], kopf: -34 };
    return [...l.map(q => q.id === "t0" ? { ...q, haltung: T0, blick: { ...q.blick, kipp: -8 } } : q.id === "t1" ? { ...q, haltung: T1 } : q.id === "s6" ? { ...q, haltung: { ...S, gier: -122, nick: -30 } } : q.id === "w10" ? { ...q, blick: { ...q.blick, kipp: 30 } } : q),
      { id: "x0", haltung: fl(0), blick: k }, { id: "x1", haltung: fl(7), blick: k }, { id: "x2", haltung: fl(-7), blick: k }];
  },
});
