/* Kiebitz, Männchen im Prachtkleid. 30 cm, Spannweite 84 cm */
/* Zusatz zum Motor, nur für Arten mit `zusatz`/`haken`: eigene Bauteile (Haube, Schmuckfedern), Unterschnabel endet vor dem Haken */
if (!Vogel.prototype.mitZusatz) { const P = Vogel.prototype, alt = P.schwanz; P.mitZusatz = true; P.schwanz = function (h, Q) { if (this.a.haken && !this.kurz) { this.kurz = 1; const U = this.ges.P.filter(v => v.e === 6); U.forEach((v, i) => { if (i >= 306) v.p = U[289 + i % 17].p; }); } const r = alt.call(this, h, Q); if (!this.a.zusatz) return r; this.a.zusatz(this, h); return { P: this.P, I: this.I, n: this.n }; }; }
/* Feine Farbgrenzen am Kopf: die Zeichnung wird an jeder Stelle der Feder abgefragt statt einmal je Feder */
Vogel.fein ??= (a, p, f, ab = .55) => { const g0 = f(p), g = g0.c ? g0 : { c: g0 }; if (p.s < ab) return g; const K = a.kette, n = K.length - 1, i = Math.min(n - 1, Math.floor(p.s * n)), dx = K[i][0] - K[i + 1][0], dy = K[i][1] - K[i + 1][1], L = Math.hypot(dx, dy), l = a.feder.kopf, le = l * (g.l || 1), br = le * (g.b || .46) * p.n[2]; return { ...g, c: (t, q) => { const haut = t === .6 && !q, e = haut ? 0 : le * (t - .25) - l * .42, m = haut ? 0 : q * br, x = p.x + (dx * e - dy * m) / L, y = p.y + (dy * e + dx * m) / L, r = f({ ...p, x, y, kx: (x - K[n][0]) / K[n][2], ky: (y - K[n][1]) / K[n][2] }); let c = r.c ?? r; if (typeof c === "function") c = c(t, q); return haut ? V.mul(F(c), 1.12) : F(c); } }; };
art("kiebitz", {
  name: "Kiebitz", latein: "Vanellus vanellus", laenge: 31, groesse: 52, nah: 6.4,
  kette: [[-9.4, 10, 1.1, 1.1], [-7, 10.2, 2.5, 1.08], [-3, 11.1, 3.5, 1.05], [1.4, 12.2, 4.0, 1.02], [5.4, 13.9, 3.5, 1], [7.6, 16.6, 2.6, .98], [8.4, 18.9, 2.1, .96], [9.8, 20.3, 2.15, .92]],
  halsAb: 4.4, kopfAb: 6.2,
  plus: [[11, 20.1, 0, 1.4, 1.4, 1.15, .9], [-.8, 9, 1.4, 1.2, 1.7, .95, 1.2]],
  schnabel: { ort: [1.10, -.12], winkel: -7, laenge: 2.5, unter: .96, form: [[0, .34, -.3, .26, -.04], [.4, .24, -.24, .18, -.03], [.75, .22, -.22, .14, -.02], [1, -.04, -.1, .03, -.07]], farbe: () => "#1c1b1c" },
  auge: { ort: [.50, .20], r: .16, farbe: "#2a1810", ring: "#e2dfd8" },
  bein: { ort: [-.8, 9.4, 1.5], lauf: 5, dicke: .23, zehe: 2.5, farbe: "#74433a", fuss: [.3, 0], neig: 8 },
  feder: { kopf: .46, rumpf: 1.25 },
  farbe(p) { return Vogel.fein(this, p, p => {
    const { x, y, z, s, v, kx, ky, w } = p, dicht = c => (t, q) => t === .6 && !q ? V.mul(F(c), 1.12) : c, schwarz = { c: M("#15181b", "#20262a", w), b: .34, glanz: .5, l: 1.15 };
    if (s > .78) {
      /* Scheitel, Gesicht um den Schnabel und Kehle schwarz, Strich unter dem Auge, Wange weiß */
      if (ky > .50 + .06 * kx && kx > -1.35) return schwarz;
      if (flaeche([[.70, .9], [.66, .10], [.60, -.30], [.52, -.62], [.10, -.92], [-.25, -1.25], [-.3, -2.4], [2.4, -2.4], [2.4, .9]], kx, ky, .04) > .5) return schwarz;
      if (linie([[.75, -.06], [.40, -.10], [0, -.20], [-.50, -.34]], kx, ky, .075 + .04 * kx) > .5) return { ...schwarz, l: .8 };
      return { c: dicht(M("#e8e6df", "#d8d5cc", w)), b: .36 };
    }
    if (s > .62 && v > .15) return { c: dicht(M("#c9c6bc", "#a8a69b", w)), b: .36 };
    if (x > 3.4 && y > 11.9 + (8 - x) * .30 + w * .4 && v < .55) return schwarz;
    if (x < -6 + w && v < .05) return { c: M("#9c5f38", "#ae7650", w), b: .4 };
    if (v < .02) return { c: dicht(M("#eceae5", "#e2e0da", w)), b: .4, l: 1.1 };
    return x < -6 ? { c: M("#a8764a", "#8a6a48", w), heb: 0, l: .8 } : { c: M("#323f2e", "#3f4c37", w), glanz: .6, b: .42, heb: 0 };
  }); },
  schwinge(g, i, n, seite) {
    if (g === "ST") return { c: (t) => t > .93 ? "#cfc6b6" : t > .52 && i < 5 ? "#17191b" : "#eceae5" };
    if (seite === "u") return g === "HS" || g === "AS" ? { c: (t) => g === "HS" && i < 4 && t > .84 ? "#cfcdc7" : "#1f2123" } : g === "UG" ? { c: "#26282a" } : { c: "#e9e7e2" };
    switch (g) {
      case "HS": return { c: (t) => n !== 7 && i < 4 && t > .84 ? "#d3d0c9" : "#17191c", glanz: .4 };
      case "AS": return { c: "#1b1f21", glanz: .5 };
      case "HD": return { c: "#1c2224", glanz: .6 };
      case "TF": return { c: M("#38432e", "#2f3b28", i / n), saum: ["#6d6545", .06], glanz: .6 };
      case "KD": return { c: M(i % 8 < 5 ? "#26383c" : "#3a2b3f", "#27403a", (i * 7 % 5) / 6), glanz: .7 };
      case "MD": return { c: M("#273f38", "#2d4432", i % 3 / 3), glanz: .7, saum: ["#53654a", .06] };
      default: return { c: M("#323f2c", "#3e4a33", i % 4 / 4), saum: ["#666242", .07], glanz: .6 };
    }
  },
  fluegel: { schulter: [6, 14.2], spitze: [-15.6, 9.6], hoehe: 5.9, flanke: .1, bogen: .035, schulterfedern: .75, schirm: .84, ende: .22, dicke: .024 },
  offen: { ort: [4.4, 14.6, 2.6], arm: 12, hand: 6, hs: [16.5, 19.5, 21, 21.4, 21, 19.8, 18.2, 16.6, 15.2, 14.4], breite: 1.7, tiefe: 13, nAS: 14, winkel: [14, 84, .8] },
  schwanz: { ort: [-8.4, 10], n: 12, laengen: [9, 9, 9, 8.8, 8.6], breite: 2.2, dach: .4, ruhe: 6, winkel: 14 },
  gleiten: { arm: 10, hand: -10, pfeil: -4, pfeilHand: 12, biegung: .03 },
  schlag: { amp: 42, hub: 8, falte: 30 },
  haltungen: {
    ruhe: {},
    picken: { kette: [[-9, 13.4], [-6.6, 12.8], [-2.8, 12.2], [1.6, 11.4], [5.6, 11.2, 3.5], [8.8, 9.6, 2.5], [10.9, 7, 2.05], [12.4, 5.2]], kopf: -78 },
    flug: { kette: [[-9.6, 14], [-7.2, 14, 2.2], [-3, 14, 3.3], [1.4, 14.2, 3.9], [5.6, 14.8, 3.4], [8.4, 15.6, 2.5], [10.4, 16.2, 2.1], [12.2, 16.8]], kopf: -16, beine: false, faecher: 34 },
  },
  /* Haube: vier schmale Federn vom Hinterkopf, eng beisammen, hinten nach oben geschwungen */
  zusatz(v) {
    const k = v.kopf; [[7.6, 164, 76, .10], [6.7, 168, 70, -.10], [5.3, 170, 58, .22], [3.7, 172, 44, -.22]].forEach(([l, w0, auf, z], i) => {
      let x = k.x - k.r * .62, y = k.y + k.r * (.70 - i * .08); const n = 16, P = []; for (let j = 0; j <= n; j++) { const a = (w0 - auf * Math.pow(j / n, 1.5)) * G; P.push([x, y, a]); x += Math.cos(a) * l / n; y += Math.sin(a) * l / n; }
      for (const s of [1, -1]) v.feder(l, .2, n, 2, (t, q) => { const [X, Y, a] = P[Math.round(t * n)], b = .125 * (1 - .6 * t * t) * q; return { p: [X - Math.sin(a) * b, Y + Math.cos(a) * b, z + s * .03 * (1 - q * q)], n: V.norm([0, .35, s]) }; }, F("#17191c"), { glanz: .4 }, KN - .001, 2);
    });
  },
  bilder(l) {
    const H = this.haltungen, k = { gier: -20, neig: 6 }, R = H.ruhe;
    return [...l, { id: "x0", haltung: { ...R, bein: [{ x: 2.2 }, { x: -2.4 }] }, blick: k }, { id: "x1", haltung: { ...R, bein: [{ x: -1 }, { x: 1.6, y: 2 }] }, blick: k }, { id: "x2", haltung: H.picken, blick: k }];
  },
});
