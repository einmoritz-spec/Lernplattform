/* Buchfink, Männchen im Frühling. 15 cm, Spannweite 26 cm. Grundform der Finken */
art("buchfink", {
  name: "Buchfink", latein: "Fringilla coelebs", laenge: 15, groesse: 46, nah: 4.6, singt: true,
  kette: [[-3.7, 2.3, .55, 1.05], [-2.5, 2.65, 1.2, 1.05], [-1.0, 3.2, 1.86, 1.04], [.5, 4.1, 2.2, 1], [1.6, 5.2, 2.0, .98], [2.1, 6.3, 1.63, .95], [2.45, 7.05, 1.34, .93]],
  halsAb: 4.1, kopfAb: 5.2,
  plus: [[3.1, 6.98, 0, .85, .75, .72, .6], [1.75, 7.2, 0, 1.15, 1.12, .95, .5], [2.35, 4.6, 0, 1.55, 1.5, 1.5, .9]],
  schnabel: { ort: [.98, -.08], winkel: -6, laenge: 1.22, unter: .93, form: [[0, .44, -.36, .40, -.06], [.25, .39, -.32, .34, -.07], [.55, .26, -.21, .22, -.06], [.82, .11, -.10, .10, -.05], [1, -.02, -.05, .02, -.03]], farbe: (t, h, z, ob) => M(M("#7f8fa1", "#94a2b0", h), "#22272e", weich(.62, .95, t)) },
  auge: { ort: [.40, .13], r: .18, farbe: "#22150d" },
  bein: { ort: [-.35, 2.2, .85], lauf: 1.6, dicke: .10, zehe: 1.0, farbe: "#7a5f55", hose: .62, hoseFarbe: "#cdb3a6", hoseFeder: .5, fuss: [.35, 0], neig: 38 },
  feder: { kopf: .24, rumpf: .42 },
  farbe(p) {
    const { x, y, v, w, r } = p, q = (r - .5) * .22, b = .34, kx = p.kx + (w * 7 % 1 - .5) * .13, ky = p.ky + (w * 13 % 1 - .5) * .13;
    /* Kopf: Haube und Nacken blaugrau, Gesicht rostrosa, Stirn schwarz */
    const haube = flaeche([[1.05, .35], [.55, .48], [.1, .50], [-.35, .28], [-.62, -.25], [-.95, -1.05], [-1.9, -1.3], [-2.6, .3], [-.6, 1.8], [1.0, 1.3]], kx + q * .4, ky + q * .4, .10);
    if (kx > .72 && ky > .06 && ky < .95) return { c: M("#24211f", "#3a3432", w), b, l: .8 };
    if (haube > .5) return { c: M("#53646f", "#66767f", w), b };
    const bauch = weich(3.7, 1.9, y + x * .75 + q * 2), stelle = kx > -1.6 && ky > -1.1;
    if (stelle) return { c: M(M("#875039", "#986047", w), M("#935844", "#a66c54", w), weich(-.5, -1.9, ky + q)), b };
    if (v > .22 + q && x < 1.9) return x < -1.9 + q ? { c: M("#697042", "#7b8050", w), b } : { c: M("#61402c", "#75503a", w), b };
    return { c: M(M("#935844", "#a66c54", w), M("#cfc1b8", "#dfd7d1", w), weich(-.1, -2.0, x + q * 2) * .95), b };
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "HS" || g === "AS" ? { c: (t, q) => q > .2 && t < .6 ? "#dad8d4" : "#85817d" } : g === "ST" ? { c: i === 5 ? "#efeeea" : "#7a7775" } : { c: "#e8e6e1" };
    switch (g) {
      case "HS": return { c: (t, q) => i > 2 && t < .38 && t > .22 ? "#f1efe6" : q > .55 && t < .82 ? "#a9ac78" : "#2b2725" };
      case "AS": return { c: (t, q) => t < .34 ? "#eeece2" : q > .5 ? "#a5a874" : "#2e2a28" };
      case "TF": return { c: "#312b28", saum: ["#a58d72", .16] };
      case "HD": return { c: "#26221f" };
      case "GD": return { c: (t) => t > .70 ? "#f0eddf" : "#25211f" };
      case "MD": return { c: M("#f4f3ee", "#e6e5e0", i % 3 / 3) };
      case "KD": return i < 12 ? { c: M("#4f5b67", "#414a54", i % 3 / 3) } : { c: "#e9e8e4" };
      case "ST": return i < 1 ? { c: "#5d6066", saum: ["#8b8c86", .12] } : i > 3 ? { c: (t, q) => t > (i === 5 ? .32 : .6) ? "#f2f1ed" : "#25211f" } : { c: "#25211f" };
      default: return { c: M("#61402c", "#75503a", i % 5 / 5) };
    }
  },
  fluegel: { schulter: [1.75, 4.65], spitze: [-5.3, 2.0], hoehe: 2.35, bogen: .065, schulterfedern: .75, schirm: .69, ende: .36, flanke: -.08 },
  offen: { ort: [1.4, 5.1, 1.5], arm: 3.3, hand: 1.9, hs: [6.0, 6.5, 6.6, 6.5, 6.0, 5.3, 4.9, 4.7, 4.5, 4.4], breite: .86, tiefe: 4.2, nAS: 9, winkel: [12, 84, .8] },
  schwanz: { ort: [-3.4, 2.45], n: 12, laengen: [5.6, 5.8, 6.1, 6.3, 6.4, 6.3], breite: .85, ruhe: 4, winkel: 16 },
  schlag: { amp: 52, hub: 12, falte: 48 },
  haltungen: { ruhe: {}, flug: { kette: [[-3.8, 4.6], [-2.5, 4.65, 1.05], [-1, 4.8, 1.55], [.6, 5.0, 1.75], [1.9, 5.35, 1.36], [2.9, 5.65, 1.4], [3.5, 5.9]], schwanz: 0, beine: false, faecher: 20 } },
});
/* Weibchen: olivgraubraun statt rostrot, Bauch hell, dieselben zwei weißen Flügelbinden, Bürzel grünlich */
art("buchfink-w", {
  ...ARTEN.buchfink, name: "Buchfink, Weibchen",
  schnabel: { ...ARTEN.buchfink.schnabel, farbe: (t, h, z, ob) => M(M("#a08f80", "#7d6f65", h), "#4a4039", weich(.6, .95, t)) },
  bein: { ...ARTEN.buchfink.bein, hoseFarbe: "#c2bbae" },
  farbe(p) {
    const { x, y, v, w, r } = p, q = (r - .5) * .22, b = .34, kx = p.kx + (w * 7 % 1 - .5) * .16, ky = p.ky + (w * 13 % 1 - .5) * .16;
    if (kx > -1.5 && ky > -1.15) {
      const seite = weich(.2, .55, ky) * weich(1.2, .3, kx) + weich(-.45, -.95, kx) * .6, auge = oval(.42, .13, .42, .34, kx, ky, .4), strich = linie([[.35, .1], [-.75, -.05]], kx, ky, .12) * .45, kehle = weich(-.4, -1, ky);
      return { c: M(M(M(M("#8b7f6d", "#7d715f", w), "#665a48", Math.min(1, seite)), "#b8ab98", Math.max(auge * .5 * (1 - strich), kehle * .5)), "#584f40", strich), b };
    }
    if (v > .22 + q && x < 1.9) return x < -1.9 + q ? { c: M("#6d7148", "#7d8056", w), b } : { c: M("#6b6350", "#7a705c", w), b };
    const bauch = Math.max(weich(-.1, -2, x + q * 2), weich(1.2, .4, p.z) * weich(4.4, 2.8, y));
    return { c: M(M("#9e907d", "#ad9f8d", w), M("#cdc7bb", "#dad5ca", w), bauch * .9), b };
  },
  schwinge(g, i, n, seite) {
    if (g === "KD" && seite === "o") return i < 12 ? { c: M("#6b6656", "#5e594b", i % 3 / 3) } : { c: "#dcdacf" };
    if (g === "MD" && seite === "o") return { c: M("#eeece2", "#dfddd2", i % 3 / 3) };
    if (g === "ST" && i < 1 && seite === "o") return { c: "#5c584c", saum: ["#85816a", .12] };
    if (g === "SF") return { c: M("#6b6350", "#7a705c", i % 5 / 5) };
    if (g === "TF") return { c: "#38322c", saum: ["#a09a78", .16] };
    return ARTEN.buchfink.schwinge(g, i, n, seite);
  },
});
