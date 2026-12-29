/* Erlenzeisig, Männchen. 12 cm, Spannweite 21,5 cm */
art("erlenzeisig", {
  name: "Erlenzeisig", latein: "Spinus spinus", laenge: 12, groesse: 38, nah: 4.6, singt: true,
  kette: [[-2.96, 1.84, .44, 1.05], [-2, 2.12, .96, 1.05], [-.8, 2.56, 1.49, 1.04], [.4, 3.28, 1.76, 1], [1.28, 4.16, 1.6, .98], [1.68, 5.04, 1.3, .95], [1.96, 5.64, 1.07, .93]],
  halsAb: 4.1, kopfAb: 5.2,
  plus: [[2.48, 5.58, 0, .68, .6, .58, .48], [1.4, 5.76, 0, .92, .9, .76, .4], [1.88, 3.68, 0, 1.24, 1.2, 1.2, .72]],
  schnabel: { ort: [.97, -.10], winkel: -8, laenge: 1.0, unter: .95, form: [[0, .32, -.27, .28, -.06], [.25, .28, -.24, .24, -.07], [.55, .19, -.16, .16, -.06], [.82, .08, -.08, .07, -.05], [1, -.02, -.05, .02, -.03]], farbe: (t, h) => M(M("#a3938a", "#b8a99f", h), "#4c4543", weich(.7, 1, t)) },
  auge: { ort: [.42, .10], r: .18, farbe: "#22150d" },
  bein: { ort: [-.28, 1.76, .68], lauf: 1.28, dicke: .08, zehe: .8, farbe: "#6d5850", hose: .5, hoseFarbe: "#cfccb4", hoseFeder: .4, fuss: [.28, 0], neig: 38 },
  feder: { kopf: .19, rumpf: .34 },
  farbe(p) {
    const { x, y, v, w, r } = p, q = (r - .5) * .22, b = .34, kx = p.kx + (w * 7 % 1 - .5) * .13, ky = p.ky + (w * 13 % 1 - .5) * .13;

    /* schwarze Kappe und Kinnfleck, gelbes Gesicht, gestrichelte Flanken */
    if (flaeche([[1.4, .22], [.6, .44], [-.2, .62], [-.85, .55], [-.95, 1.0], [0, 1.8], [1.4, 1.3]], kx + q * .4, ky + q * .4, .06) > .5) return { c: M("#1d1c1a", "#2e2c26", w), saum: ["#4b4a33", .08], b };
    if (kx > .78 && ky < -.42 && ky > -1.0) return { c: "#23211d", b, l: .8 };
    if (kx > -1.45 && ky > -1.0) { const ohr = oval(-.12, -.12, .62, .36, kx, ky, .5); return { c: M(M("#9c8f34", "#aa9d3e", w), M("#6f7032", "#7b7a3a", w), Math.max(ohr, oval(.42, .1, .3, .24, kx, ky) * .8, weich(-.9, -1.4, kx) * .4)), b }; }
    if (v > .22 + q && x < 1.7) return x < -1.7 + q ? { c: M("#a89e34", "#b8ac40", w), b } : { c: M("#64652f", "#717138", w), muster: ["#3d3f22", 1, .16], b, l: 1.1 };
    const hell = weich(2.5, 1.5, y - x * .30 + q * 2.5), seit = weich(.5, .9, p.z);
    if (x < .3 && y < 2.7 && seit > .4 && w > .52) return { c: M("#cdc8a4", "#dcd8c2", hell), muster: ["#3a392c", 1, .30], b: .4, l: 1.35 };
    return { c: M(M("#988d36", "#a69a40", w), M("#d6d3c0", "#e3e1d4", w), hell), b };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: (t) => t < .45 ? "#c0b45e" : "#807e76" } : g === "ST" ? { c: (t) => i > 0 && t < .6 ? "#c9ba4c" : "#7d7a72" } : { c: "#d2cc9a" };
    switch (g) {
      case "HS": return { c: (t, q) => i > 1 && t < .42 ? "#c4b234" : q > .5 && t < .86 ? "#a9a040" : "#25231f" };
      case "AS": return { c: (t, q) => t < .50 ? "#c9b636" : q > .4 ? "#a29a44" : "#25231f" };
      case "TF": return { c: "#282620", saum: ["#a7a268", .2] };
      case "HD": return { c: "#25231f" };
      case "GD": return { c: (t) => t > .68 ? M("#c9b636", "#b8a838", i / n) : "#23211d" };
      case "MD": return { c: (t) => t > .62 ? "#a39a3c" : "#2c2a22" };
      case "ST": return i > 0 ? { c: (t) => t < .62 ? "#cbb838" : "#25231f" } : { c: "#25231f" };
      case "SF": return { c: M("#64652f", "#717138", i % 5 / 5), muster: ["#3d3f22", 1, .18] };
      default: return { c: M("#6d6e34", "#5a5b2d", i % 3 / 3) };
    }
  },
  fluegel: { schulter: [1.4, 3.72], spitze: [-4.24, 1.6], hoehe: 1.88, bogen: .065, schulterfedern: .75, schirm: .69, ende: .36, flanke: -.08 },
  offen: { ort: [1.12, 4.08, 1.2], arm: 2.69, hand: 1.55, hs: [4.9, 5.3, 5.39, 5.3, 4.9, 4.32, 4, 3.84, 3.67, 3.59], breite: .69, tiefe: 3.36, nAS: 9, winkel: [12, 84, .8] },
  schwanz: { ort: [-2.72, 1.96], n: 12, laengen: [3.7, 3.9, 4.1, 4.3, 4.5, 4.5], breite: .68, ruhe: 4, winkel: 16 },
  schlag: { amp: 52, hub: 12, falte: 48 },
  haltungen: { ruhe: {}, flug: { kette: [[-3.04, 3.68], [-2, 3.72, .84], [-.8, 3.84, 1.24], [.48, 4, 1.4], [1.52, 4.28, 1.09], [2.32, 4.52, 1.12], [2.8, 4.72]], schwanz: 0, beine: false, faecher: 20 } },
});
