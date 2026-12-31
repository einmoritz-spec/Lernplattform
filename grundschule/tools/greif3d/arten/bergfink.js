/* Bergfink, Gerüst _singvogel.js. "" Männchen im Winterkleid: Kopf und Rücken schwarzgrau mit braunen Säumen, oranger Brust- und Schulterlatz, weißer Bauch und Bürzel, dunkle Tupfen an der Flanke,
   gelber Schnabel mit dunkler Spitze, schwarzer Flügel mit oranger Binde, gekerbter schwarzer Schwanz. pracht: Kopf und Rücken glänzend schwarz, blaugrauer Schnabel. w: graubrauner Kopf mit dunklen Scheitelstreifen, blasser */
"use strict";
const { mi, auf, V, rausch } = require("../rechnen.js"), vogel = require("./_singvogel.js");
module.exports = kleid => {
const w = kleid === "w", p = kleid === "pracht", winter = !w && !p;
const SCHW = [34, 30, 32], WEISS = [234, 231, 224];
const OR = w ? [196, 142, 100] : p ? [212, 112, 44] : [208, 122, 56], OR2 = w ? [206, 158, 118] : p ? [224, 128, 52] : [220, 140, 68];
const KOPF = p ? [28, 27, 34] : w ? [136, 124, 108] : [72, 64, 58], KSAUM = p ? [42, 42, 54] : w ? [160, 146, 124] : [146, 116, 84];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .95, breit: .28, heb: .14, ...extra });
function kopffarbe({ x, y, z, r }) {
  const n = (r - .5) * .4, kurz = { breit: .24, heb: .1 };
  const brust = () => { const b = V.mi(OR, OR2, z); return feder(b, { ...kurz, breit: .26, kehle: auf(-2.2, -3, y) }); };
  /* Kehle und Brust orange: Grenze vom Schnabelwinkel schräg nach hinten unten */
  if (y < -.75 + .42 * Math.min(0, x + .3) + n * .8 && x > -3.4 + n) return brust();
  if (p) return feder(V.mi(KOPF, KSAUM, z > .8 ? 1 : z * .3), kurz);
  if (w) {
    /* Scheitel mit zwei dunklen Seitenstreifen, graue Halsseite */
    const streif = auf(.22, .1, Math.abs(y - (1.0 - .16 * Math.min(0, x) - .22 * Math.max(0, -x - 1.6)) + n * .3)) * auf(.9, .2, x);
    if (streif > .5) return feder(V.mi([64, 52, 44], [88, 72, 56], z), kurz);
    if (x < -1.1 + n && y < .7) return feder(V.mi([126, 116, 106], [142, 130, 116], z), kurz);
    if (y > 1.1 + n) return feder(z > .66 ? [92, 76, 60] : V.mi([140, 122, 100], [156, 138, 114], z), kurz);
    return feder(V.mi([150, 134, 116], [168, 152, 132], z), kurz);
  }
  const maske = auf(1.5, 1.0, Math.hypot((x - .35) / 1.15, (y + .02) / .6) + n);
  if (maske > .5) return feder(V.mi([28, 25, 27], [46, 40, 38], z), kurz);
  /* grau geschuppte Halsseite */
  if (x < -1.0 + n && y < .5 + n && y > -2.0 + n + .3 * (x + 2)) return feder(z > .62 ? [78, 72, 68] : V.mi([148, 140, 130], [166, 154, 138], z), kurz);
  return feder(z > .68 ? V.mi(KSAUM, [164, 134, 98], r) : V.mi(KOPF, [48, 42, 42], z), kurz);
}
const ruecken = ({ u, z, r }) => {
  if (u < 3.0 + (r - .5)) return feder(V.mi(WEISS, [220, 214, 204], z), { breit: .34, heb: .1 });
  if (p) return feder(V.mi([26, 25, 32], [40, 39, 50], z), { breit: .32 });
  const saum = w ? [164, 134, 100] : [178, 130, 80], grund = w ? [70, 56, 46] : [40, 34, 34];
  return feder(z > (w ? .5 : .62) ? V.m(saum, .9 + .2 * r) : grund, { breit: .3 });
};
const unten = ({ p: q, u, z, r, v }) => {
  let c = V.mi(OR2, OR, auf(3.0, 5.5, u + (r - .5)));
  const hell = auf(4.9, 3.5, u + .9 * v + (r - .5) * .8);
  c = V.mi(c, w ? [218, 208, 196] : WEISS, hell);
  /* Flanke hinten rostbeige mit dunklen Tupfen */
  const fl = auf(-.9, -.6, v) * auf(5.6, 4.4, u) * auf(.8, 1.6, u);
  c = V.mi(c, [214, 178, 140], fl * auf(.15, -.1, v) * .45);
  if (fl > .4 && rausch(q[0] * 1.15 + 3, q[1] * 1.6 + 7, q[2] * 1.2) > .62) c = w ? [96, 80, 68] : [58, 46, 44];
  return feder(V.m(c, .95 + .1 * z), { franse: 1, breit: .26, heb: .18, kehle: auf(5.6, 6.6, u) });
};
const hose = ({ z }) => feder(V.mi([220, 210, 196], [196, 182, 164], z), { franse: 1, heb: .2 });
const steiss = ({ z }) => feder(V.mi([234, 230, 220], [222, 216, 204], z), { breit: .34, heb: .1 });
const buerzel = ({ z }) => feder(V.mi(WEISS, [222, 216, 206], z), { breit: .34, heb: .08 });
const borste = ({ z }) => feder(w ? [150, 132, 108] : V.mi([26, 24, 26], [50, 42, 38], z), { breit: .13, heb: .05 });
const FL = w ? [62, 52, 46] : SCHW, BINDE = w ? [206, 164, 120] : [220, 142, 70], KANTE = [198, 176, 128];
const GLSL = vogel.fluegel({
  hand: { c: [42, 37, 37], kante: KANTE, kantebreit: .18, kanteab: .4, nach: i => i < 7 ? { basis: WEISS, basislang: .24 } : {} }, arm: { c: [38, 33, 34], kante: [186, 138, 90], kantebreit: .2, kanteab: .4, basis: [228, 214, 190], basislang: .24 },
  schirm: { c: [42, 35, 34], saum: w ? [160, 122, 88] : [188, 128, 74], saumbreit: .14 }, handdecken: { c: FL }, daumen: { c: FL }, grosse: { c: FL, spitze: BINDE, spitzelang: .15 }, mittlere: { c: w ? [204, 166, 126] : [224, 164, 104], streu: .02 },
  kleine: { c: OR }, schulter: { c: p ? [30, 29, 37] : w ? [104, 82, 62] : [74, 56, 44], streu: .3 }, buerzel: { c: WEISS }, unter: { c: [224, 210, 178] },
  schwanz: { alle: { c: [36, 33, 36], kante: [130, 122, 108], kantebreit: .18 }, innen: { c: [44, 40, 42], saum: [120, 108, 94], saumbreit: .16 }, aussen: { c: [38, 35, 38], aussen: WEISS, aussenstark: .8, aussenbis: .7 } }
}, { bauch: [.45, .36, .28] });
const GELB = [214, 172, 76], SF = p ? undefined : t => V.mi(w ? [186, 148, 110] : GELB, [58, 50, 48], auf(.66, .9, t));
return { name: "Bergfink", laenge_cm: 15, spannweite_cm: 26, mcm: 1.0667,
  ...vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 31,
    kopf: 1.52, kopfmitte: [11.8, 24.5], kehle: .75, kopfweit: [6, 4], kopfhoch: .97, kopfbreit: 1.1, ringbreit: .4, aufrecht: 6, auge: 1.0, augenort: [7.75, 32.95], iris: [44, 28, 20], pupille: .72, ring: p ? [50, 46, 52] : w ? [160, 144, 122] : [84, 66, 52],
    achse: [[-10.0, 9.8, 1.6, 2.0, 1.9], [-7.6, 10.8, 3.6, 4.3, 4.0], [-4.6, 12.0, 5.7, 6.5, 6.0], [-1.2, 13.3, 7.2, 7.9, 7.4], [2.2, 14.8, 7.8, 8.4, 8.0], [5.4, 16.7, 7.5, 7.9, 7.7], [8.1, 19.0, 7.0, 6.7, 6.6], [10.0, 21.6, 6.2, 5.5, 5.5]], bug: [7.4, 17.7], sk: { HUEFTE: [.4, 11.0], KNIE: [2.2, 8.0, 3.2], FERSE: [-1.8, 5.5, 2.6], FUSS: [1.2, .5, 2.6] },
    schnabelform: { lang: 3.6, hoch: 1.2, tief: 1.05, dick: 1.0, first: 1.6, kinn: 1.35, haken: .05 }, ...(p ? { horn: [92, 100, 118], spitz: [40, 42, 52] } : { schnabelfarbe: SF }), lippe: p ? [70, 62, 66] : [150, 118, 76], borsten: .7,
    flbreit: 1.32, spann: 47, hand: .9, schwanz: 21.5, schwanzbreit: 1.55, stufe: -.12, beinfarbe: [142, 106, 90], lauf: .32,
    vh: { lied: "schwatz", laufen: .5, bogenflug: 1, flink: 2.4 } }, kleid),
  glsl: GLSL };
};
