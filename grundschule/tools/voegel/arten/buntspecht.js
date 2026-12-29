/* Buntspecht, Männchen. 23 cm, Spannweite 37 cm. Schwarzweiß, roter Nackenfleck, rote Unterschwanzdecken, großes weißes Schulterfeld.
   Das Modell liegt auf der Rinde (y = 0 ist der Stamm), `kipp` stellt es für die Sitzbilder an den senkrechten Stamm rechts vom Vogel */
/* Zusatz zum Motor, nur für Arten mit `steil`/`zusatz`: Ebene der Steuerfedern auch bei steil hängendem Schwanz richtig, Unterschnabel endet vor dem Haken, eigene Bauteile (Haube) */
if (!Vogel.prototype.mitZusatz) { const P = Vogel.prototype, alt = P.schwanz, neu = Function("return function " + alt.toString().replace("V.norm([Math.sin(-ne) * -1,", "V.norm([Math.sin(-ne),"))(); P.mitZusatz = true; P.schwanz = function (h, Q) { if (this.a.haken && !this.kurz) { this.kurz = 1; const U = this.ges.P.filter(v => v.e === 6); U.forEach((v, i) => { if (i >= 306) v.p = U[289 + i % 17].p; }); } const r = (this.a.steil ? neu : alt).call(this, h, Q); if (!this.a.zusatz) return r; this.a.zusatz(this, h); return { P: this.P, I: this.I, n: this.n }; }; }
art("buntspecht", {
  name: "Buntspecht", latein: "Dendrocopos major", laenge: 23, groesse: 46, nah: 5.4, stamm: 90,
  kette: [[-5.4, 1.7, .9, 1], [-3.9, 2.3, 1.75, 1.03], [-1.4, 3.1, 2.3, 1.07], [1.3, 3.9, 2.4, 1.07], [3.6, 5.0, 2.0, 1.02], [5.2, 6.0, 1.68, .98], [6.4, 6.8, 1.52, .96]],
  halsAb: 3.8, kopfAb: 5.1,
  plus: [[7.2, 6.85, 0, 1.0, .95, .85, .7]],
  schnabel: { ort: [1.04, -.04], winkel: -2, laenge: 2.7, unter: .96, form: [[0, .5, -.42, .45, -.04], [.3, .38, -.32, .36, -.03], [.7, .2, -.17, .2, 0], [.94, .08, -.06, .1, 0], [1, .03, -.02, .07, 0]], farbe: t => M("#59626a", "#363b41", t) },
  auge: { ort: [.42, .14], r: .15, farbe: "#5a2018", pupille: .4 },
  bein: { ort: [.8, 2.4, 1.3], lauf: 1.25, dicke: .17, zehe: 1.6, farbe: "#7d837c", hose: .8, hoseFarbe: "#cfc6b6", fuss: [2.2, 0], neig: 52 },
  feder: { kopf: .42, rumpf: .85 },
  farbe(p) {
    const { x, y, v, kx, ky, kopf, w, s } = p;
    if (s < .22 && v < .35) return { c: M("#b03a30", "#9c2f29", w), b: .36 };
    if (s > .60) {
      if (kx < -.72 && kx > -1.55 && ky > .05) return { c: M("#b2322b", "#9d2824", w), b: .34 };
      if (linie([[.85, -.40], [.1, -.62], [-.8, -.80], [-1.3, -.55], [-1.5, .1]], kx, ky, .15) > .5 || linie([[-.8, -.80], [-1.0, -1.5], [-.7, -2.1]], kx, ky, .19) > .5) return { c: "#1b1c20", b: .34 };
      if (kx > .62 && ky > -.05) return { c: "#c9b99c", b: .3 };
      if (ky > .36 || kx < -1.2 && v > .1) return { c: "#1a1c22", glanz: .5, b: .36 };
      if (ky > -.75) return { c: M("#e0dccf", "#d3ccbc", w), b: .36 };
    }
    if (v > .22) return { c: "#1b1d22", glanz: .5 };
    return { c: M("#d8cdb9", "#cdbfa8", w), b: .38 };
  },
  schwinge(g, i, n, seite) {
    const weiss = "#e9e6dc", schwarz = "#1c1d21";
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#56565a", muster: [weiss, 2, 5] } : g === "ST" ? { c: i > 2 ? weiss : schwarz, muster: i > 2 ? [schwarz, 2, 3] : null } : { c: weiss };
    switch (g) {
      case "HS": case "AS": return { c: (t, q) => t > .15 && Math.abs(q) > .3 && Math.sin(t * 21) > .1 ? weiss : schwarz };
      case "ST": return i < 3 ? { c: schwarz } : { c: (t) => t < .45 ? schwarz : Math.sin(t * 26) > -.2 ? "#e2d9c8" : schwarz };
      case "SF": return i > 5 && i % 6 > 1 || i % 6 > 3 ? { c: weiss } : { c: schwarz };
      case "MD": case "KD": if (n === 15 && i > 9) return { c: weiss };                          // Schulterfeld am offenen Flügel
      default: return { c: schwarz, glanz: .5 };
    }
  },
  fluegel: { schulter: [3.9, 4.9], spitze: [-7.4, 2.2], hoehe: 3.7, bogen: .03, schulterfedern: .8, schirm: .62, ende: .2 },
  offen: { ort: [3, 8, 1.7], arm: 6.4, hand: 3.9, hs: [5.4, 8.2, 10, 10.7, 10.6, 10.1, 9.4, 8.7, 8.1, 7.6, 7.3, 7.1], breite: 1.0, tiefe: 7, nAS: 10, winkel: [14, 86, .82] },
  schwanz: { ort: [-5.3, 1.8], n: 10, laengen: [8.8, 8.4, 7.4, 6.4, 5.2], breite: 1.35, ruhe: 5, winkel: 11, spitz: true, dach: .1 },
  schlag: { amp: 48, hub: 10, falte: 46 },
  haltungen: { ruhe: {}, sitz: { nick: -52 }, flug: { kette: [[-5.4, 7.4], [-3.9, 7.5, 1.7], [-1.4, 7.8, 2.2], [1.3, 8.1, 2.3], [3.8, 8.5, 1.9], [5.6, 8.9, 1.65], [6.9, 9.2]], schwanz: -8, beine: false, faecher: 18 } },
  bilder(l) {
    const S = this.haltungen.sitz, k = { gier: -14, neig: 3, kipp: this.stamm }, o = { s0: [{}, k], s1: [{ gier: -42 }, k], s2: [{ gier: 40 }, k], s3: [{ nick: -26 }, k], s4: [{ nick: -66 }, k], s6: [{ gier: -95, nick: -20 }, k], s7: [{}, { ...k, gier: 40 }], s8: [{ gier: -30 }, { ...k, gier: 68 }] };
    return [...l.map(b => o[b.id] ? { id: b.id, haltung: { ...S, ...o[b.id][0] }, blick: o[b.id][1] } : b), { id: "x0", haltung: { ...S, nick: -62 }, blick: k }, { id: "x1", haltung: { ...S, nick: -92, kette: [null, null, null, null, [3.8, 4.7], [5.4, 5.2], [6.3, 5.4]] }, blick: k }];
  },
});
