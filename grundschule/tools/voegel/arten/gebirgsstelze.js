/* Gebirgsstelze, Männchen im Brutkleid. 19 cm, Spannweite 26,5 cm. Sehr langer Schwanz */
art("gebirgsstelze", {
  name: "Gebirgsstelze", latein: "Motacilla cinerea", laenge: 19, groesse: 50, nah: 5, singt: true,
  kette: [[-4.21, 3.67, .41, 1.02], [-3.04, 3.72, .96, 1.03], [-1.37, 3.87, 1.47, 1.03], [.39, 4.31, 1.71, 1], [1.57, 5.14, 1.52, .97], [2.21, 6.12, 1.22, .95], [2.55, 6.71, 1.11, .93]],
  halsAb: 4.1, kopfAb: 5.2,
  plus: [[3.09, 6.62, 0, .78, .59, .61, .59], [1.91, 4.61, 0, 1.27, 1.18, 1.23, .78]],
  schnabel: { ort: [1.08, -.10], winkel: -6, laenge: 1.32, unter: .95, form: [[0, .20, -.17, .21, -.02], [.3, .15, -.13, .15, -.02], [.7, .08, -.07, .07, -.02], [.92, .02, -.04, .03, -.02], [1, -.04, -.05, .01, -.04]], farbe: (t, h) => M("#1d1d20", "#3a3b40", h * .7) },
  auge: { ort: [.42, .08], r: .165, farbe: "#1d130c" },
  bein: { ort: [-.3, 2.89, .75], lauf: 1.98, dicke: .085, zehe: 1.05, farbe: "#a3857a", hose: .52, hoseFarbe: "#c6bd8a", hoseFeder: .45, fuss: [.55, 0], neig: 28 },
  feder: { kopf: .22, rumpf: .40 },
  farbe(p) {
    const { x, y, v, w, r } = p, q = (r - .5) * .22, b = .34, kx = p.kx + (w * 7 % 1 - .5) * .13, ky = p.ky + (w * 13 % 1 - .5) * .13;
    /* oben schiefergrau, Überaugen- und Bartstreif weiß, Kehle schwarz, Brust und Steiß gelb, Bürzel grüngelb */
    if (linie([[.95, .26], [.45, .42], [-.15, .40], [-.75, .16]], kx, ky, .085) > .5 || linie([[1.0, -.34], [.5, -.46], [-.05, -.62], [-.45, -.86]], kx, ky, .10) > .5) return { c: M("#d6d4cf", "#e8e6e1", w), b, l: .85 };
    if (flaeche([[1.8, -.40], [.75, -.50], [.15, -.68], [-.38, -1.0], [.05, -1.7], [.9, -2.0], [1.9, -1.4]], kx + q * .4, ky + q * .4, .06) > .5) return { c: M("#1b1b1c", "#2a2a2b", w), b };
    if (kx > -.36 && ky > -1.5 && ky < -.45 + .1 * kx) return { c: M("#1b1b1c", "#2a2a2b", w), b };
    if (kx > -1.3 && ky > -.95 && (ky > -.62 + .3 * kx || kx < -.3) || kx < -.35 && ky > -1.9 && p.z > .3) return { c: M(M("#66696e", "#73767b", w), "#55575b", kx > .5 && ky > -.1 ? .6 : 0), b };
    if (x < -2.7 + (y - 3.7) * .4) return { c: v > .2 ? M("#8f8b3c", "#a09b46", w) : M("#c3a930", "#d0b740", w), b };
    if (v > .16 + q && x < 2) return { c: M("#63666b", "#707378", w), b };
    return { c: M(M("#c4aa32", "#d2b944", w), M("#cfc9ae", "#ded9c4", w), oval(-.6, 3.6, 1.8, 1.1, x, y, .5) * weich(.5, 1.2, p.z) * .85), b };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#8d8c8d" } : g === "ST" ? { c: i > 3 ? "#e6e4e0" : "#38373a" } : { c: "#d5d3d0" };
    switch (g) {
      case "HS": return { c: (t, q) =>  "#2c2b2d", saum: ["#55545a", .06] };
      case "AS": return { c: (t, q) => t < .35 ? "#dedcd6" : "#2b2a2c" };
      case "TF": return { c: "#29282a", saum: ["#cfccc0", .20] };
      case "HD": return { c: "#29282a" };
      case "GD": return { c: "#2b2a2c", saum: ["#5d5c60", .24] };
      case "MD": return { c: "#2f2e31", muster: ["#5d5c60", 3, .74] };
      case "KD": return { c: M("#63666b", "#707378", i % 3 / 3) };
      case "ST": return i > 3 ? { c: "#e4e2de" } : { c: "#1d1c1e", saum: ["#3a393b", .06] };
      default: return { c: M("#63666b", "#707378", i % 5 / 5) };
    }
  },
  fluegel: { schulter: [1.71, 4.85], spitze: [-5.1, 3.48], hoehe: 1.91, bogen: .055, schulterfedern: .75, schirm: .84, ende: .32, flanke: -.06 },
  offen: { ort: [1.4, 5.2, 1.3], arm: 3.4, hand: 1.9, hs: [6.45, 6.65, 6.65, 6.45, 5.77, 5.09, 4.69, 4.4, 4.21, 4.11], breite: .84, tiefe: 4.1, nAS: 9, winkel: [12, 84, .8] },
  schwanz: { ort: [-3.92, 3.72], n: 12, laengen: [9.8, 9.9, 9.9, 9.8, 9.5, 9], breite: .80, ruhe: 3, winkel: 4 },
  schlag: { amp: 52, hub: 12, falte: 48 },
  haltungen: { ruhe: {}, flug: { kette: [[-4.3, 4.6], [-3.0, 4.6, .92], [-1.3, 4.7, 1.35], [.5, 4.9, 1.52], [1.9, 5.2, 1.2], [2.8, 5.5, 1.15], [3.4, 5.7]], schwanz: -1, beine: false, faecher: 14 } },
  /* Wippen mit dem langen Schwanz */
  bilder(l) { const h = this.haltungen.ruhe, k = { gier: -20, neig: 6 }; return [...l, { id: "x0", haltung: { ...h, schwanz: -13 }, blick: k }, { id: "x1", haltung: { ...h, schwanz: 13 }, blick: k }]; },
});
