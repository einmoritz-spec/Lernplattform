/* Pirol, Männchen. 24 cm, Spannweite 46 cm */
art("pirol", {
  name: "Pirol", latein: "Oriolus oriolus", laenge: 24, groesse: 60, nah: 5, singt: true,
  kette: [[-5.9, 3.3, .85, 1.03], [-4.1, 3.85, 1.7, 1.03], [-1.7, 4.75, 2.5, 1.03], [.7, 6.1, 2.88, 1], [2.5, 7.7, 2.6, .98], [3.4, 9.1, 2.12, .95], [3.95, 9.95, 1.86, .92]],
  halsAb: 4.1, kopfAb: 5.2,
  plus: [[5.0, 9.75, 0, 1.35, 1.0, 1.0, .9], [3.1, 6.9, 0, 2.1, 2.0, 2.0, 1.1]],
  schnabel: { ort: [1.12, -.08], winkel: -7, laenge: 2.55, unter: .95, bogen: -.05, form: [[0, .44, -.38, .42, -.05], [.3, .37, -.31, .33, -.06], [.65, .22, -.19, .19, -.06], [.9, .05, -.10, .08, -.06], [1, -.08, -.11, .02, -.09]], farbe: (t, h) => ({ c: M("#8d4038", "#a55a4c", h), glanz: .5 }) },
  auge: { ort: [.46, .10], r: .155, farbe: "#7c2418", pupille: .5 },
  bein: { ort: [-.6, 3.2, 1.05], lauf: 2.3, dicke: .15, zehe: 1.6, farbe: "#55565c", hose: .95, hoseFarbe: "#c4a02c", hoseFeder: .8, fuss: [.4, 0], neig: 34 },
  feder: { kopf: .36, rumpf: .62 },
  farbe(p) {
    const { x, y, v, w, r } = p, q = (r - .5) * .22, b = .34, kx = p.kx + (w * 7 % 1 - .5) * .13, ky = p.ky + (w * 13 % 1 - .5) * .13;
    /* leuchtend goldgelb, nur der Zügel schwarz */
    if (linie([[1.15, .04], [.5, .11]], kx, ky, .12) > .5) return { c: M("#1b1a19", "#2a2826", w), b, l: .7 };
    return { c: M(M("#c29a22", "#d0a92e", w), "#b08c24", weich(.1, .5, v) * .35), b };
  },
  schwinge(g, i, n, seite) {
    const gelb = "#cda52a", schw = "#1c1b1d";
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#4d4b4c" } : g === "ST" ? { c: (t) => i > 0 && t > .72 - i * .06 ? "#c9a336" : "#3a383a" } : { c: M("#c49e34", "#b08d30", i % 3 / 3) };
    switch (g) {
      case "HS": return { c: (t, q) => t > .94 ? "#b9b29a" : q > .72 && t > .35 && t < .8 ? "#8f8a72" : schw, glanz: .4 };
      case "HD": return { c: (t) => t > .52 ? gelb : schw };
      case "AS": return { c: (t) => t > .95 ? "#c4b26a" : schw, glanz: .4 };
      case "TF": return { c: (t) => t > .95 ? "#c4b26a" : schw, glanz: .4 };
      case "GD": return { c: (t) => i < 2 && t > .5 ? gelb : "#201f21" };
      case "ST": return i < 1 ? { c: schw } : { c: (t) => t > .84 - i * .09 ? gelb : schw };
      case "SF": return { c: M("#c29a22", "#cba42b", i % 5 / 5) };
      default: return { c: M("#1c1b1d", "#282729", i % 4 / 4), glanz: .4 };
    }
  },
  fluegel: { schulter: [2.8, 6.8], spitze: [-9.6, 3.3], hoehe: 3.2, bogen: .06, schulterfedern: .62, schirm: .58, ende: .34, armEnde: .55, flanke: -.08 },
  offen: { ort: [2.2, 7.0, 1.9], arm: 5.6, hand: 3.6, hs: [10.6, 11.9, 12.1, 11.6, 10.4, 9.2, 8.3, 7.7, 7.3, 7.0], breite: 1.35, tiefe: 6.4, nAS: 10, winkel: [10, 84, .78] },
  schwanz: { ort: [-5.5, 3.5], n: 12, laengen: [8.4, 8.5, 8.6, 8.6, 8.5, 8.3], breite: 1.35, ruhe: 4, winkel: 18 },
  schlag: { amp: 48, hub: 10, falte: 44 },
  haltungen: { ruhe: {}, flug: { kette: [[-6.2, 6.2], [-4.3, 6.3, 1.55], [-1.9, 6.5, 2.15], [.7, 6.8, 2.45], [2.9, 7.25, 2.0], [4.5, 7.75, 1.9], [5.5, 8.05]], schwanz: 0, beine: false, faecher: 20 } },
});
