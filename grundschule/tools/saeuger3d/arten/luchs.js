/* Eurasischer Luchs. Einheit rund 2,2 cm: Schulter 28 Einheiten = 62 cm. Umriss nach Fotos: kurzer Rumpf auf sehr hohen Beinen, Kruppe höher als die Schulter, runder Kopf mit Backenbart, Stummelschwanz */
"use strict";
const { bau, auf, M, schnurr } = require("../koerper.js");
const mi = (a, b, t) => a + (b - a) * t, gl = (x, m, b) => Math.exp(-Math.pow((x - m) / b, 2));
/* Kopf in eigenen Maßen (u nach vorn, w nach oben), dann um das Kopfgelenk nach unten geneigt */
const NEIG = -.17, CO = Math.cos(NEIG), SI = Math.sin(NEIG), KX = 11.6, KY = 28.8, k = (u, w, ...r) => [KX + u * CO - w * SI, KY + u * SI + w * CO, ...r];
/* Mundspalte als Gerade zwischen zwei Punkten am Kopf */
const gerade = (a, b) => x => a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
/* Tupfen: ein Punkt je Rasterzelle, zufällig verschoben. 1 = mitten im Fleck */
const zuf = (i, j, m) => { let h = Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(m, 1274126177) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const tupfen = (x, y, seite, g, r) => { const X = x / g, Y = y / g, i0 = Math.floor(X), j0 = Math.floor(Y); let b = 9; for (let i = i0 - 1; i <= i0 + 1; i++) for (let j = j0 - 1; j <= j0 + 1; j++) { const a = i + .2 + .6 * zuf(i, j, seite), c = j + .2 + .6 * zuf(i, j, seite + 7), q = .7 + .5 * zuf(i, j, seite + 13); b = Math.min(b, Math.hypot((X - a) * .8, Y - c) / q); } return auf(r * 1.25, r * .8, b); };
/* Pinsel: jedes Ohr trägt ein lockeres Büschel dünner schwarzer Haare */
const k0 = (u, w, z) => { const o = k(.35, 4.15); return [o[0] + u - 1, o[1] + w - 4.15, z - Math.sign(z) * .15]; };
const pinsel = [1, -1].flatMap(s => [-.5, -.32, -.15, 0, .15, .32, .5].map((q, i) => ({ einzeln: 1, k: s > 0 ? "ohrR" : "ohrL", farbe: [34, 28, 26], p: [k0(.9 + q * .5, 6.1, (4.15 + q * .1) * s), k0(.75 + q * .8, 6.9, (4.45 + q * .2) * s), k0(.5 + q * 1.1, 7.6 - Math.abs(q) * .5, (4.6 + q * .3) * s), k0(.1 + q * 1.5, 8.5 - Math.abs(q) * 1.5 - i % 2 * .25, (4.6 + q * .4) * s)], r: [.17, .15, .09, .015] })));
module.exports = bau({
  name: "Luchs", latein: "Lynx lynx", laenge_cm: 95, massstab: 2.2, bauart: "hund",
  rumpf: [[-19.2, 26.2, 21.4, 2.1], [-16.8, 28.4, 18.6, 3.7], [-11.5, 28.8, 17.4, 4.1], [-5, 28.8, 15.9, 4.3], [1, 28.7, 14.6, 4.5], [5.5, 28.5, 14.1, 4.4], [9, 25.6, 15.6, 3.6]],
  hals: [[5, 22.0, 5.0, 3.7], [8.4, 24.6, 5.1, 4.2], [11.5, 27.6, 4.3, 4.0]], kopfgelenk: [KX, KY], kopfgross: 1.08,
  kopf: [k(.9, .5, 2.9, 3.6), k(2.9, .6, 2.95, 4.1), k(4.6, .30, 2.70, 3.7), k(6.2, -.24, 2.25, 2.65), k(7.5, -.80, 1.86, 2.25), k(8.4, -1.05, 1.56, 1.8)],
  backen: [k(2.7, -1.8, 3.25), [2.5, 3.1, 2.1], -18], nase: [k(9.42, -.52), [.46, .42, .92], -36], nasenfarbe: [104, 66, 56],
  maul: { x: k(8.3, -2)[0], y: gerade(k(8.3, -2.36), k(9.3, -1.86)), kinn: k(8.55, -2.6)[0], dick: .76, bogen: -.14, breit: .68, linie: [132, 108, 94], zunge: [k(7.5, -2.75, 0), [.7, .15, .4]] },
  ohr: { ort: k(.35, 3.85, 3.05), hoch: 2.75, breit: 2.6, dick: .36, neig: -2, aus: 20, dreh: 46, spitz: 1.0, fein: .7 },
  auge: { ort: k(5.8, .72, 1.42), r: 1.2, tief: .84, iris: [176, 142, 74], ring: [14, 11, 10], um: [140, 116, 94], richt: [.90, .10, .43], lid: .11, schraeg: .13, weite: 1.1, pupille: .37, ho: [138, 117, 95], hu: [196, 184, 166], braue: .15, lidrand: .03 },
  vorn: { g: [[6.6, 21.4, 2.3], [4.2, 15.4, 2.7], [5.4, 6.8, 2.7], [6.0, 1.1, 2.95]], r: [3.6, 2.5, 1.62, 1.6], fuss: "pfote", lang: 2.05, breit: 1.8 },
  hinten: { g: [[-14.2, 23.6, 2.3], [-9.6, 16.0, 3.0], [-17.4, 9.2, 2.9], [-15.0, 1.1, 3.0]], r: [5.1, 3.2, 1.58, 1.55], flach: .62, fuss: "pfote", lang: 2.05, breit: 1.75 },
  mittelfuss: [.35, .55],
  schwanz: { g: [[-18.9, 25.2, 0], [-20.4, 24.0, 0], [-21.5, 22.4, 0], [-22.3, 20.8, 0], [-22.8, 19.3, 0], [-23.0, 18.0, 0]], r: [1.2, 1.25, 1.25, 1.25, 1.2, .8] },
  fein: { pfote: 12, netz: [.52, .34, .22] }, schnurr: schnurr(...k(8.3, -1.4), 1.95, 20, 4.4), horn: pinsel,
  teile: [{ k: "kopf", e: [k(4.5, -2.15, 0), [2.9, 1.75, 1.9], -12], w: 1 }, { k: "kopf", e: [k(8.45, -1.48, 1.04), [1.14, 1.05, 1.02], -12], w: .4, s: 1 }, { k: "kopf", e: [k(1.3, -4.0, 3.4), [1.1, 1.9, .95], 14], w: 1.2, s: 1 }, { k: "kopf", e: [k(4.9, 1.75, 1.8), [1.1, .45, 1.0], -36], w: .8, s: 1 }],
  beinstrich: [19, 13], haarab: .6, kopfmitte: k(3.6, 1.6, 0), mitte: [0, 20, 0], radius: 45,
  fell(p, n, g, z) {
    const [x, y] = p, s = Math.abs(p[2]), S = p[2] > 0 ? 1 : 2, r = z.rauschen, f = (r(1) - .5) * .8, o = auf(-.35, .8, n[1]);
    /* Rumpf: rötlich ocker, zum Rücken dunkler, Bauch weißlich, darüber Tupfen */
    let a = M([124, 94, 70], [104, 72, 50], o), b = M([176, 142, 112], [148, 108, 78], o), l = 2.1, d = .66, dunkel = .12 * o, steif = .28;
    const u = auf(-.25, -.75, n[1] + f * .15); a = M(a, [172, 160, 146], u); b = M(b, [230, 221, 207], u);
    const D = [36, 27, 23], E = [50, 38, 32];
    let fl = tupfen(x * .9, y - s * .9, S, 2.45, .29) * (1 - u) * (1 - g.kopf) * mi(.85, .25, g.hals) * auf(.97, .85, n[1]);
    /* zwei feine dunkle Linien längs des Rückens */ if (n[1] > .7) fl = Math.max(fl, gl(s, 1.0, .35) * .5 * (1 - g.kopf));
    if (g.hals > 0) { const v = auf(.0, -.5, n[1] - (n[0] - .3) * .5) * g.hals; a = M(a, [184, 173, 158], v); b = M(b, [236, 228, 215], v); fl *= 1 - v; l = mi(l, 3.0, g.hals); }
    if (g.bein > 0) { const v = auf(18, 9, y), inn = auf(.1, -.5, n[2] * Math.sign(p[2])), c = M([142, 112, 84], [164, 142, 116], auf(12, 3, y)), h = M([180, 156, 128], [206, 189, 164], auf(12, 3, y)); a = M(a, M(c, [160, 140, 116], inn), g.bein); b = M(b, M(h, [206, 188, 163], inn), g.bein); fl = mi(fl, tupfen(x * 1.1 + 40, y, S + 3, 1.75, .29) * auf(2.4, 4.5, y) * (1 - inn), g.bein); l = mi(l, mi(2.3, .85, v), g.bein); d = mi(d, mi(.66, .46, v), g.bein); dunkel *= 1 - v * g.bein; }
    if (g.pfote > 0) { l = mi(l, .7, g.pfote); d = mi(d, .42, g.pfote); }
    a = M(a, D, fl); b = M(b, E, fl);
    if (g.schwanz > 0) { const t = z.laengs, w = auf(.50, .58, t + f * .06); a = M(a, M([134, 102, 74], [24, 21, 20], w), g.schwanz); b = M(b, M([186, 150, 114], [40, 35, 33], w), g.schwanz); l = mi(l, 1.7, g.schwanz); d = mi(d, .5, g.schwanz); steif = .3; }
    if (g.kopf > 0) { const U = (x - KX) * CO + (y - KY) * SI, W = (y - KY) * CO - (x - KX) * SI; let c = [128, 111, 94], h = [181, 162, 141];
      const stirn = auf(1.8, 3.2, W); c = M(c, [120, 96, 74], stirn); h = M(h, [170, 142, 114], stirn);
      /* Stirnstreifen */ const str = stirn * auf(2.4, 3.4, U) * Math.max(gl(s, .40, .16), gl(s, 1.05, .17), gl(s, 1.75, .17)) * .85; c = M(c, D, str); h = M(h, E, str);
      /* weiß um Maul, Kinn, unter und über dem Auge, Backenbart grau */
      const maul = auf(-.85, -1.25, W + f * .1 - auf(1.0, .5, s) * .35) * auf(5.7, 6.6, U), kehle = auf(-1.7, -2.6, W + f * .2), unter = gl(W, -.32, .50) * auf(4.0, 5.0, U) * auf(1.4, 1.9, s) * auf(3.3, 2.7, s), ueber = gl(W, 2.25, .26) * auf(4.4, 5.0, U) * gl(s, 1.8, .7), weiss = Math.max(maul, kehle, unter * .9, ueber * .4); c = M(c, [196, 186, 171], weiss); h = M(h, [242, 235, 222], weiss);
      const bart = auf(.8, -.8, W) * auf(5.0, 3.4, U) * auf(1.8, 2.8, s); c = M(c, [158, 146, 130], bart * .8); h = M(h, [216, 206, 190], bart * .8);
      /* dunkler Rand innen neben der Nase */ const inn = gl(s, .95, .16) * auf(-.9, -.4, W) * auf(.9, .3, W) * auf(6.4, 7.2, U) * .7; c = M(c, [70, 48, 38], inn); h = M(h, [92, 66, 52], inn);
      /* dunkler Strich vom Auge nach hinten und schwarze Ränder im Backenbart */
      const sr = Math.max(.45 * gl(W, .75 - (5.2 - U) * .38, .24) * auf(5.0, 4.4, U) * auf(1.0, 2.2, U), .8 * gl(W, -.75 - (4.6 - U) * .55, .26) * auf(4.7, 4.0, U) * auf(1.0, 2.0, U)) * auf(1.8, 2.5, s) * .85; c = M(c, D, sr); h = M(h, E, sr);
      /* Rinne von der Nase zum Mund */ const ri = gl(s, 0, .10) * auf(8.7, 9.0, U) * auf(-.75, -.95, W) * auf(-2.2, -2.05, W) * .85; c = M(c, D, ri); h = M(h, E, ri);
      /* Schnurrhaarreihen als feine dunkle Punkte */ const pu = auf(7.1, 7.5, U) * auf(8.9, 8.6, U) * Math.max(gl(W, -1.2, .09), gl(W, -1.6, .09)) * .8; c = M(c, D, pu); h = M(h, E, pu);
      /* heller Ring ums Auge, darin dunkler Lidrand mit Strich zur Nase */ const ra = Math.hypot((U - 6.65) * .85, (W - .95) + (U - 6.65) * .15), hof = gl(ra, 1.45, .34) * auf(.7, 1.1, s) * mi(.15, .95, auf(1.1, .3, W)), lid = Math.max(auf(1.05, .7, ra) * auf(.9, 1.3, s) * .5, gl(W, .45 - (U - 7.2) * .8, .2) * auf(6.9, 7.3, U) * auf(8.3, 7.8, U) * auf(.7, 1.0, s) * .7); c = M(c, [186, 174, 157], hof); h = M(h, [228, 218, 202], hof); c = M(c, [44, 33, 28], lid); h = M(h, [62, 47, 40], lid);
      const kn = Math.hypot(U - 9.15, W + .5, s); a = M(a, c, g.kopf); b = M(b, h, g.kopf); l = mi(l, .30 + 1.2 * auf(4.5, 9, kn) + 4.6 * bart * auf(4.6, 7.6, kn), g.kopf); if (g.kopf > .5 && U > 2.6 && s < 2.4 && W < -1.4) l = mi(l, .3, auf(2.6, 4.4, U)); d = mi(d, .32 + .24 * auf(3, 9, kn), g.kopf); dunkel *= 1 - g.kopf; steif = mi(steif, .2, g.kopf); }
    /* Kinn und Kehle vorn kurz, auch wo der Hals schon mitzählt */ { const U = (x - KX) * CO + (y - KY) * SI, W = (y - KY) * CO - (x - KX) * SI; l = mi(l, .3, auf(3.4, 4.6, U) * auf(-1.4, -1.9, W) * auf(-7, -6, W) * auf(2.9, 2.3, s)); }
    return { a, b, l, d, dunkel, steif };
  },
  ohrfell: (rand, innen, y) => innen ? M(M([128, 114, 102], [212, 202, 187], auf(.2, .62, rand)), M([128, 106, 86], [44, 36, 33], auf(.1, .7, y)), auf(.72, .86, rand)) : M(M([84, 68, 56], [160, 148, 132], gl(y, .0, .32) * auf(.95, .5, rand)), [32, 27, 25], auf(.25, .75, y)),
  wesen: { formen: { tief: { y: -4.5, nick: -.30, lende: .04, brust: -.12, hals: -.60, kn: -.55, vorn: 1.5 } }, bauch: 9.0, gesaess: 8.0, traege: .9, schwanzdick: [1.6, 1.6, 1.6, 1.5, 1.2], wedeln: .7, gang: { wiege: .45, federn: .45 }, gewichte: { traben: .5, maeusesprung: .4, lauschen: 2.6, strecken: 1, schnuppern: .4, sitzen: 2.2, ruhen: .8 } },
});
