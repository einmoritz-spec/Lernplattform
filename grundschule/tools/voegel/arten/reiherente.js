/* Reiherente, Männchen im Prachtkleid und Weibchen. 43 cm, Spannweite 70 cm. Grundform der Tauchenten: kurz, bauchig, tief im Wasser, runder Kopf mit Schopf */
{
/* helle Flächen ohne durchscheinende Haut: sie wird so hell wie die Federn */
const glatt = c => { const h = V.mul(F(c), 1.14); return (t, q) => t === .6 && q === 0 ? h : c; };
art("reiherente", {
  name: "Reiherente", latein: "Aythya fuligula", laenge: 43, wasser: true, taucht: true, linie: -.6,
  kette: [[-15.5, 3.6, 1.7, 1.35], [-11.5, 3.1, 3.7, 1.38], [-5, 2.2, 5.3, 1.36], [2, 1.9, 5.7, 1.32], [8, 2.7, 5.0, 1.2], [10.9, 5.8, 3.9, 1.05], [11.8, 9.0, 2.85, 1], [12.2, 11.6, 3.05, .96], [12.9, 12.8, 3.25, .9]],
  halsAb: 4.6, kopfAb: 7,
  plus: [[14.1, 13.6, 0, 2.1, 2.2, 1.9, 1.6], [13.9, 11.6, .9, 2.0, 1.6, 1.4, 1.4], [10.5, 14.3, 0, 1.5, .9, .9, 1], [9.0, 13.3, 0, .85, 1.0, .62, .6], [8.2, 11.9, 0, .55, 1.2, .5, .4], [7.8, 10.5, 0, .42, 1.0, .42, .3]],
  strich: (p) => p[0] < 9.7 && p[1] > 9 && p[1] < 14.7 ? [0, -1.6, 0] : [0, 0, 0],
  schnabel: { ort: [.92, -.24], winkel: -15, laenge: 4.5, flach: true, form: [[0, 1.45, -.95, 1.05, -.42], [.15, 1.0, -.9, 1.0, -.46], [.4, .5, -.76, 1.0, -.4], [.7, .3, -.55, 1.15, -.2], [.88, .3, -.4, 1.1, -.1], [.96, .2, -.3, .8, -.05], [1, .02, -.1, .4, 0]], farbe: (t, h, z, ob) => t > .9 && Math.abs(z) < .55 ? "#15171a" : M("#6c8091", "#8a9ca8", t) },
  auge: { ort: [.45, .20], r: .15, farbe: "#e0ae1c", pupille: .27 },
  bein: { ort: [-5, -1, 3], lauf: 3.4, dicke: .4, zehe: 5, farbe: "#6d7a80", schwimm: true, fuss: [-5, -6] },
  feder: { kopf: .62, rumpf: 1.7 },
  farbe(p) {
    const { x, y, s, v, kx, ky, w } = p;
    if (s > .70) { const g = M("#141118", "#24163a", weich(-.6, .5, kx * .7 - ky * .2) * .7); return { c: M(M(g, "#10201f", weich(.1, -1, ky) * .5), "#18161a", weich(.78, .70, s)), glanz: .9 * weich(.68, .82, s) + .25, l: kx < -1.05 && ky > -.9 ? 1.9 : 1, b: kx < -1.05 ? .3 : .46 }; }
    if (flaeche([[7.6, -5], [8.0, 1.2], [7.0, 4.0], [3.5, 4.6], [-3, 3.7], [-8.6, 2.6], [-10.2, 0], [-9.4, -5]], x + w * .5, y, .4) > .5) return { c: glatt(M("#efeeea", "#e8e7e3", w)), b: .46, l: 1.2, heb: .10 };
    if (y < -2.5 && x < 8 && x > -9) return { c: glatt("#efeeea") };
    if (x > 6) return { c: M("#17151a", "#221f22", w), glanz: .3, b: .42, heb: .05 };
    if (x < -8.5) return { c: M("#15130f", "#201d1a", w), glanz: .2 };
    return { c: M("#1d1916", "#2a2420", w), muster: ["#3b342f", 7, 8] };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" ? { c: "#a9a6a2", saum: ["#85817d", .12] } : g === "AS" ? { c: (t) => t > .84 ? "#8d8985" : "#dedcd8" } : g === "ST" ? { c: "#2c2825" } : { c: "#eceae6" };
    switch (g) {
      case "HS": return { c: (t, q) => n > 7 && i > 2 && t > .2 && t < .80 ? M("#c9c5bf", "#efeeea", i / n) : M("#4a433d", "#2b2622", t) };
      case "AS": return n === 8 ? { c: M("#2a2521", "#37302b", i / n) } : { c: (t) => t > .80 ? "#1b1816" : "#f2f1ed" };
      case "TF": return { c: M("#2b2521", "#3a322c", i / n), glanz: .3 };
      case "SF": return { c: M("#1f1b18", "#2c2622", i % 5 / 5), muster: ["#3f3832", 7, 14] };
      case "ST": return { c: "#211d1a" };
      default: return { c: M("#2a2521", "#352e29", i % 4 / 4), saum: ["#40382f", .08] };
    }
  },
  fluegel: { schulter: [6.8, 4.0], spitze: [-16.2, 5.0], hoehe: 4.9, flanke: .36, dicke: .018, bogen: .02, schulterfedern: 1.0, schirm: .76 },
  offen: { ort: [5.6, 4.6, 4.2], arm: 11, hand: 7, hs: [12.4, 13, 12.9, 12.4, 11.6, 10.8, 10.1, 9.5, 9.0, 8.7], breite: 1.05, tiefe: 9, nAS: 12, winkel: [8, 84, .8] },
  schwanz: { ort: [-15.0, 3.0], n: 14, laengen: [5.6, 5.6, 5.4, 5.0, 4.4, 3.8], breite: 1.7, ruhe: 14, winkel: -12, dach: .5 },
  schlag: { amp: 46, hub: 6, falte: 30 },
  haltungen: {
    ruhe: { beine: false },
    schlaf: { beine: false, gier: 164, nick: -12, kette: [[-15.5, 3.4], [-11.5, 2.7], [-5, 1.9], [2, 1.9], [7.6, 2.7], [9.0, 5.0], [7.4, 7.0], [6.5, 8.4], [6.9, 9.4]] },
    tauchen: { beine: false, nick: -46, kette: [[-15.5, 2.0], [-11.5, 2.3], [-5, 2.4], [2, 2.6], [8.4, 2.8], [12.6, 3.6], [15.2, 3.4], [17.2, 2.0], [18.0, 1.4]] },
    flug: { beine: false, faecher: 20, kette: [[-15.5, 3.2, 1.5], [-11.5, 3.0, 3.3], [-5, 2.8, 4.8], [2, 3.0, 5.1], [8, 3.6, 4.3], [12.2, 4.6, 3.3], [15.6, 5.6, 2.8], [18.6, 6.4, 2.9], [20, 6.8]] },
  },
});
art("reiherente-w", { ...ARTEN.reiherente, name: "Reiherente, Weibchen",
  plus: [[14.0, 13.5, 0, 2.1, 2.1, 1.9, 1.6], [13.8, 11.6, .9, 2.0, 1.6, 1.4, 1.4], [10.5, 14.0, 0, 1.3, .9, .9, 1], [9.4, 13.0, 0, .7, .9, .6, .6]],
  schnabel: { ...ARTEN.reiherente.schnabel, farbe: (t, h, z, ob) => t > .88 ? "#15171a" : M("#5f6d77", "#7b8a94", t) },
  auge: { ...ARTEN.reiherente.auge, farbe: "#c99a24" },
  farbe(p) {
    const { x, y, s, v, kx, ky, w } = p;
    if (s > .70) { if (kx > .72 && ky < .15 && ky > -.75) return { c: M("#6e5a48", "#8f7d69", w) }; return { c: M(M("#2f2019", "#3e2b20", w * .6 + weich(.2, -.9, ky) * .5), "#3f2c21", weich(.8, .7, s)), glanz: .25, l: kx < -1.05 ? 1.5 : 1 }; }
    if (y < -1.6 && x < 6 && x > -8) return { c: M("#cfc5b6", "#b5a693", w) };
    if (flaeche([[7.6, -5], [8.0, 1.2], [7.0, 4.0], [3.5, 4.6], [-3, 3.7], [-8.6, 2.6], [-10.2, 0], [-9.4, -5]], x + w * 2, y, .8) > .5) return { c: M("#5f4634", "#775a43", w), saum: [M("#86694f", "#967a5f", w), .16], b: .44, l: 1.4, heb: .05 };
    if (x > 6) return { c: M("#402c21", "#4f382a", w), saum: ["#62493a", .12], b: .42 };
    return { c: M("#2f241c", "#3c2f25", w), saum: ["#54443a", .1] };
  },
  schwinge(g, i, n, seite) { const f = ARTEN.reiherente.schwinge(g, i, n, seite); if (seite === "u" || g === "HS" || g === "AS") return f; return g === "ST" ? { c: "#33281f" } : { c: M("#33271f", "#44362b", i % 5 / 5), saum: ["#5a493b", .1] }; },
});
}
