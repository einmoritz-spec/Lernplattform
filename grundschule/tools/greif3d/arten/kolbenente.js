/* Kolbenente. Erpel: dicker fuchsroter Kopf mit heller, buschiger Haube, korallenroter Schnabel, rotes Auge, Hals, Brust, Bauch und Heck schwarz, große weiße Flanke, graubrauner Rücken mit weißem Schulterfleck.
   Weibchen: braun, dunkelbraune Kappe bis übers Auge, große weißgraue Wangen, dunkler Schnabel mit rosa Spitze. Schlichtkleid: wie Weibchen, aber roter Schnabel und rotes Auge. Gemeinsames in _tauchenten.js */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), tauchente = require("./_tauchenten.js");
module.exports = kleid => {
const erpel = !kleid, schl = kleid === "schlicht";
const SZ = [20, 18, 19], WE = [236, 233, 226], RUE = [102, 90, 76];
function farbeE({ teil, p, x, y, u, v, z, r }) {
  if (teil === "kopf" || teil === "hals") {
    const h = p[1] - .50 * (p[0] - 12) + (z - .5) * .3;
    if (h > 23.6) { let c = V.mi([104, 46, 29], [180, 112, 54], auf(.2, 2.6, y + .10 * x + (r - .5) * .4)); c = V.mi(c, [72, 38, 31], auf(-.6, -2.6, y) * .8); c = V.mi(c, [194, 132, 68], z * .3 * auf(1.2, 2.6, y)); return { c, typ: 0, franse: .95, breit: .2, heb: .2 + .12 * auf(0, 2, y), kehle: auf(-1.2, -2.2, y) }; }
    return { c: V.mi(SZ, [34, 28, 28], z), typ: 0, franse: .6, breit: .3, heb: .08 };
  }
  if (u > 4.5 + .35 * auf(0, .9, v)) return { c: V.mi([18, 17, 19], [40, 31, 28], z * r), typ: 0, franse: .5, breit: .42, heb: .1 };
  if (teil === "steiss" || u < (teil === "ruecken" || teil === "buerzel" ? .9 : 1.7)) return { c: V.mi(SZ, [34, 32, 32], z), typ: 0, franse: .35, breit: .42, heb: .06 };
  if (teil === "ruecken") return u > 3.9 && v < .75 ? { c: WE, typ: 0, franse: .4, breit: .4, heb: .1 } : { c: V.mi(RUE, [90, 80, 68], z), typ: 0, rand: [116, 104, 90], randb: .1, franse: .35, breit: .42, heb: .1 };
  if (tauchente.flanke(p) > 0 || v > .45) return { c: V.mi([28, 24, 24], [46, 40, 37], z), typ: 0, franse: .4, breit: .4, heb: .06 };
  return { c: V.mi([232, 229, 222], [220, 214, 204], z), typ: 0, franse: .3, breit: .42, heb: .04 };
}
function farbeW({ teil, p, x, y, u, v, z, r }) {
  const BR = [128, 106, 86], DU = [80, 62, 48];
  if (teil === "kopf" || teil === "hals" && y > -5) {
    const kappe = y > -.15 - .06 * x + (r - .5) * .4 || x < -3.6 && y > -3.2;
    const c = kappe ? V.mi([72, 50, 36], [96, 70, 50], z * .7 + .3 * auf(.5, 2.5, y)) : V.mi([188, 180, 166], [164, 152, 138], z * .6 + auf(-3, -4.5, y));
    return { c, typ: 0, franse: .7, breit: .22, heb: .1, kehle: auf(-1.2, -2.2, y) };
  }
  if (teil === "steiss") return { c: V.mi([206, 196, 178], [180, 166, 146], z), typ: 0, franse: .5, breit: .4, heb: .08 };
  if (teil === "buerzel" || teil === "ruecken") return { c: V.mi([100, 82, 66], DU, z * .6), typ: 0, rand: [164, 138, 110], randb: .14, franse: .35, breit: .44, heb: .1 };
  const hell = auf(-.1, -.7, v) * .6, c = V.mi(V.mi(BR, [148, 128, 106], z), [196, 182, 162], hell + .5 * auf(5, 6.2, u));
  return { c, typ: 0, rand: [182, 158, 128], randb: .12, franse: .45, breit: .46, heb: .12 };
}
const rot = ({ t, h, w }) => t > .93 && w < .6 ? [226, 168, 140] : V.mi([214, 36, 50], [236, 78, 62], auf(.5, 1, t) * .6 + .2 * h);
const schnabelfarbe = erpel || schl ? rot : ({ t, h, w }) => t > .72 && !(w < .35 && h > .8 && t < .93) ? [204, 116, 100] : V.mi([52, 50, 52], [74, 68, 68], t);
const T = erpel ? { hs: [66, 56, 50], sp: [200, 196, 188], binde: [234, 232, 226], handbinde: 1, schulter: RUE, buerzel: [92, 80, 68], rand: [120, 108, 92], saum: .15, welle: 0, deck: [98, 86, 72], schirm: [86, 76, 64], schwanz: [48, 42, 40], unter: [222, 218, 210], bauch: [.03, .025, .025], lid: [[.12, .03, .012], [.30, .09, .02]], hornglanz: .45 }
  : { hs: [68, 54, 44], sp: [186, 180, 168], binde: [214, 208, 196], handbinde: .8, schulter: [104, 86, 68], buerzel: [92, 74, 58], rand: [170, 144, 114], saum: .4, welle: 0, deck: [112, 88, 66], schirm: [100, 80, 60], schwanz: [96, 78, 62], unter: [200, 192, 178], bauch: [.3, .25, .2], lid: [[.06, .035, .02], [.14, .09, .06]] };
return { name: "Kolbenente", laenge_cm: 56, spannweite_cm: 88, mcm: .1587,
  ...tauchente({ kopf: 1.17, kopfbreit: 1.06, kopfmitte: [12.9, 28.6], halsdick: 1.05, spann: 42.4, arm: .80, hand: .96, tief: .62,
    kopfkugeln: [{ m: [5.8, 35.5, 0], r: [3.8, 3.1, 2.9], k: 1.3 }, { m: [5.2, 33.2, 0], r: [3.2, 3.0, 2.8], k: 1.2 }], haube: 1.5, kopffedern: erpel ? 1.8 : 1.2,
    schnabelform: { lang: 6.6, oben: [[0, 2.0], [.15, 1.65], [.4, 1.05], [.65, .68], [.85, .48], [1, .32]], breit: [[0, 1.15], [.3, 1.02], [.6, 1.05], [.82, 1.1], [1, .95]] },
    farbe: erpel ? farbeE : farbeW, grenzen: erpel ? [tauchente.flanke, (p, u) => (u - 4.7) * 4] : [], schnabelfarbe, iris: erpel || schl ? [240, 44, 30] : [92, 48, 26], pupille: .5, ring: erpel ? [120, 44, 26] : [70, 54, 44], lippe: erpel || schl ? [150, 36, 40] : [90, 60, 56],
    beinfarbe: erpel ? [220, 90, 56] : [170, 112, 84], saat: 11, taucht: true, gruendelt: true, gewichte: { gruendeln: 2.5, tauchen: 2.5, picken: .6 } }, kleid, T) };
};
