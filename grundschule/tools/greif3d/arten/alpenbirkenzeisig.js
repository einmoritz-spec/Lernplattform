/* Alpenbirkenzeisig. Gemeinsames Gerüst in _singvogel.js: klein und rundlich, warmbraun und kräftig dunkel gestreift, karminrote Stirnkappe, schwarzer Kinnfleck und Zügel, winziger spitzer gelber Schnabel
   mit dunklem First, zwei helle Flügelbinden, helle gestreifte Flanken, gekerbter Schwanz, dunkle Beine. Männchen mit rosaroter Brust, Weibchen ohne */
"use strict";
const { mi, auf, V, rausch } = require("../rechnen.js"), vogel = require("./_singvogel.js");
module.exports = kleid => {
const w = kleid === "w", WEISS = [232, 226, 212], ROT = [158, 32, 44], ROT2 = [184, 52, 58], ROSA = [206, 104, 108], BRAUN = [144, 108, 74], BRAUN2 = [166, 128, 90], DUNKEL = [68, 50, 38], BEIGE = [208, 176, 134];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .95, breit: .3, heb: .16, ...extra });
const streif = (l, a, breite = .56) => auf(breite, breite + .08, rausch(l * .55 + 21, a * 1.9 + 5, 2.7));
const um = (v, p) => Math.acos(Math.max(-1, Math.min(1, v))) * (p[2] < 0 ? -1 : 1) * 3.6;
/* x, y vom Auge aus im Kopfmaß */
function kopffarbe({ x, y, z, r, q }) {
  const n = (r - .5) * .35, kurz = { breit: .25, heb: .11 };
  /* rote Stirnkappe */
  if (Math.hypot((x - .7) / 1.95, (y - 2.2) / 1.3, q / 2.4) + n * .6 < 1 && y > 1.1) return feder(V.mi(ROT, ROT2, z), { ...kurz, heb: .2 });
  /* schwarzer Kinnfleck unter dem Schnabel und Zügel */
  if (Math.hypot((x - 1.55) / 1.25, (y + 2.25) / 1.05, q / 1.5) + n < 1) return feder(V.mi([34, 28, 26], [52, 40, 34], z), { ...kurz, kehle: .5 });
  if (Math.hypot((x - 1.0) / 1.0, (y + .15 - .1 * x) / .38) + n < 1) return feder(V.mi([54, 40, 32], DUNKEL, z), kurz);
  let c = V.mi(BRAUN, BRAUN2, z);
  c = V.mi(c, [216, 188, 144], auf(1.3, .6, Math.hypot((x + .7) / 2.0, (y - .85) / .38) + n));
  c = V.mi(c, [112, 82, 58], auf(1.3, .6, Math.hypot((x + 1.5) / 1.4, (y + .45) / .7) + n) * .7);
  c = V.mi(c, [212, 184, 142], auf(1.2, .7, Math.hypot((x - .2) / 1.7, (y + 1.3) / .55) + n));
  /* Kehle und Halsseite hell beige, zur Brust rosa oder gestreift */
  c = V.mi(c, [214, 190, 154], auf(-1.9, -2.8, y + n) * auf(-3.6, -2.2, x));
  if (!w) c = V.mi(c, ROSA, auf(-2.9, -3.9, y + n) * auf(-4.2, -2.6, x) * .9);
  if (streif(y * 3 + x * .8, q * 2.4 + x * .3, .55) > .5 && (y > 1.0 || x < -2.6 || w && y < -2.8)) c = V.mi(c, DUNKEL, .75);
  return feder(c, { ...kurz, breit: .26, kehle: auf(-2.4, -3.2, y) });
}
const ruecken = ({ p, u, v, z, r }) => {
  let c = V.mi(BRAUN, BRAUN2, z);
  if (u < 2.4 + (r - .5)) c = V.mi([186, 160, 126], c, .35);
  if (streif(u * 1.2, um(v, p), .50) > .5) c = V.mi(c, DUNKEL, u < 2.4 ? .5 : .85);
  return feder(c, { breit: .32 });
};
const unten = ({ p, u, z, r, v }) => {
  let c = V.mi([214, 186, 148], WEISS, auf(5.0, 2.8, u + 1.2 * v + (r - .5)));
  c = V.mi(c, [186, 148, 106], auf(-.6, -.15, v) * .85);
  const seite = auf(-.80, -.50, v);
  if (!w) c = V.mi(c, V.mi(ROSA, [216, 130, 124], z), auf(3.6, 5.0, u + (r - .5) * 1.6) * auf(.25, -.2, v + (r - .5) * .3) * (.88 - .3 * auf(-.6, -1, v)));
  if (streif(u * 1.2, um(v, p), .51) > .5 && u > 1.2) c = V.mi(c, DUNKEL, .8 * seite * (w ? 1 : auf(6.0, 4.4, u)));
  return feder(V.m(c, .96 + .08 * z), { franse: 1, breit: .27, heb: .22, kehle: auf(5.6, 6.6, u) });
};
const hose = ({ z }) => feder(V.mi([196, 174, 142], [160, 134, 104], z), { franse: 1, heb: .2 });
const steiss = ({ z }) => feder(z > .78 ? [126, 102, 80] : V.mi(WEISS, [218, 208, 190], z), { breit: .34, heb: .12 });
const buerzel = ({ z }) => feder(z > .55 ? V.mi(DUNKEL, BRAUN, .3) : [188, 160, 124], { breit: .34, heb: .1 });
const borste = ({ z }) => feder(V.mi([104, 78, 52], [150, 118, 80], z), { breit: .13, heb: .05 });
const D = [62, 49, 40], SAUM = [178, 148, 112];
const GLSL = vogel.fluegel({
  hand: { c: D, kante: SAUM, kantebreit: .2 }, arm: { c: D, saum: SAUM, saumbreit: .15, spitze: BEIGE, spitzelang: .03 }, schirm: { c: [58, 44, 35], saum: [204, 172, 130], saumbreit: .28 }, handdecken: { c: D }, daumen: { c: D },
  grosse: { c: [60, 45, 35], spitze: [230, 206, 164], spitzelang: .2 }, mittlere: { c: [72, 53, 39], spitze: [220, 190, 146], spitzelang: .2 }, kleine: { c: BRAUN, mitte: DUNKEL, mittebreit: .4 },
  schulter: { c: BRAUN2, mitte: DUNKEL, mittebreit: .42, streu: .08 }, buerzel: { c: [150, 120, 88] }, unter: { c: [224, 212, 192] },
  schwanz: { alle: { c: D, kante: SAUM, kantebreit: .22 } }, schwanzunter: { c: [150, 134, 114] }
}, { bauch: [.50, .42, .32] });
return { name: "Alpenbirkenzeisig", laenge_cm: 12, spannweite_cm: 21, mcm: 1.3333,
  ...vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 13,
    kopf: 1.56, kopfmitte: [11.8, 24.4], aufrecht: 6, auge: 1.02, augenort: [7.8, 33.25], iris: [42, 26, 16], pupille: .75, ring: [150, 122, 92], feder: 1.42, kopffeder: 1.1,
    achse: [[-10.0, 9.8, 1.7, 2.2, 2.0], [-7.6, 10.8, 3.8, 4.6, 4.2], [-4.6, 12.0, 6.0, 6.9, 6.3], [-1.3, 13.3, 7.6, 8.4, 7.9], [2.0, 14.9, 8.3, 8.9, 8.6], [4.9, 16.7, 8.0, 8.5, 8.3], [7.4, 18.9, 7.0, 7.3, 7.2], [9.4, 21.4, 5.9, 6.1, 6.1]], bug: [6.8, 18.0], sk: { HUEFTE: [.4, 11.0], KNIE: [2.3, 8.0, 3.3], FERSE: [-1.8, 5.4, 2.7], FUSS: [1.2, .5, 2.7] },
    schnabelform: { lang: 2.9, hoch: .8, tief: .7, dick: .66, first: 2.8, kinn: 1.2, haken: .02 }, schnabelfarbe: (t, h, oben) => V.mi(V.mi([226, 176, 66], [96, 74, 50], oben ? auf(.6, .97, h) : 0), [78, 60, 44], auf(.68, .95, t)), lippe: [150, 118, 72], borsten: .75,
    flbreit: 1.46, spann: 44, hand: .86, schwanz: 19, schwanzbreit: 1.4, stufe: -.24, beinfarbe: [74, 58, 50], lauf: .3,
    vh: { lied: "schwatz", bogenflug: 1, flink: 2.9, picken_ast: .8, schlag: 13 } }, kleid),
  glsl: GLSL };
};
