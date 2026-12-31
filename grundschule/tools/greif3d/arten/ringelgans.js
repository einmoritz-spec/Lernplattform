/* Ringelgans (Dunkelbäuchige), Gerüst in _gaense.js. Klein und dunkel: Kopf, Hals und Brust rußschwarz, schmaler weißer, gestrichelter Fleck an den Halsseiten, dunkel graubraune Oberseite,
   Flanken mit hellen Querstreifen, leuchtend weißes, großes Heck, kurzer schwarzer Schwanz und Schnabel, schwarze Beine. Männchen und Weibchen gleich. */
"use strict";
const { auf, V, klemm } = require("../rechnen.js"), { gans, heck, quer } = require("./_gaense.js");
function farbe(o) {
  const { teil, y, p, u, v, z, r, hoch } = o, M = V.mi, russ = () => ({ c: M([24, 23, 24], [37, 35, 36], z), typ: 0, rand: [52, 48, 48], randb: .07, franse: .6, breit: .26, heb: .04, kehle: auf(-1.2, -2.2, y) });
  if (teil === "kopf" || teil === "hals") {
    /* Halsfleck: Sichel an beiden Seiten, hinten und vorn offen, von dunklen Rillen zerteilt */
    const winkel = Math.atan2(Math.abs(p[2]), p[0] - o.mitte2), h = .68 + .05 * (winkel - 1.5);
    if (teil === "hals" && Math.abs(hoch - h) < .052 + (r - .5) * .02 && winkel > .45 && winkel < 2.3 && Math.sin(winkel * 17) > -.8) return { c: [234, 232, 226], typ: 0, franse: .5, breit: .2, heb: .03 };
    return russ();
  }
  if (heck(o, -5.5)) return { c: M([242, 240, 235], [228, 226, 220], z), typ: 0, franse: .5, breit: .4, heb: .09 };
  if (u > 4.4 && p[0] > 9.0 - (p[1] - 17) * .25 + (r - .5) * .7) return russ();
  if (teil === "ruecken") return { c: M([54, 46, 40], [66, 57, 50], z), rand: [98, 88, 78], randb: .10, typ: 0, franse: .25, breit: .46, heb: .08 };
  if (teil === "hose") return { c: M([120, 110, 100], [96, 88, 80], z), typ: 0, franse: .6, breit: .36, heb: .14 };
  const bauch = auf(-.55, -.85, v), band = quer(o) * (1 - bauch) * auf(10, 6, p[0]) * auf(15.5, 17, p[1]);
  return { c: M(M([72, 63, 56], [86, 76, 68], z * .7), [200, 193, 182], band * .9), rand: [118, 108, 98], randb: .07, typ: 0, franse: .35, breit: .46, heb: .08 };
}
const schnabelfarbe = ({ h }) => V.mi([20, 19, 21], [46, 44, 48], h * .6);
module.exports = kleid => ({ name: "Ringelgans", laenge_cm: 58, spannweite_cm: 115, mcm: .1889,
  ...gans({ km: [14.5, 36.4], kopf: .94, dick: 1.04, farbe, schnabelfarbe, schnabel: { lang: 4.2, oben: [[0, 2.8], [.18, 2.25], [.42, 1.6], [.68, 1.1], [.86, .85], [1, .5]] }, lippe: [28, 25, 28], rachen: [140, 84, 80], iris: [34, 22, 16], ring: [26, 24, 26], ringbreit: .5, beinfarbe: [42, 40, 42], kralle: [22, 20, 20], saat: 25, weidehoch: .9, spann: 53.5, schwanz: 7.8,
    toene: { rueck: [56, 48, 42], saum: [104, 94, 84], deck: [70, 61, 54], hand: [30, 26, 24], arm: [42, 36, 32], vorn: [66, 58, 52], schwanz: [22, 21, 22], schwanzende: [26, 24, 24], unten: [80, 72, 66], lid: [[.012, .01, .01], [.028, .024, .024]], schaft: [.09, .07, .06] } }, kleid) });
