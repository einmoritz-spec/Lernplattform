/* Feldlerche. 18 cm, Spannweite 33 cm. Waagerecht am Boden, kleine Haube, gestrichelt, lange Schirmfedern */
/* Feine Farbgrenzen am Kopf: die Zeichnung wird an jeder Stelle der Feder abgefragt statt einmal je Feder */
Vogel.fein ??= (a, p, f, ab = .55) => { const g0 = f(p), g = g0.c ? g0 : { c: g0 }; if (p.s < ab) return g; const K = a.kette, n = K.length - 1, i = Math.min(n - 1, Math.floor(p.s * n)), dx = K[i][0] - K[i + 1][0], dy = K[i][1] - K[i + 1][1], L = Math.hypot(dx, dy), l = a.feder.kopf, le = l * (g.l || 1), br = le * (g.b || .46) * p.n[2]; return { ...g, c: (t, q) => { const haut = t === .6 && !q, e = haut ? 0 : le * (t - .25) - l * .42, m = haut ? 0 : q * br, x = p.x + (dx * e - dy * m) / L, y = p.y + (dy * e + dx * m) / L, r = f({ ...p, x, y, kx: (x - K[n][0]) / K[n][2], ky: (y - K[n][1]) / K[n][2] }); let c = r.c ?? r; if (typeof c === "function") c = c(t, q); return haut ? V.mul(F(c), 1.12) : F(c); } }; };
art("feldlerche", singvogel(gestellt(vergroessert(KLEINVOGEL, 1.42), -9, .25), {
  name: "Feldlerche", latein: "Alauda arvensis", laenge: 18, groesse: 52, nah: 5, singt: true,
  kette: [[-4.4, 3.6, .7, 1.05], [-3.0, 3.95, 1.6, 1.05], [-1.0, 4.4, 2.25, 1.02], [.9, 5.1, 2.4, 1], [2.2, 6.2, 2.0, .97], [3.05, 7.3, 1.52, .94], [3.45, 7.95, 1.36, .92]],
  plus: [[4.05, 7.75, .2, .85, .7, .6, .6], [3.0, 8.95, 0, .75, .55, .5, .7]],
  schnabel: { ort: [.98, -.14], winkel: -8, laenge: 1.2, unter: .94, form: [[0, .28, -.26, .25, -.03], [.4, .22, -.2, .17, -.03], [.8, .08, -.1, .08, -.03], [1, -.03, -.04, .01, -.03]], farbe: (t, h, z, ob) => ob ? M("#5e5143", "#3b342d", t) : "#b39a7a" },
  auge: { ort: [.42, .12], r: .145 },
  farbe(p) { return Vogel.fein(this, p, p => {
    const { x, y, v, kx, ky, w, r } = p, strich = (h, d, f = .5) => flaum(h, { muster: [d, 1, f], b: .3, l: 1.4 });
    if (kx > -1.25 && ky > .46 - .10 * kx) return ky > .78 && kx < .15 && kx > -1.05 && w > .5 ? { ...strich(M("#8b7250", "#9b8260", w), "#33251a", .42), l: 2.3, b: .20, heb: .24 } : strich(M("#8b7250", "#9b8260", w), "#33251a", .45);
    /* heller Überaugenstreif läuft hinten um die braune Wange */
    if (linie([[.95, .22], [.4, .36], [-.3, .36], [-.95, .16]], kx, ky, .10, .4) > .5 || linie([[-.95, .16], [-1.02, -.35], [-.62, -.72]], kx, ky, .07, .4) > .5) return flaum(M("#c2b190", "#cfbf9f", w), { l: 1 });
    const W = [[.42, .04], [0, .13], [-.70, .10], [-.96, -.22], [-.66, -.56], [-.15, -.50], [.25, -.28]], wange = flaeche(W, kx, ky, .05);
    if (wange > .5) return flaum(M(M("#8c6f51", "#a58865", w), "#59432f", weich(-.16, -.02, vieleck(W, kx, ky)) * (kx < -.3 ? .8 : .45)), { l: 1, ...(w > .7 ? { muster: ["#5f4832", 1, .3] } : {}) });
    if (linie([[.85, .06], [.6, .08]], kx, ky, .06) > .5) return flaum("#7d644a", { l: 1 });
    if (kx > -1 && ky > -1.15) return flaum(M("#c2b190", "#d0c09f", w), linie([[.6, -.52], [.1, -.82], [-.3, -1.05]], kx, ky, .10) > .3 && w > .35 ? { muster: ["#4d3826", 1, .34], l: 1.1 } : { l: 1.1 });
    if (v > .15) return strich(M("#8d7452", "#a48b67", w), "#3c2d1e", .55);
    const brust = weich(4.7, 5.6, y + (w - .5) * .9) * weich(8.4, 7.4, y);
    if (brust > .3) return w > .5 ? { ...strich(M("#c4ac8a", "#d0ba99", r), "#3f2d1c", .34), l: 1.5, b: .22 } : flaum(M("#c4ac8a", "#d3bf9f", r), { l: 1.5 });
    return flaum(M(M("#cdc2ac", "#d9cfbb", w), "#b39a79", weich(-.7, 0, v) * .85), { l: 1.5 });
  }, .6); },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "ST" ? { c: i > 4 ? "#e0dcd3" : "#5e5449" } : g === "HS" || g === "AS" ? { c: "#958a7c" } : { c: "#b9a88f" };
    switch (g) {
      case "HS": return { c: "#51453a", saum: ["#a28c70", .10] };
      case "AS": return { c: t => t > .93 ? "#d8cfbf" : "#5a4c3d", saum: ["#a28c70", .12] };
      case "TF": return { c: "#5d4c39", saum: ["#b79d78", .24] };
      case "ST": return { c: (t, q) => i === 5 || i === 4 && q > .1 ? "#dfdad0" : i < 1 ? "#6f5b45" : "#2f2924", saum: ["#9c8465", .06] };
      case "SF": return { c: "#4a3a2a", saum: ["#b39a76", .30] };
      default: return { c: "#5f4d3a", saum: ["#b49b79", .30] };
    }
  },
  bein: { ort: [-.3, 3.6, .95], lauf: 2.3, dicke: .11, zehe: 1.5, farbe: "#a37d61", hoseFarbe: "#c3b295", fuss: [.5, 0], neig: 22 },
  fluegel: { schulter: [2.9, 6.0], spitze: [-5.3, 3.5], hoehe: 3.0, schirm: .82, schulterfedern: 1 },
  offen: { ort: [1.6, 7.2, 1.8], arm: 4.0, hand: 2.7, hs: [6.9, 7.9, 8.0, 7.7, 7.1, 6.3, 5.7, 5.3, 5.1, 5.0], tiefe: 5.0, breite: .62 },
  schwanz: { ort: [-4.05, 3.8], laengen: [6.4, 6.7, 6.9, 7, 7, 6.8], breite: 1.05, winkel: 12 },
}));
