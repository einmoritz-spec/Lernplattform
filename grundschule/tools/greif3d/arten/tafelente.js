/* Tafelente. Flache, lange Stirn, die ohne Knick in den Schnabel läuft, Scheitel weit hinten. Erpel: Kopf und Hals kastanienrot, rotes Auge, Brust und Heck schwarz, Rücken und Flanken silbergrau mit feiner Wellung,
   Schnabel schwarz mit breitem blaugrauem Band. Weibchen: graubraun, Brust und Kopf brauner, heller Augenring mit Strich dahinter, helles Kinn und Zügel. Schlichtkleid: Erpel matter, Flanken braungrau. Gemeinsames in _tauchenten.js */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), tauchente = require("./_tauchenten.js");
module.exports = kleid => {
const erpel = !kleid, schl = kleid === "schlicht", w = kleid === "w";
const SZ = [21, 20, 22], GRAU = schl ? [138, 131, 120] : [170, 170, 168], KA = schl ? [78, 42, 30] : [98, 40, 25], BRU = schl ? [48, 36, 32] : SZ;
function farbeE({ teil, p, x, y, u, v, z, r }) {
  if (teil === "kopf" || teil === "hals") {
    const h = p[1] - .22 * (p[0] - 11) + (z - .5) * .3;
    if (h > 21.9) { let c = V.mi(KA, V.m(KA, .72), z * .6 + auf(1.4, 2.6, y) * .4); c = V.mi(c, [46, 22, 18], auf(3.2, 2.2, Math.abs(x - 3)) * auf(-.6, .4, y) * auf(.9, -.2, y)); return { c, typ: 0, franse: .7, breit: .22, heb: .1, kehle: auf(-1.2, -2.2, y) }; }
    return { c: V.mi(BRU, [40, 30, 28], z * .6), typ: 0, franse: .5, breit: .34, heb: .08 };
  }
  if (u > 4.6 + .35 * auf(0, .9, v)) return { c: V.mi(BRU, [42, 34, 32], z * r), typ: 0, franse: .5, breit: .42, heb: .1 };
  if (teil === "steiss" || u < (teil === "ruecken" || teil === "buerzel" ? .9 : 1.6)) return { c: V.mi(SZ, [34, 33, 36], z), typ: 0, franse: .35, breit: .42, heb: .06 };
  const c = V.mi(GRAU, V.m(GRAU, .96), z);
  return { c, typ: 2, mc: V.m(c, .86), w: 6, franse: .35, breit: .42, heb: .04 };
}
function farbeW({ teil, p, x, y, u, v, z, r }) {
  if (teil === "kopf" || teil === "hals" && y > -5.5) {
    let c = V.mi([98, 76, 60], [80, 62, 50], z);
    const scheitel = auf(.6, 1.8, y), zuegel = auf(.6, 2.2, x) * auf(.7, -.4, y), kinn = auf(-1.4, -2.4, y) * auf(-1.5, .5, x), wange = auf(2.6, .8, Math.abs(x + .6)) * auf(1.8, .5, Math.abs(y + 1.4));
    c = V.mi(c, [74, 52, 40], scheitel); c = V.mi(c, [176, 154, 130], Math.max(zuegel * .6, kinn * .85, wange * .35));
    const ring = Math.abs(Math.hypot(x, y) - .72) < .22 || x < -.7 && x > -3.0 && Math.abs(y + .1 + .22 * (x + .7)) < .17;
    if (ring) c = V.mi(c, [196, 176, 150], .75);
    return { c, typ: 0, franse: .65, breit: .22, heb: .1, kehle: auf(-1.2, -2.2, y) };
  }
  if (u > 4.6) return { c: V.mi([86, 68, 56], [108, 90, 76], z * r), typ: 0, rand: [150, 126, 104], randb: .1, franse: .5, breit: .42, heb: .1 };
  if (teil === "steiss" || teil === "buerzel" || u < 1.6) return { c: V.mi([66, 52, 44], [90, 74, 62], z), typ: 0, franse: .4, breit: .42, heb: .06 };
  const c = teil === "ruecken" ? V.mi([122, 112, 102], [106, 96, 86], z) : V.mi([140, 126, 110], [160, 146, 130], z * .6 + .4 * r);
  return { c, typ: 2, mc: V.m(c, .8), w: 4, franse: .55, breit: .44, heb: .08 };
}
const band = w ? [134, 142, 150] : schl ? [140, 150, 162] : [168, 184, 200];
const schnabelfarbe = ({ t, h, w: q }) => { const b = auf(w ? .56 : .42, w ? .64 : .50, t) * auf(.86, .80, t) * auf(.12, .3, h + .15 * (1 - q)); return V.mi(V.mi([30, 28, 32], [52, 50, 54], h * .5), band, b); };
const T = w ? { hs: [84, 76, 70], sp: [150, 146, 140], binde: [168, 164, 158], handbinde: .7, schulter: [118, 108, 98], rand: [148, 136, 122], saum: .25, welle: .6, deck: [112, 102, 92], schirm: [102, 92, 82], schwanz: [70, 60, 52], unter: [196, 192, 184], bauch: [.2, .18, .15], lid: [[.07, .04, .025], [.15, .10, .07]] }
  : { hornglanz: .32, hs: [70, 66, 64], sp: [172, 170, 168], binde: [186, 184, 182], handbinde: .8, schulter: V.m(GRAU, .93), buerzel: V.m(GRAU, .9), rand: V.m(GRAU, 1.02), saum: .1, welle: .6, deck: V.m(GRAU, .92), schirm: V.m(GRAU, .86), schwanz: [46, 44, 46], unter: [214, 214, 212], bauch: [.3, .3, .29], lid: [[.08, .02, .01], [.20, .05, .02]] };
return { name: "Tafelente", laenge_cm: 46, spannweite_cm: 77, mcm: .1757,
  ...tauchente({ kopf: 1.1, kopfmitte: [12.9, 28.6], spann: 45, arm: .84, hand: 1,
    /* Stirn als gerade Schräge vom hohen Hinterscheitel in den Schnabel */
    schaedel: (p, { kugel, kegel, weich, KB, gB }) => { let d = kugel(p, [5.7, 33.5, 0], [3.4, 3.1, 2.75 * KB], -.05); d = weich(d, kugel(p, [5.6, 35.0, 0], [2.6, 2.25, 2.25 * KB], 0), 1.2); d = weich(d, kugel(p, [6.4, 32.0, 0], [3.4, 2.8, 2.9 * KB], -.05), 1.4); d = weich(d, kegel(p, [6.4, 34.6, 0], [9.9, 32.6, 0], 2.1, 1.15)[0], 1.0); d = weich(d, kegel(p, [8.4, 32.3, 0], [9.9, 32.2, 0], 1.75, Math.max(.7, gB(.1) * .98))[0], .9); return -weich(-d, kugel([p[0], p[1], Math.abs(p[2])], [7.65, 34.35, 3.0 * KB], [1.2, .75, .75], 0), .6); },
    augenort: [7.4, 34.4],
    schnabelform: { lang: 7.1, ab: 9.95, oben: [[0, 2.5], [.14, 2.05], [.36, 1.3], [.6, .72], [.85, .5], [1, .36]], breit: [[0, 1.5], [.3, 1.14], [.6, 1.12], [.82, 1.2], [1, 1.05]] },
    farbe: w ? farbeW : farbeE, grenzen: [(p, u) => (u - 4.75) * 4], schnabelfarbe, iris: w ? [70, 38, 20] : [232, 44, 20], pupille: .48, ring: w ? [120, 100, 80] : [110, 36, 22], lippe: [34, 30, 34],
    beinfarbe: [112, 114, 120], kralle: [50, 46, 46], saat: 12, taucht: true, gewichte: { gruendeln: 0, picken: 0, tauchen: 4, schwimmen: 5 } }, kleid, T) };
};
