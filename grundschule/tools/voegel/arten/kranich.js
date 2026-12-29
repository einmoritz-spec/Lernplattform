/* Kranich. 115 cm, Spannweite 228 cm. Flugkörper 16 cm weiter vorn, damit die Beine hinten ansetzen */
/* Zusatz zum Motor, nur für Arten mit `zusatz`/`haken`: eigene Bauteile (Haube, Schmuckfedern), Unterschnabel endet vor dem Haken */
if (!Vogel.prototype.mitZusatz) { const P = Vogel.prototype, alt = P.schwanz; P.mitZusatz = true; P.schwanz = function (h, Q) { if (this.a.haken && !this.kurz) { this.kurz = 1; const U = this.ges.P.filter(v => v.e === 6); U.forEach((v, i) => { if (i >= 306) v.p = U[289 + i % 17].p; }); } const r = alt.call(this, h, Q); if (!this.a.zusatz) return r; this.a.zusatz(this, h); return { P: this.P, I: this.I, n: this.n }; }; }
/* Feine Farbgrenzen am Kopf: die Zeichnung wird an jeder Stelle der Feder abgefragt statt einmal je Feder */
Vogel.fein ??= (a, p, f, ab = .55) => { const g0 = f(p), g = g0.c ? g0 : { c: g0 }; if (p.s < ab) return g; const K = a.kette, n = K.length - 1, i = Math.min(n - 1, Math.floor(p.s * n)), dx = K[i][0] - K[i + 1][0], dy = K[i][1] - K[i + 1][1], L = Math.hypot(dx, dy), l = a.feder.kopf, le = l * (g.l || 1), br = le * (g.b || .46) * p.n[2]; return { ...g, c: (t, q) => { const haut = t === .6 && !q, e = haut ? 0 : le * (t - .25) - l * .42, m = haut ? 0 : q * br, x = p.x + (dx * e - dy * m) / L, y = p.y + (dy * e + dx * m) / L, r = f({ ...p, x, y, kx: (x - K[n][0]) / K[n][2], ky: (y - K[n][1]) / K[n][2] }); let c = r.c ?? r; if (typeof c === "function") c = c(t, q); return haut ? V.mul(F(c), 1.12) : F(c); } }; };
art("kranich", {
  name: "Kranich", latein: "Grus grus", laenge: 116, groesse: 110, nah: 12, kreist: true, schraeglage: 14,
  kette: [[-22, 50, 2.8, 1.05], [-17.5, 52.8, 6, 1.05], [-9.5, 57.8, 9.2, 1.02], [0, 62.4, 10.2, 1], [7.6, 68, 8.3, .98], [11.8, 75.6, 5.2, .96], [12.6, 84, 3.5, .96], [11.4, 93, 2.7, .96], [10.8, 101.4, 2.45, .95], [12.4, 107.8, 2.45, .92], [16, 110.4, 2.75, .82]],
  halsAb: 5, kopfAb: 9.2,
  plus: [[18.6, 109.8, 0, 2.7, 1.9, 1.7, 1.4], [-3, 52, 3.4, 3, 5.8, 2.5, 2.8]],
  schnabel: { ort: [1.62, -.14], winkel: -7, laenge: 11, unter: .98, form: [[0, 1.1, -.95, .85, -.2], [.2, .9, -.82, .68, -.15], [.6, .6, -.55, .44, -.05], [.9, .26, -.25, .2, 0], [1, .02, -.06, .04, -.02]], farbe: (t, h, z, ob) => M("#7f7a68", "#a59a78", weich(.1, .8, t)) },
  auge: { ort: [.72, .22], r: .16, farbe: "#b5452c", ring: "#1c1a1a", pupille: .34 },
  bein: { ort: [-3, 55, 3.6], lauf: 25, dicke: .72, zehe: 7.6, farbe: "#2b2a2a", fuss: [.5, 0], neig: 5, flug: [-1.4, -.03] },
  feder: { kopf: .85, rumpf: 3.7 },
  farbe(p) { return Vogel.fein(this, p, p => {
    const { x, y, z, s, v, kx, ky, w } = p, dicht = c => (t, q) => t === .6 && !q ? V.mul(F(c), 1.1) : c;
    const schwarz = { c: M("#1d1f22", "#2a2c30", w), b: .28, l: 1.3, heb: .05 }, hell = { c: dicht(M("#e2e0da", "#d2d0ca", w)), b: .28, l: 1.3, heb: .05 };
    if (s > .915) {
      if (ky > .56 && kx > -1.1 && kx < .55) return { c: M("#a83a2c", "#8f2f25", w), l: .7, b: .35 };
      if (kx > .5 || ky > .5) return schwarz;
      if (linie([[.75, -.05], [-.3, -.10], [-1.4, -.5], [-1.9, -1.4], [-2.1, -2.6]], kx, ky, .52, .1) > .5) return hell;
      return schwarz;
    }
    if (s > .60) {
      /* Kehle und Vorderhals schwarz, Nacken und Halsseiten weiß; beide laufen unten weich ins Grau aus */
      const unten = weich(.66, .76, s + (w - .5) * .03), vorn = weich(.26, -.06, v + (w - .5) * .16 + .5 * weich(.90, .96, s)), grau = M("#a5a9ab", "#b2b5b5", w);
      return { c: M(M(grau, M("#e2e0da", "#d2d0ca", w), unten), M("#1f2124", "#2b2d31", w), vorn * weich(.645, .72, s + (w - .5) * .03)), b: .24, l: 1.45, heb: .05 };
    }
    return { c: M(M("#969b9e", "#878c90", w), "#a5a9ab", weich(.2, -.7, v) * .6), saum: ["#a9adaf", .07], b: .38, l: 1.15, ...(x < -10 && v > -.3 ? { heb: 0, l: .7 } : {}) };
  }, .6); },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#33353a", saum: ["#28292d", .05] } : g === "ST" ? { c: "#6f7478" } : { c: M("#9ba0a3", "#8e9396", i % 3 / 3), saum: ["#b2b6b8", .08] };
    switch (g) {
      case "HS": return { c: "#212328", glanz: .3 };
      case "AS": return { c: "#2d3035", saum: ["#474b50", .05] };
      case "HD": return { c: "#3a3d42" };
      case "TF": return { c: (t, q) => M("#8b9093", "#24272c", weich(.42, .74, t + Math.abs(q) * .06)), saum: ["#5a5f64", .05] };
      case "ST": return { c: (t) => M("#565a5f", "#1f2226", weich(.3, .7, t)) };
      case "GD": return { c: M("#868b8f", "#92979a", i % 3 / 3), saum: ["#a9adaf", .08] };
      case "SF": return { c: M("#8f9396", "#9da1a3", i % 4 / 4), saum: ["#b4b7b8", .10] };
      default: return { c: M("#959a9d", "#a1a5a8", i % 4 / 4), saum: ["#b4b8b9", .10] };
    }
  },
  fluegel: { schulter: [9.6, 69.4], spitze: [-35, 38], hoehe: 18, flanke: 0, bogen: .075, schulterfedern: 1, schirm: 1.02, ende: .42, dicke: .024 },
  offen: { ort: [19.5, 64.4, 5.6], arm: 47, hand: 19, hs: [30, 37, 40, 40.5, 39, 36, 33.5, 32, 30.5, 29.5, 29], breite: 3.2, tiefe: 29, nAS: 20, winkel: [12, 84, .85], finger: 5 },
  schwanz: { ort: [-20.5, 51.4], n: 12, laengen: [17, 17, 16.6, 16, 15], breite: 5, dach: .6, ruhe: 9, winkel: 46 },
  gleiten: { arm: 7, hand: 1, pfeil: -3, pfeilHand: 6, biegung: .09 },
  schlag: { amp: 32, hub: 8, falte: 22 },
  haltungen: {
    ruhe: {},
    picken: { kette: [[-24.4, 57], [-19.6, 58], [-10.4, 60], [0, 61.4], [9, 60.8, 7.8], [17, 57.2, 5], [24.6, 50.4, 3.5], [30.4, 41.6], [34, 32], [36.6, 22.4], [39.2, 16.4]], kopf: -88 },
    flug: { kette: [[-18, 60.4], [-13.4, 60.8, 5], [-2, 61.4, 7.4], [11, 62.4, 8.6], [22, 63.4, 7.2], [32, 64.4, 4.8], [41.6, 65, 3.3], [51.4, 65.2, 2.6], [60.4, 65.2, 2.4], [67.4, 65.6], [71.4, 66.4]], kopf: -10, beine: "flug", faecher: 24 },
  },
  /* Schmuckfedern: verlängerte Schirmfedern hängen als lockerer Busch über den Schwanz */
  zusatz(v, h) {
    if (h.fluegel) return; const g = wuerfel(21), N = 30; for (let i = 0; i < N; i++) for (const s of [1, -1]) {
      const f = i / (N - 1), l = misch(16, 27, Math.sin(Math.PI * (.15 + .75 * f))) * (.85 + g() * .3), x0 = misch(-18, -11, g()), y0 = misch(50, 64, f) + g() * 1.2, z0 = misch(1, .35, f * f) * v.seite(x0, y0) + 1.4 + g() * .8, w0 = misch(200, 176, f) + g() * 16, fall = misch(50, 104, f) + g() * 16, aus = (g() - .3) * .12, n = 10, P = [];
      let x = x0, y = y0; for (let j = 0; j <= n; j++) { const a = (w0 + fall * Math.pow(j / n, .8)) * G; P.push([x, y, a]); x += Math.cos(a) * l / n; y += Math.sin(a) * l / n; }
      const bu = Math.min(KN * .4, v.nah(x0, y0, 0)), br = 1.0 + g() * .7, hell = g(); v.feder(l, br, n, 2, (t, q) => { const [X, Y, a] = P[Math.round(t * n)], b = br * q; return { p: [X - Math.sin(a) * b, Y + Math.cos(a) * b, s * (z0 + aus * l * t + (1 - q * q) * .25)], n: V.norm([-Math.sin(a) * q * .5, .25 + Math.cos(a) * q * .5, s]) }; }, t => M(M("#7f8488", "#6b7075", hell), M("#1e2023", "#2f3135", hell), weich(.10, .5, t)), { saat: g(), saum: ["#4a4d52", .05] }, bu, 3);
    }
  },
  bilder(l) {
    const H = this.haltungen, k = { gier: -20, neig: 6 }, R = H.ruhe;
    return [...l.map(q => q.id === "s6" ? { ...q, haltung: { ...R, gier: -126, nick: -28 } } : q),
      { id: "x0", haltung: { ...R, bein: [{ x: 9 }, { x: -10 }] }, blick: k }, { id: "x1", haltung: { ...R, bein: [{ x: -4 }, { x: 6, y: 9 }] }, blick: k }, { id: "x2", haltung: H.picken, blick: k }];
  },
});
