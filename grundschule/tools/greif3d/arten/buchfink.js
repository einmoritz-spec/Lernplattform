/* Buchfink. Gemeinsames Gerüst in _singvogel.js: Männchen mit blaugrauem Scheitel und Nacken, rostrosa Gesicht und Unterseite, kastanienbraunem Rücken, schwarzer Stirn, großem weißem Schulterfeld,
   weißer Flügelbinde, gelblich gesäumten Schwingen, grünlichem Bürzel, weißen Schwanzkanten, kegelförmigem blaugrauem Schnabel. Weibchen olivbraun mit denselben Binden, dunkle Scheitelseiten, heller Überaugenstreif und grauweißer Bauch.
   Männchen im Winter matter: braune Federspitzen über dem Blaugrau, gedämpftes Gesicht, braune Stirn, hornrosa Schnabel */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), vogel = require("./_singvogel.js");
module.exports = kleid => {
const w = kleid === "w", wi = kleid === "winter", WEISS = [236, 233, 226], SCHW = [36, 33, 33];
const KAPPE = w ? [112, 104, 86] : wi ? [112, 108, 104] : [96, 110, 126], KAPPE2 = w ? [124, 114, 94] : wi ? [132, 122, 108] : [112, 126, 142], GESICHT = w ? [146, 132, 110] : wi ? [162, 112, 80] : [168, 98, 68], GESICHT2 = w ? [158, 144, 122] : wi ? [174, 126, 92] : [180, 112, 82], BRUST = w ? [166, 152, 132] : wi ? [176, 132, 108] : [178, 118, 96], BRUST2 = w ? [178, 166, 148] : wi ? [188, 148, 124] : [190, 134, 112], BAUCH = w ? [222, 218, 208] : wi ? [218, 204, 188] : [214, 192, 178], RUECK = w ? [116, 100, 76] : wi ? [122, 92, 64] : [116, 80, 58], RUECK2 = w ? [126, 110, 86] : wi ? [138, 108, 76] : [128, 90, 66];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .95, breit: .28, heb: .14, ...extra });
/* x, y vom Auge aus im Kopfmaß */
function kopffarbe({ x, y, z, r, q }) {
  const n = (r - .5) * .4, kurz = { breit: .24, heb: .1 };
  if (!w && x > 2.0 + n * .4 - .3 * auf(.4, 1.1, y) && y > -.1 && y < 1.3 && q < 1.35 + n) return feder(wi ? V.mi([66, 52, 42], [96, 78, 60], z) : V.mi([30, 28, 30], [44, 40, 40], z), kurz);
  /* Weibchen: heller Überaugenstreif, dunkler Streif darüber und hinter dem Auge, heller Nackenfleck */
  if (w) { if (x < 1.4 && Math.hypot((x + .7) / 2.6, (y - 1.05 + .06 * x * x) / .42) + n < 1) return feder(V.mi([180, 166, 140], [190, 178, 154], z), kurz);
    if (x < 1.8 && x > -4.6 && Math.abs(y - 2.15 + .07 * (x + .5) ** 2) < .5 + n) return feder(V.mi([84, 72, 56], [98, 84, 66], z), kurz);
    if (x < -.9 && x > -3.6 && Math.abs(y + .1 + .12 * (x + 1)) < .36 + n * .6) return feder([102, 90, 72], kurz);
    if (Math.hypot((x + 4.2) / .9, (y - .2) / 1.1) + n < 1) return feder([168, 162, 148], kurz); }
  if (y > .95 + n + .12 * (x - 1) || x < -2.0 + n - .1 * y && y > -3.6) return feder(wi && z > .5 ? V.mi([142, 116, 86], [166, 140, 106], r) : V.mi(KAPPE, KAPPE2, z), { ...kurz, breit: .27 });
  const ring = Math.hypot(x, y); if (w && ring < 1.25) return feder([184, 172, 152], kurz);
  let c = V.mi(GESICHT, GESICHT2, z); if (w && y < -1.2) c = V.mi(c, [190, 182, 166], .7);
  if (wi) { if (z > .72) c = V.mi(c, [156, 128, 98], .65); c = V.mi(c, [132, 108, 86], auf(1.3, .6, Math.hypot((x + 1.6) / 1.4, (y + .5) / .9) + n) * .55); }
  return feder(V.mi(c, V.mi(BRUST, BRUST2, z), auf(-2.4, -3.8, y)), { ...kurz, breit: .26, kehle: auf(-2.2, -3, y) });
}
const ruecken = ({ u, z, r }) => u < 2.4 + (r - .5) ? feder(V.mi([112, 118, 72], [126, 130, 84], z), { breit: .34 }) : feder(V.mi(V.mi(RUECK, RUECK2, z), wi && z > .55 ? [140, 112, 82] : V.mi(KAPPE, KAPPE2, z), auf(6.4, 7.2, u + (r - .5))), { breit: .32 });
const unten = ({ u, z, r, v }) => { let c = V.mi(BRUST2, BRUST, auf(2.6, 5.2, u + (r - .5))); c = V.mi(c, BAUCH, auf(3.4, 1.6, u + .5 * v)); if (wi && z > .8) c = V.mi(c, [200, 180, 158], .45);
  return feder(V.m(c, .96 + .08 * z), { franse: 1, breit: .26, heb: .18, kehle: auf(5.6, 6.6, u) }); };
