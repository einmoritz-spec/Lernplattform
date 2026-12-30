/* Fischotter: langer Walzenkörper, Hals so dick wie der Kopf, flacher breiter Schädel, dicker spitz zulaufender Schwanz, Schwimmpfoten. Einheit rund 1,3 cm */
"use strict";
const { bau, auf, M, schnurr } = require("../koerper.js"), mi = (a, b, t) => a + (b - a) * t;
/* Schwanzglieder kaum verrunden: sonst quillt der dünne Schwanz an jedem Gelenk auf und wirkt wie eine Perlenkette */
const glatt = A => { for (const t of A.teile) if (/^schwanz/.test(t.k)) t.w = .2; return A; };
module.exports = glatt(bau({
  name: "Fischotter", latein: "Lutra lutra", laenge_cm: 70, massstab: 1.3, bauart: "marder",
  rumpf: [[-21.6, 13.9, 6.6, 4.1], [-17, 16.6, 5.8, 5.0], [-11, 17.9, 5.6, 5.8], [-4, 17.8, 5.2, 5.8], [3, 17.0, 4.7, 5.6], [8, 16.4, 5.0, 5.3], [11.5, 16.0, 6.0, 4.9]],
  hals: [[7, 10.9, 5.2, 5.0], [13, 12.8, 4.6, 4.6], [18.8, 14.4, 3.8, 4.0]], kopfgelenk: [18.8, 14.6],
  teile: [{ k: "kopf", e: [[23.6, 13.7, 0], [4.2, 2.1, 2.7], 0], w: 1.4 }, { k: "kopf", e: [[27.8, 14.2, 1.25], [1.35, 1.12, 1.3], -4], w: .55, s: 1 }],
  kopf: [[19.8, 15.0, 3.1, 4.2], [22.6, 15.05, 2.55, 4.45], [25.0, 14.9, 2.2, 3.85], [26.7, 14.8, 2.0, 3.15], [27.7, 14.75, 1.85, 2.65]],
  backen: [[26.6, 14.3, 1.4], [1.6, 1.2, 1.35], -4], nase: [[29.1, 15.4], [.66, .6, 1.05], -16], nasenfarbe: [44, 34, 31],
  maul: { x: 26.9, y: x => 13.0 + .10 * (x - 26.9), kinn: 27.8, dick: .70, breit: .95, linie: [140, 120, 103] },
  ohr: { ort: [20.8, 16.7, 3.95], hoch: .85, breit: 1.1, dick: .36, fein: .36, neig: -14, aus: 42, dreh: 44, spitz: 0 },
  auge: { ort: [25.7, 16.1, 2.5], r: .72, tief: .62, iris: [60, 36, 21], ring: [18, 13, 11], um: [58, 42, 32], pupille: .47, rund: .7, richt: [.76, .34, .55] },
  vorn: { g: [[7.6, 9.8, 3.3], [5.2, 6.2, 4.3], [6.9, 2.7, 4.1], [7.8, 1.1, 4.2]], r: [3.3, 2.2, 1.45, 1.2], fuss: "hand", lang: 2.7, breit: 1.3, dick: 1.25 },
  hinten: { g: [[-14, 11.0, 3.2], [-8.6, 6.8, 4.7], [-15.8, 3.1, 4.4], [-11.6, 1.1, 4.5]], r: [5.0, 2.9, 1.6, 1.25], flach: .66, fuss: "hand", lang: 3.3, breit: 1.45, dick: 1.25 },
  schwanz: { g: [[-19.6, 10.9, 0], [-25, 8.7, 0], [-31, 6.4, 0], [-37, 4.5, 0], [-43, 3.1, 0], [-48.5, 2.3, 0]], r: [4.9, 4.2, 3.4, 2.5, 1.65, .6] },
  krallen: [88, 74, 62], kralle: .5, sohle: [84, 64, 54], fein: { pfote: 4 }, schnurr: schnurr(28.2, 14.2, 2.05, 20, 4.2), beinstrich: [8, 5], haarab: .6,
  fell(p, n, g, z) {
    const [x, y] = p, s = Math.abs(p[2]), r = z.rauschen, f = r(.7) - .5, o = auf(-.4, .9, n[1]);
    let a = M([86, 68, 55], [62, 48, 38], o), b = M([104, 84, 68], [77, 60, 48], o), l = 3.1, d = .64, dunkel = .08 * o, steif = .08;
    const u = auf(-.35, -.85, n[1] + f * .2); a = M(a, [116, 101, 86], u); b = M(b, [154, 137, 119], u);
    if (g.bein > 0) { const t = auf(6.5, 3, y); a = M(a, [62, 47, 37], t * g.bein); b = M(b, [86, 67, 53], t * g.bein); l += (mi(1.8, .7, auf(7, 3, y)) - l) * g.bein; d += (mi(.6, .42, auf(7, 3, y)) - d) * g.bein; dunkel *= 1 - t * g.bein; }
    if (g.pfote > 0) { l += (.55 - l) * g.pfote; d += (.42 - d) * g.pfote; }
    if (g.schwanz > 0) { l += (mi(2.2, 1.3, z.laengs) - l) * g.schwanz; d += (.42 - d) * g.schwanz; }
    /* Kehle, Wangen und Lippen heller, silbrig beige */
    const vk = Math.max(g.kopf, g.hals * auf(9, 14, x)), un = auf(.7, -.9, y - (x > 24 ? 14.7 : 13.7 + (x - 24) * .34) + f * .7) * vk; a = M(a, [172, 156, 137], un * .85); b = M(b, [200, 186, 168], un * .9); dunkel *= 1 - un;
    if (g.kopf > 0) { const kn = Math.hypot(x - 29.6, y - 15.4, s); l += (.28 + 1.3 * auf(3.5, 11.5, kn) - l) * g.kopf; d += (.32 + .26 * auf(3, 11, kn) - d) * g.kopf; dunkel *= 1 - .7 * g.kopf; }
    return { a, b, l, d, dunkel, steif };
  },
  ohrfell: (rand, innen) => innen ? M([58, 44, 36], [98, 78, 62], auf(.5, .9, rand)) : [66, 50, 40],
  wesen: { kann: ["schwimmen"], buckel: .25, gewichte: { hoppeln: 2, gehen: 4, maennchen: 1.8 }, hoppeln: { bogen: 1.05, vorsetz: [1.5, 5] }, formen: { gang: { y: 1.2 } } },
}));
