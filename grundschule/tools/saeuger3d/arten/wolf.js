/* Wolf im Winterfell. Einheit rund 2,65 cm: Schulter 28,5 Einheiten = 75 cm. Umriss nach Fotos europäischer Wölfe: hohe Beine, tiefe Brust, Kopf etwa in Rückenhöhe getragen, Schwanz hängt */
"use strict";
const { bau, auf, M, schnurr } = require("../koerper.js");
const mi = (a, b, t) => a + (b - a) * t, gl = (x, m, b) => Math.exp(-Math.pow((x - m) / b, 2));
/* Kopf in eigenen Maßen (u nach vorn, w nach oben), dann um das Kopfgelenk nach unten geneigt */
const NEIG = -0.27, CO = Math.cos(NEIG), SI = Math.sin(NEIG), KX = 14.8, KY = 29.2, k = (u, w, ...r) => [KX + u * CO - w * SI, KY + u * SI + w * CO, ...r];
/* Mundspalte als Gerade zwischen zwei Punkten am Kopf */
const gerade = (a, b) => x => a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
module.exports = bau({
  name: "Wolf", latein: "Canis lupus", laenge_cm: 125, massstab: 2.65, bauart: "hund",
  rumpf: [[-19.6, 26.0, 21.2, 1.9], [-16.8, 28.0, 19.0, 3.4], [-11.5, 28.6, 18.4, 3.9], [-5, 29.1, 17.0, 4.2], [1, 29.6, 15.2, 4.6], [6, 29.5, 14.6, 4.6], [10, 27.2, 16.0, 3.9]],
  hals: [[5.5, 21.9, 6.0, 4.6], [10.2, 24.9, 6.1, 5.1], [14.4, 27.9, 4.8, 4.6]], kopfgelenk: [KX, KY],
  kopfgross: 1.26,
  kopf: [k(.8, .5, 2.8, 3.8), k(2.7, .5, 2.8, 4.2), k(4.4, .25, 2.62, 3.4), k(5.9, -.36, 2.12, 2.55), k(7.2, -.80, 1.90, 2.16), k(8.8, -.88, 1.92, 1.88), k(10.2, -.90, 1.80, 1.64)],
  backen: [k(2.4, -.7, 3.1), [2.4, 1.9, 2.0], -26], nase: [k(11.4, .10), [.74, .68, .84], -20],
  maul: { x: k(7.2, -2)[0], y: gerade(k(7.2, -2.30), k(10.4, -1.92)), kinn: k(9.8, -1.9)[0], dick: .84, bogen: -.03, linie: [60, 53, 48], zunge: [k(8.8, -2.1, 0), [1.6, .16, .45]] },
  ohr: { ort: k(.1, 3.5, 2.8), hoch: 2.0, breit: 1.95, dick: .30, neig: -4, aus: 18, dreh: 40, spitz: .95, fein: .7 },
  auge: { ort: k(5.6, .62, 1.42), r: .78, tief: .84, iris: [140, 112, 66], ring: [15, 12, 11], um: [92, 80, 66], richt: [.88, .14, .45], lid: .12, schraeg: .28, weite: 1.05, pupille: .34, ho: [92, 80, 68], hu: [88, 76, 64], braue: .15, lidrand: .03 },
  vorn: { g: [[7.0, 21.8, 2.3], [4.6, 16.0, 2.6], [5.6, 6.9, 2.3], [6.0, 1.1, 2.4]], r: [3.7, 2.4, 1.28, 1.14], fuss: "pfote", lang: 1.7, breit: 1.4 },
  hinten: { g: [[-14.6, 23.8, 2.2], [-11.8, 16.2, 2.9], [-16.8, 9.2, 2.5], [-15.6, 1.1, 2.5]], r: [4.8, 3.1, 1.28, 1.12], flach: .62, fuss: "pfote", lang: 1.65, breit: 1.3 },
  mittelfuss: [.35, .55],
  schwanz: { g: [[-19.2, 25.2, 0], [-21.0, 22.4, 0], [-22.2, 18.6, 0], [-23.0, 15.4, 0], [-23.6, 12.4, 0], [-24.0, 9.8, 0]], r: [1.2, 1.5, 1.8, 1.8, 1.4, .6] },
  teile: [{ k: "kopf", e: [k(4.4, -2.0, 0), [3.0, 1.45, 1.5], -10], w: 1 }, { k: "kopf", e: [k(4.7, 1.35, 1.75), [1.3, .5, 1.0], -36], w: .9, s: 1 }],
  krallen: [38, 34, 31], kralle: .55, fein: { pfote: 12 }, schnurr: schnurr(...k(9.4, -1.2), 1.15, 14, 2.6),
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
    if (g.kopf > 0) { const U = (x - KX) * CO + (y - KY) * SI, W = (y - KY) * CO - (x - KX) * SI; let c = [92, 83, 73], h = [138, 127, 112];
      const stirn = auf(1.2, 2.8, W); c = M(c, [76, 68, 60], stirn); h = M(h, [118, 108, 96], stirn);
      /* helle Backe und Lefzen, Schnauze oben ocker, dunkler Schatten vom Auge schräg nach hinten */
      const lefze = auf(-.35, -1.05, W + (U - 8) * .06 + f * .12) * auf(4.8, 6.4, U), backe = auf(.2, -.9, W + f * .3 + (s - 3) * .1) * auf(6.6, 5.2, U), weiss = Math.max(lefze, backe * .92); c = M(c, [186, 176, 160], weiss); h = M(h, [234, 226, 211], weiss);
      const ruecken = auf(6, 7.5, U) * auf(-.6, .1, W + (U - 8) * .12); c = M(c, [94, 80, 66], ruecken * (1 - weiss)); h = M(h, [123, 110, 96], ruecken * (1 - weiss));
      const braue = gl(U, 5.3, 1.0) * gl(W, 1.75, .42) * gl(s, 1.55, .75) * .8; c = M(c, [180, 164, 140], braue); h = M(h, [220, 206, 182], braue);
      const wange = gl(W, .15 - (5 - U) * .42, .42) * auf(5.2, 4.4, U) * auf(1.2, 2.4, U) * auf(1.6, 2.4, s) * .8; c = M(c, [62, 55, 49], wange); h = M(h, [92, 83, 74], wange);
      const lid = auf(1.05, .5, Math.hypot((U - 6.4) * .85, (W - .8) + (U - 6.4) * .3)) * auf(.9, 1.3, s) * .38; c = M(c, [48, 41, 36], lid); h = M(h, [70, 61, 53], lid);
      const kn = Math.hypot(U - 11.1, W + .42, s); a = M(a, c, g.kopf); b = M(b, h, g.kopf); l = mi(l, .28 + 1.7 * auf(4.5, 10.5, kn) + 1.7 * auf(1.5, .2, W) * auf(5.2, 2.5, U), g.kopf); if (g.kopf > .5 && U > 3.4 && W < -1.2) l = mi(l, .3, auf(3.4, 6.0, U)); d = mi(d, .32 + .36 * auf(3.5, 10.5, kn), g.kopf); dunkel = mi(dunkel, .35 * stirn, g.kopf); steif = mi(steif, .18, g.kopf); }
    return { a, b, l, d, dunkel, steif };
  },
  ohrfell: (rand, innen, y) => innen ? M(M([138, 125, 110], [186, 173, 154], auf(.2, .62, rand)), M([112, 95, 78], [66, 56, 48], auf(.1, .8, y)), auf(.70, .84, rand)) : M([108, 91, 74], [62, 53, 46], auf(-.1, .7, y)),
  wesen: { bauch: 8.6, gesaess: 7.6, traege: .72, schwanzdick: [2, 2.3, 2.5, 2.4, 1.8], wedeln: .4, gewichte: { traben: 2.6, maeusesprung: 0, lauschen: 1.6, strecken: .7 } },
});