const hose = ({ z }) => feder(V.mi([204, 194, 182], [186, 172, 160], z), { franse: 1, heb: .2 });
const steiss = ({ z }) => feder(V.mi([230, 224, 212], [218, 210, 196], z), { breit: .34, heb: .1 });
const buerzel = ({ z }) => feder(V.mi([110, 118, 70], [122, 128, 82], z), { breit: .34, heb: .08 });
const borste = ({ z }) => feder(w ? [130, 118, 98] : wi ? [108, 86, 66] : V.mi([28, 26, 28], [50, 46, 46], z), { breit: .13, heb: .05 });
const FL = w ? [62, 54, 46] : wi ? [46, 40, 36] : SCHW, KANTE = [176, 172, 116];
const GLSL = vogel.fluegel({
  hand: { c: [48, 44, 42], kante: KANTE, kantebreit: .3, kanteab: .34, nach: i => i < 7 ? { basis: WEISS, basislang: .26 } : {} }, arm: { c: [44, 40, 39], kante: [160, 154, 108], kantebreit: .3, kanteab: .42, basis: WEISS, basislang: .3 },
  schirm: { c: [56, 48, 43], saum: [150, 124, 92], saumbreit: .2 }, handdecken: { c: FL }, daumen: { c: FL }, grosse: { c: FL, spitze: w ? [214, 208, 184] : [230, 226, 200], spitzelang: .15 }, mittlere: { c: WEISS, streu: .03 },
  kleine: { c: w ? [112, 104, 86] : wi ? [106, 102, 98] : [96, 102, 110], nach: i => ({}) }, zusatz: `if(!un&&g>1.5&&g<2.5&&ar>3.5&&ar<4.5)c=mix(c,vec3(.82,.80,.76),smoothstep(-.1,.25,y));`, schulter: { c: RUECK2, streu: .07 }, buerzel: { c: [116, 122, 76] }, unter: { c: [212, 206, 196] },
  schwanz: { alle: { c: [44, 41, 42], kante: [92, 92, 82], kantebreit: .18 }, innen: { c: [92, 94, 94] }, 4: { innenfahne: WEISS, spitze: WEISS, spitzelang: .35 }, aussen: { c: [48, 45, 46], aussen: WEISS, aussenstark: .95, spitze: WEISS, spitzelang: .3 } }
}, { bauch: w ? [.42, .38, .32] : [.45, .33, .27] });
return { name: "Buchfink", laenge_cm: 15.5, spannweite_cm: 27, mcm: 1.0323,
  ...vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 2,
    kopf: 1.44, kopfmitte: [12.0, 24.3], kopfhoch: .92, kopfbreit: 1.07, kehle: .85, kopfweit: [6, 4], ringbreit: .58, aufrecht: 6, auge: 1.0, augenort: [7.75, 32.95], iris: [46, 30, 22], pupille: .7, ring: w ? [150, 136, 116] : wi ? [140, 108, 82] : [88, 58, 44],
    achse: [[-10.0, 9.7, 1.6, 2.0, 1.9], [-7.6, 10.7, 3.5, 4.2, 3.9], [-4.6, 11.9, 5.5, 6.3, 5.8], [-1.2, 13.2, 7.0, 7.6, 7.2], [2.2, 14.7, 7.6, 8.1, 7.8], [5.4, 16.6, 7.3, 7.6, 7.5], [8.0, 18.9, 7.0, 6.4, 6.4], [9.8, 21.5, 6.3, 5.3, 5.4]], bug: [7.4, 17.6], sk: { HUEFTE: [.4, 11.0], KNIE: [2.2, 8.0, 3.2], FERSE: [-1.8, 5.5, 2.6], FUSS: [1.2, .5, 2.6] },
    schnabelform: { lang: 3.8, hoch: 1.22, tief: 1.02, dick: .93, first: 1.9, kinn: 1.3, haken: .05 }, horn: w ? [160, 134, 120] : wi ? [178, 146, 128] : [104, 118, 136], spitz: w ? [92, 78, 70] : wi ? [90, 72, 64] : [52, 58, 70], lippe: w ? [128, 104, 92] : wi ? [132, 104, 92] : [84, 72, 74], borsten: .7,
    flbreit: 1.28, spann: 47, hand: .9, schwanz: 23, schwanzbreit: 1.5, stufe: -.10, beinfarbe: [126, 96, 86], lauf: .32,
    vh: { lied: "fink", laufen: .5, bogenflug: 1, flink: 2.4 } }, kleid),
  glsl: GLSL };
};
