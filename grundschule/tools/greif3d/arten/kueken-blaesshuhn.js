/* Blässhuhnküken: schwarze Dunen mit silbrigen Spitzen, roter fast kahler Scheitel, rot-oranges Gesicht, orangegelbe Borsten als Kragen, roter Schnabel mit weißer Spitze, große dunkle Füße */
"use strict";
const { auf, V } = require("../rechnen.js"), kueken = require("./_kueken.js");
module.exports = kleid => {
const SCHWARZ = [28, 28, 32], ROT = [164, 46, 36], ORANGE = [186, 92, 40], GELB = [204, 148, 66], BLAU = [104, 134, 180];
/* kahle rote Stirn (Kopfmaß) */
const stirn = l => ((l[0] - 8.6) / 2.3) ** 2 + ((l[1] - 35.6) / 1.5) ** 2 < 1 && Math.abs(l[2]) < 2.2;
function farbe({ p, x, y, kopf, r }) {
  if (kopf && x > -4.4 + .5 * y + 1.4 * (r - .5)) {
    /* bläulicher Bogen über dem Auge */
    if (x > -1.7 && x < 1.3 && Math.abs(y - 1.05 + .16 * (x + .1) ** 2) < .34 + .2 * (r - .5)) return BLAU;
    if (y > .9 && x > -2.6 + 1.2 * (r - .5)) return V.mi(ROT, [138, 36, 34], r);
    if (y > 1.7) return r > .5 ? ORANGE : SCHWARZ;
    const rot = V.mi(ROT, ORANGE, auf(.2, .8, r)), warm = V.mi(ORANGE, GELB, auf(-1.2, -3.2, y + 1.4 * (r - .5))), vorn = auf(-2.2, .6, x + 1.6 * (r - .5)) * auf(-3.0, -1.0, y + 1.2 * (r - .5));
    return r > .76 && vorn < .5 ? [66, 32, 20] : V.mi(warm, rot, vorn);
  }
  if (p[1] > 21.5 && p[0] > 4) return r > .66 ? GELB : r > .5 ? ORANGE : SCHWARZ;
  return r > .7 ? [62, 62, 66] : SCHWARZ;
}
/* Kragen: lange dünne Borsten mit orangen Spitzen an Wange, Kehle und Nacken */
const extra = ({ lege, hin, wurf, KM, KK }) => { for (let i = 0; i < 800; i++) { const h = -.9 + 1.25 * wurf(), w = wurf() * 2 * Math.PI, q = Math.sqrt(1 - h * h), c = [q * Math.cos(w), h, q * Math.sin(w)]; if (c[0] > .55) continue;
    lege(hin([KM[0] - .4 * KK, KM[1] - .5 * KK, 0], c), wurf() < .55 ? GELB : wurf() < .6 ? ORANGE : wurf() < .8 ? [30, 26, 26] : [196, 180, 150], 1.5 + 1.5 * wurf(), .25 + .45 * wurf(), .022); }
  for (let i = 0; i < 90; i++) { const h = .4 + .6 * wurf(), w = wurf() * 2 * Math.PI, q = Math.sqrt(1 - h * h); lege(hin([KM[0], KM[1], 0], [q * Math.cos(w) - .3, h, q * Math.sin(w)]), wurf() < .6 ? [30, 22, 22] : ORANGE, 1.1 + 1.0 * wurf(), .6, .022); } };
const k = kueken({
  farbe, extra, kahlStirn: stirn, grund: [24, 24, 28], bauch: [.02, .02, .024], saat: 43,
  achse: [[-11.4, 14.8, 2.0, 2.6, 2.6], [-9.4, 15.0, 4.8, 5.4, 5.2], [-5.8, 15.0, 7.0, 7.6, 7.4], [-1.2, 15.0, 8.2, 8.6, 8.2], [3.4, 15.4, 7.8, 8.2, 7.8], [6.8, 18.0, 6.2, 6.6, 6.2], [8.4, 22.2, 4.4, 4.6, 4.4], [9.4, 26.0, 3.9, 3.9, 3.9]],
  kopfmitte: [10.8, 29.8], kopf: 1.42, halsdick: 1.0, flanke: { m: [-.6, 13.6, 3.0], r: [9.4, 6.0, 5.8] }, wl: 12.4,
  auge: 1.0, augenort: [7.5, 34.0], iris: [40, 24, 18],
  schnabelform: { x: 9.0, lang: 4.6, ab: 9.0, rund: .8, eck: .85, kante: [[0, 0], [.4, -.4], [1, -.9]], oben: [[0, 2.3], [.2, 1.85], [.45, 1.15], [.7, .75], [1, .3]], unten: [[0, 1.0], [.4, .7], [1, .2]], breit: [[0, 1.35], [.4, 1.05], [.75, .7], [1, .3]] },
  schnabelfarbe: ({ t }) => V.mi([214, 52, 26], [240, 232, 216], auf(.74, .86, t)), lippe: [190, 60, 30], winkel: 8.5,
  beinfarbe: [58, 62, 58], kralle: [30, 30, 28], fuss: 1.35, lauf: 1.4, zehen: [[.62, 6.0], [0, 6.8], [-.55, 5.4]], bein: { zehR: [.7, .55, .14] }, schwimmhaut: false
}, kleid);
return { name: "Blässhuhnküken", laenge_cm: 13, spannweite_cm: 15, mcm: .5057, ...k.art, glsl: k.glsl };
};
