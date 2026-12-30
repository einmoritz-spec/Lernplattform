/* Rohrdommel. 75 cm, Spannweite 120 cm. Gedrungener Reiher in Schilffarben: schwarzer Scheitel und Bartstreif, längs gestreifter Hals, gebänderte Schwingen, grünliche Beine mit sehr langen Zehen.
   Im Flug liegt der Kopf auf den Schultern, die Füße ragen weit hinter den kurzen Schwanz. */
art("rohrdommel", {
  name: "Rohrdommel", latein: "Botaurus stellaris", laenge: 75, groesse: 90, nah: 11, streu: .16,
  kette: [[-15.4, 15.0, 2.0, 1], [-12, 17.4, 5.2, .96], [-5.8, 21.2, 8.3, .88], [.6, 25.8, 9.0, .82], [5.6, 30.6, 8.2, .78], [8.6, 35.2, 6.9, .76], [9.8, 39.4, 5.7, .75], [10.2, 43.2, 4.7, .76], [11.2, 46.2, 3.7, .8], [14.4, 48.8, 2.5, .84]],
  halsAb: 4.2, kopfAb: 8.2,
  plus: [[17.3, 48.9, 0, 3.6, 1.6, 1.45, -4], [12.6, 48.2, 0, 3.4, 1.9, 1.9, 4]],
  schnabel: { ort: [1.62, -.02], winkel: -2, laenge: 9.4, unter: .97, form: [[0, .96, -.86, .8, -.2], [.12, .95, -.86, .74, -.19], [.24, .9, -.84, .65, -.17], [.5, .7, -.66, .46, -.06], [.82, .36, -.34, .22, 0], [1, .02, -.04, .03, -.01]], farbe: (t, h, z, ob) => ob ? M(h > .7 ? "#4b4738" : "#8d9270", "#57523f", t * t) : M("#a5a679", "#8f8a5e", t) },
  auge: { ort: [1.16, .16], r: .22, farbe: "#d39a2e", ring: "#5d6350", pupille: .4 },
  bein: { ort: [-1.4, 18, 2.6], lauf: 9.8, dicke: .8, zehe: 9.4, farbe: "#93944f", kralle: "#6b5b3d", hose: 1.05, hoseFarbe: t => ({ c: M("#e4cf9f", "#d5b97f", t), l: .9 }), fuss: [1.2, 0], neig: 14, flug: [-1.35, -.06] },
  feder: { kopf: .85, rumpf: 2.7 },
  farbe(p) {
    const { x, y, z, s, v, kx, ky, w, r } = p, az = Math.abs(z), gold = M("#dcb468", "#cda055", w * .6 + r * .4);
    if (s > .86) {
      /* Zügel graugrün, flacher schwarzbrauner Scheitel, verwaschener Bartstreif */
      const nah = kx > 1.1 ? { l: .5, heb: 0 } : {};
      if (kx > 1.3 && ky < .3 && ky > -.5 && linie([[1.2, .1], [2.8, -.1]], kx, ky, .3) > .5) return { c: "#a3aa86", kahl: true, glanz: .1 };
      const haube = weich(.36, .56, ky + .06 * Math.max(0, kx - .6) - .42 * Math.min(0, kx + .3));
      if (haube > .5) return { c: M("#2b241d", "#40352a", w), b: .3, l: 1, heb: .03, ...nah };
      if (Math.abs(p.kz) > .3 && linie([[1.9, -.5], [1.2, -.66], [.4, -.95], [-.4, -1.4]], kx, ky, .17) > .5) return { c: M("#5a4029", "#73522f", w), b: .28, l: 1 };
      if (ky < -.78 && kx > -.9) return az < .35 ? { c: "#b9793f", b: .24, l: 1, ...nah } : { c: M("#f0e2be", "#e6d1a2", w), b: .28, l: 1, ...nah };
      return { c: M("#d0a45c", "#bd8f4b", w), b: .28, l: 1.1, muster: kx < .3 ? ["#a5793f", 7, 5] : undefined, ...nah };
    }
    const hw = Math.max(.6, 3.6 - 2 * weich(.45, .8, s)), u = az / (hw * 1.5);
    if ((s > .34 && v < -.12) || v < -.42) {
      /* Kehle bis Bauch: rahmfarben, schmale zimtbraune Längsstreifen, am Bauch nur noch einzelne Striche */
      const welle = .07 * Math.sin(s * 30 + 2 * w), st = Math.max(1 - Math.abs(u - .02) / .09, 1 - Math.abs(u + welle - .4) / .09, 1 - Math.abs(u - welle - .78) / .09, 1 - Math.abs(u + welle - 1.14) / .08), bauch = s < .44, luecke = Math.sin(s * 80 + Math.round(u * 2) * 2.4) < (bauch ? .2 : -.8);
      const grund = M(M("#e9d3a0", "#dcbd80", w), gold, weich(.7, 1.3, u) * (bauch ? .6 : 1));
      if (st > .1 && !luecke && s > .16) return { c: M("#a2703a", "#7d5229", w), b: .15, l: s > .5 ? 1.6 : 2, heb: .05, saum: ["#dcb473", .2] };
      return { c: grund, b: .32, l: s > .5 ? 1.4 : 1.8, heb: .06 };
    }
    /* Halsseiten goldbraun mit feinen Wellen, hinten dunkler */
    if (s > .5) return { c: M(gold, "#a97c43", (v > .4 ? .55 : .15) + .3 * w), b: .32, l: 1.3, heb: .05, muster: [v > .5 ? "#5e4427" : "#94683a", 7, v > .5 ? 3.5 : 5] };
    /* Rücken: schwarze Längsreihen, dazwischen rahmgoldene */
    if (v > .3) { const lg = s < .14 ? .8 : 1.65, reihe = Math.sin(z * 2.1 + 1.57 + .35 * Math.sin(x * .5)); return reihe > -.05 ? { c: M("#231b14", "#38291c", w), b: .3, l: lg, saum: ["#dfb971", .13], heb: .03 } : { c: M("#e6c684", "#d6ad66", w), b: .3, l: lg, muster: ["#3a2a1b", 1, .13], heb: .03 }; }
    return { c: M("#e0bf7c", "#cfa55c", w), b: .36, l: s < .14 ? .8 : 1.4, muster: w > .25 ? ["#4a3320", 5, .5 + .2 * w] : undefined };
  },
  schwinge(g, i, n, seite) {
    const kern = "#33261b", h = (a, b = 0) => { const q = Math.sin((i + 1) * 12.9898 + a * 78.233 + b * 37.7) * 43758.5453; return q - Math.floor(q); };
    /* unregelmäßige Bänder: je Feder und Fahne verschoben, zur Wurzel heller */
    const band = (hell, dunkel, zahl, an = .5) => (t, q) => { const f = q > 0 ? 0 : 1, y = t * zahl + h(1, f) * .5 + .28 * Math.sin(t * 17 + h(2, f) * 6.3), k = Math.floor(y), u = y - k, br = an * (.7 + .6 * h(k + 3, f)); return M(hell, dunkel, weich(0, .14, u) * (1 - weich(br, br + .16, u))); };
    if (seite === "u") return g === "HS" || g === "AS" ? { c: band("#d3b88a", "#8b6a47", 9, .42) } : g === "ST" ? { c: band("#c39a5c", "#5b4028", 5) } : { c: M("#e8d2a2", "#dcbf87", i % 3 / 3), muster: ["#9a7648", 2, 3] };
    /* Decken goldgelb mit schwarzen Pfeilen, Schultern schwarz mit rahmfarbener Kante, Schwingen dunkel mit rostroten Bändern */
    const g0 = h(5), pfeil = (hell, w) => ({ c: M(hell, "#c99d56", g0 * .7), muster: [M("#2f2217", "#5d4228", h(6)), 5, w - .14 + .22 * h(7)], saum: ["#e2bf7c", .06] });
    switch (g) {
      case "HS": return { c: band("#a16d3e", "#38291d", 11, .55) };
      case "HD": return { c: band("#d0a058", "#49341f", 5, .42) };
      case "AS": return { c: band("#c39352", "#45321f", 10, .5), saum: ["#d8b26c", .08] };
      case "TF": return pfeil("#d6ab64", .62);
      case "SF": return { c: (t, q) => q > 0 ? M("#1f1812", "#33251a", t) : M("#2b2017", "#d9b269", weich(.25, .5, t) * (1 - weich(.72, .86, t))), saum: ["#e8cb8c", .2] };
      case "ST": return { c: "#c0924f", muster: ["#7a5a38", 9, 4], saum: ["#cfa665", .08] };
      case "GD": return pfeil("#dcb46a", .58);
      case "MD": return pfeil("#e0b96f", .55);
      default: return pfeil("#e2bd75", .5);
    }
  },
  fluegel: { schulter: [6.8, 31.8], spitze: [-18.4, 12.6], hoehe: 16, flanke: .05, bogen: .06, schulterfedern: 1.25, schirm: .82, ende: .26, dicke: .02 },
  offen: { ort: [9, 25.4, 4], arm: 23, hand: 10.5, hs: [17.5, 21.5, 23, 23.2, 22.6, 21.6, 20.6, 19.8, 19.2, 18.8], breite: 3, tiefe: 19.5, nAS: 14, winkel: [12, 84, .8] },
  schwanz: { ort: [-12.4, 16.4], n: 10, laengen: [9.6, 9.5, 9.2, 8.8, 8.2], breite: 3.9, dach: .5, ruhe: 7, winkel: 38 },
  gleiten: { arm: 13, hand: -24, pfeil: -4, pfeilHand: 12, biegung: -.02 },
  schlag: { amp: 38, hub: 8, falte: 26 },
  haltungen: {
    ruhe: {},
    /* Kopf eingezogen, dicker Hals: so steht sie die meiste Zeit */
    ruhig: { kette: [[-16.2, 14.4], [-12.8, 16.8], [-6, 20.8], [1, 24.6], [6.8, 27.8], [10.4, 30.8], [11.6, 33.8], [11.4, 36.4], [12.6, 38.4], [16, 39.6]], kopf: 2, schwanz: 2 },
    /* Pfahlstellung: Körper, Hals und Schnabel senkrecht */
    pfahl: { kette: [[-9.6, 9.0], [-8.2, 12.6], [-5, 19.8], [-1.6, 27.6], [.8, 35.0], [2, 41.6], [2.5, 47.8], [2.8, 53.6], [3.1, 58.8], [3.7, 63.2]], kopf: 74 },
    /* geducktes Schleichen: alles waagerecht, Hals halb eingezogen */
    schleichen: { kette: [[-17.4, 15.4], [-13.8, 17.2], [-6.4, 19.2], [1.4, 19.4], [8, 18.8], [12.8, 19.0], [16.2, 19.8], [19, 20.9], [21.8, 22.0], [25.6, 22.7]], kopf: 3 },
    lauern: { kette: [[-17.2, 17.4], [-13.6, 18.7], [-6.4, 19.9], [1.4, 19.5], [8.2, 18.5], [13.6, 18.1], [18, 18.4], [21.8, 19.0], [25.2, 19.4], [29, 18.8]], kopf: -22 },
    stoss: { kette: [[-16.6, 24.4], [-13, 24.6], [-6, 23.6], [1.4, 21.4], [8, 18.2], [13.2, 14.6], [17.4, 10.8], [21, 7.0], [24, 3.6], [27, 0.6]], kopf: -50 },
    picken: { kette: [[-16.6, 22.4], [-13, 23.0], [-6, 22.8], [1.4, 21.2], [8, 18.8], [12.8, 15.8], [16.4, 12.4], [19.2, 9.0], [21.4, 6.0], [23.6, 3.4]], kopf: -58 },
    /* Rufen: Hals eingezogen und dick, Schnabel nach unten */
    dommeln: { kette: [[-16.6, 16.8], [-13, 18.6], [-6.2, 21.4], [1.2, 23.6], [7.4, 25.6], [11.4, 27.8], [13.8, 30.2], [15.2, 32.4], [17.4, 33.8], [20.8, 33.8]], kopf: -30 },
    schlucken: { kette: [[-14.5, 14.0], [-11.4, 16.4], [-5.6, 20.6], [.6, 25.8], [5.4, 31.4], [7.6, 37.0], [8, 42.4], [8.2, 47.6], [9.4, 52.2], [12, 55.6]], kopf: 38 },
    flug: { kette: [[-15.8, 25.8], [-12, 26.4], [-4.6, 26.8], [3.4, 26.6], [10, 25.6], [14.6, 24.6], [17.6, 24.6], [19.6, 25.8], [22, 27.0], [25.8, 27.4]], kopf: -2, beine: "flug", faecher: 14 },
  },
  bilder(l) {
    const H = this.haltungen, k = { gier: -20, neig: 6 }, R = H.ruhe, V = { gier: -58, neig: 5 };
    return [...l.map(q => q.id === "s6" ? { ...q, haltung: { ...R, gier: -128, nick: -30 } } : q),
      { id: "x0", haltung: H.ruhig, blick: k }, { id: "x1", haltung: H.lauern, blick: k }, { id: "x2", haltung: H.stoss, blick: k },
      { id: "x3", haltung: { ...H.schleichen, bein: [{ x: 6 }, { x: -7 }] }, blick: k }, { id: "x4", haltung: { ...H.schleichen, bein: [{ x: -3 }, { x: 4, y: 6 }] }, blick: k },
      { id: "x5", haltung: H.pfahl, blick: k }, { id: "x6", haltung: H.pfahl, blick: V }, { id: "x7", haltung: { ...H.dommeln, plustern: .25 }, blick: k }, { id: "x9", haltung: { ...H.dommeln, plustern: 1 }, blick: k }, { id: "x8", haltung: H.schlucken, blick: k }];
  },
});
