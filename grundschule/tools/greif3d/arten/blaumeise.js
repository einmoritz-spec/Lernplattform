/* Blaumeise. Gemeinsames Gerüst in _singvogel.js: rundlich mit großem Kopf, leuchtend blaue Kappe mit weißem Ring, weiße Wange, dunkelblauer Augenstreif, Nackenband und Kinnlatz,
   gelbe Unterseite mit feinem dunklem Bauchstrich, moosgrüner Rücken, blaue Flügel mit weißer Binde, blauer Schwanz, winziger kräftiger Schnabel, blaugraue Beine */
"use strict";
const { mi, auf, V, rausch } = require("../rechnen.js"), vogel = require("./_singvogel.js");
module.exports = kleid => {
const WEISS = [238, 241, 240], KAPPE = [44, 84, 144], KAPPE2 = [66, 108, 164], NAVY = [27, 33, 56], GRUEN = [96, 108, 74], GRUEN2 = [110, 122, 86], GELB = [204, 182, 54], GELB2 = [184, 170, 80], BLASS = [204, 196, 144];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .95, breit: .34, heb: .14, ...extra });
/* Abstand zu einem Linienzug */
const zug = (P, x, y) => { let d = 9; for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], [c, e] = P[i], u = c - a, v = e - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v))); d = Math.min(d, Math.hypot(x - a - u * t, y - b - v * t)); } return d; };
/* x, y vom Auge aus im Kopfmaß (Kopf rund 7 lang), q Abstand von der Mitte */
function kopffarbe({ x, y, z, r, q }) {
  const n = (r - .5) * .16, kurz = { breit: .24, heb: .1, franse: .6 };
  const kappe = y > 1.15 + .30 * Math.max(0, .9 - x) + .25 * auf(1.0, 2.2, x) + n && x > -3.0 && q < 2.75;
  if (kappe) return feder(V.mi(KAPPE, KAPPE2, z), { ...kurz, heb: .28, breit: .22 });
  if (zug([[2.3, -.72], [1.1, -.22], [0, .05], [-1.6, .30], [-3.8, .75]], x, y) < .30 + .1 * auf(-1, -3, x) + n * .5) return feder(V.mi(NAVY, [22, 30, 54], z), kurz);
  /* Nackenband, das als Kragen nach vorn zum Kinnlatz läuft */
  const wange = Math.hypot((x + .45) / 3.3, (y + 1.15) / 1.75) + n * .3;
  if (y < .4 && wange < 1 && !(q < 1.15 + .55 * auf(-1.4, -2.8, y) && y < -.75 && x > .8)) return feder(V.mi(WEISS, [222, 228, 230], z * z), kurz);
  if (x > -3.1 && y > 0 && x < 2.8) return feder(V.mi(WEISS, [224, 230, 234], z * z), kurz);
  if (x < -3.0 && y > .2 && x > -5.0 + .2 * y) return feder(V.mi(NAVY, [38, 48, 80], z), { breit: .28 });
  if (y > -3.35 + .10 * x - .95 * auf(2.2, .8, q) * auf(-.5, 1, x) && (wange < 1.42 || q < 2.2 && x > 0)) return feder(V.mi(NAVY, [34, 44, 74], z), { breit: .28, kehle: auf(-2.2, -3, y) });
  if (x > -1.8 + (r - .5)) return feder(V.mi(GELB, [214, 188, 64], z), { breit: .32, kehle: .8 });
  if (y > .4 && z > .35) return feder([150, 164, 158], { breit: .32 });
  return feder(V.mi(GRUEN, GRUEN2, z));
}
const ruecken = ({ u, z, r }) => feder(V.mi(V.mi(GRUEN, GRUEN2, z), [176, 190, 196], auf(5.9, 6.7, u + (r - .5) * .5) * .75));
const unten = ({ u, z, r, v, p }) => {
  let c = V.mi(GELB2, GELB, auf(2.4, 5.4, u + (r - .5))); c = V.mi(c, BLASS, auf(3.0, 1.4, u) * .75); c = V.mi(c, [158, 154, 78], auf(-.35, .2, v) * auf(6, 4, u) * .5); c = V.m(c, .95 + .1 * z);
  if (v < -.8 && Math.abs(p[2]) < .75 * auf(1.6, 2.6, u) * auf(5.2, 4.0, u) && z < .85) c = [52, 60, 84];
  return feder(c, { breit: .26, franse: 1, heb: .2, kehle: auf(5.6, 6.6, u) });
};
const hose = ({ z }) => feder(V.mi([214, 208, 150], [196, 192, 140], z), { franse: 1, breit: .3, heb: .2 });
const steiss = ({ z }) => feder(V.mi([224, 218, 160], [214, 206, 130], z), { breit: .36, heb: .1 });
const buerzel = ({ z }) => feder(V.mi([112, 126, 90], [104, 122, 96], z), { breit: .36, heb: .08 });
const borste = ({ z }) => feder(V.mi([200, 206, 208], [120, 128, 140], z), { breit: .13, heb: .05 });
const GLSL = vogel.fluegel({
  hand: { c: [46, 52, 66], aussen: [78, 112, 146], aussenstark: .85, kante: [160, 178, 192], kantebreit: .22, kanteab: .3 }, arm: { c: [42, 52, 72], aussen: [52, 92, 138], aussenstark: .95, spitze: WEISS, spitzelang: .03 },
  schirm: { c: [52, 70, 94], saum: [98, 124, 148], saumbreit: .16, spitze: WEISS, spitzelang: .10 }, handdecken: { c: [32, 56, 94] }, daumen: { c: [32, 54, 90] },
  grosse: { c: [38, 66, 108], spitze: WEISS, spitzelang: .17 }, mittlere: { c: [46, 82, 130] }, kleine: { c: [54, 90, 136] }, schulter: { c: GRUEN2, streu: .06 }, buerzel: { c: [104, 122, 100] }, unter: { c: [214, 214, 200] },
  schwanz: { alle: { c: [48, 82, 128], aussen: [64, 102, 146], aussenstark: .6, mitte: [36, 58, 92], mittebreit: .12 }, aussen: { c: [56, 80, 114], kante: [214, 222, 228], kantebreit: .5 } }, schwanzunter: { c: [128, 144, 160] }
}, { bauch: [.42, .38, .20], lid: [[.012, .015, .028], [.10, .12, .16]] });
return { name: "Blaumeise", laenge_cm: 11.5, spannweite_cm: 19, mcm: 1.3913,
  ...vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 1,
    kopf: 1.86, kopfmitte: [9.3, 24.5], kopfhoch: 1.06, kopfbreit: 1.03, ringbreit: .32, kopfweit: [6, 4], kehle: 1, aufrecht: 9, augenort: [7.6, 32.85], feder: 1.2, lippe: [34, 38, 54], auge: 1.2, iris: [44, 28, 20], pupille: .72, ring: [30, 36, 58],
    achse: [[-10.6, 10.0, 2.0, 2.6, 2.4], [-8.2, 11.2, 4.4, 5.2, 4.9], [-5.2, 12.5, 7.0, 7.7, 7.3], [-1.8, 13.9, 8.8, 9.2, 8.9], [1.6, 15.5, 9.5, 9.8, 9.5], [4.4, 17.4, 9.2, 9.9, 9.2], [6.3, 19.6, 8.4, 8.8, 8.3], [7.6, 21.9, 7.5, 6.9, 7.1]], bug: [6.6, 18.6],
    sk: { HUEFTE: [.4, 11.6], KNIE: [2.4, 8.2, 3.6], FERSE: [-1.8, 5.6, 3.0] },
    schnabelform: { lang: 2.75, hoch: .76, tief: .56, dick: .56, first: 1.9, kinn: 1.5, haken: .06 }, horn: [52, 54, 62], spitz: [84, 88, 98], borsten: .55,
    flbreit: 1.62, spann: 44, hand: .82, schwanz: 21, schwanzbreit: 1.5, stufe: -.03, beinfarbe: [84, 98, 122], lauf: .34,
    vh: { lied: "meise", flink: 3, picken_ast: 1, bogenflug: .7, fluegelzucken: .5 } }, kleid),
  glsl: GLSL };
};
