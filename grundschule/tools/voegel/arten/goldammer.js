/* Goldammer, Männchen. 16,5 cm, Spannweite 26 cm. Langer gekerbter Schwanz */
art("goldammer", {
  name: "Goldammer", latein: "Emberiza citrinella", laenge: 16.5, groesse: 48, nah: 4.6, singt: true,
  kette: [[-3.81, 2.37, .57, 1.05], [-2.58, 2.73, 1.24, 1.05], [-1.03, 3.3, 1.92, 1.04], [.52, 4.22, 2.27, 1], [1.65, 5.36, 2.06, .98], [2.16, 6.49, 1.65, .95], [2.52, 7.26, 1.32, .93]],
  halsAb: 4.1, kopfAb: 5.2,
  plus: [[3.19, 7.19, 0, .84, .74, .71, .62], [1.8, 7.42, 0, 1.14, 1.11, .94, .52], [2.42, 4.74, 0, 1.6, 1.54, 1.54, .93]],
  schnabel: { ort: [.97, -.10], winkel: -8, laenge: 1.12, unter: .96, form: [[0, .30, -.42, .36, -.02], [.2, .28, -.40, .32, -.14], [.5, .19, -.29, .21, -.11], [.8, .08, -.14, .10, -.06], [1, -.02, -.05, .02, -.03]], farbe: (t, h, z, ob) => ob ? "#4f5259" : "#8d949c" },
  auge: { ort: [.40, .12], r: .165, farbe: "#22150d" },
  bein: { ort: [-.36, 2.27, .88], lauf: 1.65, dicke: .1, zehe: 1.03, farbe: "#a5826f", hose: .64, hoseFarbe: "#c9ba5a", hoseFeder: .52, fuss: [.36, 0], neig: 38 },
  feder: { kopf: .25, rumpf: .43 },
  farbe(p) {
    const { x, y, v, w, r } = p, q = (r - .5) * .22, b = .34, kx = p.kx + (w * 7 % 1 - .5) * .13, ky = p.ky + (w * 13 % 1 - .5) * .13;

    /* Kopf zitronengelb mit wenigen dunklen Strichen, Brust rostfarben gewölkt, Flanken gestrichelt, Bürzel rostrot */
    if (kx > -1.3 && ky > -1.05) {
      const strich = Math.max(linie([[.55, .52], [-.1, .74], [-.8, .62], [-1.2, .2]], kx, ky, .09), linie([[.2, .06], [-.35, .02], [-.72, -.18], [-.78, -.5], [-.45, -.68]], kx, ky, .08), linie([[.72, -.38], [.4, -.62], [.1, -.75]], kx, ky, .05));
      if (strich > .45) return { c: M("#5a5230", "#6b6238", w), b };
      return { c: M("#bd9f34", "#ccae43", w), b };
    }
    if (kx < -.9 && ky > -1.7 && v > 0) return { c: M("#74704a", "#827c4e", w), b };
    if (v > .22 + q && x < 1.9) return x < -1.3 + q ? { c: M("#8a4a2c", "#9a5a38", w), saum: ["#a88460", .1], b } : { c: M("#7e5c3c", "#8f6d49", w), muster: ["#2f2720", 1, .30], b: .42, l: 1.35 };
    const brust = oval(2.1, 4.7, 1.9, .85, x, y - q * 2, .5) , seit = weich(.8, 1.3, p.z);
    if (seit > .5 && x < 1.2 && y < 4.4 && w > .55) return { c: M("#b59a44", "#c2a850", w), muster: ["#6e4026", 1, .26], b: .4, l: 1.4 };
    return { c: M(M("#b99c38", "#c8ac46", w), M("#8f6a34", "#a2783a", w), brust * (.55 + .45 * r)), b };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#8d877c" } : g === "ST" ? { c: i > 3 ? "#d9d5cb" : "#7d766c" } : { c: "#d0c47e" };
    switch (g) {
      case "HS": return { c: (t, q) => q > .45 && t < .85 ? "#a99d58" : "#362e28" };
      case "AS": return { c: (t, q) => q > .4 ? "#93714a" : "#332b26" };
      case "TF": return { c: "#2c2520", saum: ["#a06f42", .26] };
      case "HD": return { c: "#37302a", saum: ["#877a50", .12] };
      case "GD": return { c: "#2e2722", saum: ["#a4744a", .26], muster: ["#c4a981", 3, .9] };
      case "MD": return { c: "#2f2823", muster: ["#b79a6c", 3, .72] };
      case "KD": return { c: M("#6e6844", "#7a734b", i % 3 / 3) };
      case "ST": return i > 3 ? { c: (t, q) => q < .3 && t > .55 ? "#e6e3da" : "#2f2823" } : { c: "#2f2823", saum: ["#7b6c50", .1] };
      default: return { c: i % 3 === 1 ? "#9b8250" : M("#7e5c3c", "#8a6844", i % 5 / 5), muster: ["#2a221d", 1, .34] };
    }
  },
  fluegel: { schulter: [1.8, 4.79], spitze: [-5.46, 2.06], hoehe: 2.42, bogen: .065, schulterfedern: .75, schirm: .69, ende: .36, flanke: -.08 },
  offen: { ort: [1.44, 5.25, 1.54], arm: 3.3, hand: 1.9, hs: [5.99, 6.49, 6.59, 6.49, 5.99, 5.3, 4.9, 4.7, 4.5, 4.4], breite: .89, tiefe: 4.33, nAS: 9, winkel: [12, 84, .8] },
  schwanz: { ort: [-3.5, 2.52], n: 12, laengen: [6.4, 6.6, 6.9, 7.1, 7.2, 7.1], breite: .88, ruhe: 4, winkel: 16 },
  schlag: { amp: 52, hub: 12, falte: 48 },
  haltungen: { ruhe: {}, flug: { kette: [[-3.91, 4.74], [-2.58, 4.79, 1.08], [-1.03, 4.94, 1.6], [.62, 5.15, 1.8], [1.96, 5.51, 1.4], [2.99, 5.82, 1.44], [3.6, 6.08]], schwanz: 0, beine: false, faecher: 20 } },
});
