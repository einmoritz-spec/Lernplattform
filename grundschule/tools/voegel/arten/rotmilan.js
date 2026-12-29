/* Rotmilan. 63 cm, Spannweite 160 cm. Schlank, langer tief gegabelter rostroter Schwanz, heller gestrichelter Kopf, Flügel im Bug gewinkelt, weißes Handfeld */
/* Zusatz zum Motor, nur für Arten mit `steil`/`zusatz`: Ebene der Steuerfedern auch bei steil hängendem Schwanz richtig, Unterschnabel endet vor dem Haken, eigene Bauteile (Haube) */
if (!Vogel.prototype.mitZusatz) { const P = Vogel.prototype, alt = P.schwanz, neu = Function("return function " + alt.toString().replace("V.norm([Math.sin(-ne) * -1,", "V.norm([Math.sin(-ne),"))(); P.mitZusatz = true; P.schwanz = function (h, Q) { if (this.a.haken && !this.kurz) { this.kurz = 1; const U = this.ges.P.filter(v => v.e === 6); U.forEach((v, i) => { if (i >= 306) v.p = U[289 + i % 17].p; }); } const r = (this.a.steil ? neu : alt).call(this, h, Q); if (!this.a.zusatz) return r; this.a.zusatz(this, h); return { P: this.P, I: this.I, n: this.n }; }; }
/* Feine Farbgrenzen am Kopf: die Zeichnung wird an jeder Stelle der Feder abgefragt statt einmal je Feder */
Vogel.fein ??= (a, p, f, ab = .55) => { const g0 = f(p), g = g0.c ? g0 : { c: g0 }; if (p.s < ab) return g; const K = a.kette, n = K.length - 1, i = Math.min(n - 1, Math.floor(p.s * n)), dx = K[i][0] - K[i + 1][0], dy = K[i][1] - K[i + 1][1], L = Math.hypot(dx, dy), l = a.feder.kopf, le = l * (g.l || 1), br = le * (g.b || .46) * p.n[2]; return { ...g, c: (t, q) => { const haut = t === .6 && !q, e = haut ? 0 : le * (t - .25) - l * .42, m = haut ? 0 : q * br, x = p.x + (dx * e - dy * m) / L, y = p.y + (dy * e + dx * m) / L, r = f({ ...p, x, y, kx: (x - K[n][0]) / K[n][2], ky: (y - K[n][1]) / K[n][2] }); let c = r.c ?? r; if (typeof c === "function") c = c(t, q); return haut ? V.mul(F(c), 1.12) : F(c); } }; };
art("rotmilan", {
  name: "Rotmilan", latein: "Milvus milvus", laenge: 63, groesse: 76, kreist: true,
  steil: true, haken: true,
  kette: [[-10, 6.5, 2.4, 1], [-7.4, 10, 4.7, 1], [-3.4, 15.4, 6.5, 1.02], [.4, 21.4, 6.9, 1.03], [3.2, 27, 5.9, 1.02], [5.2, 31.6, 4.5, 1], [6.8, 34.8, 3.7, .92]],
  halsAb: 4.2, kopfAb: 5.3,
  plus: [[8.9, 34.5, 0, 2.6, 2.3, 2.0, 1.6], [9.2, 36.3, 1.6, 1.6, .5, .7, .9]],
  schnabel: { ort: [1.16, -.08], winkel: -8, laenge: 3.0, unter: .78, form: [[0, 1.05, -.72, .85, -.3], [.3, 1.02, -.72, .75, -.36], [.6, .7, -.68, .5, -.46], [.8, .1, -.64, .32, -.64], [.93, -.6, -1.15, .16, -1.15], [1, -1.35, -1.5, .05, -1.5]], farbe: (t) => t < .42 ? "#dcb438" : M("#8a7a4a", "#1f1d1c", weich(.42, .7, t)) },
  auge: { ort: [.60, .16], r: .19, farbe: "#d6c27a", pupille: .27 },
  bein: { ort: [-1.4, 10, 2.9], lauf: 2.2, dicke: .55, zehe: 3.4, farbe: "#dcb438", hose: 3.4, hoseFarbe: q => ({ c: M("#8a5338", "#79472f", q), muster: ["#4d2a18", 1, .14] }), fuss: [1, 0], neig: 10 },
  feder: { kopf: 1.15, rumpf: 2.6 },
  farbe(p) { return Vogel.fein(this, p, p => {
    const { x, y, v, kx, ky, w, s } = p;
    if (s > .74) return { c: M("#b3ab9d", "#988f82", w * .7 + .3 * weich(.8, .74, s)), muster: ["#3f3832", 1, .15], b: .32, l: 1.05 };
    if (v > .3) return s < .22 ? { c: "#9a5c3b", muster: ["#5b3420", 1, .18] } : { c: M("#5a3f2f", "#6f4a34", w), saum: ["#b27a50", .16] };
    if (s > .62) return { c: M("#927562", "#86604a", w), muster: ["#46301f", 1, .2], b: .34 };
    return { c: M("#8e563a", "#7d4a30", w), muster: ["#41261a", 1, y > 14 ? .19 : .11], b: .36 };
  }, .7); },
  schwinge(g, i, n, seite) {
    if (seite === "u") switch (g) {
      case "HS": return i < 5 ? { c: t => t > .5 ? "#211d1c" : "#efeae0" } : { c: t => t > .85 ? "#3b322d" : M("#e2dacc", "#8d8278", (i - 5) / 5), muster: ["#8a7e74", 2, 4] };
      case "AS": return { c: t => t > .9 ? "#2f2825" : M("#6d625b", "#5a504a", i / n), muster: ["#3a322e", 2, 6] };
      case "ST": return { c: t => i === 5 && t > .8 ? "#5d3a28" : M("#97644a", "#8a573e", i / 5), muster: ["#784a36", 2, 7] };
      case "UG": return n < 11 ? { c: t => t > .8 ? "#8d837a" : "#2b2421" } : { c: "#4a3e37", saum: ["#8a786a", .12] };
      default: return { c: M("#83502f", "#5f3a27", i % 3 / 3), muster: ["#38211a", 1, .3] };
    }
    switch (g) {
      case "HS": return { c: t => t > .4 ? "#1f1b1a" : "#4a3f39", muster: ["#2a2422", 2, 5] };
      case "AS": return { c: "#3b302a", muster: ["#292120", 2, 6] };
      case "ST": return { c: t => i === 5 && t > .75 ? "#5d3524" : M("#7f4a34", "#733f2b", i / 5), saum: ["#97624a", .06] };
      case "GD": return { c: "#4f3a2e", saum: ["#a9805f", .1] };
      case "HD": return { c: "#2c2523" };
      case "SF": return { c: M("#54392a", "#6a4632", i % 4 / 4), saum: ["#b27a50", .14] };
      default: return { c: M("#a27a5a", "#8a6248", i % 4 / 4), muster: ["#463025", 1, .3], saum: ["#c9a37f", .12] };
    }
  },
  fluegel: { schulter: [5.2, 27.6], spitze: [-22, -12], hoehe: 11.2, bogen: .045, schulterfedern: 1, schirm: .60, ende: .2 },
  offen: { ort: [6, 27, 4.2], arm: 34, hand: 15.5, hs: [27, 35, 39.5, 40, 37, 31, 26.5, 24, 22.5, 21.5], breite: 2.8, tiefe: 21.5, nAS: 16, winkel: [16, 84, .85], finger: 5, innen: .95 },
  schwanz: { ort: [-9.6, 7], dach: .5, n: 12, laengen: [25.5, 26.4, 28, 30.6, 34.4, 39], breite: 4.4, ruhe: 3.2, winkel: 57 },
  gleiten: { arm: 8, hand: 0, pfeil: -11, pfeilHand: 12, biegung: .09 },
  schlag: { amp: 30, hub: 8, falte: 28 },
  haltungen: { ruhe: { greift: true }, flug: { kette: [[-12, 26], [-8, 26.3, 4.2], [-2, 26.6, 5.9], [4.5, 27, 6.1], [10.6, 27.6, 5], [15.2, 28.4, 3.9], [18.4, 29]], schwanz: -3, beine: false, faecher: 27 } },
  bilder: l => l.map(b => /^s/.test(b.id) ? { ...b, blick: { ...b.blick, mitte: [-6, -11] } } : b),   // langer Schwanz: Ausschnitt nachführen
});
