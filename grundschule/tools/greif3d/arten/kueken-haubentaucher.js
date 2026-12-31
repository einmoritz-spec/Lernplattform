/* Haubentaucherküken: graue Dunen am Rumpf, weißer Kopf und Hals mit schwarzen Streifen, nackter rötlicher Fleck vor dem Auge und auf der Stirn, spitzer rosagrauer Schnabel */
"use strict";
const { auf, V } = require("../rechnen.js"), kueken = require("./_kueken.js");
module.exports = kleid => {
const WEISS = [232, 228, 216], SCHWARZ = [34, 30, 28], GRAU = [128, 122, 112], DUNKEL = [86, 79, 70], HAUT = [180, 100, 90];
const band = (v, m, b) => Math.abs(v - m) < b;
function farbe({ p, x, y, kopf, r }) {
  const w = (r - .5) * .3;
  if (kopf && p[1] > 27) {
    if (Math.hypot((x - 2.0) / 1.0, (y - .15) / .5) < 1 || x > .4 && x < 1.6 && y > 2.0) return HAUT;
    const k = y + w - .06 * x + .22 * Math.sin(x * 1.5 + p[2]); /* Kopfstreifen längs */
    if (k > 2.55 || band(k, 1.45, .32) && x < 2.5 || band(k, -.05, .36) && x < .4 || band(k, -1.55, .28) && x < -.6) return SCHWARZ;
    return WEISS;
  }
  if (p[0] > 3.5 - .2 * (p[1] - 18) && p[1] > 17.5) { /* Hals: senkrechte Streifen rings um den Hals */
    const a = Math.atan2(Math.abs(p[2]), p[0] - 9.2 - .1 * (p[1] - 24)) + w * .5;
    if (p[1] > 20 && (band(a, 1.35, .16) || band(a, 2.25, .2) || a > 2.9)) return SCHWARZ;
    return WEISS;
  }
  if (p[1] < 13.2 + 2.2 * auf(-2, 6, p[0])) return V.mi([206, 202, 190], WEISS, r);
  const rueck = p[1] > 18.2 + 1.5 * w;
  if (rueck) { const a = Math.atan2(p[2], p[1] - 14) * 3.2 + w; return Math.abs(a - Math.floor(a) - .5) < .17 ? [70, 62, 54] : DUNKEL; }
  return r > .6 ? [150, 143, 132] : GRAU;
}
const k = kueken({
  farbe, grund: [112, 104, 90], bauch: [.5, .48, .42], saat: 47, stirnAb: 32.9, stirnZ: .9,
  achse: [[-12.6, 14.2, 1.8, 2.4, 2.6], [-10.4, 14.4, 4.2, 5.0, 5.4], [-6.4, 14.4, 6.2, 7.0, 7.6], [-1.4, 14.5, 7.2, 7.8, 8.4], [3.4, 15.0, 7.0, 7.4, 7.8], [6.8, 17.6, 5.4, 5.8, 5.6], [8.6, 22.6, 3.5, 3.6, 3.4], [9.4, 27.6, 3.0, 3.0, 3.0]],
  kopfmitte: [10.8, 32.0], kopf: 1.28, halsdick: .95, flanke: { m: [-.8, 13.2, 3.0], r: [9.8, 5.4, 5.8] }, wl: 12.6,
  auge: .85, augenort: [7.6, 34.0], iris: [160, 112, 40], pupille: .62,
  schnabelform: { x: 9.0, lang: 6.6, ab: 9.0, rund: .92, eck: .9, kante: [[0, 0], [.4, -.4], [1, -.9]], oben: [[0, 2.2], [.15, 1.7], [.4, .85], [.7, .55], [1, .22]], unten: [[0, .95], [.3, .62], [.7, .36], [1, .18]], breit: [[0, 1.25], [.3, .85], [.65, .5], [1, .18]] },
  schnabelfarbe: ({ t, h, oben }) => V.mi([196, 132, 118], [70, 58, 54], Math.max(oben ? auf(.6, .9, h) * .9 : 0, auf(.8, .95, t))), lippe: [150, 90, 80], winkel: 8.5,
  beinfarbe: [92, 96, 90], kralle: [50, 48, 44], fuss: 1.1, lauf: 1.3
}, kleid);
return { name: "Haubentaucherküken", laenge_cm: 14, spannweite_cm: 16, mcm: .5493, ...k.art, glsl: k.glsl };
};
