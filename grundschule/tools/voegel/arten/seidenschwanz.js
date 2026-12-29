/* Seidenschwanz. 19 cm, Spannweite 34 cm. Haube, Wachsplättchen, gelbe Schwanzbinde */
art("seidenschwanz", {
  name: "Seidenschwanz", latein: "Bombycilla garrulus", laenge: 19, groesse: 56, nah: 4.6, singt: false,
  kette: [[-4.59, 2.85, .68, 1.05], [-3.1, 3.29, 1.49, 1.05], [-1.24, 3.97, 2.31, 1.04], [.62, 5.08, 2.73, 1], [1.98, 6.45, 2.48, .98], [2.6, 7.81, 1.99, .95], [3.04, 8.74, 1.61, .93]],
  halsAb: 4.1, kopfAb: 5.2,
  plus: [[1.95, 9.45, 0, 1.2, .72, .72, .7], [1.2, 9.72, 0, 1.0, .5, .5, .5], [.5, 9.95, 0, .8, .28, .3, .35], [-.1, 10.12, 0, .55, .13, .14, .2], [3.84, 8.66, 0, 1.02, .9, .87, .74], [2.17, 8.93, 0, 1.38, 1.35, 1.14, .62], [2.91, 5.7, 0, 1.92, 1.86, 1.86, 1.12]],
  schnabel: { ort: [.94, -.10], winkel: -6, laenge: 1.25, unter: .92, bogen: -.05, form: [[0, .36, -.3, .42, -.06], [.25, .32, -.27, .36, -.07], [.55, .21, -.17, .24, -.06], [.82, .09, -.09, .11, -.05], [1, -.02, -.05, .02, -.03]], farbe: (t, h) => M("#1e1d1e", "#3b393a", h * .7) },
  auge: { ort: [.40, .10], r: .155, farbe: "#2a1710" },
  bein: { ort: [-.43, 2.73, 1.05], lauf: 1.98, dicke: .12, zehe: 1.24, farbe: "#3b3634", hose: .77, hoseFarbe: "#a39388", hoseFeder: .62, fuss: [.43, 0], neig: 38 },
  feder: { kopf: .3, rumpf: .52 },
  farbe(p) {
    const { x, y, v, w, r } = p, q = (r - .5) * .22, b = .34, kx = p.kx + (w * 7 % 1 - .5) * .13, ky = p.ky + (w * 13 % 1 - .5) * .13;

    /* rosig graubraun, schwarze Maske und Kehle, Gesicht rostfarben, Steiß kastanienbraun, Bürzel grau */
    if (linie([[1.0, .12], [.45, .13], [-.15, .26], [-.72, .52]], kx, ky, .15) > .45 || kx > .72 && ky > -.1 && ky < .3) return { c: M("#19181a", "#262426", w), b, l: .9 };
    if (kx > .40 - (ky + .5) * .2 && ky < -.42 && ky > -1.12) return { c: M("#1b1a1b", "#282627", w), b };
    if (kx > .2 + .25 * r && ky > -.5 + .12 * r && ky < -.12) return { c: M("#a98f80", "#b89f90", w), b };
    if (kx > .15 && ky > .2) return { c: M(M("#965b42", "#a2684e", w), M("#97705c", "#a57d68", w), weich(.55, .15, kx)), b };
    if (kx > -1.15 + .3 * r && ky > -1.25 + .4 * r) return { c: M(M("#97705c", "#a57d68", w), "#8d7568", weich(.1, -.9, kx)), b, l: ky > .75 && kx < -.1 ? 1.9 : 1 };
    if (x < -2.7 + (y - 3) * .3) return y < 3.0 + q ? { c: M("#7d432b", "#8c5035", w), b } : { c: M("#777578", "#848285", w), b };
    if (v > .22 + q && x < 1.9 || kx < -1) return { c: M("#77655c", "#837068", w), b };
    return { c: M(M("#957e72", "#a18a7e", w), M("#a89c93", "#b4a89f", w), weich(3.6, 2, y + x * .3)), b };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#8f8b8a" } : g === "ST" ? { c: (t) => t > .86 ? "#d8b83a" : "#5b5859" } : { c: "#c4bcb6" };
    switch (g) {
      case "HS": return { c: (t, q) => t > .93 && q < .2 ? "#e6e2d8" : q > .30 && t > .55 && i > 0 ? (i > 3 ? "#e3cf5a" : "#d9bd38") : "#1e1c1f" };
      case "AS": return { c: (t, q) => t > .955 ? "#b02a26" : t > .84 && q > -.1 ? "#e9e5dc" : "#232124" };
      case "HD": return { c: (t) => t > .72 ? "#ebe7df" : "#1f1d20" };
      case "TF": return { c: M("#6d615c", "#5c524f", i / n) };
      case "GD": return { c: (t) => i < 3 ? (t > .72 ? "#ebe7df" : "#232124") : "#645955" };
      case "ST": return { c: (t) => t > .84 ? "#d8b62e" : t > .55 ? "#1e1c1f" : M("#747276", "#1e1c1f", weich(.15, .55, t)) };
      default: return { c: M("#75635a", "#7f6d64", i % 4 / 4) };
    }
  },
  fluegel: { schulter: [2.17, 5.77], spitze: [-6.57, 2.48], hoehe: 2.91, bogen: .065, schulterfedern: .75, schirm: .69, ende: .36, flanke: -.08 },
  offen: { ort: [1.74, 6.32, 1.86], arm: 4.21, hand: 2.43, hs: [7.66, 8.3, 8.43, 8.3, 7.66, 6.77, 6.26, 6, 5.75, 5.62], breite: 1.07, tiefe: 5.21, nAS: 9, winkel: [12, 84, .8] },
  schwanz: { ort: [-4.22, 3.04], n: 12, laengen: [5.9, 6, 6, 6, 5.9, 5.8], breite: 1.05, ruhe: 4, winkel: 16 },
  schlag: { amp: 52, hub: 12, falte: 48 },
  haltungen: { ruhe: {}, flug: { kette: [[-4.71, 5.7], [-3.1, 5.77, 1.3], [-1.24, 5.95, 1.92], [.74, 6.2, 2.17], [2.36, 6.63, 1.69], [3.6, 7.01, 1.74], [4.34, 7.32]], schwanz: 0, beine: false, faecher: 20 } },
});
