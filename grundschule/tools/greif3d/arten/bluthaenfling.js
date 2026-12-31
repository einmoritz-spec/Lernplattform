/* Bluthänfling. Gemeinsames Gerüst in _singvogel.js: Männchen mit grauem Kopf, karminroter Stirn und Brustseiten, ungestreiftem zimtbraunem Mantel, heller Fleck unter und Streif über dem Auge,
   dunkle Schwingen mit weißem Längsstreif, gegabelter Schwanz mit weißen Säumen, kurzer kräftiger grauer Kegelschnabel. Weibchen graubraun und kräftig gestreift, ohne Rot */
"use strict";
const { mi, auf, V, rausch } = require("../rechnen.js"), vogel = require("./_singvogel.js");
module.exports = kleid => {
const w = kleid === "w", WEISS = [236, 232, 222], ROT = [174, 46, 58], ROT2 = [196, 72, 72];
const GRAU = w ? [134, 114, 92] : [142, 128, 114], GRAU2 = w ? [150, 130, 106] : [156, 142, 126], RUECK = w ? [130, 98, 68] : [142, 82, 46], RUECK2 = w ? [146, 114, 80] : [160, 96, 54],
  BRUST = w ? [198, 168, 128] : [202, 156, 118], FLANKE = w ? [188, 146, 102] : [190, 130, 84], BAUCH = [228, 220, 204], DUNKEL = w ? [72, 52, 38] : [96, 70, 56];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .95, breit: .28, heb: .14, ...extra });
