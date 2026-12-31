/* Gimpel. Gemeinsames Gerüst in _singvogel.js: rund und halslos, großer Kopf mit glänzend schwarzer Kappe bis unters Auge und ums Kinn, kurzer dicker schwarzer Schnabel, grauer Mantel,
   schwarze Flügel mit breiter heller Binde, weißer Bürzel und Steiß, schwarzer Schwanz. Männchen leuchtend rot an Wange und Unterseite, Weibchen graubraun */
"use strict";
const { mi, auf, V, tafel } = require("../rechnen.js"), vogel = require("./_singvogel.js");
module.exports = kleid => {
const w = kleid === "w", WEISS = [236, 235, 232], SCHW = [28, 27, 34], SCHW2 = [44, 44, 58];
const ROT = w ? [156, 122, 104] : [224, 92, 70], ROT2 = w ? [168, 134, 114] : [234, 108, 80], GRAU = w ? [146, 140, 140] : [134, 141, 156], GRAU2 = w ? [156, 150, 150] : [148, 155, 170], RUECK = w ? [130, 112, 98] : GRAU, RUECK2 = w ? [142, 124, 108] : GRAU2;
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .95, breit: .3, heb: .13, ...extra });
/* x, y vom Auge aus im Kopfmaß. Unterkante der Kappe von hinten nach vorn: steigt zum Nacken, unter dem Auge knapp, am Kinn tief */
const KANTE = [[-9, 3.2], [-4.2, 1.9], [-2.4, .55], [-1.0, -.65], [.2, -1.05], [.9, -2.1], [1.5, -2.75], [9, -2.9]];
function kopffarbe({ x, y, z, r }) {
  y -= .3;
  const n = (r - .5) * .22, kurz = { breit: .23, heb: .08 };
  if (y > tafel(KANTE, x) + n) return feder(V.mi(SCHW, SCHW2, z * z), { ...kurz, breit: .2 });
  if (x + .35 * y < -2.7 + n * 3 && y > -2.6 + .2 * (x + 3)) return feder(V.mi(GRAU, GRAU2, z), { breit: .28 });
  return feder(V.mi(ROT, ROT2, z), { ...kurz, breit: .26, kehle: auf(-2.4, -3.2, y) });
}
const ruecken = ({ u, z, r }) => u < 2.7 + (r - .5) ? feder(V.mi(WEISS, [222, 222, 222], z), { breit: .34 }) : feder(V.mi(RUECK, RUECK2, z), { breit: .3 });
const unten = ({ u, z, r, v }) => { let c = V.mi(ROT, ROT2, z); c = V.mi(c, WEISS, auf(3.2, 2.3, u + (r - .5) * .9 + .3 * v)); return feder(V.m(c, .96 + .08 * z), { franse: 1, breit: .27, heb: .17, kehle: auf(5.6, 6.6, u) }); };
const hose = ({ z }) => feder(V.mi([214, 204, 198], [196, 184, 180], z), { franse: 1, heb: .2 });
const steiss = ({ z }) => feder(V.mi(WEISS, [220, 220, 220], z), { breit: .34, heb: .1 });
const buerzel = ({ z }) => feder(V.mi(WEISS, [226, 226, 228], z), { breit: .34, heb: .08 });
const borste = ({ z }) => feder(V.mi(SCHW, SCHW2, z), { breit: .13, heb: .05 });
const BINDE = w ? [204, 198, 192] : [220, 222, 228];
const GLSL = vogel.fluegel({
  hand: { c: [30, 29, 36], kante: [70, 74, 96], kantebreit: .2 }, arm: { c: [28, 28, 40], aussen: [46, 52, 86], aussenstark: .8 },
  schirm: { c: [32, 32, 46], aussen: [50, 54, 84], aussenstark: .6, nach: i => i === 12 ? { c: w ? [122, 104, 94] : GRAU, aussen: w ? [140, 112, 96] : [170, 110, 100] } : {} }, handdecken: { c: SCHW }, daumen: { c: w ? [134, 120, 110] : GRAU2 },
  grosse: { c: BINDE, streu: .02, nach: i => i > 8 ? { c: [30, 29, 40] } : {} }, mittlere: { c: GRAU }, kleine: { c: w ? [134, 120, 110] : GRAU2 }, schulter: { c: RUECK2, streu: .05 }, buerzel: { c: WEISS }, unter: { c: [212, 210, 208] },
  schwanz: { alle: { c: [30, 30, 40], aussen: [42, 46, 74], aussenstark: .6 } }, schwanzunter: { c: [50, 50, 60] }
}, { bauch: w ? [.40, .33, .28] : [.55, .20, .13] });
return { name: "Gimpel", laenge_cm: 16, spannweite_cm: 25, mcm: 1.0,
  ...vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: w ? 4 : 3,
    kopf: 1.6, kopfmitte: [9.9, 24.3], kopfhoch: .9, kopfbreit: 1.04, kehle: 1, kopfweit: [6, 4], ringbreit: .4, aufrecht: 4, auge: 1.0, augenort: [7.85, 32.95], iris: [38, 26, 20], pupille: .75, ring: [74, 66, 72],
    achse: [[-10.4, 10.0, 1.9, 2.4, 2.2], [-8.0, 11.0, 4.2, 5.0, 4.7], [-5.0, 12.2, 6.6, 7.4, 7.0], [-1.6, 13.5, 8.4, 9.0, 8.6], [1.8, 15.1, 9.1, 9.6, 9.2], [4.8, 17.1, 8.8, 9.0, 8.9], [7.0, 19.4, 8.3, 7.9, 7.9], [8.6, 21.8, 7.4, 6.4, 6.7]], bug: [6.8, 18.4],
    sk: { HUEFTE: [.4, 11.4], KNIE: [2.3, 8.1, 3.4], FERSE: [-1.8, 5.5, 2.8], FUSS: [1.2, .5, 2.8] },
    schnabelform: { lang: 2.75, hoch: 1.65, tief: 1.35, dick: 1.35, first: 1.7, kinn: 1.3, haken: .5 }, horn: [44, 42, 48], spitz: [30, 29, 34], lippe: [62, 54, 56], borsten: .65,
    flbreit: 1.55, spann: 45, hand: .86, schwanz: 21.5, schwanzbreit: 1.65, stufe: -.08, beinfarbe: [96, 72, 66], lauf: .34,
    vh: { lied: "fein", bogenflug: .8, flink: 2.1, picken_ast: .6 } }, kleid),
  glsl: GLSL };
};
