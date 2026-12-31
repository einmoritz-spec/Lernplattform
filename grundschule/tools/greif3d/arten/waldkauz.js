/* Waldkauz, braune Form. Gemeinsames Gerüst in _eulen.js, er ist dort der Grundwert: rundlich, großer runder Kopf ohne Ohren, schwarze Augen, zwei weiße Bögen zwischen den Augen bis auf die Stirn,
   dazwischen dunkler Streif zum Schnabel, warm brauner Schleier mit schmalem dunklen Rand, unten hell mit dunklen Stricheln und Querästen, Reihe weißer Schulterflecken, Zehen befiedert */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), eulen = require("./_eulen.js");
module.exports = kleid => {
const DU = [58, 40, 29], BR = [122, 86, 58], ROST = [164, 116, 76], CREME = [226, 210, 182], WEISS = [238, 230, 214];
/* Oberkopf und Nacken: dunkle Schaftflecken, rostbraune Ränder, helle Tupfen */
const scheitel = ({ z, zz, q, y, s }) => { const k = zz(), mitte = auf(1.8, .5, q) * auf(3, 5, y), kragen = auf(1.8, 1.25, s) * auf(5.8, 4, y); let c = V.mi(BR, ROST, z); c = V.mi(c, z > .45 ? [222, 196, 156] : [186, 142, 98], kragen * .85); if (k > .84) c = [212, 188, 152]; return { c, typ: k > .3 || mitte > .5 ? 1 : kragen > .3 ? 0 : 2.3, mc: V.mi(DU, [44, 30, 22], mitte), w: mi(mi(1.9, 4.2, kragen), .9, mitte), franse: .75, breit: .26, heb: .14 }; };
const ruecken = ({ z, zz, u }) => ({ c: V.m(V.mi(BR, ROST, z), mi(1, .82, auf(4.8, 6, u))), typ: zz() > .4 ? 1 : 2.3, mc: DU, w: 1.7, rand: [190, 152, 108], randb: .10, franse: .5, breit: .40, heb: .18 });
/* Unterseite: cremeweiß, zur Seite rostig, darauf kräftige dunkle Strichel in unruhigen Reihen, dazwischen Federn mit Querästen */
const unten = ({ u, v, z, r, zz }) => { const hals = auf(5.4, 6.8, u), flanke = auf(-.75, -.1, v), k = zz(), kraft = zz(); let c = V.mi(WEISS, CREME, z); c = V.mi(c, ROST, Math.min(.85, (.18 + flanke * .55 + hals * .55) * auf(.25, .65, r) + .12 * z)); const strich = k < mi(.58, .74, hals); return { c, typ: strich ? 1 : k > .88 ? 2.2 : 0, mc: strich ? V.mi(DU, [96, 60, 38], z * .7) : [150, 112, 76], w: strich ? mi(3.4, 1.5, kraft * kraft) : 2.0, randb: 0, franse: .85, breit: mi(.28, .36, z), heb: .16 }; };
const hose = ({ z, zz }) => ({ c: V.mi(CREME, [196, 164, 122], z), typ: zz() > .8 ? 1 : 0, mc: [120, 84, 56], w: 3, franse: 1, breit: .24, heb: .2 });
const steiss = ({ z, zz }) => ({ c: V.mi(WEISS, CREME, z), typ: zz() > .7 ? 1 : 0, mc: [110, 76, 50], w: 3, franse: .8, breit: .26, heb: .12 });
const buerzel = ({ z }) => ({ c: V.mi(BR, ROST, z), typ: 2.2, mc: DU, w: 1.4, franse: .4, breit: .28, heb: .08 });
return { name: "Waldkauz", laenge_cm: 39, spannweite_cm: 98, mcm: .2098,
  ...eulen({ scheitel, ruecken, unten, hose, steiss, buerzel, gewichte: { schlafen: 1.6, kopfdrehen: 2.4, rufen: 1.2 }, saat: 11, tarn: { dunkel: [54, 38, 28], braun: [112, 82, 58], hell: [178, 146, 110], unten: [226, 214, 192] },
    schleier: { farben: [[172, 118, 74], [202, 152, 102]] },
    striche: [ /* heller Bogen vom Schnabel am Auge vorbei auf die Stirn */ [[[.75, -1.3, .55], [.95, .4, .55], [1.05, 2.2, .62], [1.35, 4.0, .5], [1.95, 5.9, .42]], WEISS, .95], /* unter dem Auge */ [[[1.0, -.5, .5], [2.2, -1.5, .42]], WEISS, .7],
      /* dunkler Stirnstreif */ [[[0, .4, .28], [0, 2.4, .42], [0, 4.4, .75], [0, 7, 1.1]], [62, 40, 27], .9] ]
  }, kleid) };
};
