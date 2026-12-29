/* Rotkehlchen. 14 cm, Spannweite 21 cm. Kugelig und aufrecht auf dünnen, langen Beinen, großes Auge */
art("rotkehlchen", singvogel(gestellt(vergroessert(KLEINVOGEL, 1.16), 7, .75), {
  name: "Rotkehlchen", latein: "Erithacus rubecula", laenge: 14, groesse: 46, nah: 4.4, singt: true,
  kette: [[-3.1, 3.1, .55, 1.05], [-2.05, 3.65, 1.32, 1.04], [-.75, 4.3, 2.08, 1.03], [.85, 5.05, 2.48, 1.0], [1.68, 6.3, 2.0, .98], [1.72, 7.45, 1.48, .98], [1.75, 8.08, 1.4, .98]], plus: [[2.35, 7.82, .30, .8, .72, .66, .6]],
  schnabel: { ort: [.94, -.08], winkel: -6, laenge: .98, unter: .95, bogen: -.03, form: [[0, .17, -.17, .18, -.02], [.45, .12, -.12, .11, -.02], [.85, .04, -.07, .05, -.02], [1, -.03, -.04, .01, -.03]], farbe: t => M("#3a332e", "#221f1e", t) },
  auge: { ort: [.42, .14], r: .175, farbe: "#1e130c", pupille: .5, federring: ["#d9b27c", .22, .8], lidfarbe: "#a9793f" },
  farbe(p) {
    const { x, y, v, kx, ky, w, r } = p;
    const rand = vieleck([[1.6, .50], [.85, .50], [.45, .46], [.12, .22], [-.02, -.2], [-.12, -.7], [-.45, -1.4], [-.75, -2.1], [-.2, -2.75], [.9, -3.0], [3, -2.4], [3, .8]], kx, ky) + (w - .5) * .10;
    if (rand < 0) return flaum(M(M("#b8692a", "#c98038", w * .7 + r * .3), "#ab5a24", weich(-.6, .3, ky)), { l: 1.4 });
    if (rand < .30 + .34 * weich(-.6, -2, ky) && ky < .9 && v < .75) return flaum(M("#7d8890", "#a0a8aa", w));
    if (v > .05 + .2 * r || ky > -.9 && kx > -1.4) return flaum(M("#625843", "#746a53", w), { l: 1.25 });
    return flaum(M(M("#e2dfd6", "#f2efe8", w), "#b39a70", weich(-.7, 0, v + (w - .5) * .4) * .8), { l: 1.55, heb: .19 });
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" || g === "ST" ? { c: "#9a9184" } : { c: "#cfc0a4" };
    switch (g) {
      case "HS": return { c: "#4a3f33", saum: ["#a58c62", .13] };
      case "AS": return { c: "#52463a", saum: ["#9c855e", .14] };
      case "TF": return { c: "#584b3b", saum: ["#93805c", .12] };
      case "GD": return { c: "#625541", muster: ["#b0935f", 3, .92] };
      case "ST": return { c: "#5f4f3b", saum: ["#77664e", .08] };
      default: return { c: M("#655740", "#73644c", i % 4 / 4) };
    }
  },
  bein: { lauf: 2.35, dicke: .075, farbe: "#6e4d3a", hoseFarbe: "#b9ad95", fuss: [.65, 0], neig: 20, zehe: 1.1 },
  offen: { hs: [2.6, 3.8, 4.5, 4.7, 4.7, 4.5, 4.3, 4.1, 4, 3.9] },
  schwanz: { laengen: [5.1, 5.3, 5.4, 5.4, 5.3, 5.1], breite: .85, winkel: 22 },
}));
