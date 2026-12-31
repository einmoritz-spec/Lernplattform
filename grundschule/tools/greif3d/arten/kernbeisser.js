/* Kernbeißer. Gemeinsames Gerüst in _singvogel.js: gedrungen, stiernackig, riesiger Kegelschnabel, großer orangebrauner Kopf, schwarzer Zügel und Kinnlatz, graues Nackenband,
   dunkelbrauner Rücken, großes weißes Flügelfeld, blauschwarze Schwingen, kurzer Schwanz mit weißer Endbinde, blassrosa Beine */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), vogel = require("./_singvogel.js");
module.exports = kleid => {
const KOPF = [184, 108, 46], KOPF2 = [198, 122, 54], STIRN = [212, 146, 74], GRAU = [144, 140, 146], GRAU2 = [156, 152, 156], RUECK = [96, 58, 42], RUECK2 = [110, 68, 48], BRUST = [188, 146, 124], BRUST2 = [200, 160, 136], WEISS = [236, 232, 224], SCHW = [28, 23, 22], BLAU = [28, 32, 56];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .95, breit: .3, heb: .13, ...extra });
const zug = (P, x, y) => { let d = 9; for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], [c, e] = P[i], u = c - a, v = e - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v))); d = Math.min(d, Math.hypot(x - a - u * t, y - b - v * t)); } return d; };
/* x, y vom Auge aus im Kopfmaß, der Schnabelgrund liegt bei x 1.3 zwischen y .5 und -2.8 */
function kopffarbe({ x, y, z, r }) {
  y -= .45;
  const n = (r - .5) * .2, kurz = { breit: .23, heb: .08 };
  const latz = Math.hypot((x - 1.05) / 1.25, (y + 2.7) / .9) < 1 + n;
  if (latz || zug([[0, -.05], [1.3, -.45]], x, y) < .55 + n * .5 || zug([[1.55, .55], [1.25, -.5], [1.2, -2.4]], x, y) < .34 + n * .3) return feder(V.mi(SCHW, [42, 32, 30], z), { ...kurz, breit: .19 });
  const hinten = x - .42 * y + n * 2;
  if (hinten < -2.75 && y > -3.9) return hinten > -4.7 ? feder(V.mi(GRAU, GRAU2, z), { breit: .28 }) : feder(V.mi(RUECK, RUECK2, z), { breit: .32 });
  if (y < -3.6 + .12 * x + n * 2) return feder(V.mi(BRUST, BRUST2, z), { breit: .28, kehle: .5 });
  let c = V.mi(KOPF, KOPF2, z); c = V.mi(c, STIRN, auf(-1.2, 1.2, x) * auf(.2, 1.2, y)); c = V.mi(c, [160, 84, 36], auf(.6, -1.6, x) * auf(1.2, 2.2, y) * .8); c = V.mi(c, [200, 132, 74], auf(-1.8, -3.2, y) * .6);
  return feder(c, { ...kurz, breit: .26, kehle: auf(-2.4, -3.2, y) });
}
const ruecken = ({ u, z, r }) => u < 3.0 + (r - .5) ? feder(V.mi([172, 118, 68], [186, 130, 76], z), { breit: .34 }) : feder(V.mi(RUECK, RUECK2, z), { breit: .32 });
const unten = ({ u, z, r, v }) => { let c = V.mi(BRUST, BRUST2, z); c = V.mi(c, [178, 122, 90], auf(4.5, 2.5, u) * .5); c = V.mi(c, WEISS, auf(2.6, 1.6, u + (r - .5) * .8)); return feder(V.m(c, .96 + .08 * z), { franse: 1, breit: .27, heb: .17, kehle: auf(5.6, 6.6, u) }); };
const hose = ({ z }) => feder(V.mi([190, 160, 142], [174, 146, 130], z), { franse: 1, heb: .2 });
const steiss = ({ z }) => feder(V.mi(WEISS, [224, 214, 204], z), { breit: .34, heb: .1 });
const buerzel = ({ z }) => feder(V.mi([174, 112, 62], [188, 126, 70], z), { breit: .34, heb: .08 });
const borste = ({ z }) => feder(V.mi(KOPF2, STIRN, z), { breit: .2, heb: .05 });
const GLSL = vogel.fluegel({
  hand: { c: [28, 30, 46], aussen: [44, 56, 104], aussenstark: .7, innenfahne: [40, 36, 40] }, arm: { c: [30, 34, 62], aussen: [52, 66, 120], aussenstark: .85 },
  schirm: { c: [86, 54, 40], saum: [118, 78, 52], saumbreit: .2 }, handdecken: { c: [28, 24, 28] }, daumen: { c: [28, 24, 28] },
  grosse: { c: WEISS, streu: .04, nach: i => i < 3 ? { c: [172, 122, 82] } : i > 8 ? { c: [60, 44, 38] } : {} }, mittlere: { c: WEISS, streu: .03 }, kleine: { c: [92, 58, 42] }, schulter: { c: RUECK2, streu: .06 }, buerzel: { c: [180, 120, 68] }, unter: { c: [204, 194, 184] },
  schwanz: { alle: { c: [34, 28, 28], spitze: WEISS, spitzelang: .18 }, innen: { c: [152, 98, 56], spitze: WEISS, spitzelang: .18 }, 1: { c: [126, 80, 48] }, 2: { c: [96, 62, 42] }, aussen: { c: [96, 64, 46] } }, schwanzunter: { c: [128, 108, 96] }
}, { bauch: [.50, .33, .26] });
return { name: "Kernbeißer", laenge_cm: 17.5, spannweite_cm: 31, mcm: .9143,
  ...vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 5,
    kopf: 1.68, kopfmitte: [10.4, 25.2], kopfhoch: .94, kopfbreit: 1.04, kehle: 1, kopfweit: [6, 4], ringbreit: .4, aufrecht: 4, auge: 1.0, augenort: [7.8, 33.1], iris: [136, 74, 62], pupille: .58, ring: [44, 32, 30],
    achse: [[-10.4, 10.4, 2.0, 2.4, 2.3], [-8.0, 11.3, 4.2, 4.8, 4.6], [-5.0, 12.5, 6.5, 7.2, 6.9], [-1.6, 13.9, 8.3, 8.8, 8.5], [1.8, 15.7, 9.1, 9.5, 9.2], [4.9, 17.9, 9.0, 9.0, 9.1], [7.3, 20.4, 8.8, 7.9, 8.3], [9.0, 22.8, 8.0, 6.5, 7.1]], bug: [7.0, 19.2],
    sk: { HUEFTE: [.4, 11.6], KNIE: [2.3, 8.3, 3.6], FERSE: [-1.7, 5.6, 3.0], FUSS: [1.3, .5, 3.0] },
    schnabelform: { x: 9.3, lang: 4.2, hoch: 1.9, tief: 1.45, dick: 1.3, first: 1.6, kinn: 1.25, haken: .22 }, schnabelfarbe: (t, h, oben) => V.mi(V.mi(oben ? [128, 142, 162] : [150, 162, 178], [176, 164, 164], auf(.45, 0, t) * .5), [52, 58, 74], auf(.72, .98, t)), horn: [110, 120, 140], lippe: [80, 84, 98], borsten: .55,
    flbreit: 1.55, spann: 50, hand: .92, schwanz: 18.5, schwanzbreit: 1.6, stufe: -.08, beinfarbe: [190, 142, 130], lauf: .4, fuss: 1.08,
    vh: { lied: "fein", bogenflug: .8, flink: 2.0, picken_ast: .5, laufen: .3 } }, kleid),
  glsl: GLSL };
};
