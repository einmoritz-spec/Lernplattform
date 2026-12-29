/* Graugans. 80 cm, Spannweite 162 cm. Wasserlinie bei y = 17, stehend Füße bei y = 0 */
art("graugans", {
  name: "Graugans", latein: "Anser anser", laenge: 80, groesse: 80, nah: 6.4, wasser: true, sitzt: true, gruendelt: true, linie: 17,
  kette: [[-23, 25, 2.4, 1.25], [-18, 23.6, 5.6, 1.25], [-9, 22.4, 9.4, 1.2], [1, 22, 10.8, 1.15], [10, 24, 9.6, 1.1], [15, 30, 6.8, 1.02], [15.6, 38, 4.5, 1], [14.6, 45.5, 3.5, 1], [15.2, 51.6, 3.45, .95], [17.6, 54.4, 3.6, .84]],
  halsAb: 5, kopfAb: 8.2,
  plus: [[20.4, 53.6, 0, 2.7, 2.6, 2, 1.6], [-16, 19.6, 0, 6, 3.6, 5, 3]],
  schnabel: { ort: [1.2, -.22], winkel: -12, laenge: 6.6, flach: true, form: [[0, 2.0, -1.7, 1.45, -.75], [.15, 1.75, -1.6, 1.4, -.8], [.4, 1.05, -1.35, 1.2, -.7], [.7, .6, -1.0, 1.0, -.45], [.9, .42, -.7, .9, -.3], [1, .0, -.35, .4, -.2]], farbe: (t, h, z, ob) => t > .87 ? "#e9dccb" : M("#dc7a3a", "#e0917a", t * .8 + (ob ? 0 : .2)) },
  auge: { ort: [.42, .24], r: .135, farbe: "#3b2417", ring: "#c9793f" },
  bein: { ort: [-1, 19, 4.6], lauf: 8, dicke: .72, zehe: 7.4, farbe: "#d08a80", schwimm: true, fuss: [1, 0], neig: 14, hose: 2.6, hoseFarbe: "#d9d6cf" },
  feder: { kopf: .85, rumpf: 3.5 },
  farbe(p) {
    const { x, y, z, s, v, kx, ky, w, r } = p;
    if (s > .845) return kx > 1.0 && ky < .7 && ky > -.75 && kx > 1.28 ? { c: "#d8c9b4", l: .7 } : { c: M("#85796c", "#75695d", w * .7 + weich(0, .9, ky) * .5), b: .36, heb: .02, l: 1.5 };
    if (s > .6) { const f = Math.sin(Math.atan2(z, (x - 14.5) * 1) * 11 + (y - 30) * .10); const t = weich(.66, .74, s) * .75; return { c: M(M("#968a7d", "#83776a", w * .5 + weich(.6, .85, s) * .6), "#5b5046", weich(.15, .7, f) * t), b: .30, heb: .02, l: 1.6 }; }
    if (x < -9 + (Math.min(y, 22) - 18) * 1.1 - Math.max(0, y - 22) + w * 1.6 && y < 24.5 + w) return { c: M("#ece9e2", "#dedad1", w) };
    if (x < -18.5) return { c: M("#efece6", "#e2dfd7", w), heb: 0, l: .7 };
    if (x < -12) return { c: M("#8f8a84", "#a09b94", w), heb: 0, l: .7 };
    if (v > .5) return { c: M("#6b5f54", "#7a6d61", w), saum: ["#a89c8e", .14] };
    if (y < 14 + w * 1.6 && x < 6) return { c: M("#d9d4cb", "#c4beb4", w) };
    if (x < 8.5) return { c: M("#6f6358", "#81746a", weich(-6, 8, x) * .8 + w * .2), saum: ["#cfc6b9", .17], b: .56, l: 1.05 };
    return { c: M("#a0968a", "#93887b", w), saum: ["#b9b0a4", .14] };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#6b655f", saum: ["#847d76", .06] } : g === "ST" ? { c: "#e6e3dc" } : g === "UG" ? { c: "#8e8983" } : { c: "#bcbab5", saum: ["#a6a29c", .1] };
    const falt = g === "KD" ? n === 32 : g === "MD" || g === "GD" ? n === 9 : false;
    switch (g) {
      case "HS": return { c: (t) => t > .45 ? "#2e2a28" : "#6d6a68", saum: ["#8c8680", .04] };
      case "AS": return { c: "#37312e", saum: ["#a79f95", .07] };
      case "HD": return { c: "#a5a9ab" };
      case "TF": return { c: M("#5a4e45", "#66594e", i / n), saum: ["#d6cec2", .12] };
      case "SF": return { c: M("#5f5349", "#6f6257", i % 6 / 6), saum: ["#cfc6b8", .13] };
      case "GD": return falt ? { c: "#665a4f", saum: ["#d9d2c6", .13] } : { c: "#84807b", saum: ["#c9c5be", .10] };
      case "ST": return { c: (t, q) => t > .82 || Math.abs(q) > .75 ? "#f0ede6" : "#5a5048" };
      case "MD": return falt ? { c: "#75695e", saum: ["#cfc7ba", .15] } : { c: "#a3a6a7", saum: ["#c3c5c4", .1] };
      default: return falt ? { c: "#8b8379", saum: ["#c2baae", .14] } : { c: M("#aaaeb0", "#b6babb", i % 3 / 3) };
    }
  },
  fluegel: { schulter: [10.5, 26.5], spitze: [-29, 27], hoehe: 13.5, flanke: .16, bogen: .05, schulterfedern: 1.15, schirm: .72, ende: .2, dicke: .026 },
  offen: { ort: [8, 28, 6.4], arm: 32, hand: 14, hs: [26, 29.5, 30, 29, 27, 25, 23.5, 22, 21, 20], breite: 2.3, tiefe: 20, nAS: 16, winkel: [9, 84, .8] },
  schwanz: { ort: [-20.5, 25], dach: .8, n: 16, laengen: [14, 14, 13.5, 12.8, 12], breite: 3.6, ruhe: 9, winkel: 0 },
  schlag: { amp: 38, hub: 9, falte: 24 },
  haltungen: {
    ruhe: { beine: false },
    sitz: { kette: [[-21, 18.6], [-16.4, 19.8], [-8.6, 22.4], [.6, 26], [8.2, 31.4], [11.4, 38.5, 6.5], [11, 46.5, 4.4], [9.4, 53.6, 3.5], [9.9, 59.4], [12.3, 62.2]] },
    schlaf: { beine: false, kette: [[], [], [], [], [], [14.5, 29], [15.8, 33.5, 5.2], [14.5, 37, 4.5], [11.8, 39.4, 3.9], [8.6, 39]], gier: 165, nick: -24 },
    putzen: { beine: false, kette: [[], [], [], [], [], [15.6, 30], [17.6, 37], [16.6, 43.6], [13.8, 47.2], [10.8, 46.6]], gier: -116, nick: -40 },
    picken: { kette: [[-20, 26], [-15, 26.2], [-7, 26], [2, 26, 10.4], [10.6, 24.8, 9], [16.6, 23.4, 6.4], [21.6, 20.4, 4.6], [25.8, 16.6, 3.6], [29, 13.2], [31.2, 11]], kopf: -92 },
    flug: { kette: [[-24, 25.4], [-19, 25, 5], [-10, 24.6, 8.2], [0, 25, 9.4], [9, 26.2, 8], [17, 27.6, 5.6], [24.6, 28.8, 4], [32, 29.8, 3.4], [38, 30.6], [41.4, 31]], beine: false, faecher: 34 },
  },
  bilder(l) {
    const F = this.haltungen.flug, G0 = { beine: false, kette: [[], [], [], [], [10, 23.6], [17.4, 27.4], [23, 28.6, 4.6], [27.6, 25, 3.6], [30, 19], [31, 16.4]], kopf: -80 }, S = this.haltungen.sitz;
    return l.map(q => q.id === "g0" ? { ...q, haltung: G0, blick: { ...q.blick, kipp: -5 } } : q.id === "g1" ? { ...q, haltung: { beine: false, kette: [[], [], [], [], [], [18, 27.5], [26, 29.4], [33, 30.4], [39, 31], [42.4, 31.4]], kopf: -20 } } : q.id === "s6" ? { ...q, haltung: { ...S, gier: -118, nick: -34 } } : q.id === "w10" ? { ...q, blick: { ...q.blick, kipp: 28 } } : q);
  },
});
