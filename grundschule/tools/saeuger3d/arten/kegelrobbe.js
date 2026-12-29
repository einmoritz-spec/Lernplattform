/* Kegelrobbe: langes, kegelförmiges Profil ohne Stirnabsatz, Auge auf halbem Weg zwischen Nase und Ohr, Nasenlöcher fast parallel.
   kegelrobbe = dunkler Bulle mit hellen Flecken, kegelrobbe-w = helle Kuh mit dunklen Flecken. m: 1 Bulle, 0 Kuh */
"use strict";
const { bau, auf, M, schnurr } = require("../koerper.js"), { fleck, tupfen, bauch, lider, lidfarbe } = require("./seehund.js");
const kegel = (m, P) => { const mi = (a, b) => a + (b - a) * m; return bau({
  latein: "Halichoerus grypus", bauart: "robbe", glanz: .45, ohnefell: true, glatt: .6, nasenweich: true,
  rumpf: [[-20.5, 5.2, 1.7, 1.5], [-17.5, 7.8, .7, 3.3], [-14, 10.3, .1, 5.1], [-8, mi(13.1, 13.4), 0, 7.2], [-1, mi(14.6, 15.0), 0, 8.1], [5, mi(14.4, 15.4), .1, mi(7.6, 8.2)], [9.5, mi(13.4, 15.0), .6, mi(6.2, 7.2)], [12, mi(13.0, 14.6), 1.8, mi(5.1, 6.1)]],
  hals: [[8, 7.6, mi(5.5, 6.3), mi(5.6, 6.4)], [12, mi(8.7, 8.9), mi(4.6, 5.5), mi(4.7, 5.6)], [16.4, 10.6, mi(3.6, 4.1), mi(3.6, 4.2)]], kopfgelenk: [16.2, 10.4],
  kopf: [[16.8, 11.0, mi(3.4, 3.8), mi(3.4, 3.8)], [19.2, 11.2, mi(3.1, 3.4), mi(3.1, 3.3)], [21.6, 11.0, mi(2.6, 2.95), mi(2.4, 2.6)], [23.8, mi(10.6, 11.0), mi(2.2, 2.75), mi(1.95, 2.3)], [25.4, mi(10.3, 10.5), mi(1.85, 2.2), mi(1.7, 2.1)]],
  backen: [[25.35, 9.65, 1.1], [1.65, mi(1.2, 1.45), mi(1.3, 1.5)], -6], nasenfarbe: P.nase, nase: [[26.6, mi(10.95, 11.3)], [.62, .62, .95], -18],
  maul: { x: 23.0, y: x => 8.75 - .04 * (x - 23) * (x - 27), kinn: 25.4, dick: mi(1.0, 1.15), breit: 1.15, linie: P.linie },
  loecher: [[[27.05, mi(11.0, 11.35), .47], [.5, .44, .12], 12], [[27.0, 9.7, 0], [.55, .75, .08]]],
  ohr: { keins: true },
  auge: { ort: [21.3, mi(12.25, 12.55), mi(1.85, 2.05)], r: mi(.90, .84), tief: .74, iris: [34, 24, 17], ring: [16, 13, 12], rund: .35, um: P.um, pupille: .5, richt: [.70, .24, .67] },
  vorn: { g: [[7.6, 6.2, 3.8], [5.2, 3.6, 5.6], [6.0, 1.9, 7.1], [4.6, 1.05, 8.0]], r: [2.7, 2.0, 1.35, 1.0], flach: .8, fuss: "fluke", dahin: [-.94, -.10, .33], quer: [.33, .12, .94], lang: 5.9, breit: 2.3, ansatz: .9, strahlen: [.78, .9, .98, 1, .96], dick: [.58, .34], haut: .5 },
  hinten: { g: [[-14, 4.8, 1.9], [-13, 3.3, 2.0], [-18.6, 3.3, 1.35], [-21.0, 3.1, 1.25]], r: [2.6, 2.3, 1.3, .95], flach: .7, fuss: "fluke", dahin: [-.99, .02, .13], quer: [0, 1, .08], lang: 8.0, breit: 2.5, ansatz: .7, strahlen: [1, .94, .88, .93, .99], dick: [.62, .36], haut: .5, krallen: false },
  schwanz: { g: [[-18.6, 5.0, 0], [-19.6, 4.9, 0], [-20.6, 4.8, 0], [-21.5, 4.65, 0], [-22.3, 4.5, 0], [-23, 4.35, 0]], r: [1.2, 1.0, .85, .72, .58, .38] },
  teile: [bauch(mi(.97, 1.04)), ...lider([mi(21.17, 21.13), mi(12.205, 12.49), mi(1.725, 1.89)], [.70, .24, .67], mi(.90, .84), mi(.24, .25)), { k: "hals", e: [[15.8, 7.7, 0], [mi(3.8, 4.4), mi(2.5, 3.1), mi(3.5, 4.3)], 20], w: 2.4 }, ...(m > .5 ? [[8.6, 7.9, 7.35, 7.15], [10.8, 8.15, 6.75, 6.6], [12.9, 8.6, 6.0, 5.95]].map(([x, y, h, b]) => ({ k: "hals", e: [[x, y, 0], [.55, h, b], 14], w: .9 })) : []), { k: "kopf", e: [[20.6, 9.2, 0], [3.4, mi(1.7, 2.1), mi(2.2, 2.6)], 4], w: 1.4 }],
  krallen: [44, 40, 36], kralle: .8, sohle: [82, 76, 70], fein: { pfote: -2, netz: [mi(.305, .33), .215, .15] },
  schnurr: [...schnurr(26.0, 9.9, 1.8, 36, 4.0), ...[0, 1].flatMap(i => [1, -1].map(q => [[21.0 - i * .3, mi(13.3, 13.65), (1.5 + i * .25) * q], [-.7, .7, .6 * q], 1.0 - i * .3]))],
  mitte: [0, 6, 0], radius: 40, kopfmitte: [21, 10.5, 0],
  fell(p, n, g, z) {
    const [x, y] = p, s = Math.abs(p[2]), r = z.rauschen, f = r(.8) - .5, wo = [p[0] + (r(1.0) - .5) * 1.1, p[1] + (r(1.1) - .5) * 1.1, p[2] + (r(1.2) - .5) * 1.1], oben = auf(-.35, .75, n[1] + f * .3), unten = auf(-.1, -.75, n[1] + f * .25), kopf = g.kopf || 0, bein = g.pfote || 0;
    let c = M(P.seite, P.ruecken, oben); c = M(c, P.bauch, unten); c = c.map(v => v * (1 + (r(.30) - .5) * .26));
    /* große, unregelmäßige Flecken, weniger und gröber als beim Seehund */
    const [a1, w1] = fleck(wo, .42, 23, .62), [a2] = fleck(wo, .85, 137, .34), dk = Math.max(auf(.07, -.07, a1) * (.65 + .35 * w1), auf(.08, -.12, a2) * .75) * P.stark(oben, unten) * (1 - .75 * kopf * auf(17, 21, x)) * (1 - .7 * bein); c = M(c, P.fleck, dk);
    if (m > .5 && kopf < 1) c = c.map(v => v * (1 - .16 * auf(.55, .95, Math.sin((x - y * .45) * 2.6 + f * 1.5)) * auf(8, 11, x) * auf(18, 15, x))); /* Halsfalten des Bullen */
    if (kopf > 0) { const h = M(P.kopf, P.kehle, auf(10.4, 8.8, y)); c = M(c, h, kopf * .6); c = M(c, P.schnauze, auf(23.6, 25.6, x) * kopf * .55); c = M(c, [30, 27, 25], auf(.42, .22, Math.hypot(x - 17.9, y - 11.3)) * auf(1, 2, s) * .9); }
    c = lidfarbe(tupfen(c, p, kopf, [25.2, 9.9]), p, [mi(21.17, 21.13), mi(12.205, 12.49), mi(1.725, 1.89)], [.70, .24, .67], mi(.90, .84), kopf, m > .5 ? [26, 23, 21] : undefined);
    if (bein > 0) c = M(c, P.flosse, bein * .65);
    return { a: c, b: c, l: .2, d: .5, dunkel: 0, steif: .2 };
  },
  ohrfell: () => [90, 86, 80], wesen: { formen: { banane: { brust: .04, hals: .34 }, liegen: { hals: -.32, kn: .04 } } }, ...P.dazu,
}); };
module.exports = kegel(1, { seite: [92, 86, 79], ruecken: [62, 58, 54], bauch: [104, 97, 88], fleck: [138, 130, 118], stark: o => .50 - .30 * o, kopf: [66, 61, 57], kehle: [84, 78, 71], schnauze: [58, 53, 49], flosse: [54, 50, 46], um: [34, 30, 28], nase: [36, 32, 30], linie: [30, 26, 24], dazu: { name: "Kegelrobbe (Bulle)", laenge_cm: 220, massstab: 4.7 } });
Object.assign(module.exports, { kegel });
