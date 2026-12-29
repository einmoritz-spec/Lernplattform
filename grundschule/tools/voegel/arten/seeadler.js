/* Seeadler. 85 cm, Spannweite 220 cm. Brettartig breite Flügel, sieben Finger, kurzer weißer Keilschwanz, heller Kopf, mächtiger gelber Schnabel */
/* Zusatz zum Motor, nur für Arten mit `steil`/`zusatz`: Ebene der Steuerfedern auch bei steil hängendem Schwanz richtig, Unterschnabel endet vor dem Haken, eigene Bauteile (Haube) */
if (!Vogel.prototype.mitZusatz) { const P = Vogel.prototype, alt = P.schwanz, neu = Function("return function " + alt.toString().replace("V.norm([Math.sin(-ne) * -1,", "V.norm([Math.sin(-ne),"))(); P.mitZusatz = true; P.schwanz = function (h, Q) { if (this.a.haken && !this.kurz) { this.kurz = 1; const U = this.ges.P.filter(v => v.e === 6); U.forEach((v, i) => { if (i >= 306) v.p = U[289 + i % 17].p; }); } const r = (this.a.steil ? neu : alt).call(this, h, Q); if (!this.a.zusatz) return r; this.a.zusatz(this, h); return { P: this.P, I: this.I, n: this.n }; }; }
art("seeadler", {
  name: "Seeadler", latein: "Haliaeetus albicilla", laenge: 85, groesse: 96, kreist: true,
  steil: true, haken: true,
  kette: [[-17, 13, 4, 1], [-12.5, 17.6, 8.4, 1], [-5.5, 25, 11.6, 1.02], [.5, 33.6, 12, 1.04], [4.6, 42, 9.6, 1.02], [7.6, 49.6, 6.6, 1], [10, 54.6, 5.4, .9]],
  halsAb: 4, kopfAb: 5.3,
  plus: [[13.2, 54.2, 0, 4.2, 3.5, 2.9, 2.4], [14, 56.8, 2.3, 2.6, .8, 1, 1.3]],
  schnabel: { ort: [1.22, -.10], winkel: -5, laenge: 6.2, unter: .8, form: [[0, 2.1, -1.55, 1.6, -.7], [.3, 2.2, -1.55, 1.45, -.8], [.58, 1.7, -1.45, 1.05, -.95], [.8, .45, -1.35, .65, -1.35], [.93, -1, -2.3, .32, -2.3], [1, -2.5, -2.9, .1, -2.9]], farbe: t => M("#d6b13e", "#c9a544", t) },
  auge: { ort: [.72, .20], r: .17, farbe: "#d8c06a", pupille: .3 },
  bein: { ort: [-3, 17, 5.2], lauf: 4.2, dicke: 1.25, zehe: 7, farbe: "#d6b13e", hose: 6.2, hoseFarbe: q => ({ c: M("#5a4433", "#4a3729", q), saum: ["#7d6650", .1] }), fuss: [.5, 0], neig: 8 },
  feder: { kopf: 1.7, rumpf: 4 },
  farbe(p) {
    const { x, y, v, kx, ky, w, s } = p;
    if (s > .82) return { c: M("#b7a688", "#a39070", w), muster: ["#75614a", 1, .14], b: .34 };
    if (s > .66) return { c: M("#a18a6c", "#836a50", w * .6 + weich(.8, .66, s) * .5), saum: ["#c4b08f", .12], muster: ["#5c4736", 1, .16], b: .36 };
    if (s < .13) return { c: v > -.2 ? "#d9d3c4" : "#c7bda8" };
    if (v > .3) return { c: M("#584433", "#6e5743", w), saum: ["#a58d70", .16] };
    return { c: M("#5a4534", "#6b5441", w), saum: ["#917960", .13], muster: ["#3c2c21", 1, .1], b: .42 };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") switch (g) {
      case "HS": return { c: t => t > .55 && i < 8 ? "#26211f" : M("#5e554d", "#463d36", i / n) };
      case "AS": return { c: "#463d36", saum: ["#5d5249", .06] };
      case "ST": return { c: "#eeebe2" };
      case "UG": return { c: "#51453b", saum: ["#7d6d5d", .1] };
      default: return { c: M("#6b5644", "#55432f", i % 3 / 3), saum: ["#947c62", .14] };
    }
    switch (g) {
      case "HS": return { c: "#28221f" };
      case "HD": return { c: "#382e28" };
      case "AS": return { c: "#3c312a", saum: ["#584a3f", .06] };
      case "ST": return { c: "#f1eee6" };
      case "GD": return { c: "#5c4938", saum: ["#94806a", .1] };
      case "SF": return { c: M("#5a4534", "#6e5742", i % 4 / 4), saum: ["#a08a6e", .14] };
      default: return { c: M("#8a7258", "#6e5844", i % 4 / 4), saum: ["#b8a386", .16] };
    }
  },
  fluegel: { schulter: [7.4, 43.5], spitze: [-33, -5.5], hoehe: 18.5, bogen: .05, schulterfedern: 1.1, schirm: .68, ende: .22 },
  offen: { ort: [10, 40, 7.6], arm: 46, hand: 20, hs: [40, 48, 53, 54, 52, 48, 42, 39, 37.5, 36.5], breite: 4.4, tiefe: 38, nAS: 18, winkel: [14, 84, .85], finger: 7, innen: .92 },
  schwanz: { ort: [-16.4, 13.6], dach: .4, n: 12, laengen: [27, 26.6, 25.4, 23.6, 21.6, 19.5], breite: 7.2, ruhe: 5, winkel: 48 },
  gleiten: { arm: 4, hand: 1, pfeil: -3, pfeilHand: 4, biegung: .10 },
  schlag: { amp: 28, hub: 6, falte: 24 },
  haltungen: { ruhe: { greift: true }, flug: { kette: [[-19, 38], [-13, 38.5, 7.8], [-3.5, 39, 10.6], [6.5, 39.6, 10.4], [16, 40.8, 7.6], [24, 42.4, 5.6], [30, 43.4]], schwanz: -2, beine: false, faecher: 38 } },
});
