/* Baummarder: schlank, recht hochbeinig, dreieckiger Kopf mit großen runden Ohren, dottergelber Kehlfleck, buschiger Schwanz. Einheit rund 0,95 cm */
"use strict";
const { bau, auf, M, schnurr } = require("../koerper.js"), mi = (a, b, t) => a + (b - a) * t;
/* Schwanzglieder kaum verrunden: sonst quillt der dünne Schwanz an jedem Gelenk auf und wirkt wie eine Perlenkette */
const glatt = A => { for (const t of A.teile) if (/^schwanz/.test(t.k)) t.w = .2; return A; };
module.exports = glatt(bau({
  name: "Baummarder", latein: "Martes martes", laenge_cm: 48, massstab: .95, bauart: "marder",
  rumpf: [[-19.8, 15.0, 10.8, 1.8], [-16, 16.8, 9.0, 3.2], [-10.5, 17.4, 8.8, 3.5], [-4, 17.3, 8.6, 3.4], [3, 16.9, 7.9, 3.5], [8, 16.8, 8.0, 3.3], [10.8, 16.8, 9.2, 2.9]],
  hals: [[6.4, 12.6, 4.1, 3.2], [11.4, 15.5, 3.6, 2.95], [16.4, 18.6, 2.65, 2.5]], kopfgelenk: [16.6, 18.8],
  kopf: [[17.4, 19.7, 2.45, 2.85], [19.9, 19.95, 2.35, 3.1], [22.0, 19.5, 1.95, 2.35], [23.6, 18.8, 1.38, 1.5], [24.8, 18.62, 1.14, 1.12]],
  teile: [{ k: "kopf", e: [[24.4, 18.35, .52], [1.2, .7, .62], -4], w: .7, s: 1 }, { k: "kopf", e: [[21.4, 18.3, 0], [2.8, 1.5, 1.7], 0], w: 1.2 }],
  backen: [[20.0, 18.9, 2.0], [2.2, 1.6, 1.75], -12], nase: [[25.75, 18.92], [.46, .4, .52], -12], nasenfarbe: [34, 26, 24],
  maul: { x: 23.7, y: x => 17.7 + .05 * (x - 24.9) * (x - 24.9), kinn: 24.8, dick: .54, linie: [70, 50, 40] },
  ohr: { ort: [18.5, 22.35, 2.4], hoch: 1.75, breit: 1.9, dick: .25, neig: -8, aus: 32, dreh: 42, spitz: .3, fein: .42 },
  auge: { ort: [23.0, 19.9, 1.55], r: .62, tief: .58, iris: [54, 32, 18], ring: [16, 11, 9], um: [40, 27, 20], pupille: .47, rund: .6, richt: [.78, .20, .59] },
  vorn: { g: [[7.6, 12.0, 2.1], [5.0, 7.6, 2.6], [6.6, 3.1, 2.4], [7.2, .95, 2.4]], r: [2.6, 1.7, 1.05, .95], fuss: "pfote", lang: 1.6, breit: 1.1 },
  hinten: { g: [[-14, 13.0, 2.0], [-8.4, 8.4, 2.9], [-16.0, 4.0, 2.5], [-13.4, .95, 2.5]], r: [3.7, 2.2, 1.05, .95], flach: .62, fuss: "pfote", lang: 1.7, breit: 1.1 },
  mittelfuss: [.3, .5],
  schwanz: { g: [[-18.8, 13.8, 0], [-23, 12.2, 0], [-29, 10.4, 0], [-35.5, 9.2, 0], [-41.5, 8.8, 0], [-47, 9.2, 0]], r: [1.7, 2.1, 2.6, 2.9, 2.6, 1.2] },
  krallen: [70, 58, 48], kralle: .6, sohle: [58, 44, 36], fein: { pfote: 4.6 }, schnurr: schnurr(24.6, 18.2, .9, 14, 3.4), beinstrich: [12, 8], haarab: .6,
  fell(p, n, g, z) {
    const [x, y] = p, s = Math.abs(p[2]), r = z.rauschen, f = r(.8) - .5, o = auf(-.4, .9, n[1]);
    let a = M([72, 53, 41], [48, 35, 28], o), b = M([100, 75, 57], [72, 52, 40], o), l = 2.5, d = .72, dunkel = .3 * o, steif = .42;
    const u = auf(-.5, -.9, n[1]) * .5; a = M(a, [104, 86, 70], u); b = M(b, [140, 118, 97], u);
    if (g.bein > 0) { const t = auf(10.5, 5.5, y + f) * g.bein; a = M(a, [32, 23, 18], t); b = M(b, [50, 36, 28], t); l += (mi(2.2, .9, auf(9.5, 4, y)) - l) * g.bein; d += (mi(.68, .44, auf(9.5, 4, y)) - d) * g.bein; dunkel *= 1 - t; }
    if (g.pfote > 0) { l += (.8 - l) * g.pfote; d += (.42 - d) * g.pfote; }
    if (g.schwanz > 0) { const t = z.laengs; a = M(a, M([58, 41, 30], [36, 26, 20], t), g.schwanz); b = M(b, M([88, 63, 46], [58, 42, 32], t), g.schwanz); l += (3.5 * auf(1.3, .85, t) * auf(-.1, .35, t) + 1.2 - l) * g.schwanz; d += (.46 - d) * g.schwanz; steif = .3; dunkel = .25; }
    if (g.kopf > 0) { let c = [62, 47, 37], h = [90, 69, 54]; const st = auf(20.0, 22.3, y); c = M(c, [54, 40, 32], st * .8); h = M(h, [80, 61, 48], st * .8);
      const sch = auf(23.4, 25.8, x); c = M(c, [44, 33, 27], sch * .8); h = M(h, [64, 48, 38], sch * .8); const ba = auf(19.2, 17.8, y) * auf(24.6, 22.5, x); c = M(c, [140, 108, 76], ba * .6); h = M(h, [186, 150, 110], ba * .6);
      const kn = Math.hypot(x - 26.0, y - 18.75, s); a = M(a, c, g.kopf); b = M(b, h, g.kopf); l += (.28 + 1.7 * auf(3.5, 10.5, kn) - l) * g.kopf; d += (.30 + .32 * auf(3, 10, kn) - d) * g.kopf; dunkel *= 1 - g.kopf; steif += (.2 - steif) * g.kopf; }
    /* Kehlfleck: vom Kinn bis zwischen die Vorderbeine, unten rund */
    const ob = 17.6 + Math.min(0, x - 20) * .33 + auf(22.5, 24, x) * -.1; let kf = auf(.5, -.4, y - ob + f * .8) * auf(8.0, 9.2, y + f * .8) * auf(7.6, 9.4, x) * auf(26.0, 25.2, x) * auf(4.4, 3.4, s) * auf(.55, .15, n[1]) * (1 - .9 * g.bein * auf(10.5, 9, y));
    /* wenige dunkle Tupfen unten im Kehlfleck */ const tu = auf(1.0, .45, Math.hypot(y - 10.9, s - 1.1) + f * .6) * auf(9, 10, x); kf *= 1 - .85 * tu; const gk = auf(20, 9, x); a = M(a, M([232, 206, 158], [208, 146, 62], gk), kf); b = M(b, M([252, 236, 200], [240, 190, 104], gk), kf); dunkel *= 1 - kf;
    return { a, b, l, d, dunkel, steif };
  },
  ohrfell: (rand, innen, y) => innen ? M([126, 97, 72], [204, 174, 132], auf(.35, .95, rand)) : M([62, 45, 34], [204, 174, 132], auf(.90, .97, rand)),
  wesen: { kann: ["klettern"], buckel: .1, gewichte: { hoppeln: 4, gehen: 2 }, hoppeln: { bogen: 1.35, vorsetz: [1.5, 7] }, formen: { gang: { y: 1.2 }, klettern: { kn: -.35, hals: -.15 } } },
}));
