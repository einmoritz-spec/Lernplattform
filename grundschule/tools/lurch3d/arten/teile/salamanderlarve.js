/* Larve des Feuersalamanders. Kennzeichen: breiter Kopf, drei Paar Kiemenbüschel, vier Beine von Anfang an, Flossensaum am Schwanz, heller Fleck an jedem Beinansatz (LWF-Merkblatt 58, HLNUG 2025).
   alter 0 frisch abgesetzt (rund 3 cm) bis 1 kurz vor dem Landgang (rund 6 cm): Kiemen und Saum werden kleiner, gelbe Flecken erscheinen */
"use strict";
const { auf, M, blob, fuss, glatt, zellen } = require("../../teile.js"), mi = (a, b, t) => a + (b - a) * t;
module.exports = (alter, mehr, kopf = 1) => {
  const t = alter, dick = 1 + .10 * t, vorn = [[1.75, 1.00, .62], [1.35, 1.02, 1.45], [1.80, .22, 2.00], [2.05, .13, 2.24], [2.45, .08, 2.55]], hinten = [[-2.75, .92, .42], [-2.25, 1.0, 1.35], [-2.95, .22, 1.85], [-2.78, .13, 2.15], [-2.5, .08, 2.5]];
  const X = [[-9.0, .98, .05, .035], [-7.6, .96, .15, .10], [-6.0, .95, .27, .18], [-4.6, .94, .40, .29], [-3.4, .93, .52, .43], [-2.4, .95, .60, .58], [-1.0, .96, .68 * dick, .72 * dick], [.4, .98, .68 * dick, .74 * dick], [1.6, 1.0, .62, .72], [2.4, 1.02, .60, .86], [3.1, 1.03, .60, 1.08], [3.9, 1.02, .55, 1.08], [4.6, .97, .43, .88], [5.05, .93, .30, .60], [5.28, .91, .18, .36]].map(x => [x[0], x[1], x[2], x[3] * mi(1, kopf, auf(1.2, 2.6, x[0]))]), mitte = glatt(X), saum = 1 - .55 * t;
  const grund = M([112, 92, 62], [44, 40, 36], t * .9), dunkel = M([48, 38, 26], [18, 17, 18], t), hell = M([232, 206, 128], [246, 188, 28], t);
  const FL = [[2.7, 48, .30], [2.9, -52, .28], [4.0, 34, .20], [4.05, -30, .19], [.9, 30, .24], [.4, -34, .26], [-.7, 24, .22], [-1.3, -30, .24], [-2.2, 34, .20], [-3.3, -22, .17], [-4.4, 24, .15], [-5.6, -20, .12]];
  const hautsaum = (u, r, p, rausch) => { const z = zellen(p[0] + 7, p[1] * 1.2, .42), rad = rausch([p[0] * 2, p[1] * 2, 3], 2); return { c1: M(grund, dunkel, .25 + .35 * r), c2: dunkel, f1: z.a < .4 ? .13 * z.z + .02 - z.a : -1, w1: .08, alpha: mi(.95, .50, auf(0, .75, r)) * (1 - .55 * auf(.85, 1, r)) * mi(1, .9, rad), glanz: .5, licht: 1 }; };
  return {
    bauart: "molch", wasser: true, netz: .052, tau: .09, feld: .6, korn: 7, bildweite: .46,
    gelenke: { achse: [[-9, .98], [-8, .96], [-7.1, .96], [-6.3, .95], [-5.5, .95], [-4.7, .94], [-4.0, .94], [-3.4, .93], [-2.7, .95], [-1.3, .96], [.1, .97], [1.4, 1], [2.3, 1.02], [5.4, .92]], vorn, hinten, kehle: [3.4, .7, 0], kiemen: [[2.35, 1.30, .84], [2.12, 1.18, .88], [1.95, 1.02, .88]] },
    teile: [{ k: "A", rumpf: X, w: .22 }, { k: "A", e: [[3.95, 1.34, .72], [.34, .24, .22], 0, 20], w: .2 },
      { k: "v0", z: [vorn[0], vorn[1], .23, .17], w: .26 }, { k: "v1", z: [vorn[1], vorn[2], .17, .115], w: .12 }, ...fuss("v", vorn, { zehen: 4, faecher: 80, lang: .56, dick: .072, handr: .15, w: .05 }),
      { k: "h0", z: [hinten[0], hinten[1], .28, .19], w: .28 }, { k: "h1", z: [hinten[1], hinten[2], .19, .12], w: .12 }, ...fuss("h", hinten, { zehen: 5, faecher: 96, lang: .58, dick: .070, handr: .16, w: .05 })],
    falten(p) { const u = (p[0] + 2.0) / .36, r = Math.abs(u - Math.round(u)); return .018 * auf(-2.3, -1.6, p[0]) * auf(1.5, .9, p[0]) * auf(.2, .55, Math.abs(p[2])) * (1 - auf(0, .3, r)) + .030 * (1 - auf(0, .10, Math.abs(p[1] - .80 - .03 * (5.3 - p[0])))) * auf(3.7, 3.9, p[0]) + .10 * (1 - auf(0, .16, Math.abs(p[0] - 2.12 - .3 * (p[1] - 1)))) * auf(.45, .62, Math.abs(p[2])) * auf(1.3, 1.12, Math.abs(p[2])) * auf(1.4, 1.25, p[1]) * auf(.35, .5, p[1]); },
    zonen: [{ k: "U", m: [3.3, .55, 0], r: [1.3, .42, 1.0], kern: .3, wo: p => auf(.8, .6, p[1]) }],
    kiemen: [0, 1, 2].map(i => { const L = [1.35, 1.55, 1.35][i] * mi(1, .42, t), a = [[2.30, 1.32, .72], [2.10, 1.22, .74], [1.94, 1.06, .74]][i], hoch = [.62, .34, .06][i]; return { p: [a, [a[0] - L * .28, a[1] + L * hoch * .55, a[2] + L * .52], [a[0] - L * .68, a[1] + L * hoch * .85, a[2] + L * .82], [a[0] - L * 1.06, a[1] + L * hoch * .80, a[2] + L * .95]], r: .085 * mi(1, .8, t), faeden: 26, lang: .46 * mi(1, .55, t), farbe: M([104, 78, 54], [58, 42, 38], t), spitze: [112, 46, 38] }; }),
    saeume: [{ basis: [[.7, 1.60], [-1, 1.60], [-2.6, 1.50], [-4.6, 1.30], [-6.4, 1.18], [-8, 1.05], [-9.0, .99]], rand: [[.7, 1.62], [-1.1, 1.62 + .30 * saum], [-2.8, 1.56 + .52 * saum], [-4.8, 1.36 + .74 * saum], [-6.7, 1.2 + .66 * saum], [-8.5, 1.05 + .40 * saum], [-9.55, .98]], n: 90, m: 7, farbe: hautsaum }, { basis: [[-3.1, .44], [-4.6, .56], [-6.2, .70], [-8, .86], [-9.0, .96]], rand: [[-3.1, .42], [-4.7, .52 - .42 * saum], [-6.6, .68 - .52 * saum], [-8.4, .82 - .30 * saum], [-9.55, .98]], n: 70, m: 6, farbe: hautsaum }],
    auge: { m: [3.98, 1.30, .84], r: .215, n: [.30, .34, .88], iris: M([150, 118, 58], [40, 30, 20], t), iris2: M([90, 66, 34], [26, 20, 14], t), rand: [20, 16, 12], pupille: "rund", weite: .84, lid: grund },
    farbe(p, n, z) {
      const [cy, ho, br] = mitte(p[0]), w = Math.atan2(p[2] / br, (p[1] - cy) / ho) * 180 / Math.PI, bauch = auf(.05, -.65, n[1]) * (1 - z.bein), q = [p[0], p[1], Math.abs(p[2])], a = z.rausch(1.6), b = z.rausch(4.2);
      /* heller Fleck am Beinansatz: sitzt oben auf dem Oberarm und Oberschenkel */ const bei = Math.max(.36 - Math.hypot(q[0] - 1.60, (q[1] - 1.18) * 1.1, q[2] - .92), .34 - Math.hypot(q[0] + 2.62, (q[1] - 1.10) * 1.1, q[2] - .78)); let f = bei;
      if (t > .2 && z.bein < .7) for (const F of FL) f = blob(f, F[2] * t * 1.1 - Math.hypot(p[0] - F[0], (w - F[1]) * Math.PI / 180 * (ho + br) / 2), .1); f += (a - .5) * .12;
      const s = zellen(p[0] * 1.0 + 20, w * Math.PI / 180 * (ho + br) / 2, .30), s2 = z.bein > .5 ? .05 - Math.abs(b - .5) * .3 : .05 + .085 * s.z + (a - .5) * .10 - s.a, c1 = M(M(grund, dunkel, .55 * auf(.62, .38, a) * (1 - .3 * z.bein)), M([206, 186, 150], [70, 64, 60], t), bauch * .8);
      return { c1: M(c1, [190, 164, 96], (1 - t) * .22 * auf(.55, .8, b)), c2: hell, f1: f, w1: .035, c3: dunkel, f2: bauch > .5 || f > -.03 ? -1 : s2, w2: .05, glanz: .7, korn: .3, licht: .55 };
    },
    ...mehr,
  };
};
