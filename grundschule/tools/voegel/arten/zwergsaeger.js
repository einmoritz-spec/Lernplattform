/* Zwergsäger, Männchen im Prachtkleid. 42 cm, Spannweite 62 cm. Weiß mit feinen schwarzen Linien, steile Stirn, kleine Haube, kurzer grauer Schnabel */
{
/* helle Flächen ohne durchscheinende Haut: sie wird so hell wie die Federn */
const glatt = c => { const h = V.mul(F(c), 1.14); return (t, q) => t === .6 && q === 0 ? h : c; };
art("zwergsaeger", {
  name: "Zwergsäger", latein: "Mergellus albellus", laenge: 42, wasser: true, taucht: true, linie: -.4,
  kette: [[-14.6, 3.3, 1.6, 1.35], [-10.8, 2.9, 3.5, 1.38], [-4.6, 2.2, 5.0, 1.36], [2, 2.1, 5.3, 1.32], [7.6, 2.8, 4.7, 1.2], [10.2, 5.8, 3.6, 1.06], [11.0, 8.8, 2.75, 1], [11.4, 11.4, 2.95, .97], [12.0, 12.3, 3.1, .92]],
  halsAb: 4.6, kopfAb: 7,
  plus: [[12.9, 13.5, 0, 2.2, 2.0, 1.8, 1.6], [10.6, 14.0, 0, 2.1, 1.3, 1.1, 1.3], [8.9, 13.2, 0, 1.3, 1.2, .75, 1.0], [13.0, 11.0, .8, 1.9, 1.5, 1.3, 1.3]],
  strich: p => p[0] < 11.4 && p[1] > 13.8 ? [-.8, .5, 0] : p[0] < 10 && p[1] > 10 ? [0, -.7, 0] : [0, 0, 0],
  schnabel: { ort: [.96, -.26], winkel: -14, laenge: 3.2, unter: .97, form: [[0, 1.05, -.7, .72, -.28], [.25, .66, -.62, .60, -.28], [.6, .40, -.44, .48, -.2], [.86, .30, -.30, .38, -.1], [.95, .18, -.26, .26, -.10], [1, -.10, -.24, .08, -.22]], farbe: (t) => t > .9 ? "#8b9095" : M("#4b545c", "#69737b", t) },
  auge: { lid: { farbe: "#15171a", oben: .72 }, ort: [.46, .12], r: .145, farbe: "#4a1f16" },
  bein: { ort: [-5, -1, 2.8], lauf: 3.2, dicke: .38, zehe: 4.8, farbe: "#6a7075", schwimm: true, fuss: [-5, -6] },
  feder: { kopf: .55, rumpf: 1.55 },
  farbe(p) {
    const { x, y, s, v, kx, ky, w } = p, weiss = { c: glatt(M("#f3f2ee", "#ebeae6", w)), b: .46, l: 1.15, heb: .10 };
    if (s > .66) {
      if (flaeche([[1.6, -.02], [.94, .28], [.64, .42], [.32, .34], [.16, .06], [.26, -.24], [.60, -.42], [1.6, -.52]], kx, ky, .05) > .5) return { c: M("#101114", "#1a1c22", w), glanz: .4, l: .75 };
      if (linie([[-.20, .62], [-.8, .40], [-1.25, .02], [-1.45, -.45]], kx, ky, .14 + .10 * weich(-.2, -1.0, kx)) > .5) return { c: M("#0f1713", "#15241c", w), glanz: .6, l: 1.2 };
      return { ...weiss, l: kx < -.2 && ky > .3 ? 2.2 : 1, b: kx < -.2 && ky > .3 ? .3 : .46 };
    }
    if (linie([[5.8, 7.4], [7.0, 5.2], [8.0, 2.4], [8.2, .4]], x, y, .26) > .5 || linie([[4.4, 5.4], [5.2, 3.4], [5.8, .6]], x, y, .22) > .5) return { c: "#131417", l: .85, b: .34, heb: .42 };
    if (x < -11 + (y - 3) * .2 + w) return { c: M("#77797a", "#8b8a87", w), b: .44 };
    if (v > .58 && x < 5) return { c: x < -8 ? M("#5a5d61", "#6b6e72", w) : M("#121316", "#1c1d21", w), glanz: .3 };
    if (x < 3.6 && y > -2.2) return { c: glatt(M("#d2d3d3", "#dcdcdb", w)), muster: ["#b6b8ba", 7, 9], b: .46, l: 1.2, heb: .10 };
    return weiss;
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#77787a", saum: ["#606163", .12] } : g === "ST" ? { c: "#76797c" } : { c: "#e6e5e2" };
    switch (g) {
      case "HS": return { c: "#1f1e20", glanz: .2 };
      case "AS": return { c: "#141416", muster: n === 12 ? ["#efeeea", 3, .93] : 0 };
      case "TF": return { c: M("#6f7377", "#93979a", i / n), saum: ["#b5b8ba", .08] };
      case "SF": return i < 6 ? { c: "#121316", glanz: .3 } : i < 12 ? { c: (t, q) => q > .25 ? "#121316" : "#eeedea" } : { c: (t, q) => q < -.62 ? "#1a1b1e" : "#f1f0ec" };
      case "ST": return { c: "#6b6f73" };
      case "HD": return { c: "#1b1b1d" };
      case "GD": return n === 9 ? { c: "#eeedea" } : { c: "#151517", muster: ["#f1f0ec", 3, .92] };
      case "MD": return { c: "#f1f0ec" };
      default: return { c: M("#f1f0ec", "#e8e7e3", i % 4 / 4) };
    }
  },
  fluegel: { schulter: [6.4, 4.1], spitze: [-15.0, 5.6], hoehe: 4.8, flanke: .30, dicke: .018, bogen: .02, schulterfedern: 1.2, schirm: .76 },
  offen: { ort: [5.6, 4.6, 3.8], arm: 10.2, hand: 6.4, hs: [11, 11.5, 11.3, 10.7, 9.9, 9.2, 8.6, 8.1, 7.7, 7.5], breite: .95, tiefe: 8.2, nAS: 12, winkel: [7, 84, .8] },
  schwanz: { ort: [-14.0, 3.4], n: 16, laengen: [6.2, 6.1, 5.8, 5.2, 4.5, 3.8], breite: 1.6, ruhe: 14, winkel: -6, dach: .5 },
  schlag: { amp: 48, hub: 6, falte: 30 },
  haltungen: {
    ruhe: { beine: false },
    schlaf: { beine: false, gier: 164, nick: -14, kette: [[-14.6, 3.3], [-10.8, 2.9], [-4.6, 2.2], [2, 2.1], [7.2, 2.8], [8.6, 5.0], [7.0, 6.9], [6.0, 8.1], [6.4, 9.0]] },
    tauchen: { beine: false, nick: -46, kette: [[-14.6, 1.9], [-10.8, 2.3], [-4.6, 2.5], [2, 2.6], [7.8, 2.8], [11.8, 3.6], [14.4, 3.4], [16.4, 2.0], [17.1, 1.3]] },
    flug: { beine: false, faecher: 18, kette: [[-14.6, 3.2, 1.5], [-10.8, 3.1, 3.1], [-4.6, 3.0, 4.5], [2, 3.1, 4.8], [7.6, 3.7, 4.1], [11.6, 4.6, 3.1], [14.8, 5.5, 2.7], [17.6, 6.3, 2.85], [18.6, 6.7]] },
  },
});
}
/* Weibchen: rotbraune Kappe bis unter das Auge, Zügel schwärzlich, Wange und Kehle reinweiß, Körper grau */
{
const glatt = c => { const h = V.mul(F(c), 1.14); return (t, q) => t === .6 && q === 0 ? h : c; };
art("zwergsaeger-w", {
  ...ARTEN.zwergsaeger, name: "Zwergsäger, Weibchen",
  plus: [[12.8, 13.3, 0, 2.1, 1.8, 1.7, 1.6], [10.7, 13.5, 0, 2.0, 1.2, 1.1, 1.3], [9.2, 12.5, 0, 1.1, 1.1, .75, 1.0], [13.0, 11.0, .8, 1.9, 1.5, 1.3, 1.3]],
  farbe(p) {
    const { x, y, s, v, kx, ky, w } = p;
    if (s > .69) {
      const kappe = flaeche([[1.7, -.34], [.95, -.34], [.5, -.22], [.0, -.16], [-.45, -.45], [-.66, -1.0], [-.78, -1.9], [-.9, -2.7], [-2.4, -2.7], [-2.4, 1.6], [1.7, 1.6]], kx, ky, .05);
      if (kappe > .5) { const z = oval(.72, -.02, .42, .34, kx, ky, .4), n = weich(-1.1, -2.2, ky); return { c: M(M(M("#63382a", "#744331", w), "#2a1d19", z * .9), "#74695f", n), b: kx < -.4 && ky > -.6 ? .3 : .42, l: kx < -.4 && ky > -.6 ? 1.7 : 1, glanz: .15 }; }
      return { c: glatt(M("#f2f0eb", "#e9e7e2", w)), b: .44 };
    }
    const vorn = weich(5, 8.5, x + (3 - y) * .3 + w);
    if (y < -1.6 && x < 8) return { c: glatt("#e9e7e2") };
    if (v > .55) return { c: M("#55595d", "#64686c", w), saum: ["#777b7f", .1] };
    return { c: glatt(M(M("#8b8f92", "#7a7e82", w), M("#a6a8a9", "#96989a", w), vorn)), saum: [M("#9da1a4", "#b9bbbb", vorn), .12], b: .48, l: 1.25, heb: .07 };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return ARTEN.zwergsaeger.schwinge(g, i, n, seite);
    const zu = n === 7 || g === "AS" && n === 8 || n === 9;
    switch (g) {
      case "HS": return { c: "#2a2a2c", glanz: .2 };
      case "AS": return { c: "#262729", muster: ["#e6e5e1", 3, .92] };
      case "GD": return { c: "#262729", muster: ["#eceae6", 3, zu ? .8 : .88] };
      case "MD": return { c: zu ? "#d6d6d3" : "#eceae6" };
      case "TF": return { c: M("#54585c", "#64686c", i / n), saum: ["#7e8286", .08] };
      case "SF": return { c: M("#505458", "#606468", i % 5 / 5), saum: ["#7a7e82", .1] };
      case "ST": return { c: "#5a5e62" };
      case "HD": return { c: "#2b2c2e" };
      default: return { c: i > 23 ? "#d9d9d6" : M("#606468", "#707478", i % 4 / 4), saum: ["#84888b", .11] };
    }
  },
});
}
