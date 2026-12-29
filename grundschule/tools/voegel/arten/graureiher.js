/* Graureiher. 94 cm, Spannweite 185 cm. Im Flug Hals eingezogen; der Flugkörper liegt 14 cm weiter vorn, damit die Beine hinten ansetzen */
art("graureiher", {
  name: "Graureiher", latein: "Ardea cinerea", laenge: 94, groesse: 90, nah: 11,
  kette: [[-20, 30, 2.2, 1], [-16, 33.5, 5, .98], [-8.5, 40, 7.9, .95], [0, 46.5, 8.6, .92], [6, 52.5, 7, .9], [9.6, 58, 4.4, .9], [9.4, 64.5, 2.9, .95], [6.6, 70.5, 2.35, .95], [6.6, 76.5, 2.15, .95], [9.4, 81.4, 2.2, .92], [13.4, 83.4, 2.5, .82]],
  halsAb: 5, kopfAb: 9.2,
  plus: [[16.4, 83.2, 0, 3.1, 1.9, 1.6, 1.4], [-3, 36, 2.9, 2.6, 5.2, 2.2, 2.4]],
  schnabel: { ort: [2.25, -.08], winkel: -5, laenge: 12.8, unter: .98, form: [[0, 1.12, -.95, .85, -.22], [.12, .98, -.88, .72, -.2], [.5, .62, -.58, .46, -.08], [.85, .24, -.26, .2, 0], [1, .01, -.05, .03, -.01]], farbe: (t, h, z, ob) => ob ? M(h > .72 ? "#7d6a42" : "#ad8445", "#8f7f58", t) : M("#bb9049", "#ab9462", t) },
  auge: { ort: [1.12, .16], r: .2, farbe: "#d8b233", ring: "#3a3524", pupille: .30 },
  bein: { ort: [-3, 40, 3], lauf: 17.5, dicke: .55, zehe: 7.5, farbe: "#857259", fuss: [.5, 0], neig: 7, flug: [-1.45, -.02] },
  feder: { kopf: .75, rumpf: 3 },
  farbe(p) {
    const { x, y, z, s, v, kx, ky, w, r } = p, dicht = c => (t, q) => t === .6 && !q ? V.mul(F(c), 1.1) : c;
    if (s > .9) {
      if (kx > 1.7 && ky < .55 && ky > -.45 && linie([[1.1, .1], [2.6, -.1]], kx, ky, .3) > .5) return { c: "#b9a869", kahl: true, glanz: .1 };
      if (linie([[1.55, .62], [.6, .62], [-.6, .46], [-1.9, -.35], [-2.5, -1.2]], kx, ky, .34) > .5) return { c: M("#1b2028", "#2a323d", w), b: .3, l: kx < -1.2 && w > .55 ? 5 : 1.4, heb: kx < -1.2 ? .06 : .05 };
      return { c: dicht(M("#ecebe6", "#dedcd6", w * .4)), b: .32, l: 1.25, heb: .05 };
    }
    if (s > .54) {
      if (s > .60 && v < -.62 && z > .35 && z < 1.35 && Math.sin(s * 210 + w * .8) > -.15) return { c: "#22272d", b: .26, l: 1.5 };
      return { c: dicht(M(M("#d9d8d3", "#c3c3c1", weich(-.3, .8, v)), "#e9e7e1", weich(.1, -.7, v))), b: .3, l: 1.4, heb: .05 };
    }
    if (y < 38 && x > -8 && x < 3) return { c: dicht(M("#d5d6d4", "#c3c6c6", w)), b: .36, l: .9 };
    if (v > -.42 && oval(7.6, 54.6, 2.3, 3.6, x, y, .2) > .5 && z > 1.6) return { c: M("#20252c", "#2c323a", w), b: .3, l: 1.3 };
    if (x > 3.6 && v < -.42 && y < 58) return { c: M("#ecebe5", "#d9d8d2", w), b: .16, l: 2.3, heb: .1 };
    if (v < -.2) return z > 3 ? { c: M("#3a4048", "#59616a", w), b: .3, l: 1.2 } : { c: M("#e3e3df", "#d2d2ce", w), b: .3, l: 1.2 };
    return { c: M("#8d969d", "#7e888f", w), b: .38, l: 1.1 };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#565c62", saum: ["#474d53", .06] } : g === "ST" ? { c: "#a3a9ad" } : { c: M("#8d949a", "#7e868c", i % 3 / 3) };
    const falt = g === "KD" && n === 32;
    switch (g) {
      case "HS": case "HD": return { c: "#333a43", glanz: .3 };
      case "AS": return { c: n === 8 ? "#4a525b" : "#3a424b", saum: ["#69727b", .05] };
      case "TF": return { c: "#7b858d", saum: ["#98a1a7", .08] };
      case "ST": return { c: "#8b949b", saum: ["#a5adb2", .06] };
      case "SF": return { c: M("#98a1a7", "#a9b1b6", i % 3 / 3), saum: ["#c3c9cc", .16] };
      case "KD": return falt ? (i < 8 && i > 2 ? { c: "#262b32" } : { c: M("#939ca3", "#a0a8ae", i % 4 / 4), saum: ["#b3babe", .10] }) : { c: n > 14 && i < 3 ? "#e4e5e3" : M("#939ca3", "#a0a8ae", i % 3 / 3) };
      default: return { c: M("#8f989f", "#9ba4aa", i % 4 / 4), saum: ["#b3babe", .10] };
    }
  },
  fluegel: { schulter: [8.4, 53.4], spitze: [-27, 27.5], hoehe: 16.5, flanke: 0, bogen: .055, schulterfedern: 1.2, schirm: .8, ende: .2, dicke: .02 },
  offen: { ort: [18, 49.6, 4.6], arm: 38, hand: 16, hs: [27, 32, 33.5, 33, 31, 29, 27.5, 26.5, 26, 25.5], breite: 3, tiefe: 25.5, nAS: 18, winkel: [10, 84, .8] },
  schwanz: { ort: [-18.5, 31.6], n: 12, laengen: [13, 13, 12.6, 12, 11], breite: 3.8, dach: .5, ruhe: 7, winkel: 40 },
  gleiten: { arm: 15, hand: -30, pfeil: -5, pfeilHand: 14, biegung: -.03 },
  schlag: { amp: 33, hub: 8, falte: 26 },
  haltungen: {
    ruhe: {},
    picken: { kette: [[-22, 36], [-17.5, 37.6], [-9, 41], [0, 45], [7.6, 46, 6.8], [14, 43.5], [20, 38], [24.6, 31], [28, 23.6], [30.8, 17.4], [33.2, 14]], kopf: -82 },
    ruhig: { kette: [[-17, 27], [-13.6, 31], [-7.4, 38.4], [-1, 46], [4, 52.6, 7.6], [8, 57.6, 5.8], [10.6, 61.4, 4.4], [8.8, 65, 3.7], [6, 66.6, 3.2], [7.2, 69, 2.8], [11.2, 71]], schwanz: 4 },
    lauern: { kette: [[-22.4, 37], [-17.8, 38.8], [-9.2, 42.4], [0, 46.4], [7.8, 49.4], [13.8, 51.6], [20, 54.6], [26.4, 58], [32.4, 61.2], [37.4, 63.4], [41.6, 64.2]], kopf: -16 },
    stoss: { kette: [[-22, 40], [-17.4, 41], [-9, 43], [0, 45], [7.6, 44.4, 6.6], [14.4, 41], [20.6, 35], [26, 27.4], [30, 19.2], [33, 12.4], [35.2, 9]], kopf: -84 },
    flug: { kette: [[-17, 45.4], [-12, 45.8, 4.2], [-1, 46.4, 5.8], [11, 47.4, 7], [21, 47.4, 6], [28.6, 46.2, 4.8], [33.4, 47, 4], [32.6, 51, 3.4], [29.4, 53.4, 3], [32, 55.6, 2.5], [36.4, 56.2]], kopf: -8, beine: "flug", faecher: 16 },
  },
  /* Schmuckfedern: zwei lange schwarze am Hinterkopf, hängen den Nacken hinab */
  zusatz(v) {
    const k = v.kopf; [[13.5, 200, 42, .35], [11, 204, 34, -.35]].forEach(([l, w0, ab, z], i) => {
      let x = k.x - k.r * 2.0, y = k.y + k.r * (.05 - i * .16); const n = 16, P = []; for (let j = 0; j <= n; j++) { const a = (w0 + ab * Math.pow(j / n, .8)) * G; P.push([x, y, a]); x += Math.cos(a) * l / n; y += Math.sin(a) * l / n; }
      for (const s of [1, -1]) v.feder(l, .4, n, 2, (t, q) => { const [X, Y, a] = P[Math.round(t * n)], b = .36 * (1 - .75 * t) * q; return { p: [X - Math.sin(a) * b, Y + Math.cos(a) * b, z + s * .06 * (1 - q * q)], n: V.norm([0, .35, s]) }; }, F("#1b2028"), { glanz: .4 }, KN - .001, 2);
    });
  },
  bilder(l) {
    const H = this.haltungen, k = { gier: -20, neig: 6 }, R = H.ruhe;
    return [...l.map(q => q.id === "s6" ? { ...q, haltung: { ...R, gier: -128, nick: -30 } } : q),
      { id: "x0", haltung: H.ruhig, blick: k }, { id: "x1", haltung: H.lauern, blick: k }, { id: "x2", haltung: H.stoss, blick: k },
      { id: "x3", haltung: { ...R, bein: [{ x: 6 }, { x: -7 }] }, blick: k }, { id: "x4", haltung: { ...R, bein: [{ x: -3 }, { x: 4, y: 6 }] }, blick: k }];
  },
});
