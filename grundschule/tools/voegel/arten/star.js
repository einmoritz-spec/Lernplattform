/* Star. 21 cm, Spannweite 39 cm. Prachtkleid schillernd mit gelbem Schnabel, Schlichtkleid (star-winter) dicht geperlt. Kurzer Schwanz, spitze dreieckige Flügel */
{
  const schiller = (p, w) => { const f = p.kopf > .3 ? M("#241f33", "#23333a", w) : M(M("#173229", "#1d4034", w), M("#2a2140", "#1c3042", w), weich(.35, .75, rausch(p.x * .55 + 4, p.y * .55 + 2) + (p.v > 0 ? .12 : -.08))); return M(f, "#1a1c20", .25); };
  const perle = (p, haeufig, farbe, wo = .80, g = {}) => p.w < haeufig ? { muster: [farbe, 3, wo], b: .32, l: 1.15, ...g } : {};
  const fluegel = saum => (g, i, n, seite) => {
    if (seite === "u") return g === "ST" || g === "HS" || g === "AS" ? { c: "#6d6862" } : { c: "#8d857a", saum: ["#b7ad9d", .12] };
    switch (g) {
      case "HS": return { c: "#393331", saum: [saum, .10] };
      case "AS": case "TF": return { c: "#3b3532", saum: [saum, .13] };
      case "ST": return { c: "#35312f", saum: [saum, .10] };
      case "SF": return { c: M("#1a2f2b", "#221f33", i % 5 / 5), muster: [saum, 3, .94], glanz: .6 };
      default: return { c: "#2a3132", saum: [saum, .09], glanz: .8 };
    }
  };
  art("star", singvogel(gestellt(vergroessert(DROSSEL, .90), 9), {
    name: "Star", latein: "Sturnus vulgaris", laenge: 21, groesse: 56, nah: 5, singt: true,
    plus: [[4.55, 11.72, .25, 1.0, .72, .72, .8]],
    schnabel: { ort: [.98, -.14], winkel: -9, laenge: 2.5, bogen: 0, form: [[0, .36, -.36, .34, -.03], [.35, .28, -.27, .25, -.03], [.75, .13, -.15, .14, -.03], [1, -.01, -.05, .03, -.03]], farbe: (t, h) => M(h < .5 ? "#8a8f86" : "#c0a03c", "#cdb04a", weich(.02, .22, t)) },
    auge: { ort: [.46, .10], r: .16 },
    farbe(p) {
      const { x, y, v, w } = p, g = { glanz: 1.25 };
      if (v > .1 && p.kopf < .3) return flaum(schiller(p, p.r), { ...g, ...perle(p, .30, "#8d7753", .88) });
      if (x < -3.2 && v < .1) return flaum(schiller(p, p.r), { ...g, ...perle(p, .45, "#b5a68a", .84) });
      return flaum(schiller(p, p.r), g);
    },
    schwinge: fluegel("#6b563f"),
    bein: { farbe: "#9a5f4a", hoseFarbe: "#20302c", lauf: 3.0 },
    fluegel: { schulter: [3.4, 8.9], spitze: [-7.5, 4.6], hoehe: 4.0, schirm: .58, schulterfedern: .6 },
    offen: { ort: [2, 9.4, 2.1], arm: 4.6, hand: 3.4, hs: [9.6, 9.9, 9.4, 8.6, 7.7, 6.9, 6.2, 5.7, 5.4, 5.2], tiefe: 5.4, winkel: [6, 84, .9], breite: .8 },
    schwanz: { laengen: [5.7, 5.8, 5.9, 6, 6, 5.9], breite: 1.35, winkel: 26 },
    haltungen: { singen: { nick: 16, schnabel: 24, schwanz: 14 } },
    schlag: { amp: 44, hub: 6, falte: 40 },
  }));
  art("star-winter", { ...ARTEN.star, name: "Star, Winter", schwinge: fluegel("#a07f52"),
    schnabel: { ...ARTEN.star.schnabel, farbe: t => M("#3f3a35", "#2a2624", t) },
    farbe(p) {
      const { x, y, v, kx, ky, w } = p, g = { glanz: .9 }, c = schiller(p, p.r);
      if (kx > -1.2 && ky > -1.0) return ky > .35 ? flaum(c, { ...g, ...perle(p, .5, "#8f7a58", .80) }) : flaum(M("#3d3833", c, .55), { ...g, ...perle(p, .6, "#b9ae98", .74) });
      if (v > .1) return flaum(c, { ...g, ...perle(p, .5, "#b2925f", .80) });
      return flaum(c, { ...g, ...perle(p, .55, "#cfc8b8", .80) });
    } });
}
