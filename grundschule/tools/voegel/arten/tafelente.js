/* Tafelente, Männchen im Prachtkleid. 45 cm, Spannweite 76 cm. Hoher Scheitel, die Stirn läuft in einem Schwung in den langen Schnabel */
{
/* helle Flächen ohne durchscheinende Haut: sie wird so hell wie die Federn */
const glatt = c => { const h = V.mul(F(c), 1.14); return (t, q) => t === .6 && q === 0 ? h : c; };
art("tafelente", {
  name: "Tafelente", latein: "Aythya ferina", laenge: 46, wasser: true, taucht: true, linie: -.6,
  kette: [[-16.5, 3.7, 1.8, 1.35], [-12, 3.2, 3.9, 1.38], [-5, 2.3, 5.6, 1.36], [2.5, 2.0, 6.0, 1.32], [8.6, 2.8, 5.2, 1.2], [11.4, 6.0, 3.9, 1.05], [12.4, 9.4, 2.9, .98], [13.0, 12.2, 3.0, .94], [14.0, 13.4, 3.15, .88]],
  halsAb: 4.6, kopfAb: 7,
  plus: [[13.0, 15.0, 0, 2.1, 1.8, 1.7, 1.8], [16.2, 12.9, 0, 2.0, 1.7, 1.45, 1.6], [14.4, 12.0, 1, 2.2, 1.8, 1.4, 1.4]],
  schnabel: { ort: [1.10, -.26], winkel: -14, laenge: 5.4, flach: true, form: [[0, 1.55, -.95, 1.1, -.42], [.15, 1.05, -.9, 1.02, -.46], [.4, .5, -.76, 1.0, -.4], [.7, .28, -.55, 1.15, -.2], [.88, .28, -.4, 1.1, -.1], [.96, .2, -.3, .8, -.05], [1, .02, -.1, .4, 0]], farbe: (t, h, z, ob) => t > .80 || !ob && t < .3 ? "#17181b" : M("#1b1c20", "#8498a6", weich(.30, .42, t + .08 * h) * (1 - weich(.74, .80, t))) },
  auge: { lid: { farbe: "#5a2212", oben: .72 }, ort: [.40, .22], r: .155, farbe: "#c8391c", pupille: .25 },
  bein: { ort: [-5, -1, 3], lauf: 3.6, dicke: .4, zehe: 5.4, farbe: "#6d7a80", schwimm: true, fuss: [-5, -6] },
  feder: { kopf: .62, rumpf: 1.75 },
  farbe(p) {
    const { x, y, s, v, kx, ky, w } = p;
    if (s > .725) return { c: M(M("#5a1e11", "#6e2917", w), "#431510", weich(-.2, -1.3, ky) * .6), glanz: .45, b: .46 };
    if (x > 6.2 + (y - 2) * .16 + w * .8) return { c: M("#121113", "#1d1b1e", w), glanz: .35, b: .42, heb: .05 };
    if (x < -11.4 + (y - 2) * .12 + w * .9) return { c: M("#121110", "#1c1a19", w), glanz: .2 };
    if (v > .5) return { c: M("#a6a7a8", "#b3b4b4", w), muster: ["#83858a", 7, 9], b: .44, l: 1.15, heb: .04 };
    return { c: glatt(M("#c2c3c4", "#cdcdcd", w)), muster: ["#adafb2", 7, 9], b: .46, l: 1.2, heb: .10 };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#b8b8b7", saum: ["#99999a", .12] } : g === "ST" ? { c: "#55524f" } : { c: "#e6e5e2" };
    switch (g) {
      case "HS": return n === 7 ? { c: "#5d5b5a" } : { c: M("#8b8a89", "#54504d", i < 3 ? .8 : .25), muster: ["#3e3b39", 3, .84] };
      case "AS": return { c: "#a3a5a7", muster: ["#7b7d80", 3, .88] };
      case "TF": return { c: M("#8f9091", "#a4a5a6", i / n), muster: ["#7a7c80", 7, 18] };
      case "SF": return { c: M("#aeafb0", "#bcbdbd", i % 5 / 5), muster: ["#898b90", 7, 15] };
      case "ST": return { c: "#34312f" };
      case "HD": return { c: "#75736f" };
      default: return { c: M("#8d8e8f", "#9c9d9e", i % 4 / 4), muster: ["#7a7c7f", 7, 9] };
    }
  },
  fluegel: { schulter: [7.0, 4.2], spitze: [-17.0, 6.0], hoehe: 5.2, flanke: .36, dicke: .018, bogen: .02, schulterfedern: 1.1, schirm: .76 },
  offen: { ort: [6, 4.8, 4.4], arm: 11.8, hand: 7.6, hs: [13.4, 14, 13.9, 13.4, 12.6, 11.7, 10.9, 10.2, 9.7, 9.3], breite: 1.12, tiefe: 9.8, nAS: 12, winkel: [8, 84, .8] },
  schwanz: { ort: [-16.0, 3.6], n: 14, laengen: [5.4, 5.4, 5.2, 4.8, 4.2, 3.6], breite: 1.7, ruhe: 14, winkel: -10, dach: .5 },
  schlag: { amp: 46, hub: 6, falte: 30 },
  haltungen: {
    ruhe: { beine: false },
    schlaf: { beine: false, gier: 164, nick: -12, kette: [[-16.5, 3.5], [-12, 2.8], [-5, 2.0], [2.5, 2.0], [8.2, 2.8], [9.6, 5.2], [8.0, 7.3], [7.0, 8.8], [7.6, 9.8]] },
    tauchen: { beine: false, nick: -46, kette: [[-16.5, 2.0], [-12, 2.4], [-5, 2.5], [2.5, 2.7], [9, 2.9], [13.4, 3.8], [16.2, 3.6], [18.4, 2.1], [19.3, 1.4]] },
    flug: { beine: false, faecher: 20, kette: [[-16.5, 3.4, 1.6], [-12, 3.2, 3.5], [-5, 3.0, 5.1], [2.5, 3.2, 5.4], [8.6, 3.8, 4.5], [13, 4.8, 3.4], [16.8, 5.9, 2.8], [20.2, 6.8, 2.8], [21.6, 7.2]] },
  },
});
}
/* Weibchen: Kopf und Brust matt braun mit heller Augenlinie, hellem Zügel und Kinn, Körper graubraun, graue Schnabelbinde */
{
const glatt = c => { const h = V.mul(F(c), 1.14); return (t, q) => t === .6 && q === 0 ? h : c; };
art("tafelente-w", {
  ...ARTEN.tafelente, name: "Tafelente, Weibchen",
  schnabel: { ...ARTEN.tafelente.schnabel, farbe: (t, h, z, ob) => t > .82 || !ob && t < .3 ? "#1b1c1f" : M("#2d2e32", "#7a8994", weich(.52, .62, t) * (1 - weich(.76, .82, t))) },
  auge: { ...ARTEN.tafelente.auge, farbe: "#4a2c18", ring: "#c9b49c", pupille: .4 },
  farbe(p) {
    const { x, y, s, v, w } = p, kx = p.kx, ky = p.ky + (w * 7 % 1 - .5) * .13;
    if (s + (w - .5) * .02 > .715) {
      const hell = Math.max(linie([[.3, .06], [-.1, .06], [-.45, -.02], [-.9, -.22]], kx, ky, .09, 1) * .42, oval(.98, -.42, .36, .32, kx, ky, .8) * .6, weich(-.75, -1.15, ky) * weich(-.1, .5, kx) * .8);
      return { c: M(M(M("#644634", "#543a2b", w), "#4f3222", weich(.3, 1, ky) * .5), "#b5a08a", hell), b: .44, glanz: .15 };
    }
    if (x > 6 + (y - 2) * .16 + w * 1.4) return { c: M("#524034", "#44352b", w), saum: ["#74604f", .14], b: .44, heb: .05 };
    if (x < -11.4 + (y - 2) * .12 + w * .9) return { c: M("#4d4038", "#5b4c42", w), saum: ["#75665a", .1] };
    if (v > .5) return { c: M("#6f6862", "#7c756e", w), muster: ["#67605a", 7, 9], b: .44, l: 1.15, heb: .04 };
    return { c: glatt(M("#8f857b", "#7b7168", w)), muster: ["#756b62", 7, 8], saum: [M("#8d7565", "#a89a8c", w), .1], b: .46, l: 1.25, heb: .08 };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u" || g === "HS" || g === "AS") return ARTEN.tafelente.schwinge(g, i, n, seite);
    switch (g) {
      case "ST": return { c: "#50453d" };
      case "HD": return { c: "#6f6963" };
      case "TF": return { c: M("#6f6760", "#827970", i / n), saum: ["#91877c", .07] };
      case "SF": return { c: M("#706862", "#80786f", i % 5 / 5), muster: ["#6b645d", 7, 15], saum: ["#9b9085", .06] };
      default: return { c: M("#7b746d", "#89827a", i % 4 / 4), saum: ["#978e84", .08] };
    }
  },
});
}
