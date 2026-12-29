/* braucht: haubentaucher */
/* Rothalstaucher. 44 cm, Spannweite 82 cm. Kleiner als der Haubentaucher: rostroter Hals, weißgraue Wange, schwarze Kappe, Schnabel am Grund gelb; im Winter graubraun */
{
  const H = ARTEN.haubentaucher, m = .92, B = skaliert(H, m), kette = B.kette.map((p, i) => i > 4 ? [p[0] + .2, p[1] - [0, 0, 0, 0, 0, .3, 1.2, 2.2, 2.4][i], p[2] * 1.16, p[3]] : p), bau = { latein: "Podiceps grisegena", laenge: 44, strich: undefined, kette, plus: [[11.2, 16.6, 0, 1.8, 1.3, 1.15, 1.2], [9.2, 17.9, 0, 1.7, .9, 1.0, 1]], schnabel: { ort: [1.28, -.10], laenge: 4.0, farbe: t => t < .4 ? "#d3b23a" : "#1f1e1f" }, auge: { farbe: "#33200f", ring: "#1c1a1a", pupille: .5 } };
  const nur = f => (g, i, n, s) => f(g, i, n, s);
  art("rothalstaucher", nach(H, m, { name: "Rothalstaucher", ...bau,
    farbe: zonen([[p => p.s > .80 && p.ky > .16, "#1b1a1b", "#282728"], [p => p.s > .82 && p.ky > -.95 && p.kx > -1.05, "#c3c2be", "#d2d1cd"], [p => p.s > .52 || p.x > 6.4 && p.y > 1.4, "#83381f", "#94472c"], [p => p.v > .45, "#3b312b", "#4a3f38", { saum: ["#62554b", .1] }], [p => p.y > .8, "#8a7b70", "#9b8d82"], [immer, "#d8d5cf", "#e3e0db"]], .56), schwinge: nur(H.schwinge) }));
  art("rothalstaucher-winter", nach(H, m, { name: "Rothalstaucher im Winter", ...bau,
    farbe: zonen([[p => p.s > .80 && p.ky > .10, "#3b3633", "#494441"], [p => p.s > .82 && p.ky < -.35, "#dcdad5", "#e6e4e0"], [p => p.s > .52, "#99918a", "#a9a19a"], [p => p.v > .45, "#443b35", "#534942", { saum: ["#6a5e55", .1] }], [p => p.y > .8, "#9b9189", "#aba199"], [immer, "#dad7d2", "#e5e2de"]], .56), schwinge: nur(H.schwinge) }));
}
