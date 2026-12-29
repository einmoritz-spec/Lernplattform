/* Haussperling, Männchen im Brutkleid. 15 cm, Spannweite 24 cm */
art("haussperling", {
  name: "Haussperling", latein: "Passer domesticus", laenge: 15, groesse: 44, nah: 4.6, singt: true,
  kette: [[-3.7, 2.3, .55, 1.05], [-2.5, 2.65, 1.2, 1.05], [-1, 3.2, 1.86, 1.04], [.5, 4.1, 2.2, 1], [1.6, 5.2, 2, .98], [2.1, 6.3, 1.67, .95], [2.45, 7.05, 1.41, .93]],
  halsAb: 4.1, kopfAb: 5.2,
  plus: [[3.1, 6.98, 0, .89, .79, .76, .6], [1.75, 7.2, 0, 1.21, 1.18, 1, .5], [2.35, 4.6, 0, 1.55, 1.5, 1.5, .9]],
  schnabel: { ort: [.95, -.08], winkel: -8, laenge: 1.25, unter: .92, bogen: -.02, form: [[0, .45, -.38, .42, -.10], [.2, .43, -.36, .39, -.13], [.45, .34, -.29, .3, -.12], [.75, .17, -.18, .17, -.10], [.92, .03, -.11, .07, -.09], [1, -.07, -.09, .02, -.08]], farbe: (t, h) => M("#1f1e1f", "#38373a", h * .7) },
  auge: { ort: [.40, .12], r: .17, farbe: "#22150d" },
  bein: { ort: [-.35, 2.2, .85], lauf: 1.6, dicke: .1, zehe: 1, farbe: "#8d6a5e", hose: .62, hoseFarbe: "#a59b8d", hoseFeder: .5, fuss: [.35, 0], neig: 38 },
  feder: { kopf: .24, rumpf: .42 },
  farbe(p) {
    const { x, y, v, w, r } = p, q = (r - .5) * .22, b = .34, kx = p.kx + (w * 7 % 1 - .5) * .13, ky = p.ky + (w * 13 % 1 - .5) * .13;

    /* Scheitel grau, dahinter kastanienbraun bis zur Halsseite, Wange hellgrau, Zügel und Latz schwarz */
    if (kx > .48 && ky > -.12 + (1 - kx) * .3 && ky < .32 || kx > .15 && kx < .62 && ky > .30 && ky < .40 || oval(.4, .1, .34, .24, kx, ky) > .5) return { c: M("#1d1b1b", "#2b2827", w), b, l: .8 };
    if (kx < .3 && kx > .0 && ky > .30 && ky < .48 && w > .4) return { c: "#cfcac0", b, l: .7 };
    if (flaeche([[1.6, -.05], [.62, -.38], [.42, -.95], [.25, -1.6], [.0, -2.5], [.8, -3.1], [2.2, -2.6], [2, -1]], kx + q * .8, ky + q * .8, .08) > .5) return { c: M("#201e1e", "#2f2c2a", w), saum: ky < -1.2 ? ["#6d6760", .10 + .14 * r] : ["#2b2827", .05], b };
    if (ky > .40 + Math.max(0, -kx) * .32 && kx > -.92) return { c: M("#6a6764", "#787572", w), b };
    if (kx < .32 && ky > -.05 - Math.max(0, -kx - .4) * 1.1 && kx > -1.35 || kx < -.82 && ky > -1.55 && kx > -1.5 && p.z > .5) return { c: M("#653725", "#77442e", w), b };
    if (kx > -1.15 && ky > -1.25) return { c: M("#aaa69e", "#bcb8b0", w), b };
    if (v > .22 + q && x < 1.9) return x < -1.7 + q ? { c: M("#6f685c", "#7e776a", w), b } : { c: M("#7d5b40", "#8d6b4e", w), muster: ["#2b2420", 1, .34], b: .42, l: 1.3 };
    return { c: M(M("#908a80", "#a09a8f", w), "#b9b3a8", weich(1.0, .3, p.z) * .7 + weich(-1, -3, x) * .3), b };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: "#8b857d" } : g === "ST" ? { c: "#7d766c" } : { c: "#bdb6ab" };
    switch (g) {
      case "HS": return { c: (t, q) => q > .45 && (t < .4 || t > .5) ? "#957555" : "#3a322c" };
      case "AS": return { c: (t, q) => q > .35 ? "#8d6343" : "#362e29" };
      case "TF": return { c: "#2c2622", saum: ["#a07a55", .30] };
      case "HD": return { c: "#3a322c", saum: ["#7d6048", .15] };
      case "GD": return { c: "#2e2723", saum: ["#96683f", .30] };
      case "MD": return { c: (t) => t > .55 ? "#dcd8ce" : "#2c2623" };
      case "KD": return { c: M("#6a3824", "#7b442d", i % 3 / 3) };
      case "ST": return { c: "#463e37", saum: ["#7b6e5e", .12] };
      default: return { c: i % 3 === 1 ? "#a58562" : M("#7d4f34", "#8b6344", i % 5 / 5), muster: ["#241e1b", 6, .15] };
    }
  },
  fluegel: { schulter: [1.75, 4.65], spitze: [-5.3, 2], hoehe: 2.35, bogen: .065, schulterfedern: .75, schirm: .69, ende: .36, flanke: -.08 },
  offen: { ort: [1.4, 5.1, 1.5], arm: 3.07, hand: 1.77, hs: [5.58, 6.04, 6.14, 6.04, 5.58, 4.93, 4.56, 4.37, 4.19, 4.09], breite: .86, tiefe: 4.2, nAS: 9, winkel: [12, 84, .8] },
  schwanz: { ort: [-3.4, 2.45], n: 12, laengen: [5.3, 5.4, 5.5, 5.5, 5.5, 5.4], breite: .85, ruhe: 4, winkel: 16 },
  schlag: { amp: 52, hub: 12, falte: 48 },
  haltungen: { ruhe: {}, flug: { kette: [[-3.8, 4.6], [-2.5, 4.65, 1.05], [-1, 4.8, 1.55], [.6, 5, 1.75], [1.9, 5.35, 1.36], [2.9, 5.65, 1.4], [3.5, 5.9]], schwanz: 0, beine: false, faecher: 20 } },
});
