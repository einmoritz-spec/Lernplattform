/* Blaumeise. 11,5 cm, Spannweite 19 cm */
art("blaumeise", {
  name: "Blaumeise", latein: "Cyanistes caeruleus", laenge: 11.5, groesse: 40, nah: 4.2, singt: true,
  kette: [[-2.5, 3.6, .55, 1], [-1.4, 4.0, 1.1, 1], [-.3, 4.5, 1.62, .98], [.9, 5.2, 1.8, .98], [1.75, 6.15, 1.6, .98], [2.25, 7.05, 1.32, .98], [2.5, 7.55, 1.2, .98]],
  halsAb: 4.2, kopfAb: 5.2,
  schnabel: { ort: [.86, -.10], winkel: -8, laenge: .72, unter: .94, form: [[0, .22, -.2, .2, -.02], [.4, .17, -.15, .15, -.02], [.8, .07, -.07, .07, -.02], [1, -.01, -.03, .01, -.02]], farbe: (t) => M("#3b4046", "#23262b", t) },
  auge: { ort: [.42, .10], r: .15, farbe: "#1d130c" },
  bein: { ort: [.1, 3.3, .7], lauf: 1.5, dicke: .085, zehe: .95, farbe: "#59687a", hose: .42, hoseFarbe: "#e6dc8c", fuss: [.55, 0], neig: 28 },
  feder: { kopf: .32, rumpf: .6 },
  farbe(p) {
    const { x, y, v, kx, ky, kopf, w, s } = p;
    if (kopf > .5 || kx > -1.1 && ky > -1.1) {
      if (ky > .52 - .12 * Math.max(0, kx) && kx < .42 && ky > .5) return { c: M("#2f7ec4", "#4a9ad8", w), l: .8 };
      if (linie([[1.2, .02], [.4, .10], [-.5, .16], [-1.3, .02]], kx, ky, .13) > .5) return { c: "#1b2638", l: .5 };
      if (linie([[.9, -.42], [.45, -.85], [-.35, -.98], [-1.05, -.72], [-1.3, .0]], kx, ky, .15) > .5 || kx > .62 && ky < -.38 && ky > -1) return { c: "#1c2a44", l: .5 };
      if (ky > -.95 && kx > -1.15) return { c: "#f6f6f1", l: .8 };
      if (kx < -1 && ky > -.2) return { c: "#e9edea", l: .7 };
    }
    if (v > .42) return x < -1.7 ? { c: "#8fae86" } : { c: M("#7d9a63", "#8caa68", w) };
    if (linie([[1.6, 3.6], [2.2, 4.8]], x, y, .22) > .6 && p.z < .35) return { c: "#4c5a55" };
    return { c: M("#f0d43c", "#f7e25e", w), l: 1.05 };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" || g === "ST" ? { c: "#a9b3b8" } : { c: "#eceec9" };
    switch (g) {
      case "HS": return { c: (t, q) => q < -.35 ? "#8fb7d8" : "#3b5876" };
      case "AS": return { c: (t, q) => q < -.1 ? "#4f8fca" : "#3a5b80", muster: ["#e8efee", 3, .95] };
      case "TF": return { c: "#3f77ae", muster: ["#eef3f2", 3, .86] };
      case "GD": return { c: "#2c6db4", muster: ["#f7f8f4", 3, .74] };
      case "ST": return { c: (t, q) => i === 5 ? "#8fb2cd" : "#3f86c6", saum: ["#6ba4d2", .08] };
      case "SF": return { c: M("#7d9a63", "#8caa68", i % 5 / 5) };
      default: return { c: M("#3a7fc4", "#4f95d4", i % 3 / 3) };
    }
  },
  fluegel: { schulter: [1.95, 5.5], spitze: [-2.9, 3.5], hoehe: 1.9, bogen: .02, schulterfedern: .8, schirm: .68, ende: .2 },
  offen: { ort: [1.2, 5.6, 1.35], arm: 2.6, hand: 1.7, hs: [2.4, 3.6, 4.2, 4.5, 4.5, 4.4, 4.2, 4.0, 3.9, 3.8], breite: .42, tiefe: 3.6, nAS: 9, winkel: [16, 86, .8] },
  schwanz: { ort: [-2.4, 3.7], n: 12, laengen: [5.1, 5.2, 5.2, 5.1, 5, 4.9], breite: .75, ruhe: 5, winkel: 8 },
  schlag: { amp: 55, hub: 12, falte: 48 },
  haltungen: { ruhe: {}, flug: { kette: [[-2.5, 4.6], [-1.4, 4.7], [-.3, 4.9], [.9, 5.1], [1.95, 5.5], [2.75, 5.85], [3.1, 6.05]], beine: false, faecher: 22 } },
});
