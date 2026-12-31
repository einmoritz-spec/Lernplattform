/* Rothalstaucher. Gedrungener als der Haubentaucher, kürzerer und dickerer Hals, großer Kopf, kräftiger Dolchschnabel mit gelbem Grund, dunkles Auge.
   Kleider: "" Prachtkleid (schwarze Kappe bis ans Auge, hellgraue Wange mit weißem Rand, rotbrauner Hals und Brust), "winter" (graubrauner Hals, verwaschen helle Wange) */
"use strict";
const { auf, V } = require("../rechnen.js"), taucher = require("./_taucher.js"), { bueschel } = taucher;
module.exports = kleid => {
const w = kleid === "winter";
const SCHWARZ = [20, 18, 18], WEISS = [234, 232, 226], GRAU = w ? [160, 156, 150] : [156, 156, 154];
const ROT = w ? [118, 100, 88] : [132, 48, 26], ROTD = w ? [92, 78, 70] : [92, 32, 20];
const RUE = w ? [74, 68, 64] : [44, 38, 34], HINT = w ? [62, 56, 52] : [34, 28, 26], FL = w ? [146, 136, 126] : [76, 66, 58];
function farbe({ teil, p, x, y, u, v, z, r }) {
  if (teil === "kopf" || teil === "hals" && p[1] > 26.4) {
    const g = (r - .5) * .25, kappe = y - .1 - .02 * x + g;
    if (kappe > 0 || x > 0 && y > -.35 - .12 * x + g) return { c: V.mi(SCHWARZ, [40, 34, 32], z), typ: 0, franse: .6, breit: .2, heb: .06 };
    /* Wange: unten begrenzt von einer Linie, die nach hinten oben läuft */
    const unten = y + 2.55 + .30 * Math.min(0, x + 1.5) - .12 * Math.max(0, x) + g;
    if (unten > 0 && x > -4.3 - .25 * y) return { c: V.mi((kappe > -.45 || unten < .4 || x < -3.6 - .25 * y) && !w ? WEISS : GRAU, w ? [138, 130, 122] : [214, 212, 206], w ? z : z * .3), typ: 0, franse: .45, breit: .22, heb: .05 };
    if (x < -3.6 && y > -1.5) return { c: V.mi(HINT, SCHWARZ, z), typ: 0, franse: .7, breit: .2, heb: .08 };
  }
  if (teil === "kopf" || teil === "hals") {
    if (v > .55 + (r - .5) * .2) return { c: V.mi(HINT, ROTD, z * .5 + auf(19, 24, p[1]) * .3), typ: 0, franse: .7, breit: .2, heb: .07 };
    return { c: V.mi(ROT, ROTD, z * .7 + auf(.2, .55, v) * .5), typ: 0, franse: .7, breit: .24, heb: .07 };
  }
  if (teil === "steiss") return { c: V.mi([206, 198, 186], [160, 148, 136], z), typ: 0, franse: .95, breit: .2, heb: .25 };
  if (teil === "buerzel") return { c: V.mi(HINT, RUE, z), typ: 0, franse: .95, breit: .2, heb: .22 };
  if (teil === "ruecken" && u > 1.2 && u < 5) return { c: V.mi(RUE, HINT, z), rand: [96, 86, 76], randb: .1, typ: 0, franse: .6, breit: .34, heb: .08 };
  const brust = auf(4.3, 5.5, u + (r - .5) * .7 - .3 * Math.max(0, v)), bauch = auf(-.45, -.75, v);
  let c = V.mi(FL, HINT, Math.min(1, auf(-.2, .35, v) * .9 + auf(.35, .8, r) * .5)); c = V.mi(c, [186, 178, 166], auf(.75, 1, z) * .45);
  c = V.mi(c, V.mi(ROT, ROTD, z * .8), brust); c = V.mi(c, [200, 194, 184], bauch);
  return { c, typ: 0, franse: .85, breit: .26, heb: .13 };
}
const zusatz = a => { const l = []; if (!w) for (let i = 0; i < 9; i++) { const f = i / 8; l.push([5.6 - 2.2 * f, 34.95 - .5 * f * f, .7 + .4 * (i % 3) / 2, -.7 - .3 * f, .7 - .35 * f, .2, 1.0, [20, 18, 18], { breit: .55 }]); } return bueschel(l)(a); };
const schnabelfarbe = ({ t, h }) => { const first = auf(.55, .85, h), spitze = auf(.6, .82, t); return V.mi(w ? [196, 160, 80] : [234, 190, 40], [34, 30, 28], Math.max(first * auf(.02, .25, t), spitze)); };
return taucher({
  name: "Rothalstaucher", laenge_cm: 44, spannweite_cm: 80, mcm: .2895, spann: 47, saat: 12,
  achse: [[-18, 14.4, 1.6, 2.2, 2.4], [-15, 14.0, 3.8, 4.0, 4.8], [-10, 13.4, 6.0, 5.6, 6.8], [-4, 13.2, 7.0, 6.4, 7.8], [2, 13.6, 6.8, 6.6, 7.7], [7.4, 15.2, 5.6, 6.2, 6.2], [10.6, 18.8, 3.2, 3.8, 3.5], [10.4, 22.6, 2.45, 2.45, 2.5]],
  km: [12.0, 28.3], kk: 1.14, halsdick: .95, schaedel: { hoch: .25, dick: 1.04 }, iris: [86, 34, 18], pupille: .6, auge: .5,
  schnabel: { x: 9.0, lang: 6.6, ab: 10.0, rund: .96, eck: .88, kante: [[0, .05], [.5, -.12], [1, -.38]], oben: [[0, 1.75], [.18, 1.3], [.45, .86], [.75, .5], [1, .1]], unten: [[0, 1.2], [.3, .82], [.65, .46], [1, .08]], breit: [[0, 1.15], [.25, .76], [.55, .46], [.85, .24], [1, .08]] },
  schnabelfarbe, farbe, zusatz,
  fluegel: { hand: [50, 42, 38], deck: w ? [78, 70, 64] : [46, 40, 36], ruecken: RUE, rand: [92, 80, 70], spiegel: [232, 230, 222], schwanz: [56, 48, 42] }
}, kleid);
};
