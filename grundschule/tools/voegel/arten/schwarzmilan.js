/* Schwarzmilan. 56 cm, Spannweite 145 cm. Dunkelbraun, Schwanz nur flach gekerbt, sechs Finger, Handfeld matt, grauer Kopf mit dunkler Maske */
/* Zusatz zum Motor, nur für Arten mit `steil`/`zusatz`: Ebene der Steuerfedern auch bei steil hängendem Schwanz richtig, Unterschnabel endet vor dem Haken, eigene Bauteile (Haube) */
if (!Vogel.prototype.mitZusatz) { const P = Vogel.prototype, alt = P.schwanz, neu = Function("return function " + alt.toString().replace("V.norm([Math.sin(-ne) * -1,", "V.norm([Math.sin(-ne),"))(); P.mitZusatz = true; P.schwanz = function (h, Q) { if (this.a.haken && !this.kurz) { this.kurz = 1; const U = this.ges.P.filter(v => v.e === 6); U.forEach((v, i) => { if (i >= 306) v.p = U[289 + i % 17].p; }); } const r = (this.a.steil ? neu : alt).call(this, h, Q); if (!this.a.zusatz) return r; this.a.zusatz(this, h); return { P: this.P, I: this.I, n: this.n }; }; }
art("schwarzmilan", {
  name: "Schwarzmilan", latein: "Milvus migrans", laenge: 56, groesse: 72, kreist: true,
  steil: true, haken: true,
  kette: [[-9.6, 6.5, 2.4, 1], [-7.1, 9.8, 4.8, 1], [-3.2, 15, 6.6, 1.02], [.4, 20.8, 7, 1.03], [3.1, 26.2, 6, 1.02], [5, 30.6, 4.5, 1], [6.5, 33.8, 3.7, .92]],
  halsAb: 4.2, kopfAb: 5.3,
  plus: [[8.6, 33.5, 0, 2.6, 2.3, 2.0, 1.6], [8.9, 35.3, 1.6, 1.6, .5, .7, .9]],
  schnabel: { ort: [1.16, -.08], winkel: -8, laenge: 2.8, unter: .78, form: [[0, 1.0, -.72, .85, -.3], [.3, .98, -.72, .75, -.36], [.6, .66, -.68, .5, -.46], [.8, .08, -.64, .32, -.64], [.93, -.58, -1.1, .16, -1.1], [1, -1.3, -1.45, .05, -1.45]], farbe: (t) => t < .34 ? "#cfae3e" : M("#4a4743", "#161515", weich(.34, .6, t)) },
  auge: { ort: [.60, .16], r: .19, farbe: "#8d6a45", pupille: .3 },
  bein: { ort: [-1.4, 10, 2.9], lauf: 2.2, dicke: .55, zehe: 3.4, farbe: "#d4ab36", hose: 3.4, hoseFarbe: q => ({ c: M("#604836", "#523c2d", q), muster: ["#33221a", 1, .14] }), fuss: [1, 0], neig: 10 },
  feder: { kopf: 1.1, rumpf: 2.6 },
  farbe(p) {
    const { x, y, v, kx, ky, w, s } = p;
    if (s > .76) return oval(.35, .02, .85, .42, kx, ky) > .5 ? { c: "#54463c", b: .34 } : { c: M("#867a6d", "#74685c", w), muster: ["#4a3b31", 1, .18], b: .33 };
    if (v > .3) return { c: M("#453327", "#553f31", w), saum: ["#7e6350", .12] };
    if (s > .6) return { c: M("#6d5646", "#5f4938", w), muster: ["#32251c", 1, .2], b: .35 };
    return { c: M("#54402f", "#604836", w), muster: ["#2f211a", 1, .15], b: .36 };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") switch (g) {
      case "HS": return i < 6 ? { c: t => t > .46 ? "#241f1d" : "#978b7f", muster: ["#6d6158", 2, 5] } : { c: t => t > .87 ? "#332b27" : M("#8b7f74", "#62574f", (i - 6) / 4), muster: ["#5b5049", 2, 4] };
      case "AS": return { c: t => t > .9 ? "#2a2320" : "#5b4f47", muster: ["#463b35", 2, 6] };
      case "ST": return { c: "#93806e", muster: ["#6a594c", 2, 9] };
      case "UG": return { c: "#3d302a", saum: ["#6b594d", .10] };
      default: return { c: M("#523d30", "#3e2d24", i % 3 / 3), saum: ["#7b5d4a", .12] };
    }
    switch (g) {
      case "HS": return { c: "#231d1b" };
      case "AS": return { c: "#392c25", muster: ["#2b211d", 2, 6] };
      case "ST": return { c: "#61493a", muster: ["#4a372c", 2, 9], saum: ["#7e6350", .05] };
      case "HD": return { c: "#2c2320" };
      case "GD": return { c: "#46352a", saum: ["#6e5646", .1] };
      case "SF": return { c: M("#453327", "#533d2f", i % 4 / 4), saum: ["#77604e", .1] };
      default: return { c: M("#7d624d", "#67503f", i % 4 / 4), saum: ["#9c8069", .12] };
    }
  },
  fluegel: { schulter: [5, 26.8], spitze: [-19.4, -10.6], hoehe: 11.2, bogen: .045, schulterfedern: 1, schirm: .62, ende: .2 },
  offen: { ort: [6, 27, 4.2], arm: 30, hand: 14, hs: [25, 31.5, 35, 36, 34.5, 31, 26, 23.5, 22, 21], breite: 2.7, tiefe: 21, nAS: 15, winkel: [16, 84, .85], finger: 6, innen: .95 },
  schwanz: { ort: [-9.2, 7], dach: .5, n: 12, laengen: [23.5, 23.8, 24.2, 24.9, 25.8, 26.8], breite: 4.6, ruhe: 3.4, winkel: 56 },
  gleiten: { arm: 5, hand: -3, pfeil: -7, pfeilHand: 10, biegung: .08 },
  schlag: { amp: 30, hub: 8, falte: 28 },
  haltungen: { ruhe: { greift: true }, flug: { kette: [[-11.4, 26], [-7.6, 26.3, 4.3], [-2, 26.6, 6], [4.2, 27, 6.2], [10, 27.6, 5.1], [14.4, 28.4, 3.9], [17.5, 29]], schwanz: -3, beine: false, faecher: 30 } },
  bilder: l => l.map(b => /^s/.test(b.id) ? { ...b, blick: { ...b.blick, mitte: [-4, -7] } } : b),   // langer Schwanz: Ausschnitt nachführen
});
