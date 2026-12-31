/* Stockentenküken: gelb-braune Dunen, dunkle Kappe und Augenstreif, gelbes Gesicht und gelbe Brust, dunkelbrauner Rücken mit gelben Flecken, kurzer graubrauner Schnabel */
"use strict";
const { auf, V } = require("../rechnen.js"), kueken = require("./_kueken.js");
module.exports = kleid => {
const GELB = [232, 190, 92], HELL = [244, 214, 136], BRAUN = [66, 48, 28], DUNKEL = [44, 32, 20];
function farbe({ p, x, y, kopf, r }) {
  if (kopf || p[1] > 23.5 && p[0] > 3) {
    const kappe = y > 1.45 + .12 * x + .9 * auf(-3.5, -6.5, x) * -1 + (r - .5) * .5, streif = Math.abs(y - .02 + .13 * x) < .42 && x < 2.8, ohr = Math.hypot((x + 3.4) / 1.3, (y + 1.3) / .6) < 1, nacken = x < -4.6 + .3 * y && y > -2.4;
    if (kappe || nacken) return BRAUN;
    if (streif || ohr) return DUNKEL;
    return y < -1.6 ? HELL : GELB;
  }
  /* Rumpf: oben braun, unten gelb, vier helle Flecken */
  const grenze = 15.6 + 3.4 * auf(1, 8, p[0]) - 1.2 * auf(-7, -11, p[0]) + 1.6 * (r - .5);
  for (const [fx, fy, rx, ry] of [[1.0, 19.6, 2.4, 1.5], [-9.2, 17.6, 2.3, 1.7]]) if (Math.hypot((p[0] - fx) / rx, (p[1] - fy) / ry) < 1 + .6 * (r - .5) && Math.abs(p[2]) > 2.5) return HELL;
  return p[1] > grenze && p[0] < 7.4 - .25 * (p[1] - 18) + 1.4 * (r - .5) ? (r > .62 ? [88, 64, 36] : BRAUN) : p[0] > 2 ? V.mi(GELB, HELL, r) : V.mi([204, 166, 88], HELL, auf(14, 9, p[1]));
}
const k = kueken({
  farbe, grund: [78, 56, 32], bauch: [.62, .48, .20], saat: 41,
  achse: [[-11.6, 15.0, 2.0, 2.6, 2.6], [-9.6, 15.0, 4.8, 5.4, 5.4], [-6.0, 15.0, 7.0, 7.6, 7.6], [-1.2, 15.0, 8.2, 8.6, 8.4], [3.4, 15.4, 8.0, 8.4, 8.0], [7.0, 18.0, 6.6, 7.0, 6.6], [8.4, 22.0, 5.2, 5.4, 5.2], [9.4, 25.4, 4.6, 4.6, 4.6]],
  kopfmitte: [10.6, 29.6], kopf: 1.55, halsdick: 1.1, flanke: { m: [-.6, 13.6, 3.0], r: [9.6, 6.0, 6.0] }, wl: 12.2,
  auge: 1.15, augenort: [7.5, 34.0],
  schnabelform: { x: 9.0, lang: 4.6, ab: 9.0, rund: .72, eck: .8, kante: [[0, 0], [.4, -.45], [1, -.85]], oben: [[0, 2.3], [.2, 1.85], [.45, 1.05], [.7, .65], [1, .5]], unten: [[0, .9], [.4, .6], [1, .3]], breit: [[0, 1.35], [.4, 1.18], [.75, 1.08], [1, .92]] },
  schnabelfarbe: ({ t, h, oben, w }) => !oben ? [190, 128, 96] : t > .86 && w < .5 ? [196, 140, 110] : V.mi([150, 112, 84], [74, 62, 54], auf(.2, .7, h)), lippe: [150, 100, 76], winkel: 8.5,
  beinfarbe: [96, 78, 52], kralle: [60, 46, 34], fuss: 1.15, lauf: 1.3
}, kleid);
return { name: "Stockentenküken", laenge_cm: 14, spannweite_cm: 16, mcm: .4924, ...k.art, glsl: k.glsl };
};
