/* Kolbenente, Männchen im Prachtkleid. 56 cm, Spannweite 88 cm. Dicker fuchsroter Kopf wie ein Pinsel, korallenroter Schnabel */
{
/* helle Flächen ohne durchscheinende Haut: sie wird so hell wie die Federn */
const glatt = c => { const h = V.mul(F(c), 1.14); return (t, q) => t === .6 && q === 0 ? h : c; };
art("kolbenente", {
  name: "Kolbenente", latein: "Netta rufina", laenge: 56, wasser: true, taucht: true, gruendelt: true, linie: -.4,
  kette: [[-20.0, 4.6, 2.0, 1.35], [-14.5, 3.8, 4.5, 1.36], [-6, 3.0, 6.4, 1.33], [3, 2.6, 6.9, 1.29], [10.2, 3.6, 5.9, 1.18], [13.4, 7.6, 4.2, 1.03], [14.4, 11.8, 3.1, .98], [15.0, 15.2, 3.7, .96], [15.8, 16.6, 3.9, .92]],
  halsAb: 4.6, kopfAb: 7,
  plus: [[17.6, 17.4, 0, 2.4, 2.4, 2.1, 1.8], [15.0, 19.0, 0, 2.8, 2.0, 2.1, 1.8], [12.8, 17.0, 0, 2.0, 2.6, 2.0, 1.8], [16.8, 15.2, 1.1, 2.4, 2.0, 1.7, 1.6]],
  schnabel: { ort: [1.0, -.26], winkel: -11, laenge: 5.8, flach: true, form: [[0, 1.55, -1.0, 1.1, -.45], [.15, 1.1, -.95, 1.02, -.48], [.4, .55, -.8, .95, -.42], [.7, .32, -.58, 1.0, -.22], [.88, .3, -.42, .92, -.1], [.96, .2, -.3, .65, -.05], [1, .02, -.1, .3, 0]], farbe: (t, h, z, ob) => t > .92 && Math.abs(z) < .6 ? "#d9b9a4" : M("#b8202a", "#cf3a3c", t) },
  auge: { lid: { farbe: "#8a4218", oben: .72 }, ort: [.42, .10], r: .135, farbe: "#c42a1c", pupille: .25 },
  bein: { ort: [-6, -1, 3.4], lauf: 4.2, dicke: .45, zehe: 6, farbe: "#c8553a", schwimm: true, fuss: [-6, -7] },
  feder: { kopf: .85, rumpf: 2.1 },
  farbe(p) {
    const { x, y, s, v, kx, ky, w } = p;
    if (s > .765) return { c: M(M("#74341f", "#844026", w), M("#a0521c", "#b26d2c", w), weich(-.15, .75, ky + kx * .10)), b: .34, l: ky > .5 || kx < -.6 ? 1.7 : 1.1, heb: ky > .7 ? .2 : .1 };
    if (s > .55 || x > 7.4 + w) return { c: M("#111012", "#1b191b", w), glanz: .4, b: .42, heb: .05 };
    if (x < -13.4 + (y - 3) * .15 + w) return { c: M("#121011", "#1c1a1a", w), glanz: .3 };
    if (y < -2.4 && p.z < 5) return { c: M("#1b1716", "#262120", w) };
    const hell = flaeche([[7.8, 6.6], [7.6, 2.4], [6.0, -3], [-8.4, -3], [-10.4, .6], [-8.6, 3.4], [-2, 4.4], [4.0, 5.0], [6.4, 7.4]], x + w * .6, y, .4) > .5;
    if (!hell && v <= .55) return { c: M("#5d4839", "#6f5745", w), saum: ["#7d6450", .08], b: .42 };
    if (v > .55) return { c: M("#5f4a3a", "#6d5644", w), saum: ["#79614d", .08] };
    return { c: glatt(M("#f0ece6", "#e8e2da", w)), b: .46, l: 1.2, heb: .10 };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#e9e6e2", saum: ["#cfcbc6", .1] } : g === "ST" ? { c: "#6a5f56" } : { c: "#f0eeea" };
    switch (g) {
      case "HS": return n === 7 ? { c: "#5f4f43" } : { c: t => t > .80 ? "#4b3e36" : i < 2 ? "#a3978c" : "#efece7" };
      case "AS": return n === 8 ? { c: "#7a6552" } : { c: t => t > .86 ? "#7b6a5c" : "#f3f1ed" };
      case "TF": return { c: M("#7c6650", "#6d5744", i / n), saum: ["#8a745f", .06] };
      case "SF": return { c: M("#66503e", "#775f4b", i % 5 / 5), saum: ["#836b56", .08] };
      case "ST": return { c: "#5b4d42" };
      default: return g === "KD" && n !== 32 ? { c: "#efece6" } : { c: M("#6a5442", "#79634f", i % 4 / 4), saum: ["#836c58", .08] };
    }
  },
  fluegel: { schulter: [8.0, 5.3], spitze: [-20.6, 7.1], hoehe: 6.0, flanke: .36, dicke: .018, bogen: .02, schulterfedern: 1.1, schirm: .76 },
  offen: { ort: [7.2, 6, 5], arm: 14.2, hand: 8.8, hs: [15.6, 16.3, 16.1, 15.4, 14.4, 13.4, 12.6, 11.9, 11.4, 11], breite: 1.3, tiefe: 11.6, nAS: 12, winkel: [8, 84, .8] },
  schwanz: { ort: [-19.4, 4.4], n: 16, laengen: [7, 7, 6.8, 6.2, 5.4, 4.6], breite: 2, ruhe: 14, winkel: -8, dach: .5 },
  schlag: { amp: 44, hub: 6, falte: 32 },
  haltungen: {
    ruhe: { beine: false },
    schlaf: { beine: false, gier: 164, nick: -12, kette: [[-20.0, 4.4], [-14.5, 3.4], [-6, 2.6], [3, 2.6], [9.8, 3.6], [11.6, 6.4], [10.0, 9.0], [8.8, 10.9], [9.4, 12.2]] },
    tauchen: { beine: false, nick: -46, kette: [[-20.0, 2.8], [-14.5, 3.0], [-6, 3.1], [3, 3.4], [10.8, 3.7], [16, 4.8], [19.6, 4.6], [22.4, 2.8], [23.4, 1.8]] },
    flug: { beine: false, faecher: 20, kette: [[-20.0, 4.2, 1.8], [-14.5, 4.0, 4.0], [-6, 3.8, 5.8], [3, 4.0, 6.1], [10.2, 4.6, 4.9], [15.6, 5.8, 3.6], [20.4, 7.2, 3.0], [24.4, 8.3, 3.5], [25.9, 8.7]] },
  },
});
}
/* Weibchen: dunkelbraune Kappe bis unter das Auge, scharf abgesetzte hellgraue Wange, Körper mattbraun, Schnabel dunkel mit rosa Binde */
{
const glatt = c => { const h = V.mul(F(c), 1.14); return (t, q) => t === .6 && q === 0 ? h : c; };
art("kolbenente-w", {
  ...ARTEN.kolbenente, name: "Kolbenente, Weibchen",
  plus: [[17.4, 17.1, 0, 2.3, 2.2, 2.0, 1.8], [15.2, 18.3, 0, 2.6, 1.9, 2.0, 1.8], [13.2, 16.7, 0, 1.9, 2.4, 1.8, 1.8], [16.8, 15.2, 1.0, 2.3, 1.9, 1.6, 1.6]],
  schnabel: { ...ARTEN.kolbenente.schnabel, farbe: (t, h, z, ob) => t > .92 && Math.abs(z) < .6 ? "#c9a596" : M(M("#3a3535", "#4a4242", t), "#b0625c", Math.max(weich(.66, .78, t), weich(.4, .1, h) * .6)) },
  auge: { ...ARTEN.kolbenente.auge, farbe: "#4a2a1c", pupille: .4 }, bein: { ...ARTEN.kolbenente.bein, farbe: "#8a6f60" },
  feder: { kopf: .62, rumpf: 1.95 },
  haltungen: { ...ARTEN.kolbenente.haltungen, gruendeln: { ...ARTEN.kolbenente.haltungen.tauchen, nick: -12 } },
  farbe(p) {
    const { x, y, s, v, kx, ky, w } = p;
    if (s > .66) {
      /* Kappe läuft hinten als schmaler dunkler Streif den Nacken hinunter */
      const kappe = flaeche([[1.7, -.06], [.95, -.10], [.45, -.10], [-.1, -.08], [-.55, -.3], [-.72, -.9], [-.8, -1.8], [-.95, -3], [-2.6, -3], [-2.4, 1.6], [1.7, 1.6]], kx, ky, .06);
      const hals = weich(-1.5, -2.6, ky); return { c: M(M(M("#c9c5bd", "#b8b3aa", w), "#a18b76", hals), M("#483023", "#583c2c", w), kappe * (1 - .5 * hals)), b: .42, l: ky > .6 ? 1.2 : 1 };
    }
    if (x > 7 + w) return { c: M("#8a705a", "#786049", w), saum: ["#a68c74", .12], b: .46, heb: .05 };
    if (x < -14 - w && v < .35) return { c: M("#c9bdad", "#b8aa98", w), l: .9 };
    if (v > .55) return { c: M("#6c5542", "#7a614c", w), saum: ["#8c735c", .09] };
    return { c: glatt(M("#a08871", "#8d755f", w)), saum: [M("#bda68e", "#ac947c", w), .16], b: .48, l: 1.25, heb: .08 };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u" || g === "HS" || g === "AS") return ARTEN.kolbenente.schwinge(g, i, n, seite);
    if (g === "ST") return { c: "#7b6856", saum: ["#a5937f", .1] };
    return { c: M("#755d49", "#876d57", i % 5 / 5), saum: ["#98806a", .10] };
  },
});
}
