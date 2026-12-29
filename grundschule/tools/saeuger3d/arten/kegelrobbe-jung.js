/* Junge Kegelrobbe im weißen Wollfell der ersten Wochen: kurzes, rundes Gesicht, riesige dunkle Augen, dichtes weiches Fell. Einheit rund 2 cm */
"use strict";
const { bau, auf, M, schnurr } = require("../koerper.js"), { bauch, lider, lidfarbe } = require("./seehund.js");
module.exports = bau({
  name: "Kegelrobbe (Jungtier)", latein: "Halichoerus grypus", laenge_cm: 95, massstab: 2.05, bauart: "robbe", nasenweich: true, haarab: .55, dichte: 1.05,
  rumpf: [[-20.0, 5.2, 1.7, 1.6], [-17.5, 7.0, 1.0, 2.9], [-14, 9.4, .7, 4.6], [-8, 12.0, .6, 6.3], [-1, 13.2, .6, 7.0], [5, 13.0, .7, 6.7], [9.5, 12.6, 1.2, 5.8], [12, 12.6, 2.4, 5.0]],
  hals: [[8, 7.4, 5.2, 5.3], [12, 8.7, 4.5, 4.7], [16.2, 10.6, 3.7, 3.9]], kopfgelenk: [15.8, 10.4], kopfgross: 1.12,
  kopf: [[16.4, 10.9, 3.5, 3.8], [18.6, 11.1, 3.4, 3.65], [20.4, 10.7, 2.75, 2.85], [21.7, 9.95, 1.95, 1.95], [22.9, 9.7, 1.45, 1.4]],
  backen: [[22.7, 9.2, .95], [1.3, 1.10, 1.22], -8], nasenfarbe: [40, 34, 32], nase: [[23.7, 10.3], [.55, .54, .74], -22],
  maul: { x: 21.5, y: x => 8.4 - .05 * (x - 21.5) * (x - 24.3), kinn: 22.5, dick: .85, breit: 1.1, linie: [70, 60, 54] },
  loecher: [[[24.12, 10.38, .36], [.5, .38, .10], 24], [[24.25, 9.35, 0], [.5, .60, .07]]],
  ohr: { keins: true },
  auge: { ort: [20.6, 11.5, 1.9], r: 1.08, tief: .76, iris: [30, 20, 15], ring: [18, 14, 12], rund: .35, um: [70, 60, 54], pupille: .52, richt: [.76, .16, .63] },
  vorn: { g: [[7.6, 6.2, 3.6], [5.4, 3.6, 5.2], [6.2, 1.9, 6.5], [4.8, 1.05, 7.3]], r: [2.6, 1.9, 1.3, 1.0], flach: .8, fuss: "fluke", dahin: [-.94, -.10, .33], quer: [.33, .12, .94], lang: 5.4, breit: 2.1, ansatz: .9, strahlen: [.78, .9, .98, 1, .96], dick: [.58, .34], haut: .5 },
  hinten: { g: [[-14, 4.8, 1.8], [-13, 3.3, 1.9], [-18.6, 3.3, 1.3], [-20.6, 3.1, 1.2]], r: [2.4, 2.1, 1.3, .95], flach: .7, fuss: "fluke", dahin: [-.99, .02, .13], quer: [0, 1, .08], lang: 7.4, breit: 2.3, ansatz: .7, strahlen: [1, .94, .88, .93, .99], dick: [.62, .36], haut: .5, krallen: false },
  schwanz: { g: [[-18.2, 5.0, 0], [-19.2, 4.9, 0], [-20.2, 4.8, 0], [-21.1, 4.65, 0], [-21.9, 4.5, 0], [-22.6, 4.35, 0]], r: [1.2, 1.0, .85, .72, .58, .38] },
  teile: [bauch(.85), ...lider([20.77, 11.535, 2.04], [.76, .16, .63], 1.08, .24), { k: "hals", e: [[15.0, 7.8, 0], [3.4, 2.3, 3.5], 22], w: 2.4 }, { k: "kopf", e: [[19.3, 9.1, 0], [2.9, 2.0, 2.8], 6], w: 1.4 }],
  krallen: [52, 45, 40], kralle: .7, sohle: [120, 108, 96], fein: { pfote: -2 },
  schnurr: schnurr(23.4, 9.4, 1.55, 28, 3.6), mitte: [0, 6, 0], radius: 40, kopfmitte: [19.5, 10.5, 0],
  fell(p, n, g, z) {
    const [x, y] = p, s = Math.abs(p[2]), r = z.rauschen, kopf = g.kopf || 0, bein = g.pfote || 0;
    let c = M([232, 224, 206], [208, 194, 168], auf(-.1, -.8, n[1]) * .7 + auf(.55, .8, r(.28)) * .35), l = 2.6, d = .43;
    if (kopf > 0) { const vorn = auf(21.6, 23.0, x); l = l + ((1.35 - .42 * vorn) - l) * kopf; d = d + (.33 - d) * kopf; c = M(c, [214, 202, 182], kopf * .35);
      c = M(c, [150, 138, 124], kopf * auf(22.0, 23.6, x) * .7);
      /* dunkler Tränenrand um die Augen */ c = M(c, [140, 126, 112], auf(1.75, 1.1, Math.hypot(x - 20.6, (y - 11.3) * .85, s - 2.1)) * .6 * kopf);
      /* rund ums Auge und unterm Kinn kurz, sonst hängt das Fell davor */ l = l + (.35 - l) * kopf * Math.max(auf(2.5, 1.5, Math.hypot(x - 20.8, y - 11.4, s - 2.1)), auf(9.2, 8.5, y) * auf(18.6, 20.2, x), auf(.8, .3, Math.abs(y - 8.7)) * auf(20.2, 21.2, x));
      c = M(c, [70, 60, 54], auf(.4, .2, Math.hypot(x - 17.4, y - 10.8)) * auf(1, 2, s) * .8); }
    c = lidfarbe(c, p, [20.77, 11.535, 2.04], [.76, .16, .63], 1.08, kopf, [62, 52, 47], .8);
    if (bein > 0) { l = l + (.45 - l) * bein; d = d + (.36 - d) * bein; c = M(c, [186, 174, 154], bein * .6); }
    return { a: c.map(v => v * .97), b: c, l, d, dunkel: 0, steif: .04 };
  },
  ohrfell: () => [200, 190, 170], wesen: { formen: { banane: { brust: .04, hals: .34 }, liegen: { hals: -.32, kn: .04 } }, gewichte: { robben: 1.6, gaehnen: 1.4, ruhen: 2.4 }, weg: [8, 20] },
});
