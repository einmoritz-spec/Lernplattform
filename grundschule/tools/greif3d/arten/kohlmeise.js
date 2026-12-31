/* Kohlmeise. Gerüst in _singvogel.js. Schwarz glänzender Kopf mit großer weißer Wange, schwarzer Latz, der als Bauchstreif bis zu den Beinen läuft, gelbe Unterseite,
   heller Nackenfleck, moosgrüner Rücken, blaugraue Flügel mit einer weißen Binde, blaugrauer Schwanz mit weißen Kanten, blaugraue Beine. Weibchen: schmaler Bauchstreif, etwas matter */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), vogel = require("./_singvogel.js");
module.exports = kleid => {
const w = kleid === "w";
const WEISS = [238, 240, 236], S = w ? [30, 31, 36] : [22, 23, 30], S2 = w ? [38, 40, 48] : [30, 36, 58], GRUEN = [106, 118, 66], GRUEN2 = [122, 132, 76], GELB = w ? [208, 190, 76] : [218, 192, 50], GELB2 = w ? [194, 180, 92] : [204, 180, 62];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .95, breit: .32, heb: .14, ...extra });
/* halbe Breite des Bauchstreifs (Einheiten), u entlang der Achse */
const streif = u => (w ? .55 + .9 * auf(4.4, 6.2, u) : 1.5 + 1.3 * auf(2.8, 1.4, u) * auf(.2, 1.2, u) + 1.1 * auf(4.4, 6.4, u)) * auf(w ? 2.2 : .6, w ? 3.2 : 1.5, u);
/* weiße Wange als Vieleck (vom Auge aus im Kopfmaß), Abstand mit Vorzeichen: innen kleiner 0 */
const WANGE = [[1.8, -1.12], [.9, -.6], [-.4, -.45], [-2.0, -.2], [-3.2, -.55], [-3.85, -1.6], [-3.2, -2.6], [-1.5, -2.95], [.2, -2.4], [1.4, -1.7]];
const flaeche = (P, x, y) => { let d = 9, in_ = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[j], [c, e] = P[i], u = c - a, v = e - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v))); d = Math.min(d, Math.hypot(x - a - u * t, y - b - v * t)); if ((e > y) !== (b > y) && x < a + u * (y - b) / v) in_ = !in_; } return in_ ? -d : d; };
function kopffarbe({ x, y, z, r, q }) {
  const n = (r - .5) * .22, kurz = { breit: .24, heb: .1 };
  if (flaeche(WANGE, x, y) + n < 0) return feder(V.mi(WEISS, [224, 228, 226], z * z), kurz);
  /* heller Nackenfleck, darunter beginnt der grüne Rücken */
  if (x < -4.0 + n * 2 && y > -.8 && y < 1.0 && q < 1.2) return feder(V.mi([206, 214, 168], [172, 184, 110], z), { breit: .3 });
  if (x < -4.5 + n * 2 && y < 1.6 && y > -3.4) return feder(V.mi(GRUEN, GRUEN2, z));
  /* Brust: seitlich gelb, in der Mitte der breite Latz */
  if (y < -3.15 - .25 * Math.max(0, -x - 1.5) + n) { const b = (w ? 1.5 : 2.5) + .8 * auf(-4.6, -3.4, y); if (q * 1.78 > b + n * 2 || x < -2.6) return feder(V.mi(GELB, GELB2, z), { breit: .3, kehle: .8 }); }
  return feder(V.mi(S, S2, z * auf(.4, 2.2, y)), { ...kurz, kehle: auf(-2.2, -3.2, y) });
}
const ruecken = ({ u, z, r }) => feder(V.mi(V.mi(GRUEN, GRUEN2, z), [168, 178, 112], auf(6.8, 7.6, u + (r - .5)) * .3), { breit: .3 });
const unten = ({ u, z, r, v, p }) => {
  let c = V.mi(GELB2, GELB, auf(2.4, 5.0, u + (r - .5))); c = V.mi(c, [210, 208, 184], auf(2.6, .9, u) * .8); c = V.mi(c, [158, 156, 92], auf(-.45, .15, v) * auf(6.6, 4.4, u) * .65); c = V.m(c, .95 + .1 * z);
  const b = streif(u); if (v < -.5 && b > .05 && Math.abs(p[2]) < b + (r - .5) * .8) c = V.mi(S, S2, z * .4);
  return feder(c, { breit: .26, franse: 1, heb: .2, kehle: auf(5.6, 6.6, u) });
};
const hose = ({ z }) => feder(V.mi([204, 200, 162], [180, 176, 140], z), { franse: 1, breit: .3, heb: .2 });
const steiss = ({ z }) => feder(V.mi([232, 232, 224], [212, 214, 196], z), { breit: .36, heb: .1 });
const buerzel = ({ z }) => feder(V.mi([112, 132, 128], [120, 136, 118], z), { breit: .36, heb: .08 });
const borste = ({ z }) => feder(V.mi([28, 28, 32], [58, 58, 66], z), { breit: .13, heb: .05 });
const GLSL = vogel.fluegel({
  hand: { c: [48, 54, 64], aussen: [116, 134, 154], aussenstark: .85, kante: [186, 196, 204], kantebreit: .2, kanteab: .35 }, arm: { c: [46, 52, 64], aussen: [106, 126, 150], aussenstark: .9 },
  schirm: { c: [56, 62, 66], saum: [196, 202, 184], saumbreit: .22 }, handdecken: { c: [62, 76, 100] }, daumen: { c: [56, 68, 90] },
  grosse: { c: [58, 70, 90], aussen: [88, 108, 136], spitze: WEISS, spitzelang: .27 }, mittlere: { c: [80, 98, 124] }, kleine: { c: [96, 112, 126] }, schulter: { c: GRUEN2, streu: .06 }, buerzel: { c: [112, 132, 126] }, unter: { c: [212, 212, 204] },
  schwanz: { alle: { c: [62, 76, 96], aussen: [96, 118, 144], aussenstark: .7, mitte: [44, 52, 68], mittebreit: .12 }, 4: { spitze: WEISS, spitzelang: .08 }, aussen: { c: [80, 90, 104], aussen: WEISS, aussenstark: .95, spitze: WEISS, spitzelang: .22 } }, schwanzunter: { c: [88, 96, 108] }
}, { bauch: [.42, .38, .20], lid: [[.012, .013, .018], [.06, .06, .08]] });
return { name: "Kohlmeise", laenge_cm: 14, spannweite_cm: 24, mcm: 1.1429,
  ...vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 3,
    kopf: 1.68, kopfmitte: [11.5, 24.4], kopfhoch: 1.04, aufrecht: 7, augenort: [7.75, 33.1], feder: 1.2, lippe: [30, 30, 36], auge: 1.12, iris: [46, 28, 20], pupille: .72, ring: [22, 22, 28],
    achse: [[-10.8, 10.1, 1.9, 2.5, 2.3], [-8.4, 11.2, 4.2, 4.9, 4.6], [-5.3, 12.4, 6.6, 7.3, 6.9], [-1.8, 13.8, 8.3, 8.8, 8.4], [1.8, 15.4, 9.0, 9.3, 9.0], [4.9, 17.3, 8.6, 8.9, 8.7], [7.5, 19.5, 7.5, 7.8, 7.8], [9.7, 21.8, 6.3, 6.6, 6.6]], bug: [7.0, 18.4],
    sk: { HUEFTE: [.4, 11.5], KNIE: [2.4, 8.1, 3.5], FERSE: [-1.8, 5.5, 2.9] },
    schnabelform: { lang: 2.85, hoch: .74, tief: .56, dick: .58, first: 1.9, kinn: 1.5, haken: .08 }, horn: [32, 33, 40], spitz: [62, 66, 76], borsten: .55,
    flbreit: 1.52, spann: 45, hand: .84, schwanz: 23, schwanzbreit: 1.5, stufe: .0, beinfarbe: [92, 106, 130], lauf: .35,
    vh: { lied: "meise", flink: 3, picken_ast: 1, bogenflug: .7, fluegelzucken: .5 } }, kleid),
  glsl: GLSL };
};
