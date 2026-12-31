/* Ringelgans (Dunkelbäuchige), Gerüst in _gaense.js. Klein und dunkel: Kopf, Hals und Brust rußschwarz, schmaler weißer, gestrichelter Fleck an den Halsseiten, dunkel graubraune Oberseite,
   Flanken mit hellen Querstreifen, leuchtend weißes, großes Heck, kurzer schwarzer Schwanz und Schnabel, schwarze Beine. Männchen und Weibchen gleich. */
"use strict";
const { auf, V, klemm } = require("../rechnen.js"), { gans, heck } = require("./_gaense.js");
function farbe(o) {
  const { teil, y, p, u, v, z, r, hoch } = o, M = V.mi, russ = () => ({ c: M([19, 18, 19], [28, 27, 28], z), typ: 0, rand: [40, 37, 37], randb: .07, franse: .6, breit: .26, heb: .04, kehle: auf(-1.2, -2.2, y) });
  if (teil === "kopf" || teil === "hals") return russ();
  if (heck(o, -5.5)) return { c: M([242, 240, 235], [228, 226, 220], z), typ: 0, franse: .5, breit: .4, heb: .09 };
  if (u > 4.4 && p[0] > 9.0 - (p[1] - 17) * .25 + (r - .5) * .7) return russ();
  if (teil === "ruecken") return { c: M([40, 34, 30], [48, 41, 36], z), rand: [70, 62, 55], randb: .10, typ: 0, franse: .25, breit: .46, heb: .08 };
  if (teil === "hose") return { c: M([92, 84, 76], [72, 65, 59], z), typ: 0, franse: .6, breit: .36, heb: .14 };
  const bauch = auf(-.55, -.85, v);
  return { c: M([50, 43, 38], [60, 52, 46], z * .5), rand: [84, 75, 66], randb: .07, typ: 0, franse: .35, breit: .46, heb: .08 };
}
const schnabelfarbe = ({ h }) => V.mi([20, 19, 21], [46, 44, 48], h * .6);
module.exports = kleid => ({ name: "Ringelgans", laenge_cm: 58, spannweite_cm: 115, mcm: .1889,
  ...gans({ km: [14.5, 36.4], kopf: .94, dick: 1.04, farbe, schnabelfarbe, halsring: { hoch: .70, n: 15 }, kurz: ({ p, kopf, u }) => u > 4 && p[0] > 7 - (p[1] - 17) * .25 && p[0] < 11.5 - (p[1] - 17) * .25 ? .9 : 0, flanken: { c: [56, 48, 43], saum: [196, 190, 180], randb: .2, vornmatt: .75 }, schnabel: { lang: 4.2, oben: [[0, 2.8], [.18, 2.25], [.42, 1.6], [.68, 1.1], [.86, .85], [1, .5]] }, lippe: [28, 25, 28], rachen: [140, 84, 80], iris: [34, 22, 16], ring: [26, 24, 26], ringbreit: .5, beinfarbe: [42, 40, 42], kralle: [22, 20, 20], saat: 25, weidehoch: .9, spann: 53.5, schwanz: 7.8,
    toene: { rueck: [40, 34, 30], saum: [74, 66, 58], deck: [50, 43, 38], hand: [22, 19, 18], arm: [30, 26, 23], vorn: [48, 42, 38], schwanz: [22, 21, 22], schwanzende: [26, 24, 24], unten: [62, 56, 51], lid: [[.012, .01, .01], [.028, .024, .024]], schaft: [.09, .07, .06] } }, kleid) });
