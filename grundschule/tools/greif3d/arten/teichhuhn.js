/* Teichhuhn: schieferschwarzer Kopf und Hals, blaugrauer Leib, dunkelbrauner Rücken, weiße Flankenlinie, roter Stirnschild und roter Schnabel mit gelber Spitze,
   gestelzter Schwanz mit weißen Unterschwanzdecken (Mitte schwarz), hochbeinig mit sehr langen grüngelben Zehen ohne Schwimmhaut und rotem Strumpfband */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), schwimmer = require("./_schwimmer.js"), R = require("./_rallen.js");
module.exports = kleid => {
const ROT = [206, 36, 24], GELB = [236, 204, 44], WEISS = [234, 232, 224];
function farbe({ teil, p, u, v, z, r, t }) {
  if (teil === "kopf" || teil === "hals" && p[1] > 25.5 + r) return { c: V.mi([17, 18, 23], [27, 29, 36], z), typ: 0, franse: .8, breit: .22, heb: .08 };
  if (teil === "hose") return t > .72 ? { c: V.mi([190, 60, 30], [214, 120, 40], auf(.9, 1, t)), typ: 0, franse: .5, breit: .34, heb: .05 } : { c: V.mi([44, 48, 58], [60, 64, 74], z), typ: 0, franse: .8, breit: .34, heb: .14 };
  /* Unterschwanz: zwei weiße Felder, dazwischen schwarz */
  if (teil === "steiss" || p[0] < -8.4 - .25 * (p[1] - 16) && p[1] < 18.6) return Math.abs(p[2]) > .75 ? { c: WEISS, typ: 0, franse: .2, breit: .46, heb: .04 } : { c: [12, 12, 14], typ: 0, franse: .2, breit: .46, heb: .04 };
  if (teil === "buerzel") return { c: V.mi([44, 36, 28], [54, 45, 34], z), typ: 0, franse: .4, breit: .42, heb: .06 };
  if (teil === "ruecken" && u < 6) return { c: V.mi([56, 46, 35], [66, 54, 40], z), rand: [84, 70, 52], randb: .10, typ: 0, franse: .45, breit: .42, heb: .08 };
  const hals = auf(20, 27, p[1]), c = V.mi(V.mi([45, 51, 66], [56, 63, 78], z), [104, 108, 116], auf(-.55, -.9, v) * .7);
  return { c: V.mi(c, [22, 24, 30], hals), rand: V.mi([76, 84, 100], [34, 37, 46], hals), randb: .08, typ: 0, franse: .6, breit: .36, heb: .1 };
}
/* weiße Flankenlinie: wenige längliche Striche am unteren Flügelrand, von der Brustseite schräg nach hinten */
const flanke = ({ feld, normal }) => { const Z = [], N = 4, weg = f => [mi(7.4, -8.6, f), mi(19.4, 15.6, Math.pow(f, .75))];
  for (const s of [1, -1]) for (let i = 0; i < N; i++) { const [x, y] = weg(i / N), [x2, y2] = weg((i + .8) / N);
    let q = 12; const xm = (x + x2) / 2, ym = (y + y2) / 2; while (feld([xm, ym, q]) > 0 && q > 0) q -= .02; const n = normal([xm, ym, q]), l = Math.hypot(x2 - x, y2 - y);
    for (const [dy, br] of [[0, .15], [-.2, .12]]) Z.push([[x, y + dy, s * (q + .6)], { d: [(x2 - x) / l, (y2 - y) / l, 0], n: [n[0], n[1], s * n[2]], L: l * (1.45 - .06 * i), f: { c: WEISS, typ: 0, franse: .15, breit: br, heb: 0 } }]); }
  return Z; };
const form = { x: 9.0, lang: 5.6, ab: 9.5, rund: .9, eck: .9, kante: [[0, 0], [.4, -.45], [.75, -.8], [1, -.98]], oben: [[0, 2.2], [.2, 1.75], [.45, 1.18], [.7, .82], [.9, .5], [1, .28]], unten: [[0, .95], [.35, .78], [.6, .68], [.85, .4], [1, .2]], breit: [[0, 1.05], [.3, .9], [.6, .66], [.85, .42], [1, .22]] };
const art = schwimmer({
  farbe, saat: 23, zusatz: flanke,
  achse: [[-11.6, 18.2, 1.6, 2.0, 2.3], [-9.2, 17.9, 3.4, 4.2, 3.9], [-5.6, 17.4, 5.8, 6.4, 6.0], [-.8, 17.2, 7.0, 7.4, 6.9], [4.0, 17.9, 6.8, 7.0, 6.6], [8.2, 20.5, 5.0, 5.3, 4.9], [10.8, 24.2, 3.0, 3.2, 3.0], [11.7, 28.0, 2.5, 2.5, 2.4]],
  kopfmitte: [13.0, 32.6], kopf: .95, halsdick: 1.02, flanke: { m: [-.2, 16.2, 3.0], r: [9.4, 5.6, 4.6] }, wl: 14.2,
  sk: { HUEFTE: [-1.2, 15.4], KNIE: [1.0, 12.0, 3.2], FERSE: [-2.8, 7.0, 3.0], FUSS: [.4, .4, 3.2] }, bug: [8.2, 20.4],
  auge: .55, augenort: [7.55, 33.95], iris: [120, 30, 18], pupille: .55, ring: [30, 18, 16],
  schnabelform: form,
  schnabelfarbe: ({ t }) => V.mi(ROT, GELB, auf(.62, .72, t)), lippe: [150, 50, 30], winkel: 8.9, hornglanz: .45,
  schwanzrichtung: [-.72, .70], schwanz: 10.5, schwanzbreit: 1.3, faecher: 30, schwanzdecken: 1.15, flrichtung: [-1, .04], flz: .64, fbreit: .9, arm: .9, hand: 1.0, tief: .68, spann: 42.5,
  beinfarbe: [158, 166, 56], kralle: [70, 60, 30], schwimmhaut: false, lauf: .95, fuss: 1.1,
  zehen: [[.68, 8.6], [0, 9.8], [-.62, 8.0]], hinterzehe: [3.0, .55], bein: { zehR: [.40, .26, .07], hautfarbe: [150, 152, 50] },
  gewichte: { picken: 3, schwimmen: 5, schwanz: 3.5 }, vh: { schwimmer: { kopfruck: 1.0 } }
}, kleid);
art.fl.BUERZEL = [];
R.ruhigerNacken(art, [9, 25]);
R.schild(art, { KM: [13.0 - 1.5, 32.6 - 1.3], KK: .95, form, ende: 1.16, breite: [.85, .96], dick: .18, farbe: ROT });
return { name: "Teichhuhn", laenge_cm: 33, spannweite_cm: 52, mcm: .3066, ...art,
  glsl: { ...R.glsl({ hs: [42, 33, 24], as: [46, 38, 29], spitze: [78, 62, 42], deck: [58, 47, 35], rand: [80, 66, 48], ruecken: [60, 49, 36], mitte: [44, 34, 24], schwanz: [20, 18, 16], unter: [70, 70, 78], vorderkante: [60, 50, 38], saum: .35 }),
    schaft: [.05, .04, .03], bauch: [.08, .085, .11], lid: [[.006, .006, .008], [.02, .02, .026]], glanz: [.6, .6, .65], hornglanz: .45, rund: [.26, .30, .40, .42, .34, .40], kerbe: [1, 1, .5, .7, 1], atem: [18, 11] } };
};
