/* Tannenmeise. Gerüst in _singvogel.js. Klein, großer Kopf: schwarze Kappe bis in den Nacken mit breitem weißem Nackenfleck, große weiße Wange, breiter ausgefranster Latz,
   blaugrauer Rücken, zwei weiße Flügelbinden aus Tupfen, weißlich-beige Unterseite mit warmen Flanken, kurzer gekerbter Schwanz, feiner Schnabel */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), vogel = require("./_singvogel.js");
module.exports = kleid => {
const WEISS = [236, 237, 232], S = [21, 22, 28], S2 = [32, 36, 56], GRAU = [94, 104, 112], GRAU2 = [108, 116, 120], HELL = [222, 214, 198], BEIGE = [196, 156, 112];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .95, breit: .32, heb: .14, ...extra });
const zug = (P, x, y) => { let d = 9; for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], [c, e] = P[i], u = c - a, v = e - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v))); d = Math.min(d, Math.hypot(x - a - u * t, y - b - v * t)); } return d; };
const flaeche = (P, x, y) => { let d = 9, in_ = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[j], [c, e] = P[i]; d = Math.min(d, zug([P[j], P[i]], x, y)); if ((e > y) !== (b > y) && x < a + (c - a) * (y - b) / (e - b)) in_ = !in_; } return in_ ? -d : d; };
const WANGE = [[1.95, -1.0], [1.0, -.62], [-.3, -.48], [-1.9, -.2], [-3.4, -.2], [-4.4, -1.1], [-4.2, -2.6], [-3.0, -3.45], [-1.4, -3.3], [.3, -2.7], [1.55, -1.85]];
function kopffarbe({ x, y, z, r, q }) {
  const n = (r - .5) * .26, kurz = { breit: .24, heb: .1 };
  if (flaeche(WANGE, x, y) + n < 0) return feder(V.mi(WEISS, [222, 226, 226], z * z), kurz);
  /* weißer Nackenfleck: breiter Streif hinten in der Mitte, von der Kappe bis zum Mantel */
  if (x < -3.9 + .3 * y + n * 1.5 && y < 1.2 + n && y > -2.1 && q < 1.4 + .6 * n) return feder(V.mi(WEISS, [214, 218, 214], z), kurz);
  /* Latz: unter dem Kinn breit, unten ausgefranst */
  const latz = y < -.6 && x > -2.0 + .2 * (y + 3) && y > -5.7 + 1.1 * Math.max(0, q - .5) + (r - .5) * 1.6 && q < 2.3;
  const haube = y > -1.1 || (x < -4.1 && y > -3.9 + n) || (x > -4.3 && y > -3.8 + n);
  if (haube && !(x < -5.2 + n && y < -.6) || latz) return feder(V.mi(S, S2, z * auf(.4, 2.2, y)), { ...kurz, kehle: auf(-2.2, -3.2, y), ...(latz && y < -3.6 ? { franse: 1, breit: .2 } : {}) });
  if (x < -3.0 && y > -3.2) return feder(V.mi(GRAU, GRAU2, z));
  return feder(V.mi(HELL, WEISS, auf(-1, 1, x) + z * .3), { breit: .3, kehle: .8 });
}
const ruecken = ({ u, z }) => feder(V.mi(V.mi(GRAU, GRAU2, z), [112, 112, 98], auf(3.4, 2.0, u) * .8), { breit: .3 });
const unten = ({ u, z, r, v }) => {
  let c = V.mi(HELL, [234, 231, 222], auf(3.6, 5.8, u + (r - .5))); c = V.mi(c, BEIGE, auf(-.55, .15, v) * auf(6.8, 4.8, u + (r - .5))); c = V.mi(c, [202, 180, 148], auf(2.8, 1.2, u) * .8); c = V.m(c, .95 + .1 * z);
  return feder(c, { breit: .26, franse: 1, heb: .2, kehle: auf(5.6, 6.6, u) });
};
const hose = ({ z }) => feder(V.mi([184, 164, 134], [164, 146, 120], z), { franse: 1, breit: .3, heb: .2 });
const steiss = ({ z }) => feder(V.mi([214, 196, 166], [196, 176, 146], z), { breit: .36, heb: .1 });
const buerzel = ({ z }) => feder(V.mi([134, 126, 104], [122, 116, 100], z), { breit: .36, heb: .08 });
const borste = ({ z }) => feder(V.mi([28, 28, 32], [52, 52, 60], z), { breit: .13, heb: .05 });
const GLSL = vogel.fluegel({
  hand: { c: [56, 58, 62], aussen: [120, 124, 122], aussenstark: .7, kante: [170, 170, 160], kantebreit: .18, kanteab: .35 }, arm: { c: [54, 56, 60], aussen: [116, 118, 108], aussenstark: .8 },
  schirm: { c: [70, 72, 72], saum: [150, 148, 132], saumbreit: .2, spitze: WEISS, spitzelang: .08 }, handdecken: { c: [56, 60, 68] }, daumen: { c: [50, 54, 62] },
  grosse: { c: [58, 62, 72], spitze: WEISS, spitzelang: .24 }, mittlere: { c: [62, 68, 78], spitze: WEISS, spitzelang: .28 }, kleine: { c: [92, 102, 112] }, schulter: { c: GRAU2, streu: .06 }, buerzel: { c: [128, 122, 102] }, unter: { c: [212, 206, 194] },
  schwanz: { alle: { c: [66, 68, 72], aussen: [106, 110, 114], aussenstark: .6, mitte: [48, 50, 54], mittebreit: .12 }, aussen: { c: [78, 80, 84], kante: [170, 172, 168], kantebreit: .3 } }, schwanzunter: { c: [112, 114, 118] }
}, { bauch: [.42, .38, .34], lid: [[.012, .013, .018], [.06, .06, .08]] });
return { name: "Tannenmeise", laenge_cm: 11, spannweite_cm: 19, mcm: 1.4545,
  ...vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 4,
    kopf: 1.9, kopfmitte: [9.4, 24.6], kopfhoch: 1.02, kopfbreit: 1.05, ringbreit: .32, kopfweit: [6, 4], kehle: 1, aufrecht: 8, augenort: [7.6, 32.85], feder: 1.2, lippe: [30, 30, 36], auge: 1.18, iris: [46, 28, 20], pupille: .74, ring: [24, 24, 30],
    achse: [[-9.8, 10.0, 2.0, 2.6, 2.4], [-7.7, 11.1, 4.4, 5.1, 4.8], [-4.9, 12.4, 6.8, 7.5, 7.1], [-1.7, 13.9, 8.6, 9.0, 8.7], [1.6, 15.5, 9.3, 9.6, 9.3], [4.3, 17.4, 9.1, 9.7, 9.1], [6.2, 19.7, 8.5, 8.8, 8.4], [7.7, 22.0, 7.6, 7.0, 7.2]], bug: [6.6, 18.6],
    sk: { HUEFTE: [.4, 11.6], KNIE: [2.4, 8.2, 3.6], FERSE: [-1.8, 5.6, 3.0] },
    schnabelform: { lang: 2.6, hoch: .66, tief: .46, dick: .48, first: 1.9, kinn: 1.5, haken: .05 }, horn: [32, 33, 40], spitz: [58, 60, 70], borsten: .55,
    flbreit: 1.6, spann: 42, hand: .8, schwanz: 18.5, schwanzbreit: 1.55, stufe: -.09, beinfarbe: [86, 100, 122], lauf: .34,
    vh: { lied: "meise", flink: 3, picken_ast: 1, bogenflug: .7, fluegelzucken: .5 } }, kleid),
  glsl: GLSL };
};
