/* Zitronenzeisig (Zitronengirlitz), Gerüst _singvogel.js. Männchen: zitronengelbe Stirn, Gesicht und Unterseite, blaugrauer Scheitelhinterteil, Nacken, Halsseiten und Ohrdecken, olivgrüner Rücken,
   schwarzer Flügel mit zwei breiten gelbgrünen Binden, dunkler gekerbter Schwanz, feiner Kegelschnabel, unten ungestrichelt. w: blasser, grauer, Rücken gestrichelt, Unterseite matt graugelb */
"use strict";
const { mi, auf, V, rausch } = require("../rechnen.js"), vogel = require("./_singvogel.js");
module.exports = kleid => {
const w = kleid === "w";
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .95, breit: .28, heb: .14, ...extra });
const GRAU = w ? [136, 134, 122] : [106, 108, 110], GRAU2 = w ? [150, 148, 136] : [124, 126, 126], GELB = w ? [182, 174, 90] : [180, 164, 50], GELB2 = w ? [196, 188, 104] : [196, 180, 60],
  BRUST = w ? [178, 172, 110] : [188, 174, 52], BRUST2 = w ? [192, 186, 126] : [206, 192, 62], RUECK = w ? [122, 114, 78] : [122, 124, 52], RUECK2 = w ? [138, 130, 90] : [142, 142, 60];
