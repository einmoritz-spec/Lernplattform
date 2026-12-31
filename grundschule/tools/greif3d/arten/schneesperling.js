/* Schneesperling. Gemeinsames Gerüst in _singvogel.js: groß und gestreckt mit langen Flügeln, Haltung flach. Grauer Kopf, dunkler Zügel, erdbrauner, fein gestrichelter Rücken, weißliche Unterseite,
   großes weißes Flügelfeld neben schwarzen Handschwingen, weißer Schwanz mit schwarzer Mitte und dunklem Endrand, dunkle Beine. Sommer: schwarzer Schnabel und Kehlfleck.
   Winter (winter): orangegelber Schnabel mit dunkler Spitze, Kehlfleck unter hellen Säumen verdeckt, Kopf bräunlich grau */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), vogel = require("./_singvogel.js");
module.exports = kleid => {
const wi = kleid === "winter";
const GR = wi ? [138, 128, 118] : [106, 108, 114], GR2 = wi ? [150, 140, 130] : [120, 122, 129], SCHW = [34, 31, 33], WANGE = wi ? [164, 157, 148] : [134, 136, 141];
const BRUST = wi ? [200, 195, 185] : [192, 190, 186], BAUCH = [226, 222, 212], RUECK = wi ? [138, 100, 70] : [122, 82, 54], RUECK2 = wi ? [156, 116, 82] : [140, 96, 64], MITTE = [66, 47, 36], SAUM = wi ? [190, 162, 126] : [168, 138, 108];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .95, breit: .28, heb: .14, ...extra });
/* x, y vom Auge aus im Kopfmaß, q Abstand von der Mitte */
function kopffarbe({ x, y, z, r, q }) {
  const n = (r - .5) * .34, kurz = { breit: .23, heb: .1 }, kehle = auf(-2.2, -3, y), grau = (c, c2 = c) => feder(V.mi(c, c2, z), { ...kurz, breit: .26, kehle });
  /* Kehlfleck: am Kinn schmal, unten breiter, ausgefranst */
  const bx = x - (.9 + .22 * y); if (y < -.65 && y > -4.6 + n * 4 && bx > -.9 + n * 1.5 && q < (y > -2.6 ? 1.35 : 1.9) + n) { if (!wi && !(y < -3.4 && z > .55)) return feder(V.mi(SCHW, [54, 50, 54], z), { ...kurz, kehle }); if (wi && z > .8) return grau([96, 90, 86]); if (wi) return grau([208, 204, 194], BRUST); }
  /* dunkler Zügel, heller Fleck unter dem Auge */
  if (x > -.1 && x < 2.6 && y > -.55 - .1 * x + n * .3 && y < .42 - .1 * x + n * .3) return feder(wi ? V.mi([92, 84, 80], [118, 110, 102], z) : V.mi([46, 42, 46], [72, 68, 72], z), kurz);
  if (Math.hypot((x + .45) / .8, (y + .95) / .4) < 1 + n) return grau([188, 188, 186], WANGE);
  if (x < -4.6 + n * 2 && y > -5 && q < 3.4) return feder(V.mi(RUECK, RUECK2, z), { typ: 1, mc: MITTE, w: .8, rand: RUECK2, randb: 0, franse: .7, breit: .34 });
  if (y > -.1 + n * 2) return grau(GR, GR2);
  if (y > -3.3 + n * 3) return grau(WANGE, GR2);
  return feder(V.mi(BRUST, BAUCH, auf(-3.5, -5, y) * .6 + .3 * z), { breit: .26, franse: 1, heb: .18, kehle });
}
const ruecken = ({ u, z, r, zz }) => u < 2.0 + (r - .5) ? feder(V.mi([92, 76, 62], [110, 92, 74], z), { breit: .34 }) : feder(V.mi(RUECK, RUECK2, z), { typ: 1, mc: MITTE, w: .9, rand: V.mi(RUECK, SAUM, .4), randb: zz() < .25 ? .08 : 0, franse: .8, breit: .38, heb: .2 });
const unten = ({ u, z, r, v }) => { let c = V.mi(BRUST, BAUCH, auf(6.0, 3.8, u + (r - .5))); c = V.mi(c, [178, 166, 150], auf(-.45, .1, v) * .55); return feder(V.m(c, .96 + .08 * z), { breit: .26, franse: 1, heb: .18, kehle: auf(5.6, 6.6, u) }); };
const hose = ({ z }) => feder(V.mi([212, 207, 196], [192, 186, 174], z), { franse: 1, heb: .2 });
const steiss = ({ z }) => feder(V.mi([238, 236, 228], [224, 220, 212], z), { breit: .34, heb: .1 });
const buerzel = ({ z }) => feder(V.mi([96, 78, 64], [116, 96, 78], z), { breit: .34, heb: .08 });
const borste = ({ z }) => feder(wi ? [112, 102, 94] : V.mi([34, 32, 34], [58, 54, 56], z), { breit: .13, heb: .05 });
const S = [36, 33, 35], W = [240, 238, 231], DB = [66, 52, 42], SB = [168, 136, 104];
const GLSL = vogel.fluegel({
  hand: { c: S, kante: [130, 118, 106], kantebreit: .16, kanteab: .2, nach: i => i < 3 ? { basis: W, basislang: .4 } : {} }, arm: { c: W, streu: .03, spitze: S, spitzelang: .22, nach: i => i > 6 ? { c: DB, saum: SB, saumbreit: .2 } : {} },
  schirm: { c: [56, 45, 39], saum: SB, saumbreit: .24, mitte: S, mittebreit: .5 }, handdecken: { c: W, streu: .03, spitze: S, spitzelang: .35 }, daumen: { c: S },
  grosse: { c: W, streu: .03, nach: i => i > 6 ? { c: [108, 76, 52], saum: SB, saumbreit: .22, mitte: DB, mittebreit: .6, streu: .1 } : {} }, mittlere: { c: [124, 86, 58], mitte: DB, mittebreit: .4, spitze: W, spitzelang: .18 },
  kleine: { c: [130, 90, 60], saum: [142, 103, 72], saumbreit: .14 }, schulter: { c: RUECK, mitte: MITTE, mittebreit: .36, saum: [146, 108, 78], saumbreit: .12, streu: .12 }, buerzel: { c: [100, 82, 66] }, unter: { c: W },
  schwanz: { alle: { c: W, streu: .03, spitze: S, spitzelang: .1 }, innen: { c: S, kante: [130, 118, 106], kantebreit: .2 }, 1: { c: S, spitze: S }, aussen: { c: W, spitze: [120, 110, 100], spitzelang: .06 } }, schwanzunter: { c: [228, 226, 220] }
}, { bauch: [.55, .53, .48] });
return { name: "Schneesperling", laenge_cm: 18, spannweite_cm: 36, mcm: .8889,
  ...vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 13,
    kopf: 1.34, kopfmitte: [13.3, 24.2], aufrecht: 2, auge: .95, augenort: [7.8, 33.3], iris: [52, 32, 22], pupille: .68, ring: wi ? [132, 122, 112] : [88, 84, 86],
    achse: [[-10.4, 10.2, 1.7, 2.1, 2.0], [-7.8, 11.0, 3.7, 4.4, 4.1], [-4.8, 12.0, 5.7, 6.4, 6.0], [-1.4, 13.2, 7.1, 7.7, 7.3], [2.2, 14.6, 7.6, 8.1, 7.9], [5.6, 16.4, 7.3, 7.6, 7.5], [8.4, 18.6, 6.4, 6.5, 6.5], [10.8, 21.2, 5.3, 5.3, 5.3]], bug: [7.6, 17.4], sk: { HUEFTE: [.4, 11.0], KNIE: [2.2, 8.0, 3.2], FERSE: [-1.8, 5.5, 2.6], FUSS: [1.2, .5, 2.6] },
    schnabelform: { lang: 3.6, hoch: 1.1, tief: .9, dick: .95, first: 1.6, kinn: 1.35, haken: .08 }, horn: wi ? [224, 156, 52] : [42, 40, 44], spitz: wi ? [80, 60, 42] : [22, 21, 24],
    schnabelfarbe: wi ? (t, h, oben) => V.mi(oben ? [220, 150, 48] : [236, 180, 76], [70, 52, 38], auf(.66, .9, t)) : undefined,
    lippe: wi ? [170, 120, 60] : [60, 52, 52], borsten: .6,
    flbreit: 1.28, flz: 1.0, spann: 56, hand: 1.08, schwanz: 21.5, schwanzbreit: 1.6, stufe: -.08, beinfarbe: [52, 45, 43], lauf: .34,
    vh: { lied: "schwatz", laufen: .8, bogenflug: .5, flink: 2.3 } }, kleid),
  glsl: GLSL };
};
