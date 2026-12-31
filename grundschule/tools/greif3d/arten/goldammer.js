/* Goldammer. Gerüst in _singvogel.js. Ammer: flache Stirn, kleiner Kegelschnabel, langer gekerbter Schwanz mit weißen Außenfedern. Männchen: leuchtend gelber Kopf mit wenigen olivdunklen Strichen (Augenstreif, Rahmen der Ohrdecken,
   Bartstrich, Scheitelseiten), gelbe Unterseite mit rostiger Brust und Flankenstreifen, rostroter Bürzel, braun-schwarz gestreifter Rücken. Weibchen (w) matter, graugrün, dicht gestrichelt; Männchen im Winter (winter) dazwischen */
"use strict";
const { mi, auf, V, rausch } = require("../rechnen.js"), vogel = require("./_singvogel.js");
module.exports = kleid => {
const w = kleid === "w", wi = kleid === "winter", art = (m, f, s) => w ? f : wi ? s : m;
const GELB = art([232, 196, 12], [204, 182, 74], [216, 184, 36]), GELB2 = art([242, 208, 24], [218, 198, 92], [230, 200, 52]), STRICH = art([78, 60, 22], [66, 52, 30], [72, 56, 26]), OLIV = art([152, 134, 46], [124, 112, 66], [140, 122, 52]);
const BRUST = art([172, 126, 36], [164, 146, 78], [178, 138, 46]), FLANKE = art([214, 170, 30], [194, 172, 98], [208, 168, 44]), FSTRICH = art([126, 70, 28], [106, 80, 46], [112, 70, 32]);
const RUECK = art([140, 104, 52], [130, 110, 70], [138, 108, 58]), DUNKEL = [44, 34, 24], ROST = art([168, 84, 34], [152, 92, 46], [160, 86, 38]);
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .95, breit: .3, heb: .14, ...extra });
const strich = (c, mc, br, extra = {}) => feder(c, { typ: 1, mc, w: br, franse: .8, ...extra });
/* Abstand zu einem Linienzug */
const zug = (P, x, y) => { let d = 9; for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], [c, e] = P[i], u = c - a, v = e - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v))); d = Math.min(d, Math.hypot(x - a - u * t, y - b - v * t)); } return d; };
/* x, y vom Auge aus im Kopfmaß, q Abstand von der Mitte */
function kopffarbe({ x, y, z, r, q }) {
  y = y < -.95 ? y - .4 : y < 0 ? y * 1.42 : y; /* Auge sitzt tief: die Zeichnung unter dem Auge bleibt am Schnabel */
  const n = (r - .5) * .34, kurz = { breit: .23, heb: .1 };
  let c = V.mi(GELB, GELB2, z);
  if (x < -4.3 + n + .2 * y && (y > -2.6 || q < 2.6)) return strich(V.mi(OLIV, RUECK, auf(-5, -6.5, x) * .6), STRICH, art(1.5, 1.0, 1.2), { breit: .28 });
  if (y < -3.6 - .1 * x) { const s = Math.abs(q * 1.15 - Math.round(q * 1.15)) < .2 && rausch(q * 2.3 + 4, y * .8, 7) > art(.52, .4, .46) && q > .7; return s ? strich(V.mi(c, BRUST, .5), FSTRICH, art(1.3, 1.2, 1.2), { breit: .22, kehle: auf(-2.6, -3.6, y) }) : feder(V.mi(c, BRUST, auf(.6, 2.2, q) * auf(-3.6, -4.8, y) * .8), { ...kurz, breit: .26, kehle: auf(-2.2, -3, y) }); }
  if (y > 1.0 && x < .5) c = V.mi(c, OLIV, art(.1, .45, .35) * auf(.5, -2.5, x));
  /* Ohrdecken oliv überhaucht */
  const ohr = Math.hypot((x + 2.1) / 1.7, (y + .9) / .95); c = V.mi(c, OLIV, auf(1.2, .6, ohr) * art(.35, .8, .6));
  const linie = Math.max(
    auf(.42, .2, zug([[-.9, 0], [-2.2, -.15], [-3.9, -.05]], x, y) + n * .4),
    auf(.42, .2, zug([[-3.9, -.05], [-3.5, -1.5], [-2.3, -1.95], [-.4, -1.45]], x, y) + n * .3),
    auf(.34, .12, zug([[1.0, -1.85], [-.2, -2.7], [-1.5, -3.3]], x, y) + n * .4) * art(.6, 1, .8),
    q > art(.9, 1.2, 1.0) ? auf(art(.62, .46, .55), art(.34, .2, .3), zug([[1.0, 1.45], [-1.2, 1.85], [-3, 1.75], [-4.6, 1.0]], x, y) + n * .4) : 0);
  if (linie > r * .5 + .2) return feder(V.mi(STRICH, c, .06), kurz);
  if (y > 1.2 && x < 1.0 && rausch(q * 3.1, x * .7, 3) > art(.66, .46, .54)) return strich(c, STRICH, 1.0, { breit: .22, heb: .1 });
  if (w && y < -2.0 && rausch(q * 2.6, y, 11) > .68) return strich(c, STRICH, 2.0, kurz);
  return feder(c, { ...kurz, kehle: auf(-2.2, -3, y) });
}
const ruecken = ({ u, z, r, p }) => {
  if (u < 2.7 + (r - .5)) return feder(V.mi(ROST, [188, 108, 46], z), { breit: .34, rand: [196, 140, 78], randb: .08 });
  const c = V.mi(V.mi(RUECK, [168, 130, 70], z), OLIV, auf(5.8, 7.4, u + (r - .5))), s = rausch(p[2] * 1.15 + 3, u * .5, 1);
  return strich(s > .56 ? V.mi(c, DUNKEL, .45) : c, DUNKEL, s > .46 ? .65 : 1.7, { breit: .34, heb: .16 });
};
const unten = ({ u, z, r, v, p }) => {
  let c = V.mi(FLANKE, GELB2, auf(.15, -.55, v)); c = V.mi(c, BRUST, auf(3.6, 5.2, u + (r - .5)) * auf(6.8, 5.6, u) * auf(-.8, -.35, v) * (.45 + .5 * z));
  c = V.mi(c, [240, 220, 120], auf(3.0, 1.4, u) * .5); c = V.m(c, .95 + .1 * z);
  /* feine Längsstriche: schmale Bahnen rund um den Rumpf, an Brustseite und Flanke */
  const th = Math.atan2(p[2], v * 6) * 4.6 + (rausch(u * .9, p[2] * .5, 5) - .5) * .9, bahn = Math.abs(th - Math.round(th)), seite = auf(-.98, -.6, v) * auf(1.0, 2.2, u) * auf(.5, 1.4, Math.abs(p[2]));
  if (bahn < art(.25, .27, .25) && rausch(u * 1.3 + 7, Math.round(th), 2) > art(.3, .28, .29) && seite > r * .4) return strich(V.mi(c, FSTRICH, .25), FSTRICH, art(1.0, 1.0, 1.0), { breit: .24, kehle: auf(5.6, 6.6, u) });
  return feder(c, { breit: .27, franse: 1, heb: .18, kehle: auf(5.6, 6.6, u) });
};
const hose = ({ z }) => feder(V.mi([204, 180, 92], [186, 164, 88], z), { franse: 1, heb: .2 });
const steiss = ({ z, r }) => r < .2 ? strich(V.mi([236, 220, 130], [226, 208, 120], z), [112, 80, 40], 1.4, { breit: .3, heb: .1 }) : feder(V.mi([238, 222, 134], [226, 210, 124], z), { breit: .34, heb: .1 });
const buerzel = ({ z }) => feder(V.mi(ROST, [190, 108, 46], z), { breit: .32, heb: .08, rand: [198, 142, 80], randb: .1 });
const borste = ({ z }) => feder(V.mi(art([188, 158, 40], [140, 124, 66], [164, 140, 48]), [120, 100, 40], z), { breit: .13, heb: .05 });
const D = [48, 38, 26];
const GLSL = vogel.fluegel({
  hand: { c: D, kante: art([190, 166, 70], [160, 144, 88], [180, 156, 76]), kantebreit: .28, kanteab: .2 }, arm: { c: D, kante: [172, 112, 52], kantebreit: .42, kanteab: .2 },
  schirm: { c: [40, 30, 22], saum: art([180, 112, 52], [166, 132, 84], [186, 126, 66]), saumbreit: .34 }, handdecken: { c: D, kante: [140, 112, 60] }, daumen: { c: D },
  grosse: { c: [48, 36, 24], saum: [170, 112, 58], saumbreit: .28, spitze: [214, 184, 128], spitzelang: .14 }, mittlere: { c: [50, 38, 26], saum: [160, 108, 56], saumbreit: .2, spitze: [216, 188, 132], spitzelang: .18 },
  kleine: { c: art([128, 100, 46], [112, 98, 60], [122, 100, 52]), mitte: [66, 50, 28], mittebreit: .35 }, schulter: { c: art([164, 112, 54], [150, 124, 80], [160, 118, 64]), mitte: DUNKEL, mittebreit: .55, saum: art([186, 146, 80], [184, 164, 116], [190, 156, 92]), saumbreit: .16, streu: .12 },
  buerzel: { c: ROST }, unter: { c: [222, 212, 168] },
  schwanz: { alle: { c: [52, 42, 32], kante: [138, 108, 68], kantebreit: .2 }, 4: { innenfahne: [236, 234, 224], spitze: [236, 234, 224], spitzelang: .42 }, aussen: { c: [52, 44, 36], aussen: [236, 234, 224], aussenstark: .95, spitze: [236, 234, 224], spitzelang: .5 } }
}, { bauch: art([.55, .42, .05], [.45, .38, .16], [.5, .4, .1]) });
return { name: "Goldammer", laenge_cm: 16.5, spannweite_cm: 26, mcm: .9697,
  ...vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 41,
    kopf: 1.32, kopfmitte: [12.1, 23.9], kopfhoch: .88, kopfbreit: 1.04, kehle: .9, kopfweit: [6, 4], ringbreit: .45, aufrecht: 5, auge: .98, augenort: [7.85, 33.0], iris: [44, 28, 18], pupille: .72, ring: art([190, 158, 40], [170, 154, 90], [180, 152, 54]),
    achse: [[-10.0, 9.8, 1.6, 2.0, 1.9], [-7.6, 10.8, 3.5, 4.2, 3.9], [-4.6, 11.9, 5.6, 6.4, 5.9], [-1.2, 13.2, 7.1, 7.8, 7.3], [2.2, 14.7, 7.7, 8.3, 7.9], [5.4, 16.5, 7.3, 7.8, 7.5], [8.1, 18.7, 6.6, 6.3, 6.4], [10.2, 21.1, 5.6, 5.0, 5.2]], bug: [7.3, 17.5], sk: { HUEFTE: [.4, 11.0], KNIE: [2.2, 8.0, 3.2], FERSE: [-1.8, 5.5, 2.6], FUSS: [1.2, .5, 2.6] },
    schnabelform: { lang: 3.3, hoch: .95, tief: 1.05, dick: .85, first: 1.6, kinn: 1.3, haken: .0 }, horn: [128, 130, 140], spitz: [70, 66, 68], lippe: [112, 96, 90], borsten: .55,
    flbreit: 1.3, spann: 46, hand: .86, schwanz: 25, schwanzbreit: 1.5, stufe: -.13, beinfarbe: [164, 118, 92], lauf: .32,
    ansichten: { seite: [0, 3, [-5, 17, 0], 30, {}], links: [180, 3, [-5, 17, 0], 30, {}], schraeg: [38, 6, [-4.5, 17, 0], 29, { kd: -.2 }] },
    vh: { lied: "ammer", bogenflug: .7, flink: 2.4, gewichte: {} }, gewichte: { singen: 2 } }, kleid),
  glsl: GLSL };
};
