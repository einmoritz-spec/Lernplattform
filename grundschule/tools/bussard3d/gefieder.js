/* Kleingefieder: Länge, Strich und Farbe je Stelle, Farben sRGB 0 bis 255, abgelesen an den Fotos */
"use strict";
const { klemm, mi, auf, V, tafel, rausch } = require("./rechnen.js"), K = require("./koerper.js"), { kopffarbe } = require("./kopffarbe.js");
/* wo auf dem Vogel: u Lage auf der Achse (0 Schwanz, 8 Kopf), v 1 Rücken bis -1 Bauch, bein 0 bis 1 */
function wo(p, n) { const s = K.lage(p), x = p[0] - s.c[0], y = p[1] - s.c[1], b = x * s.n[0] + y * s.n[1], r = Math.hypot(b, p[2]) || 1, se = p[2] >= 0 ? 1 : -1, [d, t] = K.bein(p, se), amBein = p[1] < 17 ? auf(.6, .1, d) * auf(-.4, .4, K.rumpf(p)) : 0; return { u: s.u, v: b / r, bein: amBein, t, kopf: auf(1.1, .2, K.kopf(p)) * auf(29.5, 31, p[1] + .3 * (p[0] - 6)), s }; }
const laenge = (p, n, A) => { const w = wo(p, n), schn = Math.hypot(p[0] - 11.2, p[1] - 32.7, p[2]); let L = tafel([[0, 3.6], [1.5, 3.6], [3, 3.1], [4.5, 2.9], [5.5, 2.6], [6.4, 2.1], [7.2, 1.6], [8, 1.35]], w.u); L = mi(L, tafel([[0, .36], [1.6, .48], [3, .78], [4.4, 1.15], [8, 1.7]], schn), w.kopf); L = mi(L, mi(3.4, 2.7, w.t), w.bein); L *= 1 + .35 * auf(.5, 1.3, K.spalt(p[0]) - p[1]) * auf(30, 30.8, p[1]) * auf(7.8, 8.6, p[0]); /* Kinnfedern lang, sie decken den Übergang zur Kehle */ /* ganz vorn unter dem Schnabel kurz, sonst hängen sie bei offenem Schnabel frei in der Luft */ L = mi(L, Math.min(L, .55), auf(8.9, 9.7, p[0]) * auf(.1, .4, K.spalt(p[0]) - p[1]) * auf(27.5, 28.5, p[1])); const a = Math.hypot(p[0] - A.ort[0], p[1] - A.ort[1], Math.abs(p[2]) - A.ort[2]); return mi(Math.min(L, .42), L, auf(1, 2, a)); };
const abstand = p => p[1] < 13 && p[0] > -9 && K.bein(p, p[2] < 0 ? -1 : 1)[0] < .4 ? .21 : mi(.298, .175, auf(30, 32, p[1]));
function strich(p, n, A) {
  const w = wo(p, n), s = w.s; let d = V.m(s.t, -1); if (w.kopf > 0) { const x = V.e([p[0] - 11.6, p[1] - 32.7, p[2]]); d = V.e(V.mi(d, V.p(x, [-.1, -.25, 0]), w.kopf)); }
  /* Bauchfedern fallen etwas nach unten */ if (w.v < 0 && w.u > 1.5) d = V.p(d, [0, -.25, 0]); if (w.bein > 0) d = V.mi(d, V.e(V.p(K.SK.FERSE.map((x, i) => i === 2 ? x * Math.sign(p[2] || 1) : x), [K.SK.KNIE[0], K.SK.KNIE[1], K.SK.KNIE[2] * Math.sign(p[2] || 1)], -1)), w.bein); if (w.bein > 0) d = V.p(d, [-.1, -.7, 0], w.bein * auf(.1, .8, w.t));
  const e = [p[0] - A.ort[0], p[1] - A.ort[1], p[2] - Math.sign(p[2] || 1) * A.ort[2]], l = V.l(e); d = V.p(V.e(d), V.e(e), .8 * auf(1.9, .8, l) * auf(.75, .1, e[1] / l)); d = V.e(V.p(d, n, -V.k(d, n)));
  /* am Mundspalt streichen die Federn an der Lippe entlang, keine hängt in die Öffnung */ const dy = p[1] - K.spalt(p[0]); if (p[0] > K.WINKEL - .5 && p[0] < 11 && Math.abs(dy) < 1.1) { const weg = V.p([0, Math.sign(dy), 0], n, -n[1] * Math.sign(dy)), e = V.e(weg), hin = V.k(d, e); if (hin < .12) d = V.p(d, e, (.12 - hin) * auf(1.1, .35, Math.abs(dy))); }
  return V.e(d);
}
const DUNKEL = [65, 50, 41], BRAUN = [100, 77, 61], HELL = [142, 116, 90], CREME = [222, 206, 180], WEISS = [238, 232, 218], ROST = [120, 101, 84];
/* Weg entlang der Achse in cm, damit die Bauchbänder benachbarter Federn aneinander anschließen */
const BAND = 1 / .82, weg = p => { const { s } = wo0(p), x = (p[0] - s.c[0]) * s.t[0] + (p[1] - s.c[1]) * s.t[1]; return tafel([[0, 0], [1, 2.8], [2, 6.4], [3, 10.5], [4, 15.2], [5, 19.6], [6, 23.4], [8, 28.7]], s.u) + x; }, wo0 = p => ({ s: K.lage(p) });
const quer = p => { const s = -weg(p) * BAND + (rausch(p[0] * .5, p[1] * .5 + 7, p[2] * .5 + 20) - .5) * 1.3; return 2 + (s - Math.floor(s) - .5) * .8; };
function farbe(p, n, A, zz) {
  const w = wo(p, n), r = rausch(p[0] * .55 + 9, p[1] * .55, p[2] * .55 + 40), z = zz();
  if (w.kopf > .5) return kopffarbe(p, n, A, z, r);
  /* Kopfbraun läuft in den Nacken aus */ const nk = auf(25.5, 31, p[1]) * auf(-.35, .25, w.v); if (nk > 0 && rausch(p[0] * 3 + 5, p[1] * 3, p[2] * 3) < nk * 1.2 - .1) return { ...kopffarbe(p, n, A, z, r), breit: .36, franse: .7, randb: .12, kehle: 0 };
  const hose = w.bein > .35; if (hose) return { c: V.mi(V.m(DUNKEL, .92), BRAUN, z * z * .9), rand: ROST, randb: 0, franse: 1, breit: .22, heb: .26, fall: w.t > .6 ? -.02 : undefined };
  /* Steiß und Unterschwanzdecken: weißlich mit wenigen Querflecken */ if (w.v < -.25 && w.u < 1.7) return { c: V.mi(WEISS, CREME, z * .6), typ: 2.2, mc: [146, 124, 102], w: 2.4, franse: .8, breit: .36, heb: .1 };
  if (w.v > .30 - .12 * auf(5, 7, w.u)) { /* Oberseite */ const nack = auf(5.2, 6.8, w.u); return { c: V.mi(V.mi(DUNKEL, BRAUN, .35 + z * .5), BRAUN, nack * .5), rand: V.mi([128, 106, 86], ROST, nack), randb: mi(.16, .26, nack), franse: mi(.18, .5, nack), breit: .46, heb: .25 }; }
  /* Unterseite von oben nach unten: gestreifter Hals, dunkle Brust mit hellen Rändern, helles gebändertes Feld */
  const h = w.u + (r - .5) * 1.1 - .35 * w.v, band = auf(4.75, 4.15, h), hals = auf(5.4, 6.6, w.u), mitte = auf(.2, -.55, w.v);
  if (band > .5) { /* gebändert: Mitte hell, Flanken dunkler */ const fl = auf(-.75, -.15, w.v) * .85; return { c: V.mi(V.mi(CREME, [204, 180, 142], z), HELL, fl * .7), typ: quer(p), mc: V.mi(V.mi([88, 70, 57], CREME, .35 * auf(3.9, 4.5, h)), DUNKEL, fl), w: laenge(p, n, A) * BAND, franse: .6, breit: .50, heb: .14, kehle: 0 }; }
  const saum = auf(5.3, 4.7, h), hell = z < mi(.14 + .4 * saum, .22, hals) * (.3 + mitte); return { c: hell ? CREME : V.mi(DUNKEL, BRAUN, .3 + z * .8), typ: hell ? 5 : 4, mc: DUNKEL, w: hell ? 1.15 : 1, rand: V.mi(HELL, CREME, .15 + mitte * .8), randb: .08 + (.18 + .26 * saum) * mitte * zz() ** 1.7 * 1.25, franse: mi(.68, .8, hals), breit: mi(.36, .32, hals), heb: .14, kehle: hals };
}
/* Von Hand gesetzte Reihen, am Körper fest: Schulterfedern über dem Flügel, Unterschwanzdecken */
function reihen(feld, normal) {
  const R = [], T = V.e([-.727, -.694, 0]), O = [-T[1], T[0], 0], haft = p => { for (let i = 0; i < 6; i++) p = V.p(p, normal(p), -feld(p) * .8); return p; };
  const lege = (x, y, z, L, unten, spreiz, f) => { let p = [x, y, z]; if (unten === false) p = haft(p); else for (let i = 0; i < 8; i++) p = V.p(p, V.e([0, 1, 2].map(k => K.rumpf(p.map((x, j) => x + (j === k ? .1 : 0))) - K.rumpf(p.map((x, j) => x - (j === k ? .1 : 0))))), -K.rumpf(p) * .8); const n0 = V.e(V.p(V.m(O, unten === false ? -1 : 1), [0, 0, z * .28])), d = V.e(V.p(V.p(T, O, unten || 0), [0, 0, z * spreiz])), n = V.e(V.p(n0, d, -V.k(n0, d))); R.push([p, { d, n, L, fall: 0, f }]); };
  let k = 0; const z1 = () => (++k * .6180339) % 1;
  for (let r = 0; r < 8; r++) for (let i = 0; i < 7; i++) { const z = (i - 3.25 + (r % 2) * .5) * .72, w = 3.4 - r * .2, ph = 1.25 - .38 * w + (z1() - .5) * .2; lege(-12.9 + r * .85, 8.7 - r * .36, z * .74, 9.2 - r * .3, Math.min(r * .06, .24), .05, { c: V.mi(WEISS, CREME, z1() * .7), typ: 2 + (ph - Math.floor(ph) - .5) * .8, mc: [146, 124, 102], w, randb: 0, franse: .8, breit: .25, heb: .16 }); }
  for (let r = 0; r < 4; r++) for (let i = 0; i < 7; i++) { const z = (i - 3 + (r % 2) * .5) * .66; lege(-12.4 + r * 1.1, 14 + r * 1.2, z, 6 - r * .5, false, .06, { c: V.mi(DUNKEL, BRAUN, z1()), typ: 0, rand: ROST, randb: .13, franse: .35, breit: .26, heb: .08 }); }
  return R;
}
module.exports = { laenge, abstand, strich, farbe, reihen, wo };
