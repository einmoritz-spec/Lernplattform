/* Rotdrossel: kleinste Drossel, Körper der Amsel, kompakt mit kurzem Schwanz. Dunkelbraun, breiter rahmweißer Überaugenstreif und Bartstreif, dunkle Ohrdecken,
   Brust rahmweiß mit dichten dunklen Tropfen in Reihen, rostrote Flanken und Unterflügel, dunkler Schnabel mit gelbem Grund */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), { bauen, feder } = require("./amsel.js");
module.exports = kleid => {
const BR = [78, 66, 53], BRD = [63, 53, 43], WS = [244, 243, 238], CREME = [236, 228, 206], ROST = [156, 68, 34], ROSTD = [132, 54, 28], FL = [60, 44, 32];
const br = z => V.mi(BR, BRD, z), cr = z => V.mi([240, 230, 200], [224, 208, 170], z), f = (c, ex = {}) => feder(c, { randb: .05, rand: V.mi(c, [126, 110, 90], .35), franse: .8, ...ex });
const tr = (c, z, p, ex = {}) => feder(c, { typ: z < p ? 3 : 0, mc: V.mi(FL, c, z * .15), breit: .34, franse: .55, w: 2.0, ...ex });
const kopffarbe = ({ x, y, z, r }) => {
  const yy = y + (r - .5) * .3, xx = x + (r - .5) * .25;
  /* Überaugenstreif: vom Schnabelansatz weit nach hinten */
  const ue = 1.22 - .1 * Math.max(0, -x - 1);
  if (Math.abs(yy - ue) < .42 - .06 * Math.max(0, x) && x > -3.9 && x < 1.7) return feder(cr(z), { breit: .16, franse: .7 });
  if (yy < -1.55 - .3 * Math.max(0, -xx) && x > -3.8) {
    /* heller Bartstreif, darunter dunkler Kehlstreif, Kehle getropft */
    const d = yy - (-2.1 + .38 * xx);
    if (d > -.38 && x < 1.5) return feder(cr(z), { breit: .18, franse: .75, kehle: auf(-2.0, -2.8, y) });
    if (d > -.95 && x < 1.0) return feder(V.mi(FL, [96, 74, 54], z), { breit: .2, franse: .7 });
    return tr(V.mi(WS, CREME, z), z, yy < -2.5 ? .55 : .1, { breit: .22, kehle: auf(-2.0, -2.8, y) });
  }
  /* Zügel und Ohrdecken dunkel */
  if (y < .8 && x > -3.3) return feder(V.mi([60, 44, 33], [98, 76, 55], z * z), { typ: x < -.8 && z < .25 ? 1 : 0, mc: [176, 146, 104], w: 2.4, breit: .17, franse: .8 });
  return feder(V.mi(br(z), [62, 48, 36], auf(1.6, 2.6, y) * .5), { breit: .19, franse: .8 });
};
const unten = ({ u, v, z, r }) => {
  const uu = u + (r - .5), bauch = 1 - auf(1.2, 3.0, uu), seite = auf(-.75, -.2, v), brust = auf(3.0, 4.6, uu);
  /* rostrote Flanke unter dem Flügel */
  const rost = auf(-.7, -.45, v + (r - .5) * .35 + (z - .5) * .12) * auf(.05, -.2, v) * auf(1.5, 2.4, uu) * auf(4.9, 4.0, uu);
  if (rost > .5) return tr(V.mi(ROST, ROSTD, z), z, .08, { breit: .3, franse: .85 });
  const c = V.mi(V.mi(WS, [238, 237, 231], z), CREME, brust * seite * .5 * z);
  const p = mi(mi(.45, .62, brust), .04, bauch * (1 - seite * .5));
  /* Tropfen, dazwischen Schaftstriche: so laufen die Flecken zu Reihen zusammen */
  return tr(c, z, p, { typ: z < p * .65 ? 3 : z < p * 1.15 ? 1 : 0, breit: mi(.34, .4, brust), w: 2.6, kehle: auf(5.6, 6.6, u) });
};
const S = {
  kopffarbe, unten, vh: { lied: "strophe", flink: 2.2, schlag: 11.5, bogenflug: .25, fluegelzucken: 2, schwanzzucken: 1 },
  ruecken: ({ z }) => f(br(z)), hose: ({ z }) => f(V.mi([206, 180, 148], [176, 150, 120], z), { franse: 1 }), steiss: ({ z, r }) => tr(V.mi(WS, [224, 216, 200], z), r, .12, { franse: .8 }), buerzel: ({ z }) => f(V.mi([82, 70, 56], br(z), z), { franse: .6 }),
  iris: [48, 30, 18], pupille: .68, ring: [190, 162, 122], ringbreit: .34, auge: .98, augeextra: { glanz: .8 },
  schnabelfarbe: (t, h, oben) => V.mi(oben ? [190, 138, 56] : [232, 178, 72], [44, 36, 30], auf(oben ? .08 : .45, oben ? .45 : .85, t) + (oben ? auf(.55, 1, h) * .7 : 0)),
  lippe: [214, 162, 76], rachen: [220, 150, 70], beinfarbe: [176, 128, 100],
  kopf: 1.2, kopfmitte: [11.0, 28.2], breit: 1.02, schnabelform: { lang: 3.9, hoch: .76, tief: .6, dick: .68, first: 1.7, kinn: 1.2, haken: .13 },
  schwanz: 16.2, schwanzbreit: 1.65, stufe: .0, flz: .75, lauf: .86
};
const F = { hand: [60, 50, 40], handS: [110, 94, 76], arm: [66, 55, 44], armS: [108, 92, 72], schirm: [72, 61, 48], schirmS: [144, 126, 100], deck: [70, 59, 47], deckS: [98, 84, 66], deckT: [174, 156, 124], klein: [77, 65, 52], unter: [164, 68, 32], schwinge: [150, 128, 104], schwanz: [66, 55, 44], schwanzS: [88, 74, 58] };
return bauen({ name: "Rotdrossel", laenge_cm: 21, spannweite_cm: 34, saat: 26, S, F }, kleid);
};
