/* Beutelmeise. Gemeinsames Gerüst in _singvogel.js: hellgrauer, fast weißer Kopf mit breiter schwarzer Maske (Stirn, Auge, bis hinter das Ohr, hinten breiter), weiße Kehle, rostroter Vorderrücken,
   rahmbeige Unterseite (Männchen mit rostigen Brustflecken), kastanienbraune Flügeldecken mit hellen Spitzen, dunkle Schwingen und Schwanzfedern mit rahmweißen Säumen, spitzer grauer Schnabel,
   kräftige blaugraue Beine. Weibchen matter: schmalere Maske, grauerer Kopf, brauner Rücken */
"use strict";
const { mi, auf, V, rausch } = require("../rechnen.js"), vogel = require("./_singvogel.js");
module.exports = kleid => {
const w = kleid === "w";
const SCHW = [30, 25, 26], KOPF = w ? [184, 172, 154] : [216, 214, 210], KOPF2 = w ? [166, 152, 134] : [198, 197, 195], WEISS = [240, 237, 230];
const ROST = w ? [150, 104, 70] : [140, 66, 34], ROST2 = w ? [164, 118, 80] : [162, 84, 44], RUECK = [180, 134, 90], BEIGE = [224, 198, 162], HELL = [236, 222, 198];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .95, breit: .28, heb: .14, ...extra });
const zug = (P, x, y) => { let d = 9; for (let i = 1; i < P.length; i++) { const [a, b, r] = P[i - 1], [c, e, s] = P[i], u = c - a, v = e - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v))); d = Math.min(d, Math.hypot(x - a - u * t, y - b - v * t) - (r + (s - r) * t)); } return d; };
const k = w ? .74 : 1, MASKE = [[2.4, .05, .45 * k], [1.3, .05, .8 * k], [0, -.02, .9 * k], [-1.3, -.35, 1.15 * k], [-2.5, -.75, .85 * k], [-3.4, -1.0, .1]];
/* x, y vom Auge aus im Kopfmaß */
function kopffarbe({ x, y, z, r }) {
  const n = (r - .5) * .36, kurz = { breit: .22, heb: .1 };
  if (zug(MASKE, x, y) + n * .5 < 0) return feder(V.mi(SCHW, [52, 40, 36], z * z), kurz);
  /* rostiger Rand über der Stirnmaske beim Männchen */
  if (!w && x > .7 && zug(MASKE, x, y) < .3 + n && y > .3) return feder([146, 82, 46], kurz);
  if (y < -.9 + n && x > -2.6) return feder(V.mi(WEISS, HELL, auf(-2.6, -4.2, y + n)), { ...kurz, kehle: auf(-2.2, -3, y) });
  let c = V.mi(KOPF, KOPF2, z * z);
  c = V.mi(c, [232, 230, 226], auf(.8, 0, Math.abs(y - 1.4)) * .6);
  c = V.mi(c, ROST, auf(-4.2, -5.4, x + n * 2 - .2 * y) * auf(-3.0, -2.0, y));
  return feder(c, kurz);
}
const ruecken = ({ u, z, r }) => { const g = u + (r - .5) * 1.2;
  let c = V.mi(RUECK, z > .86 ? [204, 146, 96] : z < .16 ? [104, 48, 28] : V.mi(ROST, ROST2, z), auf(2.6, 4.0, g)); c = V.mi(c, KOPF2, auf(6.6, 7.4, g)); return feder(c, { breit: .32 }); };
