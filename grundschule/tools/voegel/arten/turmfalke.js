/* Turmfalke, Männchen. 34 cm, Spannweite 75 cm. Grauer Kopf, ziegelroter gefleckter Rücken, langer grauer Schwanz mit schwarzer Endbinde, spitze Flügel; rüttelt (r0 bis r5) */
/* Zusatz zum Motor, nur für Arten mit `steil`/`zusatz`: Ebene der Steuerfedern auch bei steil hängendem Schwanz richtig, Unterschnabel endet vor dem Haken, eigene Bauteile (Haube) */
if (!Vogel.prototype.mitZusatz) { const P = Vogel.prototype, alt = P.schwanz, neu = Function("return function " + alt.toString().replace("V.norm([Math.sin(-ne) * -1,", "V.norm([Math.sin(-ne),"))(); P.mitZusatz = true; P.schwanz = function (h, Q) { if (this.a.haken && !this.kurz) { this.kurz = 1; const U = this.ges.P.filter(v => v.e === 6); U.forEach((v, i) => { if (i >= 306) v.p = U[289 + i % 17].p; }); } const r = (this.a.steil ? neu : alt).call(this, h, Q); if (!this.a.zusatz) return r; this.a.zusatz(this, h); return { P: this.P, I: this.I, n: this.n }; }; }
art("turmfalke", {
  name: "Turmfalke", latein: "Falco tinnunculus", laenge: 34, groesse: 56, kreist: true,
  steil: true, haken: true,
  kette: [[-4.3, 3.4, 1.2, 1], [-3.1, 5.4, 2.8, 1], [-1.3, 8.2, 3.5, 1.04], [.3, 11.1, 3.55, 1.05], [1.4, 13.6, 2.95, 1.04], [2.1, 15.4, 2.2, 1], [2.7, 16.7, 1.95, .95]],
  halsAb: 4.2, kopfAb: 5.2,
  plus: [[3.4, 16.6, 0, 1.35, 1.25, 1.15, .8]],
  schnabel: { ort: [.98, -.16], winkel: -14, laenge: 1.25, unter: .78, form: [[0, .56, -.4, .48, -.16], [.3, .52, -.4, .42, -.2], [.6, .3, -.36, .28, -.25], [.8, .02, -.34, .17, -.34], [.93, -.32, -.58, .09, -.58], [1, -.62, -.72, .03, -.72]], farbe: (t) => t < .3 ? "#dcb52f" : M("#7f8d99", "#23272b", weich(.35, .8, t)) },
  auge: { ort: [.50, .12], r: .235, farbe: "#22130b", ring: "#d9b432", pupille: .62 },
  bein: { ort: [-.6, 5.4, 1.35], lauf: 1.5, dicke: .28, zehe: 1.9, farbe: "#dcb233", hose: 1.7, hoseFarbe: "#cfa878", fuss: [.7, 0], neig: 10 },
  feder: { kopf: .55, rumpf: 1.2 },
  farbe(p) {
    const { x, y, v, kx, ky, w, s } = p;
    if (s > .76 || kx > -1.6 && ky > -1.25 && v > -.2) {
      if (linie([[.62, .0], [.55, -.6], [.42, -1.15]], kx, ky, .17) > .5) return { c: "#3e4349", b: .36 };
      if (ky < -.28 && kx > -.45 && s > .72) return { c: M("#cfc4b2", "#c2b5a0", w), b: .36 };
      return { c: M("#81878d", "#71777e", w), muster: ["#444b54", 1, .10], b: .34 };
    }
    if (v > .32) return s < .24 ? { c: "#828b94" } : { c: M("#87583f", "#794a35", w), muster: w > .45 ? ["#231914", 4, .15] : null };
    if (s < .22) return { c: "#dcc7a4" };
    return { c: M("#d9b98d", "#ceaa7b", w), muster: ["#3b2a20", y > 7.8 ? 1 : 4, y > 7.8 ? .2 : .13], b: .36 };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") switch (g) {
      case "HS": return { c: t => t > (i < 6 ? .84 : .93) ? "#8f867d" : "#e6dfd3", muster: ["#aba197", 2, 7] };
      case "AS": return { c: t => t > .9 ? "#968d84" : "#e6dfd3", muster: ["#aea59b", 2, 5] };
      case "ST": return { c: t => t > .955 ? "#f0ece2" : t > .82 ? "#1d1b1b" : "#c3c8cb" };
      default: return { c: "#eadcc4", muster: ["#77675a", 4, .13] };
    }
    switch (g) {
      case "HS": return { c: "#2d2724" };
      case "HD": return { c: "#332b27" };
      case "AS": return { c: t => t > .93 ? "#8c7566" : "#3a302b" };
      case "ST": return { c: t => t > .955 ? "#efece4" : t > .82 ? "#17171a" : "#848d96" };
      case "TF": case "GD": return { c: M("#85543c", "#774833", i % 3 / 3), muster: ["#211713", 5, .62] };
      default: return { c: M("#87583f", "#794a35", i % 4 / 4), muster: g === "KD" ? (i % 3 ? null : ["#241915", 4, .10]) : ["#211713", 4, .15] };
    }
  },
  fluegel: { schulter: [1.9, 13.8], spitze: [-9.9, -5.8], hoehe: 5.2, bogen: .035, schulterfedern: 1.1, schirm: .56, ende: .14 },
  offen: { ort: [2.6, 13.4, 1.9], arm: 11.4, hand: 7.4, hs: [18.8, 20, 20, 19.5, 18.7, 17.8, 16.9, 16, 15.1, 14.3, 13.5, 12.8, 12.2, 11.6, 11.1, 10.8], breite: 1.7, tiefe: 10.4, nAS: 11, winkel: [5, 84, .78], innen: .95 },
  schwanz: { ort: [-4.1, 3.7], dach: .5, n: 12, laengen: [17.2, 17, 16.6, 16, 15.2, 14.2], breite: 2.4, ruhe: 3, winkel: 60 },
  gleiten: { arm: 5, hand: -3, pfeil: -4, pfeilHand: 12, biegung: .05 },
  schlag: { amp: 38, hub: 6, falte: 32 },
  haltungen: { ruhe: { greift: true }, flug: { kette: [[-5, 13], [-3.3, 13.1, 2.2], [-.5, 13.3, 2.95], [2.6, 13.5, 3], [5.4, 13.9, 2.5], [7.5, 14.3, 2.05], [9, 14.6]], schwanz: -1, beine: false, faecher: 30 } },
  bilder(l) {
    const F = this.haltungen.flug, k = { gier: -14, neig: -5, kipp: 32, mitte: [-4, 2.5] }; l = l.map(b => /^s/.test(b.id) ? { ...b, blick: { ...b.blick, mitte: [-3, -5.5] } } : b);
    for (let i = 0; i < 6; i++) { const w = i / 6 * 2 * Math.PI, ab = Math.sin(w); l.push({ id: "r" + i, haltung: { ...F, nick: -34, faecher: 62, schwanz: 16, fluegel: { arm: 18 + 13 * Math.cos(w), hand: -6 - 16 * ab, pfeil: -12, pfeilHand: 8 - 6 * ab, dreh: -ab * 12, biegung: ab * .08 } }, blick: k }); }
    return l;
  },
});
