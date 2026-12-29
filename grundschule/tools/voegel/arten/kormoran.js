/* Kormoran im Prachtkleid. 88 cm, Spannweite 138 cm. Liegt tief im Wasser (Linie y = 27.6), stehend Füße bei y = 0 */
/* Zusatz zum Motor, nur für Arten mit `zusatz`/`haken`: eigene Bauteile (Haube, Schmuckfedern), Unterschnabel endet vor dem Haken */
if (!Vogel.prototype.mitZusatz) { const P = Vogel.prototype, alt = P.schwanz; P.mitZusatz = true; P.schwanz = function (h, Q) { if (this.a.haken && !this.kurz) { this.kurz = 1; const U = this.ges.P.filter(v => v.e === 6); U.forEach((v, i) => { if (i >= 306) v.p = U[289 + i % 17].p; }); } const r = alt.call(this, h, Q); if (!this.a.zusatz) return r; this.a.zusatz(this, h); return { P: this.P, I: this.I, n: this.n }; }; }
/* Feine Farbgrenzen am Kopf: die Zeichnung wird an jeder Stelle der Feder abgefragt statt einmal je Feder */
Vogel.fein ??= (a, p, f, ab = .55) => { const g0 = f(p), g = g0.c ? g0 : { c: g0 }; if (p.s < ab) return g; const K = a.kette, n = K.length - 1, i = Math.min(n - 1, Math.floor(p.s * n)), dx = K[i][0] - K[i + 1][0], dy = K[i][1] - K[i + 1][1], L = Math.hypot(dx, dy), l = a.feder.kopf, le = l * (g.l || 1), br = le * (g.b || .46) * p.n[2]; return { ...g, c: (t, q) => { const haut = t === .6 && !q, e = haut ? 0 : le * (t - .25) - l * .42, m = haut ? 0 : q * br, x = p.x + (dx * e - dy * m) / L, y = p.y + (dy * e + dx * m) / L, r = f({ ...p, x, y, kx: (x - K[n][0]) / K[n][2], ky: (y - K[n][1]) / K[n][2] }); let c = r.c ?? r; if (typeof c === "function") c = c(t, q); return haut ? V.mul(F(c), 1.12) : F(c); } }; };
art("kormoran", {
  name: "Kormoran", latein: "Phalacrocorax carbo", laenge: 86, groesse: 76, nah: 7.4, wasser: true, sitzt: true, taucht: true, linie: 27.6, haken: true,
  kette: [[-24, 25.6, 2.2, 1.3], [-19, 24.8, 4.8, 1.25], [-10, 24.2, 7.6, 1.18], [0, 24.4, 8.6, 1.1], [9, 26, 7.4, 1.05], [14.2, 30.6, 4.9, 1], [15.4, 37, 3.4, 1], [14.4, 43.5, 2.8, 1], [15, 49, 2.7, .95], [17.8, 51.4, 2.75, .86]],
  halsAb: 5, kopfAb: 8.2,
  plus: [[20.4, 51.2, 0, 2.4, 1.9, 1.6, 1.4], [15.2, 51.8, 0, 1.8, 1.7, 1.2, 1.2], [18.6, 49.6, 0, 2, 1.6, 1.5, 1.2]],
  schnabel: { ort: [1.62, -.10], winkel: -1, laenge: 6.8, unter: 1, form: [[0, 1.02, -1.05, .95, -.35], [.15, .84, -.98, .82, -.34], [.45, .62, -.86, .62, -.26], [.60, .59, -.74, .56, -.24], [.77, .60, -.34, .50, -.27], [.85, .64, -.50, .47, -.48], [.92, .48, -.80, .38, -.78], [.97, .02, -1.12, .24, -1.10], [1, -.85, -1.42, .07, -1.40]], farbe: (t, h, z, ob) => ob ? M("#4c4b47", "#8f8b80", weich(.95, .35, h) * .8 + .1) : M("#c39a48", "#98938a", weich(.02, .32, t)) },
  auge: { ort: [.86, .22], r: .17, farbe: "#1f8f74", ring: "#1a2a28", pupille: .5 },
  bein: { ort: [-2, 15.5, 4], lauf: 6.2, dicke: .72, zehe: 8, farbe: "#232323", schwimm: true, fuss: [1, 0], neig: 20, hose: 2.7, hoseFarbe: "#182021" },
  feder: { kopf: .75, rumpf: 2.5 },
  farbe(p) { return Vogel.fein(this, p, p => {
    const { x, y, s, v, kx, ky, w, r } = p;
    if (s > .82) {
      if (kx > .95 && ky < .36 && flaeche([[.95, .5], [2.6, .35], [2.6, -1.4], [1.15, -1.1], [.9, -.4]], kx, ky, .08) > .5) return { c: M("#d9a531", "#c98a2c", weich(-.2, -1, ky)), kahl: true, glanz: .1 };
      if (oval(.52, -.72, .85, .72, kx, ky, .2) > .5) return { c: M("#e4e0d5", "#d2cdc0", w), l: .9 };
      /* Prachtkleid: feine weiße Schmuckfedern, dicht am Nacken und Hinterkopf */
      const weiss = oval(-.95, -.55, 1.25, 1.75, kx, ky, .35); if (w < .62 * weiss) return { c: M("#141a1e", "#1d272b", w * 1.6), muster: ["#d8d9d2", 1, .18], glanz: .3, b: .2, l: 1.5 };
      return { c: M("#14191d", "#1f2a2e", w), glanz: .8, b: .3, l: 1.25 };
    }
    if (p.z > 3.2 && oval(-5, 18.4, 3.4, 2.8, x, y, .2) > .5) return { c: M("#e6e3da", "#d2cec4", w), l: 1.1 };
    if (s > .6) return { c: M("#141b1f", "#1d2c33", w), glanz: 1, b: .32, l: 1.2 };
    return { c: M("#141b1f", "#1b2a31", w), glanz: .9, b: .42, ...(x < -8 && v > -.2 ? { heb: 0, l: .7 } : {}) };
  }, .8); },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" || g === "ST" ? { c: "#4a4844", saum: ["#33312f", .06] } : { c: "#2b2d2d" };
    switch (g) {
      case "HS": return { c: (t) => M("#3b3a35", "#1c1e1f", weich(.2, .8, t)), glanz: .4 };
      case "AS": return { c: "#35332e", saum: ["#1a1c1d", .12], glanz: .4 };
      case "HD": return { c: "#3c3a34", saum: ["#1a1d1e", .14] };
      case "ST": return { c: M("#33363a", "#25282b", i / n), muster: ["#15181a", 1, .10], glanz: .3 };
      case "KD": if (n === 32 && i < 24) return { c: M(i < 8 ? "#19242a" : "#33332e", "#23292b", i % 3 / 3), saum: ["#12171a", .20], glanz: .6 };
      default: return { c: M("#4b4539", "#3d3a32", i % 5 / 5), saum: ["#12171a", .20], glanz: .3 };
    }
  },
  fluegel: { schulter: [9.6, 28.2], spitze: [-26, 27], hoehe: 8.8, flanke: .10, bogen: .03, schulterfedern: .6, schirm: .8, ende: .2, dicke: .024 },
  offen: { ort: [5.4, 28, 4.6], arm: 28, hand: 13, hs: [19, 22.5, 23.5, 23, 21.5, 20, 19, 18, 17.4, 17], breite: 2.1, tiefe: 17.5, nAS: 16, winkel: [12, 84, .85], decke: .62 },
  schwanz: { ort: [-19.8, 25.2], n: 14, laengen: [17, 16.6, 15.6, 14, 12, 10], breite: 2.6, dach: .5, ruhe: 9, winkel: 4 },
  schlag: { amp: 38, hub: 8, falte: 26 },
  haltungen: {
    ruhe: { beine: false, nick: 6 },
    sitz: { kette: [[-13.6, 9.6], [-10.4, 13.2], [-5.4, 18.8], [.2, 24.4], [5.4, 29.8], [8.6, 35.6], [8.4, 41.4], [7.2, 46.8], [8.2, 51.6], [11, 53.6]], schwanz: -14 },
    trocknen: { kette: [[-10.4, 7.4], [-8.4, 11.6], [-4.4, 17.8], [.4, 24], [4.6, 30], [7, 36.4], [6.6, 42.6], [5.2, 48.4], [6.4, 53.2], [9.2, 55.2]], schwanz: 4, faecher: 20 },
    putzen: { beine: false, kette: [[], [], [], [], [], [15, 31], [16.8, 37], [15.8, 42.6], [13, 45.6], [10, 45.4]], gier: -116, nick: -42 },
    schlaf: { beine: false, kette: [[], [], [], [], [], [13.8, 30], [14.8, 34], [13.4, 37.4], [10.8, 39.2], [7.8, 38.8]], gier: 162, nick: -20 },
    flug: { kette: [[-24, 26], [-19, 26, 4], [-10, 25.8, 6.4], [0, 26.4, 7.4], [9, 27.6, 6], [16.4, 28.4, 4.1], [23.4, 28.6, 3], [30, 29.4, 2.6], [35.6, 30.8], [38.8, 32]], kopf: -14, beine: false, faecher: 22 },
  },
  bilder(l) {
    const H = this.haltungen, S = H.sitz, T = H.trocknen, fl = d => ({ ...T, fluegel: { arm: 14 + d, hand: -34 - d * .6, pfeil: -8, pfeilHand: 14 + d * .5, dreh: 62 + d, biegung: .04 } }), k = { gier: -52, neig: 5 };
    const T0 = { beine: false, kette: [[], [], [], [], [9.4, 26.6], [16.4, 30.6], [21.6, 32.4, 3.3], [26.4, 30.4, 2.7], [29, 26], [29.8, 23]], kopf: -95 }, T1 = { beine: false, kette: [[], [], [], [], [], [16.4, 28], [23.4, 29], [30, 29.4], [35.6, 29.6], [39, 29.8]], kopf: -34 };
    return [...l.map(q => q.id === "t0" ? { ...q, haltung: T0, blick: { ...q.blick, kipp: -8 } } : q.id === "t1" ? { ...q, haltung: T1 } : q.id === "s6" ? { ...q, haltung: { ...S, gier: -122, nick: -30 } } : q.id === "w10" ? { ...q, blick: { ...q.blick, kipp: 30 } } : q),
      { id: "x0", haltung: fl(0), blick: k, ueber: { ...T, schwanz: -4, fluegel: { arm: 30, hand: -22, pfeil: 14, pfeilHand: 40, dreh: 22, biegung: .04 } } }, { id: "x1", haltung: fl(7), blick: k }, { id: "x2", haltung: fl(-7), blick: k }];
  },
});
