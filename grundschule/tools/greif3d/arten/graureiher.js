/* Graureiher */
"use strict";
const ufer = require("./_ufer.js");
/* Zierfedern: zwei schwarze hängen vom Hinterkopf herab, eine kurze dritte dazwischen */
const schmuck = [{ x: -.6, y: .6, z: .1, winkel: 198, lang: 14, breit: .05, auf: -.3, c: [30, 33, 42] }, { x: -.55, y: .7, winkel: 194, lang: 9, breit: .06, auf: -.2, c: [30, 33, 42] }];
/* gezielt gesetzte Federn: zwei Streifenreihen vorn am Hals, helle Lanzettfedern am Halsansatz, schwarzer Schulterfleck am Flügelbug */
function reihen({ feld, am, s }) {
  const E = [], dunkel = [32, 36, 44], rahmen = u => { const a = am(u - .15), b = am(u + .15), l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; return { c: am(u), t, v: [t[1], -t[0]] }; };
  const haut = (c, d, ab) => { let r = 0; while (r < 12 && feld([c[0] + d[0] * r, c[1] + d[1] * r, c[2] + d[2] * r]) < 0) r += .05; return [c[0] + d[0] * (r + ab), c[1] + d[1] * (r + ab), c[2] + d[2] * (r + ab)]; };
  const rund = (u, w, ab) => { const q = rahmen(u), n = [q.v[0] * Math.cos(w), q.v[1] * Math.cos(w), Math.sin(w)]; return { p: haut([q.c[0], q.c[1], 0], n, ab), n, ab: [-q.t[0], -q.t[1], 0] }; };
  for (let k = 0; k < 11; k++) for (const w of [-.34, .34]) { const q = rund(5.55 + k * .26 + (w > 0 ? .06 : 0), w, .1); E.push([q.p, { d: q.ab, n: q.n, L: 1.5, f: { typ: 0, randb: 0, c: dunkel, breit: .2, franse: .15, heb: .03 } }]); }
  for (let k = 0; k < 26; k++) { const w = ((k * .618) % 1 - .5) * 2.1, u = 4.7 + (k % 5) * .17, q = rund(u, w, .15); E.push([q.p, { d: [q.ab[0] + q.n[0] * .12, q.ab[1] - .5, q.ab[2]], n: q.n, L: 5 + (k * .37 % 1) * 3, fall: .12, f: { typ: 0, randb: 0, c: k % 4 ? [226, 228, 224] : [190, 196, 200], breit: .08, franse: .35, heb: .05 } }]); }
  for (const q of [1, -1]) for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) {
    const x = (9.3 - i * .15 - j * .55 + (i % 2) * .2) * s, y = (57 - i * 1.35) * s, p = haut([x, y, 0], [0, 0, q], 1.45);
    if (j > 1 && (i < 1 || i > 3)) continue; E.push([p, { d: [-.55, -.83, 0], n: [.2, .1, q], L: 2.3, f: { typ: 0, randb: 0, c: dunkel, breit: .36, franse: .35, heb: .02 } }]); }
  return E;
}
/* Hals vorn hell, die Streifen kommen aus reihen() */
const farbe = (w, f) => w.u > 4.6 && w.u < 7.4 && w.v < -.2 && w.kopf < .3 ? { c: [222, 222, 216], mc: [222, 222, 216], rand: null, randb: 0, typ: 0 } : {};
module.exports = kleid => ({ name: "Graureiher", laenge_cm: 94, spannweite_cm: 185, ...ufer({ id: "graureiher", kleid, typ: "reiher", sk: { HALS_LANG: false }, schmuck, reihen, farbe, halsflug: .3, hebung: .8, vh: { schlaf: { hh: -2.6 }, lauern: { g: 2.8, vor: .74, hoch: .28 } } }) });
