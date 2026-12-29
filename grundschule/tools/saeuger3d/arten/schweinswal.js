/* Schweinswal. Rund und gedrungen, stumpfer Kopf ohne Schnabel, kurze dreieckige Rückenfinne, waagerechte Fluke. Einheit rund 2,7 cm.
   Die Fluke hängt am Ende des Schwanzes. Hinterbeine hat er nicht: die Gelenke stecken winzig im letzten Schwanzglied */
"use strict";
const { bau, auf, M } = require("../koerper.js");
const strahl = (k, a, b, r0, r1, w = .5) => ({ k, z: [a, b, r0, r1], w }), YS = 8.7;
/* Zwischen den Umrisszahlen weich auffüllen: die glatte, glänzende Haut zeigt sonst jede Stufe */
const dicht = (P, n = 4) => P.flatMap((p, i) => { if (i === P.length - 1) return [p]; const g = k => P[Math.min(P.length - 1, Math.max(0, k))], [a, b, c, d] = [g(i - 1), p, g(i + 1), g(i + 2)]; return Array.from({ length: n }, (_, k) => { const t = k / n; return p.map((_, m) => .5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t * t * t)); }); });
const reihe = (n, f) => Array.from({ length: n }, (_, i) => f(i / (n - 1)));
/* Finne: Strahlen von der Wurzel zur Spitze, Hinterkante leicht eingebuchtet */
const finne = reihe(9, u => strahl("lende", [1.6 - 6.6 * u, 14.2 - .35 * u, 0], [-4.9 - .5 * u, 18.4 - .75 * u * u, 0], .62 - .24 * u, .17, .6));
/* Fluke: je Seite ein nach hinten geschwungener Flügel, in der Mitte eine Kerbe */
const fluke = reihe(13, u => strahl("schwanz4", [-27.4 - 3.5 * u, YS, .1], [-33.2 + 1.1 * Math.pow(u, 1.6), YS, 7.8 - 6.4 * Math.pow(u, 1.15)], .46 - .1 * u, .15, .45));
module.exports = bau({
  name: "Schweinswal", latein: "Phocoena phocoena", laenge_cm: 150, massstab: 2.7, bauart: "wal", glanz: .9, ohnefell: true, glatt: .6, nasenweich: true,
  rumpf: dicht([[-18, 11.2, 6.0, 1.9], [-14, 12.6, 4.8, 3.2], [-8, 14.1, 3.2, 4.7], [-1, 14.9, 2.3, 5.7], [5, 14.8, 2.1, 5.9], [10, 14.2, 2.5, 5.5], [13, 13.6, 3.1, 5.1]]),
  hals: dicht([[9, 8.4, 5.8, 5.4], [13, 8.4, 5.2, 5.0], [16, 8.5, 4.7, 4.6]]), kopfgelenk: [14.6, 8.5],
  kopf: dicht([[16, 8.6, 4.7, 4.6], [18.6, 8.5, 4.15, 4.0], [20.8, 8.1, 3.25, 3.15], [22.2, 7.5, 2.35, 2.35], [22.9, 7.1, 1.7, 1.75]], 3),
  nasenfarbe: [62, 66, 71], nase: [[22.6, 7.9], [.7, .8, .8], 0],
  maul: { x: 20.6, y: x => 6.2 + .13 * (23.6 - x) - .05 * (x - 20.6) * (23.6 - x), kinn: 22.7, dick: 1.3, breit: 1.55, linie: [92, 95, 99] },
  loecher: [[[17.0, 12.95, 0], [.16, .45, .55]]],
  ohr: { keins: true },
  auge: { ort: [18.7, 8.1, 3.7], r: .44, tief: .74, iris: [30, 22, 17], ring: [22, 23, 25], rund: 1, um: [60, 64, 69], pupille: .5, richt: [.35, .02, .94] },
  vorn: { g: [[10.4, 5.6, 3.4], [9.4, 4.3, 5.0], [8.6, 3.3, 6.1], [8.0, 2.8, 6.7]], r: [1.9, 1.35, 1.05, .8], flach: .8, fuss: "fluke", dahin: [-.80, -.26, .54], quer: [.62, .05, .78], lang: 7.0, breit: 1.05, ansatz: 1.05, strahlen: [.74, .92, 1, .95, .80], dick: [.42, .20], haut: .8, krallen: false },
  hinten: { g: [[-27.4, 8.8, .1], [-27.9, 8.6, .1], [-28.5, 8.7, .1], [-29.1, 8.7, .1]], r: [.12, .12, .12, .12], fuss: "fluke", dahin: [-1, 0, 0], quer: [0, 0, 1], lang: .3, breit: .05, ansatz: .05, strahlen: [1, 1], dick: [.1, .1], krallen: false },
  schwanz: { g: [[-16.5, YS, 0], [-19.4, YS, 0], [-22.2, YS, 0], [-24.8, YS, 0], [-27.2, YS, 0], [-30.2, YS, 0]], r: [2.1, 1.65, 1.25, .95, .70, .46] },
  teile: [{ k: "kopf", e: [[20.4, 5.9, 0], [2.7, 1.5, 2.5], 4], w: 1.6 }, ...finne, ...fluke, ...[-1, 1].flatMap(q => [strahl("schwanz0", [-16.5, YS + q * 1.0, 0], [-19.4, YS + q * .95, 0], 2.0, 1.45, 1), strahl("schwanz1", [-19.4, YS + q * .95, 0], [-22.2, YS + q * .85, 0], 1.45, 1.0, 1), strahl("schwanz2", [-22.2, YS + q * .85, 0], [-24.8, YS + q * .65, 0], 1.0, .7, 1), strahl("schwanz3", [-24.8, YS + q * .65, 0], [-27.6, YS + q * .2, 0], .7, .5, 1)])],
  sohle: [52, 55, 60], fein: { pfote: -2, netz: [.29, .23, .155] }, schnurr: [], mitte: [0, 3, 0], radius: 42, kopfmitte: [17, 8.5, 0],
  fell(p, n, g, z) {
    const [x, y] = p, s = Math.abs(p[2]), r = z.rauschen, bein = Math.max(g.pfote || 0, (g.bein || 0) * auf(4.6, 5.8, s) * (x > 0 ? 1 : 0)), f = (r(.22) - .5) * 1.7 + (r(.7) - .5) * .4;
    /* Rücken dunkelgrau, Flanke läuft wolkig ins Weiß des Bauchs, vorn tiefer als hinten */
    const kante = 7.4 + .9 * auf(6, -14, x) - .5 * auf(12, 20, x), h = y + f; let c = M([214, 216, 212], [136, 142, 146], auf(kante - 2.2, kante + 1.2, h)); c = M(c, [60, 65, 71], auf(kante + .6, kante + 4.2, h)); c = M(c, [44, 48, 53], auf(11.6, 14.4, y) * .85);
    if ((g.schwanz || 0) > 0) c = M(c, [54, 58, 64], auf(-18, -25, x) * .92);
    if (y > 14.6 && x < 3 && x > -8) c = M(c, [48, 52, 57], .9);
    /* dunkler Streif vom Mundwinkel zur Flosse, dunkle Lippe */
    const t = Math.min(1, Math.max(0, (20 - x) / 10)), st = Math.abs(y - (6.7 - 1.6 * t)); if (x > 9.6 && x < 20.4) c = M(c, [92, 97, 102], auf(.55, .1, st) * .5 * auf(20.4, 19.4, x));
    if (x > 20) c = M(c, [78, 82, 87], auf(1.0, .1, Math.abs(y - (6.15 + .16 * (23.6 - x)))) * .45 * auf(20, 21.6, x));
    /* dunkler Augenfleck */ if (x > 16) c = M(c, [70, 75, 80], auf(1.5, .4, Math.hypot(x - 18.8, (y - 8.1) * 1.3)) * .55);
    if (bein > 0) c = M(c, [54, 58, 63], bein * .9);
    return { a: c, b: c, l: .1, d: .5, dunkel: 0, steif: .2 };
  },
  ohrfell: () => [60, 64, 69], wesen: {},
});
