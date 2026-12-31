/* Erlenzeisig, Gerüst _singvogel.js. Männchen: klein, gelbgrün, schwarze Kappe und Kinnfleck, gelbe Brust, weiße schwarz gestrichelte Flanken und Bauch, dunkel gestrichelter Rücken, gelbe Überaugen,
   schwarzer Flügel mit breiten gelben Binden, kurzer gekerbter Schwanz mit gelben Seiten, spitzer dünner Kegelschnabel. w: ohne Kappe, graugrün, überall kräftig gestrichelt */
"use strict";
const { mi, auf, V, rausch } = require("../rechnen.js"), vogel = require("./_singvogel.js");
module.exports = kleid => {
const w = kleid === "w";
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .95, breit: .28, heb: .14, ...extra });
const DUNKEL = [44, 40, 28], KOPF = w ? [128, 122, 72] : [150, 144, 40], KOPF2 = w ? [146, 138, 84] : [170, 162, 46], GELB = w ? [208, 196, 110] : [238, 208, 22], GELB2 = w ? [218, 208, 130] : [246, 220, 34],
  WEISS = [232, 230, 214], RUECK = w ? [126, 120, 76] : [128, 128, 38], RUECK2 = w ? [140, 132, 86] : [148, 146, 46];
/* Längsstriche: Rauschen, in Körperrichtung gestreckt */
const strich = (p, ab, f = 2.3) => rausch(p[0] * .45 + p[1] * .2 + 3, p[1] * f - p[0] * f * .35, p[2] * f) > ab;
function kopffarbe({ x, y, z, r, q, zz }) {
  const n = (r - .5) * .35, kurz = { breit: .23, heb: .1 };
  if (!w) {
    /* schwarze Kappe von der Stirn bis in den Nacken */
    if (y > .72 - .16 * Math.min(0, x + .5) + .1 * Math.max(0, x) + n * .7 && x > -2.3 + n) return feder(V.mi([28, 26, 26], [46, 42, 36], z), kurz);
    if (x > .75 && y < -1.05 - .12 * (x - 1) + n && y > -2.5 && q < .9 + n) return feder(V.mi([30, 28, 26], [48, 44, 36], z), kurz);
  } else if (y > .9 + n && z > .5) return feder(V.mi([60, 56, 36], [82, 76, 48], r), kurz);
  /* dunkler Zügel und Augenstreif */
  if (Math.abs(y - .02 + .04 * x) < .26 + n * .5 && x > -1.3 && x < 1.9) return feder(w ? V.mi([92, 86, 54], [112, 104, 66], z) : V.mi([78, 72, 28], [104, 96, 36], z), kurz);
  /* gelbes Überauge, um die Ohrdecken nach unten */
  const braue = x < .9 && x > -2.3 && Math.abs(y - .6 + .18 * Math.max(0, -x - .4) * (1 + .4 * Math.max(0, -x - .4))) < .3 + n * .5;
  if (braue) return feder(V.mi(GELB, GELB2, z), kurz);
  const ohr = auf(1.2, .8, Math.hypot((x + .75) / 1.3, (y + .65) / .72) + n);
  if (ohr > .5) return feder(V.mi(KOPF, w ? [108, 102, 70] : [124, 124, 52], z), kurz);
  if (y < -.5 && x > -1.6 + n + .25 * (y + 1)) {
    const brust = auf(-2.0, -3.4, y);
    if (w && y < -1.6 && z > .68) return feder(V.mi([78, 72, 46], [104, 96, 62], r), { ...kurz, kehle: 1 });
    return feder(V.mi(V.mi(GELB, GELB2, z), w ? WEISS : [232, 204, 30], brust * (w ? .7 : .2)), { ...kurz, breit: .25, kehle: auf(-2.2, -3, y) });
  }
  let c = V.mi(KOPF, KOPF2, z); if ((w ? z > .6 : z > .85) && y > -2.6) c = V.mi(c, DUNKEL, .55);
  return feder(c, kurz);
}
const ruecken = ({ p, u, z, r }) => {
  if (u < 2.5 + (r - .5)) return feder(V.mi(w ? [180, 174, 80] : [220, 204, 30], w ? [194, 188, 96] : [232, 216, 40], z), { breit: .32, heb: .1 });
  let c = V.mi(RUECK, RUECK2, z); if (strich(p, .6, 2.2)) c = DUNKEL;
  return feder(c, { breit: .3 });
};
const unten = ({ p, u, z, r, v }) => {
  const hell = auf(5.3, 3.8, u + .7 * v + (r - .5));
  let c = V.mi(V.mi(GELB, GELB2, z), WEISS, hell);
  if (w) c = V.mi(c, WEISS, auf(6.4, 5.2, u) * .55);
  const wo = w ? auf(6.8, 5.8, u) : auf(5.2, 4.2, u) * auf(-.9, -.55, v);
  if (wo > .3 + .4 * r && v > -.85 && strich(p, w ? .56 : .55, 2.5)) c = V.mi(c, DUNKEL, .9);
  return feder(V.m(c, .95 + .09 * z), { franse: 1, breit: .25, heb: .16, kehle: auf(5.6, 6.6, u) });
};
const hose = ({ z }) => feder(V.mi([184, 178, 140], [162, 154, 116], z), { franse: 1, heb: .2 });
const steiss = ({ z, r }) => feder(z > .78 ? [92, 86, 66] : V.mi(WEISS, [220, 216, 190], r), { breit: .32, heb: .1 });
const buerzel = ({ z }) => feder(V.mi(w ? [176, 170, 78] : [218, 202, 30], w ? [190, 184, 92] : [230, 214, 40], z), { breit: .32, heb: .08 });
const borste = ({ z }) => feder(V.mi([52, 46, 28], [96, 88, 46], z), { breit: .12, heb: .05 });
const Y = w ? [222, 208, 96] : [244, 214, 22], BI = w ? [224, 214, 130] : [242, 214, 30], S = [40, 37, 30];
const GLSL = vogel.fluegel({
  hand: { c: S, kante: [214, 196, 34], kantebreit: .34, kanteab: .3, basis: Y, basislang: w ? .24 : .34, nach: i => i > 7 ? { basis: null } : {} }, arm: { c: S, basis: Y, basislang: w ? .34 : .46, kante: [190, 176, 40], kantebreit: .26, kanteab: .55 },
  schirm: { c: [38, 35, 29], saum: w ? [200, 196, 156] : [204, 196, 120], saumbreit: .22 }, handdecken: { c: S }, daumen: { c: S }, grosse: { c: S, spitze: BI, spitzelang: w ? .22 : .32 }, mittlere: { c: S, spitze: BI, spitzelang: w ? .32 : .42 },
  kleine: { c: w ? [112, 108, 66] : [126, 128, 38] }, schulter: { c: RUECK, streu: .34 }, buerzel: { c: w ? [160, 154, 70] : [190, 180, 36] }, unter: { c: [222, 216, 170] },
  schwanz: { alle: { c: S, basis: Y, basislang: w ? .42 : .55, kante: [170, 160, 50], kantebreit: .26 }, innen: { c: S, kante: [130, 126, 66], kantebreit: .24 }, aussen: { c: S, basis: Y, basislang: w ? .48 : .62, kante: [180, 170, 70], kantebreit: .2 } },
  schwanzunter: { c: [70, 66, 46], basis: Y, basislang: .55 }
}, { bauch: w ? [.5, .48, .34] : [.55, .50, .16] });
return { name: "Erlenzeisig", laenge_cm: 12, spannweite_cm: 22, mcm: 1.3333,
  ...vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 41,
    kopf: 1.52, kopfmitte: [11.4, 24.5], kehle: .65, kopfweit: [6, 4], kopfhoch: .96, kopfbreit: 1.13, ringbreit: .4, aufrecht: 4, auge: .96, augenort: [7.75, 32.95], iris: [38, 24, 18], pupille: .78, ring: w ? [150, 140, 90] : [120, 110, 40],
    achse: [[-9.6, 9.7, 1.6, 2.1, 1.9], [-7.3, 10.7, 3.7, 4.4, 4.1], [-4.4, 11.9, 5.7, 6.6, 6.1], [-1.1, 13.2, 7.3, 8.0, 7.5], [2.2, 14.7, 8.0, 8.5, 8.1], [5.2, 16.7, 7.7, 8.0, 7.8], [7.8, 19.0, 7.2, 6.8, 6.8], [9.6, 21.6, 6.4, 5.6, 5.9]], bug: [7.2, 17.7], sk: { HUEFTE: [.4, 11.0], KNIE: [2.2, 8.0, 3.2], FERSE: [-1.8, 5.5, 2.6], FUSS: [1.2, .5, 2.6] },
    schnabelform: { lang: 3.75, hoch: .92, tief: .74, dick: .66, first: 4, kinn: 1.05, haken: 0 }, horn: [164, 138, 126], spitz: [66, 56, 54], lippe: [110, 92, 84], borsten: .6,
    flbreit: 1.32, spann: 46, hand: .92, schwanz: 19, schwanzbreit: 1.45, stufe: -.15, beinfarbe: [120, 90, 78], lauf: .29,
    vh: { lied: "schwatz", bogenflug: 1, flink: 2.8, picken_ast: .8 } }, kleid),
  glsl: GLSL };
};
