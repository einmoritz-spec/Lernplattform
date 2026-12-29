/* Sperber, Männchen. 32 cm, Spannweite 62 cm. Schiefergrau, Unterseite rostrot gebändert, gelbes Auge, dünne lange gelbe Beine, kurze runde Flügel, langer gebänderter Schwanz */
/* Zusatz zum Motor, nur für Arten mit `steil`/`zusatz`: Ebene der Steuerfedern auch bei steil hängendem Schwanz richtig, Unterschnabel endet vor dem Haken, eigene Bauteile (Haube) */
if (!Vogel.prototype.mitZusatz) { const P = Vogel.prototype, alt = P.schwanz, neu = Function("return function " + alt.toString().replace("V.norm([Math.sin(-ne) * -1,", "V.norm([Math.sin(-ne),"))(); P.mitZusatz = true; P.schwanz = function (h, Q) { if (this.a.haken && !this.kurz) { this.kurz = 1; const U = this.ges.P.filter(v => v.e === 6); U.forEach((v, i) => { if (i >= 306) v.p = U[289 + i % 17].p; }); } const r = (this.a.steil ? neu : alt).call(this, h, Q); if (!this.a.zusatz) return r; this.a.zusatz(this, h); return { P: this.P, I: this.I, n: this.n }; }; }
art("sperber", {
  name: "Sperber", latein: "Accipiter nisus", laenge: 32, groesse: 52, steil: true, haken: true,
  kette: [[-4, 5, 1.15, 1], [-3, 6.9, 2.2, 1], [-1.3, 9.6, 2.95, 1.02], [.2, 12.5, 3.05, 1.04], [1.2, 15, 2.5, 1.02], [1.9, 16.8, 1.85, 1], [2.5, 18.1, 1.62, .95]],
  halsAb: 4.2, kopfAb: 5.2,
  plus: [[3.2, 18, 0, 1.15, 1.0, .95, .7], [3.4, 18.75, .75, .7, .2, .3, .4]],
  schnabel: { ort: [1.06, -.12], winkel: -14, laenge: 1.15, unter: .78, form: [[0, .5, -.36, .4, -.14], [.3, .47, -.36, .36, -.18], [.6, .26, -.33, .24, -.23], [.8, 0, -.32, .15, -.32], [.93, -.3, -.54, .08, -.54], [1, -.58, -.68, .03, -.68]], farbe: t => t < .3 ? "#d3bb52" : M("#6d7a85", "#1f2226", weich(.35, .75, t)) },
  auge: { ort: [.56, .14], r: .235, farbe: "#e39a22", pupille: .29 },
  bein: { ort: [-.6, 7.4, 1.25], lauf: 3.6, dicke: .19, zehe: 2.1, farbe: "#dcb43a", hose: 1.45, hoseFarbe: q => ({ c: "#d8b391", muster: ["#a9653f", 2, 2] }), fuss: [.6, 0], neig: 9 },
  feder: { kopf: .48, rumpf: 1.15 },
  farbe(p) {
    const { x, y, v, kx, ky, w, s } = p;
    if (s > .72 && ky > -.95) {
      if (oval(-.05, -.42, .85, .42, kx, ky) > .5) return { c: M("#a37457", "#936349", w), b: .34 };
      if (ky < -.45 && kx > -.4) return { c: "#dcbfa3", muster: ["#ad6b45", 1, .2], b: .34 };
      return { c: M("#626a72", "#565e67", w), b: .36 };
    }
    if (v > (s > .6 ? -.1 : .26)) return { c: M("#5d656e", "#51595f", w), saum: ["#71808c", .08] };
    if (s < .2) return { c: "#e4ddd0" };
    return { c: "#e0d3c2", muster: [y < 9 ? "#a07257" : "#a2684a", 2, 2.6], b: .46, l: .95 };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") switch (g) {
      case "HS": return { c: t => t > .92 ? "#6c6864" : "#dcd8ce", muster: ["#97918a", 2, 6] };
      case "AS": return { c: "#dbd6cb", muster: ["#8b857e", 2, 5] };
      case "ST": return { c: t => t > .96 ? "#efece5" : t > .84 ? "#5b5a58" : "#cfcdc6", muster: ["#7a7873", 2, 4.4] };
      default: return { c: "#e2d6c6", muster: ["#b07a57", 2, 2.4] };
    }
    switch (g) {
      case "HS": return { c: "#4b545d", muster: ["#373e46", 2, 6] };
      case "HD": return { c: "#48515b" };
      case "AS": return { c: "#56626d", muster: ["#434d57", 2, 5] };
      case "ST": return { c: t => t > .97 ? "#d9d8d3" : t > .85 ? "#33383f" : "#6d7780", muster: ["#434a52", 2, 4.4] };
      default: return { c: M("#5d656e", "#51595f", i % 4 / 4), saum: ["#74828e", .08] };
    }
  },
  fluegel: { schulter: [1.7, 15.2], spitze: [-7.2, .2], hoehe: 5, bogen: .045, schulterfedern: 1.1, schirm: .7, ende: .2 },
  offen: { ort: [2.6, 13.4, 1.8], arm: 11.4, hand: 5.4, hs: [11.5, 14, 15.8, 16.9, 17.4, 17.2, 16.4, 15.2, 14, 13, 12.2, 11.6, 11.1, 10.8], breite: 1.45, tiefe: 10.6, nAS: 10, winkel: [14, 84, .82], innen: .95 },
  schwanz: { ort: [-3.8, 5.3], dach: .5, n: 12, laengen: [15.6, 15.6, 15.5, 15.4, 15.2, 14.9], breite: 2.3, ruhe: 3, winkel: 62 },
  gleiten: { arm: 5, hand: -3, pfeil: -4, pfeilHand: 9, biegung: .05 },
  schlag: { amp: 42, hub: 8, falte: 34 },
  haltungen: { ruhe: { greift: true }, flug: { kette: [[-4.8, 13], [-3.2, 13.1, 2], [-.6, 13.3, 2.7], [2.4, 13.5, 2.75], [5.1, 13.8, 2.25], [7, 14.1, 1.75], [8.4, 14.3]], schwanz: -1, beine: false, faecher: 20 } },
  bilder: l => l.map(b => /^s/.test(b.id) ? { ...b, blick: { ...b.blick, mitte: [-2.5, -5.5] } } : b),   // langer Schwanz: Ausschnitt nachführen
});
