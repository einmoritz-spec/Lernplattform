/* Bachstelze, Männchen im Brutkleid. 18 cm, Spannweite 28 cm. Schwanz wippt */
/* Feine Farbgrenzen am Kopf: die Zeichnung wird an jeder Stelle der Feder abgefragt statt einmal je Feder */
Vogel.fein ??= (a, p, f, ab = .55) => { const g0 = f(p), g = g0.c ? g0 : { c: g0 }; if (p.s < ab) return g; const K = a.kette, n = K.length - 1, i = Math.min(n - 1, Math.floor(p.s * n)), dx = K[i][0] - K[i + 1][0], dy = K[i][1] - K[i + 1][1], L = Math.hypot(dx, dy), l = a.feder.kopf, le = l * (g.l || 1), br = le * (g.b || .46) * p.n[2]; return { ...g, c: (t, q) => { const haut = t === .6 && !q, e = haut ? 0 : le * (t - .25) - l * .42, m = haut ? 0 : q * br, x = p.x + (dx * e - dy * m) / L, y = p.y + (dy * e + dx * m) / L, r = f({ ...p, x, y, kx: (x - K[n][0]) / K[n][2], ky: (y - K[n][1]) / K[n][2] }); let c = r.c ?? r; if (typeof c === "function") c = c(t, q); return haut ? V.mul(F(c), 1.12) : F(c); } }; };
art("bachstelze", {
  name: "Bachstelze", latein: "Motacilla alba", laenge: 18, groesse: 50, nah: 5, singt: true,
  kette: [[-4.3, 3.75, .42, 1.02], [-3.1, 3.8, .98, 1.03], [-1.4, 3.95, 1.5, 1.03], [.4, 4.4, 1.75, 1], [1.6, 5.25, 1.55, .97], [2.25, 6.25, 1.24, .95], [2.6, 6.85, 1.13, .93]],
  halsAb: 4.1, kopfAb: 5.2,
  plus: [[3.15, 6.75, 0, .8, .6, .62, .6], [1.95, 4.7, 0, 1.3, 1.2, 1.25, .8]],
  schnabel: { ort: [1.08, -.10], winkel: -6, laenge: 1.35, unter: .95, form: [[0, .20, -.17, .21, -.02], [.3, .15, -.13, .15, -.02], [.7, .08, -.07, .07, -.02], [.92, .02, -.04, .03, -.02], [1, -.04, -.05, .01, -.04]], farbe: (t, h) => M("#1d1d20", "#3a3b40", h * .7) },
  auge: { ort: [.42, .08], r: .165, farbe: "#1d130c" },
  bein: { ort: [-.3, 2.95, .75], lauf: 2.3, dicke: .085, zehe: 1.05, farbe: "#1f1e20", hose: .52, hoseFarbe: "#c9c7c4", hoseFeder: .45, fuss: [.55, 0], neig: 28 },
  feder: { kopf: .22, rumpf: .40 },
  farbe(p) { return Vogel.fein(this, p, p => {
    const { x, y, v, w, r } = p, q = (r - .5) * .22, b = .34, { kx, ky } = p;
    /* Stirn und Wange weiß, Scheitel, Nacken, Kehle und Brust schwarz, Rücken grau */
    if (flaeche([[2.0, -.55], [.80, -.50], [.40, -.72], [-.05, -1.0], [-.55, -1.35], [-.75, -2.3], [.1, -2.95], [1.6, -2.7], [2.4, -1.4]], kx, ky, .04) > .5) return { c: M("#18181a", "#262629", w), b };
    if (flaeche([[.42, .60], [.0, .50], [-.5, .34], [-.82, -.1], [-1.05, -.9], [-1.6, -1.3], [-2.3, .2], [-.5, 1.8], [.40, 1.3]], kx, ky, .04) > .5) return { c: M("#18181a", "#262629", w), b };
    if (kx > -1.15 && ky > -1.45) return { c: M("#dad8d5", "#eae8e5", w), b };
    if (v > .14 + q && x < 2) return x < -3.0 ? { c: M("#4b4c50", "#5a5b60", w), b } : { c: M("#7a7c80", "#888a8e", w), b };
    return { c: M(M("#d3d1ce", "#e4e2df", w), M("#a3a4a6", "#afb0b2", w), oval(.6, 4.2, 1.7, .55, x, y, .5) * weich(.9, 1.3, p.z)), b };
  }, .62); },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#8d8c8d" } : g === "ST" ? { c: i > 3 ? "#e6e4e0" : "#38373a" } : { c: "#d5d3d0" };
    switch (g) {
      case "HS": return { c: (t, q) => q > .6 && t < .5 ? "#c9c7c4" : "#2c2b2d", saum: ["#55545a", .06] };
      case "AS": return { c: (t, q) => q > .5 ? "#bdbbb8" : "#2b2a2c" };
      case "TF": return { c: "#29282a", saum: ["#b9b7b4", .20] };
      case "HD": return { c: "#29282a" };
      case "GD": return { c: "#2b2a2c", saum: ["#dedcd8", .24] };
      case "MD": return { c: "#2f2e31", muster: ["#dedcd8", 3, .74] };
      case "KD": return { c: M("#7a7c80", "#888a8e", i % 3 / 3) };
      case "ST": return i > 4 ? { c: "#e4e2de" } : { c: "#1d1c1e", saum: ["#3a393b", .06] };
      default: return { c: M("#7a7c80", "#888a8e", i % 5 / 5) };
    }
  },
  fluegel: { schulter: [1.75, 4.95], spitze: [-5.2, 3.55], hoehe: 1.95, bogen: .055, schulterfedern: .75, schirm: .84, ende: .32, flanke: -.06 },
  offen: { ort: [1.4, 5.2, 1.3], arm: 3.4, hand: 1.9, hs: [7.18, 7.4, 7.4, 7.18, 6.42, 5.66, 5.22, 4.9, 4.68, 4.57], breite: .84, tiefe: 4.1, nAS: 9, winkel: [12, 84, .8] },
  schwanz: { ort: [-4, 3.8], n: 12, laengen: [8.3, 8.5, 8.6, 8.6, 8.5, 8.2], dach: .42, breite: .95, ruhe: 3, winkel: 4 },
  schlag: { amp: 52, hub: 12, falte: 48 },
  haltungen: { ruhe: {}, flug: { kette: [[-4.3, 4.6], [-3.0, 4.6, .92], [-1.3, 4.7, 1.35], [.5, 4.9, 1.52], [1.9, 5.2, 1.2], [2.8, 5.5, 1.15], [3.4, 5.7]], schwanz: -1, beine: false, faecher: 14 } },
  /* Wippen mit dem langen Schwanz */
  bilder(l) { const h = this.haltungen.ruhe, k = { gier: -20, neig: 6 }; return nachHinten(2)([...l, { id: "x0", haltung: { ...h, schwanz: -13 }, blick: k }, { id: "x1", haltung: { ...h, schwanz: 13 }, blick: k }]); },
});
