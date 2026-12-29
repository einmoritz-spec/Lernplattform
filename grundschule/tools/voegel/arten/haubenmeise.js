/* Haubenmeise. 11,5 cm, Spannweite 19 cm. Spitze schwarzweiß geschuppte Haube, weiße Wange mit schwarzem Bogen */
art("haubenmeise", singvogel(vergroessert(KLEINVOGEL, .97), {
  name: "Haubenmeise", latein: "Lophophanes cristatus", laenge: 11.5, groesse: 40, nah: 5.4, singt: true,
  farbe: zonen([
    [strich([[.95, .02], [.4, .08], [-.45, .10], [-.92, -.1], [-1.0, -.5], [-.72, -.86], [-.3, -.95]], .105), "#17191c", "#26292d"],
    [p => p.kx > .15 && p.ky < -.62 && p.ky > -1.5 && p.kz < .62, "#17191c", "#26292d"],
    [strich([[-1.25, .45], [-1.45, -.3], [-1.25, -1.05], [-.5, -1.4], [.4, -1.5]], .15), "#17191c", "#26292d"],
    [p => p.ky > .42 && p.kx > -1.2, "#e3e2dc", "#d3d2cb", p => ({ muster: ["#1c1e21", 4, .30] })],
    [p => p.kx > -1.35 && p.ky > -1.3, "#dcdbd4", "#eae9e2"],
    [p => p.v > .2 + .15 * p.r, "#77664f", "#87755c"],
    [p => p.z > .95 && p.y < 4.2, "#bda586", "#c9b395", { l: 1.4, b: .27 }],
    [immer, "#d8d1c3", "#e4ded1", { l: 1.4, b: .27 }],
  ]),
  /* Haube: schmale spitze Federn, vorn kurz, hinten lang, schwarz mit weißem Rand */
  zusatz(v) {
    const k = v.kopf, r = k.r; for (let i = 0; i < 9; i++) for (const s of [1, -1]) {
      const f = i / 8, l = r * misch(.55, 1.75, f ** .8), x = k.x + r * misch(.55, -.55, f), y = k.y + r * misch(.72, .80, Math.sin(f * 3)), w0 = misch(128, 118, f) * G, z0 = s * r * .14 * (1 - f * .4), n = 8;
      v.feder(l, r * .16, n, 2, (t, q) => { const w = w0 + t * .22, b = r * .15 * (1 - t * .75) * q; return { p: [x + Math.cos(w) * l * t - Math.sin(w) * b, y + Math.sin(w) * l * t + Math.cos(w) * b, z0 * (1 - t * .8) + s * .015 * (1 - q * q)], n: V.norm([-.2, .3, s]) }; }, (t, q) => Math.abs(q) > .55 || t > .93 ? F("#d9d8d1") : F("#1d1f22"), {}, KN - .001, 2);
    }
  },
  schwinge: schwingen({ HS: saum("#54493c", "#8a7a63", .14), AS: saum("#5a4e40", "#8f7e66", .14), ST: saum("#5d5142", "#85755e", .1), x: ["#77664f", "#87755c"] }, { x: "#d3cdbf" }),
  schwanz: { laengen: [4.7, 4.8, 4.8, 4.75, 4.65, 4.4] },
}));
