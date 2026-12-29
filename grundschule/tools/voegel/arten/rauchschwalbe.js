/* Rauchschwalbe. 18 cm mit den Schwanzspießen, Spannweite 33 cm */
art("rauchschwalbe", {
  name: "Rauchschwalbe", latein: "Hirundo rustica", laenge: 18, groesse: 50, nah: 4.6, singt: true,
  kette: [[-3.2, 1.35, .42, 1.1], [-2.25, 1.75, .95, 1.1], [-.95, 2.4, 1.45, 1.06], [.4, 3.35, 1.72, 1.02], [1.3, 4.45, 1.58, 1], [1.8, 5.45, 1.38, .99], [2.1, 6.05, 1.24, .97]],
  halsAb: 4.1, kopfAb: 5.2,
  plus: [[2.7, 5.9, 0, .85, .62, .78, .6], [1.85, 3.9, 0, 1.25, 1.2, 1.25, .8]],
  schnabel: { ort: [1.12, -.12], winkel: -5, laenge: .62, unter: .95, flach: true, form: [[0, .14, -.13, .34, -.02], [.4, .11, -.10, .22, -.02], [.8, .05, -.06, .08, -.02], [1, -.02, -.04, .01, -.03]], farbe: () => "#1c1b1e" },
  auge: { ort: [.42, .08], r: .165, farbe: "#1d130c" },
  bein: { ort: [-.15, 1.5, .7], lauf: .85, dicke: .085, zehe: .8, farbe: "#3b3432", hose: .55, hoseFarbe: "#cdb9a4", hoseFeder: .45, fuss: [.3, 0], neig: 34 },
  feder: { kopf: .23, rumpf: .40 },
  farbe(p) {
    const { x, y, v, w, r } = p, q = (r - .5) * .22, b = .34, kx = p.kx + (w * 7 % 1 - .5) * .13, ky = p.ky + (w * 13 % 1 - .5) * .13;
    /* oben stahlblau glänzend, Stirn und Kehle kastanienrot, dunkles Brustband, Bauch rahmweiß */
    if (kx > .74 && ky > -.05 && ky < .72 || flaeche([[1.8, -.18], [.72, -.22], [.12, -.42], [-.12, -.85], [.15, -1.3], [1.2, -1.75], [2, -1.2]], kx + q * .4, ky + q * .4, .06) > .5) return { c: M("#74301f", "#87402b", w), b };
    if (kx > -1.5 && ky < -.7 && ky > -2.25 + Math.min(.5, Math.abs(p.z) * .4) && x > .9) return { c: M("#171c31", "#212945", w), b, glanz: .9 };
    if (kx > -1.4 && ky > -1.1 || v > .12 + q) return { c: M("#161f38", "#212e50", w), b, glanz: 1.1 };
    return { c: M(M("#cfc0ad", "#ddd1c1", w), M("#c4a68a", "#d0b498", w), weich(1, -2.6, x)), b };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#55545a" } : g === "ST" ? { c: (t, q) => t > .42 && t < .62 && i < 5 ? "#dedbd4" : "#2c2c34" } : { c: M("#cdbba7", "#b9a48f", i % 3 / 3) };
    switch (g) {
      case "HS": return { c: "#212431", saum: ["#33384a", .08], glanz: .6 };
      case "AS": return { c: "#222636", glanz: .6 };
      case "ST": return { c: "#1e2233", glanz: .7 };
      case "GD": case "HD": case "TF": return { c: "#1b2135", saum: ["#2b3452", .10], glanz: .9 };
      default: return { c: M("#161f38", "#223055", i % 4 / 4), glanz: 1.1 };
    }
  },
  fluegel: { schulter: [1.4, 4.0], spitze: [-8.3, .15], hoehe: 1.85, bogen: -.005, schulterfedern: .45, schirm: .46, ende: .26, armEnde: .46, flanke: -.08 },
  offen: { ort: [1.5, 5.0, 1.35], arm: 3.0, hand: 2.7, hs: [9.45, 9.31, 8.69, 7.94, 7.13, 6.38, 5.67, 5.1, 4.63, 4.3], breite: 1.0, tiefe: 4.5, nAS: 9, winkel: [8, 86, 1.6], unterdecke: .42, innen: .95 },
  schwanz: { ort: [-2.95, 1.45], n: 12, laengen: [4.4, 4.4, 4.5, 4.6, 4.7, 4.9, 5.2, 5.5, 6.0, 7.2, 10.6, 10.6], breite: .58, weite: .5, ruhe: 4, winkel: 13, spitz: true },
  gleiten: { arm: 8, hand: -6, pfeil: -4, pfeilHand: 24, biegung: .04 },
  schlag: { amp: 46, hub: 10, falte: 42, pfeil: 6 },
  haltungen: { ruhe: {}, flug: { kette: [[-3.8, 4.5], [-2.6, 4.55, .9], [-1.0, 4.65, 1.3], [.6, 4.8, 1.5], [1.9, 5.05, 1.22], [2.9, 5.28, 1.24], [3.5, 5.42]], schwanz: 10, beine: false, faecher: 17 } },
});
