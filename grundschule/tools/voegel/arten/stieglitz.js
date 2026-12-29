/* Stieglitz (Distelfink). 12,5 cm, Spannweite 23 cm */
art("stieglitz", {
  name: "Stieglitz", latein: "Carduelis carduelis", laenge: 12.5, groesse: 40, nah: 4.6, singt: true,
  kette: [[-3.11, 1.93, .46, 1.05], [-2.1, 2.23, 1.01, 1.05], [-.84, 2.69, 1.56, 1.04], [.42, 3.44, 1.85, 1], [1.34, 4.37, 1.68, .98], [1.76, 5.29, 1.37, .95], [2.06, 5.92, 1.13, .93]],
  halsAb: 4.1, kopfAb: 5.2,
  plus: [[2.6, 5.86, 0, .71, .63, .6, .5], [1.47, 6.05, 0, .97, .94, .8, .42], [1.97, 3.86, 0, 1.3, 1.26, 1.26, .76]],
  schnabel: { ort: [.97, -.08], winkel: -7, laenge: 1.2, unter: .95, form: [[0, .34, -.29, .3, -.06], [.25, .3, -.26, .26, -.07], [.55, .2, -.17, .17, -.06], [.82, .09, -.08, .08, -.05], [1, -.02, -.05, .02, -.03]], farbe: (t, h) => M(M("#c9b3a4", "#dccabc", h), "#4a4340", weich(.78, 1, t)) },
  auge: { ort: [.40, .12], r: .18, farbe: "#22150d" },
  bein: { ort: [-.29, 1.85, .71], lauf: 1.34, dicke: .08, zehe: .84, farbe: "#a5847a", hose: .52, hoseFarbe: "#ded6cb", hoseFeder: .42, fuss: [.29, 0], neig: 38 },
  feder: { kopf: .2, rumpf: .35 },
  farbe(p) {
    const { x, y, v, w, r } = p, q = (r - .5) * .22, b = .34, kx = p.kx + (w * 7 % 1 - .5) * .13, ky = p.ky + (w * 13 % 1 - .5) * .13;

    /* rote Maske, dahinter weiß, schwarze Haube mit Bügel hinter der Wange */
    if (oval(.72, .02, .30, .13, kx, ky) > .5 && kx > .5) return { c: "#231d1c", b, l: .8 };
    if (flaeche([[1.6, 1.1], [.55, .72], [.22, .48], [.16, .02], [.26, -.45], [.62, -.86], [1.7, -.95]], kx + q * .3, ky + q * .3, .06) > .5) return { c: M("#8f1d1c", "#a52a24", w), b, l: .85 };
    if (flaeche([[.62, .72], [.1, .52], [-.42, .5], [-.62, .3], [-.66, -.3], [-.85, -.62], [-1.15, -.45], [-1.3, .4], [-.7, 1.6], [.5, 1.5]], kx + q * .3, ky + q * .3, .06) > .5) return { c: M("#1c1a1b", "#2a2727", w), b };
    if (kx > -1.05 && ky > -1.0 - .35 * r) return { c: M("#d3ccc1", "#e6e1d8", w), b };
    if (kx < -1.05 && kx > -1.7 && ky > -.3) return { c: M("#c2b19a", "#b09c83", w), b };
    if (v > .22 + q && x < 1.7) return x < -2.0 + q ? { c: M("#d8d2c8", "#e6e2da", w), b } : { c: M("#84654a", "#947355", w), b };
    const braun = Math.max(oval(1.75, 3.9, 1.0, .85, x, y, .4) * weich(.25, .85, p.z), weich(.95, 1.5, p.z) * weich(1.8, 2.4, y + q) * .8);
    return { c: M(M("#dcd5ca", "#ebe6de", w), M("#a37f5c", "#b28e69", w), braun), b };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: (t) => t < .4 ? "#d3c06a" : "#7d7a77" } : g === "ST" ? { c: "#8d8986" } : { c: "#e2ded4" };
    const punkt = (t, a) => t > a;
    switch (g) {
      case "HS": return { c: (t, q) => t > .955 ? "#e4e0d8" : t < .52 && q > -.2 && i > 0 ? "#d9b62a" : "#1e1b1b" };
      case "AS": return { c: (t) => t > .92 ? "#e4e0d8" : t < .56 ? "#d9b62a" : "#1e1b1b" };
      case "TF": return { c: (t) => punkt(t, .88) ? "#e4ddd0" : "#211e1d" };
      case "GD": return { c: (t) => t > .34 ? M("#d9b62a", "#cda924", i % 3 / 3) : "#1e1b1b" };
      case "ST": return { c: (t, q) => t > .92 ? "#dcd8d0" : i > 3 && t > .45 && t < .8 && q < .2 ? "#e4e0d8" : "#1e1b1b" };
      case "SF": return { c: M("#84654a", "#947355", i % 5 / 5) };
      default: return { c: M("#211e1e", "#2c2827", i % 3 / 3) };
    }
  },
  fluegel: { schulter: [1.47, 3.91], spitze: [-4.45, 1.68], hoehe: 1.97, bogen: .065, schulterfedern: .75, schirm: .69, ende: .36, flanke: -.08 },
  offen: { ort: [1.18, 4.28, 1.26], arm: 2.88, hand: 1.66, hs: [5.24, 5.68, 5.77, 5.68, 5.24, 4.63, 4.28, 4.11, 3.93, 3.84], breite: .72, tiefe: 3.53, nAS: 9, winkel: [12, 84, .8] },
  schwanz: { ort: [-2.86, 2.06], n: 12, laengen: [4.1, 4.2, 4.4, 4.6, 4.8, 4.8], breite: .71, ruhe: 4, winkel: 16 },
  schlag: { amp: 52, hub: 12, falte: 48 },
  haltungen: { ruhe: {}, flug: { kette: [[-3.19, 3.86], [-2.1, 3.91, .88], [-.84, 4.03, 1.3], [.5, 4.2, 1.47], [1.6, 4.49, 1.14], [2.44, 4.75, 1.18], [2.94, 4.96]], schwanz: 0, beine: false, faecher: 20 } },
});
