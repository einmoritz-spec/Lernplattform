/* Buchfink. Gemeinsames Gerüst in _singvogel.js: Männchen mit blaugrauem Scheitel und Nacken, rostrosa Gesicht und Unterseite, kastanienbraunem Rücken, schwarzer Stirn, großem weißem Schulterfeld,
   weißer Flügelbinde, gelblich gesäumten Schwingen, grünlichem Bürzel, weißen Schwanzkanten, kegelförmigem blaugrauem Schnabel. Weibchen olivbraun mit denselben Binden */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), vogel = require("./_singvogel.js");
module.exports = kleid => {
const w = kleid === "w", WEISS = [236, 233, 226], SCHW = [36, 33, 33];
const KAPPE = w ? [112, 104, 86] : [96, 110, 126], KAPPE2 = w ? [124, 114, 94] : [112, 126, 142], GESICHT = w ? [146, 132, 110] : [168, 98, 68], GESICHT2 = w ? [158, 144, 122] : [180, 112, 82], BRUST = w ? [162, 148, 128] : [178, 118, 96], BRUST2 = w ? [172, 158, 138] : [190, 134, 112], BAUCH = w ? [206, 198, 184] : [214, 192, 178], RUECK = w ? [112, 102, 80] : [116, 80, 58], RUECK2 = w ? [122, 110, 88] : [128, 90, 66];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .95, breit: .28, heb: .14, ...extra });
/* x, y vom Auge aus im Kopfmaß */
function kopffarbe({ x, y, z, r }) {
  const n = (r - .5) * .4, kurz = { breit: .24, heb: .1 };
  if (!w && x > 1.6 + n * .4 && y > -.4 && y < 1.25) return feder(V.mi([30, 28, 30], [44, 40, 40], z), kurz);
  if (y > .95 + n + .12 * (x - 1) || x < -2.0 + n - .1 * y && y > -3.6) return feder(V.mi(KAPPE, KAPPE2, z), { ...kurz, breit: .27 });
  const ring = Math.hypot(x, y); if (w && ring < 1.25) return feder([184, 172, 152], kurz);
  let c = V.mi(GESICHT, GESICHT2, z); if (w && y < -1.2) c = V.mi(c, [186, 176, 158], .7);
  return feder(V.mi(c, V.mi(BRUST, BRUST2, z), auf(-2.4, -3.8, y)), { ...kurz, breit: .26, kehle: auf(-2.2, -3, y) });
}
const ruecken = ({ u, z, r }) => u < 2.4 + (r - .5) ? feder(V.mi([112, 118, 72], [126, 130, 84], z), { breit: .34 }) : feder(V.mi(V.mi(RUECK, RUECK2, z), V.mi(KAPPE, KAPPE2, z), auf(6.4, 7.2, u + (r - .5))), { breit: .32 });
const unten = ({ u, z, r, v }) => { let c = V.mi(BRUST2, BRUST, auf(2.6, 5.2, u + (r - .5))); c = V.mi(c, BAUCH, auf(3.4, 1.6, u + .5 * v)); return feder(V.m(c, .96 + .08 * z), { franse: 1, breit: .26, heb: .18, kehle: auf(5.6, 6.6, u) }); };
const hose = ({ z }) => feder(V.mi([204, 194, 182], [186, 172, 160], z), { franse: 1, heb: .2 });
const steiss = ({ z }) => feder(V.mi([230, 224, 212], [218, 210, 196], z), { breit: .34, heb: .1 });
const buerzel = ({ z }) => feder(V.mi([110, 118, 70], [122, 128, 82], z), { breit: .34, heb: .08 });
const borste = ({ z }) => feder(w ? [130, 118, 98] : V.mi([28, 26, 28], [50, 46, 46], z), { breit: .13, heb: .05 });
const FL = w ? [62, 54, 46] : SCHW, KANTE = [176, 172, 116];
const GLSL = vogel.fluegel({
  hand: { c: [48, 44, 42], kante: KANTE, kantebreit: .3, kanteab: .34, nach: i => i < 7 ? { basis: WEISS, basislang: .26 } : {} }, arm: { c: [44, 40, 39], kante: [160, 154, 108], kantebreit: .3, kanteab: .42, basis: WEISS, basislang: .3 },
  schirm: { c: [56, 48, 43], saum: [150, 124, 92], saumbreit: .2 }, handdecken: { c: FL }, daumen: { c: FL }, grosse: { c: FL, spitze: w ? [214, 208, 184] : [230, 226, 200], spitzelang: .15 }, mittlere: { c: WEISS, streu: .03 },
  kleine: { c: w ? [112, 104, 86] : [96, 102, 110], nach: i => ({}) }, zusatz: `if(!un&&g>1.5&&g<2.5&&ar>3.5&&ar<4.5)c=mix(c,vec3(.82,.80,.76),smoothstep(-.1,.25,y));`, schulter: { c: RUECK2, streu: .07 }, buerzel: { c: [116, 122, 76] }, unter: { c: [212, 206, 196] },
  schwanz: { alle: { c: [44, 41, 42], kante: [92, 92, 82], kantebreit: .18 }, innen: { c: [92, 94, 94] }, 4: { innenfahne: WEISS, spitze: WEISS, spitzelang: .35 }, aussen: { c: [48, 45, 46], aussen: WEISS, aussenstark: .95, spitze: WEISS, spitzelang: .3 } }
}, { bauch: w ? [.42, .38, .32] : [.45, .33, .27] });
return { name: "Buchfink", laenge_cm: 15.5, spannweite_cm: 27, mcm: 1.0323,
  ...vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 2,
    kopf: 1.38, kopfmitte: [13.2, 24.4], aufrecht: 6, auge: 1.0, augenort: [7.8, 33.3], iris: [46, 30, 22], pupille: .7, ring: w ? [150, 136, 116] : [88, 58, 44],
    achse: [[-10.0, 9.7, 1.6, 2.0, 1.9], [-7.6, 10.7, 3.5, 4.2, 3.9], [-4.6, 11.9, 5.5, 6.3, 5.8], [-1.2, 13.2, 7.0, 7.6, 7.2], [2.2, 14.7, 7.6, 8.1, 7.8], [5.4, 16.6, 7.3, 7.6, 7.5], [8.2, 18.9, 6.3, 6.4, 6.4], [10.6, 21.5, 5.2, 5.3, 5.3]], bug: [7.4, 17.6], sk: { HUEFTE: [.4, 11.0], KNIE: [2.2, 8.0, 3.2], FERSE: [-1.8, 5.5, 2.6], FUSS: [1.2, .5, 2.6] },
    schnabelform: { lang: 3.7, hoch: 1.15, tief: .95, dick: .95, first: 1.5, kinn: 1.35, haken: .05 }, horn: w ? [128, 112, 100] : [104, 118, 136], spitz: w ? [84, 72, 64] : [52, 58, 70], lippe: w ? [110, 92, 82] : [84, 72, 74], borsten: .7,
    flbreit: 1.28, spann: 47, hand: .9, schwanz: 23, schwanzbreit: 1.5, stufe: -.10, beinfarbe: [126, 96, 86], lauf: .32,
    vh: { lied: "fink", laufen: .5, bogenflug: 1, flink: 2.4 } }, kleid),
  glsl: GLSL };
};
