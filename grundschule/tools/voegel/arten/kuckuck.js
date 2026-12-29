/* Kuckuck, Männchen. 33 cm, Spannweite 58 cm. Taubengrau, Bauch quer gebändert, gelbes Auge, langer Schwanz mit weißen Tupfen; sitzt waagerecht mit hängenden Flügeln, fliegt falkenartig */
/* Zusatz zum Motor, nur für Arten mit `steil`/`zusatz`: Ebene der Steuerfedern auch bei steil hängendem Schwanz richtig, Unterschnabel endet vor dem Haken, eigene Bauteile (Haube) */
if (!Vogel.prototype.mitZusatz) { const P = Vogel.prototype, alt = P.schwanz, neu = Function("return function " + alt.toString().replace("V.norm([Math.sin(-ne) * -1,", "V.norm([Math.sin(-ne),"))(); P.mitZusatz = true; P.schwanz = function (h, Q) { if (this.a.haken && !this.kurz) { this.kurz = 1; const U = this.ges.P.filter(v => v.e === 6); U.forEach((v, i) => { if (i >= 306) v.p = U[289 + i % 17].p; }); } const r = (this.a.steil ? neu : alt).call(this, h, Q); if (!this.a.zusatz) return r; this.a.zusatz(this, h); return { P: this.P, I: this.I, n: this.n }; }; }
art("kuckuck", {
  name: "Kuckuck", latein: "Cuculus canorus", laenge: 33, groesse: 54, singt: true, schau: 1.45, steil: true,
  kette: [[-7, 4.6, 1.3, 1], [-5.2, 5.1, 2.4, 1], [-2.2, 5.9, 3.1, 1.02], [1, 7, 3.1, 1.02], [3.6, 8.7, 2.4, 1], [5.2, 10.4, 1.85, .98], [6.2, 11.4, 1.68, .95]],
  halsAb: 3.9, kopfAb: 5.1,
  plus: [[7.1, 11.35, 0, 1.1, .95, .9, .7]],
  schnabel: { ort: [1.08, -.10], winkel: -5, laenge: 2.2, unter: .95, bogen: -.10, form: [[0, .42, -.36, .42, -.06], [.3, .36, -.3, .34, -.05], [.7, .22, -.16, .18, -.02], [1, .02, -.03, .04, -.01]], farbe: (t, h, z, ob) => M(ob ? "#5c5a48" : "#c9ae4a", "#26282b", weich(.1, .6, t)) },
  auge: { ort: [.42, .16], r: .19, farbe: "#d9a62a", ring: "#d9b23c", pupille: .27 },
  bein: { ort: [-.4, 4.2, 1.2], lauf: 1.5, dicke: .2, zehe: 1.8, farbe: "#cf9134", hose: 1.15, hoseFarbe: { c: "#d6d2c8", muster: ["#7b7c7d", 2, 2] }, fuss: [.6, 0], neig: 14 },
  feder: { kopf: .5, rumpf: 1.1 },
  farbe(p) {
    const { x, y, v, kx, ky, w, s } = p;
    if (v > .2 && s < .6) return { c: M("#636a73", "#595f68", w), b: .36 };
    if (v > .2 || s > .63 - .08 * v) return { c: M("#858c94", "#788089", w * .8 + (v > .4 ? .2 : 0)), b: .36 };
    if (s < .16) return { c: "#dcd8cc", muster: ["#8a8a88", 2, 1.2] };
    return { c: "#dad7ce", muster: ["#4b4f54", 2, 2], b: .5, l: .95 };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") switch (g) {
      case "HS": return { c: t => t > .8 ? "#7f8287" : "#9ea1a4", muster: ["#e3e1da", 2, 7] };
      case "AS": return { c: "#a3a5a7", muster: ["#d6d4cd", 2, 5] };
      case "ST": return { c: (t, q) => t > .95 || Math.abs(q) < .24 && Math.sin(t * 34) > .4 ? "#eeece6" : "#5c6168" };
      default: return { c: "#d8d5cc", muster: ["#7f8488", 2, 2.4] };
    }
    switch (g) {
      case "HS": return { c: "#454a51" };
      case "HD": return { c: "#5f656d" };
      case "AS": return { c: "#50565e" };
      case "ST": return { c: (t, q) => t > .95 ? "#eeece6" : Math.abs(q) < .16 && Math.sin(t * 34) > .6 ? "#e2e0da" : M("#50565e", "#33373d", weich(.4, .9, t)) };
      default: return { c: M("#626972", "#575e67", i % 4 / 4), saum: ["#727983", .06] };
    }
  },
  fluegel: { schulter: [3.4, 8.7], spitze: [-14.8, 2.5], hoehe: 3.9, bogen: .02, schulterfedern: 1, schirm: .56, ende: .14 },
  offen: { ort: [4, 11.2, 1.9], arm: 8.6, hand: 5.6, hs: [12.6, 15.6, 16.8, 16.6, 15.8, 14.8, 13.7, 12.6, 11.6, 10.7, 10, 9.4, 9], breite: 1.35, tiefe: 8.8, nAS: 10, winkel: [6, 84, .8], innen: .95 },
  schwanz: { ort: [-6.8, 4.8], dach: .4, n: 10, laengen: [17, 16.8, 16.2, 15, 13], breite: 2.5, ruhe: 4, winkel: 4 },
  gleiten: { arm: 2, hand: -6, pfeil: -4, pfeilHand: 14, biegung: .04 },
  schlag: { amp: 32, hub: -6, falte: 26 },
  haltungen: { ruhe: { greift: true }, singen: { nick: 6, schnabel: 14, schwanz: -10, faecher: 16 }, flug: { kette: [[-7, 10.6], [-5.2, 10.8, 2.2], [-2.2, 11, 2.8], [1.2, 11.3, 2.8], [4.2, 11.7, 2.3], [6.4, 12.1, 1.8], [7.8, 12.4]], schwanz: 0, beine: false, faecher: 12 } },
  bilder: l => l.map(b => /^s/.test(b.id) ? { ...b, blick: { ...b.blick, mitte: [-6, 0] } } : b),   // langer Schwanz: Ausschnitt nachführen
});