function kopffarbe({ x, y, z, r }) {
  const n = (r - .5) * .45, kurz = { breit: .23, heb: .1 };
  /* gelbe Maske: Stirn bis hinter das Auge, Wange vorn und Kehle */
  const vorn = x - .25 * Math.max(0, y - .4) + .45 * auf(-.5, -2.2, y) + n;
  /* Zügel etwas dunkler */
  if (Math.abs(y - .04) < .2 && x > .4 && x < 1.9) return feder(V.mi([130, 120, 46], [152, 140, 56], z), kurz);
  /* weicher Übergang: Federn beider Farben mischen sich */
  const ohr = Math.hypot((x + .5) / 1.25, (y + .85) / .75) + (z - .5) * .5;
  if (vorn + (z - .5) * 1.1 > -.3 && y > -3.6 + n && ohr > 1) {
    let c = V.mi(V.mi(GELB, GELB2, z), GRAU, auf(.5, -.8, vorn) * .4); if (w && y < .3 && x < .6) c = V.mi(c, GRAU, .35);
    return feder(V.mi(c, V.mi(BRUST, BRUST2, z), auf(-2.4, -3.6, y)), { ...kurz, breit: .25, kehle: auf(-2.2, -3, y) });
  }
  if (y > 1.15 + n && x > -1.6) return feder(V.mi(RUECK2, GELB, auf(-1.2, .3, x) * .7), kurz);
  if (y < -2.6 + n && x > -1.6) return feder(V.mi(BRUST, BRUST2, z), { ...kurz, breit: .26, kehle: auf(-2.2, -3, y) });
  return feder(V.mi(GRAU, GRAU2, z), { ...kurz, breit: .26 });
}
const ruecken = ({ p, u, z, r }) => {
  if (u < 2.5 + (r - .5)) return feder(V.mi(w ? [160, 156, 78] : [188, 184, 40], w ? [174, 168, 90] : [206, 200, 52], z), { breit: .32, heb: .1 });
  let c = V.mi(RUECK, RUECK2, z); if (rausch(p[0] * .45 + 3, p[1] * 2.2 - p[0] * .7, p[2] * 2.2) > (w ? .6 : .68)) c = V.mi(c, [62, 56, 36], w ? .85 : .5);
  return feder(V.mi(c, V.mi(GRAU, GRAU2, z), auf(5.8, 6.8, u + (r - .5))), { breit: .3 });
};
const unten = ({ p, u, z, r, v }) => {
  let c = V.mi(V.mi(BRUST2, BRUST, auf(2.8, 5.2, u)), V.mi(GELB, GELB2, z), auf(4.5, 6, u) * .5);
  c = V.mi(c, w ? [214, 210, 180] : [214, 204, 122], auf(3.6, 1.8, u + .8 * v + (r - .5)));
  c = V.mi(c, w ? [144, 138, 106] : [152, 146, 66], auf(-.55, -.15, v) * auf(5.2, 3.8, u) * .7);
  /* graue Brustseiten */
  c = V.mi(c, GRAU, auf(-.5, .05, v + (r - .5) * .3) * auf(3.8, 5.0, u) * .9);
  if (w && u < 4.6 && v > -.7 && v < 0 && rausch(p[0] * .5 + 2, p[1] * 2.3 - p[0] * .8, p[2] * 2.3) > .66) c = V.mi(c, [96, 88, 56], .6);
  return feder(V.m(c, .95 + .1 * z), { franse: 1, breit: .25, heb: .17, kehle: auf(5.6, 6.6, u) });
};
const hose = ({ z }) => feder(V.mi([190, 180, 108], [170, 160, 100], z), { franse: 1, heb: .2 });
const steiss = ({ z }) => feder(V.mi(w ? [228, 224, 196] : [236, 230, 154], [224, 216, 156], z), { breit: .32, heb: .1 });
const buerzel = ({ z }) => feder(V.mi(w ? [158, 154, 80] : [184, 180, 42], w ? [172, 166, 92] : [200, 194, 54], z), { breit: .32, heb: .08 });
const borste = ({ z }) => feder(V.mi([112, 100, 46], [150, 136, 56], z), { breit: .12, heb: .05 });
const S = [42, 39, 32], BI = w ? [196, 190, 126] : [208, 204, 62], KANTE = w ? [152, 148, 96] : [164, 164, 56];
const GLSL = vogel.fluegel({
  hand: { c: S, kante: KANTE, kantebreit: .3, kanteab: .3 }, arm: { c: S, kante: KANTE, kantebreit: .4, kanteab: .34 },
  schirm: { c: [46, 43, 35], saum: w ? [182, 176, 134] : [186, 186, 118], saumbreit: .26 }, handdecken: { c: S }, daumen: { c: S }, grosse: { c: S, spitze: BI, spitzelang: .34 }, mittlere: { c: [52, 50, 34], spitze: BI, spitzelang: .46 },
  kleine: { c: w ? [118, 114, 76] : [132, 138, 52] }, schulter: { c: RUECK, streu: w ? .25 : .14 }, buerzel: { c: w ? [150, 146, 80] : [168, 166, 46] }, unter: { c: [220, 214, 168] },
  schwanz: { alle: { c: S, kante: w ? [150, 146, 116] : [150, 150, 86], kantebreit: .22 }, innen: { c: S, kante: [116, 112, 76], kantebreit: .2 }, aussen: { c: S, kante: [186, 184, 140], kantebreit: .28 } }
}, { bauch: w ? [.5, .47, .28] : [.55, .48, .10] });
return { name: "Zitronenzeisig", laenge_cm: 12.3, spannweite_cm: 23, mcm: 1.3008,
  ...vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 43,
    kopf: 1.5, kopfmitte: [11.4, 24.5], kehle: .65, kopfweit: [6, 4], kopfhoch: .96, kopfbreit: 1.13, ringbreit: .22, aufrecht: 6, auge: .96, augenort: [7.75, 32.95], iris: [38, 24, 18], pupille: .78, ring: w ? [140, 130, 84] : [148, 134, 50],
    achse: [[-9.8, 9.7, 1.6, 2.0, 1.9], [-7.5, 10.7, 3.6, 4.3, 4.0], [-4.5, 11.9, 5.6, 6.4, 5.9], [-1.2, 13.2, 7.1, 7.8, 7.3], [2.2, 14.7, 7.7, 8.3, 7.9], [5.3, 16.6, 7.4, 7.8, 7.6], [8.0, 18.9, 6.9, 6.6, 6.6], [9.8, 21.5, 6.2, 5.5, 5.8]], bug: [7.3, 17.7], sk: { HUEFTE: [.4, 11.0], KNIE: [2.2, 8.0, 3.2], FERSE: [-1.8, 5.5, 2.6], FUSS: [1.2, .5, 2.6] },
    schnabelform: { lang: 3.3, hoch: .84, tief: .68, dick: .65, first: 3.5, kinn: 1.1, haken: .02 }, horn: [142, 124, 118], spitz: [62, 54, 52], lippe: [104, 90, 82], borsten: .6,
    flbreit: 1.3, spann: 46, hand: .92, schwanz: 21, schwanzbreit: 1.45, stufe: -.12, beinfarbe: [132, 104, 86], lauf: .29,
    vh: { lied: "schwatz", laufen: .5, bogenflug: 1, flink: 2.7 } }, kleid),
  glsl: GLSL };
};
