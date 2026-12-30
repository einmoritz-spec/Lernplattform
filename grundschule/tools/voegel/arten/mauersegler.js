/* Mauersegler, immer in der Luft. 17 cm, Spannweite 42 cm. Sichelflügel, kurzer Gabelschwanz */
art("mauersegler", {
  name: "Mauersegler", latein: "Apus apus", laenge: 17, groesse: 52, nah: 5, sitzt: false, kreist: false,
  kette: [[-4.8, 4.5, .55, 1.1], [-3.4, 4.6, 1.05, 1.12], [-1.4, 4.75, 1.55, 1.12], [.8, 4.95, 1.78, 1.1], [2.6, 5.15, 1.62, 1.08], [3.9, 5.35, 1.42, 1.06], [4.6, 5.45, 1.30, 1.06]],
  halsAb: 4.2, kopfAb: 5.2,
  plus: [[5.2, 5.28, 0, .85, .62, .85, .6]],
  schnabel: { ort: [1.06, -.18], winkel: -8, laenge: .36, unter: .95, flach: true, form: [[0, .13, -.12, .34, -.02], [.4, .10, -.09, .22, -.02], [.8, .05, -.07, .08, -.02], [1, -.03, -.05, .01, -.04]], farbe: () => "#1b1918" },
  auge: { ort: [.46, .08], r: .19, farbe: "#1d130c" },
  feder: { kopf: .26, rumpf: .48 },
  farbe(p) {
    const { x, y, v, w, r } = p, q = (r - .5) * .22, b = .34, kx = p.kx + (w * 7 % 1 - .5) * .13, ky = p.ky + (w * 13 % 1 - .5) * .13;
    /* rußbraun, nur die Kehle hell */
    if (kx > .0 && ky < -.42 && ky > -1.3 && x < 5.9) return { c: M("#a39a8f", "#b5ada2", w), b };
    if (kx > .7 && ky > .1) return { c: M("#4d443c", "#5a5047", w), b };
    return { c: M("#332c28", "#403833", w), saum: ["#4d443e", .06], b, glanz: .3 };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#5a524c", saum: ["#4a433e", .1] } : g === "ST" ? { c: "#453d38" } : { c: M("#3b332f", "#463e39", i % 3 / 3), saum: ["#5b524c", .10] };
    switch (g) {
      case "HS": return { c: i < 4 ? "#27221f" : "#302a26", glanz: .4 };
      case "AS": return { c: "#3d3530" };
      case "ST": return { c: "#2f2925" };
      default: return { c: M("#302925", "#3b332e", i % 4 / 4), saum: ["#4b423c", .08] };
    }
  },
  offen: { ort: [2.3, 5.5, 1.5], arm: 1.15, hand: 3.1, hs: [16, 15.4, 15.1, 10.4, 8.6, 7.4, 6.6, 6, 5.6, 5.2, 4.8, 4.5, 4.3, 4.1, 3.9, 3.7, 3.6, 3.5, 3.4, 3.3, 3.2, 3.1, 3.1, 3, 3, 2.9, 2.9, 2.9], breite: .8, tiefe: 2.9, nAS: 12, winkel: [31, 88, 1.35], unterdecke: .40, innen: .92 },
  schwanz: { ort: [-4.5, 4.55], n: 10, laengen: [3.9, 4.1, 4.5, 5.2, 6.3], breite: .8, ruhe: 5, winkel: 0, spitz: true },
  gleiten: { arm: 7, hand: -10, pfeil: -8, pfeilHand: 30, biegung: .03 },
  schlag: { amp: 38, hub: 6, falte: 30, pfeil: 9 },
  haltungen: { ruhe: { beine: false, fluegel: { arm: 7, hand: -10, pfeil: -8, pfeilHand: 30, biegung: .03 } }, flug: { beine: false, faecher: 13 } },
});
