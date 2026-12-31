/* Rohrammer. Gerüst in _singvogel.js. Ammer: flache Stirn, kleiner Kegelschnabel, langer gekerbter Schwanz mit weißen Außenfedern. Männchen: schwarzer Kopf und Latz, weißer Bartstreif und Halsband, rostbraun-schwarz gestreifter
   Rücken, rostrote Flügeldecken, grauer Bürzel, weißliche Unterseite mit feinen Flankenstreifen. Weibchen (w): brauner Kopf mit hellem Überaugenstreif und Bartstreif, dunkler Bartstrich, gelbbraun gestrichelte Unterseite */
"use strict";
const { mi, auf, V, rausch } = require("../rechnen.js"), vogel = require("./_singvogel.js");
module.exports = kleid => {
const w = kleid === "w", art = (m, f) => w ? f : m;
const SCHW = [30, 26, 24], WEISS = [236, 233, 224], DUNKEL = [40, 28, 20], BRAUN = [128, 88, 52], BRAUN2 = [146, 104, 62], CREME = [222, 198, 156], RUECK = art([152, 108, 68], [170, 122, 70]), GRAU = art([138, 134, 126], [156, 126, 90]);
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .95, breit: .3, heb: .14, ...extra });
const strich = (c, mc, br, extra = {}) => feder(c, { typ: 1, mc, w: br, franse: .8, ...extra });
/* Abstand zu einem Linienzug */
const zug = (P, x, y) => { let d = 9; for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], [c, e] = P[i], u = c - a, v = e - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v))); d = Math.min(d, Math.hypot(x - a - u * t, y - b - v * t)); } return d; };
const lauf = (P, x) => { if (x >= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (x >= P[i][0]) return mi(P[i][1], P[i - 1][1], (x - P[i][0]) / (P[i - 1][0] - P[i][0])); return P[P.length - 1][1]; };
/* x, y vom Auge aus im Kopfmaß, q Abstand von der Mitte */
function maennchen({ x, y, z, r, q }) {
  y = y < -.95 ? y - .4 : y < 0 ? y * 1.42 : y; /* Auge sitzt tief: die Zeichnung unter dem Auge bleibt am Schnabel */
  const n = (r - .5) * .3, kurz = { breit: .23, heb: .1 }, schwarz = () => feder(V.mi(SCHW, [46, 40, 36], z * z), kurz);
  /* Latz von vorn ein Dreieck, nach unten breiter */
  const latz = lauf([[-1.8, .7], [-3.0, 1.0], [-4.2, 1.7], [-5.4, 2.5], [-6.2, 2.7]], y);
  if (y < -1.7 && y > -6.3 + (r - .5) * 1.4 && x > -2.6 && q < latz + (r - .5) * .35) return feder(V.mi(SCHW, [52, 46, 42], z * z), { breit: .25, kehle: auf(-2.2, -3, y), heb: .12 });
  /* Bartstreif vom Schnabelwinkel nach hinten unten, läuft ins Halsband */
  const bart = zug([[.5, -1.95], [-.4, -2.3], [-2.2, -2.85], [-3.7, -2.9]], x, y) + n * .4, halsband = x > -5.3 + n + .15 * y && x < -3.6 + n - .35 * Math.min(0, y + 1) && y < 1.2 && y > -3.9;
  if (bart < auf(1.0, -2.5, x) * .28 + .24 && x < .6 || halsband) return feder(V.mi(WEISS, [222, 220, 214], z), { ...kurz, breit: .26 });
  if (y > lauf([[1.5, -2.15], [-.4, -2.1], [-2.4, -2.5], [-3.8, -2.3]], x) + n * .4 && x > -4.6 + n) return schwarz();
  if (x < -5.0 + n && y > -3.6) return strich(V.mi(BRAUN2, GRAU, .3), DUNKEL, .9, { breit: .28 });
  const c = V.mi(WEISS, [214, 212, 206], auf(-3.5, -6, y) * .5 + z * .4);
  if (y < -3.8 && q > 2.3 && rausch(q * 2.3 + 4, y * .6, 7) > .6) return strich(c, [92, 74, 60], 1.4, { breit: .26 });
  return feder(c, { ...kurz, breit: .26, kehle: auf(-2.2, -3, y) });
}
function weibchen({ x, y, z, r, q }) {
  y = y < -.95 ? y - .4 : y < 0 ? y * 1.42 : y; /* Auge sitzt tief: die Zeichnung unter dem Auge bleibt am Schnabel */
  const n = (r - .5) * .34, kurz = { breit: .23, heb: .1 };
  if (x < -4.3 + n + .2 * y && (y > -2.6 || q < 2.6)) return strich(V.mi(BRAUN2, GRAU, .4), DUNKEL, 1.0, { breit: .28 });
  if (y < -3.6 - .1 * x) { const c = V.mi(CREME, [232, 222, 200], auf(-4, -7, y)); return rausch(q * 2.3 + 4, y * .6, 7) > .52 && q > .9 ? strich(c, [106, 74, 46], 1.3, { breit: .26, kehle: auf(-2.6, -3.6, y) }) : feder(c, { ...kurz, breit: .26, kehle: auf(-2.2, -3, y) }); }
  /* Überaugenstreif, Bartstreif und Bartstrich */
  const ueber = zug([[1.3, .55], [0, .95], [-1.6, .95], [-3.8, .35]], x, y) + n * .4, unter = zug([[1.1, -1.75], [-.6, -2.3], [-2.4, -2.55], [-3.8, -1.9]], x, y) + n * .4, bart = zug([[.9, -2.35], [-.3, -3.2], [-1.6, -3.85]], x, y) + n * .5;
  if (bart < .42) return feder([54, 36, 24], kurz);
  if (ueber < .42 || unter < .36) return feder(V.mi(CREME, [236, 220, 186], z), kurz);
  if (y > 1.1 && x < 1.6) { const bahn = Math.abs(q * 1.2 - Math.round(q * 1.2)) < .24; return strich(V.mi([164, 106, 60], [186, 132, 80], z), DUNKEL, bahn ? 1.0 : 2.6, { breit: .22, heb: .1 }); }
  if (y < -1.45) return feder(V.mi([232, 218, 190], CREME, z), { ...kurz, kehle: auf(-2.2, -3, y) });
  const rahmen = Math.min(zug([[-.6, -.05], [-2.2, -.25], [-3.9, -.15]], x, y), zug([[-3.9, -.15], [-3.3, -1.55], [-1.6, -1.85], [.4, -1.35]], x, y)) + n * .4;
  if (rahmen < .28) return feder([76, 52, 32], kurz);
  if (x < -.6 && y < .5) return feder(V.mi([136, 96, 58], BRAUN, z), kurz);
  return feder(V.mi([180, 140, 96], [160, 118, 76], z), kurz);
}
const kopffarbe = w ? weibchen : maennchen;
const ruecken = ({ u, z, r, p }) => {
  if (u < 2.7 + (r - .5)) return strich(V.mi(GRAU, art([156, 150, 138], [172, 140, 100]), z), art([92, 80, 66], [96, 68, 42]), 1.3, { breit: .34 });
  /* heller Streif an beiden Mantelseiten */
  const c = Math.abs(Math.abs(p[2]) - 2.4) < .6 ? V.mi([214, 184, 134], CREME, z) : V.mi(RUECK, art([178, 140, 98], [196, 156, 100]), z), s = rausch(p[2] * 1.2 + 3, u * .5, 1);
  return strich(s > .55 ? V.mi(c, DUNKEL, .6) : c, DUNKEL, s > .45 ? .55 : 1.5, { breit: .34, heb: .16 });
};
const unten = ({ u, z, r, v, p }) => {
  let c = art(V.mi([232, 230, 222], [200, 194, 184], auf(-.5, .25, v)), V.mi([236, 224, 196], [204, 160, 106], auf(-.6, .15, v)));
  c = V.mi(c, [220, 190, 140], auf(3.4, 1.8, u) * art(.2, .4)); c = V.m(c, .95 + .1 * z);
  const s = rausch(Math.atan2(p[2], v * 6) * 5.5 + 2, u * .55, p[2] > 0 ? 3 : 9), seite = auf(art(-.8, -.98), art(-.4, -.6), v) * auf(1.2, 2.2, u);
  if (s > art(.53, .47) && seite > r * .8) return strich(c, art([90, 70, 54], [92, 62, 38]), s > .66 ? .8 : 1.3, { breit: .28, kehle: auf(5.6, 6.6, u) });
  return feder(c, { breit: .27, franse: 1, heb: .18, kehle: auf(5.6, 6.6, u) });
};
const hose = ({ z }) => feder(V.mi([184, 164, 138], [160, 140, 116], z), { franse: 1, heb: .2 });
const steiss = ({ z }) => feder(art(V.mi([236, 233, 224], [222, 220, 212], z), V.mi([236, 224, 198], [224, 208, 178], z)), { breit: .34, heb: .1 });
const buerzel = ({ z, r }) => strich(V.mi(GRAU, art([158, 152, 140], [174, 142, 102]), z), art([96, 84, 70], [98, 70, 44]), r > .5 ? 1.3 : 2.5, { breit: .32, heb: .08 });
const borste = ({ z }) => feder(art(V.mi(SCHW, [50, 44, 40], z), V.mi([150, 118, 84], [106, 80, 54], z)), { breit: .13, heb: .05 });
const D = [46, 34, 26], ROST = art([168, 92, 40], [178, 108, 50]);
const GLSL = vogel.fluegel({
  hand: { c: D, kante: [154, 118, 82], kantebreit: .28, kanteab: .2 }, arm: { c: D, kante: ROST, kantebreit: .45, kanteab: .18 },
  schirm: { c: [30, 22, 18], saum: art([184, 116, 58], [194, 136, 74]), saumbreit: .34 }, handdecken: { c: D, kante: [136, 90, 52] }, daumen: { c: D },
  grosse: { c: [34, 25, 19], saum: ROST, saumbreit: .36, spitze: [210, 176, 122], spitzelang: .12 }, mittlere: { c: [38, 28, 22], saum: ROST, saumbreit: .28, spitze: [208, 168, 110], spitzelang: .18 },
  kleine: { c: ROST, mitte: [110, 62, 34], mittebreit: .25 }, schulter: { c: art([164, 100, 52], [176, 122, 68]), mitte: DUNKEL, mittebreit: .6, saum: art([196, 158, 108], [212, 176, 122]), saumbreit: .15, streu: .12 },
  buerzel: { c: ROST }, unter: { c: [224, 218, 204] },
  schwanz: { alle: { c: [48, 36, 28], kante: [140, 102, 68], kantebreit: .2 }, 4: { innenfahne: [236, 234, 224], spitze: [236, 234, 224], spitzelang: .4 }, aussen: { c: [50, 40, 32], aussen: [236, 234, 224], aussenstark: .95, spitze: [236, 234, 224], spitzelang: .5 } }
}, { bauch: art([.55, .53, .48], [.55, .45, .3]) });
return { name: "Rohrammer", laenge_cm: 15, spannweite_cm: 23, mcm: 1.0667,
  ...vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 43,
    kopf: 1.34, kopfmitte: [12.0, 24.0], kopfhoch: .96, kopfbreit: 1.1, kehle: 1, kopfweit: [6, 4], ringbreit: .4, aufrecht: 6, auge: .96, augenort: [7.85, 33.0], iris: [48, 28, 16], pupille: .7, ring: art([92, 72, 58], [190, 158, 112]),
    achse: [[-10.0, 9.8, 1.6, 2.0, 1.9], [-7.6, 10.8, 3.5, 4.1, 3.9], [-4.6, 11.9, 5.5, 6.2, 5.8], [-1.2, 13.2, 6.9, 7.6, 7.1], [2.2, 14.7, 7.5, 8.1, 7.7], [5.4, 16.5, 7.2, 7.6, 7.4], [8.1, 18.7, 6.6, 6.2, 6.3], [10.2, 21.2, 5.6, 4.9, 5.1]], bug: [7.3, 17.5], sk: { HUEFTE: [.4, 11.0], KNIE: [2.2, 8.0, 3.1], FERSE: [-1.8, 5.5, 2.5], FUSS: [1.2, .5, 2.5] },
    schnabelform: { lang: 2.8, hoch: .9, tief: .9, dick: .8, first: 1.7, kinn: 1.3, haken: .0 }, horn: art([66, 60, 60], [112, 98, 92]), spitz: art([34, 30, 30], [62, 52, 48]), lippe: art([60, 50, 48], [110, 88, 76]), borsten: .5,
    flbreit: 1.27, spann: 43, hand: .84, schwanz: 25, schwanzbreit: 1.42, stufe: -.12, beinfarbe: [112, 80, 62], lauf: .3,
    ansichten: { seite: [0, 3, [-5, 17, 0], 30, {}], links: [180, 3, [-5, 17, 0], 30, {}], schraeg: [38, 6, [-4.5, 17, 0], 29, { kd: -.2 }] },
    vh: { lied: "ammer", bogenflug: .7, flink: 2.5 }, gewichte: { singen: 1.8 } }, kleid),
  glsl: GLSL };
};
