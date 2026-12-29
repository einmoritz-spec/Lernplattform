/* Eisvogel, Männchen. 17 cm, Spannweite 25 cm. Großer Kopf, dolchlanger schwarzer Schnabel, orange Unterseite, leuchtend türkisblauer Rückenstreif, sehr kurzer Schwanz, rote Füße; x0 = Sturzflug */
/* Zusatz zum Motor, nur für Arten mit `steil`/`zusatz`: Ebene der Steuerfedern auch bei steil hängendem Schwanz richtig, Unterschnabel endet vor dem Haken, eigene Bauteile (Haube) */
if (!Vogel.prototype.mitZusatz) { const P = Vogel.prototype, alt = P.schwanz, neu = Function("return function " + alt.toString().replace("V.norm([Math.sin(-ne) * -1,", "V.norm([Math.sin(-ne),"))(); P.mitZusatz = true; P.schwanz = function (h, Q) { if (this.a.haken && !this.kurz) { this.kurz = 1; const U = this.ges.P.filter(v => v.e === 6); U.forEach((v, i) => { if (i >= 306) v.p = U[289 + i % 17].p; }); } const r = (this.a.steil ? neu : alt).call(this, h, Q); if (!this.a.zusatz) return r; this.a.zusatz(this, h); return { P: this.P, I: this.I, n: this.n }; }; }
art("eisvogel", {
  name: "Eisvogel", latein: "Alcedo atthis", laenge: 17, groesse: 42, nah: 6, steil: true,
  kette: [[-2.9, 0.75, .85, 1], [-2.2, 1.85, 1.65, 1], [-1.1, 3.45, 2.1, 1.02], [0, 5.15, 2.15, 1.03], [.9, 6.65, 1.9, 1.0], [1.5, 7.85, 1.78, .98], [2.1, 8.65, 1.72, .94]],
  halsAb: 4.1, kopfAb: 5.1,
  plus: [[3.2, 8.55, 0, 1.25, 1.0, .85, .7]],
  schnabel: { ort: [1.18, -.12], winkel: -4, laenge: 3.9, unter: .97, form: [[0, .52, -.46, .44, -.04], [.25, .42, -.38, .36, -.03], [.6, .26, -.24, .22, -.01], [.9, .09, -.09, .09, 0], [1, .02, -.02, .03, 0]], farbe: (t, h, z, ob) => ob ? "#23262b" : M("#5a3a2e", "#26272b", weich(0, .35, t)) },
  auge: { ort: [.60, .10], r: .15, farbe: "#22150e", pupille: .5 },
  bein: { ort: [-.6, 1.45, .8], lauf: .7, dicke: .15, zehe: 1.2, farbe: "#c8452e", hose: .7, hoseFarbe: "#b8693a", fuss: [.1, 0], neig: 6 },
  feder: { kopf: .42, rumpf: .8 },
  farbe(p) {
    const { x, y, v, kx, ky, kz, w, s } = p;
    if (s > .68 && ky > -1.45) {
      if (kx > .9 && ky > -.1 && kz < .55 && ky < .42) return { c: "#b9703e", b: .32 };
      if (linie([[1.5, .02], [.95, .06], [.62, .10]], kx, ky, .13) > .5) return { c: "#1f2c38", b: .3 };
      if (oval(-.32, -.10, .74, .30, kx, ky) > .5) return { c: M("#c0713a", "#ad6030", w), b: .32 };
      if (oval(-1.32, -.42, .42, .42, kx, ky) > .5) return { c: "#e8e4da", b: .34 };
      if (linie([[1.35, -.30], [.5, -.46], [-.35, -.62], [-1.05, -.98]], kx, ky, .19) > .5) return { c: "#1b5f78", muster: ["#48a5bd", 3, .76], b: .36 };
      if (ky < -.40 && ky > -1.0) return kx > -.7 ? { c: "#e6e0d3", b: .34 } : { c: "#1f6f8c", b: .36 };
      if (ky > .02) return { c: "#18475c", muster: ["#48a5bd", 3, .78], b: .44, l: .85 };
    }
    if (v > .50 && s < .74) return { c: M("#2fb0dd", "#53c4e8", w), glanz: 1.1, b: .4 };
    if (v > .06) return { c: "#185869", glanz: .4 };
    return { c: M("#b3713f", "#a26235", w), b: .36 };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#8b8580" } : g === "ST" ? { c: "#4b5058" } : { c: "#c07a45" };
    switch (g) {
      case "HS": return { c: (t, q) => q < -.3 ? "#1f7f94" : "#2a3a44" };
      case "AS": return { c: (t, q) => q < 0 ? "#1b6b7e" : "#26444f" };
      case "ST": return { c: "#1c62a8", glanz: .6 };
      case "TF": return { c: "#195f72" };
      case "SF": return { c: M("#175568", "#1b6679", i % 4 / 4), glanz: .4 };
      default: return { c: M("#175668", "#1b687b", i % 4 / 4), muster: i % 2 ? ["#4fb0c6", 4, .09] : null, glanz: .4 };
    }
  },
  fluegel: { schulter: [1.2, 6.75], spitze: [-4.2, -.15], hoehe: 3.2, bogen: .015, schulterfedern: 1, schirm: .74, ende: .2 },
  offen: { ort: [1.6, 7.2, 1.5], arm: 4, hand: 2.2, hs: [5, 6, 6.4, 6.3, 6, 5.7, 5.3, 5, 4.7, 4.5, 4.3, 4.1, 4], breite: .62, tiefe: 3.9, nAS: 10, winkel: [12, 86, .8] },
  schwanz: { ort: [-2.8, 0.95], dach: .4, n: 12, laengen: [3.7, 3.7, 3.6, 3.5, 3.4, 3.2], breite: .9, ruhe: 6, winkel: 56 },
  schlag: { amp: 52, hub: 10, falte: 34 },
  haltungen: { ruhe: {}, flug: { kette: [[-4, 6.8], [-2.9, 6.9, 1.45], [-1, 7.1, 1.85], [1.1, 7.2, 1.9], [3, 7.4, 1.75], [4.4, 7.6, 1.7], [5.4, 7.7]], schwanz: 0, beine: false, faecher: 18 } },
  bilder(l) { return [...l, { id: "x0", haltung: { kette: this.haltungen.flug.kette, beine: false, schwanz: 0, faecher: 3 }, blick: { gier: -16, neig: 4, kipp: -76, mitte: [1, -2.5] } }]; },
});
