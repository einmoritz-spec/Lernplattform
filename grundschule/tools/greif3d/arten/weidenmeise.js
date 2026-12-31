/* Weidenmeise. Gerüst in _singvogel.js. Mattschwarze Kappe, tief in den dicken Nacken gezogen, große weiße Wange bis weit nach hinten, kleiner ausgefranster Kinnfleck,
   graubrauner Rücken, helles Feld auf den Armschwingen, weißliche Unterseite mit rahmbeigen Flanken, keine Flügelbinden, leicht gestufter Schwanz */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), vogel = require("./_singvogel.js");
module.exports = kleid => {
const WEISS = [236, 235, 230], S = [30, 28, 29], GRAU = [122, 114, 99], GRAU2 = [132, 123, 108], HELL = [224, 219, 208], BEIGE = [200, 174, 140], FELD = [186, 180, 164];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .95, breit: .32, heb: .14, ...extra });
/* x, y vom Auge aus im Kopfmaß */
function kopffarbe({ x, y, z, r, q }) {
  const n = (r - .5) * .22, kurz = { breit: .24, heb: .1 }, matt = () => feder(V.mi(S, [42, 38, 38], z), kurz);
  /* Kappe: unter dem Auge durch, nach hinten lang bis auf den Mantel */
  const kante = x > -2.6 ? -.45 + .04 * x : -.55 + .55 * (-2.6 - x);
  if (y > kante + n && x > -6.2 + n * 2 + .9 * Math.max(0, q - .8) - .3 * Math.max(0, y - .5)) return matt();
  /* Kinnfleck */
  if (y < -1.5 && y > -3.9 + 1.1 * Math.max(0, q - .4) + (r - .5) * 1.2 && x > -1.1 - .25 * Math.max(0, -y - 2) + n && q < 1.55 + (r - .5) * .5) return feder(V.mi(S, [50, 44, 42], z), { breit: .2, franse: 1 });
  if (x < -5.2 + n * 2 && y > -3) return feder(V.mi(GRAU, GRAU2, z));
  if (y < -3.3 + n * 2) return feder(V.mi(HELL, WEISS, z), { breit: .3, kehle: .8 });
  /* weiße Wange, hinten rahmfarben */
  return feder(V.mi(V.mi(WEISS, [222, 224, 222], z * z), [214, 204, 184], auf(-3.2, -5.0, x)), kurz);
}
const ruecken = ({ u, z }) => feder(V.mi(V.mi(GRAU, GRAU2, z), [146, 122, 92], auf(3.4, 1.8, u) * .7), { breit: .3 });
const unten = ({ u, z, r, v }) => {
  let c = V.mi(HELL, [234, 232, 224], auf(3.4, 5.8, u + (r - .5))); c = V.mi(c, BEIGE, auf(-.8, -.1, v) * auf(6.8, 4.8, u + (r - .5))); c = V.mi(c, [208, 188, 156], auf(3.0, 1.2, u) * .8); c = V.m(c, .95 + .1 * z);
  return feder(c, { breit: .26, franse: 1, heb: .22, kehle: auf(5.6, 6.6, u) });
};
const hose = ({ z }) => feder(V.mi([196, 180, 154], [176, 160, 136], z), { franse: 1, breit: .3, heb: .2 });
const steiss = ({ z }) => feder(V.mi([218, 204, 180], [204, 190, 166], z), { breit: .36, heb: .1 });
const buerzel = ({ z }) => feder(V.mi([146, 128, 102], [134, 120, 98], z), { breit: .36, heb: .08 });
const borste = ({ z }) => feder(V.mi([28, 28, 30], [52, 48, 48], z), { breit: .13, heb: .05 });
const GLSL = vogel.fluegel({
  hand: { c: [70, 68, 66], aussen: [152, 148, 138], aussenstark: .75, kante: [190, 188, 178], kantebreit: .2, kanteab: .35 }, arm: { c: [74, 72, 68], aussen: FELD, aussenstark: .95 },
  schirm: { c: [86, 82, 74], saum: FELD, saumbreit: .34 }, handdecken: { c: [84, 80, 74] }, daumen: { c: [76, 72, 68] },
  grosse: { c: [100, 94, 84], saum: [156, 148, 132], saumbreit: .2 }, mittlere: { c: [112, 106, 96] }, kleine: { c: [122, 115, 101] }, schulter: { c: GRAU2, streu: .06 }, buerzel: { c: [140, 124, 100] }, unter: { c: [214, 209, 198] },
  schwanz: { alle: { c: [82, 78, 74], aussen: [130, 124, 114], aussenstark: .65, mitte: [60, 57, 55], mittebreit: .12 }, aussen: { c: [96, 92, 86], kante: [200, 196, 184], kantebreit: .3 } }, schwanzunter: { c: [138, 134, 126] }
}, { bauch: [.42, .38, .34], lid: [[.012, .012, .014], [.06, .055, .055]] });
return { name: "Weidenmeise", laenge_cm: 12, spannweite_cm: 19, mcm: 1.3333,
  ...vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 6,
    kopf: 1.9, kopfmitte: [9.3, 24.2], kopfhoch: 0.99, kopfbreit: 1.07, ringbreit: .32, kopfweit: [6, 4], kehle: 1, aufrecht: 8, augenort: [7.6, 32.85], feder: 1.28, lippe: [34, 32, 36], auge: 1.14, iris: [44, 28, 20], pupille: .74, ring: [32, 28, 30],
    achse: [[-10.4, 10.0, 2.0, 2.6, 2.4], [-8.1, 11.2, 4.4, 5.2, 4.9], [-5.1, 12.5, 6.9, 7.7, 7.3], [-1.8, 13.9, 8.7, 9.2, 8.8], [1.6, 15.5, 9.4, 9.8, 9.4], [4.3, 17.4, 9.6, 9.9, 9.3], [6.2, 19.6, 9.2, 9.0, 8.8], [7.6, 21.9, 8.4, 7.4, 7.8]], bug: [6.6, 18.6],
    sk: { HUEFTE: [.4, 11.6], KNIE: [2.4, 8.2, 3.6], FERSE: [-1.8, 5.6, 3.0] },
    schnabelform: { lang: 2.65, hoch: .76, tief: .56, dick: .58, first: 1.9, kinn: 1.5, haken: .05 }, horn: [32, 32, 36], spitz: [56, 56, 64], borsten: .55,
    flbreit: 1.62, spann: 43, hand: .82, schwanz: 21.5, schwanzbreit: 1.5, stufe: .1, beinfarbe: [92, 102, 118], lauf: .34,
    vh: { lied: "zilpzalp", flink: 3, picken_ast: 1, bogenflug: .7, fluegelzucken: .5 } }, kleid),
  glsl: GLSL };
};
