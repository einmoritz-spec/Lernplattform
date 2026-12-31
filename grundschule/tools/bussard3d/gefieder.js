/* Kleingefieder: Länge, Strich und Farbe je Stelle, Farben sRGB 0 bis 255, abgelesen an den Fotos */
"use strict";
const { klemm, mi, auf, V, tafel, rausch } = require("./rechnen.js"), K = require("./koerper.js"), { kopffarbe } = require("./kopffarbe.js");
/* wo auf dem Vogel: u Lage auf der Achse (0 Schwanz, 8 Kopf), v 1 Rücken bis -1 Bauch, bein 0 bis 1 */
function wo(p, n) { const s = K.lage(p), x = p[0] - s.c[0], y = p[1] - s.c[1], b = x * s.n[0] + y * s.n[1], r = Math.hypot(b, p[2]) || 1, se = p[2] >= 0 ? 1 : -1, [d, t] = K.bein(p, se), amBein = p[1] < 17 ? auf(.6, .1, d) * auf(-.4, .4, K.rumpf(p)) : 0; return { u: s.u, v: b / r, bein: amBein, t, kopf: auf(1.1, .2, K.kopf(p)) * auf(29.5, 31, p[1] + .3 * (p[0] - 6)), s }; }
const laenge = (p, n, A) => { const w = wo(p, n), schn = Math.hypot(p[0] - 11.2, p[1] - 32.7, p[2]); let L = tafel([[0, 3.6], [1.5, 4], [3, 3.9], [4.5, 3.6], [5.5, 3], [6.4, 2.3], [7.2, 1.7], [8, 1.35]], w.u); L = mi(L, tafel([[0, .34], [1.6, .5], [3, .75], [5, 1.05], [8, 1.5]], schn), w.kopf); L = mi(L, mi(2.9, 1.5, w.t), w.bein); const a = Math.hypot(p[0] - A.ort[0], p[1] - A.ort[1], Math.abs(p[2]) - A.ort[2]); return mi(Math.min(L, .42), L, auf(1, 2, a)); };
const abstand = p => p[1] > 30.5 ? .30 : .27;
function strich(p, n, A) {
  const w = wo(p, n), s = w.s; let d = V.m(s.t, -1); if (w.kopf > 0) { const x = V.e([p[0] - 11.6, p[1] - 32.7, p[2]]); d = V.e(V.mi(d, V.p(x, [-.1, -.25, 0]), w.kopf)); }
  /* Bauchfedern fallen etwas nach unten */ if (w.v < 0 && w.u > 1.5) d = V.p(d, [0, -.25, 0]); if (w.bein > 0) d = V.mi(d, V.e(V.p(K.SK.FERSE.map((x, i) => i === 2 ? x * Math.sign(p[2] || 1) : x), [K.SK.KNIE[0], K.SK.KNIE[1], K.SK.KNIE[2] * Math.sign(p[2] || 1)], -1)), w.bein);
  const e = [p[0] - A.ort[0], p[1] - A.ort[1], p[2] - Math.sign(p[2] || 1) * A.ort[2]], l = V.l(e); d = V.p(V.e(d), V.e(e), .8 * auf(1.9, .8, l)); return V.e(V.p(d, n, -V.k(d, n)));
}
const DUNKEL = [66, 46, 35], BRAUN = [94, 68, 50], HELL = [140, 106, 78], CREME = [232, 214, 182], WEISS = [240, 232, 216], ROST = [150, 106, 72];
function farbe(p, n, A, zz) {
  const w = wo(p, n), r = rausch(p[0] * .55 + 9, p[1] * .55, p[2] * .55 + 40), z = zz();
  if (w.kopf > .5) return kopffarbe(p, n, A, z, r);
  const hose = w.bein > .35; if (hose) return { c: V.mi(DUNKEL, BRAUN, z * .7), rand: ROST, randb: .10, typ: z > .55 ? 2 : 0, mc: [48, 33, 25], w: 2.2, franse: .75, breit: .40, heb: .45 };
  /* Steiß und Unterschwanzdecken: weißlich mit wenigen Querflecken */ if (w.v < .1 && w.u < 1.55) return { c: V.mi(WEISS, CREME, z * .6), typ: 2, mc: [122, 88, 62], w: 1.6, franse: .6, breit: .42, heb: .4 };
  if (w.v > .30 - .12 * auf(5, 7, w.u)) { /* Oberseite */ const nack = auf(5.2, 6.8, w.u); return { c: V.mi(V.mi(DUNKEL, BRAUN, .35 + z * .5), BRAUN, nack * .5), rand: V.mi([148, 114, 86], ROST, nack), randb: mi(.16, .26, nack), franse: mi(.18, .5, nack), breit: .46, heb: .25 }; }
  /* Unterseite von oben nach unten: gestreifter Hals, dunkle Brust mit hellen Rändern, helles gebändertes Feld */
  const h = w.u + (r - .5) * 1.1 - .35 * w.v, band = auf(4.35, 3.75, h), hals = auf(5.4, 6.6, w.u), mitte = auf(.2, -.55, w.v);
  if (band > .5) { /* gebändert: Mitte hell, Flanken dunkler */ const fl = auf(-.55, .05, w.v) * .8; return { c: V.mi(V.mi(CREME, [212, 184, 144], z), BRAUN, fl * (z > .45 ? 1 : .35)), typ: 2, mc: V.mi([84, 58, 42], DUNKEL, fl), w: 2.6, rand: CREME, randb: .05, franse: .5, breit: .46, heb: .35, kehle: 0 }; }
  const hell = z < mi(.22, .42, hals) * (.4 + mitte); return { c: hell ? CREME : V.mi(DUNKEL, BRAUN, .3 + z * .6), typ: hell ? 1 : 0, mc: DUNKEL, w: mi(1.8, 1.4, hals), rand: V.mi(HELL, CREME, mitte * .85), randb: .10 + .26 * mitte * (z > .3 ? 1 : .4), franse: mi(.4, .7, hals), breit: mi(.44, .36, hals), heb: .3, kehle: hals };
}
/* Von Hand gesetzte Reihen, am Körper fest: Schulterfedern über dem Flügel, Unterschwanzdecken */
function reihen() { return []; }
module.exports = { laenge, abstand, strich, farbe, reihen, wo };
