/* Fischotter: langer Walzenkörper, Hals so dick wie der Kopf, flacher breiter Schädel, dicker spitz zulaufender Schwanz, Schwimmpfoten. Einheit rund 1,3 cm */
"use strict";
const { bau, auf, M, schnurr } = require("../koerper.js"), mi = (a, b, t) => a + (b - a) * t;
module.exports = bau({
  name: "Fischotter", latein: "Lutra lutra", laenge_cm: 70, massstab: 1.3, bauart: "marder",
  rumpf: [[-21.4, 13.4, 7.2, 3.3], [-17, 16.6, 5.8, 5.0], [-11, 18.2, 5.6, 5.8], [-4, 17.6, 5.2, 5.7], [3, 15.9, 4.7, 5.5], [8, 15.2, 5.0, 5.2], [11.5, 15.0, 6.0, 4.8]],
  hals: [[7, 10.6, 4.7, 4.9], [13, 12.4, 4.3, 4.5], [18.8, 14.4, 3.8, 4.0]], kopfgelenk: [18.8, 14.6],
  teile: [{ k: "kopf", e: [[23.6, 13.7, 0], [4.2, 2.1, 2.7], 0], w: 1.4 }],
  kopf: [[19.8, 15.2, 3.3, 3.9], [22.6, 15.4, 2.85, 4.0], [25.2, 15.1, 2.35, 3.4], [27.2, 14.75, 1.9, 2.75], [28.6, 14.6, 1.6, 2.25]],
  backen: [[27.7, 14.1, 1.35], [1.55, 1.1, 1.35], -4], nase: [[29.75, 15.4], [.72, .66, 1.05], -16], nasenfarbe: [44, 34, 31],
  maul: { x: 26.3, y: x => 13.2 + .03 * (x - 26.3), kinn: 28.5, dick: .66, breit: 1.2, linie: [58, 42, 34] },
  ohr: { ort: [20.8, 17.2, 3.55], hoch: .95, breit: 1.15, dick: .36, fein: .5, neig: -14, aus: 42, dreh: 44, spitz: 0 },
  auge: { ort: [25.8, 16.6, 2.15], r: .76, tief: .56, iris: [38, 24, 16], ring: [18, 13, 11], um: [58, 42, 32], pupille: .47, richt: [.66, .34, .67] },
  vorn: { g: [[7.6, 9.8, 3.3], [5.2, 6.2, 4.3], [6.9, 2.7, 4.1], [7.8, 1.1, 4.2]], r: [3.3, 2.2, 1.45, 1.2], fuss: "hand", lang: 2.6, breit: 1.6, dick: 1.25 },
  hinten: { g: [[-14, 11.0, 3.2], [-8.6, 6.8, 4.7], [-15.8, 3.1, 4.4], [-11.6, 1.1, 4.5]], r: [5.0, 2.9, 1.6, 1.25], flach: .66, fuss: "hand", lang: 3.3, breit: 1.9, dick: 1.25 },
  schwanz: { g: [[-19.6, 11.2, 0], [-25, 8.8, 0], [-31, 6.4, 0], [-37, 4.5, 0], [-43, 3.1, 0], [-48.5, 2.3, 0]], r: [3.7, 3.0, 2.35, 1.75, 1.2, .5] },
  krallen: [88, 74, 62], kralle: .5, sohle: [84, 64, 54], fein: { pfote: 4 }, schnurr: schnurr(28.5, 14.0, 1.85, 20, 4.2), beinstrich: [8, 5], haarab: .6,
  fell(p, n, g, z) {
    const [x, y] = p, s = Math.abs(p[2]), r = z.rauschen, f = r(.7) - .5, o = auf(-.4, .9, n[1]);
    let a = M([78, 62, 50], [54, 41, 33], o), b = M([108, 88, 71], [80, 62, 49], o), l = 2.3, d = .66, dunkel = .3 * o, steif = .16;
    const u = auf(-.35, -.85, n[1] + f * .2); a = M(a, [116, 101, 86], u); b = M(b, [154, 137, 119], u);
    if (g.bein > 0) { const t = auf(6.5, 3, y); a = M(a, [62, 47, 37], t * g.bein); b = M(b, [86, 67, 53], t * g.bein); l += (mi(1.8, .7, auf(7, 3, y)) - l) * g.bein; d += (mi(.6, .42, auf(7, 3, y)) - d) * g.bein; dunkel *= 1 - t * g.bein; }
    if (g.pfote > 0) { l += (.55 - l) * g.pfote; d += (.42 - d) * g.pfote; }
    if (g.schwanz > 0) { l += (mi(1.9, 1.2, z.laengs) - l) * g.schwanz; d += (.56 - d) * g.schwanz; }
    /* Kehle, Wangen und Lippen heller, silbrig beige */
    const vk = Math.max(g.kopf, g.hals * auf(9, 14, x)), un = auf(.7, -.9, y - (x > 24 ? 14.7 : 13.7 + (x - 24) * .34) + f * .7) * vk; a = M(a, [152, 137, 119], un * .85); b = M(b, [200, 186, 168], un * .9); dunkel *= 1 - un;
    if (g.kopf > 0) { const kn = Math.hypot(x - 30.6, y - 15.1, s); l += (.28 + 1.3 * auf(3.5, 11.5, kn) - l) * g.kopf; d += (.32 + .26 * auf(3, 11, kn) - d) * g.kopf; dunkel *= 1 - .7 * g.kopf; }
    return { a, b, l, d, dunkel, steif };
  },
  ohrfell: (rand, innen) => innen ? M([58, 44, 36], [98, 78, 62], auf(.5, .9, rand)) : [66, 50, 40],
  wesen: { gewichte: { hoppeln: 2, gehen: 4, maennchen: 1.8 }, hoppeln: { bogen: .85 }, formen: { gang: { y: .7 } } },
});
