/* Fischadler. 56 cm, Spannweite 158 cm. Unten weiß, dunkler Augenstreif, Brustband, dunkler Bugfleck; lange schmale, im Bug geknickte Flügel */
/* Zusatz zum Motor, nur für Arten mit `steil`/`zusatz`: Ebene der Steuerfedern auch bei steil hängendem Schwanz richtig, Unterschnabel endet vor dem Haken, eigene Bauteile (Haube) */
if (!Vogel.prototype.mitZusatz) { const P = Vogel.prototype, alt = P.schwanz, neu = Function("return function " + alt.toString().replace("V.norm([Math.sin(-ne) * -1,", "V.norm([Math.sin(-ne),"))(); P.mitZusatz = true; P.schwanz = function (h, Q) { if (this.a.haken && !this.kurz) { this.kurz = 1; const U = this.ges.P.filter(v => v.e === 6); U.forEach((v, i) => { if (i >= 306) v.p = U[289 + i % 17].p; }); } const r = (this.a.steil ? neu : alt).call(this, h, Q); if (!this.a.zusatz) return r; this.a.zusatz(this, h); return { P: this.P, I: this.I, n: this.n }; }; }
art("fischadler", {
  name: "Fischadler", latein: "Pandion haliaetus", laenge: 56, groesse: 74, kreist: true,
  steil: true, haken: true,
  kette: [[-9.6, 6.6, 2.4, 1], [-7.2, 10, 4.8, 1], [-3.2, 15.4, 6.7, 1.02], [.4, 21.4, 7, 1.03], [3, 27, 5.8, 1.02], [4.8, 31.4, 4.2, 1], [6.2, 34.4, 3.6, .92]],
  halsAb: 4.1, kopfAb: 5.3,
  plus: [[8.2, 34.1, 0, 2.6, 2.2, 1.9, 1.6], [2.8, 33.6, 0, 2.2, 1.8, 1.6, 1.8]],
  schnabel: { ort: [1.14, -.10], winkel: -8, laenge: 3.2, unter: .76, form: [[0, 1, -.7, .85, -.3], [.3, 1.05, -.68, .74, -.36], [.6, .74, -.66, .5, -.44], [.8, .05, -.64, .32, -.64], [.93, -.85, -1.4, .16, -1.4], [1, -1.7, -1.9, .05, -1.9]], farbe: t => t < .22 ? "#8d99a0" : "#201f20" },
  auge: { ort: [.58, .16], r: .21, farbe: "#d9b02c", pupille: .29 },
  bein: { ort: [-1.6, 10, 2.8], lauf: 3.4, dicke: .7, zehe: 3.8, farbe: "#a9b1ac", hose: 3, hoseFarbe: "#cfcabf", fuss: [.8, 0], neig: 10 },
  feder: { kopf: 1.0, rumpf: 2.5 },
  farbe(p) {
    const { x, y, v, kx, ky, w, s, z } = p;
    if (s > .74) {
      if (linie([[1.3, .02], [.55, .14], [-.4, .02], [-1.1, -.5], [-1.7, -1.4]], kx, ky, .27) > .5) return { c: M("#3d2f27", "#4d3c31", w), b: .34 };
      if (ky > .72 && kx < .6 && kx > -.9) return { c: M("#d4cec2", "#6a5648", w > .55 ? .8 : 0), b: .3 };
      return { c: "#d2cdc2", b: .36 };
    }
    if (v > .22) return { c: M("#4b3a2f", "#5a473a", w), saum: ["#8b7664", .10] };
    if (s > .58 && s < .74 && w > .38) return { c: M("#8a6e58", "#a08670", w), muster: ["#5a4537", 1, .3], b: .38 };
    return { c: M("#d0cbc0", "#c6c0b4", w), b: .42 };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") switch (g) {
      case "HS": return i < 5 ? { c: t => t > .52 ? "#2c2725" : "#d3cbbd", muster: i ? null : ["#5b514a", 2, 6] } : { c: t => t > .86 ? "#4b423c" : "#cbc2b3", muster: ["#7f746a", 2, 5] };
      case "AS": return { c: t => t > .88 ? "#40372f" : "#a69a8b", muster: ["#73675d", 2, 6] };
      case "ST": return { c: t => t > .88 ? "#5d5046" : "#ddd6c8", muster: ["#7f7265", 2, 6] };
      case "UG": return n < 11 ? { c: t => t > .3 ? "#2b231f" : "#5a4c42" } : { c: t => t > .72 ? "#4d423a" : "#b3a899" };
      case "UM": return n < 11 ? { c: "#352b26" } : { c: "#e0dbd0" };
      default: return { c: "#e6e1d7" };
    }
    switch (g) {
      case "HS": return { c: "#2a2320" };
      case "HD": return { c: "#352b26" };
      case "AS": return { c: "#43352c", saum: ["#6f5d50", .06] };
      case "ST": return { c: "#6b5a4d", muster: ["#463830", 2, 6], saum: ["#b3a596", .05] };
      default: return { c: M("#4b3a2f", "#5a473a", i % 4 / 4), saum: ["#8f7b69", .10] };
    }
  },
  fluegel: { schulter: [4.8, 27.6], spitze: [-21.4, -10.4], hoehe: 11, bogen: .045, schulterfedern: 1, schirm: .56, ende: .18 },
  offen: { ort: [6.4, 27, 4.2], arm: 36, hand: 15.5, hs: [27, 34.5, 36.5, 35, 30.5, 26, 23, 21.5, 20.5, 20], breite: 2.6, tiefe: 19.5, nAS: 17, winkel: [12, 84, .85], finger: 4, innen: .95, kante: .028 },
  schwanz: { ort: [-9.2, 7], dach: .5, n: 12, laengen: [20.5, 20.6, 20.5, 20.2, 19.6, 18.8], breite: 4.2, ruhe: 4, winkel: 56 },
  gleiten: { arm: 14, hand: -14, pfeil: -15, pfeilHand: 17, biegung: .05 },
  schlag: { amp: 30, hub: 9, falte: 28 },
  haltungen: { ruhe: { greift: true }, flug: { kette: [[-11.4, 26], [-7.6, 26.3, 4.3], [-2, 26.6, 6], [4.2, 27, 6.2], [10, 27.6, 5], [14.4, 28.4, 3.9], [17.5, 29]], schwanz: -3, beine: false, faecher: 34 } },
});
