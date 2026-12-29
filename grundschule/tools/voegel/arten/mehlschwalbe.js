/* Mehlschwalbe. 13,5 cm, Spannweite 28 cm. Weißer Bürzel, kurzer Gabelschwanz */
art("mehlschwalbe", {
  name: "Mehlschwalbe", latein: "Delichon urbicum", laenge: 13.5, groesse: 42, nah: 4.8, singt: true,
  kette: [[-3.2, 1.35, .42, 1.1], [-2.25, 1.75, .95, 1.1], [-.95, 2.4, 1.55, 1.08], [.4, 3.35, 1.80, 1.04], [1.3, 4.45, 1.58, 1], [1.8, 5.45, 1.38, .99], [2.1, 6.05, 1.24, .97]],
  halsAb: 4.1, kopfAb: 5.2,
  plus: [[2.7, 5.9, 0, .85, .62, .78, .6], [1.85, 3.9, 0, 1.25, 1.2, 1.25, .8]],
  schnabel: { ort: [1.10, -.12], winkel: -6, laenge: .5, unter: .95, flach: true, form: [[0, .13, -.12, .32, -.02], [.4, .10, -.09, .21, -.02], [.8, .05, -.06, .08, -.02], [1, -.02, -.04, .01, -.03]], farbe: () => "#1c1b1e" },
  auge: { ort: [.42, .10], r: .165, farbe: "#1d130c" },
  bein: { ort: [-.15, 1.5, .7], lauf: .85, dicke: .14, zehe: .75, farbe: "#d9d5cd", hose: .6, hoseFarbe: "#d6d2ca", hoseFeder: .45, fuss: [.3, 0], neig: 34 },
  feder: { kopf: .23, rumpf: .40 },
  farbe(p) {
    const { x, y, v, w, r } = p, q = (r - .5) * .22, b = .34, kx = p.kx + (w * 7 % 1 - .5) * .13, ky = p.ky + (w * 13 % 1 - .5) * .13;
    /* oben blauschwarz, Bürzel und ganze Unterseite weiß */
    if (x < -1.5 + q * 2 && x > -3.1) return { c: M("#d6d3cd", "#e6e4df", w), b };
    if (ky > -.16 - Math.max(0, -kx) * .34 && kx > -1.7 || v > .20 + q && kx < -.6) return { c: M("#161b2b", "#212945", w), b, glanz: 1 };
    return { c: M("#d2cfc9", "#e3e0da", w), b };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#626066" } : g === "ST" ? { c: "#4b4a50" } : { c: M("#a19d9b", "#8b8786", i % 3 / 3) };
    switch (g) {
      case "HS": case "AS": return { c: "#25252d", saum: ["#383842", .08], glanz: .5 };
      case "TF": return { c: "#232531", saum: ["#34384a", .08] };
      case "ST": return { c: "#22232d", glanz: .6 };
      case "GD": case "HD": return { c: "#232636", saum: ["#34394f", .10], glanz: .7 };
      default: return { c: M("#161b2b", "#222a47", i % 4 / 4), glanz: 1 };
    }
  },
  fluegel: { schulter: [1.4, 4.0], spitze: [-6.3, .75], hoehe: 1.85, bogen: .0, schulterfedern: .45, schirm: .50, ende: .28, armEnde: .5, flanke: -.08 },
  offen: { ort: [1.5, 5.0, 1.35], arm: 2.7, hand: 2.3, hs: [7.65, 7.54, 7.04, 6.43, 5.78, 5.16, 4.59, 4.13, 3.75, 3.48], breite: 0.92, tiefe: 4.2, nAS: 9, winkel: [8, 86, 1.6], unterdecke: .42, innen: .95 },
  schwanz: { ort: [-2.95, 1.45], n: 12, laengen: [4.0, 4.1, 4.3, 4.6, 5.1, 5.7], breite: .72, ruhe: 4, winkel: 13 },
  gleiten: { arm: 8, hand: -6, pfeil: -3, pfeilHand: 20, biegung: .04 },
  schlag: { amp: 46, hub: 10, falte: 40, pfeil: 5 },
  haltungen: { ruhe: {}, flug: { kette: [[-3.8, 4.5], [-2.6, 4.55, .9], [-1.0, 4.65, 1.3], [.6, 4.8, 1.5], [1.9, 5.05, 1.22], [2.9, 5.28, 1.24], [3.5, 5.42]], schwanz: 10, beine: false, faecher: 20 } },
});
