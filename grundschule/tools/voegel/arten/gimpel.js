/* Gimpel (Dompfaff), Männchen und Weibchen. 16 cm, Spannweite 27 cm. Rundlich, kaum Hals */
art("gimpel", {
  name: "Gimpel", latein: "Pyrrhula pyrrhula", laenge: 16, groesse: 50, nah: 4.6, singt: true,
  kette: [[-3.89, 2.42, .58, 1.05], [-2.62, 2.78, 1.26, 1.05], [-1.05, 3.42, 2.12, 1.06], [.53, 4.36, 2.55, 1.02], [1.6, 5.5, 2.34, 1], [2.15, 6.55, 1.95, .97], [2.57, 7.4, 1.48, .93]],
  halsAb: 4.1, kopfAb: 5.2,
  plus: [[3.26, 7.33, 0, .94, .83, .79, .63], [1.84, 7.56, 0, 1.27, 1.23, 1.05, .53], [2.47, 4.83, 0, 1.63, 1.58, 1.58, .95]],
  schnabel: { ort: [.86, -.12], winkel: -10, laenge: .95, unter: .84, bogen: -.06, form: [[0, .7, -.54, .58, -.10], [.2, .67, -.51, .53, -.13], [.45, .53, -.41, .42, -.12], [.75, .26, -.26, .23, -.10], [.92, .05, -.16, .1, -.09], [1, -.07, -.09, .02, -.08]], farbe: (t, h) => ({ c: M("#1d1d20", "#3a3a3f", h * .7), glanz: .7 }) },
  auge: { ort: [.44, .10], r: .165, farbe: "#1d130c" },
  bein: { ort: [-.37, 2.31, .89], lauf: 1.68, dicke: .11, zehe: 1.05, farbe: "#6b5450", hose: .65, hoseFarbe: "#d8d4cf", hoseFeder: .53, fuss: [.37, 0], neig: 38 },
  feder: { kopf: .25, rumpf: .44 },
  farbe(p) {
    const { x, y, v, w, r } = p, q = (r - .5) * .22, b = .34, kx = p.kx + (w * 7 % 1 - .5) * .13, ky = p.ky + (w * 13 % 1 - .5) * .13;

    /* schwarze Kappe bis unters Auge und um den Schnabel, Bürzel und Steiß weiß */
    if (flaeche([[1.7, -.75], [.80, -.62], [.62, -.18], [.1, -.06], [-.45, .12], [-.95, .30], [-1.02, .75], [-.4, 1.7], [1.7, 1.4]], kx + q * .3, ky + q * .3, .06) > .5) return { c: M("#17171b", "#232329", w), b, glanz: .5 };
    if (x < -2.0 + q * 2 - (y - 2.4) * .28) return { c: M("#d9d7d3", "#e8e6e2", w), b };
    if (v > .30 + q && kx < -.35 || kx < -.95 && ky > -.6) return { c: M("#686d76", "#767b83", w), b };
    return { c: M(M("#a9594a", "#b66858", w), "#dcd9d4", weich(-.8, -1.9, x + (y - 2.4) * .5) * .9), b };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#77757a" } : g === "ST" ? { c: "#4a4a50" } : { c: "#d3d1d2" };
    switch (g) {
      case "HS": return { c: (t, q) => q > .6 && t > .3 && t < .8 ? "#55565d" : "#1d1d22", glanz: .5 };
      case "AS": return { c: "#1c1c23", glanz: .8 };
      case "TF": return { c: i > 2 ? "#4b3034" : "#1c1c23", glanz: .8 };
      case "HD": return { c: "#1c1c21" };
      case "GD": return { c: (t) => t > .60 ? "#bcbdc0" : "#1d1d23" };
      case "ST": return { c: "#1b1b21", glanz: .8 };
      case "SF": return { c: M("#686d76", "#737880", i % 5 / 5) };
      default: return { c: M("#666b74", "#747981", i % 3 / 3) };
    }
  },
  fluegel: { schulter: [1.84, 4.88], spitze: [-5.57, 2.1], hoehe: 2.47, bogen: .065, schulterfedern: .75, schirm: .69, ende: .36, flanke: -.08 },
  offen: { ort: [1.47, 5.35, 1.58], arm: 3.46, hand: 1.99, hs: [6.3, 6.83, 6.93, 6.83, 6.3, 5.57, 5.15, 4.94, 4.73, 4.62], breite: .9, tiefe: 4.41, nAS: 9, winkel: [12, 84, .8] },
  schwanz: { ort: [-3.57, 2.57], n: 12, laengen: [6, 6.1, 6.2, 6.2, 6.1, 5.9], breite: .89, ruhe: 4, winkel: 15 },
  schlag: { amp: 52, hub: 12, falte: 48 },
  haltungen: { ruhe: {}, flug: { kette: [[-3.99, 4.83], [-2.62, 4.88, 1.1], [-1.05, 5.04, 1.63], [.63, 5.25, 1.84], [1.99, 5.62, 1.43], [3.04, 5.93, 1.47], [3.68, 6.2]], schwanz: 0, beine: false, faecher: 20 } },
});
art("gimpel-w", { ...ARTEN.gimpel, name: "Gimpel (Weibchen)",
  farbe(p) {    const { x, y, v, w, r } = p, q = (r - .5) * .22, b = .34, kx = p.kx + (w * 7 % 1 - .5) * .13, ky = p.ky + (w * 13 % 1 - .5) * .13;

    /* schwarze Kappe bis unters Auge und um den Schnabel, Bürzel und Steiß weiß */
    if (flaeche([[1.7, -.75], [.80, -.62], [.62, -.18], [.1, -.06], [-.45, .12], [-.95, .30], [-1.02, .75], [-.4, 1.7], [1.7, 1.4]], kx + q * .3, ky + q * .3, .06) > .5) return { c: M("#17171b", "#232329", w), b, glanz: .5 };
    if (x < -2.0 + q * 2 - (y - 2.4) * .28) return { c: M("#d9d7d3", "#e8e6e2", w), b };
    if (v > .30 + q && kx < -.35 || kx < -.95 && ky > -.6) return { c: M("#6d6762", "#7a736d", w), b };
    return { c: M(M("#8a7568", "#988275", w), "#dcd9d4", weich(-.8, -1.9, x + (y - 2.4) * .5) * .9), b };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#77757a" } : g === "ST" ? { c: "#4a4a50" } : { c: "#d3d1d2" };
    switch (g) {
      case "HS": return { c: (t, q) => q > .6 && t > .3 && t < .8 ? "#55565d" : "#1d1d22", glanz: .5 };
      case "AS": return { c: "#1c1c23", glanz: .8 };
      case "TF": return { c: i > 2 ? "#4b3034" : "#1c1c23", glanz: .8 };
      case "HD": return { c: "#1c1c21" };
      case "GD": return { c: (t) => t > .60 ? "#b3b0ad" : "#1d1d23" };
      case "ST": return { c: "#1b1b21", glanz: .8 };
      case "SF": return { c: M("#6d6560", "#786f69", i % 5 / 5) };
      default: return { c: M("#6b6a6b", "#787676", i % 3 / 3) };
    }
  },
});
