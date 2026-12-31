/* Kleiber (caesia). Gemeinsames Gerüst in _singvogel.js: gedrungen und gestreckt, großer Kopf ohne Hals, langer gerader Meißelschnabel, kurzer Schwanz, kurze Beine mit kräftigen Zehen.
   Oben blaugrau, langer schwarzer Augenstrich vom Schnabel bis zur Schulter, weiße Wange und Kehle, orangebeige Unterseite, kastanienbraune Flanken, Unterschwanzdecken rostbraun mit weißen Spitzen,
   dunkle Schwingen mit blaugrauen Säumen, mittlere Steuerfedern blaugrau, äußere schwarz mit weißen Flecken. Klettert am Stamm, auch kopfunter */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), vogel = require("./_singvogel.js");
module.exports = kleid => {
const BG = [92, 118, 146], BG2 = [106, 132, 158], SCHW = [26, 27, 32], WEISS = [236, 234, 226], OR = [206, 146, 90], OR2 = [218, 164, 108], KA = [142, 70, 40];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .95, breit: .27, heb: .12, ...extra });
const zug = (P, x, y) => { let d = 9, s = 0; for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], [c, e] = P[i], u = c - a, v = e - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v))), h = Math.hypot(x - a - u * t, y - b - v * t); if (h < d) { d = h; s = i - 1 + t; } } return [d, s]; };
const STRICH = [[2.8, -.25], [1.2, -.02], [-.4, .06], [-2.0, -.08], [-3.4, -.6], [-5.2, -1.7]];
/* x, y vom Auge aus im Kopfmaß */
function kopffarbe({ x, y, z, r, q }) {
  const n = (r - .5) * .16, kurz = { breit: .22, heb: .08 }, [d, s] = zug(STRICH, x, y + n * .3), breit = .19 + .17 * s - .08 * auf(1.0, 2.4, x);
  if (d < breit) return feder(V.mi(SCHW, [40, 42, 50], z * z), kurz);
  const ueber = y > (x > 0 ? -.02 - .1 * x : x > -2 ? .03 * x : -.06 + .42 * (x + 2));
  if (ueber) return d < breit + .2 && x > -2.6 && x < 2.2 && z > .35 ? feder([168, 184, 198], { ...kurz, breit: .18 }) : feder(V.mi(BG, BG2, z), kurz);
  const orange = Math.max(auf(-2.3, -3.5, y + .25 * x + n * 2), auf(-2.0, -3.3, x + .4 * y + n * 2));
  const c = V.mi(V.mi(WEISS, [226, 222, 212], z * z), V.mi(OR, OR2, z), orange);
  return feder(c, { ...kurz, breit: .24, kehle: auf(-2.0, -2.8, y) });
}
const ruecken = ({ u, z, r }) => feder(V.mi(V.mi(BG, BG2, z), [96, 120, 142], auf(4, 2, u)), { breit: .32 });
const unten = ({ u, z, r, v }) => {
  let c = V.mi(OR, OR2, auf(3.0, 5.6, u + (r - .5))); c = V.mi(c, [224, 188, 146], auf(-.5, -.95, v) * auf(2.0, 4.0, u) * .5);
  /* Flanken kastanienbraun, hinten und hoch an der Seite */
  c = V.mi(c, KA, auf(4.4, 2.4, u + (r - .5) * 1.2) * auf(-.75, -.15, v + (r - .5) * .3));
  return feder(V.m(c, .95 + .1 * z), { franse: 1, breit: .25, heb: .18, kehle: auf(5.8, 6.8, u) });
};
const hose = ({ z }) => feder(V.mi(KA, [170, 100, 58], z), { franse: 1, heb: .2 });
const steiss = ({ z }) => z < .34 ? feder([232, 224, 208], { breit: .32, heb: .1 }) : feder(V.mi(KA, [116, 58, 36], z), { breit: .34, heb: .1 });
const buerzel = ({ z }) => feder(V.mi([106, 130, 152], BG2, z), { breit: .34, heb: .08 });
const borste = ({ z }) => feder(V.mi(SCHW, [210, 208, 200], z > .7 ? 1 : 0), { breit: .12, heb: .03 });
const GLSL = vogel.fluegel({
  hand: { c: [58, 62, 72], aussen: [112, 132, 152], aussenstark: .7 }, arm: { c: [58, 66, 80], aussen: [102, 126, 148], aussenstark: .9 }, schirm: { c: [100, 124, 146], saum: [72, 84, 102], saumbreit: .14 },
  handdecken: { c: [70, 82, 100] }, daumen: { c: [46, 50, 60] }, grosse: { c: [82, 102, 124], aussen: BG, aussenstark: .8, spitze: [68, 82, 102], spitzelang: .10 }, mittlere: { c: BG, streu: .06 }, kleine: { c: BG, streu: .06 }, schulter: { c: BG, streu: .06 },
  buerzel: { c: BG2 }, unter: { c: [150, 140, 134] },
  schwanz: { alle: { c: [32, 34, 40], spitze: [128, 144, 160], spitzelang: .16 }, innen: { c: [108, 132, 154] }, 4: { c: [32, 34, 40], innenfahne: [228, 228, 224], spitze: [128, 144, 160], spitzelang: .15 }, aussen: { c: [32, 34, 40], spitze: [200, 204, 206], spitzelang: .34 } }, schwanzunter: { c: [70, 70, 76] }
}, { bauch: [.45, .30, .18] });
const o = vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 43, klettern: -1,
    kopf: 1.48, kopfmitte: [10.6, 18.4], kopfhoch: .9, aufrecht: 4, kehle: 1, ringbreit: .45, kopfweit: [6, 4], augenort: [7.85, 33.0], auge: .9, iris: [44, 26, 18], pupille: .72, ring: [70, 62, 60], feder: 1.15, kopfzone: [26.6, 27.8],
    achse: [[-11.0, 10.2, 1.8, 2.0, 2.2], [-8.6, 10.8, 3.8, 4.2, 4.4], [-5.6, 11.6, 5.6, 6.2, 6.4], [-2.2, 12.4, 6.9, 7.4, 7.7], [1.4, 13.2, 7.5, 7.9, 8.3], [4.6, 14.2, 7.3, 7.5, 8.0], [6.8, 15.4, 6.9, 7.0, 7.3], [8.6, 16.8, 6.4, 6.3, 6.5]],
    bug: [6.6, 16.2], sk: { HUEFTE: [.4, 9.2], KNIE: [2.4, 6.4, 3.4], FERSE: [-1.8, 4.2, 2.8], FUSS: [1.2, .5, 3.0] },
    schnabelform: { lang: 4.9, hoch: .66, tief: .62, dick: .6, first: 2.6, kinn: 1.0, haken: -.06 }, schnabelfarbe: (t, h, oben) => oben ? V.mi([66, 76, 92], [34, 36, 44], auf(.3, .8, t)) : V.mi([168, 178, 190], [44, 48, 58], auf(.45, .9, t)), lippe: [70, 70, 80], borsten: .5,
    flrichtung: [-.94, -.34], flbreit: 1.4, flz: .76, hand: .9, spann: 46, schwanz: 16.5, schwanzbreit: 1.7, stufe: -.02, sdeck: 7.0, beinfarbe: [150, 118, 86], lauf: .36, fuss: 1.2,
    vh: { lied: "meise", flink: 3, picken_ast: 1.6, bogenflug: .7, kopfunter: 1, kletter: { nick: -.04, duck: 3.4, kn: .22, weit: [5, 10], hoch: 1.6, luft: .09, pause: .22, frei: 1.6 } },
    ansichten: { seite: [0, 3, [0, 15, 0], 27, {}], schraeg: [38, 6, [0, 15, 0], 27, { kd: -.2 }] }, gewichte: { singen: 1.3, picken: 2.4 } }, kleid);
o.bein.krallen = [1.3, 1.5, 1.3]; o.bein.hinten = [2.1, 1.9];
return { name: "Kleiber", laenge_cm: 14, spannweite_cm: 24, mcm: 1.1429, ...o, glsl: GLSL };
};
