/* Wacholderdrossel: Körper der Amsel, etwas aufrechter. Grauer Kopf, Nacken und Bürzel, kastanienbrauner Rücken, schwarzer Schwanz, dunkle Zügel,
   Kehle und Brust ockergelb mit dunklen Tropfen, Flanken mit großen dunklen Spitzen auf Weiß, weißer Bauch, weiße Unterflügel, gelber Schnabel mit dunkler Spitze */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), { bauen, feder } = require("./amsel.js");
module.exports = kleid => {
const GR = [122, 130, 144], GRD = [102, 109, 122], KA = [118, 66, 40], KAD = [96, 54, 36], WS = [242, 239, 232], OCK = [206, 146, 72], FL = [34, 26, 24];
const gr = z => V.mi(GR, GRD, z), ka = z => V.mi(KA, KAD, z), f = (c, ex = {}) => feder(c, { randb: .05, rand: V.mi(c, [190, 180, 170], .25), franse: .75, ...ex });
const tr = (c, z, p, ex = {}) => feder(c, { typ: z < p ? 3 : 0, mc: V.mi(FL, c, z * .12), breit: .36, franse: .5, ...ex });
const kopffarbe = ({ x, y, z, r }) => {
  const yy = y + (r - .5) * .35, xx = x + (r - .5) * .3;
  /* dunkler Zügel und Maske unter dem Auge */
  if (x > -1.4 && x < 2.6 && y > -1.15 + .25 * Math.min(0, x) && y < .45 - .12 * Math.max(0, -x) && Math.hypot(x, y) > .9) return feder(V.mi([40, 36, 40], [66, 62, 68], z * z), { breit: .15, franse: .7 });
  /* heller Überaugenstreif */
  if (Math.abs(y - 1.15 - .08 * x) < .3 && x > -2.6 && x < 1.4) return feder(V.mi([206, 208, 212], gr(z), z * z), { breit: .15, franse: .8 });
  if (yy < -1.55 - .2 * Math.max(0, -xx) && x > -3.6) {
    const bart = Math.abs(yy - (-2.7 + .42 * xx)) < .24 && x > -2.6 && x < 1.0;
    if (bart) return feder(V.mi(FL, [80, 62, 48], z), { franse: .7, breit: .2 });
    return tr(V.mi([226, 188, 128], OCK, z * .7 + auf(-2.5, -4, y) * .3), z, yy < -2.4 ? .4 : 0, { breit: .24, kehle: auf(-2.0, -2.8, y) });
  }
  return feder(gr(z), { typ: y > 1.5 && z < .3 ? 1 : 0, mc: [56, 58, 68], w: 1.8, breit: .19, franse: .8 });
};
const ruecken = ({ u, z, r }) => u + (r - .5) * .9 > 6.4 ? f(gr(z)) : u + (r - .5) * .9 < 2.1 ? f(gr(z), { franse: .6 }) : f(ka(z), { rand: [146, 92, 60] });
const unten = ({ u, v, z, r }) => {
  const brust = auf(3.9, 5.2, u + (r - .5) - .4 * v), seite = auf(-.72, -.15, v), bauch = 1 - auf(.8, 2.4, u + (r - .5));
  const c = V.mi(V.mi(WS, [230, 226, 218], z), V.mi(OCK, [220, 170, 100], z), brust * (.75 + .25 * z));
  return tr(c, z, Math.max(mi(.42, .5, brust), seite * .7) * (1 - bauch * (1 - .6 * seite)) * (u > 1.8 ? 1 : .2), { breit: mi(.40, .52, seite * (1 - brust * .6)), w: 1.2, kehle: auf(5.6, 6.6, u) });
};
const S = {
  kopffarbe, ruecken, unten,
  hose: ({ z }) => f(V.mi([214, 196, 170], [184, 164, 140], z), { franse: 1 }), steiss: ({ z, r }) => tr(V.mi(WS, [222, 218, 208], z), r, .2, { franse: .8 }), buerzel: ({ z }) => feder(gr(z), { franse: .5, randb: .05, rand: [160, 168, 182] }),
  iris: [44, 28, 16], pupille: .68, ring: [120, 96, 62], ringbreit: .34, auge: .9, augeextra: { glanz: .8 },
  schnabelfarbe: (t, h, oben) => V.mi(oben ? [224, 160, 52] : [240, 184, 68], [46, 36, 30], auf(.6, .92, t) + (oben ? auf(.65, 1, h) * .6 : 0)),
  lippe: [218, 160, 62], rachen: [220, 148, 66], beinfarbe: [76, 58, 48],
  dreh: 3, schwanz: 20, stufe: .06, flz: .75, hand: .74
};
const F = { hand: [44, 40, 42], handS: [112, 108, 112], arm: [62, 50, 46], armS: [132, 104, 86], schirm: [96, 62, 46], schirmS: [140, 104, 84], deck: [104, 62, 42], deckS: [142, 96, 68], deckT: [150, 120, 104], klein: [118, 66, 40], buerzel: [132, 140, 154], unter: [246, 244, 240], schwinge: [150, 146, 144], schwanz: [28, 26, 30], schwanzS: [56, 54, 60], ecke: [70, 68, 74] };
return bauen({ name: "Wacholderdrossel", laenge_cm: 24.5, spannweite_cm: 41, saat: 25, S, F }, kleid);
};
