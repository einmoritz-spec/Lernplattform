/* Fichtenkreuzschnabel. Gemeinsames Gerüst in _singvogel.js: großer Kopf, kräftiger Schnabel mit überkreuzten Spitzen (Oberschnabel lang herabgebogen, Unterschnabel seitlich daran vorbei nach oben),
   lange dunkle Flügel, kurzer tief gekerbter Schwanz, kräftige Füße. Männchen ziegelrot mit dunklen Ohrdecken, Weibchen grau-olivgrün mit gelbem Bürzel und Strichelung */
"use strict";
const { mi, auf, V, rausch } = require("../rechnen.js"), vogel = require("./_singvogel.js");
module.exports = kleid => {
const w = kleid === "w";
const KOPF = w ? [124, 120, 90] : [188, 76, 46], KOPF2 = w ? [142, 136, 98] : [210, 96, 52], DUNKEL = w ? [90, 88, 68] : [118, 62, 48], BRUST = w ? [160, 154, 90] : [196, 82, 52], BRUST2 = w ? [176, 168, 96] : [214, 102, 58],
  RUECK = w ? [104, 100, 68] : [146, 64, 44], RUECK2 = w ? [118, 114, 78] : [166, 76, 48], STRICH = w ? [68, 64, 46] : [92, 46, 36], BUERZ = w ? [192, 180, 72] : [224, 88, 50], GRAU = w ? [190, 188, 172] : [188, 168, 160];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .95, breit: .3, heb: .15, ...extra });
/* Flecken: längliche Tropfen aus Rauschen, p Weltort */
const fleck = (p, f = 1) => auf(.58, .72, rausch(p[0] * .7 * f + 3, p[1] * 1.3 * f, p[2] * 1.3 * f + 7));
/* x, y vom Auge aus im Kopfmaß */
function kopffarbe({ x, y, z, r, q }) {
  y -= .4;
  const n = (r - .5) * .4, kurz = { breit: .23, heb: .1 };
  let c = V.mi(KOPF, KOPF2, z * z);
  if (w && y > .9 + n) c = V.mi(c, [160, 150, 60], .55 * z);
  /* Zügel und Ohrdecken dunkler, heller Bogen darunter */
  const ohr = Math.hypot((x + 1.7 + .5 * y) / 1.7, (y + .55) / .8) + n * .5;
  c = V.mi(c, DUNKEL, auf(1.15, .75, ohr) * .85); c = V.mi(c, DUNKEL, auf(.5, .25, Math.abs(y + .1 + n * .5)) * auf(-.3, .3, x) * auf(1.6, 1.0, x));
  c = V.mi(c, BRUST, auf(-2.2, -3.6, y)); if (z > .72) c = V.mi(c, DUNKEL, (z - .72) * (w ? 2 : 1.4));
  if (w && y < -1.5 && x > -1) c = V.mi(c, [178, 174, 140], auf(-1.5, -2.6, y) * .5);
  if (x < -3.4 + n + .1 * y && y > -2.5) c = V.mi(c, RUECK, .7);
  return feder(c, { ...kurz, breit: .25, kehle: auf(-2.4, -3.2, y) });
}
const ruecken = ({ p, u, z, r }) => u < 3.3 + (r - .5) ? feder(V.mi(BUERZ, V.m(BUERZ, .9), z), { breit: .34 }) : feder(V.mi(V.mi(RUECK, RUECK2, z), STRICH, fleck(p) * .8), { breit: .3 });
const unten = ({ p, u, z, r, v }) => { let c = V.mi(BRUST, BRUST2, z); c = V.mi(c, w ? [150, 146, 116] : [168, 88, 64], auf(-.1, .35, v)); c = V.mi(c, STRICH, fleck(p, 1.1) * (w ? .8 : .22 + .4 * auf(-.2, .2, v))); c = V.mi(c, GRAU, auf(3.2, 2.0, u + (r - .5) - .4 * v)); return feder(V.m(c, .96 + .08 * z), { franse: 1, breit: .26, heb: .2, kehle: auf(5.6, 6.6, u) }); };
const hose = ({ z }) => feder(V.mi(w ? [142, 138, 108] : [150, 100, 84], w ? [128, 124, 100] : [134, 90, 76], z), { franse: 1, heb: .2 });
const steiss = ({ z }) => feder(V.mi(GRAU, [96, 78, 70], z > .7 ? .8 : 0), { breit: .34, heb: .1 });
const buerzel = ({ z }) => feder(V.mi(BUERZ, V.m(BUERZ, .86), z), { breit: .34, heb: .1 });
const borste = ({ z }) => feder(w ? V.mi([110, 106, 84], [140, 134, 98], z) : V.mi([128, 68, 48], [162, 100, 76], z), { breit: .13, heb: .05 });
const FL = w ? [68, 62, 50] : [72, 54, 46], SAUM = w ? [122, 122, 78] : [128, 72, 52];
const GLSL = vogel.fluegel({
  hand: { c: V.m(FL, .9), kante: SAUM, kantebreit: .2 }, arm: { c: FL, kante: SAUM, kantebreit: .2 }, schirm: { c: V.m(FL, 1.06), saum: SAUM, saumbreit: .18 }, handdecken: { c: FL }, daumen: { c: FL },
  grosse: { c: FL, spitze: SAUM, spitzelang: .14 }, mittlere: { c: V.m(FL, 1.1), spitze: w ? [130, 128, 86] : [138, 72, 50], spitzelang: .12 }, kleine: { c: w ? [96, 92, 62] : [100, 62, 50] }, schulter: { c: RUECK, streu: .12 }, buerzel: { c: BUERZ }, unter: { c: w ? [164, 160, 138] : [160, 130, 120] },
  schwanz: { alle: { c: V.m(FL, .92), kante: SAUM, kantebreit: .22 } }, schwanzunter: { c: [108, 92, 84] }
}, { bauch: w ? [.36, .34, .17] : [.45, .14, .08] });
const O = { name: "Fichtenkreuzschnabel", laenge_cm: 16.5, spannweite_cm: 29, mcm: .9697,
  ...vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: w ? 8 : 7,
    kopf: 1.62, kopfmitte: [10.3, 24.7], kopfhoch: .94, kopfbreit: 1.05, kehle: .9, kopfweit: [6, 4], ringbreit: .4, aufrecht: 5, auge: .98, augenort: [7.8, 33.05], iris: [42, 26, 18], pupille: .72, ring: w ? [128, 122, 88] : [140, 70, 50],
    achse: [[-10.4, 10.2, 1.8, 2.3, 2.1], [-8.0, 11.1, 3.9, 4.6, 4.3], [-5.0, 12.3, 6.1, 6.9, 6.5], [-1.6, 13.7, 7.8, 8.4, 8.0], [1.8, 15.4, 8.5, 8.9, 8.6], [4.9, 17.5, 8.3, 8.4, 8.4], [7.2, 20.0, 8.0, 7.4, 7.5], [8.9, 22.4, 7.2, 6.1, 6.5]], bug: [7.0, 19.0],
    sk: { HUEFTE: [.4, 11.3], KNIE: [2.3, 8.0, 3.5], FERSE: [-1.8, 5.4, 2.9], FUSS: [1.2, .5, 2.9] },
    schnabelform: { x: 9.25, lang: 3.4, hoch: 1.9, tief: 1.5, dick: 1.35, first: 1.6, kinn: 1.4, haken: .3 }, schnabelfarbe: (t, h, oben) => V.mi(V.mi(oben ? [112, 100, 100] : w ? [112, 102, 94] : [132, 114, 106], [58, 48, 48], auf(.35, .9, t)), [46, 40, 42], oben ? auf(.55, 1, h) * .7 : 0), horn: [110, 96, 92], lippe: w ? [96, 86, 70] : [112, 66, 54], borsten: 0,
    flbreit: 1.45, spann: 52, hand: 1.0, flz: .9, schwanz: 17, schwanzbreit: 1.55, stufe: -.16, faecher: 52, beinfarbe: [108, 80, 72], lauf: .4, fuss: 1.12,
    vh: { lied: "fink", bogenflug: 1, flink: 2.2, picken_ast: 1 } }, kleid),
  glsl: GLSL };
