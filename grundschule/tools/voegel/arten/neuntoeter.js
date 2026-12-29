/* Neuntöter, Männchen. 17,5 cm, Spannweite 27 cm. Großer Kopf, Hakenschnabel, aufrecht auf der Warte */
art("neuntoeter", {
  name: "Neuntöter", latein: "Lanius collurio", laenge: 17.5, groesse: 52, nah: 4.8, singt: true,
  kette: [[-3.7, 3.0, .55, 1.03], [-2.6, 3.5, 1.15, 1.03], [-1.2, 4.35, 1.72, 1.03], [.3, 5.5, 2.05, 1], [1.3, 6.75, 1.88, .98], [1.8, 7.85, 1.62, .96], [2.15, 8.55, 1.46, .93]],
  halsAb: 4.1, kopfAb: 5.2,
  plus: [[2.85, 8.4, 0, .95, .8, .78, .6], [1.75, 6.2, 0, 1.45, 1.45, 1.45, .8]],
  schnabel: { ort: [1.04, -.08], winkel: -4, laenge: 1.35, unter: .80, form: [[0, .40, -.32, .36, -.05], [.35, .38, -.27, .28, -.07], [.65, .32, -.21, .19, -.08], [.86, .15, -.15, .12, -.10], [.95, -.03, -.15, .075, -.13], [1, -.20, -.27, .03, -.22]], farbe: (t, h) => ({ c: M("#19191b", "#37373b", h * .7), glanz: .6 }) },
  auge: { ort: [.42, .10], r: .17, farbe: "#22150d" },
  bein: { ort: [-.35, 3.1, .8], lauf: 2.15, dicke: .11, zehe: 1.15, farbe: "#2c2a2c", hose: .62, hoseFarbe: "#d8cfcb", hoseFeder: .55, fuss: [.4, 0], neig: 26 },
  feder: { kopf: .25, rumpf: .45 },
  farbe(p) {
    const { x, y, v, w, r } = p, q = (r - .5) * .22, b = .34, kx = p.kx + (w * 7 % 1 - .5) * .13, ky = p.ky + (w * 13 % 1 - .5) * .13;
    /* schwarze Maske, Scheitel und Nacken blaugrau, Rücken rotbraun, Brust weinrosa, Kehle weiß */
    if (flaeche([[1.5, .24], [.6, .36], [-.1, .34], [-.75, .12], [-.92, -.18], [-.55, -.34], [.25, -.24], [.8, -.16], [1.5, -.14]], kx + q * .3, ky + q * .3, .05) > .5) return { c: M("#171719", "#242427", w), b, l: .9 };
    if (kx > -.1 && ky > .32 && ky < .46 || kx > .75 && ky > .22 && ky < .5) return { c: M("#c9cbce", "#d8dadd", w), b, l: .8 };
    if (ky > .1 && kx > -1.3 || kx < -.66 && ky > -1.25 && v > -.05) return { c: M("#767d87", "#858c96", w), b };
    if (kx > -.95 && ky > -1.15) return { c: M("#dbd7d3", "#eae7e4", w), b };
    if ((x + 1.75) * .7 + (y - 4.0) * .7 < q && v > -.1) return { c: M("#737983", "#818791", w), b };
    if (v > .18 + q && x < 1.6) return { c: M("#73452f", "#835239", w), b };
    return { c: M(M("#bd9488", "#caa398", w), M("#d5cfca", "#e4dfdb", w), weich(-.9, -2.6, x) * .8 + weich(1, .4, p.z) * .15), b };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#8a8480" } : g === "ST" ? { c: (t) => i > 1 && t < .6 ? "#e2dfda" : "#4a4748" } : { c: "#d8cdc6" };
    switch (g) {
      case "HS": return { c: "#352d29", saum: ["#6b4e3e", .12] };
      case "AS": return { c: (t, q) => q > .35 ? "#84533b" : "#372e2a" };
      case "TF": return { c: "#3c302a", saum: ["#94593c", .30] };
      case "HD": return { c: "#3a302b", saum: ["#74503d", .14] };
      case "GD": return { c: "#46362e", saum: ["#93583b", .32] };
      case "ST": return i > 1 ? { c: (t) => t < .60 ? "#e2dfda" : t > .96 ? "#d5d1cb" : "#1d1c1e" } : { c: "#1d1c1e" };
      default: return { c: M("#73452f", "#835239", i % 4 / 4) };
    }
  },
  fluegel: { schulter: [1.35, 6.1], spitze: [-4.9, 2.35], hoehe: 2.3, bogen: .055, schulterfedern: .8, schirm: .68, ende: .34, flanke: -.08 },
  offen: { ort: [1.5, 5.6, 1.6], arm: 3.7, hand: 2.1, hs: [5.6, 6.2, 6.2, 5.9, 5.5, 5.1, 4.8, 4.6, 4.5, 4.4], breite: .92, tiefe: 4.3, nAS: 9, winkel: [12, 84, .8] },
  schwanz: { ort: [-3.4, 3.15], n: 12, laengen: [7.6, 7.6, 7.5, 7.2, 6.8, 6.2], breite: .88, ruhe: 4, winkel: 30 },
  schlag: { amp: 52, hub: 12, falte: 46 },
  haltungen: { ruhe: {}, flug: { kette: [[-4.1, 4.9], [-2.9, 4.95, 1.05], [-1.3, 5.1, 1.5], [.5, 5.35, 1.78], [1.9, 5.7, 1.48], [2.9, 6.0, 1.48], [3.55, 6.2]], schwanz: -5, beine: false, faecher: 22 } },
  /* Schwanz drehen und schlagen, wie er es auf der Warte tut */
  bilder(l) { const h = this.haltungen.ruhe, k = { gier: -20, neig: 6 }; return [...l, { id: "x0", haltung: { ...h, schwanz: -14 }, blick: k }, { id: "x1", haltung: { ...h, schwanz: 8 }, blick: k }]; },
});
