/* Feuersalamander. Vorlage: Foto im Buch „Tiere und Pflanzen am Wasser“ (S. 120), LWF-Merkblatt 58. Kräftiger Rumpf mit Rippenfurchen, breiter flacher Kopf mit Ohrdrüsen, runder Schwanz. Maße in cm */
"use strict";
const { auf, M, blob, fuss, glatt } = require("../teile.js");
const vorn = [[1.55, 1.10, .70], [1.10, 1.26, 1.72], [1.75, .26, 2.35], [2.05, .16, 2.62], [2.45, .10, 2.95]], hinten = [[-3.75, 1.05, .55], [-3.15, 1.20, 1.70], [-3.95, .27, 2.30], [-3.75, .16, 2.68], [-3.45, .10, 3.10]];
const schwarz = [17, 17, 20], gelb = [250, 190, 14];
/* Gelbe Flecken auf dem Rücken: [x, Winkel von der Rückenmitte in Grad (+ rechts), x2, Winkel2, Radius]. Rechts und links verschieden wie beim echten Tier */
const FLECK = [[2.95, 58, 3.45, 62, .44], [2.75, -60, 3.5, -56, .42], [4.25, 38, 4.5, 30, .22], [4.2, -36, 4.45, -30, .24], [1.95, 34, 2.05, 22, .20], [1.75, -30, 1.35, -38, .25], [1.2, 40, .75, 18, .22], [.75, 18, .25, 30, .24], [.25, -34, -.35, -28, .24], [-.55, 40, -1.15, 24, .23], [-1.15, 24, -1.25, 44, .20], [-1.0, -36, -1.75, -24, .25], [-1.75, -24, -1.85, -46, .18], [-2.05, 36, -2.65, 32, .25], [-2.75, -34, -3.15, -26, .23], [-3.55, 38, -4.0, 26, .24], [-4.1, -34, -4.45, -30, .23], [-5.0, 30, -5.5, 24, .22], [-5.6, -36, -6.1, -20, .21], [-6.6, 28, -6.95, 20, .19], [-7.4, -26, -7.9, -16, .18], [-8.4, 26, -8.9, 10, .16], [-9.7, -10, -10.1, 4, .13], [.55, 82, .35, 86, .17], [-1.55, 84, -1.7, 80, .19], [-.55, -84, -.7, -80, .18], [-2.4, -80, -2.5, -82, .14]];
const BEIN = [[[1.35, 1.62, 1.35], .34], [[-3.35, 1.66, 1.25], .36], [[1.60, .75, 2.30], .16], [[-3.6, .85, 2.10], .17]];
const X = [[-12.3, .20, .07, .06], [-11.2, .27, .17, .15], [-9.6, .42, .30, .27], [-7.8, .63, .44, .41], [-6.2, .84, .56, .52], [-4.9, 1.02, .68, .62], [-3.8, 1.14, .78, .80], [-2.4, 1.20, .90, 1.02], [-.6, 1.24, .95, 1.12], [.9, 1.26, .91, 1.06], [2.0, 1.30, .76, .86], [2.75, 1.36, .70, .90], [3.5, 1.40, .66, .98], [4.2, 1.38, .57, .90], [4.75, 1.32, .44, .72], [5.12, 1.27, .30, .48]];
const mitte = glatt(X);
function faerbe(FLECK) { return (p, n, z) => {
    const [cy, ho, br] = mitte(p[0]), w = Math.atan2(p[2] / br, (p[1] - cy) / ho) * 180 / Math.PI, R = (ho + br) / 2, a = z.rausch(2.3), b = z.rausch(5.1); let f = -1;
    if (z.bein < .8) for (const F of FLECK) f = blob(f, F[4] - strecke(p[0], w * Math.PI / 180 * R, F[0], F[1] * Math.PI / 180 * R, F[2], F[3] * Math.PI / 180 * R), .16);
    const q = [p[0], p[1], Math.abs(p[2])]; if (z.bein > .15) for (const [m, r] of BEIN) f = Math.max(f, r * (p[2] < 0 ? .9 : 1) - Math.hypot(q[0] - m[0], q[1] - m[1], q[2] - m[2]) * (r < .2 ? .9 : .8));
    f += (a - .5) * .17 + (b - .5) * .07; /* Poren der Ohrdrüse */ const druese = auf(1, .7, Math.hypot((p[0] - 3.1) / .75, (q[2] - .8) / .4)) * auf(1.55, 1.75, p[1]), po = porenfeld(p, .235), bauch = auf(.2, -.5, n[1]);
    return { c1: M(schwarz, [40, 38, 40], bauch * .7), c2: M(gelb, [255, 208, 40], b), c3: [14, 12, 10], f1: f, w1: .012, f2: druese > .2 ? .040 - po : -1, w2: .02, glanz: .96 - .22 * auf(-.05, .1, f), korn: .40, licht: .25 + .3 * auf(-.05, .1, f) };
}; }
module.exports = {
  name: "Feuersalamander", bauart: "molch", laenge: 17, massstab: 1, netz: .068, tau: .11, feld: .6,
  gelenke: { achse: [[-12.35, .2], [-11, .28], [-9.9, .40], [-8.8, .52], [-7.7, .64], [-6.6, .78], [-5.6, .92], [-4.7, 1.04], [-3.8, 1.14], [-2.2, 1.2], [-.4, 1.24], [1.3, 1.27], [2.4, 1.34], [5.3, 1.3]], vorn, hinten, kehle: [3.5, 1.05, 0] },
  teile: [{ k: "A", rumpf: X, w: .3 },
    { k: "A", e: [[3.0, 1.62, .66], [.72, .30, .34], -6, 12], w: .28 }, /* Ohrdrüse */ { k: "A", e: [[4.18, 1.62, .62], [.46, .34, .32], 0, 18], w: .22 }, /* Augenwulst */
    { k: "v0", z: [vorn[0], vorn[1], .38, .29], w: .36 }, { k: "v1", z: [vorn[1], vorn[2], .29, .21], w: .18 }, ...fuss("v", vorn, { zehen: 4, faecher: 74, lang: .62, dick: .118, handr: .26 }),
    { k: "h0", z: [hinten[0], hinten[1], .46, .33], w: .4 }, { k: "h1", z: [hinten[1], hinten[2], .33, .23], w: .2 }, ...fuss("h", hinten, { zehen: 5, faecher: 92, lang: .66, dick: .118, handr: .29 })],
  /* Rippenfurchen an den Flanken, Kehlfalte, Mundspalte */
  falten(p) { const u = (p[0] + 3.2) / .40, r = Math.abs(u - Math.round(u)), f = auf(-3.6, -2.7, p[0]) * auf(1.5, .8, p[0]) * auf(.25, .75, Math.abs(p[2])) * auf(2.2, 1.7, p[1]) * auf(1.75, 1.2, Math.abs(p[2])), s = (-5.0 - p[0]) / .42, rs = Math.abs(s - Math.round(s)); return .030 * f * (.55 + .45 * Math.sin(u * 2.3 + p[1] * 2)) * (1 - auf(0, .34, r)) + .018 * auf(-5, -6, p[0]) * auf(-11.4, -9.5, p[0]) * (1 - auf(0, .3, rs)) + .05 * (1 - auf(0, .13, Math.abs(p[0] - 2.35 + .25 * (p[1] - 1.2)))) * auf(1.5, 1.0, p[1]) + .035 * (1 - auf(0, .045, Math.abs(p[1] - 1.15 - .05 * (5.2 - p[0])))) * auf(3.55, 3.75, p[0]); },
  loecher: [[[5.13, 1.42, .22], [.05, .035, .04], 0, 0, .04]],
  zonen: [{ k: "U", m: [3.5, .85, 0], r: [1.2, .55, .95], kern: .3, wo: p => auf(1.12, .85, p[1]) }],
  auge: { m: [4.25, 1.63, .74], r: .27, n: [.30, .22, .93], iris: [26, 18, 14], rand: [12, 10, 10], pupille: "rund", weite: .62, lid: [20, 20, 22] },
  farbe: faerbe(FLECK),
  wesen: { tief: .24, gang: { takt: 1.7, schritt: 1.55, hub: .42, welle: .30 }, gewichte: { gehen: 4, schauen: 3, recken: 1.6, ruhen: 1.2 } }
};
function strecke(x, y, ax, ay, bx, by) { const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy, t = Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / L)); return Math.hypot(x - ax - dx * t, y - ay - dy * t); }
function porenfeld(p, d) { const i = Math.round(p[0] / d), k = Math.round(p[2] / d); return Math.hypot(p[0] - i * d - .3 * d * Math.sin(k * 2.1), p[2] - k * d - .3 * d * Math.sin(i * 1.7)); }
Object.assign(module.exports, { strecke, X, faerbe });
