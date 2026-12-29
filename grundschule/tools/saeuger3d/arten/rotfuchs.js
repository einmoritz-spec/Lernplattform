/* Rotfuchs im Herbstfell. Einheit rund 1,36 cm: Schulter 28 Einheiten = 38 cm. Umriss nach Fotos von stehenden und schnürenden Füchsen */
"use strict";
const { bau, auf, M, schnurr } = require("../koerper.js");
const mi = (a, b, t) => a + (b - a) * t, gl = (x, m, b) => Math.exp(-Math.pow((x - m) / b, 2));
/* Kopf in eigenen Maßen: u nach vorn, w nach oben, vom Kopfgelenk aus */
const KX = 13.6, KY = 30.6, k = (u, w, ...r) => [KX + u, KY + w, ...r];
module.exports = bau({
  name: "Rotfuchs", latein: "Vulpes vulpes", laenge_cm: 68, massstab: 1.36, bauart: "hund",
  rumpf: [[-19.4, 24.6, 20.2, 2.0], [-16.6, 26.5, 17.3, 3.4], [-11.5, 27.1, 16.4, 3.9], [-5, 26.9, 15.5, 4.0], [1, 26.8, 14.3, 4.3], [6, 27.1, 13.9, 4.2], [9.8, 25.8, 15.8, 3.3]],
  hals: [[5.5, 21.8, 4.6, 3.3], [9.6, 25.2, 4.6, 3.6], [13.3, 29.3, 3.6, 3.3]], kopfgelenk: [KX, KY],
  kopf: [k(1.0, .5, 2.5, 3.3), k(3.0, .75, 2.5, 3.9), k(4.6, .50, 2.15, 3.2), k(6.0, -.40, 1.45, 1.65), k(7.8, -1.0, 1.08, 1.2), k(9.6, -1.25, .84, .90)],
  backen: [k(2.8, -.6, 2.7), [2.2, 1.7, 2.1], -12], nase: [k(10.4, -.95), [.55, .50, .60]],
  maul: { x: KX + 7.1, y: x => KY - 1.90 + .055 * (x - KX - 7.1), kinn: KX + 9.4, dick: .56, linie: [58, 44, 38], zunge: [k(8.4, -2.0, 0), [1.6, .16, .42]] },
  ohr: { ort: k(1.5, 4.3, 3.05), hoch: 3.0, breit: 2.65, dick: .34, neig: -4, aus: 24, dreh: 48, spitz: 1.05, fein: .62 },
  auge: { ort: k(5.45, .66, 1.72), r: .92, tief: .74, iris: [124, 74, 32], ring: [16, 12, 10], um: [104, 60, 36], richt: [.86, .14, .49], lid: .10, schraeg: .26, weite: 1.1, pupille: .40, ho: [112, 62, 36], hu: [104, 58, 36] },
  vorn: { g: [[7.0, 21.4, 2.2], [4.3, 15.0, 2.6], [5.7, 6.4, 2.4], [6.4, .95, 2.4]], r: [2.9, 1.9, 1.0, .86], fuss: "pfote", lang: 1.6, breit: .95 },
  hinten: { g: [[-14.4, 22.6, 2.1], [-10.4, 15.4, 2.8], [-17.0, 8.3, 2.5], [-15.0, .95, 2.5]], r: [4.2, 2.5, 1.04, .86], flach: .62, fuss: "pfote", lang: 1.6, breit: .92 },
  mittelfuss: [.35, .55],
  schwanz: { g: [[-19, 24.0, 0], [-22.6, 21.4, 0], [-26.8, 17.8, 0], [-31.2, 14.2, 0], [-35.6, 11.4, 0], [-39.8, 9.8, 0]], r: [1.4, 2.3, 3.0, 3.2, 2.6, 1.0] },
  teile: [{ k: "kopf", e: [k(4.9, 1.55, 1.7), [1.1, .55, .95], -28], w: .9, s: 1 }],
  krallen: [40, 34, 30], kralle: .5, fein: { pfote: 11.5 }, schnurr: schnurr(KX + 9.6, KY - 1.2, .8, 18, 3.6),
  beinstrich: [19, 13], haarab: .6, kopfmitte: k(5, 1, 0), mitte: [-2, 19, 0], radius: 48,
  fell(p, n, g, z) {
    const [x, y] = p, s = Math.abs(p[2]), r = z.rauschen, f = (r(1.1) - .5) * .8, o = auf(-.4, .8, n[1]);
    /* Rumpf: Rücken kastanienrot, Flanke matter und grauer, Bauch hell */
    let a = M([126, 84, 56], [106, 62, 38], o), b = M([174, 128, 92], [152, 98, 62], o), l = 2.9, d = .76, dunkel = .22 * o, steif = .38;
    const grau = auf(-3, -14, x) * auf(24.5, 20, y) * .55; a = M(a, [128, 108, 92], grau); b = M(b, [184, 164, 144], grau);
    const u = auf(-.40, -.85, n[1] + f * .15); a = M(a, [160, 148, 136], u); b = M(b, [222, 212, 200], u);
    if (g.hals > 0) { const v = auf(.05, -.45, n[1] - (n[0] - .3) * .5) * g.hals; a = M(a, [190, 180, 168], v); b = M(b, [240, 234, 224], v); l = mi(l, 3.5, g.hals); }
    if (g.bein > 0) { const vo = x > -4, h = vo ? 11.5 : 7.5, t = auf(h + 1.6, h - 1.8, y + f + (vo ? 0 : (x + 16) * -.5)), v = auf(17, 9, y); a = M(a, [36, 28, 25], t * g.bein); b = M(b, [60, 48, 42], t * g.bein); l = mi(l, mi(2.6, .7, v), g.bein); d = mi(d, mi(.72, .44, v), g.bein); dunkel *= 1 - v * g.bein; }
    if (g.pfote > 0) { l = mi(l, .55, g.pfote); d = mi(d, .4, g.pfote); }
    if (g.schwanz > 0) { const t = z.laengs, w = auf(.82, .88, t + f * .05), q = .45 * auf(.1, .5, t); a = M(M([118, 76, 49], [62, 45, 35], q), [212, 204, 192], w); b = M(M([164, 114, 77], [118, 83, 60], q), [248, 243, 234], w); l = mi(l, 3.9 * auf(-.05, .22, t) * auf(1.35, .8, t) + 1.2, g.schwanz); d = mi(d, .76, g.schwanz); steif = .55; dunkel = .3 * (1 - w); }
    if (g.kopf > 0) { const U = x - KX, W = y - KY; let c = [126, 76, 45], h = [172, 112, 70];
      /* Weiß: Lefzen, Backe unter dem Auge, Kehle. Der Nasenrücken bleibt rot */
      const lefze = auf(-.75, -1.15, W + (U - 8) * .10 + f * .12) * auf(4.5, 6.2, U), backe = auf(.1, -.8, W + f * .25 + (s - 3) * .05) * auf(6.4, 5.4, U), weiss = Math.max(lefze, backe); c = M(c, [204, 196, 184], weiss); h = M(h, [246, 241, 231], weiss);
      const stirn = auf(1.6, 3.2, W); c = M(c, [110, 64, 39], stirn * .6); h = M(h, [154, 98, 62], stirn * .6);
      /* dunkler Strich vom inneren Augenwinkel zu den Schnurrhaaren */
      const strich = gl(W, .35 - (U - 6) * .36, .34) * auf(5.6, 6.1, U) * auf(9.0, 7.8, U) * auf(.5, .8, s) * .75; c = M(c, [62, 40, 30], strich); h = M(h, [92, 62, 45], strich);
      const lid = auf(1.15, .55, Math.hypot((U - 6.0) * .9, (W - .76) + (U - 6.0) * .3)) * auf(.9, 1.3, s) * .28; c = M(c, [54, 34, 26], lid); h = M(h, [78, 50, 36], lid);
      const kn = Math.hypot(U - 10.4, W + .95, s); a = M(a, c, g.kopf); b = M(b, h, g.kopf); l = mi(l, .26 + 1.7 * auf(4, 10, kn) + 1.3 * backe * auf(5.5, 8.5, kn), g.kopf); d = mi(d, .30 + .32 * auf(3, 10, kn), g.kopf); dunkel *= 1 - g.kopf; steif = mi(steif, .18, g.kopf); }
    return { a, b, l, d, dunkel, steif };
  },
  ohrfell: (rand, innen, y) => innen ? M(M([120, 104, 94], [218, 209, 196], auf(.2, .62, rand)), M([150, 92, 56], [44, 34, 30], auf(-.45, .1, y)), auf(.70, .84, rand)) : M([126, 78, 48], [34, 27, 25], auf(-.45, 0, y)),
  wesen: { bauch: 8.0, gesaess: 7.4, schwanzdick: [2.6, 3.4, 4.0, 4.0, 3.2], gewichte: { maeusesprung: 1.2, lauschen: 2.4 } },
});
