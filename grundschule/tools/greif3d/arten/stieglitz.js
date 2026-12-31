/* Stieglitz. Gemeinsames Gerüst in _singvogel.js: rote Gesichtsmaske mit schwarzem Zügel, weiße Wange, schwarzer Scheitel mit Halshaken bis an die Halsseite, warmbrauner Rücken,
   weiße Unterseite mit braunen Brustseiten, schwarze Flügel mit breitem leuchtend gelbem Feld und weißen Spitzen, weißer Bürzel, schwarzer gekerbter Schwanz mit weißen Flecken, langer spitzer elfenbeinfarbener Schnabel */
"use strict";
const { mi, auf, V, rausch } = require("../rechnen.js"), vogel = require("./_singvogel.js");
module.exports = kleid => {
const WEISS = [236, 232, 224], SCHW = [30, 27, 28], ROT = [168, 30, 24], ROT2 = [188, 44, 30], BRAUN = [142, 106, 72], BRAUN2 = [156, 118, 82], FLANKE = [182, 134, 86], GELB = [244, 196, 14];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .95, breit: .28, heb: .14, ...extra });
/* x, y vom Auge aus im Kopfmaß */
function kopffarbe({ x, y, z, r, q }) {
  const n = (r - .5) * .3, kurz = { breit: .24, heb: .1 }, weiss = () => feder(V.mi(WEISS, [222, 218, 210], z * z), { ...kurz, breit: .26 });
  /* schwarzer Zügel vom Schnabel ums Auge */
  const mitte = q < .75 && y > -.25 + n;
  if (x > -.6 && x < 3.2 && !mitte && Math.hypot((y + .1 - .06 * x) / (x > 1.7 ? .75 : .46), Math.max(0, -x) / .8) < 1 + n * .4) return feder(V.mi(SCHW, [44, 36, 36], z), kurz);
  /* rote Maske: Stirn, rund ums Auge nach vorn und unters Kinn */
  if (x > -1.0 + n + .5 * auf(1.0, 2.0, y) && y < 2.75 - .35 * auf(.8, 0, x) + n && y > -3.1 + n + .35 * auf(1.2, -.6, x)) return feder(V.mi(ROT, ROT2, z), kurz);
  /* schwarzer Scheitel, dahinter der Haken an der Halsseite hinab */
  if (y > 2.05 + n + .25 * auf(-.6, .8, x) && x < .9 && x > -3.6 && q < 2.6) return feder(V.mi(SCHW, [46, 40, 40], z), kurz);
  const hx = -3.55 - .30 * Math.sin(Math.PI * auf(-3.6, 2.6, y));
  if (y > -3.3 + n && y < 2.9 && Math.abs(x - hx + n * .4) < .62 + .25 * auf(-1, 2.4, y)) return feder(V.mi(SCHW, [46, 40, 40], z), kurz);
  if (x < hx && y > -2.2 + n) return x > hx - 1.3 && y < 1.6 ? weiss() : feder(V.mi(BRAUN, BRAUN2, z), { breit: .28 });
  if (y < -3.0 - .25 * Math.max(0, -x) + n * 2 && x < -.2) return feder(V.mi(V.mi(WEISS, FLANKE, auf(-1.6, -3.4, x)), BRAUN2, auf(-3.8, -5, x)), { breit: .3, kehle: auf(-2.2, -3, y) });
  if (x < -5.2) return feder(V.mi(BRAUN, BRAUN2, z), { breit: .28 });
  return { ...weiss(), kehle: auf(-2.2, -3, y) };
}
const ruecken = ({ u, z, r }) => u < 2.6 + (r - .5) ? feder(V.mi(WEISS, [206, 190, 170], z), { breit: .34 }) : feder(V.mi(BRAUN, BRAUN2, z), { breit: .32 });
const unten = ({ u, z, r, v }) => {
  /* braune Brustflecken an den Seiten, die Mitte bleibt weiß */
  const b = Math.max(auf(1.5, .75, Math.hypot((u - 5.6) / 1.5, (v + .28) / .55) + (r - .5) * .5), auf(1.4, .7, Math.hypot((u - 3.4) / 2.0, (v - .12) / .42) + (r - .5) * .5));
  return feder(V.m(V.mi(WEISS, V.mi(FLANKE, BRAUN, z * .5), b * auf(-.92, -.6, v)), .96 + .08 * z), { franse: 1, breit: .26, heb: .18, kehle: auf(5.6, 6.6, u) });
};
const hose = ({ z }) => feder(V.mi([204, 178, 148], [190, 162, 132], z), { franse: 1, heb: .2 });
const steiss = ({ z }) => feder(V.mi(WEISS, [220, 214, 202], z), { breit: .34, heb: .1 });
const buerzel = ({ z }) => feder(V.mi([224, 214, 198], [196, 180, 160], z), { breit: .34, heb: .08 });
const borste = ({ z }) => feder(V.mi([120, 24, 22], [70, 24, 24], z), { breit: .13, heb: .05 });
const GLSL = vogel.fluegel({
  hand: { c: SCHW, basis: GELB, basislang: .42, aussen: GELB, aussenstark: .9, aussenbis: .55, spitze: WEISS, spitzelang: .06, streu: .04 },
  arm: { c: SCHW, basis: GELB, basislang: .56, aussen: GELB, aussenstark: .95, aussenbis: .7, spitze: WEISS, spitzelang: .09, streu: .04 },
  schirm: { c: [34, 30, 30], spitze: WEISS, spitzelang: .15 }, handdecken: { c: SCHW }, daumen: { c: SCHW },
  grosse: { c: SCHW, spitze: GELB, spitzelang: .48, streu: .03 }, mittlere: { c: SCHW }, kleine: { c: [40, 32, 30] }, schulter: { c: BRAUN2, streu: .07 }, buerzel: { c: [216, 204, 186] }, unter: { c: [214, 206, 188] },
  schwanz: { alle: { c: SCHW, spitze: WEISS, spitzelang: .10 }, 4: { spitze: WEISS, spitzelang: .2 }, aussen: { c: [34, 30, 32], innenfahne: WEISS, spitze: [34, 30, 32], spitzelang: .28 } }, schwanzunter: { c: [70, 64, 62] }
}, { bauch: [.50, .46, .40] });
return { name: "Stieglitz", laenge_cm: 12.5, spannweite_cm: 23, mcm: 1.28,
  ...vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 11,
    kopf: 1.5, kopfmitte: [11.5, 24.5], kopfhoch: .96, kopfbreit: 1.04, kehle: .9, kopfweit: [6, 4], ringbreit: .55, aufrecht: 8, auge: .98, augenort: [7.75, 32.95], iris: [52, 30, 18], pupille: .7, ring: [44, 28, 26],
    achse: [[-10.0, 9.7, 1.6, 2.0, 1.9], [-7.6, 10.7, 3.5, 4.2, 3.9], [-4.6, 11.9, 5.6, 6.4, 5.9], [-1.2, 13.2, 7.2, 7.9, 7.4], [2.2, 14.7, 7.9, 8.4, 8.1], [5.2, 16.6, 7.6, 8.0, 7.8], [7.7, 18.9, 7.3, 6.7, 6.7], [9.3, 21.6, 6.6, 5.5, 5.7]], bug: [7.0, 17.8], sk: { HUEFTE: [.4, 11.0], KNIE: [2.2, 8.0, 3.2], FERSE: [-1.8, 5.5, 2.6], FUSS: [1.2, .5, 2.6] },
    schnabelform: { lang: 4.2, hoch: 1.05, tief: .9, dick: .72, first: 4.5, kinn: 1.05, haken: .02 }, schnabelfarbe: (t, h, oben) => V.mi(V.mi([222, 192, 176], [236, 218, 202], oben ? 1 - h : .6), [78, 62, 60], auf(.74, .97, t)), lippe: [168, 130, 122], borsten: .5,
    flbreit: 1.34, spann: 46, hand: .9, schwanz: 19, schwanzbreit: 1.45, stufe: -.2, beinfarbe: [166, 126, 110], lauf: .3,
    vh: { lied: "schwatz", bogenflug: 1, flink: 2.6, picken_ast: .6, schlag: 12 } }, kleid),
  glsl: GLSL };
};
