/* Grünfink, Gerüst _singvogel.js. Männchen: kräftig, olivgrün mit gelbgrüner Brust, graue Wange und Flügeldecken, dunkler Zügel, dicker heller Kegelschnabel, leuchtend gelbes Feld am Handschwingenrand,
   gelbe Schwanzseiten an kurzem, tief gekerbtem Schwanz, fleischfarbene Beine. w: graubraun-oliv, Rücken leicht gestrichelt, weniger Gelb */
"use strict";
const { mi, auf, V, rausch } = require("../rechnen.js"), vogel = require("./_singvogel.js");
module.exports = kleid => {
const w = kleid === "w";
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .95, breit: .28, heb: .14, ...extra });
const KOPF = w ? [126, 112, 78] : [118, 114, 56], KOPF2 = w ? [138, 124, 90] : [130, 125, 62], WANGE = w ? [138, 126, 102] : [136, 132, 104], GELB = w ? [164, 150, 92] : [184, 168, 46], GELB2 = w ? [176, 162, 106] : [198, 180, 52],
  BRUST = w ? [152, 134, 100] : [136, 126, 52], BRUST2 = w ? [164, 148, 114] : [154, 142, 52], RUECK = w ? [112, 94, 64] : [108, 98, 50], RUECK2 = w ? [124, 106, 76] : [118, 108, 54];
