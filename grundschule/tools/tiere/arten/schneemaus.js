/* Schneemaus, 12 cm und langer heller Schwanz. Vom Feldhamster: schlanker, grau, heller Bauch, lange Schnurrhaare */
{
  const H = TIERE.feldhamster, dünn = (P, r) => P.map(([x, y, q, ...z]) => [x, y, q * r, ...z]);
  const farbe = p => { const { y, teil, u, v, kx, ky, w, r } = p, d = r * .5 + w * .5, hell = M("#eeebe5", "#d6d1c9", w), grau = M("#a0978b", "#7b7268", d);
    if (teil === "schwanz") return { c: M("#eadfd6", "#cdbfb3", w), l: .3 }; if (teil === "kopf" || teil === "kiefer") { let c = M(grau, hell, weich(-.25, -.7, ky)); c = M(c, "#d9c6bb", weich(2, 2.4, kx) * .5); return { c, l: kx > 1.4 ? .5 : .8, b: .17, wirr: .3 }; }
    if (teil === "vorn" || teil === "hinten") return { c: M(grau, "#ead9cf", weich(.4, .7, u)), l: u > .5 ? .4 : .9, b: .18 }; const c = M(M("#7d746a", "#a59c90", weich(.85, .1, v) + (d - .5) * .5), hell, weich(-.25, -.65, v)); return { c, spitze: w > .85 && v > .1 ? "#5a5149" : null, l: 1, b: .13, wirr: .45 }; };
  tier("schneemaus", masse({ ...H, name: "Schneemaus", latein: "Chionomys nivalis", farbe, rumpf: dünn(H.rumpf, .94), hals: dünn(H.hals, .92), kopf: dünn(H.kopf, .94), plus: [], schwanz: { p: [[-11, 4.6, .55], [-16, 2.8, .45], [-21, 1.4, .34], [-25.5, .8, .16]] },
    ohr: { ...H.ohr, laenge: 2.7, breite: 2.8, farbe: (t, x, inn, w) => inn ? M("#c9a698", "#b08f82", w) : M("#978c80", "#776d62", w) }, nase: { ...H.nase, farbe: "#c99a8e" }, haar: { ...H.haar, laenge: 1.3 }, rand: 2.1 }, .5));
}
