/* Bergfink, Männchen im Winter (dann ist er bei uns). 14,5 cm, Spannweite 25,5 cm */
art("bergfink", {
  name: "Bergfink", latein: "Fringilla montifringilla", laenge: 14.5, groesse: 44, nah: 4.6, singt: true,
  kette: [[-3.59, 2.23, .53, 1.05], [-2.42, 2.57, 1.16, 1.05], [-.97, 3.1, 1.8, 1.04], [.48, 3.98, 2.13, 1], [1.55, 5.04, 1.94, .98], [2.04, 6.11, 1.58, .95], [2.38, 6.84, 1.3, .93]],
  halsAb: 4.1, kopfAb: 5.2,
  plus: [[3.01, 6.77, 0, .82, .73, .7, .58], [1.7, 6.98, 0, 1.12, 1.09, .92, .48], [2.28, 4.46, 0, 1.5, 1.46, 1.46, .87]],
  schnabel: { ort: [.98, -.08], winkel: -6, laenge: 1.2, unter: .93, form: [[0, .44, -.37, .41, -.06], [.25, .39, -.33, .35, -.07], [.55, .26, -.21, .23, -.06], [.82, .11, -.11, .11, -.05], [1, -.02, -.05, .02, -.03]], farbe: (t, h) => M(M("#b58f35", "#c9a648", h), "#26241f", weich(.62, .92, t)) },
  auge: { ort: [.40, .13], r: .18, farbe: "#22150d" },
  bein: { ort: [-.34, 2.13, .82], lauf: 1.55, dicke: .1, zehe: .97, farbe: "#8a6a5c", hose: .6, hoseFarbe: "#d9d2c8", hoseFeder: .48, fuss: [.34, 0], neig: 38 },
  feder: { kopf: .23, rumpf: .41 },
  farbe(p) {
    const { x, y, v, w, r } = p, q = (r - .5) * .22, b = .34, kx = p.kx + (w * 7 % 1 - .5) * .13, ky = p.ky + (w * 13 % 1 - .5) * .13;

    /* Kopf im Winter: schwarz mit ockergrauen Säumen, Brust und Schulter orange, Bürzel weiß, Flanken getupft */
    const kappe = flaeche([[1.2, .0], [.75, .25], [.25, -.35], [-.3, -.75], [-.9, -1.2], [-2.0, -1.6], [-2.9, .2], [-.6, 1.8], [1.1, 1.4]], kx + q * .5, ky + q * .5, .12);
    if (kappe > .5 && ky > -1.9) {
      if (linie([[-.75, .1], [-1.15, -.7], [-1.6, -1.6]], kx, ky, .24, .9) > .2 + .6 * w) return { c: M("#8d8373", "#9b9080", w), b };
      return { c: M("#2b2827", "#3d3733", w), saum: [ky > .5 ? "#7d6852" : "#87755f", .17 + .13 * r], b };
    }
    if (v > .22 + q && x < 1.9) return x < -1.6 + q ? { c: M("#dedbd4", "#ebe9e3", w), b } : { c: "#2e2a28", saum: ["#8c7050", .15 + .08 * w], b, l: 1.1 };
    const hell = Math.max(weich(3.5, 2.5, y - x * .28 + q * 3), weich(-1, -1.8, x)) , f = M(M("#a2623a", "#b07246", w), M("#d6d1c8", "#e5e1da", w), hell);
    if (x < .2 && x > -2.6 && y > 1.7 && y < 3.4 && w > .72) return { c: "#e0dcd3", muster: ["#38332f", 4, .26], b, l: 1.15 };
    return { c: f, b };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#83807c" } : g === "ST" ? { c: "#75726f" } : { c: g === "UK" ? "#c9b557" : "#dedbd2" };
    switch (g) {
      case "HS": return { c: (t, q) => i > 2 && t > .24 && t < .34 ? "#e9e3d2" : q > .55 && t < .85 ? "#a8965f" : "#2a2624" };
      case "AS": return { c: (t, q) => q > .5 ? "#a67d52" : "#2d2927" };
      case "TF": return { c: "#2e2a28", saum: ["#a8744a", .22] };
      case "HD": return { c: "#262220" };
      case "GD": return { c: (t) => t > .76 ? "#cf9a6a" : "#272321" };
      case "MD": return { c: M("#e2d9c8", "#d6bb97", i % 3 / 3) };
      case "KD": return { c: M("#b56a38", "#a45e32", i % 3 / 3) };
      case "ST": return i > 4 ? { c: (t, q) => q > .1 && t < .5 ? "#cfcbc2" : "#282422" } : { c: "#282422", saum: ["#5d554c", .08] };
      default: return i % 3 ? { c: "#2e2a28", saum: ["#96704a", .2] } : { c: M("#b0693a", "#8c5936", i % 5 / 5) };
    }
  },
  fluegel: { schulter: [1.7, 4.51], spitze: [-5.14, 1.94], hoehe: 2.28, bogen: .065, schulterfedern: .75, schirm: .69, ende: .36, flanke: -.08 },
  offen: { ort: [1.36, 4.95, 1.46], arm: 3.2, hand: 1.84, hs: [5.82, 6.3, 6.4, 6.3, 5.82, 5.14, 4.75, 4.56, 4.37, 4.27], breite: .83, tiefe: 4.07, nAS: 9, winkel: [12, 84, .8] },
  schwanz: { ort: [-3.3, 2.38], n: 12, laengen: [4.8, 5, 5.3, 5.6, 5.8, 5.8], breite: .82, ruhe: 4, winkel: 16 },
  schlag: { amp: 52, hub: 12, falte: 48 },
  haltungen: { ruhe: {}, flug: { kette: [[-3.69, 4.46], [-2.42, 4.51, 1.02], [-.97, 4.66, 1.5], [.58, 4.85, 1.7], [1.84, 5.19, 1.32], [2.81, 5.48, 1.36], [3.4, 5.72]], schwanz: 0, beine: false, faecher: 20 } },
});
