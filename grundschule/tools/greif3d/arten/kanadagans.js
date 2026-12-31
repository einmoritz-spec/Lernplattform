/* Kanadagans, Gerüst in _gaense.js. Sehr langer schwarzer Hals und schwarzer Kopf mit weißem Kinnband von der Kehle bis hinters Auge, helle Brust, brauner Rücken mit hellen Säumen,
   weißes Heck, schwarzer Schwanz, schwarzer Schnabel, dunkelgraue Beine. Männchen und Weibchen gleich. */
"use strict";
const { auf, V, klemm } = require("../rechnen.js"), { gans, heck } = require("./_gaense.js");
function farbe(o) {
  const { teil, x, y, p, u, v, z, r, hoch } = o, M = V.mi;
  if (teil === "kopf" || teil === "hals") {
    /* Kinnband: unter der Kehle breit, hinter dem Auge spitz hinauf; der Scheitel bleibt schwarz */
    const yy = klemm(y, -3, .8), mitte = -1.05 - .42 * (yy + 1.6), breit = 1.45 - .85 * auf(-1.0, .8, y);
    if (teil === "kopf" && y < .75 && y > -4.2 && Math.abs(x - mitte) < breit) return { c: M([238, 236, 230], [224, 222, 214], z), typ: 0, franse: .4, breit: .3, heb: .03, kehle: auf(-1.2, -2.2, y) };
    if (hoch > .10 || teil === "kopf") return { c: M([20, 19, 21], [32, 31, 33], z), typ: 0, rand: [44, 44, 50], randb: .08, franse: .6, breit: .24, heb: .03, kehle: auf(-1.2, -2.2, y) };
  }
  if (heck(o)) return { c: M([238, 236, 230], [222, 219, 210], z), typ: 0, franse: .5, breit: .4, heb: .08 };
  if (teil === "hals" || u > 4.4 && p[0] > 7.5 - (p[1] - 17) * .2) return { c: M([170, 165, 156], [184, 179, 170], z), rand: [198, 194, 186], randb: .1, typ: 0, franse: .5, breit: .4, heb: .05 };
  if (teil === "ruecken") return { c: M([76, 68, 60], [88, 79, 70], z), rand: [142, 134, 122], randb: .14, typ: 0, franse: .25, breit: .46, heb: .08 };
  if (teil === "hose") return { c: M([174, 168, 158], [150, 144, 134], z), typ: 0, franse: .6, breit: .36, heb: .14 };
  const bauch = auf(-.55, -.85, v), vorn = auf(1, 9, p[0]);
  return { c: M(M(M([104, 94, 84], [118, 107, 96], z * .5), [180, 175, 166], vorn), [202, 198, 190], bauch), rand: [166, 158, 146], randb: .1, typ: 0, franse: .35, breit: .46, heb: .08 };
}
const schnabelfarbe = ({ t, h }) => V.mi([24, 22, 24], [52, 50, 54], h * .6);
module.exports = kleid => ({ name: "Kanadagans", laenge_cm: 95, spannweite_cm: 170, mcm: .126,
  ...gans({ km: [15.7, 40.2], kopf: .86, dick: .88, farbe, schnabelfarbe, kurz: ({ p, kopf, u }) => kopf > .3 ? .5 : u > 5 ? (p[1] < 27 ? .8 : 0) : 0, flanken: { c: [110, 99, 87], saum: [176, 168, 154], randb: .2 }, schnabel: { lang: 5.8 }, lippe: [30, 26, 28], rachen: [150, 90, 86], iris: [40, 24, 16], ring: [30, 27, 26], ringbreit: .5, beinfarbe: [66, 64, 64], kralle: [34, 32, 30], saat: 23, weidehoch: .9, spann: 48.3,
    toene: { rueck: [72, 64, 56], saum: [142, 132, 118], deck: [84, 75, 66], hand: [34, 30, 28], arm: [48, 42, 37], vorn: [78, 70, 62], schwanz: [24, 23, 24], schwanzende: [30, 28, 28], unten: [100, 93, 86], lid: [[.012, .01, .01], [.03, .026, .024]], schaft: [.12, .09, .07] } }, kleid) });
