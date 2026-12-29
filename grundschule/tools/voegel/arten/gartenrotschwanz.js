/* Gartenrotschwanz, Männchen. 14 cm, Spannweite 22,5 cm */
art("gartenrotschwanz", {
  name: "Gartenrotschwanz", latein: "Phoenicurus phoenicurus", laenge: 14, groesse: 44, nah: 4.8, singt: true,
  kette: [[-2.95, 2.75, .5, 1.03], [-2.05, 3.25, 1.05, 1.03], [-.95, 4.0, 1.55, 1.03], [.3, 5.0, 1.88, 1], [1.2, 6.1, 1.74, .98], [1.65, 7.1, 1.42, .96], [1.95, 7.7, 1.27, .94]],
  halsAb: 4.1, kopfAb: 5.2,
  plus: [[2.6, 7.6, 0, .85, .66, .7, .6], [1.65, 5.6, 0, 1.35, 1.3, 1.35, .8]],
  schnabel: { ort: [1.08, -.09], winkel: -5, laenge: 1.15, unter: .95, form: [[0, .20, -.17, .21, -.02], [.3, .15, -.13, .15, -.02], [.7, .08, -.07, .07, -.02], [.92, .02, -.04, .03, -.02], [1, -.04, -.05, .01, -.04]], farbe: (t, h) => M("#1a1a1c", "#36363a", h * .7) },
  auge: { ort: [.42, .10], r: .175, farbe: "#1d130c" },
  bein: { ort: [-.35, 2.95, .72], lauf: 2.15, dicke: .085, zehe: 1.0, farbe: "#232124", hose: .52, hoseFarbe: "#c2a78c", hoseFeder: .45, fuss: [.4, 0], neig: 26 },
  feder: { kopf: .23, rumpf: .41 },
  farbe(p) {
    const { x, y, v, w, r } = p, q = (r - .5) * .22, b = .34, kx = p.kx + (w * 7 % 1 - .5) * .13, ky = p.ky + (w * 13 % 1 - .5) * .13;
    /* weiße Stirn, Gesicht und Kehle schwarz, Scheitel und Rücken aschgrau, Brust orangerot */
    if ((x + 1.55) * .75 + (y - 3.65) * .66 < q) return { c: v < -.2 && x > -2.7 ? M("#b98a5e", "#c79a6e", w) : M("#93482a", "#a45733", w), b };
    if (linie([[1.0, .44], [.62, .66], [.15, .68], [-.25, .52]], kx, ky, .13) > .5 && ky > .36) return { c: M("#d8d6d3", "#ebe9e6", w), b, l: .85 };
    if (kx > .9 && ky > .18 || kx > -.62 && ky <= .40 && ky > -1.5 + q * 2 + Math.max(0, .3 - kx) * .75 && kx > -.62 - (ky + .5) * .1) return { c: M("#18181a", "#252527", w), b };
    if (kx > -1.4 && ky > -.9 && (v > -.1 || ky > 0) || v > .18 + q && x < 1.5) return { c: M("#676b73", "#757981", w), b };
    return { c: M(M("#a55a30", "#b56a3c", w), M("#cdc2b4", "#dcd3c7", w), weich(3.9, 2.8, y - x * .35 + q * 2)), b };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#817c78" } : g === "ST" ? { c: i < 1 ? "#5b4339" : "#a5633f" } : { c: "#b48863" };
    switch (g) {
      case "HS": case "AS": return { c: "#3f3935", saum: ["#6e6259", .12] };
      case "TF": return { c: "#403a36", saum: ["#84756a", .18] };
      case "GD": case "HD": return { c: "#443f3c", saum: ["#7b716a", .18] };
      case "ST": return i < 1 ? { c: "#4a3028" } : { c: M("#93482a", "#a35633", i / 6), saum: ["#b0653f", .06] };
      default: return { c: M("#62666e", "#70747c", i % 4 / 4) };
    }
  },
  fluegel: { schulter: [1.3, 5.5], spitze: [-4.2, 2.15], hoehe: 2.05, bogen: .055, schulterfedern: .72, schirm: .66, ende: .34, flanke: -.08 },
  offen: { ort: [1.4, 5.1, 1.4], arm: 3.1, hand: 1.8, hs: [4.53, 4.95, 4.95, 4.78, 4.36, 4.03, 3.78, 3.61, 3.44, 3.36], breite: .82, tiefe: 3.9, nAS: 9, winkel: [12, 84, .8] },
  schwanz: { ort: [-2.75, 2.9], n: 12, laengen: [5.6, 5.8, 5.8, 5.8, 5.7, 5.5], breite: .80, ruhe: 4, winkel: 32 },
  schlag: { amp: 54, hub: 12, falte: 48 },
  haltungen: { ruhe: {}, flug: { kette: [[-3.6, 4.6], [-2.5, 4.65, .98], [-1.1, 4.8, 1.38], [.4, 4.95, 1.6], [1.6, 5.25, 1.3], [2.5, 5.55, 1.3], [3.05, 5.75]], schwanz: -2, beine: false, faecher: 22 } },
  /* Zittern mit dem Schwanz */
  bilder(l) { const h = this.haltungen.ruhe, k = { gier: -20, neig: 6 }; return [...l, { id: "x0", haltung: { ...h, schwanz: -10 }, blick: k }, { id: "x1", haltung: { ...h, schwanz: 6 }, blick: k }]; },
});
