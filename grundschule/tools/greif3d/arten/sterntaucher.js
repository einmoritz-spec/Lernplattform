/* Sterntaucher (Seetaucher). Lang und flach, liegt tief, kräftiger Hals, Kopf und dünner Schnabel leicht angehoben. Schlichtkleid wie im alten Modell:
   graue Kappe und Nacken, weißes Gesicht (das Auge steht im Weißen), weiße Vorderseite, dunkelgrauer Rücken mit vielen kleinen weißen Sternen */
"use strict";
const { auf, V } = require("../rechnen.js"), taucher = require("./_taucher.js");
module.exports = kleid => {
const GRAU = [94, 96, 100], RUE = [66, 60, 56], HINT = [54, 49, 46], WEISS = [236, 235, 231], STERN = [222, 222, 218];
function farbe({ teil, p, x, y, u, v, z, r }) {
  const g = (r - .5) * .4;
  if (teil === "kopf" || teil === "hals" && p[1] > 24) {
    if (y - (.9 + .25 * Math.min(0, x + 1) + .1 * x * auf(0, 2, x)) + g > 0 || x < -3.6 + g - .15 * y) return { c: V.mi(GRAU, [122, 124, 128], z), typ: 0, franse: .6, breit: .2, heb: .05 };
    return { c: V.mi(WEISS, [216, 216, 212], z), typ: 0, franse: .5, breit: .22, heb: .05 };
  }
  if (teil === "hals") { const h = v + g * .6; return { c: h > .3 ? V.mi(GRAU, [176, 178, 180], auf(.75, 1, z)) : V.mi(WEISS, [190, 192, 192], auf(-.05, .3, h) + auf(.85, 1, z) * .2), typ: 0, franse: .6, breit: .24, heb: .06 }; }
  if (teil === "steiss") return { c: V.mi(WEISS, [206, 204, 198], z), typ: 0, franse: .8, breit: .22, heb: .12 };
  /* Grenze Rücken und Flanke nach dem Ort, die Flanken ruhig in feinen Längsstreifen */
  if (teil === "ruecken" || teil === "buerzel" || v > .14 + g * .15) {
    if (u > 5.6) return { c: V.mi(WEISS, GRAU, auf(.0, .5, v + g)), typ: 0, franse: .7, breit: .26, heb: .08 };
    return z > .86 ? { c: STERN, typ: 0, franse: .1, breit: .09, heb: .1 } : { c: V.mi(RUE, HINT, z), typ: 0, franse: .4, breit: .36, heb: .04 };
  }
  const streif = auf(.2, .7, Math.sin(p[1] * 2.6 + .12 * p[0])) * auf(-.55, -.2, v) * auf(5.8, 4.6, u);
  return { c: V.mi(V.mi(WEISS, [222, 222, 218], z), [128, 126, 124], streif), typ: 0, franse: .5, breit: .26, heb: .05 };
}
const schnabelfarbe = ({ t, h }) => V.mi([142, 146, 152], [52, 54, 60], Math.max(auf(.6, .9, h), auf(.8, 1, t) * .7));
return taucher({
  name: "Sterntaucher", laenge_cm: 60, spannweite_cm: 110, mcm: .2114, spann: 48, saat: 15,
  achse: [[-19.5, 13.6, 1.6, 2.2, 2.6], [-16, 13.4, 3.4, 4.2, 5.0], [-11, 13.2, 5.0, 5.8, 7.0], [-4.5, 13.2, 5.9, 6.6, 8.0], [2, 13.6, 5.8, 6.8, 7.9], [8, 14.8, 4.9, 6.0, 6.2], [11.6, 17.8, 3.2, 4.0, 3.7], [11.8, 21.6, 2.55, 2.6, 2.6]],
  km: [13.6, 27.4], kk: 1.0, halsdick: 1.0, kopfneig: .13, schaedel: { dick: .98 }, iris: [120, 30, 24], pupille: .5, auge: .5, lippe: [96, 92, 96],
  schnabel: { x: 9.0, lang: 8.0, ab: 10.0, rund: .97, eck: .9, kante: [[0, -.1], [.5, -.12], [1, .12]], oben: [[0, 1.35], [.18, .9], [.45, .52], [.75, .3], [1, .05]], unten: [[0, 1.0], [.3, .6], [.55, .42], [.8, .2], [1, .04]], breit: [[0, .82], [.25, .5], [.55, .29], [.85, .14], [1, .04]] },
  schnabelfarbe, farbe,
  fluegel: { hand: [52, 50, 52], deck: [62, 62, 68], ruecken: RUE, rand: [96, 96, 102], punkt: STERN, schwanz: HINT },
  beinfarbe: [86, 86, 88], wl: 13.2
}, kleid);
};
