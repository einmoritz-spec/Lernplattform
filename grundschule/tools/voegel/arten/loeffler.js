/* braucht: weissstorch */
/* Löffler. 86 cm, Spannweite 128 cm. Weißer Schreitvogel mit breitem Löffelschnabel, den er im flachen Wasser hin und her schwenkt; im Prachtkleid Schopf und gelber Brustfleck */
art("loeffler", nach(ARTEN.weissstorch, .82, { name: "Löffler", latein: "Platalea leucorodia", laenge: 86, groesse: 92, bein: { farbe: "#1f1f21" }, auge: { farbe: "#8a2a1e", ring: "#d8c07a", pupille: .5 },
  schnabel: { laenge: 16.5, winkel: -24, flach: true, form: [[0, 1.2, -1.0, 1.1, -.2], [.2, .7, -.6, .85, -.1], [.55, .4, -.35, .8, 0], [.72, .34, -.3, 1.1, 0], [.84, .32, -.28, 1.9, 0], [.93, .28, -.24, 2.1, 0], [1, .05, -.05, 1.1, 0]], farbe: t => t > .88 ? "#d3b050" : "#232325" },
  farbe: zonen([[p => p.s > .86 && p.kx > .86 && p.ky < .2, "#d0ad55", "#dbbd6c", { kahl: true }], [p => p.x > 7 && p.s > .5 && p.s < .66 && p.v < .3 && p.y < 53, "#d2b36c", "#dec588"], [immer, "#e4e2dc", "#edebe6"]], .8),
  schwinge: () => ({ c: "#e6e4de", saum: ["#d3d1ca", .07] }),
  zusatz(v) { const k = v.kopf; [[8, 214, .5], [7.4, 206, .62], [6.6, 222, .34], [6, 198, .74]].forEach(([l, w, h], i) => { const d = [Math.cos(w * G), Math.sin(w * G)], x = k.x - k.r * .6, y = k.y + k.r * h; for (const s of [1, -1]) v.feder(l, .8, 8, 2, (t, q) => ({ p: [x + d[0] * l * t, y + d[1] * l * t - 1.2 * t * t + q * .4 * (1 - .5 * t), (i % 2 - .5) * .7 + s * .04], n: V.norm([0, .35, s]) }), F("#ddd2b4"), {}, KN - .001, 1); }); } }));
Vogel.kuehl("loeffler");
