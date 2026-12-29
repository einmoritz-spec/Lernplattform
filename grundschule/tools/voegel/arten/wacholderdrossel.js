/* Wacholderdrossel. 25,5 cm, Spannweite 41 cm. Kopf und Bürzel grau, Rücken kastanienbraun, Brust ockerfarben und dicht gefleckt */
art("wacholderdrossel", singvogel(gestellt(vergroessert(DROSSEL, 1.02), 5), {
  name: "Wacholderdrossel", latein: "Turdus pilaris", laenge: 25.5, groesse: 62, nah: 5, singt: true,
  schnabel: { farbe: t => M("#c79a35", "#4a4030", weich(.55, .95, t)) },
  auge: { r: .17 },
  farbe(p) {
    const { x, y, v, kx, ky, w, r } = p, fleck = (h, d, g) => w < g ? flaum(t => t > .45 ? d : h, { b: .36, l: 1.0, heb: .15 }) : flaum(h);
    if (kx > -1.45 && ky > -1.1 + .15 * kx) {
      if (linie([[1.0, .0], [.5, .06]], kx, ky, .13) > .5) return flaum("#23262a");
      if (linie([[.9, .2], [.45, .34], [-.2, .36]], kx, ky, .06) > .5) return flaum("#b3b8b9");
      if (ky < -.42 + .05 * w && kx > -.45) return fleck(M("#cdb78d", "#d9c8a4", w), "#3b3027", kx < .4 ? .35 : .08);
      return flaum(M("#767b7e", "#8a8f92", w * .7 + r * .3), kx > -.3 && ky > .5 && w > .7 ? { muster: ["#3d444b", 1, .3] } : {});
    }
    if (v > .15 + .15 * r) return x < -2.4 ? flaum(M("#7d8284", "#909597", w)) : flaum(M("#5f4334", "#71503e", w), { saum: ["#876552", .06] });
    const brust = weich(6.6, 8.6, y + (w - .5) * .8), h = M(M("#dcdad4", "#e8e6e0", w), "#c0914f", brust * .85);
    if (x < -3.6) return flaum(h);
    return fleck(h, M("#2b241f", "#41342a", r), .20 + .22 * weich(-.7, .1, v) + .12 * brust);
  },
  schwinge(g, i, n, seite) {
    if (seite === "u") return g === "ST" ? { c: "#5b5a5b" } : g === "HS" || g === "AS" ? { c: "#85817d" } : { c: "#e6e4df" };
    switch (g) {
      case "HS": case "HD": return { c: "#312d2c", saum: ["#6a6560", .08] };
      case "AS": return { c: "#3b3432", saum: ["#77706a", .10] };
      case "ST": return { c: "#201f21" };
      case "GD": return { c: "#573d31", saum: ["#8a7263", .10] };
      default: return { c: M("#5c4233", "#6c4c3b", i % 4 / 4), saum: ["#8b6a57", .09] };
    }
  },
  bein: { farbe: "#3d322b", hoseFarbe: "#cfccc4" }, schwanz: { winkel: 20 },
  offen: { hs: [6.6, 8.6, 9.4, 9.5, 9.2, 8.7, 8.2, 7.7, 7.4, 7.2] },
}));
