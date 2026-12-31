/* Dreizehenspecht. Gerüst in _spechte.js. Dunkler Specht ohne Rot: schwarze Kopfmaske mit weißem Überaugenstreif und Bartstreif, weißer, gebänderter Rückenstreif,
   fast schwarze Flügel mit feinen weißen Punkten, dunkel gebänderte Flanken, drei Zehen. Männchen gelber, Weibchen grauweiß gestrichelter Scheitel, Junge nur ein kleiner gelber Fleck. */
"use strict";
const { klemm, mi, V } = require("../rechnen.js"), spechte = require("./_spechte.js");
const ACHSE = [[-10.6, 5.9, 1.4, 1.5, 2.1], [-7.6, 6.9, 2.5, 3.3, 3.3], [-4.4, 7.5, 3.6, 5.1, 4.8], [-.8, 8.15, 4.8, 6.2, 5.6], [2.8, 9.05, 5.7, 6.9, 6.0], [6.2, 10.2, 5.9, 7.2, 5.9], [9.4, 11.85, 5.4, 6.8, 5.4], [12.2, 13.5, 4.6, 5.4, 4.4]];
module.exports = kleid => {
const jung = kleid === "jung", w = kleid === "w";
const paar = (p, z) => V.mi(p[0], p[1], z), SW = jung ? [[40, 32, 26], [58, 47, 38]] : [[29, 24, 21], [46, 38, 33]], WS = jung ? [[204, 196, 176], [222, 214, 196]] : [[212, 207, 194], [232, 228, 216]], GELB = [[206, 168, 34], [232, 198, 54]];
const klar = (c, extra) => ({ c, typ: 0, randb: 0, franse: .3, breit: .42, heb: .08, kehle: 0, ...extra });
/* Abstand zu einem Streifen [x, y, halbe Breite], unter 0 liegt darin */
const band = (B, x, y) => { let d = 9; for (let i = 1; i < B.length; i++) { const a = B[i - 1], b = B[i], ux = b[0] - a[0], uy = b[1] - a[1], t = klemm(((x - a[0]) * ux + (y - a[1]) * uy) / (ux * ux + uy * uy)); d = Math.min(d, Math.hypot(x - a[0] - ux * t, y - a[1] - uy * t) - mi(a[2], b[2], t)); } return d; };
const AUGSTREIF = [[-1.2, .6, .16], [-2.6, .5, .28], [-4.4, 0, .34], [-6.0, -.9, .3]], BART = [[2.6, -.95, .24], [.4, -2.05, .36], [-1.8, -2.9, .42], [-3.8, -3.3, .46], [-5.6, -4.0, .42]], KINN = [[2.6, -1.7, .28], [.6, -3.0, .5], [-1.4, -4.2, .65], [-2.6, -5.8, .8], [-2.4, -7.6, .9]];
const kopf = Q => { const { x, y, z, r, zz } = Q, glatt = { franse: .12, breit: .46, heb: .03 }, j = (r - .5) * .22;
  if (band(AUGSTREIF, x, y) < j || band(BART, x, y) < j) return klar(paar(WS, z), glatt);
  if (band(KINN, x, y) < j) return klar(paar(SW, z), glatt);
  /* Stirn hell gesprenkelt */
  if (x > 2.3 + .25 * y && y > -.2) return klar(zz() < .4 ? paar(WS, z) : paar(SW, z), glatt);
  if (y > 1.15 && x > -3.6) {
    if (w) return klar(zz() < .34 ? [196, 196, 192] : paar(SW, z), { ...glatt, breit: .3, franse: .4 });
    if (jung ? x > -1.6 && x < 1.0 && y > 1.6 : x > -2.9 && x < 2.3 && y > 1.35) return klar(zz() < .08 ? [96, 76, 20] : paar(GELB, z), { ...glatt, heb: .1 });
  }
  if (y < -2.9 && x > -1.8) return klar(paar(WS, z), { ...glatt, kehle: 1, franse: .4 });
  return klar(paar(SW, z), glatt); };
const unten = Q => { const { x, y, u, v, z, r, zz } = Q;
  if (u > 5.6) { const k = kopf(Q); if (y > -5.6 || band(KINN, x, y) < 0 || band(BART, x, y) < 0) return k; }
  if (u > 4.4 && v > .34 + .1 * (u - 4.4)) return klar(paar(SW, z));
  const hell = paar(WS, z);
  /* Brustmitte und Bauchmitte hell, zu den Flanken und zum Steiß dichte Querbänder */
  const flanke = klemm((v + .9) / .35), hinten = klemm((3.0 - u) / 1.2), dicht = Math.max(flanke, hinten);
  if (dicht > .4) return klar(Math.sin(u * 9.5 + v * 1.2 + (r - .5) * .25) > .1 ? paar(jung ? [[70, 60, 50], [90, 78, 66]] : [[62, 57, 54], [86, 80, 76]], z) : paar([[168, 163, 152], [192, 187, 176]], z), { franse: .35, breit: .36, heb: .03 });
  return klar(hell, { franse: .8, breit: .3, heb: .1, kehle: klemm(u - 5.6), ...(u < 5 && zz() < .09 ? { c: [50, 48, 50] } : {}) }); };
const farben = { kopffarbe: kopf, unten,
  /* Rückenmitte weiß mit dunklen Binden, der Rest schwarz */
  ruecken: Q => { const mitte = Q.q < 2.0 && Q.u > 1.6; return klar(mitte && Math.sin(Q.u * 8.5 + (Q.r - .5)) < .55 ? paar(WS, Q.z) : paar(SW, Q.z), { franse: .4, breit: .44, heb: .08 }); },
  hose: Q => klar(paar([[62, 60, 60], [104, 100, 96]], Q.z), { franse: 1, breit: .26, heb: .15 }),
  steiss: Q => klar(Math.sin(Q.zz() * 6.28) > .2 ? paar(WS, Q.z) : paar(SW, Q.z), { franse: .35, breit: .46, heb: .03, anliegend: 1 }),
  buerzel: Q => klar(paar(SW, Q.z)), borste: ({ z }) => klar(paar([[60, 56, 50], [140, 134, 120]], z), { franse: .8, breit: .15, heb: .04 }) };
const art = spechte({ ...farben, saat: 43, achse: ACHSE, zehen: 3, iris: jung ? [58, 44, 38] : [74, 26, 20], schnabelform: { lang: jung ? 5.4 : 6.0, hoch: 1.3, tief: .95, dick: .95 }, ...(jung ? { sperren: 1, lippe: [220, 200, 160] } : {}) }, kleid);
/* Unterschwanzdecken an die Haut gelegt */
const alt = art.GF.reihen; art.GF.reihen = (feld, normal) => alt(feld, normal).map(([p, a]) => { if (!a.f.anliegend) return [p, a]; for (let i = 0; i < 5; i++) p = V.p(p, normal(p), -feld(p) * .8); const m = normal(p), d = V.e(V.p(a.d, m, -V.k(a.d, m) - .05)); return [p, { ...a, d, n: V.e(V.p(m, d, -V.k(m, d))), L: a.L * .66 }]; });
/* am Schwanzansatz kurze Bauchfedern, sonst stehen sie als Zacken ab */
const lang = art.GF.laenge; art.GF.laenge = (p, n, A) => lang(p, n, A) * (p[0] > -5 && p[0] < 7 && p[1] < 11 ? .65 : 1) * (p[1] < 8 ? 1 - .55 * Math.min(1, Math.max(0, (-5 - p[0]) / 3)) : 1);
return { name: "Dreizehenspecht", laenge_cm: 22, spannweite_cm: 35, mcm: 0.7094, ...art,
  /* feine weiße Punktreihen, kein Schulterfeld; die Schulterfedern zur Mitte hin weiß */
  glsl: spechte.muster({ feldab: 99, fleck: .18, schwarz: [.012, .0095, .008], glanz: [.021, .018, .016], reihen: 6, armreihen: 4.6, schwanzab: 3.5, ...(jung ? { schwarz: [.018, .013, .0095], glanz: [.028, .022, .017], hell: [.66, .63, .55] } : {}), ruecken: { farbe: [.62, .59, .52], bis: 1.5, leiter: true } }) };
};
