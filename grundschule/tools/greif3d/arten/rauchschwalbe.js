/* Rauchschwalbe. Gerüst in _schwalben.js: rostrote Stirn und Kehle, dunkles Brustband, cremeweiße Unterseite, stahlblaue Oberseite, tiefe Gabel mit langen Spießen und weißen Flecken */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), schwalbe = require("./_schwalben.js"), { feder } = schwalbe;
module.exports = kleid => {
const jung = kleid === "jung", w = kleid.startsWith("w");
const BLAU = jung ? [32, 36, 48] : [18, 28, 58], BLAU2 = jung ? [42, 46, 58] : [28, 44, 86], BAND = [28, 32, 54], ROT = jung ? [160, 108, 80] : [132, 52, 28], ROT2 = jung ? [178, 124, 92] : [156, 68, 36], CREME = [238, 228, 208], BAUCH = jung ? [232, 224, 212] : [240, 222, 196];
const blau = (z, x = {}) => feder(V.mi(BLAU, BLAU2, z * z), { rand: [34, 54, 100], randb: jung ? 0 : .08, ...x });
const rot = (z, x = {}) => feder(V.mi(ROT, ROT2, z), { franse: .7, breit: .2, ...x });
const kopffarbe = ({ x, y, z, r }) => {
  const n = (r - .5) * .25;
  /* rote Stirn über dem Schnabel, rote Kehle bis unter das Auge; schwarzer Zügel dazwischen */
  if (x > 1.2 + n && y > .15 && y < 1.6) return rot(z);
  if (y < -.65 + n - .1 * Math.max(0, -x) && x > -2.0 - .08 * y + n) { if (y < -3.5 + .2 * x) return blau(z * .5); return rot(z, { kehle: 1 }); }
  if (x > .3 && y < .45 && y > -.62) return feder([14, 14, 20]);
  return blau(z);
};
/* Brustband und helle Unterseite nach dem Ort der Feder */
const vorn = (p, r, z, sonst) => { const h = p[0] * .80 + p[1] * .60 + (r - .5) * .9; if (h > 13.0) return feder([20, 26, 46], { breit: .2 }); return sonst; };
const unten = ({ p, z, r, v, u }) => { if (v > .12) return blau(z); const c = V.mi(BAUCH, CREME, auf(1, 5, u)); return vorn(p, r, z, feder(V.mi(c, V.m(c, .94), z), { franse: .9, breit: .2 })); };
const ruecken = ({ z }) => blau(z, { breit: .3 });
const hose = ({ z }) => feder(V.mi([196, 176, 156], [214, 196, 176], z));
const steiss = ({ z }) => feder(V.mi(BAUCH, [222, 200, 172], z));
const buerzel = ({ z }) => blau(z, { franse: .5 });
const GLSL = schwalbe.glsl({ schwinge: [20, 22, 32], deck: [20, 30, 60], deckhell: [32, 52, 96], unter: [176, 150, 120], grau: [82, 76, 74], schwanz: [22, 30, 50], fleck: true, saum: .15, glanz: [.12, .20, .42] });
const G = schwalbe({ saat: 41, schwanzL: [13.5, 14.5, 16.5, 19, 22.5, 27], spiess: { L: w ? 37 : jung ? 30 : 47, B: .34 }, schwanzB: 1.3, spann: 64, flz: 1.04, vh: { schlag: 7, lied: "schwatz", gleitflug: .7 },
  farben: { kopffarbe, ruecken, unten, hose, steiss, buerzel } }, kleid);
G.fl.buerzelAr = 10;
return { name: "Rauchschwalbe", laenge_cm: 18, bezug_cm: 14, spannweite_cm: 33, mcm: .8889, ...G, glsl: GLSL };
};
