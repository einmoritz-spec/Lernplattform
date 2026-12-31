/* Zwergtaucher. Rund wie ein Federball, kurzer Hals, kurzer Schnabel mit gelbem Mundwinkelfleck, flauschiges helles Heck.
   Kleider: "" Prachtkleid (dunkle Kappe, kastanienrote Wange und Halsseiten, dunkelbrauner Körper), "winter" (graubraun oben, gelbbraune Wange, Hals und Flanken, helle Kehle) */
"use strict";
const { auf, V, mi } = require("../rechnen.js"), taucher = require("./_taucher.js");
module.exports = kleid => {
const w = kleid === "winter";
const DUNK = w ? [74, 60, 46] : [28, 22, 19], RUE = w ? [92, 74, 56] : [46, 35, 28], ROT = w ? [176, 140, 104] : [100, 42, 24], ROTD = w ? [154, 118, 86] : [74, 30, 20];
function farbe({ teil, p, x, y, u, v, z, r }) {
  const g = (r - .5) * .4;
  if (teil === "kopf" || teil === "hals" && p[1] > 22.5) {
    /* Kappe bis knapp unters Auge, vorn am Kinn dunkel, hinten als Streifen den Nacken hinab */
    const kappe = y + .25 - .06 * x + g, nacken = x < -3.9 + g;
    if (kappe > 0 || nacken || !w && y < -1.5 && x > .2) return { c: V.mi(DUNK, V.mi(DUNK, RUE, .9), z), typ: 0, franse: .65, breit: .2, heb: .07 };
    if (w && y < -1.6 + g && x > -2.5) return { c: V.mi([232, 222, 204], [214, 200, 178], z), typ: 0, franse: .7, breit: .22, heb: .06 };
    return { c: V.mi(ROT, ROTD, z * .8), typ: 0, franse: .75, breit: .22, heb: .08 };
  }
  if (teil === "hals") return { c: V.mi(V.mi(ROT, ROTD, z * .7), DUNK, auf(.25, .65, v + g) + auf(20.5, 18.5, p[1]) * (w ? 0 : .6)), typ: 0, franse: .85, breit: .24, heb: .1 };
  if (p[0] < -8.6 + 2.5 * auf(.2, -.6, v) && v < .45) return { c: V.mi(w ? [236, 228, 212] : [206, 180, 144], w ? [204, 188, 164] : [158, 122, 88], z), typ: 0, franse: .95, breit: .22, heb: .16 };
  if (teil === "buerzel") return { c: V.mi(RUE, w ? [190, 166, 132] : [140, 104, 72], auf(.3, .8, z)), typ: 0, franse: .95, breit: .2, heb: .35 };
  if (teil === "ruecken" && u < 5.4) return { c: V.mi(DUNK, RUE, z), rand: w ? [132, 110, 84] : [80, 62, 46], randb: .08, typ: 0, franse: .8, breit: .28, heb: .14 };
  const bauch = auf(-.5, -.8, v), flecke = auf(.3, .75, r);
  let c = w ? V.mi([184, 148, 108], [122, 96, 70], Math.min(1, auf(-.1, .45, v) + flecke * .4)) : V.mi([96, 68, 46], DUNK, Math.min(1, auf(-.3, .3, v) * .8 + flecke * .5));
  c = V.mi(c, w ? [224, 206, 176] : [160, 128, 96], auf(.75, 1, z) * .5); c = V.mi(c, w ? [232, 224, 208] : [150, 128, 106], bauch);
  return { c, typ: 0, franse: .95, breit: .22, heb: .24 };
}
/* gelber Fleck am Mundwinkel, im Winter nur ein blasser Schnabelgrund */
const schnabelfarbe = ({ t, h }) => { if (w) return V.mi([196, 150, 96], [70, 54, 42], Math.max(auf(.4, .75, h), auf(.6, .9, t))); if (t > .9) return [196, 188, 160]; return V.mi([30, 26, 22], [226, 224, 108], auf(.33, .25, t) * auf(.66, .42, h)); };
return taucher({
  name: "Zwergtaucher", halslang: false, vh: { putz: { ruecken: { hv: -6, hh: -2.2, hs: 2.6 }, brust: { hh: -2.6, hv: 2.2 } } }, laenge_cm: 25, spannweite_cm: 43, mcm: .3094, spann: 43, saat: 14, schwanz: 1.2, schwanzdecken: .4, rand: 1.12,
  achse: [[-12.6, 15.0, .7, .9, 1.0], [-11.2, 15.0, 4.4, 4.2, 4.8], [-8.0, 14.8, 7.4, 6.4, 7.8], [-3.2, 14.4, 9.0, 7.4, 9.6], [1.8, 14.4, 8.4, 7.4, 9.4], [5.8, 15.6, 6.4, 6.6, 7.0], [8.2, 18.6, 3.6, 4.2, 3.9], [8.0, 21.6, 2.6, 2.7, 2.7]],
  km: [9.8, 27.0], kk: 1.26, halsdick: .95, schaedel: { hoch: .3, stirn: .2, dick: 1.08, wange: 1.04 }, augenort: [8.0, 33.45], iris: [108, 42, 20], pupille: .55, auge: .55,
  flanke: { m: [-2.6, 13.6, 3.6], r: [9.0, 6.8, 6.2] },
  schnabel: { x: 9.0, lang: 4.6, ab: 10.0, rund: .94, eck: .85, kante: [[0, 0], [.5, -.05], [1, -.25]], oben: [[0, 1.7], [.3, 1.15], [.6, .75], [.85, .42], [1, .12]], unten: [[0, 1.2], [.35, .85], [.7, .5], [1, .1]], breit: [[0, 1.2], [.3, .8], [.6, .5], [.85, .28], [1, .1]] },
  schnabelfarbe, farbe, federn: 1.08,
  fluegel: { hand: w ? [78, 64, 50] : [52, 42, 34], deck: w ? [92, 76, 58] : [44, 34, 27], ruecken: RUE, rand: w ? [128, 108, 84] : [78, 62, 46], unter: [200, 190, 176], schwanz: w ? [110, 90, 68] : [60, 46, 36] },
  wl: 12.6
}, kleid);
};
