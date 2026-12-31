/* Felsenschwalbe. Gerüst in _schwalben.js: kräftiger als die Uferschwalbe, oben warm graubraun, Kehle und Brust schmutzig weiß ohne Band mit feinen Stricheln am Kinn,
   Bauch graubraun, Unterschwanz dunkel, breite Flügel mit dunklen Unterflügeldecken, Schwanz fast gerade mit weißen Flecken */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), schwalbe = require("./_schwalben.js"), { feder } = schwalbe;
module.exports = kleid => {
const jung = kleid === "jung";
const B = [118, 104, 90], B2 = [134, 120, 106], HELL = [218, 208, 192], BAUCH = [176, 160, 142], TIEF = [112, 96, 82];
const braun = (z, x = {}) => feder(V.mi(B, B2, z), { rand: jung ? [184, 156, 122] : [140, 128, 114], randb: jung ? .18 : .05, ...x });
const hell = (z, x = {}) => feder(V.mi(HELL, [204, 192, 174], z), { franse: .9, breit: .2, ...x });
const kopffarbe = ({ x, y, z, r }) => {
  const n = (r - .5) * .35;
  if (y < -.75 + n && x > -2.6 + .2 * y) { const strich = y > -2.0 && x > -.6 && z > .72; return strich ? feder([142, 124, 106], { breit: .14 }) : hell(z, { kehle: 1 }); }
  if (x > -1.8 && y < .35) return feder(V.mi([78, 64, 54], [102, 88, 74], z));
  return braun(z);
};
const unten = ({ p, z, r, v, u }) => { if (v > .14) return braun(z); const h = p[0] * .80 + p[1] * .60 + (r - .5) * 2.4; const c = V.mi(V.mi(TIEF, BAUCH, auf(5.0, 9.5, h)), HELL, auf(10, 14, h)); return feder(V.mi(c, V.m(c, .93), z), { franse: .9, breit: .2 }); };
const ruecken = ({ z }) => braun(z, { breit: .3 });
const hose = ({ z }) => feder(V.mi([146, 130, 114], [164, 148, 130], z));
const steiss = ({ z }) => feder(V.mi([104, 90, 78], [122, 106, 92], z), { rand: [180, 166, 148], randb: .2 });
const buerzel = ({ z }) => braun(z);
const G = schwalbe({ saat: 44, schwanzL: [16, 16.2, 16.5, 16.8, 17, 17.2], schwanzB: 1.6, faecher: 48, spann: 62, flz: 1.06, tief: .84, flugfaecher: .85, gleiten: .75, vh: { schlag: 5.5, lied: "fein", gleitflug: .9 },
  farben: { kopffarbe, ruecken, unten, hose, steiss, buerzel }, S: { beinfarbe: [146, 112, 100], iris: [40, 28, 22], ring: [70, 58, 50], breit: 1.05 } }, kleid);
G.fl.buerzelAr = 10;
return { name: "Felsenschwalbe", laenge_cm: 14.5, spannweite_cm: 33, mcm: 1.1034, ...G, glsl: schwalbe.glsl({ schwinge: [78, 68, 60], deck: [104, 90, 78], deckhell: [138, 122, 104], unter: [74, 62, 52], grau: [112, 101, 91], schwanz: [90, 78, 68], fleck: true, saum: .3, lid: [[.05, .037, .026], [.13, .1, .07]], glanz: [.25, .23, .2] }) };
};
