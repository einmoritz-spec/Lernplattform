/* Mehlschwalbe. Gerüst in _schwalben.js: oben blauschwarz mit braunschwarzen Flügeln, reinweißer Bürzel und Unterseite, weiß befiederte Läufe und Zehen, kurze Gabel. Jung matter, Unterseite schmutzig */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), schwalbe = require("./_schwalben.js"), { feder } = schwalbe;
module.exports = kleid => {
const jung = kleid === "jung";
const BLAU = jung ? [36, 36, 46] : [20, 28, 54], BLAU2 = jung ? [46, 44, 54] : [30, 44, 82], WEISS = jung ? [222, 214, 202] : [240, 239, 234];
const blau = (z, x = {}) => feder(V.mi(BLAU, BLAU2, z * z), { rand: [44, 68, 124], randb: jung ? 0 : .08, ...x });
const weiss = (z, x = {}) => feder(V.mi(WEISS, V.m(WEISS, .95), z), { franse: .9, breit: .2, ...x });
/* gerade Grenze unter dem Auge: oben die dunkle Kappe, darunter alles weiß */
const kopffarbe = ({ x, y, z, r }) => { const n = (r - .5) * .22; if (y < -.62 + n + .06 * x && x > -3.4) return weiss(z, { kehle: 1 }); if (x > .3 && y < .3) return feder([16, 17, 24]); return blau(z); };
const unten = ({ p, z, r, v }) => (v > .06 + (r - .5) * .1 && p[1] > 7) ? blau(z) : weiss(z);
/* breiter weißer Bürzel */
const bz = (p, r) => p[0] < -.6 + (r - .5) * .6 && p[0] > -8.8;
const ruecken = ({ p, z, r }) => bz(p, r) ? weiss(z) : blau(z, { breit: .3 });
const hose = ({ z }) => weiss(z, { breit: .22, heb: .2 });
const steiss = ({ z }) => weiss(z);
const buerzel = ({ z }) => weiss(z);
const G = schwalbe({ saat: 42, schwanzL: [13.5, 14.5, 16, 17.5, 19.5, 21.5], schwanzB: 1.35, spann: 58, flz: 1.08, vh: { schlag: 7.5, lied: "schwatz", gleitflug: .75 },
  farben: { kopffarbe, ruecken, unten, hose, steiss, buerzel }, S: { beinfarbe: [226, 202, 194], lauf: .6, fuss: .72 } }, kleid);
G.fl.buerzelAr = 10;
/* die hinteren Schulterfedern lassen den Bürzel frei */
G.fl.SCHULTER = G.fl.SCHULTER.filter(f => f.r < 5);
G.bein.befiedert = { bis: .72, reihen: 6, rund: 11, L: 1.2, B: .4, dick: .5 };
return { name: "Mehlschwalbe", laenge_cm: 14, spannweite_cm: 29, mcm: 1.1429, ...G, glsl: schwalbe.glsl({ buerzel: WEISS, schwinge: [44, 38, 38], deck: [30, 38, 66], deckhell: [44, 62, 108], unter: jung ? [186, 176, 166] : [182, 176, 170], grau: [108, 102, 100], schwanz: [34, 34, 48], saum: .1, glanz: [.18, .28, .55] }) };
};
