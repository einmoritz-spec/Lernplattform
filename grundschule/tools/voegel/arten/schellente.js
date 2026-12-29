/* Schellente, Männchen im Prachtkleid. 46 cm, Spannweite 73 cm. Großer dreieckiger Kopf mit Scheitelspitze, kurzer Schnabel, langer Schwanz */
{
/* helle Flächen ohne durchscheinende Haut: sie wird so hell wie die Federn */
const glatt = c => { const h = V.mul(F(c), 1.14); return (t, q) => t === .6 && q === 0 ? h : c; };
art("schellente", {
  name: "Schellente", latein: "Bucephala clangula", laenge: 46, wasser: true, taucht: true, linie: -.4,
  kette: [[-16.0, 3.3, 1.8, 1.35], [-11.8, 3.0, 3.8, 1.38], [-5, 2.3, 5.5, 1.36], [2.4, 2.0, 5.9, 1.32], [8.4, 2.8, 5.2, 1.2], [11.0, 6.0, 4.1, 1.06], [11.8, 9.2, 3.3, 1], [12.2, 12.0, 3.5, .98], [12.8, 13.0, 3.55, .92]],
  halsAb: 4.6, kopfAb: 7,
  plus: [[12.3, 16.0, 0, 1.9, 1.7, 1.5, 2.2], [14.8, 13.2, 0, 2.1, 2.0, 1.8, 1.6], [12.6, 11.6, 1.2, 2.8, 2.4, 1.9, 1.5], [10.0, 13.0, 0, 1.6, 2.2, 1.6, 1.6]],
  schnabel: { ort: [1.02, -.24], winkel: -13, laenge: 4.0, flach: true, form: [[0, 1.5, -.85, 1.0, -.4], [.2, 1.1, -.8, .92, -.42], [.5, .6, -.68, .82, -.34], [.75, .35, -.5, .78, -.2], [.9, .25, -.36, .66, -.1], [.97, .12, -.24, .45, -.05], [1, 0, -.1, .2, 0]], farbe: () => "#1b1d20" },
  auge: { lid: { farbe: "#0f2a20", oben: .72 }, ort: [.42, .22], r: .16, farbe: "#e6b81e", pupille: .25 },
  bein: { ort: [-5, -1, 3], lauf: 3.6, dicke: .42, zehe: 5.4, farbe: "#d98a2c", schwimm: true, fuss: [-5, -6] },
  feder: { kopf: .62, rumpf: 1.75 },
  farbe(p) {
    const { x, y, s, v, kx, ky, w } = p;
    if (s > .735) { if (oval(.80, -.40, .27, .33, kx, ky, .12) > .5) return { c: glatt([1.1, 1.1, 1.09]), l: .55 }; return { c: M(M("#0b1411", "#0f2a20", weich(-.5, .8, ky) * .7 + w * .15), "#17162a", weich(.2, -1, ky) * .4), glanz: .8, b: .46, l: ky > .9 || kx < -.8 ? 1.4 : 1 }; }
    if (x < -11.2 + (y - 2) * .10 + w * .8) return { c: y < 0 ? M("#38383a", "#4a4a4b", w) : M("#141517", "#1e1f21", w), glanz: .3 };
    if (v > .62 && x < 6 + w) return { c: M("#101113", "#1a1b1e", w), glanz: .3 };
    return { c: glatt(M("#f1f0ec", "#e9e9e5", w)), b: .46, l: 1.2, heb: .10 };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "AS" ? { c: "#e4e3df" } : g === "HS" ? { c: "#5e5c5b" } : g === "ST" ? { c: "#4d4c4c" } : { c: "#4b4a4a" };
    const zu = n === 7 || g === "AS" && n === 8 || g === "GD" && n === 9;
    switch (g) {
      case "HS": return { c: "#1c1b1c", glanz: .3 };
      case "AS": return zu ? { c: "#ecebe7", saum: ["#c9c8c4", .1] } : { c: "#f3f2ee" };
      case "TF": return i < 2 ? { c: "#151618", glanz: .3 } : { c: (t, q) => q < -.15 ? "#f0efeb" : "#17181a" };
      case "SF": return i < 6 ? { c: "#131416", glanz: .3 } : { c: (t, q) => q < -.4 || i < 12 && q > .3 ? "#121316" : "#f0efeb" };
      case "ST": return { c: "#2c2c2d" };
      case "HD": return { c: "#1b1b1c" };
      case "GD": return { c: "#f0efeb", muster: ["#1a1a1c", 3, .96] };
      case "MD": return { c: "#efeeea" };
      default: return n === 32 ? { c: i % 8 < 5 ? "#efeeea" : "#17181a" } : { c: "#1a1a1c" };
    }
  },
  fluegel: { schulter: [6.8, 4.3], spitze: [-16.4, 5.9], hoehe: 5.2, flanke: .34, dicke: .018, bogen: .02, schulterfedern: 1.3, schirm: .76 },
  offen: { ort: [6, 4.8, 4.4], arm: 11.3, hand: 7.3, hs: [12.8, 13.4, 13.2, 12.6, 11.8, 11, 10.3, 9.7, 9.3, 9], breite: 1.1, tiefe: 9.6, nAS: 12, winkel: [8, 84, .8] },
  schwanz: { ort: [-15.4, 3.0], n: 16, laengen: [7.6, 7.5, 7.2, 6.6, 5.8, 4.8], breite: 1.7, ruhe: 14, winkel: -10, dach: .5 },
  schlag: { amp: 48, hub: 6, falte: 28 },
  haltungen: {
    ruhe: { beine: false },
    schlaf: { beine: false, gier: 164, nick: -14, kette: [[-16.0, 3.0], [-11.8, 2.6], [-5, 2.0], [2.4, 2.0], [8.0, 2.8], [9.4, 5.2], [7.8, 7.3], [6.8, 8.7], [7.2, 9.7]] },
    tauchen: { beine: false, nick: -46, kette: [[-16.0, 1.8], [-11.8, 2.3], [-5, 2.5], [2.4, 2.7], [8.8, 2.9], [13, 3.8], [15.6, 3.6], [17.7, 2.1], [18.4, 1.4]] },
    flug: { beine: false, faecher: 20, kette: [[-16.0, 3.2, 1.6], [-11.8, 3.1, 3.4], [-5, 3.0, 5.0], [2.4, 3.2, 5.3], [8.4, 3.8, 4.6], [12.6, 4.8, 3.7], [15.8, 5.8, 3.2], [18.6, 6.7, 3.3], [19.6, 7.1]] },
  },
});
}
/* Weibchen: schokobrauner Kopf ohne Fleck und weniger spitz, heller Halsring, graue Flanken, weißes Flügelfeld, Schnabel dunkel mit gelber Binde */
{
const glatt = c => { const h = V.mul(F(c), 1.14); return (t, q) => t === .6 && q === 0 ? h : c; };
art("schellente-w", {
  ...ARTEN.schellente, name: "Schellente, Weibchen",
  plus: [[12.1, 15.3, 0, 1.9, 1.6, 1.5, 2.2], [14.6, 13.2, 0, 2.0, 1.9, 1.75, 1.6], [12.6, 11.7, 1.1, 2.7, 2.3, 1.8, 1.5], [10.1, 13.0, 0, 1.5, 2.1, 1.5, 1.6]],
  schnabel: { ...ARTEN.schellente.schnabel, farbe: (t, h, z, ob) => t > .92 ? "#2a2826" : M("#2b2d30", "#b9803a", weich(.66, .74, t)) },
  auge: { ...ARTEN.schellente.auge, farbe: "#d2bb62" },
  farbe(p) {
    const { x, y, s, v, kx, ky, w } = p;
    if (s > .735) return { c: M(M("#432d20", "#523828", w), "#37251b", weich(0, -1, ky) * .5), glanz: .25, b: .46, l: ky > .9 || kx < -.8 ? 1.3 : 1 };
    if (s > .655) return { c: glatt(M("#dad8d3", "#c9c8c4", w)), b: .46 };
    if (s > .60) return { c: M("#b3b3b2", "#9c9d9d", w), saum: ["#c4c4c2", .12], b: .46 };
    if (y < -1.8 && x < 7) return { c: glatt("#e6e4df") };
    if (x < -11.6 + (y - 2) * .1 + w * .8) return { c: M("#5d5e60", "#6e6f70", w), saum: ["#828385", .1] };
    if (v > .60 && x < 7 + w) return { c: M("#4d4f52", "#5b5d60", w), saum: ["#74777a", .11] };
    return { c: glatt(M("#898c8f", "#787b7f", w)), saum: [M("#b4b6b7", "#a3a5a7", w), .15], b: .48, l: 1.25, heb: .07 };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return ARTEN.schellente.schwinge(g, i, n, seite);
    const zu = n === 7 || g === "AS" && n === 8 || g === "GD" && n === 9;
    switch (g) {
      case "HS": return { c: "#2b2b2d", glanz: .2 };
      case "AS": return zu ? { c: "#e6e5e1", saum: ["#bdbcb8", .1] } : i > 2 ? { c: "#eceae6" } : { c: "#3a3b3d" };
      case "GD": return { c: "#e6e4df", muster: ["#3b3c3e", 3, .9] };
      case "MD": return { c: zu ? "#8a8c8e" : "#cfceca", saum: ["#a6a7a8", .14] };
      case "TF": return { c: "#424447", saum: ["#6d7073", .08] };
      case "SF": return { c: M("#4b4d50", "#5f6265", i % 6 / 5), saum: ["#82858a", .12] };
      case "ST": return { c: "#46474a" };
      case "HD": return { c: "#2c2c2e" };
      default: return { c: M("#5c5f62", "#6d7073", i % 4 / 4), saum: ["#8b8e91", .12] };
    }
  },
});
}