/* Längsstreifen: a läuft um den Körper, l den Körper entlang; stark 0 bis 1 */
const streif = (l, a, breite = .56) => auf(breite, breite + .08, rausch(l * .55 + 3, a * 1.9 + 11, 7.3));
const um = (v, p) => Math.acos(Math.max(-1, Math.min(1, v))) * (p[2] < 0 ? -1 : 1) * 3.6;
/* x, y vom Auge aus im Kopfmaß */
function kopffarbe({ x, y, z, r, q }) {
  const n = (r - .5) * .35, kurz = { breit: .24, heb: .1 };
  let c = V.mi(GRAU, GRAU2, z);
  /* heller Fleck unter dem Auge und Streif darüber, dunklere Wangenmitte, heller Wangenfleck */
  c = V.mi(c, [218, 206, 186], auf(1.3, .7, Math.hypot((x + .1) / 1.3, (y + .95) / .38) + n));
  c = V.mi(c, [206, 192, 170], auf(1.3, .7, Math.hypot((x + .3) / 1.8, (y - .95) / .34) + n) * (w ? 1 : .7));
  c = V.mi(c, [106, 88, 72], auf(1.3, .6, Math.hypot((x + 1.4) / 1.25, (y + .35) / .65) + n) * .75);
  c = V.mi(c, [212, 200, 182], auf(1.2, .7, Math.hypot((x + 2.0) / .85, (y + 1.45) / .6) + n) * .75);
  /* Kehle hell, fein gestrichelt */
  const kehle = auf(-1.5, -2.3, y + n) * auf(-3.0, -1.8, x); c = V.mi(c, [220, 210, 192], kehle);
    if (streif(y * 3 + x * .7, q * 2.4 + x * .2, w ? .52 : .60) > .5 && (y > 1.3 || kehle > .5 || w && y < -1.6)) c = V.mi(c, DUNKEL, w ? .8 : .55);
  if (!w && y < -3.0) { c = V.mi(c, BRUST, auf(-3.0, -4.2, y)); c = V.mi(c, V.mi(ROT, ROT2, z), auf(-3.9, -4.9, y + (r - .5) * 1.4) * auf(.4, 1.5, q) * auf(-2.6, -1.2, x) * .55); }
  /* Stirnrot mit weichem, gesprenkeltem Rand */
  if (!w) c = V.mi(c, V.mi(ROT, ROT2, z), auf(1.3, .65, Math.hypot((x - .9) / 1.9, (y - 2.45) / 1.15) + (r - .5) * .8 + (z - .5) * .5) * .95);
  return feder(c, { ...kurz, breit: .26, kehle: auf(-2.2, -3, y) });
}
const ruecken = ({ p, u, v, z, r }) => {
  if (u < 2.4 + (r - .5)) return feder(V.mi([176, 156, 130], [140, 116, 92], z), { breit: .34 });
  let c = V.mi(V.mi(RUECK, RUECK2, z), V.mi(GRAU, GRAU2, z), auf(6.1, 7.0, u + (r - .5)));
  if (streif(u * 1.2, um(v, p), w ? .52 : .62) > .5) c = V.mi(c, DUNKEL, w ? .85 : .45);
  return feder(c, { breit: .32 });
};
const unten = ({ p, u, z, r, v }) => {
  let c = V.mi(BRUST, BAUCH, auf(3.8, 2.0, u + 1.6 * v + (r - .5)));
  const seite = auf(.55, .75, Math.abs(Math.acos(v) / Math.PI)); c = V.mi(c, FLANKE, auf(-.75, -.35, v) * auf(6.2, 4.6, u) * .9);
  if (w) { if (streif(u * 1.25, um(v, p), .50) > .5 && u > 1.6 && v > -.93) c = V.mi(c, DUNKEL, .8 * auf(1.6, 3.4, u)); }
  else { /* zwei Flecken auf der Vorderbrust, in der Mitte fast zusammen, weich auslaufend */
    const rot = auf(1.35, .5, Math.hypot((u - 5.9) / 1.15, (v + .76) / .30) + (r - .5) * .7 + (z - .5) * .5) * mi(.12, 1, auf(.5, 2.4, Math.abs(p[2]))) * .9;
    c = V.mi(c, V.mi(ROT, ROT2, z), rot); }
  return feder(V.m(c, .96 + .08 * z), { franse: 1, breit: .26, heb: .18, kehle: auf(5.6, 6.6, u) });
};
const hose = ({ z }) => feder(V.mi([204, 186, 160], [188, 168, 142], z), { franse: 1, heb: .2 });
const steiss = ({ z }) => feder(V.mi(WEISS, [220, 212, 198], z), { breit: .34, heb: .1 });
const buerzel = ({ z }) => feder(w ? V.mi([150, 124, 96], [108, 84, 62], z) : V.mi([190, 172, 148], [150, 126, 104], z), { breit: .34, heb: .08 });
const borste = ({ z }) => feder(V.mi([110, 92, 76], [150, 130, 108], z), { breit: .13, heb: .05 });
const S = w ? [62, 50, 42] : [46, 40, 38];
const GLSL = vogel.fluegel({
  hand: { c: S, aussen: WEISS, aussenstark: w ? .75 : .95, aussenab: .15, aussenbis: .78, kante: [190, 180, 164], kantebreit: .2, nach: i => i > 7 ? { aussenstark: .15 } : {} },
  arm: { c: S, aussen: [170, 140, 108], aussenstark: .5, saum: RUECK2, saumbreit: .16 }, schirm: { c: [66, 46, 36], saum: [178, 126, 82], saumbreit: .34 }, handdecken: { c: S }, daumen: { c: S },
  grosse: { c: w ? [90, 66, 48] : [122, 72, 42], saum: [188, 144, 100], saumbreit: .24 }, mittlere: { c: RUECK2, ...(w ? { mitte: DUNKEL, mittebreit: .4, spitze: [196, 166, 126], spitzelang: .14 } : {}) }, kleine: { c: RUECK, ...(w ? { mitte: DUNKEL, mittebreit: .4 } : {}) },
  schulter: { c: RUECK2, streu: .07, ...(w ? { mitte: DUNKEL, mittebreit: .4 } : {}) }, buerzel: { c: w ? [140, 114, 88] : [176, 156, 134] }, unter: { c: [226, 218, 204] },
  schwanz: { alle: { c: [46, 40, 38], aussen: [208, 202, 190], aussenstark: .7, aussenbis: .85 }, innen: { c: [52, 44, 40], aussen: [160, 138, 114], aussenstark: .5 }, aussen: { c: [52, 46, 44], aussen: WEISS, innenfahne: WEISS, spitze: [70, 60, 54], spitzelang: .34 } }, schwanzunter: { c: [176, 168, 158] }
}, { bauch: [.48, .40, .30] });
return { name: "Bluthänfling", laenge_cm: 13.5, spannweite_cm: 23, mcm: 1.1852,
  ...vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 12,
    kopf: 1.46, kopfmitte: [11.3, 24.6], kopfhoch: .93, kopfbreit: 1.06, kehle: .85, kopfweit: [6, 4], ringbreit: .55, aufrecht: 11, auge: .98, augenort: [7.75, 32.95], iris: [50, 30, 18], pupille: .72, ring: w ? [150, 128, 104] : [136, 116, 98],
    achse: [[-10.0, 9.7, 1.6, 2.0, 1.9], [-7.6, 10.7, 3.4, 4.0, 3.8], [-4.6, 11.9, 5.4, 6.1, 5.7], [-1.2, 13.2, 6.9, 7.6, 7.1], [2.2, 14.7, 7.5, 8.1, 7.7], [5.2, 16.6, 7.2, 7.7, 7.4], [7.7, 18.9, 7.0, 6.4, 6.4], [9.3, 21.6, 6.3, 5.3, 5.4]], bug: [7.0, 17.8], sk: { HUEFTE: [.4, 11.0], KNIE: [2.2, 8.0, 3.2], FERSE: [-1.8, 5.5, 2.6], FUSS: [1.2, .5, 2.6] },
    schnabelform: { lang: 3.1, hoch: 1.12, tief: .92, dick: .86, first: 2.2, kinn: 1.3, haken: .08 }, horn: w ? [112, 102, 98] : [110, 110, 118], spitz: [62, 56, 58], lippe: [102, 86, 80], borsten: .6,
    flbreit: 1.3, spann: 46, hand: .92, schwanz: 19.5, schwanzbreit: 1.4, stufe: -.24, beinfarbe: [128, 92, 76], lauf: .3,
    vh: { lied: "schwatz", bogenflug: 1, flink: 2.5, schlag: 12 } }, kleid),
  glsl: GLSL };
};
