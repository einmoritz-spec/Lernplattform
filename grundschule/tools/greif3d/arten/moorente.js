/* Moorente. Kastanienbraun mit hohem Scheitel. Erpel: Kopf, Brust und Flanken satt mahagonibraun, weißes Auge, dunkler schmaler Halsring, Rücken fast schwarzbraun, reinweißes Heck unter dem Schwanz,
   dunkelgrauer Schnabel mit schwarzer Spitze, breite weiße Flügelbinde. Weibchen: matter braun, dunkles Auge. Gemeinsames in _tauchenten.js */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), tauchente = require("./_tauchenten.js");
module.exports = kleid => {
const w = kleid === "w";
const KA = w ? [80, 54, 39] : [70, 33, 23], KD = w ? [56, 39, 29] : [48, 23, 18], RUE = w ? [44, 33, 27] : [31, 23, 21];
function farbe({ teil, p, x, y, u, v, z, r }) {
  if (teil === "kopf" || teil === "hals") {
    const h = p[1] - .22 * (p[0] - 11), ring = !w && Math.abs(h - 22.3) < .38;
    let c = V.mi(KA, KD, z * .6 + auf(1.0, 2.8, y) * .35); if (ring) c = [34, 20, 18]; if (w) c = V.mi(c, [122, 96, 74], auf(1.8, 3.0, x) * auf(.4, -.8, y) * .55);
    return { c, typ: 0, franse: .7, breit: .22, heb: .1, kehle: auf(-1.2, -2.2, y) };
  }
  if ((teil === "steiss" || u < 1.75 && v < .3) && !(p[1] < 8)) return { c: V.mi([232, 231, 228], [216, 213, 206], z), typ: 0, franse: .45, breit: .42, heb: .08 };
  if (teil === "ruecken" || teil === "buerzel" || u < 1.55) return { c: V.mi(RUE, V.m(RUE, 1.25), z * .6), typ: 0, franse: .35, breit: .42, heb: .08 };
  const bauch = auf(-.82, -1, v) * auf(4.8, 4.0, u), c = V.mi(V.mi(V.mi(KA, KD, z * .25), w ? [100, 70, 48] : [86, 40, 25], .3 + .2 * r), [176, 164, 150], bauch * .7);
  return { c, typ: 0, franse: .7, breit: .3, heb: .03 };
}
const schnabelfarbe = ({ t, h, w: q }) => { const hell = auf(.68, .76, t) * auf(.93, .88, t), c = V.mi([58, 62, 70], [92, 98, 108], h * .6); return V.mi(V.mi(c, w ? [100, 104, 108] : [140, 156, 176], hell), [22, 20, 24], Math.max(auf(.9, .94, t), auf(.84, .9, t) * auf(.55, .25, q))); };
const T = { hs: w ? [56, 42, 34] : [46, 34, 30], sp: [200, 196, 188], binde: [236, 232, 224], handbinde: 1, schulter: RUE, rand: V.m(RUE, 1.6), saum: .15, welle: 0, deck: RUE, schirm: V.m(RUE, .95), schwanz: RUE, unter: [222, 218, 210], bauch: w ? [.3, .22, .15] : [.45, .36, .3], lid: w ? [[.05, .025, .014], [.11, .055, .03]] : [[.05, .01, .006], [.13, .025, .012]] };
return { name: "Moorente", laenge_cm: 40, spannweite_cm: 65, mcm: .2158,
  ...tauchente({ kopf: 1.1, kopfmitte: [12.9, 28.4], spann: 43.9, arm: .82, hand: .98,
    /* hoher Scheitel über und kurz hinter dem Auge */ kopfkugeln: [{ m: [6.6, 35.6, 0], r: [2.4, 2.1, 2.1], k: 1.2 }],
    schnabelform: { lang: 6.3, oben: [[0, 2.35], [.15, 1.9], [.4, 1.1], [.65, .68], [.85, .5], [1, .35]], breit: [[0, 1.2], [.3, 1.1], [.6, 1.2], [.82, 1.35], [1, 1.15]] },
    farbe, federn: .82, grenzen: [(p, u) => p[0] < -5 ? p[1] - 15.2 : 9], schnabelfarbe, iris: w ? [86, 48, 24] : [240, 238, 228], pupille: w ? .55 : .42, ring: w ? [80, 56, 42] : [60, 24, 18], lippe: [34, 36, 42],
    beinfarbe: [100, 106, 110], kralle: [44, 40, 40], saat: 14, taucht: true, gewichte: { gruendeln: 0, picken: 0, tauchen: 4, schwimmen: 5 } }, kleid, T) };
};
