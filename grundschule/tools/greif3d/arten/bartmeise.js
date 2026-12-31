/* Bartmeise. Gemeinsames Gerüst in _singvogel.js: zimtbraun mit sehr langem, gestuftem Schwanz. Männchen mit blaugrauem Kopf, breitem schwarzem Bartstreif vom Zügel abwärts, weißer Kehle,
   grauweißer Brust und schwarzen Unterschwanzdecken; Weibchen mit warmbraunem Kopf ohne Bart, gestricheltem Rücken. Kleiner orangegelber Schnabel, orangegelbe Iris, schwarze Beine,
   schwarze Flügel mit weißem und cremefarbenem Längsband. bezug_cm: 54 Einheiten sind 12,4 cm, damit der Rumpf meisenrund bleibt und der Schwanz herausragt */
"use strict";
const { mi, auf, V, rausch } = require("../rechnen.js"), vogel = require("./_singvogel.js");
module.exports = kleid => {
const w = kleid === "w";
const ZIMT = [188, 124, 66], ZIMT2 = [202, 142, 80], SCHW = [26, 24, 26], WEISS = [238, 236, 232], CREME = [236, 222, 194];
const KOPF = w ? [172, 136, 102] : [142, 154, 174], KOPF2 = w ? [186, 150, 114] : [158, 170, 188], BRUST = w ? [222, 204, 178] : [218, 208, 206], FLANKE = w ? [208, 156, 100] : [206, 140, 80];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .95, breit: .28, heb: .14, ...extra });
/* Abstand zum Linienzug mit Breite [x, y, halbe Breite], negativ = darin */
const zug = (P, x, y) => { let d = 9; for (let i = 1; i < P.length; i++) { const [a, b, r] = P[i - 1], [c, e, s] = P[i], u = c - a, v = e - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v))); d = Math.min(d, Math.hypot(x - a - u * t, y - b - v * t) - (r + (s - r) * t)); } return d; };
const BART = [[1.9, -.15, .2], [.95, -.3, .55], [.6, -1.1, .72], [.25, -2.1, .55], [-.15, -3.0, .3], [-.45, -3.7, .03]];
/* x, y vom Auge aus im Kopfmaß */
function kopffarbe({ x, y, z, r }) {
  const n = (r - .5) * .35, kurz = { breit: .22, heb: .1 };
  if (!w && zug(BART, x, y) + n * .5 < 0) return feder(V.mi(SCHW, [42, 38, 42], z * z), { ...kurz, heb: .2, breit: .25 });
  /* Weibchen: dunkler Zügelfleck */
  if (w && Math.hypot((x - 1.0) / 1.2, (y + .05) / .42) + n < 1) return feder(V.mi([112, 90, 70], [130, 104, 80], z), kurz);
  const kehle = y < -1.15 + n + (x < 0 ? .55 * x : 0) && x > -2.4 + n;
  if (kehle) return feder(V.mi(w ? [232, 222, 204] : WEISS, BRUST, auf(-2.6, -4.2, y + n)), { ...kurz, breit: .24, kehle: auf(-2.2, -3, y) });
  let c = V.mi(KOPF, KOPF2, z);
  if (!w) c = V.mi(c, [206, 208, 214], auf(-.2, -2.2, y + n) * auf(-3, -1, x));
  c = V.mi(c, ZIMT, auf(-3.6, -5.0, x + n * 2 - .3 * y));
  return feder(c, kurz);
}
const ruecken = ({ u, z, r, p }) => {
  let c = V.mi(ZIMT, ZIMT2, z); c = V.mi(c, w ? KOPF : [168, 130, 100], auf(6.2, 7.4, u + (r - .5)));
  if (w && u > 2.4 && u < 6 && Math.abs(p[2]) < 3.4 && rausch(p[0] * .35, p[1] * .35, p[2] * 1.3) > .58) c = [72, 52, 40];
  return feder(c, { breit: .32 });
};
const unten = ({ u, z, r, v }) => {
  let c = V.mi(BRUST, FLANKE, Math.max(auf(4.8, 2.8, u + 1.3 * (r - .5) + 1.4 * v), auf(-.35, .2, v))); c = V.mi(c, [226, 208, 184], auf(-.5, -.9, v) * auf(5, 3, u) * .7);
  if (!w) c = V.mi(c, [222, 188, 186], .45 * auf(3.2, 4.8, u) * auf(6.4, 5.2, u));
  return feder(V.m(c, .96 + .08 * z), { franse: 1, breit: .26, heb: .2, kehle: auf(5.6, 6.6, u) });
};
const hose = ({ z }) => feder(V.mi([206, 154, 104], [190, 136, 90], z), { franse: 1, heb: .2 });
const steiss = ({ z }) => feder(w ? V.mi([218, 184, 142], [204, 166, 122], z) : V.mi(SCHW, [42, 38, 40], z), { breit: .34, heb: .1 });
const buerzel = ({ z }) => feder(V.mi(ZIMT, ZIMT2, z), { breit: .34, heb: .08 });
const borste = ({ z }) => feder(V.mi(KOPF, KOPF2, z), { breit: .12, heb: .05 });
const DK = [40, 32, 28], CR = { saum: CREME, saumbreit: .34 };
const GLSL = vogel.fluegel({
  hand: { c: [58, 46, 40], aussen: [232, 226, 214], aussenstark: .85, aussenbis: .8 }, arm: { c: [42, 32, 30], aussen: [194, 130, 68], aussenstark: .9 },
  schirm: { c: SCHW, aussen: ZIMT2, aussenstark: .7, saum: CREME, saumbreit: .36 }, handdecken: { c: DK }, daumen: { c: DK }, grosse: { c: DK, aussen: [196, 134, 72], aussenstark: .8 }, mittlere: { c: [170, 112, 60] }, kleine: { c: [190, 128, 70] },
  schulter: { c: ZIMT, streu: .07 }, buerzel: { c: ZIMT }, unter: { c: [228, 212, 188] },
  schwanz: { alle: { c: [184, 116, 58], aussen: [196, 130, 68], aussenstark: .5 }, 3: { c: [180, 114, 60], spitze: CREME, spitzelang: .1 }, 4: { c: [110, 76, 52], aussen: [224, 212, 188], aussenstark: .85, spitze: WEISS, spitzelang: .2 }, aussen: { c: w ? [130, 96, 70] : [46, 38, 36], aussen: [232, 224, 210], aussenstark: .9, spitze: WEISS, spitzelang: .3 } },
  schwanzunter: { c: w ? [170, 116, 70] : [92, 64, 44] }
}, { bauch: [.45, .34, .22] });
const art = vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: w ? 5 : 4,
    kopf: 1.66, kopfmitte: [9.8, 24.4], kopfhoch: 1.0, kopfbreit: 1.05, kehle: .8, kopfweit: [6, 4], winkel: 9.5, aufrecht: 9, augenort: [7.85, 33.05], auge: 1.05, ringbreit: .34, iris: w ? [206, 150, 70] : [238, 172, 44], pupille: .52, ring: w ? [150, 116, 92] : [150, 134, 128], feder: 1.3,
    achse: [[-10.2, 10.3, 1.9, 2.4, 2.3], [-8.0, 11.4, 4.1, 4.9, 4.5], [-5.1, 12.5, 6.4, 7.2, 6.8], [-1.8, 13.8, 8.1, 8.6, 8.3], [1.6, 15.3, 8.7, 9.1, 8.8], [4.5, 17.2, 8.5, 8.9, 8.5], [6.6, 19.4, 7.9, 7.9, 7.7], [8.2, 21.8, 6.9, 6.2, 6.6]], bug: [7.0, 18.2],
    sk: { HUEFTE: [.4, 11.4], KNIE: [2.4, 8.0, 3.4], FERSE: [-1.8, 5.2, 2.9], FUSS: [1.2, .5, 3.0] },
    schnabelform: { lang: 2.9, hoch: .9, tief: .6, dick: .62, first: 1.6, kinn: 1.4, haken: .3 }, horn: w ? [208, 140, 56] : [240, 160, 38], spitz: w ? [150, 100, 56] : [236, 176, 60], lippe: w ? [178, 138, 104] : [70, 46, 30], borsten: .45,
    flbreit: 1.45, spann: 38, hand: .82, schwanz: 33, schwanzbreit: 1.6, stufe: .62, faecher: 40, beinfarbe: [42, 38, 40], lauf: .38, fuss: 1.1,
    ansichten: { seite: [0, 3, [-9, 15, 0], 34, {}], links: [180, 3, [-9, 15, 0], 34, {}], schraeg: [38, 6, [-8, 15, 0], 32, { kd: -.2 }] },
    vh: { lied: "fein", singen: { offen: .25 }, flink: 3, picken_ast: 1, bogenflug: .6, schwanzzucken: 2, fluegelzucken: .5 } }, kleid);
return { name: "Bartmeise", laenge_cm: 14.5, spannweite_cm: 17.5, bezug_cm: 12.4, mcm: 1.1034,
  ...art,
  glsl: GLSL };
};
