/* Hausrotschwanz, Männchen. 14,5 cm, Spannweite 24,5 cm. Steht aufrecht, Schwanz zittert */
art("hausrotschwanz", {
  name: "Hausrotschwanz", latein: "Phoenicurus ochruros", laenge: 14.5, groesse: 44, nah: 4.8, singt: true,
  kette: [[-2.95, 2.75, .5, 1.03], [-2.05, 3.25, 1.05, 1.03], [-.95, 4.0, 1.55, 1.03], [.3, 5.0, 1.88, 1], [1.2, 6.1, 1.74, .98], [1.65, 7.1, 1.42, .96], [1.95, 7.7, 1.27, .94]],
  halsAb: 4.1, kopfAb: 5.2,
  plus: [[2.6, 7.6, 0, .85, .66, .7, .6], [1.65, 5.6, 0, 1.35, 1.3, 1.35, .8]],
  schnabel: { ort: [1.08, -.09], winkel: -5, laenge: 1.15, unter: .95, form: [[0, .20, -.17, .21, -.02], [.3, .15, -.13, .15, -.02], [.7, .08, -.07, .07, -.02], [.92, .02, -.04, .03, -.02], [1, -.04, -.05, .01, -.04]], farbe: (t, h) => M("#1a1a1c", "#36363a", h * .7) },
  auge: { ort: [.42, .10], r: .175, farbe: "#1d130c" },
  bein: { ort: [-.35, 2.95, .72], lauf: 2.15, dicke: .085, zehe: 1.0, farbe: "#232124", hose: .52, hoseFarbe: "#5c5d61", hoseFeder: .45, fuss: [.4, 0], neig: 26 },
  feder: { kopf: .23, rumpf: .41 },
  farbe(p) {
    const { x, y, v, w, r } = p, q = (r - .5) * .22, b = .34, kx = p.kx + (w * 7 % 1 - .5) * .13, ky = p.ky + (w * 13 % 1 - .5) * .13;
    /* Gesicht und Brust rußschwarz, Scheitel und Rücken schiefergrau, Schwanz rostrot */
    if ((x + 1.55) * .75 + (y - 3.65) * .66 < q) return { c: M("#93482a", "#a45733", w), b };
    if (kx > .45 && ky > .30 && ky < .62) return { c: M("#5d6066", "#6b6e74", w), b };
    if (ky > .30 - Math.min(0, kx) * .1 && kx > -1.3 || kx < -.72 && ky > -1.4 && v > .1) return { c: M("#4e535b", "#5c616a", w), b };
    if (v > .16 + q && x < 1.4) return { c: M("#494d54", "#565b63", w), b };
    return { c: M(M("#1b1b1e", "#28282c", w), M("#57585d", "#67686d", w), weich(4.9, 3.0, y + x * .2 + q * 2)), saum: ["#3a3a3f", .08], b };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#77767a" } : g === "ST" ? { c: i < 1 ? "#5b4339" : "#a5633f" } : { c: "#55565a" };
    switch (g) {
      case "HS": return { c: "#2f2d30", saum: ["#4c4a4e", .08] };
      case "AS": return { c: (t, q) => t < .88 && q > -.2 ? "#c3c1be" : "#322f32" };
      case "TF": return { c: (t, q) => Math.abs(q) > .4 ? "#aaa8a6" : "#2f2d30" };
      case "GD": case "HD": return { c: "#2b2a2e", saum: ["#54555b", .14] };
      case "ST": return i < 1 ? { c: "#4a3028" } : { c: M("#93482a", "#a35633", i / 6), saum: ["#b0653f", .06] };
      default: return { c: M("#43474e", "#50555d", i % 4 / 4) };
    }
  },
  fluegel: { schulter: [1.3, 5.5], spitze: [-4.2, 2.15], hoehe: 2.05, bogen: .055, schulterfedern: .72, schirm: .66, ende: .34, flanke: -.08 },
  offen: { ort: [1.4, 5.1, 1.4], arm: 3.1, hand: 1.8, hs: [5.45, 5.95, 5.95, 5.75, 5.24, 4.84, 4.54, 4.34, 4.13, 4.03], breite: .82, tiefe: 3.9, nAS: 9, winkel: [12, 84, .8] },
  schwanz: { ort: [-2.75, 2.9], n: 12, laengen: [5.6, 5.8, 5.8, 5.8, 5.7, 5.5], breite: .80, ruhe: 4, winkel: 32 },
  schlag: { amp: 54, hub: 12, falte: 48 },
  haltungen: { ruhe: {}, flug: { kette: [[-3.6, 4.6], [-2.5, 4.65, .98], [-1.1, 4.8, 1.38], [.4, 4.95, 1.6], [1.6, 5.25, 1.3], [2.5, 5.55, 1.3], [3.05, 5.75]], schwanz: -2, beine: false, faecher: 22 } },
  /* Zittern mit dem Schwanz */
  bilder(l) { const h = this.haltungen.ruhe, k = { gier: -20, neig: 6 }; return [...l, { id: "x0", haltung: { ...h, schwanz: -10 }, blick: k }, { id: "x1", haltung: { ...h, schwanz: 6 }, blick: k }]; },
});
