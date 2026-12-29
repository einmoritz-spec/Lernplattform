/* Zaunkönig. 9,5 cm, Spannweite 14,5 cm. Kugel mit gestelztem Schwanz, feiner Schnabel, überall fein gebändert */
art("zaunkoenig", singvogel(gestellt(vergroessert(KLEINVOGEL, .86), -8, .1), {
  name: "Zaunkönig", latein: "Troglodytes troglodytes", laenge: 9.5, groesse: 36, nah: 5.2, singt: true,
  kette: [[-2.55, 3.4, .42, 1.05], [-1.7, 3.0, .98, 1.05], [-.5, 2.75, 1.6, 1.05], [.55, 3.15, 1.7, 1.02], [1.35, 3.85, 1.42, .98], [1.85, 4.5, 1.12, .95], [2.08, 4.85, .98, .92]],
  plus: [[2.5, 4.72, .15, .62, .5, .45, .5]],
  schnabel: { ort: [.98, -.08], winkel: 0, laenge: 1.12, unter: .96, bogen: -.12, form: [[0, .15, -.14, .14, -.02], [.4, .11, -.10, .09, -.02], [.8, .05, -.06, .04, -.02], [1, -.02, -.03, .01, -.02]], farbe: (t, h, z, ob) => ob ? "#463a30" : "#9e8b70" },
  auge: { ort: [.42, .10], r: .15 },
  farbe(p) {
    const { x, y, v, kx, ky, w, r } = p, band = c => flaum(c, { muster: ["#453120", 2, 2.2], b: .3 });
    if (linie([[1.0, .24], [.3, .42], [-.5, .40], [-1.3, .15]], kx, ky, .12) > .5) return flaum(M("#bfad91", "#cfc0a6", w));
    if (kx > -1.3 && ky > -.2 && ky < .3 && linie([[1, .05], [-.2, .1], [-1.3, -.1]], kx, ky, .16) > .5) return flaum(M("#533b28", "#634a34", w));
    if (kx > -1.1 && ky > .4) return flaum(M("#5b422a", "#6d5237", w));
    if (v > .15 + .2 * r) return band(M("#6a4b2c", "#7d5c3c", w));
    if (kx > -1.2 && ky > -1.1) return flaum(M("#a18b6e", "#b6a285", w), w > .7 ? { muster: ["#725940", 3, .7] } : {});
    return (x < .3 + w ? band : flaum)(M(M("#9d8466", "#b19b7e", w), "#826143", weich(.6, -1.6, x)), { l: 1.5 });
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" || g === "ST" ? { c: "#978774", muster: ["#675644", 2, 8] } : { c: "#b2a088" };
    switch (g) {
      case "HS": return { c: (t, q) => q < 0 ? "#ab9575" : "#57432f", muster: ["#36271a", 2, 9] };
      case "AS": return { c: "#795b3c", muster: ["#3a2a1a", 2, 9] };
      case "TF": return { c: "#795a3a", muster: ["#3d2c1c", 2, 8] };
      case "ST": return { c: "#7a5838", muster: ["#3a2819", 2, 9] };
      case "GD": return { c: "#765738", muster: ["#3d2c1c", 2, 4] };
      default: return { c: M("#6d4d2f", "#7d5b3c", i % 4 / 4), muster: ["#453120", 2, 3] };
    }
  },
  bein: { ort: [-.1, 2.1, .62], lauf: 1.6, farbe: "#826751", dicke: .085, zehe: 1.0, hoseFarbe: "#826445", fuss: [.35, 0], neig: 26 },
  fluegel: { schulter: [1.35, 3.75], spitze: [-2.05, 2.55], hoehe: 1.75, schirm: .82, ende: .34 },
  offen: { ort: [.9, 4.1, 1.1], arm: 2.0, hand: 1.2, hs: [1.6, 2.2, 2.6, 2.8, 2.8, 2.7, 2.6, 2.5, 2.5, 2.4], tiefe: 2.5 },
  schwanz: { ort: [-2.3, 3.4], laengen: [2.9, 2.95, 2.9, 2.8, 2.6, 2.3], breite: .6, ruhe: 5, winkel: -58, weite: .2 },
  haltungen: { ruhe: {}, flug: { ...vergroessert(KLEINVOGEL, .84).haltungen.flug } },
}));
