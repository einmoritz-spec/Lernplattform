/* Haubentaucher im Prachtkleid. 49 cm, Spannweite 86 cm. Schlanker aufrechter Hals, Dolchschnabel, schwarze Haube und rostroter Backenbart, kein sichtbarer Schwanz */
{
/* helle Flächen ohne durchscheinende Haut: sie wird so hell wie die Federn */
const glatt = c => { const h = V.mul(F(c), 1.14); return (t, q) => t === .6 && q === 0 ? h : c; };
art("haubentaucher", {
  name: "Haubentaucher", latein: "Podiceps cristatus", laenge: 46, wasser: true, taucht: true, linie: .7, nah: 6.4,
  kette: [[-15.0, 2.6, 1.5, 1.3], [-11.2, 2.5, 3.2, 1.36], [-4.4, 2.1, 4.8, 1.34], [2.8, 1.9, 4.8, 1.28], [8.0, 3.0, 3.8, 1.15], [10.2, 7.4, 2.3, 1], [9.9, 12.8, 1.65, 1], [9.6, 18.4, 1.75, .95], [10.6, 20.4, 1.95, .86]],
  halsAb: 4.6, kopfAb: 7,
  plus: [[12.3, 20.4, 0, 1.9, 1.35, 1.1, 1.2], [9.3, 18.6, .7, 1.7, 2.1, 1.35, 1.2], [8.2, 17.4, 1.0, 1.2, 1.8, .9, .9], [9.4, 22.0, .5, 1.6, .8, .7, .8], [7.9, 22.7, .8, 1.0, .65, .5, .5], [6.9, 23.1, 1.0, .6, .45, .4, .3]],
  strich: p => p[1] < 20.6 && p[1] > 15 && p[0] < 10.6 ? [-.3, -1.3, 0] : p[1] > 21 && p[0] < 10 ? [-1.2, .9, 0] : [0, 0, 0],
  schnabel: { ort: [1.62, -.10], winkel: -7, laenge: 4.9, unter: .97, form: [[0, .62, -.56, .52, -.06], [.3, .46, -.42, .38, -.06], [.65, .28, -.24, .23, -.04], [.9, .11, -.10, .10, -.02], [1, .01, -.03, .02, -.01]], farbe: (t, h) => (h > .72 && t < .75 ? "#4a3734" : M("#8f5752", "#b9a59a", weich(.5, 1, t))) },
  auge: { ort: [.62, .16], r: .19, farbe: "#b3201a", pupille: .22 },
  bein: { ort: [-13, 2.8, 1.8], lauf: 4.2, dicke: .4, zehe: 5, farbe: "#59624f", schwimm: true, fuss: [-10, -6], flug: [-1, -.10] },
  feder: { kopf: .5, rumpf: 1.5 },
  farbe(p) {
    const { x, y, s, v, kx, ky, w } = p;
    if (s > .80) {
      if (ky > .50 + .10 * kx || kx > .75 && Math.abs(ky - .12) < .10) return { c: M("#1b1614", "#29211d", w), glanz: .3, l: kx < -.4 ? 1.9 : .8, b: .36 };
      const rand = linie([[-1.25, .3], [-1.75, -.7], [-1.5, -1.9], [-.5, -2.35], [.3, -1.9]], kx, ky, .5, .7);
      if (kx > -.10 + (ky + .3) * -.25 && ky > -1.35) return { c: glatt(M("#f3f0ea", "#ebe6de", w)), l: .9, heb: .10 };
      return { c: M(M(M("#7d3816", "#93481f", w), "#b57a3c", weich(-1.0, -.1, kx) * .75), "#1d1412", rand), l: 2.0, b: .34, heb: .14 };
    }
    if (s > .54) { const hinten = v + (y < 8 ? (8 - y) * -.05 : 0); return hinten > .35 ? { c: M("#4a3c33", "#5a4a3f", w), l: 1.1 } : { c: glatt(M("#f2f0eb", "#e9e6e0", w)), heb: .10 }; }
    if (v > .50) return { c: M("#40352e", "#53463d", w), saum: ["#6b5c50", .10] };
    if (x > 5.6 || y < -.6) return { c: glatt(M("#efece6", "#e6e2da", w)), heb: .10 };
    if (y > 1.2 + w * .8) return { c: M("#6c5444", "#85684f", w), saum: ["#96795f", .10], l: 1.2 };
    return { c: M("#a27a5a", "#c2a184", w), l: 1.3, b: .4 };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" ? { c: "#a59f99", saum: ["#8b857f", .12] } : { c: "#eeece7" };
    const offen = n > 9 && n !== 32 && n !== 18;
    switch (g) {
      case "HS": return { c: n === 7 ? "#3f342d" : "#4e4139" };
      case "AS": return n === 8 ? { c: "#4a3d35" } : { c: "#f1efea", saum: ["#d5d1ca", .08] };
      case "TF": return { c: M("#43372f", "#54463c", i / n), saum: ["#6d5d50", .08] };
      case "SF": return { c: M("#3d322b", "#4e4138", i % 5 / 5), saum: ["#66574b", .10] };
      case "KD": return n === 32 ? { c: "#4a3e35", saum: ["#66574b", .1] } : { c: "#efece6" };
      default: return { c: M("#55483e", "#63544a", i % 4 / 4), saum: ["#78685b", .08] };
    }
  },
  fluegel: { schulter: [6.2, 3.4], spitze: [-15.0, 3.4], hoehe: 4.6, flanke: .24, dicke: .018, bogen: .03, schulterfedern: 1.2, schirm: .78 },
  offen: { ort: [5.6, 4.2, 3.2], arm: 15.2, hand: 9.2, hs: [14.6, 15, 14.7, 14, 13, 12, 11, 10.2, 9.6, 9.2], breite: 1.15, tiefe: 8, nAS: 14, winkel: [6, 84, .8] },
  schwanz: { ort: [-15.2, 3.0], n: 8, laengen: [2.2, 2.0, 1.6], breite: 1.1, ruhe: 30, winkel: -20 },
  schlag: { amp: 38, hub: 4, falte: 26 },
  haltungen: {
    ruhe: { beine: false },
    schlaf: { beine: false, gier: 162, nick: -20, kette: [[-14.0, 3.6], [-10.5, 2.7], [-4, 1.9], [2.8, 1.9], [7.4, 3.0], [8.4, 5.2], [6.8, 6.8], [5.0, 7.4], [5.8, 8.6]] },
    tauchen: { beine: false, nick: -46, kette: [[-14.0, 2.2], [-10.5, 2.4], [-4, 2.5], [2.8, 2.6], [8.4, 2.9], [13.4, 4.6], [17.4, 4.9], [21.0, 3.0], [22.2, 1.4]] },
    flug: { beine: "flug", kette: [[-14.0, 4.0, 1.9], [-10.5, 3.7, 3.2], [-4, 3.4, 4.2], [2.8, 3.5, 4.2], [7.8, 3.9, 3.2], [13.0, 4.4, 1.9], [18.4, 4.8, 1.45], [23.6, 5.4, 1.6], [25.4, 5.9]] },
  },
});
}
