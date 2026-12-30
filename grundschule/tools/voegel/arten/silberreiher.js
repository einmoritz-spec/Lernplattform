/* Silberreiher im Schlichtkleid. 95 cm, Spannweite 160 cm. Im Flug Hals eingezogen; der Flugkörper liegt 14 cm weiter vorn, damit die Beine hinten ansetzen */
/* Flügelunterseite kühler: im warmen Licht von unten wird helles Weiß und Grau sonst beige. schwingeRoh: ohne das, für das 3D-Modell mit eigenem Licht */
Vogel.kuehl ??= (...ids) => { for (const id of ids) { const a = ARTEN[id], f = a.schwingeRoh = a.schwinge, k = c => typeof c === "function" ? (t, q) => k(c(t, q)) : F(c).map((x, i) => Math.min(1, x * [.95, .99, 1.06][i])); a.schwinge = function (...q) { const r = f.apply(this, q); return q[3] === "u" ? { ...r, c: k(r.c), ...(r.saum ? { saum: [k(r.saum[0]), r.saum[1]] } : {}) } : r; }; } };
art("silberreiher", {
  name: "Silberreiher", latein: "Ardea alba", laenge: 95, groesse: 90, nah: 11,
  kette: [[-20, 30, 2.2, 1], [-16, 33.5, 4.4, .98], [-8.5, 40, 7, .95], [0, 46.5, 7.6, .92], [6, 52.5, 6, .9], [9.8, 59, 3.7, .9], [10.8, 67, 2.45, .95], [6.8, 73.6, 2, .95], [5.6, 81, 1.85, .95], [8, 87.2, 1.9, .92], [12, 89.4, 2.15, .82]],
  halsAb: 5, kopfAb: 9.2,
  plus: [[14.6, 89.2, 0, 2.8, 1.65, 1.4, 1.2], [-3, 36, 2.9, 2.6, 5.2, 2.2, 2.4]],
  schnabel: { ort: [2.3, -.08], winkel: -6, laenge: 11.6, unter: .98, form: [[0, .98, -.85, .72, -.2], [.12, .86, -.78, .62, -.18], [.5, .55, -.5, .4, -.08], [.85, .24, -.26, .2, 0], [1, .01, -.05, .03, -.01]], farbe: (t, h, z, ob) => M(ob ? "#cf9a35" : "#d3a443", "#c79a45", t) },
  auge: { ort: [1.12, .16], r: .2, farbe: "#d8b233", ring: "#3a3524", pupille: .30 },
  bein: { ort: [-3, 40, 3], lauf: 17.5, dicke: .5, zehe: 7.5, farbe: "#33312d", fuss: [.5, 0], neig: 7, flug: [-1.45, -.02] },
  feder: { kopf: .75, rumpf: 3 },
  farbe(p) {
    const { x, y, s, v, kx, ky, w } = p, dicht = c => (t, q) => t === .6 && !q ? V.mul(F(c), 1.12) : c;
    if (s > .9 && kx > 1.05 && flaeche([[1.05, .35], [2.8, .3], [2.8, -.5], [1.6, -.35]], kx, ky, .06) > .5) return { c: "#c3bd72", kahl: true, glanz: .1 };
    if (s > .9) return { c: dicht(M("#eceae4", "#e3e1da", w)), b: .3, l: 1.2, heb: .05 };
    if (s > .54) return { c: dicht(M("#ebe9e4", "#e1dfd9", w * .4 + weich(-.2, .9, v) * .3)), b: .28, l: 1.4, heb: .05 };
    if (x > 3.6 && v < -.3) return { c: dicht(M("#eceae5", "#e2e0da", w)), b: .16, l: 2.2, heb: .09 };
    return { c: dicht(M("#eae8e3", "#e2e0da", w)), saum: ["#d8d6d0", .07], b: .34, l: 1.15 };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" || g === "ST" ? { c: "#dfddd8", saum: ["#c8c6c0", .08] } : { c: "#e7e5df", saum: ["#d2d0ca", .1] };
    return { c: M("#ebe9e4", "#e4e2dc", i % 3 / 3), saum: [g === "SF" ? "#dad8d2" : "#d0cec8", g === "HS" || g === "AS" ? .10 : .08] };
  },
  fluegel: { schulter: [8.4, 53.4], spitze: [-27, 27.5], hoehe: 15, flanke: 0, bogen: .055, schulterfedern: 1.2, schirm: .8, ende: .2, dicke: .02 },
  offen: { ort: [18, 49.6, 4.6], arm: 32, hand: 13.5, hs: [24.5, 28.5, 29.5, 29, 27.5, 26, 25, 24, 23.5, 23], breite: 2.6, tiefe: 23.5, nAS: 18, winkel: [10, 84, .8] },
  schwanz: { ort: [-18.5, 31.6], n: 12, laengen: [13, 13, 12.6, 12, 11], breite: 3.8, dach: .5, ruhe: 7, winkel: 40 },
  gleiten: { arm: 15, hand: -30, pfeil: -5, pfeilHand: 14, biegung: -.03 },
  schlag: { amp: 33, hub: 8, falte: 26 },
  haltungen: {
    ruhe: {},
    picken: { kette: [[-22, 36], [-17.5, 37.6], [-9, 41], [0, 45], [7.6, 46, 6], [14.4, 43.4], [21.6, 38], [27, 30.6], [30.4, 22.4], [32.4, 15.4], [34, 11.8]], kopf: -82 },
    ruhig: { kette: [[-17, 27], [-13.6, 31], [-7.4, 38.4], [-1, 46], [4, 52.6, 6.6], [8.2, 58, 5], [11, 62.4, 3.6], [9.4, 66.6, 3.1], [6, 69, 2.7], [6.4, 72.4, 2.4], [10, 74.8]], schwanz: 4 },
    lauern: { kette: [[-22.4, 37], [-17.8, 38.8], [-9.2, 42.4], [0, 46.4], [7.8, 49.4], [14, 51.8], [21, 55.6], [28, 59.8], [34.8, 63.8], [40.6, 66.4], [44.8, 67.2]], kopf: -16 },
    stoss: { kette: [[-22, 40], [-17.4, 41], [-9, 43], [0, 45], [7.6, 44.4, 6.6], [14.4, 41.4], [22, 36], [28.4, 28.6], [32.6, 19.6], [35, 11.6], [36.6, 8]], kopf: -84 },
    flug: { kette: [[-17, 45.4], [-12, 45.8, 4.2], [-1, 46.4, 5.8], [11, 47.4, 7], [21, 47.4, 6], [28.4, 45.6, 4.2], [34.4, 45.4, 3.4], [35, 49.8, 2.9], [31.4, 52.8, 2.6], [32.8, 55.4, 2.2], [37, 56.4]], kopf: -8, beine: "flug", faecher: 14 },
  },
  bilder(l) {
    const H = this.haltungen, k = { gier: -20, neig: 6 }, R = H.ruhe;
    return [...l.map(q => q.id === "s6" ? { ...q, haltung: { ...R, gier: -128, nick: -30 } } : q),
      { id: "x0", haltung: H.ruhig, blick: k }, { id: "x1", haltung: H.lauern, blick: k }, { id: "x2", haltung: H.stoss, blick: k },
      { id: "x3", haltung: { ...R, bein: [{ x: 6 }, { x: -7 }] }, blick: k }, { id: "x4", haltung: { ...R, bein: [{ x: -3 }, { x: 4, y: 6 }] }, blick: k }];
  },
});
Vogel.kuehl("silberreiher");
