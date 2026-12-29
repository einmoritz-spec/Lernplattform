/* Wolf im Winterfell. Einheit rund 2,65 cm: Schulter 28,5 Einheiten = 75 cm. Umriss nach Fotos europäischer Wölfe: hohe Beine, tiefe Brust, Kopf etwa in Rückenhöhe getragen, Schwanz hängt */
"use strict";
const { bau, auf, M, schnurr } = require("../koerper.js");
const mi = (a, b, t) => a + (b - a) * t, gl = (x, m, b) => Math.exp(-Math.pow((x - m) / b, 2));
const KX = 14.8, KY = 29.2, k = (u, w, ...r) => [KX + u, KY + w, ...r];
module.exports = bau({
  name: "Wolf", latein: "Canis lupus", laenge_cm: 125, massstab: 2.65, bauart: "hund",
  rumpf: [[-19.6, 25.2, 20.6, 1.9], [-16.8, 27.0, 18.0, 3.4], [-11.5, 27.5, 17.2, 3.9], [-5, 27.4, 15.7, 4.2], [1, 28.0, 13.6, 4.7], [6, 28.6, 13.0, 4.7], [10, 27.2, 14.9, 3.9]],
  hals: [[5.5, 21.9, 6.0, 4.6], [10.2, 24.9, 6.1, 5.1], [14.4, 27.9, 4.8, 4.6]], kopfgelenk: [KX, KY],
  kopfgross: 1.2,
  kopf: [k(.8, .5, 2.8, 3.8), k(2.9, .75, 2.8, 4.4), k(4.6, .50, 2.65, 3.3), k(5.8, -.22, 2.25, 2.2), k(7.5, -.62, 1.85, 1.75), k(9.0, -.84, 1.55, 1.5)],
  backen: [k(2.4, -.7, 3.1), [2.4, 2.0, 2.0], -10], nase: [k(10.05, -.12), [.70, .64, .84]],
  maul: { x: KX + 6.3, y: x => KY - 1.98 + .015 * (x - KX - 6.3), kinn: KX + 9.4, dick: .80, zunge: [k(8.2, -2.4, 0), [1.7, .18, .6]] },
  ohr: { ort: k(.7, 4.05, 3.15), hoch: 2.0, breit: 1.65, dick: .40, neig: -4, aus: 20, dreh: 44, spitz: .66, fein: .85 },
  auge: { ort: k(5.5, .98, 1.58), r: .76, tief: .72, iris: [146, 104, 50], ring: [18, 14, 12], um: [84, 73, 62], pupille: .37, richt: [.88, .12, .46], lid: .13, schraeg: .26, weite: 1.2 },
  vorn: { g: [[7.0, 21.6, 2.3], [4.2, 15.4, 2.6], [5.6, 6.8, 2.2], [6.4, 1.1, 2.3]], r: [3.7, 2.6, 1.5, 1.32], fuss: "pfote", lang: 2.3, breit: 1.4 },
  hinten: { g: [[-14.4, 22.8, 2.2], [-10.4, 15.8, 2.9], [-17.4, 9.0, 2.5], [-15.3, 1.1, 2.5]], r: [4.8, 3.2, 1.48, 1.28], flach: .62, fuss: "pfote", lang: 2.2, breit: 1.3 },
  mittelfuss: [.35, .55],
  schwanz: { g: [[-19.2, 24.4, 0], [-21.0, 21.8, 0], [-22.2, 18.6, 0], [-23.0, 15.4, 0], [-23.6, 12.4, 0], [-24.0, 9.8, 0]], r: [1.2, 1.5, 1.8, 1.8, 1.4, .6] },
  teile: [{ k: "kopf", e: [k(4.9, 1.65, 1.75), [1.2, .60, 1.0], -28], w: .9, s: 1 }],
  krallen: [38, 34, 31], kralle: .55, fein: { pfote: 12 }, schnurr: schnurr(KX + 9.0, KY - 1.1, 1.4, 14, 2.6),
  beinstrich: [19, 13], haarab: .6, kopfmitte: k(5, 0, 0), mitte: [0, 19, 0], radius: 46,
  fell(p, n, g, z) {
    const [x, y] = p, s = Math.abs(p[2]), r = z.rauschen, f = (r(.9) - .5) * .9, o = auf(-.35, .85, n[1]);
    /* Rumpf: Rücken graubraun mit schwarzen Grannenspitzen (Sattel), Flanke ockergrau, Bauch hell */
    let a = M([92, 85, 76], [56, 53, 50], o), b = M([152, 143, 129], [102, 97, 90], o), l = 3.2, d = .82, dunkel = .15 + .75 * auf(.1, .8, n[1] + f * .3), steif = .42;
    const sat = auf(25.0, 27.2, y + f * 1.4) * auf(.2, .7, n[1]) * .75; a = M(a, [36, 33, 31], sat); b = M(b, [66, 61, 56], sat);
    /* heller Fleck hinter dem Schulterblatt */
    const sch = gl(x, 1.2, 2.2) * gl(y, 23.4, 2.6) * .45; a = M(a, [142, 128, 110], sch); b = M(b, [200, 186, 164], sch);
    const u = auf(-.35, -.85, n[1] + f * .15); a = M(a, [146, 132, 114], u); b = M(b, [208, 196, 176], u); dunkel *= 1 - u;
    if (g.hals > 0) { const v = auf(-.05, -.6, n[1] - (n[0] - .3) * .5) * g.hals; a = M(a, [138, 126, 110], v); b = M(b, [204, 193, 174], v); dunkel *= 1 - v; l = mi(l, 4.2, g.hals); }
    if (g.bein > 0) { const v = auf(18, 9, y), c = M([128, 110, 88], [126, 112, 94], auf(12, 4, y)), h = M([174, 154, 128], [168, 153, 132], auf(12, 4, y)); a = M(a, c, g.bein * mi(.5, 1, v)); b = M(b, h, g.bein * mi(.5, 1, v)); /* dunkler Strich vorn am Vorderlauf */ const st = x > 0 ? auf(.35, .85, n[0]) * auf(3, 6, y) * auf(16, 12, y) * .45 : 0; a = M(a, [80, 68, 56], st * g.bein); b = M(b, [112, 96, 80], st * g.bein); l = mi(l, mi(2.7, .8, v), g.bein); d = mi(d, mi(.76, .48, v), g.bein); dunkel *= 1 - v * g.bein; }
    if (g.pfote > 0) { l = mi(l, .55, g.pfote); d = mi(d, .42, g.pfote); }
    if (g.schwanz > 0) { const t = z.laengs, w = auf(.78, .92, t + f * .05), ob = auf(.35, -.35, n[0]) * .5; a = M(M([112, 94, 74], [70, 62, 54], ob), [34, 30, 28], w); b = M(M([170, 148, 120], [118, 106, 92], ob), [54, 48, 44], w); l = mi(l, 2.6 * auf(-.05, .25, t) * auf(1.4, .8, t) + 1.4, g.schwanz); d = mi(d, .72, g.schwanz); steif = .4; dunkel = .4; }
    if (g.kopf > 0) { const U = x - KX, W = y - KY; let c = [92, 83, 73], h = [138, 127, 112];
      const stirn = auf(1.2, 2.8, W); c = M(c, [76, 68, 60], stirn); h = M(h, [118, 108, 96], stirn);
      /* helle Backe und Lefzen, Schnauze oben ocker, dunkler Schatten vom Auge schräg nach hinten */
      const lefze = auf(-.35, -1.05, W + (U - 8) * .06 + f * .12) * auf(4.8, 6.4, U), backe = auf(.2, -.9, W + f * .3 + (s - 3) * .1) * auf(6.6, 5.2, U), weiss = Math.max(lefze, backe * .92); c = M(c, [186, 176, 160], weiss); h = M(h, [234, 226, 211], weiss);
      const ruecken = auf(6, 7.5, U) * auf(-.6, .1, W + (U - 8) * .12); c = M(c, [116, 97, 78], ruecken * (1 - weiss)); h = M(h, [148, 126, 103], ruecken * (1 - weiss));
      const braue = gl(U, 5.0, .9) * gl(W, 2.2, .5) * gl(s, 1.5, .6) * .7; c = M(c, [180, 164, 140], braue); h = M(h, [220, 206, 182], braue);
      const wange = gl(W, .15 - (5 - U) * .42, .42) * auf(5.2, 4.4, U) * auf(1.2, 2.4, U) * auf(1.6, 2.4, s) * .8; c = M(c, [62, 55, 49], wange); h = M(h, [92, 83, 74], wange);
      const kn = Math.hypot(U - 10.1, W + .22, s); a = M(a, c, g.kopf); b = M(b, h, g.kopf); l = mi(l, .28 + 1.7 * auf(4.5, 10.5, kn) + 1.7 * auf(1.5, .2, W) * auf(5.2, 2.5, U), g.kopf); d = mi(d, .32 + .36 * auf(3.5, 10.5, kn), g.kopf); dunkel = mi(dunkel, .35 * stirn, g.kopf); steif = mi(steif, .18, g.kopf); }
    return { a, b, l, d, dunkel, steif };
  },
  ohrfell: (rand, innen, y) => innen ? M([130, 116, 102], [184, 170, 150], auf(.25, .95, rand)) : M([128, 104, 78], [70, 58, 48], auf(.1, .8, y)),
  wesen: { bauch: 8.6, gesaess: 7.6, traege: .72, schwanzdick: [2, 2.3, 2.5, 2.4, 1.8], wedeln: .4, gewichte: { traben: 2.6, maeusesprung: 0, lauschen: 1.6, strecken: .7 } },
});
