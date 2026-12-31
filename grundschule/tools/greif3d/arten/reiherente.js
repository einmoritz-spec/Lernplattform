/* Reiherente. Erpel: schwarz mit leicht violettem Kopf, hängender Schopf am Hinterkopf, gelbes Auge, blaugrauer Schnabel mit schwarzer Spitze, große reinweiße Flanke und Bauch.
   Weibchen: dunkelbraun, Flanken heller braun, kurzer Schopf, gelbes Auge. Schlichtkleid: Erpel matt braunschwarz, Flanken schmutzig graubraun. Gemeinsames in _tauchenten.js */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), tauchente = require("./_tauchenten.js");
module.exports = kleid => {
const erpel = !kleid, schl = kleid === "schlicht", w = kleid === "w";
const SZ = schl ? [42, 33, 28] : [15, 15, 16], FL = schl ? [140, 128, 112] : [238, 238, 236];
function farbeE({ teil, p, x, y, u, v, z, r }) {
  if (teil === "kopf" || teil === "hals") { const lila = schl ? 0 : auf(23.5, 27, p[1]), c = V.mi(V.mi(SZ, schl ? [56, 42, 34] : [20, 18, 24], z * .5), schl ? [62, 46, 36] : [40, 24, 52], lila * (.35 + .5 * auf(1.5, -1.5, y))); return { c, typ: 0, franse: .7, breit: .22, heb: .1, kehle: auf(-1.2, -2.2, y) }; }
  if (tauchente.flanke(p) < 0 && v < .45 && teil !== "buerzel" && p[1] > 8) { const c = V.mi(FL, V.m(FL, .93), z); return { c, typ: schl ? 2 : 0, mc: V.m(c, .78), w: 3, franse: .3, breit: .42, heb: .04 }; }
  return { c: V.mi(SZ, schl ? [60, 46, 38] : [23, 23, 25], z * .6), typ: 0, franse: .45, breit: .42, heb: .08 };
}
function farbeW({ teil, p, x, y, u, v, z, r }) {
  const DU = [50, 36, 28];
  if (teil === "kopf" || teil === "hals" && y > -5.5) { let c = V.mi(DU, [72, 50, 36], z * .7 + auf(-.5, -2.5, y) * .4); c = V.mi(c, [176, 160, 138], auf(2.4, 3.2, x) * auf(.6, -.2, y) * auf(-1.8, -1, y) * .5); return { c, typ: 0, franse: .7, breit: .22, heb: .1, kehle: auf(-1.2, -2.2, y) }; }
  if (teil === "steiss") return { c: V.mi([150, 134, 114], [200, 190, 174], z), typ: 0, franse: .5, breit: .4, heb: .08 };
  if (u > 4.6) return { c: V.mi([66, 47, 35], [88, 67, 50], z * r), typ: 0, rand: [112, 90, 70], randb: .1, franse: .5, breit: .42, heb: .1 };
  if (teil === "ruecken" || teil === "buerzel" || u < 1.7) return { c: V.mi(DU, [62, 46, 36], z), typ: 0, rand: [92, 70, 52], randb: .1, franse: .35, breit: .44, heb: .1 };
  const c = V.mi(V.mi([112, 86, 64], [138, 112, 86], z * .6 + .4 * r), [200, 184, 160], auf(-.55, -.85, v) * .7);
  return { c, typ: 0, rand: [150, 128, 102], randb: .12, franse: .5, breit: .46, heb: .12 };
}
const schnabelfarbe = ({ t, h, w: q }) => { const spitze = auf(.86, .9, t) * auf(.95, .6, q * auf(1, .9, t)), c = V.mi(w ? [86, 92, 102] : schl ? [112, 126, 142] : [146, 170, 196], w ? [104, 110, 120] : [180, 198, 218], h * .7); return V.mi(c, [20, 18, 22], Math.max(spitze, auf(.97, .99, t))); };
/* Schopf: weiches Büschel langer Federn, fällt vom Hinterscheitel am Hinterkopf herab */
const schopf = ({ W, haft }) => { const n = erpel ? 30 : 12, lang = erpel ? 1 : .55; return [...Array(n)].map((_, i) => { const a = (i * .618) % 1, b = (i * .37) % 1, z = (a - .5) * 1.5, x = 3.2 + 1.3 * b, y = 35.0 + 1.0 * b;
  return [haft(W([x, y, z])), { d: [-.50 - .22 * b, -.86 + .2 * b, z * .08], n: [-.8, .55, z * .5], L: (4.5 + 1.6 * a) * lang, fall: -.3, f: { c: w ? [48, 34, 25] : V.mi(SZ, [30, 22, 36], schl ? 0 : b), typ: 0, franse: .8, breit: .3, heb: .04 } }]; }); };
const dunkel = schl ? [48, 40, 33] : [16, 16, 18];
const T = w ? { hs: [48, 38, 32], sp: [150, 142, 130], binde: [222, 218, 210], handbinde: .7, schulter: [54, 40, 30], rand: [98, 76, 56], saum: .3, welle: 0, deck: [56, 42, 32], schirm: [50, 38, 30], schwanz: [50, 38, 30], unter: [190, 180, 166], bauch: [.3, .26, .2], lid: [[.04, .02, .012], [.09, .05, .03]] }
  : { hs: dunkel, sp: [200, 200, 198], binde: [236, 236, 232], handbinde: .8, schulter: dunkel, rand: [44, 42, 42], saum: .1, welle: 0, deck: dunkel, schirm: V.m(dunkel, 1.12), schwanz: dunkel, unter: [220, 218, 214], bauch: schl ? [.25, .2, .16] : [.6, .6, .58], lid: [[.008, .004, .01], [.02, .01, .02]] };
return { name: "Reiherente", laenge_cm: 43, spannweite_cm: 70, mcm: .2028,
  ...tauchente({ kopf: 1.14, kopfbreit: 1.04, kopfmitte: [12.9, 28.3], spann: 43.9, arm: .82, hand: .98,
    kopfkugeln: [{ m: [5.2, 35.1, 0], r: [2.9, 2.2, 2.4], k: 1.2 }, { m: [7.6, 34.7, 0], r: [2.0, 1.8, 2.0], k: 1.2 }], zusatz: schopf,
    schnabelform: { lang: 5.9, oben: [[0, 2.2], [.15, 1.8], [.4, 1.05], [.65, .72], [.85, .56], [1, .4]], breit: [[0, 1.2], [.3, 1.15], [.6, 1.35], [.82, 1.55], [1, 1.35]] },
    farbe: w ? farbeW : farbeE, grenzen: w ? [] : [tauchente.flanke], schnabelfarbe, iris: [250, 196, 16], auge: .62, pupille: .44, ring: [26, 22, 20], lippe: [50, 56, 66],
    beinfarbe: [96, 104, 116], kralle: [40, 38, 40], saat: 13, taucht: true, gewichte: { gruendeln: 0, picken: 0, tauchen: 4, schwimmen: 5 } }, kleid, T) };
};