const unten = ({ u, z, r, v, p }) => {
  let c = V.mi(BEIGE, HELL, auf(3.0, 1.2, u + v)); c = V.mi(c, [232, 220, 200], auf(4.8, 6.2, u)); c = V.mi(c, [206, 168, 124], auf(-.45, .15, v) * auf(6, 4.5, u));
  if (!w && u > 3.6 && u < 6.2 && z < .7 && rausch(p[0] * 1.1, p[1] * 1.1, p[2] * 1.1) > .6) c = V.mi(c, ROST2, .6);
  return feder(V.m(c, .96 + .08 * z), { franse: 1, breit: .26, heb: .2, kehle: auf(5.6, 6.6, u) });
};
const hose = ({ z }) => feder(V.mi([214, 188, 152], [198, 170, 132], z), { franse: 1, heb: .2 });
const steiss = ({ z }) => feder(V.mi([238, 226, 204], [226, 210, 184], z), { breit: .34, heb: .1 });
const buerzel = ({ z }) => feder(V.mi([196, 164, 122], [184, 148, 108], z), { breit: .34, heb: .08 });
const borste = ({ z }) => feder(V.mi(SCHW, [70, 56, 50], z), { breit: .12, heb: .05 });
const DK = [52, 40, 36], SAUM = [226, 214, 192], AF = { c: [54, 45, 42], kante: [190, 174, 150], kantebreit: .24 };
const GLSL = vogel.fluegel({
  hand: { c: [52, 44, 42], kante: [206, 196, 178], kantebreit: .28 }, arm: { c: [56, 44, 38], aussen: [206, 184, 150], aussenstark: .7, mitte: [56, 42, 36], mittebreit: .2 },
  schirm: { c: [58, 42, 34], saum: [224, 198, 156], saumbreit: .34 }, handdecken: { c: DK, saum: [176, 146, 110], saumbreit: .16 }, daumen: { c: DK },
  grosse: { c: [w ? 128 : 106, 58, 32], spitze: [222, 188, 140], spitzelang: .17 }, mittlere: { c: ROST, streu: .14, mitte: [96, 46, 28], mittebreit: .18, spitze: [196, 134, 84], spitzelang: .14 }, kleine: { c: ROST2, streu: .16, saum: [196, 138, 90], saumbreit: .16 }, schulter: { c: ROST2, streu: .16, mitte: ROST, mittebreit: .2, saum: [206, 150, 100], saumbreit: .16 }, buerzel: { c: [192, 160, 118] }, unter: { c: [232, 220, 198] },
  schwanz: { alle: AF, innen: { c: [78, 66, 58] }, aussen: { c: [66, 56, 52], aussen: [210, 196, 172], aussenstark: .7 } }, schwanzunter: { c: [130, 118, 102] }
}, { bauch: [.48, .40, .28] });
const art = vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: w ? 7 : 6,
    kopf: 1.62, kopfmitte: [9.9, 24.2], kopfhoch: .92, kopfbreit: 1.05, kehle: .8, kopfweit: [6, 4], winkel: 9.5, aufrecht: 10, augenort: [7.8, 32.95], auge: 1.08, ringbreit: .34, iris: [46, 28, 20], pupille: .72, ring: [72, 56, 50], feder: 1.22,
    achse: [[-10.4, 10.2, 2.0, 2.5, 2.3], [-8.0, 11.3, 4.2, 5.0, 4.6], [-5.1, 12.5, 6.6, 7.4, 7.0], [-1.8, 13.8, 8.3, 8.8, 8.5], [1.6, 15.4, 9.0, 9.3, 9.0], [4.4, 17.3, 8.7, 9.1, 8.7], [6.4, 19.5, 8.0, 8.0, 7.9], [8.0, 21.8, 7.0, 6.5, 6.8]], bug: [6.8, 18.5],
    sk: { HUEFTE: [.4, 11.6], KNIE: [2.4, 8.2, 3.4], FERSE: [-1.8, 5.4, 2.9], FUSS: [1.2, .5, 3.0] },
    schnabelform: { lang: 3.5, hoch: .6, tief: .46, dick: .44, first: 3.5, kinn: 1.05, haken: .02 }, horn: [72, 72, 80], spitz: [44, 42, 48], lippe: [66, 56, 58], borsten: .6,
    flbreit: 1.55, spann: 44, hand: .84, schwanz: 22, schwanzbreit: 1.5, stufe: -.09, beinfarbe: [86, 94, 110], lauf: .4, fuss: 1.12,
    vh: { lied: "fein", singen: { offen: .25 }, flink: 3, picken_ast: 1.4, bogenflug: .7, fluegelzucken: .5 } }, kleid);
return { name: "Beutelmeise", laenge_cm: 11, spannweite_cm: 18, mcm: 1.4545,
  ...art,
  glsl: GLSL };
};
