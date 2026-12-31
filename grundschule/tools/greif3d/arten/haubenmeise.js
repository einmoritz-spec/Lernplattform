/* Haubenmeise. Gerüst in _singvogel.js, die Haube sind eigene lange Federn in der Art-Datei. Spitze schwarz-weiß geschuppte Haube, weißliches Gesicht mit dunklem Augenstreif und
   schwarzem C um die Ohrdecken, schwarzer Latz mit Halsband bis in den Nacken, rotbraunes Auge, warmbrauner Rücken, Flügel und Schwanz ohne Binden, helle Unterseite mit beigen Flanken */
"use strict";
const { klemm, mi, auf, V } = require("../rechnen.js"), vogel = require("./_singvogel.js");
module.exports = kleid => {
const WEISS = [218, 216, 207], S = [26, 26, 30], BRAUN = [126, 104, 76], BRAUN2 = [138, 116, 86], HELL = [222, 212, 192], BEIGE = [204, 154, 98];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .95, breit: .32, heb: .14, ...extra });
const zug = (P, x, y) => { let d = 9; for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], [c, e] = P[i], u = c - a, v = e - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v))); d = Math.min(d, Math.hypot(x - a - u * t, y - b - v * t)); } return d; };
/* x, y vom Auge aus im Kopfmaß */
function kopffarbe({ x, y, z, r, q }) {
  const n = (r - .5) * .2, kurz = { breit: .24, heb: .1 }, schwarz = () => feder(V.mi(S, [44, 40, 44], z), kurz);
  /* Latz unter dem Schnabel, nach unten breiter */
  if (y < -1.45 + .3 * Math.max(0, x - .5) + n && y > -4.5 + n * 3 && x > -.9 - .25 * Math.max(0, -y - 2.5) && q < 1.0 + .5 * auf(-1.8, -3.4, y)) return schwarz();
  /* Halsband vom Latz um den Hals in den Nacken */
  if (zug([[-4.0, 1.5], [-4.45, 0], [-4.3, -1.6], [-3.5, -2.8], [-2.2, -3.8], [-.6, -4.1]], x, y) < .36 + n) return schwarz();
  /* Augenstreif und C um die Ohrdecken */
  if (zug([[.3, -.02], [-1.0, .05], [-2.0, .45]], x, y) < .34 + n * .4 || zug([[-2.0, .45], [-2.85, .0], [-3.05, -1.0], [-2.65, -1.85], [-1.7, -2.15]], x, y) < .36 + n * .4) return schwarz();
  /* Scheitel: geschuppt, schwarze Federn mit weißen dazwischen, an der Stirn heller */
  if (y > 1.15 + n * 2 - .12 * x && x > -4.2) { const hell = z < .52 - .22 * auf(1.6, 3.2, y) - .15 * auf(0, -2.5, x); return feder(hell ? [212, 212, 204] : V.mi(S, [60, 56, 56], z), { breit: .24, heb: .2 }); }
  const unterh = y < -4.1 + n * 2 || x < -4.6 + n * 2;
  if (unterh) { if (x < -2.6 - .5 * Math.max(0, y + 2) + n * 2 && y > -3.6) return feder(V.mi(BRAUN, BRAUN2, z)); return feder(V.mi(HELL, WEISS, z), { breit: .3, kehle: .8 }); }
  return feder(V.mi(WEISS, [196, 194, 186], z * z * .8 + auf(.4, 1.1, y) * .5), kurz);
}
const ruecken = ({ u, z }) => feder(V.mi(V.mi(BRAUN, BRAUN2, z), [146, 110, 72], auf(3.4, 1.8, u) * .7), { breit: .3 });
const unten = ({ u, z, r, v }) => {
  let c = V.mi(HELL, [234, 231, 222], auf(3.4, 5.8, u + (r - .5))); c = V.mi(c, BEIGE, auf(-.85, 0, v) * auf(7.2, 5.4, u + (r - .5))); c = V.mi(c, [206, 172, 128], auf(4.6, 2.2, u) * .85); c = V.m(c, .95 + .1 * z);
  return feder(c, { breit: .26, franse: 1, heb: .2, kehle: auf(5.6, 6.6, u) });
};
const hose = ({ z }) => feder(V.mi([190, 162, 124], [170, 144, 110], z), { franse: 1, breit: .3, heb: .2 });
const steiss = ({ z }) => feder(V.mi([212, 184, 144], [198, 168, 128], z), { breit: .36, heb: .1 });
const buerzel = ({ z }) => feder(V.mi([148, 118, 82], [136, 110, 78], z), { breit: .36, heb: .08 });
const borste = ({ z }) => feder(V.mi([190, 188, 180], [50, 46, 48], z), { breit: .13, heb: .05 });
const GLSL = vogel.fluegel({
  hand: { c: [78, 68, 58], aussen: [142, 124, 98], aussenstark: .75, kante: [178, 164, 136], kantebreit: .18, kanteab: .35 }, arm: { c: [80, 70, 58], aussen: [140, 118, 88], aussenstark: .85 },
  schirm: { c: [104, 86, 66], saum: [164, 144, 112], saumbreit: .2 }, handdecken: { c: [88, 76, 62] }, daumen: { c: [80, 70, 58] },
  grosse: { c: [106, 88, 66], saum: [152, 130, 98], saumbreit: .18 }, mittlere: { c: [118, 98, 72] }, kleine: { c: [126, 104, 76] }, schulter: { c: BRAUN2, streu: .06 }, buerzel: { c: [142, 116, 82] }, unter: { c: [214, 202, 182] },
  schwanz: { alle: { c: [96, 82, 66], aussen: [132, 114, 90], aussenstark: .6, mitte: [72, 62, 52], mittebreit: .12 } }, schwanzunter: { c: [152, 140, 122] }
}, { bauch: [.42, .38, .32], lid: [[.04, .025, .02], [.14, .11, .09]] });
const G = vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 5,
    kopf: 1.8, kopfmitte: [9.4, 24.4], kopfhoch: 0.97, kopfbreit: 1.04, ringbreit: .22, kopfweit: [6, 4], kehle: 1, haube: 12, aufrecht: 9, augenort: [7.6, 32.85], feder: 1.2, lippe: [34, 32, 36], auge: 1.14, iris: [112, 40, 24], pupille: .52, ring: [64, 46, 40],
    achse: [[-10.4, 10.0, 2.0, 2.6, 2.4], [-8.1, 11.2, 4.3, 5.1, 4.8], [-5.1, 12.5, 6.8, 7.5, 7.1], [-1.8, 13.9, 8.5, 9.0, 8.6], [1.6, 15.5, 9.2, 9.5, 9.2], [4.3, 17.4, 9.0, 9.5, 8.9], [6.2, 19.6, 8.2, 8.5, 8.0], [7.6, 21.9, 7.2, 6.7, 6.8]], bug: [6.6, 18.6],
    sk: { HUEFTE: [.4, 11.6], KNIE: [2.4, 8.2, 3.6], FERSE: [-1.8, 5.6, 3.0] },
    schnabelform: { lang: 2.4, hoch: .66, tief: .5, dick: .5, first: 1.9, kinn: 1.5, haken: .06 }, horn: [34, 33, 38], spitz: [60, 58, 66], borsten: .55,
    flbreit: 1.6, spann: 43, hand: .82, schwanz: 21, schwanzbreit: 1.5, stufe: -.04, beinfarbe: [88, 104, 128], lauf: .34,
    vh: { lied: "meise", flink: 3, picken_ast: 1, bogenflug: .7, fluegelzucken: .5 } }, kleid);
