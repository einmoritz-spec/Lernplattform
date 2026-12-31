/* Sterntaucher (Seetaucher). Lang und flach, liegt tief, kräftiger Hals, Kopf und dünner Schnabel leicht angehoben. Schlichtkleid wie im alten Modell:
   graue Kappe und Nacken, weißes Gesicht (das Auge steht im Weißen), weiße Vorderseite, dunkelgrauer Rücken mit vielen kleinen weißen Sternen */
"use strict";
const { auf, V } = require("../rechnen.js"), taucher = require("./_taucher.js");
module.exports = kleid => {
const GRAU = [112, 115, 120], RUE = [62, 62, 68], HINT = [50, 50, 56], WEISS = [236, 235, 231], STERN = [222, 222, 218];
function farbe({ teil, p, x, y, u, v, z, r }) {
  const g = (r - .5) * .4;
  if (teil === "kopf" || teil === "hals" && p[1] > 24) {
    if (y - (.9 + .25 * Math.min(0, x + 1) + .1 * x * auf(0, 2, x)) + g > 0 || x < -3.6 + g - .15 * y) return { c: V.mi(GRAU, [140, 143, 147], z), typ: 0, franse: .6, breit: .2, heb: .05 };
    return { c: V.mi(WEISS, [216, 216, 212], z), typ: 0, franse: .5, breit: .22, heb: .05 };
  }
  if (teil === "hals") { const h = v + g * .6; return { c: h > .3 ? V.mi(GRAU, [176, 178, 180], auf(.75, 1, z)) : V.mi(WEISS, [190, 192, 192], auf(-.05, .3, h) + auf(.85, 1, z) * .2), typ: 0, franse: .6, breit: .24, heb: .06 }; }
  if (teil === "steiss") return { c: V.mi(WEISS, [200, 198, 192], z), typ: 0, franse: .9, breit: .22, heb: .2 };
  if (teil === "ruecken" || teil === "buerzel" || v > .05 + g) {
    if (u > 5.6) return { c: V.mi(WEISS, GRAU, auf(.0, .5, v + g)), typ: 0, franse: .7, breit: .26, heb: .08 };
    return z > .8 ? { c: STERN, typ: 0, franse: .2, breit: .12, heb: .12 } : { c: V.mi(RUE, HINT, z), typ: 0, franse: .5, breit: .36, heb: .06 };
  }
  const flecke = auf(.45, .8, r) * auf(-.55, .0, v) * auf(5.8, 4.6, u);
  return { c: V.mi(V.mi(WEISS, [214, 214, 210], z), [104, 104, 110], flecke * (z > .4 ? .9 : .2)), typ: 0, franse: .7, breit: .26, heb: .09 };
}
const schnabelfarbe = ({ t, h }) => V.mi([142, 146, 152], [52, 54, 60], Math.max(auf(.6, .9, h), auf(.8, 1, t) * .7));
return taucher({
  name: "Sterntaucher", laenge_cm: 60, spannweite_cm: 110, mcm: .2114, spann: 48, saat: 15,
  achse: [[-19.5, 13.6, 1.6, 2.2, 2.6], [-16, 13.4, 3.4, 4.2, 5.0], [-11, 13.2, 5.0, 5.8, 7.0], [-4.5, 13.2, 5.9, 6.6, 8.0], [2, 13.6, 5.8, 6.8, 7.9], [8, 14.8, 4.9, 6.0, 6.2], [11.6, 17.8, 3.2, 4.0, 3.7], [11.8, 21.6, 2.55, 2.6, 2.6]],
  km: [13.6, 27.4], kk: 1.0, halsdick: 1.0, kopfneig: .13, schaedel: { dick: .98 }, iris: [120, 30, 24], pupille: .5, auge: .5, lippe: [96, 92, 96],
  schnabel: { x: 9.0, lang: 8.0, ab: 10.0, rund: .97, eck: .9, kante: [[0, -.1], [.5, -.12], [1, .12]], oben: [[0, 1.6], [.18, 1.1], [.45, .68], [.75, .42], [1, .07]], unten: [[0, 1.15], [.3, .74], [.55, .55], [.8, .28], [1, .06]], breit: [[0, 1.0], [.25, .66], [.55, .40], [.85, .2], [1, .06]] },
  schnabelfarbe, farbe,
  fluegel: { hand: [52, 50, 52], deck: [62, 62, 68], ruecken: RUE, rand: [96, 96, 102], punkt: STERN, schwanz: HINT },
  beinfarbe: [86, 86, 88], wl: 13.2
}, kleid);
};