function kopffarbe({ x, y, z, r }) {
  const n = (r - .5) * .4, kurz = { breit: .24, heb: .1 };
  /* dunkler Zügel vom Schnabel rund ums Auge */
  if (Math.hypot((x - .8) / 1.15, (y - .02 - .08 * x) / (.34 + .2 * auf(-.3, 1.2, x))) + n * .8 < 1) return feder(w ? V.mi([78, 66, 48], [96, 82, 60], z) : V.mi([60, 56, 32], [92, 86, 44], z), kurz);
  /* gelbe Stirn und Braue */
  if (x > -1.6 && y > .55 + n * .5 - .05 * x && y < 1.25 + n + .2 * x && x > -.9 + n) return feder(V.mi(GELB, KOPF2, auf(1.6, -.6, x)), kurz);
  if (y < -1.3 + .25 * Math.min(0, x) + n && x > -.6 + n) return feder(V.mi(V.mi(GELB, GELB2, z), V.mi(BRUST, BRUST2, z), auf(-2.4, -3.8, y)), { ...kurz, breit: .26, kehle: auf(-2.2, -3, y) });
  const wange = auf(1.6, .55, Math.hypot((x + 1.3) / 1.5, (y + .75) / 1.05) + n);
  let c = V.mi(KOPF, KOPF2, z); if (y < -2.0) c = V.mi(c, V.mi(BRUST, BRUST2, z), auf(-2.0, -3.4, y));
  return feder(V.mi(c, V.mi(WANGE, [146, 142, 114], z * .5), wange * .85), { ...kurz, breit: .26 });
}
const ruecken = ({ p, u, z, r }) => {
  if (u < 2.6 + (r - .5)) return feder(V.mi(w ? [138, 128, 70] : [172, 160, 36], w ? [150, 140, 80] : [190, 176, 40], z), { breit: .34, heb: .1 });
  let c = V.mi(RUECK, RUECK2, z); if (w && rausch(p[0] * .5, p[1] * 2.2 + 4, p[2] * 2.4) > .66) c = [80, 64, 44];
  return feder(V.mi(c, V.mi(KOPF, KOPF2, z), auf(6.2, 7.2, u + (r - .5))), { breit: .32 });
};
const unten = ({ p, u, z, r, v }) => {
  let c = V.mi(BRUST2, BRUST, auf(2.8, 5.2, u + (r - .5)));
  c = V.mi(c, w ? [210, 204, 188] : [190, 180, 104], auf(3.6, 2.0, u + .8 * v + (r - .5)));
  c = V.mi(c, w ? [144, 128, 100] : [142, 134, 76], auf(-.55, -.15, v) * auf(5.0, 3.6, u) * .75);
  if (w && u > 1.8 && v > -.75 && rausch(p[0] * .6 + 2, p[1] * 2.3, p[2] * 2.3) > .66) c = V.mi(c, [100, 82, 58], .65);
  return feder(V.m(c, .94 + .12 * z), { franse: 1, breit: .26, heb: .18, kehle: auf(5.6, 6.6, u) });
};
const hose = ({ z }) => feder(V.mi([174, 164, 112], [158, 148, 102], z), { franse: 1, heb: .2 });
const steiss = ({ z }) => feder(V.mi(w ? [224, 220, 206] : [228, 224, 186], [216, 210, 180], z), { breit: .34, heb: .1 });
const buerzel = ({ z }) => feder(V.mi(w ? [140, 130, 72] : [170, 160, 38], w ? [152, 142, 82] : [188, 176, 44], z), { breit: .34, heb: .08 });
const borste = ({ z }) => feder(V.mi(KOPF, w ? [156, 136, 100] : [142, 130, 56], z), { breit: .16, heb: .05 });
const GE = w ? [212, 190, 56] : [246, 214, 16], D = [44, 42, 40];
const GLSL = vogel.fluegel({
  hand: { c: D, aussen: GE, aussenstark: 1, aussenab: .04, aussenbis: .94, spitze: [36, 32, 32], spitzelang: .08, nach: i => i > 8 ? { aussenstark: .5 } : {} }, arm: { c: [70, 68, 62], kante: w ? [140, 128, 98] : [160, 158, 148], kantebreit: .45, kanteab: .2 },
  schirm: { c: [62, 56, 46], saum: w ? [146, 122, 88] : [140, 134, 110], saumbreit: .3 }, handdecken: { c: [60, 58, 48], kante: GE, kantebreit: .3, kanteab: .3 }, daumen: { c: w ? [130, 112, 64] : [148, 132, 46] }, grosse: { c: w ? [96, 80, 56] : [132, 132, 122], spitze: w ? [156, 136, 100] : [164, 160, 132], spitzelang: .16 }, mittlere: { c: w ? [112, 94, 64] : [120, 116, 54] },
  kleine: { c: w ? [118, 100, 68] : [130, 120, 44] }, schulter: { c: RUECK2, streu: w ? .12 : .04 }, buerzel: { c: RUECK }, unter: { c: [224, 208, 110] },
  schwanz: { alle: { c: D, basis: GE, basislang: w ? .42 : .55, kante: w ? [160, 144, 64] : [208, 184, 24], kantebreit: .3, kantebis: .65 }, innen: { c: [58, 54, 46], kante: [130, 124, 84], kantebreit: .2 }, 1: { c: D, basis: GE, basislang: .3, kante: [130, 124, 84] }, aussen: { c: D, basis: GE, basislang: w ? .52 : .66, aussen: GE, aussenstark: 1, aussenbis: .75 } },
  schwanzunter: { c: [70, 66, 52], basis: GE, basislang: .6 }
}, { bauch: w ? [.42, .38, .30] : [.45, .40, .14] });
return { name: "Grünfink", laenge_cm: 15, spannweite_cm: 26, mcm: 1.0667,
  ...vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 37,
    kopf: 1.62, kopfmitte: [11.2, 24.6], kehle: .8, kopfweit: [6, 4], kopfhoch: .93, kopfbreit: 1.05, ringbreit: .35, aufrecht: 8, auge: .95, augenort: [7.75, 32.95], iris: [44, 28, 20], pupille: .72, ring: w ? [128, 112, 80] : [112, 100, 40],
    achse: [[-9.8, 9.7, 1.7, 2.1, 2.0], [-7.4, 10.7, 3.8, 4.5, 4.2], [-4.5, 11.9, 5.9, 6.8, 6.3], [-1.2, 13.2, 7.5, 8.2, 7.7], [2.2, 14.7, 8.2, 8.7, 8.3], [5.3, 16.7, 7.9, 8.2, 8.1], [7.9, 19.1, 7.6, 7.0, 7.2], [9.6, 21.8, 6.8, 5.8, 6.4]], bug: [7.3, 17.7], sk: { HUEFTE: [.4, 11.0], KNIE: [2.2, 8.0, 3.3], FERSE: [-1.8, 5.5, 2.7], FUSS: [1.2, .5, 2.7] },
    schnabelform: { lang: 3.8, hoch: 1.7, tief: 1.55, dick: 1.22, first: 1.4, kinn: 1.35, haken: .1 }, horn: w ? [168, 140, 118] : [206, 172, 150], spitz: [118, 96, 88], lippe: [140, 104, 92], borsten: .85,
    flbreit: 1.36, spann: 47, hand: .9, schwanz: 19.5, schwanzbreit: 1.55, stufe: -.14, beinfarbe: [180, 132, 116], lauf: .34,
    vh: { lied: "schwatz", bogenflug: 1, flink: 2.3 } }, kleid),
  glsl: GLSL };
};