/* die Haube: Reihen schmaler Federn auf Stirn und Scheitel, steil nach hinten oben, in der Mitte am längsten, zur Spitze zusammenlaufend */
const reihen = G.GF.reihen;
G.GF = { ...G.GF, reihen(feld, normal) {
  const R = [...reihen(feld, normal)], A = G.auge(feld, normal).ort, KK = 1.8, zuf = i => { const t = Math.sin(i * 127.1 + 3.7) * 43758.5453; return t - Math.floor(t); }; let nr = 0;
  /* Keil: Strahlen von Stirn und Scheitel zur Spitze hinter dem Hinterkopf, vorn kurz, nach hinten länger. Jeder Strahl ist aus kurzen Schuppenfedern geschichtet, hell und schwarz im Wechsel */
  const T = [A[0] - 2.0 * KK, A[1] + 8.8 * KK, 0];
  const M = 14; for (let k = 0; k < M; k++) { const t = k / (M - 1), nq = 9 - (k % 2); for (let j = 0; j < nq; j++) {
    const z1 = zuf(++nr), z3 = zuf(nr + 900), e = j / (nq - 1) * 2 - 1, quer = e * mi(1.7, 2.8, Math.sin(Math.PI * (.15 + .7 * t)));
    let p = [A[0] + KK * mi(1.9, -3.2, t) + (z1 - .5) * .5, A[1] + 5, quer + (zuf(nr + 500) - .5) * .3];
    for (let i = 0; i < 14; i++) p = V.p(p, normal(p), -feld(p) * .9);
    const zu = V.p([T[0], T[1], quer * .35], p, -1), lang = V.l(zu) * mi(.50, .95, klemm(t / .65)) * (1 - .32 * e * e) * (.85 + .25 * z3);
    const d = V.e(V.p(V.e(zu), [-.10, .05, 0])), n0 = V.e([0, .25, e < 0 ? -1 : 1]), n = V.e(V.p(n0, d, -V.k(n0, d))), St = Math.max(1, Math.round(lang / 1.25));
    for (let i = 0; i < St; i++) { const f0 = i / St, z2 = zuf(++nr + 1300), spitz = i === St - 1, hell = !spitz && z2 < .66 - .3 * f0;
      R.push([V.p(p, d, lang * f0 - .5), { d, n, L: Math.min(lang * (1 - f0) + .5, spitz ? 2.8 : 2.3), fall: -.04, f: feder(hell ? V.mi([212, 212, 204], [156, 154, 148], z3) : V.mi(S, [62, 56, 56], z3), { breit: .42, franse: .7, heb: .06, w: 1.2 }) }]); } } }
  return R; } };
return { name: "Haubenmeise", laenge_cm: 11.5, spannweite_cm: 19, mcm: 1.3913, ...G, glsl: GLSL };
};
