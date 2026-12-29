/* Feldlerche. 18 cm, Spannweite 33 cm. Waagerecht am Boden, kleine Haube, gestrichelt, lange Schirmfedern */
art("feldlerche", singvogel(gestellt(vergroessert(KLEINVOGEL, 1.42), -9, .25), {
  name: "Feldlerche", latein: "Alauda arvensis", laenge: 18, groesse: 52, nah: 5, singt: true,
  kette: [[-4.4, 3.6, .7, 1.05], [-3.0, 3.95, 1.6, 1.05], [-1.0, 4.4, 2.25, 1.02], [.9, 5.1, 2.4, 1], [2.2, 6.2, 2.0, .97], [3.05, 7.3, 1.52, .94], [3.45, 7.95, 1.36, .92]],
  plus: [[4.05, 7.75, .2, .85, .7, .6, .6], [3.0, 8.95, 0, .75, .55, .5, .7]],
  schnabel: { ort: [.98, -.14], winkel: -8, laenge: 1.2, unter: .94, form: [[0, .28, -.26, .25, -.03], [.4, .22, -.2, .17, -.03], [.8, .08, -.1, .08, -.03], [1, -.03, -.04, .01, -.03]], farbe: (t, h, z, ob) => ob ? M("#5e5143", "#3b342d", t) : "#b39a7a" },
  auge: { ort: [.42, .12], r: .145 },
  farbe(p) {
    const { x, y, v, kx, ky, w, r } = p, strich = (h, d, f = .5) => flaum(h, { muster: [d, 1, f], b: .3, l: 1.4 });
    if (linie([[.95, .30], [.3, .42], [-.5, .40], [-1.05, .10]], kx, ky, .12) > .5 || linie([[-1.05, .1], [-.9, -.45], [-.3, -.62]], kx, ky, .07) > .5) return flaum(M("#cdbd9f", "#d9cbb0", w));
    if (kx > -1.2 && ky > .4) return strich(M("#8b7250", "#9b8260", w), "#3a2b1c", .5);
    if (kx > -.95 && kx < .3 && ky < .3 && ky > -.6) return flaum(M("#93785a", "#a88d6c", w));
    if (kx > -1 && ky > -1.05) return flaum(M("#c3b192", "#d0c0a4", w), w > .82 ? { muster: ["#6b533a", 1, .3] } : {});
    if (v > .15) return strich(M("#8d7452", "#a48b67", w), "#3c2d1e", .55);
    const brust = weich(4.4, 5.4, y + (w - .5) * .5) * weich(8.2, 6.6, y);
    if (brust > .3) return w > .42 ? strich(M("#bda382", "#cdb594", r), "#4a3724", .42) : flaum("#c5ad8a");
    return flaum(M(M("#cdc2ac", "#d9cfbb", w), "#b39a79", weich(-.7, 0, v) * .85), { l: 1.5 });
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "ST" ? { c: i > 4 ? "#e0dcd3" : "#5e5449" } : g === "HS" || g === "AS" ? { c: "#958a7c" } : { c: "#b9a88f" };
    switch (g) {
      case "HS": return { c: "#51453a", saum: ["#a28c70", .10] };
      case "AS": return { c: t => t > .93 ? "#d8cfbf" : "#5a4c3d", saum: ["#a28c70", .12] };
      case "TF": return { c: "#5d4c39", saum: ["#b79d78", .24] };
      case "ST": return { c: (t, q) => i === 5 || i === 4 && q > .1 ? "#dfdad0" : i < 1 ? "#6f5b45" : "#2f2924", saum: ["#9c8465", .06] };
      case "SF": return { c: "#4a3a2a", saum: ["#b39a76", .30] };
      default: return { c: "#5f4d3a", saum: ["#b49b79", .30] };
    }
  },
  bein: { ort: [-.3, 3.6, .95], lauf: 2.3, dicke: .11, zehe: 1.5, farbe: "#a37d61", hoseFarbe: "#c3b295", fuss: [.5, 0], neig: 22 },
  fluegel: { schulter: [2.9, 6.0], spitze: [-5.3, 3.5], hoehe: 3.0, schirm: .82, schulterfedern: 1 },
  offen: { ort: [1.6, 7.2, 1.8], arm: 4.0, hand: 2.7, hs: [6.9, 7.9, 8.0, 7.7, 7.1, 6.3, 5.7, 5.3, 5.1, 5.0], tiefe: 5.0, breite: .62 },
  schwanz: { ort: [-4.05, 3.8], laengen: [6.4, 6.7, 6.9, 7, 7, 6.8], breite: 1.05, winkel: 12 },
}));
