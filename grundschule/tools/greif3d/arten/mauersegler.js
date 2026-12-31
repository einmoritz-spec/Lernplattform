/* Mauersegler. Gerüst in _schwalben.js (Segler): rußig schwarzbraun mit blasser Kehle, sehr lange schmale Sichelflügel, kurze Gabel, Beine kaum sichtbar. Jung mit hellen Federsäumen und weißerem Gesicht */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), schwalbe = require("./_schwalben.js"), { feder } = schwalbe;
module.exports = kleid => {
const jung = kleid === "jung";
const R = [46, 39, 36], R2 = [62, 52, 46], KEHLE = jung ? [216, 210, 198] : [176, 166, 150];
const russ = (z, x = {}) => feder(V.mi(R, R2, z), { rand: jung ? [150, 142, 130] : [78, 68, 60], randb: jung ? .055 : .05, ...x });
const kopffarbe = ({ x, y, z, r }) => {
  const n = (r - .5) * .5;
  const d = Math.hypot((x - .6) / 1.9, (y + 2.0) / 1.0);
  if (d < 1 + n) return feder(V.mi(KEHLE, V.m(KEHLE, .86), z), { kehle: 1, franse: .9, breit: .2 });
  /* Stirn blasser, Augenhöhle tiefschwarz */
  if (Math.hypot(x / 1.1, y / .9) < 1) return feder([24, 20, 20]);
  if (x > 1.2 && y > .5) return feder(V.mi(jung ? [160, 152, 140] : [76, 66, 60], R2, z * .5));
  return russ(z);
};
const unten = ({ z }) => russ(z, { franse: .8 });
const ruecken = ({ z }) => russ(z * .5, { breit: .3 });
const hose = ({ z }) => russ(z), steiss = ({ z }) => russ(z), buerzel = ({ z }) => russ(z);
const G = schwalbe({ segler: true, saat: 45, schwanzL: [13, 14.5, 16.5, 19, 21.5, 23.5], schwanzB: 1.25, faecher: 36, spann: 71, flz: 1.14, tief: .6, hand: 1.3, vh: { schlag: 8, lied: "schwirren", gleitflug: .9 },
  farben: { kopffarbe, ruecken, unten, hose, steiss, buerzel }, S: { beinfarbe: [66, 50, 48], ring: [34, 28, 28] } }, kleid);
G.fl.buerzelAr = 10;
return { name: "Mauersegler", laenge_cm: 17, spannweite_cm: 44, mcm: .9916, ...G, glsl: schwalbe.glsl({ schwinge: [38, 32, 30], deck: [50, 42, 38], deckhell: jung ? [104, 94, 84] : [70, 60, 52], unter: [56, 47, 42], grau: [72, 63, 57], schwanz: [44, 37, 34], saum: jung ? .45 : .12, lid: [[.012, .009, .008], [.04, .03, .025]], glanz: [.2, .18, .16] }) };
};
