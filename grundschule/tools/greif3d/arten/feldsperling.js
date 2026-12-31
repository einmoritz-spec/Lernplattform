/* Feldsperling. Gemeinsames Gerüst in _singvogel.js: kleiner und feiner als der Haussperling. Ganz kastanienbrauner Scheitel bis in den Nacken, weiße Wange mit großem schwarzem Fleck, weißes Halsband,
   schwarzer Zügel und kleiner Kinnlatz, gelbbrauner Rücken mit schwarzen Längsstreifen, zwei helle Flügelbinden, beige Flanken. Männchen und Weibchen sehen gleich aus */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), vogel = require("./_singvogel.js");
module.exports = kleid => {
const SCHW = [32, 28, 29], KA = [112, 54, 36], KA2 = [128, 66, 44], WANGE = [214, 212, 204], BRUST = [182, 158, 128], BAUCH = [200, 178, 148], FLANKE = [166, 124, 84];
const RUECK = [146, 98, 58], RUECK2 = [164, 118, 74], SAUM = [190, 150, 102], MITTE = [36, 27, 24];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .95, breit: .28, heb: .14, ...extra });
/* x, y vom Auge aus im Kopfmaß, q Abstand von der Mitte */
function kopffarbe({ x, y, z, r, q }) {
  const n = (r - .5) * .26, kurz = { breit: .23, heb: .1 }, kehle = auf(-2.2, -3, y), weiss = () => feder(V.mi(WANGE, [196, 193, 184], z * z), { ...kurz, breit: .25, kehle });
  const brust = () => feder(V.mi(BRUST, BAUCH, auf(-.4, .6, x) * .5 + .4 * z), { breit: .26, franse: 1, heb: .18, kehle });
  /* kleiner Latz: am Kinn schmal, endet auf der Kehle */
  const bx = x - (.95 + .24 * y); if (y < -.55 && y > -3.9 + n * 3 && bx > -.85 + n && q < 1.35 + n) return feder(y < -3.1 && z > .5 ? BRUST : V.mi(SCHW, [52, 44, 42], z), { ...kurz, kehle });
  /* Zügel und schmaler Streif durchs Auge */
  if (x > -.35 && y > -.65 - .12 * x + n * .3 && y < (x > .7 ? .66 : .4) + n * .3) return feder(SCHW, kurz);
  /* schwarzer Wangenfleck */
  if (Math.hypot((x + 1.9) / 1.2, (y + 1.6) / .8) < 1 + n) return feder(V.mi(SCHW, [54, 46, 44], z), kurz);
  /* Kappe bis knapp über das Auge, hinten tief in den Nacken */
  const kante = .42 + .2 * auf(.2, 1.4, x) - 1.9 * auf(-3.0, -4.8, x);
  if (y > kante + n) return feder(V.mi(KA, KA2, z), kurz);
  /* Halsband zieht in den Nacken */
  if (x < -3.6 && x > -5.8 && y < -.5 + n * 2 && y > -2.3 + n * 2 && q > .9) return weiss();
  if (x < -4.1 + n * 2 && y < -1.6 && y > -5 && q < 3.4 || x < -5.2 && y > -5) return feder(V.mi(RUECK, RUECK2, z), { typ: 1, mc: MITTE, w: 1.3, rand: SAUM, randb: .1, franse: .7, breit: .34 });
  /* weiße Wange und Halsband */
  if (y > -3.5 + .25 * x + n * 2 || x < -2.9 && y > -3.4 + n) return weiss();
  return brust();
}
const ruecken = ({ u, z, r, zz }) => u < 2.3 + (r - .5) ? feder(V.mi([124, 110, 92], [138, 122, 102], z), { breit: .34 }) : feder(V.mi(RUECK, RUECK2, z), { typ: 1, mc: MITTE, w: 1.55, rand: SAUM, randb: zz() < .5 ? .22 : .08, franse: .7, breit: .42, heb: .2 });
const unten = ({ u, z, r, v }) => {
  let c = V.mi(BRUST, BAUCH, auf(5.6, 3.0, u + (r - .5))); c = V.mi(c, FLANKE, auf(-.7, -.05, v) * .9); c = V.m(c, .95 + .1 * z);
  return feder(c, { breit: .26, franse: 1, heb: .18, kehle: auf(5.6, 6.6, u) });
};
const hose = ({ z }) => feder(V.mi([166, 144, 118], [150, 128, 104], z), { franse: 1, heb: .2 });
const steiss = ({ z }) => feder(V.mi([214, 208, 196], [196, 188, 174], z), { breit: .34, heb: .1 });
const buerzel = ({ z }) => feder(V.mi([138, 108, 76], [152, 122, 86], z), { breit: .34, heb: .08 });
const borste = ({ z }) => feder(V.mi([28, 26, 28], [50, 46, 46], z), { breit: .13, heb: .05 });
const D = [54, 42, 35], S1 = [150, 92, 52], S2 = [188, 146, 98], W = [234, 228, 212];
const GLSL = vogel.fluegel({
  hand: { c: D, kante: [156, 118, 82], kantebreit: .28, kanteab: .2 }, arm: { c: D, aussen: S1, aussenstark: .6, saum: S2, saumbreit: .16, mitte: [44, 34, 30], mittebreit: .42 },
  schirm: { c: S1, saum: S2, saumbreit: .16, mitte: [34, 26, 24], mittebreit: .76 }, handdecken: { c: [62, 48, 38], saum: [140, 104, 72], saumbreit: .14 }, daumen: { c: D },
  grosse: { c: S1, saum: S2, saumbreit: .12, mitte: [34, 26, 24], mittebreit: .72, spitze: W, spitzelang: .15 }, mittlere: { c: D, spitze: W, spitzelang: .28, streu: .05 },
  kleine: { c: [134, 76, 46], saum: [156, 100, 64], saumbreit: .14, streu: .12 }, schulter: { c: MITTE, aussen: RUECK2, aussenstark: .95, kante: SAUM, kantebreit: .24, kanteab: .15, streu: .1 },
  buerzel: { c: [144, 114, 80] }, unter: { c: [190, 180, 166] },
  schwanz: { alle: { c: [76, 62, 52], kante: [138, 116, 92], kantebreit: .22 }, innen: { c: [100, 84, 68], mitte: [64, 50, 42], mittebreit: .2 } }, schwanzunter: { c: [150, 138, 124] }
}, { bauch: [.40, .36, .32] });
return { name: "Feldsperling", laenge_cm: 13.5, spannweite_cm: 21, mcm: 1.1852,
  ...vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 12,
    kopf: 1.52, kopfmitte: [11.1, 25.3], kehle: 1, kopfbreit: 1.14, kopfhoch: .97, aufrecht: 7, auge: .98, augenort: [7.8, 33.0], ringbreit: .42, iris: [100, 52, 28], pupille: .62, ring: [126, 100, 84],
    achse: [[-9.8, 10.0, 1.8, 2.2, 2.1], [-7.4, 11.0, 3.9, 4.6, 4.3], [-4.4, 12.2, 6.0, 6.8, 6.3], [-1.0, 13.5, 7.6, 8.2, 7.8], [2.4, 15.1, 8.3, 8.6, 8.4], [5.5, 17.0, 8.0, 8.1, 8.1], [8.0, 19.4, 7.8, 7.0, 7.4], [10.1, 22.2, 6.9, 5.9, 6.5]], bug: [7.0, 18.2], sk: { HUEFTE: [.4, 11.2], KNIE: [2.2, 8.0, 3.4], FERSE: [-1.8, 5.4, 2.8], FUSS: [1.2, .5, 2.8] },
    schnabelform: { lang: 3.4, hoch: 1.45, tief: 1.22, dick: 1.18, first: 1.45, kinn: 1.3, haken: .12 }, horn: [40, 37, 40], spitz: [22, 21, 24], lippe: [66, 54, 50], borsten: .6,
    flbreit: 1.36, spann: 44, hand: .86, schwanz: 20.5, schwanzbreit: 1.55, stufe: -.09, beinfarbe: [146, 110, 94], lauf: .33,
    vh: { lied: "schwatz", bogenflug: .5, flink: 2.6, picken_ast: .3 } }, kleid),
  glsl: GLSL };
};
