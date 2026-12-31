/* Waldohreule. Gerüst _eulen.js: schlank und aufrecht, lange eng stehende Federohren, orange Augen, rostgelber Schleier mit dunklem Rand und weißem X zwischen den Augen,
   unten hell ockerfarben mit dunklen Längsstrichen samt Querästen bis zum Bauch */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), eulen = require("./_eulen.js");
module.exports = kleid => {
const DU = [52, 40, 30], BR = [130, 108, 84], OCKER = [172, 138, 100], CREME = [212, 198, 172], WEISS = [232, 228, 216], GRAU = [146, 134, 120];
const scheitel = ({ z, zz, q, y }) => { const k = zz(), mitte = auf(1.8, .6, q) * auf(3, 5, y); let c = V.mi(BR, OCKER, z * .7); if (k > .78) c = [204, 188, 160]; return { c, typ: k > .5 || mitte > .5 ? 1 : 2.3, mc: DU, w: mi(2.4, 1.0, mitte), franse: .75, breit: .26, heb: .14 }; };
const ruecken = ({ z, zz }) => ({ c: V.mi(V.mi(BR, GRAU, z), OCKER, auf(.6, 1, zz())), typ: zz() > .4 ? 1 : 2.3, mc: DU, w: 1.4, rand: [200, 180, 146], randb: .10, franse: .5, breit: .40, heb: .18 });
const unten = ({ u, v, z, r, zz }) => { const hals = auf(5.2, 6.6, u), flanke = auf(-.7, -.1, v), k = zz(), kraft = zz(); let c = V.mi(WEISS, CREME, z); c = V.mi(c, OCKER, Math.min(.85, (.2 + flanke * .35 + hals * .65) * auf(.2, .6, r) + .15 * z)); const strich = k < mi(.52, .72, hals), quer = !strich && k > .76;
  return { c, typ: strich ? 1 : quer ? 2.3 : 0, mc: strich ? V.mi(DU, [90, 62, 40], z * .6) : [130, 102, 76], w: strich ? mi(3.6, 1.4, kraft * mi(.6, 1, hals)) : 3, randb: 0, franse: .85, breit: mi(.28, .36, z), heb: .15 }; };
const hose = ({ z, zz }) => ({ c: V.mi([208, 176, 128], OCKER, z * .6), typ: zz() > .85 ? 1 : 0, mc: [130, 96, 66], w: 3, franse: 1, breit: .24, heb: .2 });
const steiss = ({ z, zz }) => ({ c: V.mi(CREME, OCKER, z * .5), typ: zz() > .75 ? 1 : 0, mc: [110, 80, 54], w: 3, franse: .8, breit: .26, heb: .12 });
const buerzel = ({ z }) => ({ c: V.mi(BR, OCKER, z), typ: 2.3, mc: DU, w: 1.4, franse: .4, breit: .28, heb: .08 });
const art = eulen({ scheitel, ruecken, unten, hose, steiss, buerzel, saat: 13, gewichte: { schlafen: 2.2 },
  schlank: .83, kopf: .93,
  kopfform: { breit: 7.7, hoch: 7.3, scheitel: 6.4, wange: .45 },
  schleier: { umriss: [[0, 4.0], [20, 5.6], [40, 6.6], [65, 6.6], [95, 6.2], [125, 5.9], [150, 5.5], [180, 5.2]], farben: [[186, 120, 62], [214, 154, 90]], ringe: .35, auge: [66, 42, 28], augeweit: .35, augestark: .8, rand: [40, 28, 20], randbreit: .06, saum: [228, 212, 180], saumstark: .7, bart: [214, 196, 164], borste: [[238, 232, 218], [190, 170, 140]] },
  striche: [ /* weißes X: oben von der Schnabelwurzel schräg auf die Stirn und in die Ohren, unten als helle Zügel schräg hinab */ [[[.35, .2, .4], [.55, 2.2, .6], [1.2, 4.0, .7], [2.0, 5.6, .55]], [244, 238, 222], 1], [[[.4, .2, .35], [1.1, -1.3, .55], [2.2, -2.3, .4]], [224, 212, 186], .9],
    /* dunkle Streifen senkrecht durch die Augen */ [[[1.45, 4.3, .35], [1.3, 3.0, .45]], [40, 26, 18], .9], [[[.95, 2.2, .45], [1.0, 1.0, .5], [1.3, -.1, .25]], [52, 32, 20], .9],
    /* dunkle Stirnmitte */ [[[0, 1.6, .2], [0, 3.8, .45], [0, 7.5, 1.1]], [70, 50, 34], .85] ],
  rund: 1, augevor: .42, auge: 1.45, augenort: [1.05, 2.8], augenrichtung: [.95, .02, .17], iris: [232, 112, 16], pupille: .68, ring: [40, 26, 18],
  schnabelform: { gross: .9, laenge: 1 }, horn: [72, 66, 62], spitz: [52, 48, 46],
  ohren: { laenge: 8.0, ort: [1.7, 6.2, 2.3], richtung: [-.10, .97, .20], breit: 1.5, zahl: 11, farben: [[36, 24, 16], [190, 146, 96]] },
  beinfarbe: [200, 170, 124], fuss: .95, ansichten: { vorn: [90, 3, [0, 12.5, 0], 26, {}] },
  schwanz: 14, fluegel: 1.06, flz: .94, tief: .93,
  tarn: { dunkel: [52, 40, 30], braun: [128, 106, 82], hell: [184, 150, 108], weiss: [226, 218, 198], unten: [224, 210, 182], flecken: .5 },
  vh: { schlag: 2.8, rufen: { reihe: [[0, .42], [2.4, .42], [4.8, .42], [7.2, .42]], offen: .08, kehle: .9 } }
}, kleid);
return { name: "Waldohreule", laenge_cm: 36, spannweite_cm: 95, mcm: .2958, ...art };
};