/* Kreuzschnabel: die fertigen Netze im Kopfmaß verbiegen. K 6 Ober-, 7 Unterschnabel, dazwischen Mund und Lippen. Ab AB wachsen Biegung und seitlicher Versatz bis zur Spitze:
   oben lang nach unten und zur einen Seite, unten nach oben zur anderen. Weil vor dem Kieferdrehen gebogen wird, stimmt auch der offene Schnabel */
const KK = 1.62, SB0 = 9.25, LANG = 3.4, AB = 10.2, ENDE = SB0 + LANG;
const X0 = O.K.SK.SCHNABEL[0] - KK * (15 - 6.2); /* x der Kopfmitte */
const biege = (p, k) => {
  const x = 6.2 + (p[0] - X0) / KK, u = Math.max(0, Math.min(1.08, (x - AB) / (ENDE - AB))), m = Math.max(0, Math.min(1, k - 6)), a = u * u;
  return [p[0], p[1] + KK * mi(-.5 * a * u - .05 * a, .6 * a, m), p[2] + KK * mi(-.22, .3, m) * a];
};
const roh = O.schnabel;
O.schnabel = (feld, normal) => { const M = roh(feld, normal), e = 1e-3;
  M.P.forEach((p, i) => { const k = M.K[i]; if (k < 6 || k > 7 || p[0] < X0 + KK * (AB - 6.2)) return;
    const q = biege(p, k), J = [0, 1, 2].map(a => V.m(V.p(biege(p.map((c, j) => c + (j === a ? e : 0)), k), q, -1), 1 / e)), n = M.N[i], C = [V.x(J[1], J[2]), V.x(J[2], J[0]), V.x(J[0], J[1])];
    M.N[i] = V.e([0, 1, 2].map(j => n[0] * C[0][j] + n[1] * C[1][j] + n[2] * C[2][j])); M.P[i] = q; });
  return M; };
return O;
};
