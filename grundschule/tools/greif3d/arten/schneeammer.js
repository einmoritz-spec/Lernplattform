/* Schneeammer, Winterkleid. Gerüst in _singvogel.js. Kräftige Ammer mit flacher Stirn, langen Flügeln und gekerbtem Schwanz. Männchen ("") weiß mit rostfarbenem Scheitel, rundem Ohrfleck und Brustband, gelber Kegelschnabel mit dunkler Spitze,
   schwarze Beine, rostbraun-schwarz gestreifter Rücken, großes weißes Flügelfeld, schwarze Handspitzen, weiße Schwanzaußenfedern. Weibchen (w) brauner, Scheitel dunkel gestrichelt, weniger Weiß im Flügel */
"use strict";
const { mi, auf, V, rausch } = require("../rechnen.js"), vogel = require("./_singvogel.js");
module.exports = kleid => {
const w = kleid === "w", art = (m, f) => w ? f : m;
const WEISS = [238, 235, 227], SCHW = [34, 30, 28], DUNKEL = [40, 28, 20], ROST = art([180, 112, 56], [184, 110, 54]), ROSTD = art([104, 62, 34], [96, 58, 34]), SAND = art([232, 210, 176], [230, 200, 158]), RUECK = art([166, 116, 72], [170, 116, 68]);
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .95, breit: .3, heb: .14, ...extra });
const strich = (c, mc, br, extra = {}) => feder(c, { typ: 1, mc, w: br, franse: .8, ...extra });
/* x, y vom Auge aus im Kopfmaß, q Abstand von der Mitte */
function kopffarbe({ x, y, z, r, q }) {
  y = y < -.95 ? y - .4 : y < 0 ? y * 1.42 : y; /* Auge sitzt tief: die Zeichnung unter dem Auge bleibt am Schnabel */
  const n = (r - .5) * .4, kurz = { breit: .23, heb: .1 };
  /* Nacken: sandbraun, fein gestrichelt */
  if (x < -4.5 + n + .2 * y && (y > -2.4 || q < 2.6)) return strich(V.mi(art([196, 146, 96], [192, 138, 90]), RUECK, auf(-5, -6.5, x)), [96, 66, 44], 1.4, { breit: .28 });
  /* Kappe mit dunklerer Mitte */
  if (y > 1.55 + n - .15 * auf(-.5, -3, x) && x < 1.7 + n) {
    const c = V.mi(ROST, ROSTD, auf(1.9, .5, q) * auf(1.9, 2.6, y) * .9);
    if (w && rausch(q * 3.2, x * .7, 3) > .46) return strich(V.mi(c, SAND, .35), [60, 42, 28], .9, { breit: .22, heb: .1 });
    return feder(V.mi(c, SAND, z * z * art(.25, .2)), { ...kurz, breit: .25 });
  }
  /* runder Ohrfleck und Bogen nach hinten oben */
  const ohr = Math.hypot((x + 2.2) / 1.35, (y + 1.05) / .9) + n * .5;
  if (ohr < 1) return feder(V.mi(ROST, ROSTD, z * .5), kurz);
  if (x < -3.0 && x > -4.5 && y > -1.6 && y < 1.0 && r < .55) return feder(V.mi(ROST, SAND, .25), kurz);
  let c = V.mi(WEISS, [226, 220, 208], z);
  /* Gesicht sandfarben überhaucht: Zügel, Stirn */
  c = V.mi(c, SAND, Math.max(auf(.4, 1.5, y) * .8, auf(1.4, .5, Math.hypot((x + 1) / 2, (y + .7) / 1.4)) * art(.35, .9)));
  /* Brustband: an den Seiten kräftig, vorn schwach */
  const band = auf(1.4, .5, Math.abs(y + 5.0 - .2 * x + n * 1.2)) * (art(.3, .3) + art(.7, .7) * auf(1.0, 2.6, q));
  if (band > r * .7 + .12) return feder(V.mi(ROST, [200, 140, 86], z), { ...kurz, breit: .26, kehle: auf(-2.6, -3.6, y) });
  return feder(c, { ...kurz, breit: .26, kehle: auf(-2.2, -3, y) });
}
const ruecken = ({ u, z, r, p }) => {
  if (u < 2.7 + (r - .5)) return strich(V.mi(art([196, 134, 76], [180, 142, 104]), [220, 180, 136], z), [104, 68, 42], 1.8, { breit: .34 });
  const c = V.mi(RUECK, SAND, z * z * .7), s = rausch(p[2] * 1.15 + 3, u * .5, 1);
  return strich(s > .53 ? V.mi(c, DUNKEL, .65) : c, DUNKEL, s > .44 ? .5 : 1.4, { breit: .34, heb: .16 });
};
const unten = ({ u, z, r, v }) => {
  let c = V.mi(WEISS, [224, 220, 212], z);
  /* rostiger Hauch an Brustseite und Flanke */
  const fl = Math.max(auf(1.6, .4, Math.abs(u - 5.5 + (r - .5) * 1.6)) * auf(-.7, -.2, v), auf(-.45, -.05, v) * auf(1.5, 3, u) * .6) * art(1, 1.05);
  c = V.mi(c, V.mi(ROST, [214, 156, 100], z), fl * (.6 + .4 * r));
  return feder(c, { breit: .27, franse: 1, heb: .18, kehle: auf(5.6, 6.6, u) });
};
const hose = ({ z }) => feder(V.mi([226, 220, 208], [206, 196, 182], z), { franse: 1, heb: .2 });
const steiss = ({ z }) => feder(V.mi(WEISS, [224, 220, 212], z), { breit: .34, heb: .1 });
const buerzel = ({ z }) => strich(V.mi(art([198, 140, 82], [196, 132, 76]), SAND, z * .6), [90, 58, 36], 1.8, { breit: .32, heb: .08 });
const borste = ({ z }) => feder(V.mi([224, 196, 150], [200, 164, 116], z), { breit: .13, heb: .05 });
const SAUM = [190, 126, 70], dk = { c: SCHW, saum: SAUM, saumbreit: .3, spitze: null };
const GLSL = vogel.fluegel(w ? {
  hand: { c: [44, 36, 30], kante: [190, 172, 148], kantebreit: .2, nach: i => i < 7 ? { basis: WEISS, basislang: .24 } : {} },
  arm: { c: [62, 50, 42], kante: [196, 160, 120], kantebreit: .3, basis: WEISS, basislang: .52, nach: i => i < 2 ? { basis: null } : {} },
  schirm: { c: [38, 29, 23], saum: [190, 134, 82], saumbreit: .32 }, handdecken: { c: [56, 46, 40], saum: [190, 168, 140], saumbreit: .18 }, daumen: { c: SCHW },
  grosse: { c: [48, 38, 30], saum: [196, 126, 68], saumbreit: .28, spitze: WEISS, spitzelang: .3 }, mittlere: { c: [52, 40, 30], spitze: WEISS, spitzelang: .42 },
  kleine: { c: [136, 90, 56], saum: [224, 188, 144], saumbreit: .3 }, schulter: { c: RUECK, mitte: DUNKEL, mittebreit: .6, saum: [204, 172, 134], saumbreit: .16, streu: .12 }, buerzel: { c: [194, 134, 80] }, unter: { c: WEISS },
  schwanz: { alle: { c: [44, 36, 30], saum: [186, 160, 128], saumbreit: .14 }, 3: { c: [62, 52, 44], innenfahne: WEISS }, 4: { c: WEISS, spitze: SCHW, spitzelang: .45 }, aussen: { c: WEISS, spitze: SCHW, spitzelang: .3 } }
} : {
  hand: { c: SCHW, kante: [150, 136, 120], kantebreit: .2, nach: i => i < 7 ? { basis: WEISS, basislang: .38 } : {} },
  arm: { c: WEISS, streu: .03, spitze: SCHW, spitzelang: .1, nach: i => i < 2 ? { spitzelang: .45 } : {} },
  schirm: { c: SCHW, saum: SAUM, saumbreit: .32 }, handdecken: { c: WEISS, spitze: SCHW, spitzelang: .4 }, daumen: { c: SCHW },
  grosse: { c: WEISS, streu: .03, nach: i => i > 6 ? dk : {} }, mittlere: { c: WEISS, streu: .03, nach: i => i > 6 ? dk : {} },
  kleine: { c: [236, 230, 216], nach: i => i % 4 == 1 ? { c: [196, 148, 100] } : {} }, schulter: { c: RUECK, mitte: DUNKEL, mittebreit: .65, saum: [216, 176, 128], saumbreit: .16, streu: .12 }, buerzel: { c: [190, 132, 78] }, unter: { c: WEISS },
  schwanz: { alle: { c: SCHW, saum: [186, 144, 100], saumbreit: .14 }, 3: { c: WEISS, spitze: SCHW, spitzelang: .4 }, 4: { c: WEISS, spitze: SCHW, spitzelang: .28 }, aussen: { c: WEISS, spitze: SCHW, spitzelang: .18 } }
}, { bauch: [.55, .53, .48] });
return { name: "Schneeammer", laenge_cm: 16.5, spannweite_cm: 35, mcm: .9697,
  ...vogel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 47,
    kopf: 1.31, kopfmitte: [12.0, 23.7], kopfhoch: .9, kopfbreit: 1.05, kehle: 1, kopfweit: [6, 4], ringbreit: .4, aufrecht: 4, auge: .98, augenort: [7.85, 33.0], iris: [36, 22, 14], pupille: .76, ring: art([120, 90, 66], [136, 112, 90]),
    achse: [[-10.0, 9.8, 1.6, 2.0, 1.9], [-7.6, 10.8, 3.5, 4.3, 4.0], [-4.6, 11.8, 5.7, 6.5, 6.0], [-1.2, 13.0, 7.3, 8.0, 7.5], [2.2, 14.5, 7.9, 8.6, 8.1], [5.4, 16.4, 7.5, 8.0, 7.8], [8.1, 18.6, 6.8, 6.5, 6.6], [10.2, 21.0, 5.8, 5.1, 5.3]], bug: [7.3, 17.4], sk: { HUEFTE: [.4, 11.0], KNIE: [2.2, 7.8, 3.3], FERSE: [-1.8, 5.3, 2.7], FUSS: [1.2, .5, 2.7] },
    schnabelform: { lang: 2.9, hoch: .95, tief: 1.0, dick: .85, first: 1.6, kinn: 1.3, haken: .0 }, horn: [222, 156, 52], spitz: [72, 54, 44], lippe: [176, 122, 60], borsten: .5,
    flbreit: 1.34, spann: 52, hand: 1.0, flz: .9, schwanz: 22, schwanzbreit: 1.5, stufe: -.12, beinfarbe: [48, 42, 40], lauf: .33,
    ansichten: { seite: [0, 3, [-5, 17, 0], 30, {}], links: [180, 3, [-5, 17, 0], 30, {}], schraeg: [38, 6, [-4.5, 17, 0], 29, { kd: -.2 }] },
    vh: { lied: "ammer", laufen: 1, bogenflug: .5, flink: 2.3 }, gewichte: { singen: .8 } }, kleid),
  glsl: GLSL };
};
