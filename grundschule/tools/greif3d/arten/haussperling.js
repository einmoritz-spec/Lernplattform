/* Haussperling. Gemeinsames Gerüst in _singvogel.js: gedrungen, dicker Kopf, kräftiger Kegelschnabel. Männchen: graue Scheitelplatte, breites kastanienbraunes Band vom Auge in den Nacken, hellgraue Wange,
   schwarzer Zügel und Latz bis auf die Brust, warmbrauner Rücken mit schwarzen Längsstreifen, eine weiße Flügelbinde, einfarbig hellgraue Unterseite.
   Weibchen (w): graubraun, heller Überaugenstreif hinter dem Auge, hornfarbener Schnabel. Winter: Latz und Kastanie von hellen Federsäumen halb verdeckt, Schnabel hornbraun */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), vogel = require("./_singvogel.js");
module.exports = kleid => {
const w = kleid === "w", wi = kleid === "winter";
const SCHW = [34, 30, 31], KA = wi ? [122, 76, 52] : [100, 46, 32], KA2 = wi ? [136, 90, 64] : [118, 58, 40];
const GR = w ? [126, 102, 76] : wi ? [130, 118, 104] : [120, 114, 112], GR2 = w ? [140, 116, 88] : wi ? [142, 130, 116] : [134, 128, 126];
const WANGE = w ? [176, 152, 118] : wi ? [180, 172, 158] : [196, 192, 184], BRUST = w ? [164, 140, 108] : wi ? [170, 162, 150] : [164, 158, 152], BAUCH = w ? [194, 174, 144] : [194, 188, 178];
const RUECK = w ? [134, 96, 60] : wi ? [146, 106, 74] : [150, 92, 54], RUECK2 = w ? [152, 114, 72] : wi ? [160, 120, 86] : [166, 108, 66], SAUM = w ? [188, 162, 122] : [180, 134, 86], MITTE = w ? [48, 37, 30] : [36, 27, 24];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .95, breit: .28, heb: .14, ...extra });
/* x, y vom Auge aus im Kopfmaß, q Abstand von der Mitte */
function kopffarbe({ x, y, z, r, q }) {
  const n = (r - .5) * .34, kurz = { breit: .23, heb: .1 }, grau = () => feder(V.mi(GR, GR2, z), kurz), wange = () => feder(V.mi(WANGE, V.m(WANGE, .93), z), { ...kurz, breit: .26, kehle: auf(-2.2, -3, y) });
  const brust = () => feder(V.mi(BRUST, BAUCH, auf(-.4, .6, x) * .5 + .4 * z), { breit: .26, franse: 1, heb: .18, kehle: auf(-2.2, -3, y) });
  if (w) {
    if (y > .15 + .12 * x + n * .2 && y < 1.3 + .14 * x && x < .3 && x > -4.4) return feder(V.mi([232, 208, 158], [220, 192, 140], z), kurz);
    if (x < -.6 && x > -3.9 && y <= .2 + .12 * x + n * .2 && y > -.75 + .12 * x + n * .2) return feder(V.mi([92, 64, 40], [108, 78, 50], z), kurz);
    if (y > .9 + n || x < -2.6 + n && y > -2.2) return feder(V.mi(GR, x < -2.6 ? [142, 112, 80] : GR2, z), kurz);
    if (y < -3.7 + n * 2) return brust();
    if (x > -.2 && y < -.9) return feder(V.mi([204, 188, 158], [190, 170, 140], z), { ...kurz, kehle: auf(-2.2, -3, y) });
    return feder(V.mi(x > .4 ? [146, 124, 96] : WANGE, [164, 140, 108], z), { ...kurz, kehle: auf(-2.2, -3, y) });
  }
  /* Latz: Kinn schmal, nach unten auf der Brust breit, unten ausgefranst */
  const bx = x - (1.0 + .18 * y), latz = y < -.55 && y > -5.6 + n * 3 && bx > -.9 - .2 * Math.max(0, -y - 2.6) + n && q < mi(1.35, 2.6, auf(-1.6, -4.2, y)) + n * 1.6;
  if (latz) { const blass = wi ? (z > .5 || y < -3.6) : y < -4.2 && z > .55; return feder(blass ? V.mi([150, 142, 132], BRUST, z) : V.mi(SCHW, [52, 46, 46], z), { ...kurz, breit: .26, kehle: auf(-2.2, -3, y) }); }
  /* Zügel und Augenumgebung */
  if (x > -.75 && y > -.8 - .05 * x + n * .3 && y < .62 - .05 * x + n * .3) return feder(wi ? V.mi([48, 42, 40], [92, 82, 74], z * z) : SCHW, kurz);
  if (Math.hypot(x + 1.0, (y - .85) * 1.5) < .38 && !wi) return feder([236, 232, 224], kurz);
  /* Scheitel und Nackenmitte grau, Kastanie nur seitlich */
  if (q < 2.0 + n * 2 && (y > 1.0 && x < 3 || y > -1.2 && x < -3.6)) return grau();
  /* Kastanie: vom Auge nach hinten breiter, bis in den Nacken */
  const oben = 1.55 + .22 * auf(-.6, -3, x) + .5 * auf(-3.4, -4.8, x), unt = -.55 - 2.2 * auf(-1.9, -3.8, x);
  if (x < -.55 + .25 * Math.max(0, y - .6) && y < oben + n && y > unt + n) return feder(wi && z > .72 ? GR : V.mi(KA, KA2, z), kurz);
  if (y >= .5 && x < 3 && y > (x > 0 ? .5 : 1.2)) return grau();
  if (x < -4.0 + n * 2 - .25 * Math.min(0, y) && y > -5 && q < 3.4 || x < -5 && y > -5) return feder(V.mi(RUECK, RUECK2, z), { typ: 1, mc: MITTE, w: 1.3, rand: SAUM, randb: .1, franse: .7, breit: .34 });
  if (x < -3.6 + n && y > -3.6) return feder(V.mi(KA, [138, 108, 84], auf(-4.6, -5.6, x)), { breit: .3 });
  if (y < -3.5 + n * 2 - .25 * x) return brust();
  return wange();
}
const ruecken = ({ u, z, r, zz }) => u < 2.3 + (r - .5) ? feder(V.mi([124, 110, 92], [138, 122, 102], z), { breit: .34 }) : feder(V.mi(RUECK, RUECK2, z), { typ: 1, mc: MITTE, w: 1.55, rand: SAUM, randb: zz() < .5 ? .22 : .08, franse: .7, breit: .42, heb: .2 });
const unten = ({ u, z, r, v, p }) => {
  let c = V.mi(BRUST, BAUCH, auf(5.6, 3.0, u + (r - .5))); c = V.mi(c, w ? [166, 132, 92] : [152, 140, 126], auf(-.5, .1, v) * .6); c = V.m(c, .95 + .1 * z);
  if (!w && u > 5.2 && Math.abs(p[2]) < 4.6 * auf(5.0, 6.8, u) && v < -.3 && z < (wi ? .25 : .55)) c = V.mi(SCHW, [90, 82, 78], r);
  return feder(c, { breit: .26, franse: 1, heb: .18, kehle: auf(5.6, 6.6, u) });
};
const hose = ({ z }) => feder(V.mi([176, 162, 142], [160, 144, 124], z), { franse: 1, heb: .2 });
const steiss = ({ z }) => feder(V.mi([214, 208, 196], [196, 188, 174], z), { breit: .34, heb: .1 });
const buerzel = ({ z }) => feder(V.mi([122, 108, 90], [138, 120, 100], z), { breit: .34, heb: .08 });
const borste = ({ z }) => feder(w ? [120, 104, 86] : V.mi([28, 26, 28], [50, 46, 46], z), { breit: .13, heb: .05 });
const D = w ? [60, 47, 37] : [52, 40, 34], S1 = w ? [144, 110, 76] : wi ? [164, 114, 74] : [152, 88, 50], S2 = w ? [196, 172, 132] : [182, 138, 92], W = w ? [222, 208, 176] : [236, 231, 218];
const GLSL = vogel.fluegel({
  hand: { c: D, kante: [156, 118, 82], kantebreit: .28, kanteab: .2 }, arm: { c: D, aussen: S1, aussenstark: .6, saum: S2, saumbreit: .16, mitte: [44, 34, 30], mittebreit: .42 },
  schirm: { c: S1, saum: S2, saumbreit: .16, mitte: [34, 26, 24], mittebreit: .76 }, handdecken: { c: [62, 48, 38], saum: [140, 104, 72], saumbreit: .14 }, daumen: { c: D },
  grosse: { c: S1, saum: S2, saumbreit: .12, mitte: [34, 26, 24], mittebreit: .72 }, mittlere: { c: D, spitze: W, spitzelang: w ? .26 : .3, streu: .05 },
  kleine: { c: w ? [132, 108, 82] : wi ? [134, 84, 58] : [128, 66, 42], saum: w ? [168, 144, 110] : [150, 92, 58], saumbreit: .14, streu: .12 }, schulter: { c: MITTE, aussen: RUECK2, aussenstark: .95, kante: SAUM, kantebreit: .24, kanteab: .15, streu: .1 },
  buerzel: { c: [130, 114, 96] }, unter: { c: [190, 180, 166] },
  schwanz: { alle: { c: [76, 62, 52], kante: [138, 116, 92], kantebreit: .22 }, innen: { c: [100, 84, 68], mitte: [64, 50, 42], mittebreit: .2 } }, schwanzunter: { c: [150, 138, 124] }
}, { bauch: [.40, .36, .32] });
return { name: "Haussperling", laenge_cm: 15, spannweite_cm: 24, mcm: 1.0667,
  ...vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 11,
    kopf: 1.54, kopfmitte: [11.2, 25.3], kehle: 1, kopfbreit: 1.13, kopfhoch: .95, aufrecht: 7, auge: .98, augenort: [7.8, 33.0], ringbreit: .42, iris: [84, 46, 26], pupille: .64, ring: w ? [160, 136, 108] : [112, 88, 74],
    achse: [[-9.8, 10.0, 1.8, 2.2, 2.1], [-7.4, 11.0, 3.9, 4.6, 4.3], [-4.4, 12.2, 6.0, 6.8, 6.3], [-1.0, 13.5, 7.6, 8.2, 7.8], [2.4, 15.1, 8.3, 8.6, 8.4], [5.5, 17.0, 8.0, 8.1, 8.1], [8.0, 19.4, 7.9, 7.0, 7.4], [10.1, 22.2, 7.0, 5.9, 6.5]], bug: [7.0, 18.2], sk: { HUEFTE: [.4, 11.2], KNIE: [2.2, 8.0, 3.4], FERSE: [-1.8, 5.4, 2.8], FUSS: [1.2, .5, 2.8] },
    schnabelform: { lang: 3.75, hoch: 1.62, tief: 1.38, dick: 1.32, first: 1.45, kinn: 1.3, haken: .12 }, horn: w ? [142, 118, 92] : wi ? [116, 96, 80] : [40, 38, 42], spitz: w ? [88, 72, 58] : wi ? [60, 50, 44] : [22, 21, 24],
    schnabelfarbe: w || wi ? (t, h, oben) => V.mi(oben ? (w ? [146, 122, 96] : [118, 98, 82]) : (w ? [214, 182, 132] : [188, 158, 118]), [84, 68, 54], auf(.55, .95, t)) : undefined,
    lippe: w || wi ? [150, 124, 96] : [62, 52, 50], borsten: .6,
    flbreit: 1.38, spann: 45, hand: .86, schwanz: 20, schwanzbreit: 1.55, stufe: -.09, beinfarbe: [146, 110, 94], lauf: .33,
    vh: { lied: "schwatz", bogenflug: .5, flink: 2.6, picken_ast: .3 } }, kleid),
  glsl: GLSL };
};
