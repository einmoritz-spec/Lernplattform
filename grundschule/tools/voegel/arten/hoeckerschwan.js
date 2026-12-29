/* Höckerschwan, Männchen. 150 cm mit gestrecktem Hals, Spannweite 220 cm. Wasserlinie bei y = 0 */
art("hoeckerschwan", {
  name: "Höckerschwan", latein: "Cygnus olor", laenge: 150, groesse: 110, nah: 7, wasser: true, gruendelt: true, linie: 0,
  kette: [[-46, 14, 2, 1.7], [-35.5, 11, 7.6, 1.4], [-20, 8, 13.5, 1.25], [-5, 7, 16, 1.2], [10, 7.5, 15.5, 1.15], [22, 10, 12, 1.1], [29.4, 16, 7.6, 1], [31.6, 26, 5.2, 1], [30, 37, 4.3, 1], [29.6, 48, 4.0, 1], [33.2, 56.4, 4.05, .95], [39.5, 58, 4.4, .84]],
  halsAb: 6, kopfAb: 10.2,
  plus: [[43.4, 56.4, 0, 3.6, 2.9, 2.4, 2], [45.3, 59.0, 0, 2.1, 2.1, 1.35, .8]],
  schnabel: { ort: [1.35, -.28], winkel: -33, laenge: 9.2, flach: true, form: [[0, 2.2, -1.9, 1.75, -.9], [.15, 1.9, -1.7, 1.6, -.9], [.45, 1.1, -1.4, 1.5, -.75], [.75, .8, -1.05, 1.6, -.4], [.92, .7, -.8, 1.4, -.3], [1, .1, -.5, .6, -.2]], farbe: (t, h, z, ob) => t > .9 && Math.abs(z) < .6 || t < .07 ? "#1d1a18" : !ob ? "#8a4a2c" : linie([[.12, .4], [.34, .5]], t, h, .10) > .5 ? "#23201d" : h < .22 && t < .8 ? "#2a2420" : M("#d9612c", "#e07a45", t) },
  auge: { ort: [.62, .16], r: .115, farbe: "#2a1a12", ring: "#141210" },
  bein: { ort: [-12, -2, 7], lauf: 11, dicke: 1.1, zehe: 13, farbe: "#2e2d2c", schwimm: true, fuss: [-14, -14] },
  feder: { kopf: 1.3, rumpf: 4.6 },
  farbe(p) {
    const { x, y, s, v, kx, ky, w, r } = p, dicht = c => (t, q) => t === .6 && !q ? V.mul(F(c), 1.12) : c;   // Haut so hell wie die Federn
    if (s > .86) {
      if (flaeche([[2, 1.4], [1.05, .42], [.62, .22], [.95, -.10], [1.0, -.75], [2, -1]], kx, ky, .05) > .5) return { c: "#1c1a19", kahl: true, glanz: .2 };
      return { c: dicht(M("#e6dfcd", "#ddd3bd", w * .2 + weich(-.3, 1, ky) * .7)), b: .34, heb: .06, l: 1.2 };
    }
    if (s > .5) return { c: dicht(M("#e9e6dc", "#e1d9c7", w * .25 + weich(.6, .9, s) * .7)), b: .34, heb: .06, l: 1.2 };
    return { c: dicht(M("#eae8e2", "#e4e1da", w)), saum: ["#dad8d1", .06], l: 1.15, b: .46, heb: .07 };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" || g === "ST" ? { c: "#dedcd6", saum: ["#c9c6bf", .08] } : { c: "#e8e6df", saum: ["#d2cfc8", .1] };
    return { c: M("#ebe9e4", "#e3e1da", i % 3 / 3), saum: ["#d3d1ca", g === "HS" || g === "AS" ? .10 : .07] };
  },
  fluegel: { schulter: [19, 15], spitze: [-47, 21], hoehe: 23, frei: .62, flanke: .06, bogen: .115, schulterfedern: 1.25, schirm: .84, ende: .22, dicke: .02 },
  offen: { ort: [13, 16, 10], arm: 48, hand: 19, hs: [32, 37, 38, 37, 35, 32, 30, 28, 27, 26], breite: 3, tiefe: 27, nAS: 20, winkel: [9, 84, .8] },
  schwanz: { ort: [-42, 13.6], dach: .7, n: 16, laengen: [17, 16.4, 15, 13, 11], breite: 4.6, ruhe: 9, winkel: 0 },
  schlag: { amp: 34, hub: 10, falte: 20 },
  haltungen: {
    ruhe: { beine: false },
    schlaf: { beine: false, kette: [[], [], [], [], [], [], [28.5, 17], [31, 24, 5.6], [29.5, 30, 5], [25.5, 33.5, 4.6], [21, 35.5, 4.6], [16, 35]], gier: 166, nick: -26 },
    putzen: { beine: false, kette: [[], [], [], [], [], [], [30, 17], [35, 25, 5.8], [36, 35, 4.8], [32.5, 43.5], [27, 47], [22, 45]], gier: -115, nick: -38 },
    flug: { kette: [[-46, 13.6], [-36, 13, 7], [-20, 12.5, 12], [-5, 13, 14], [10, 14, 13], [23, 16, 10], [36, 17.5, 6.8], [50, 18.4, 4.9], [64, 19, 4.4], [77, 19.6, 4.2], [88, 20.2, 4.2], [94, 20.4]], kopf: 20, beine: false, faecher: 11 },
  },
  bilder(l) {
    const F = this.haltungen.flug, G0 = { beine: false, kette: [[], [], [], [], [], [23, 11], [33, 15], [42, 16, 5.6], [49, 11, 4.7], [53, 2, 4.4], [56, -7, 4.4], [58, -12]], kopf: -72 };
    return l.map(q => q.id === "g0" ? { ...q, haltung: G0, blick: { ...q.blick, kipp: -5 } } : q.id === "g1" ? { ...q, haltung: { ...F, faecher: 14, kopf: 10 } } : q.id === "w10" ? { ...q, blick: { ...q.blick, kipp: 24 } } : q);
  },
});
