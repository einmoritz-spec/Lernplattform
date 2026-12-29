/* Mäusebussard. 54 cm, Spannweite 122 cm. Kompakt, kurzer dicker Hals, runder Kopf; im Segeln breite Flügel, kurzer runder Fächerschwanz, helles Brustband, dunkler Bugfleck */
/* Zusatz zum Motor, nur für Arten mit `steil`/`zusatz`: Ebene der Steuerfedern auch bei steil hängendem Schwanz richtig, Unterschnabel endet vor dem Haken, eigene Bauteile (Haube) */
if (!Vogel.prototype.mitZusatz) { const P = Vogel.prototype, alt = P.schwanz, neu = Function("return function " + alt.toString().replace("V.norm([Math.sin(-ne) * -1,", "V.norm([Math.sin(-ne),"))(); P.mitZusatz = true; P.schwanz = function (h, Q) { if (this.a.haken && !this.kurz) { this.kurz = 1; const U = this.ges.P.filter(v => v.e === 6); U.forEach((v, i) => { if (i >= 306) v.p = U[289 + i % 17].p; }); } const r = (this.a.steil ? neu : alt).call(this, h, Q); if (!this.a.zusatz) return r; this.a.zusatz(this, h); return { P: this.P, I: this.I, n: this.n }; }; }
art("maeusebussard", {
  name: "Mäusebussard", latein: "Buteo buteo", laenge: 54, groesse: 70, kreist: true,
  steil: true, haken: true,
  kette: [[-9.4, 6.6, 2.6, 1], [-7, 10, 5.4, 1], [-3, 15, 7.6, 1.03], [.6, 20.8, 8.0, 1.05], [3.2, 26.4, 6.9, 1.04], [5, 30.8, 5.2, 1], [6.4, 33.9, 4.1, .95]],
  halsAb: 4.2, kopfAb: 5.3,
  plus: [[8.4, 33.6, 0, 2.7, 2.5, 2.3, 1.6], [8.9, 35.6, 1.9, 1.7, .55, .8, .9]],
  schnabel: { ort: [1.06, -.10], winkel: -10, laenge: 2.7, unter: .78, form: [[0, 1.15, -.75, .95, -.3], [.3, 1.1, -.75, .82, -.36], [.6, .72, -.7, .56, -.46], [.8, .1, -.66, .36, -.66], [.93, -.6, -1.15, .17, -1.15], [1, -1.25, -1.45, .05, -1.45]], farbe: (t) => t < .36 ? "#d9b22e" : M("#6d757c", "#1b1d20", weich(.36, .75, t)) },
  auge: { ort: [.56, .17], r: .2, farbe: "#7a5228", pupille: .3 },
  bein: { ort: [-1, 10.5, 3.2], lauf: 2.4, dicke: .6, zehe: 3.6, farbe: "#d9b033", hose: 3.9, hoseFarbe: q => ({ c: M("#7d5f45", "#6a4d37", q), muster: ["#4d3626", 2, 2] }), fuss: [1.6, 0], neig: 10 },
  feder: { kopf: 1.05, rumpf: 2.7 },
  farbe(p) {
    const { x, y, v, kx, ky, kopf, w, s, r } = p;
    if (s > .78) { if (ky < -.35 && kx > .1) return { c: M("#8d7258", "#a28a6e", w), muster: ["#5b412e", 1, .2] }; return { c: M("#644733", "#7c5d45", w), muster: ["#3f2b1d", 1, .2], b: .4 }; }
    if (v > .3) return x < -7.2 && y < 11.6 ? { c: "#8a6e55", saum: ["#c0a88a", .12] } : { c: M("#553b29", "#674a35", w), saum: ["#8b6a4e", .12] };
    const h = y + 6.4 + (r - .5) * 5;
    if (h > 29) return { c: M("#5f4431", "#73543d", w), muster: ["#442e20", 1, .28], saum: ["#8a6c52", .1], b: .4 };
    if (h > 24) return { c: M("#d3c1a3", "#bca486", w), muster: ["#75543a", 4, .26], b: .42 };
    if (s < .2 && v < 0) return { c: "#d5c5aa", muster: ["#8a6a4e", 2, 1.4] };
    return { c: M("#cbb797", "#b39678", w), muster: ["#694a34", 2, 2.4], b: .42 };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") switch (g) {
      case "HS": return { c: (t) => t > (i < 5 ? .60 : .87) ? "#2b2522" : M("#efe8dc", "#d9cebd", Math.max(0, i - 4) / 5), muster: i < 5 ? null : ["#bdae9c", 2, 5] };
      case "AS": return { c: (t) => t > .87 ? "#372d27" : "#d8ccba", muster: ["#a08d79", 2, 6.5] };
      case "ST": return { c: (t) => t > .90 ? "#5b4a3c" : "#d9cab3", muster: ["#94806a", 2, 9] };
      case "UG": return n < 11 ? { c: "#33251c" } : { c: "#c3ad90", muster: ["#7b5d44", 2, 3] };
      case "UM": if (n < 11) return { c: "#3a2a20" };
      default: return { c: M("#8a694c", "#6d4f39", i % 3 / 3), saum: ["#b59676", .16] };
    }
    switch (g) {
      case "HS": return { c: (t) => t > .55 ? "#2b211b" : "#4b392c", muster: ["#33271f", 2, 6] };
      case "AS": return { c: (t) => t > .87 ? "#33261d" : "#574232", muster: ["#3a2b20", 2, 6] };
      case "ST": return { c: (t) => t > .9 ? "#4b382a" : "#7d624b", muster: ["#4b382a", 2, 10], saum: ["#a88d72", .05] };
      case "SF": return { c: M("#523827", "#61452f", i % 4 / 4), saum: ["#8e7056", .10], muster: ["#3d2a1d", 1, .12] };
      default: return { c: M("#5b412e", "#6e513b", i % 4 / 4), saum: ["#9a7c60", .10] };
    }
  },
  fluegel: { schulter: [5.4, 27], spitze: [-17, -6], hoehe: 11.8, bogen: .05, schulterfedern: 1.1, schirm: .66, ende: .22 },
  offen: { ort: [6, 27.5, 4.5], arm: 25, hand: 11.5, hs: [21, 26.5, 30, 31, 29.5, 26.5, 24, 22.5, 21.5, 21], breite: 2.6, tiefe: 22.5, nAS: 13, winkel: [14, 84, .85], finger: 5, innen: .95 },
  schwanz: { ort: [-9, 7], dach: .5, n: 12, laengen: [21, 21.2, 21.2, 20.8, 20, 19], breite: 4.6, ruhe: 5, winkel: 56 },
  gleiten: { arm: 11, hand: 5, pfeil: -5, pfeilHand: 5, biegung: .10 },
  schlag: { amp: 30, hub: 8, falte: 26 },
  haltungen: { ruhe: { greift: true }, flug: { kette: [[-10.5, 26], [-7, 26.4, 5], [-1.5, 26.8, 7.1], [4.4, 27.2, 7.3], [10, 27.8, 6], [14.2, 28.6, 4.3], [17, 29.2]], schwanz: -2, kopf: 0, beine: false, faecher: 50 } },
});
