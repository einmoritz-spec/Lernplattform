/* Schweinswal. Rund und gedrungen, stumpfer Kopf ohne Schnabel, kurze dreieckige Rückenfinne, waagerechte Fluke. Einheit rund 2,7 cm.
   Die Fluke hängt am Ende des Schwanzes. Hinterbeine hat er nicht: die Gelenke stecken winzig im letzten Schwanzglied */
"use strict";
const { bau, auf, M } = require("../koerper.js");
const strahl = (k, a, b, r0, r1, w = .5) => ({ k, z: [a, b, r0, r1], w }), YS = 8.7;
/* Zwischen den Umrisszahlen weich auffüllen: die glatte, glänzende Haut zeigt sonst jede Stufe */
const dicht = (P, n = 4) => P.flatMap((p, i) => { if (i === P.length - 1) return [p]; const g = k => P[Math.min(P.length - 1, Math.max(0, k))], [a, b, c, d] = [g(i - 1), p, g(i + 1), g(i + 2)]; return Array.from({ length: n }, (_, k) => { const t = k / n; return p.map((_, m) => .5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t * t * t)); }); });
const reihe = (n, f) => Array.from({ length: n }, (_, i) => f(i / (n - 1)));
/* Finne: Strahlen von der Wurzel zur Spitze, Hinterkante leicht eingebuchtet */
const finne = reihe(11, u => strahl("lende", [3.2 - 9.4 * u, 14.1 - .75 * u, 0], [-4.9 - .7 * u, 17.7 - .9 * u * u, 0], .60 - .22 * u, .15, .7));
/* Fluke: je Seite ein nach hinten geschwungener Flügel, in der Mitte eine Kerbe */
const fluke = reihe(13, u => strahl("schwanz4", [-27.4 - 3.5 * u, YS, .1], [-33.2 + 1.1 * Math.pow(u, 1.6), YS, 7.8 - 6.4 * Math.pow(u, 1.15)], .46 - .1 * u, .15, .45));
module.exports = bau({
  name: "Schweinswal", latein: "Phocoena phocoena", laenge_cm: 150, massstab: 2.7, bauart: "wal", glanz: .9, ohnefell: true, glatt: .6, nasenweich: true,
  rumpf: dicht([[-18, 11.2, 6.0, 1.9], [-14, 12.6, 4.8, 3.2], [-8, 14.1, 3.2, 4.7], [-1, 14.9, 2.3, 5.7], [5, 14.4, 2.1, 5.8], [10, 13.3, 2.6, 5.2], [13, 12.4, 3.2, 4.7]]),
  hals: dicht([[9, 8.0, 5.4, 5.2], [13, 7.8, 4.6, 4.6], [16, 7.7, 4.0, 4.1]]), kopfgelenk: [14.6, 7.7],
  kopf: dicht([[16, 7.7, 4.0, 4.1], [18.6, 7.55, 3.45, 3.5], [20.8, 7.25, 2.7, 2.75], [22.3, 6.95, 1.95, 2.05], [23.1, 6.8, 1.4, 1.5]], 3),
  nasenfarbe: [62, 66, 71], nase: [[22.9, 7.3], [.7, .7, .8], 0],
  maul: { x: 20.6, y: x => 6.2 + .13 * (23.6 - x) - .05 * (x - 20.6) * (23.6 - x), kinn: 22.7, dick: 1.3, breit: 1.55, linie: [92, 95, 99] },
  loecher: [[[16.6, 11.6, 0], [.16, .45, .55]]],
  ohr: { keins: true },
  auge: { ort: [18.6, 7.55, 3.3], r: .44, tief: .74, iris: [30, 22, 17], ring: [22, 23, 25], rund: 1, um: [60, 64, 69], pupille: .5, richt: [.35, .02, .94] },
  vorn: { g: [[10.4, 5.3, 3.0], [9.5, 4.8, 4.3], [8.6, 4.3, 5.3], [7.8, 3.8, 6.2]], r: [1.5, 1.15, .85, .6], flach: .8, fuss: "fluke", dahin: [-.74, -.38, .56], quer: [.66, .05, .75], lang: 5.8, breit: .85, ansatz: 1.15, strahlen: [.70, .86, .96, 1, .97, .88, .72], dick: [.44, .20], haut: .9, krallen: false },
  hinten: { g: [[-27.4, 8.8, .1], [-27.9, 8.6, .1], [-28.5, 8.7, .1], [-29.1, 8.7, .1]], r: [.12, .12, .12, .12], fuss: "fluke", dahin: [-1, 0, 0], quer: [0, 0, 1], lang: .3, breit: .05, ansatz: .05, strahlen: [1, 1], dick: [.1, .1], krallen: false },
  schwanz: { g: [[-16.5, YS, 0], [-19.4, YS, 0], [-22.2, YS, 0], [-24.8, YS, 0], [-27.2, YS, 0], [-30.2, YS, 0]], r: [.3, .3, .3, .3, .3, .3] },
  teile: [{ k: "kopf", e: [[20.5, 5.7, 0], [2.7, 1.25, 2.2], 5], w: 1.6 }, ...finne, ...fluke, { k: "schwanz0", r: dicht([[-15.0, 8.6, 3.5, 2.9], [-18.5, YS, 2.75, 1.95], [-22, YS, 1.95, 1.25], [-25.4, YS, 1.25, .80], [-28.2, YS, .62, .72], [-30.4, YS, .30, .80]], 4), w: 1.2 }],
  sohle: [52, 55, 60], fein: { pfote: -2, netz: [.30, .22, .14] }, schnurr: [], mitte: [0, 3, 0], radius: 42, kopfmitte: [17, 7.8, 0],
  fell(p, n, g, z) {
    const [x, y] = p, s = Math.abs(p[2]), r = z.rauschen, bein = Math.max(g.pfote || 0, (g.bein || 0) * auf(4.9, 5.7, s) * (x > 0 ? 1 : 0)), f = (r(.22) - .5) * 1.7 + (r(.7) - .5) * .4;
    /* Rücken dunkelgrau, Flanke läuft wolkig ins Weiß des Bauchs, vorn tiefer als hinten */
    const kante = 7.4 + .9 * auf(6, -14, x) - .5 * auf(12, 20, x), h = y + f; let c = M([214, 216, 212], [136, 142, 146], auf(kante - 2.2, kante + 1.2, h)); c = M(c, [60, 65, 71], auf(kante + .6, kante + 4.2, h)); c = M(c, [44, 48, 53], auf(11.6, 14.4, y) * .85);
    if ((g.schwanz || 0) > 0) c = M(c, [54, 58, 64], auf(-18, -25, x) * .92);
    if (y > 14.6 && x < 3 && x > -8) c = M(c, [48, 52, 57], .9);
    /* dunkler Streif vom Mundwinkel zur Flosse, dunkle Lippe */
    const t = Math.min(1, Math.max(0, (20 - x) / 10)), st = Math.abs(y - (6.7 - 1.6 * t)); if (x > 9.6 && x < 20.4) c = M(c, [92, 97, 102], auf(.55, .1, st) * .5 * auf(20.4, 19.4, x));
    if (x > 20) c = M(c, [78, 82, 87], auf(1.0, .1, Math.abs(y - (6.15 + .16 * (23.6 - x)))) * .45 * auf(20, 21.6, x));
    /* dunkler Augenfleck */ if (x > 16) c = M(c, [70, 75, 80], auf(1.5, .4, Math.hypot(x - 18.7, (y - 7.55) * 1.3)) * .55);
    if (bein > 0) c = M(c, [54, 58, 63], bein * .9);
    return { a: c, b: c, l: .1, d: .5, dunkel: 0, steif: .2 };
  },
  ohrfell: () => [60, 64, 69], wesen: {},
});
