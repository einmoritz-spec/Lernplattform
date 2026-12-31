/* Uferschwalbe. Gerüst in _schwalben.js: klein, oben matt graubraun, weiße Kehle bis hinter die Wange, braunes Brustband, weißer Bauch, flache Gabel */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), schwalbe = require("./_schwalben.js"), { feder } = schwalbe;
module.exports = kleid => {
const jung = kleid === "jung";
const B = [104, 87, 70], B2 = [122, 104, 87], D = [90, 74, 61], WEISS = [238, 234, 226], SAUM = jung ? [178, 150, 118] : [142, 124, 104];
const braun = (z, x = {}) => feder(V.mi(B, B2, z), { rand: SAUM, randb: jung ? .2 : .06, ...x });
const weiss = (z, x = {}) => feder(V.mi(WEISS, [226, 222, 212], z), { franse: .9, breit: .2, ...x });
const kopffarbe = ({ x, y, z, r }) => {
  const n = (r - .5) * .25;
  /* Kehle weiß, mit dem Haken hinter den Ohrdecken */
  if (y < -.78 + n && x > -2.0 + .2 * y) return y < -2.9 + .15 * x ? feder(V.mi(D, B, z)) : weiss(z, { kehle: 1, ...(jung ? { c: [226, 208, 184] } : {}) });
  if (Math.hypot((x + 2.5) / .8, (y + 1.1) / 1.25) < 1 + n) return weiss(z);
  if (x > -1.8 && y < .35) return feder(V.mi([72, 58, 48], [96, 80, 66], z));
  return braun(z);
};
const unten = ({ p, z, r, v }) => { if (v > .1) return braun(z); const h = p[0] * .80 + p[1] * .60 + (r - .5) * .8; if (h > 14.2) return weiss(z); if (h > 11.6) return feder(V.mi(D, B, z), { franse: .9 }); if (h > 9.4 && Math.abs(p[2]) < 1.0 + (h - 9.4) * .4) return feder(V.mi(D, [128, 110, 92], z), { franse: .9 }); return weiss(z); };
const ruecken = ({ z }) => braun(z, { breit: .3 });
const hose = ({ z }) => feder(V.mi([170, 156, 140], [190, 178, 162], z));
const steiss = ({ z }) => weiss(z);
const buerzel = ({ z }) => braun(z);
const G = schwalbe({ saat: 43, schwanzL: [14, 14.5, 15.3, 16.2, 17.2, 18.2], schwanzB: 1.35, spann: 59, flz: 1.1, vh: { schlag: 8.5, lied: "knarren", gleitflug: .5 },
  farben: { kopffarbe, ruecken, unten, hose, steiss, buerzel }, S: { beinfarbe: [86, 66, 58], iris: [34, 24, 20], ring: [66, 52, 44] } }, kleid);
G.fl.buerzelAr = 10;
return { name: "Uferschwalbe", laenge_cm: 12.5, spannweite_cm: 27.5, mcm: 1.28, ...G, glsl: schwalbe.glsl({ schwinge: [72, 60, 52], deck: [92, 76, 63], deckhell: SAUM, unter: [118, 102, 88], grau: [112, 100, 92], schwanz: [82, 70, 60], saum: jung ? .7 : .3, lid: [[.05, .035, .024], [.13, .095, .065]], glanz: [.25, .23, .2] }) };
};
