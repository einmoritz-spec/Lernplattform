/* Rotfuchs, Beispiel für Hundeartige. Umriss von hinten nach vorn, Einheit rund 2,1 cm */
"use strict";
const { bau, auf, M, schnurr } = require("../koerper.js");
module.exports = bau({
  name: "Rotfuchs", latein: "Vulpes vulpes", laenge_cm: 68, massstab: 2.1, bauart: "hund",
  rumpf: [[-19.6, 18.2, 14.6, 1.7], [-16, 19.6, 13.2, 3.1], [-11, 19.8, 13.0, 3.3], [-5, 19.5, 12.7, 3.2], [1, 19.2, 11.6, 3.5], [6, 19.3, 11.0, 3.5], [10, 18.8, 12.0, 2.9]],
  hals: [[6, 16.2, 4.0, 3.0], [11, 19.0, 3.5, 2.7], [16.4, 23.0, 2.6, 2.4]], kopfgelenk: [16.6, 23.2],
  kopf: [[17.6, 24.0, 2.6, 2.7], [20.2, 24.3, 2.5, 2.8], [22.6, 23.7, 1.95, 2.0], [24.8, 22.9, 1.35, 1.2], [28.6, 22.2, .85, .78]],
  backen: [[19.6, 22.8, 1.7], [2.2, 1.7, 1.6], -10], nase: [[29.5, 22.35], [.55, .50, .58]],
  maul: { x: 24.0, y: x => 21.75 + .015 * (x - 24), kinn: 28.2, dick: .72, zaehne: [[[28.2, 21.9, .5], [28.3, 21.0, .55], "kopf", .12], [[27.8, 21.4, .4], [27.85, 22.1, .42], "kiefer", .11]], zunge: [[26.6, 21.35, 0], [2, .2, .5]] },
  ohr: { ort: [18.4, 28.2, 2.2], hoch: 2.7, breit: 1.55, dick: .32, neig: -6, aus: 14, dreh: 26, spitz: .85 },
  auge: { ort: [23.0, 24.35, 1.35], r: .62, tief: .66, iris: [150, 92, 30], ring: [18, 13, 11], um: [44, 30, 24], pupille: .30, richt: [.72, .14, .66] },
  vorn: { g: [[7.6, 15.8, 2.2], [4.6, 11.2, 2.7], [6.2, 4.8, 2.5], [7.0, .95, 2.5]], r: [2.7, 1.75, .92, .82], fuss: "pfote", lang: 1.5, breit: .95 },
  hinten: { g: [[-14.6, 16.2, 2.0], [-10.0, 11.0, 2.8], [-16.6, 5.6, 2.5], [-14.4, .95, 2.5]], r: [3.6, 2.2, .95, .82], flach: .62, fuss: "pfote", lang: 1.5, breit: .92 },
  mittelfuss: [.35, .55],
  schwanz: { g: [[-19, 17.4, 0], [-22.4, 15.4, 0], [-26, 12.8, 0], [-30, 10.4, 0], [-34, 8.8, 0], [-38, 8.2, 0]], r: [1.1, 1.3, 1.6, 1.7, 1.4, .6] },
  krallen: [40, 34, 30], kralle: .55, fein: { pfote: 9.5 }, schnurr: schnurr(27.6, 22.0, .8, 18, 3.6),
  beinstrich: [15, 10], haarab: .6,
  fell(p, n, g, z) {
    const [x, y] = p, s = Math.abs(p[2]), r = z.rauschen, f = (r(1.1) - .5) * .8, o = auf(-.4, .8, n[1]);
    let a = M([170, 92, 42], [140, 70, 32], o), b = M([222, 146, 84], [196, 112, 56], o), l = 2.7, d = .74, dunkel = .25 * o, steif = .45; const u = auf(-.45, -.85, n[1] + f * .15); a = M(a, [170, 158, 148], u); b = M(b, [232, 224, 214], u);
    if (g.hals > 0) { const v = auf(.05, -.45, n[1] - (n[0] - .3) * .5) * g.hals; a = M(a, [196, 186, 174], v); b = M(b, [244, 238, 228], v); l += (3.3 - l) * g.hals; }
    if (g.bein > 0) { const t = auf(8.6, 6.6, y + f), v = auf(13, 7, y); a = M(a, [36, 28, 25], t * g.bein); b = M(b, [58, 46, 40], t * g.bein); l += (mi(2.4, .62, v) - l) * g.bein; d += (mi(.72, .42, v) - d) * g.bein; dunkel *= 1 - v * g.bein; }
    if (g.pfote > 0) { l += (.55 - l) * g.pfote; d += (.4 - d) * g.pfote; }
    if (g.schwanz > 0) { const t = z.laengs, w = auf(.80, .87, t + f * .05), k = .35 * auf(.1, .5, t); a = M(M([166, 92, 44], [70, 44, 28], k), [214, 206, 194], w); b = M(M([214, 138, 78], [150, 92, 50], k), [250, 246, 238], w); l += (3.6 * auf(-.05, .25, t) * auf(1.25, .8, t) + 1.2 - l) * g.schwanz; d += (.7 - d) * g.schwanz; steif = .75; dunkel = .3 * (1 - w); }
    if (g.kopf > 0) { let c = [176, 98, 46], h = [222, 148, 86]; const unten = auf(22.9, 22.1, y - (x - 24) * -.06 + f * .15), backe = auf(23.4, 22.4, y + f * .2) * auf(24.8, 22, x), weiss = Math.max(unten, backe); c = M(c, [208, 200, 188], weiss); h = M(h, [250, 246, 238], weiss);
      const strich = Math.exp(-Math.pow((y - 22.75 - (27 - x) * .27) / .38, 2)) * auf(22.9, 23.8, x) * auf(28.2, 26.6, x) * auf(.5, .8, s) * .8; c = M(c, [60, 38, 28], strich); h = M(h, [92, 60, 42], strich);
      const kn = Math.hypot(x - 29.5, y - 22.3, s); a = M(a, c, g.kopf); b = M(b, h, g.kopf); l += (.26 + 1.9 * auf(4, 11.5, kn) + .9 * backe * auf(6, 10, kn) - l) * g.kopf; d += (.30 + .34 * auf(3, 11, kn) - d) * g.kopf; dunkel *= 1 - g.kopf; steif += (.2 - steif) * g.kopf; }
    return { a, b, l, d, dunkel, steif };
  },
  ohrfell: (rand, innen, y) => innen ? M([150, 128, 112], [240, 232, 220], auf(.3, .85, rand)) : M([176, 98, 46], [34, 27, 25], auf(-.35, .1, y)),
  wesen: {},
});
function mi(a, b, t) { return a + (b - a) * t; }
