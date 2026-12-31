/* Alpensegler. Gerüst in _schwalben.js (Segler): groß, oben graubraun, weiße Kehle, breites braunes Brustband, weißer Bauch, braune Flanken und Unterschwanz, Sichelflügel */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), schwalbe = require("./_schwalben.js"), { feder } = schwalbe;
module.exports = kleid => {
const jung = kleid === "jung";
const B = [102, 86, 70], B2 = [120, 104, 86], WEISS = [238, 235, 228];
const braun = (z, x = {}) => feder(V.mi(B, B2, z), { rand: jung ? [200, 190, 172] : [136, 120, 102], randb: jung ? .12 : .06, ...x });
const weiss = (z, x = {}) => feder(V.mi(WEISS, [224, 219, 209], z), { franse: .9, breit: .2, ...x });
const kopffarbe = ({ x, y, z, r }) => {
  const n = (r - .5) * .35;
  if (y < -.95 + n + .08 * x && x > -1.8 + .2 * y && y > -2.9 + .1 * x) return weiss(z, { kehle: 1 });
  if (Math.hypot(x / 1.1, y / .9) < 1) return feder([52, 42, 34]);
  return braun(z);
};
const unten = ({ p, z, r, v, u }) => {
  const h = p[0] * .80 + p[1] * .60 + (r - .5) * 1.0;
  if (v > .30 + (r - .5) * .2 || h > 12.0 && h < 14.4 || h < -1.0 + (r - .5) * 2 || v > .22 && h < 6) return braun(z, { franse: .9 });
  return weiss(z);
};
const ruecken = ({ z }) => braun(z, { breit: .3 });
const hose = ({ z }) => weiss(z), steiss = ({ z }) => braun(z), buerzel = ({ z }) => braun(z);
const G = schwalbe({ segler: true, saat: 46, schwanzL: [13, 14, 15.5, 17, 18.8, 20], schwanzB: 1.35, faecher: 38, spann: 68, flz: 1.1, tief: .66, hand: 1.22, vh: { schlag: 6, lied: "triller", gleitflug: .95 },
  farben: { kopffarbe, ruecken, unten, hose, steiss, buerzel }, S: { beinfarbe: [120, 90, 82], ring: [50, 40, 34], breit: 1.04 } }, kleid);
G.fl.buerzelAr = 10;
return { name: "Alpensegler", laenge_cm: 22, spannweite_cm: 55, mcm: .6714, ...G, glsl: schwalbe.glsl({ schwinge: [70, 58, 48], deck: [96, 82, 66], deckhell: jung ? [190, 180, 162] : [126, 110, 92], unter: [92, 78, 64], grau: [110, 98, 86], schwanz: [78, 66, 54], saum: jung ? .7 : .15, lid: [[.045, .032, .022], [.12, .09, .06]], glanz: [.22, .2, .17] }) };
};
