/* Nonnengans (Weißwangengans), Gerüst in _gaense.js. Rahmweißes Gesicht mit schwarzem Zügel, schwarzer Scheitel, Hals und Brust schwarz, silbergraue Oberseite mit schwarzen, weiß gesäumten Querbändern,
   sehr helle Flanken, weißes Heck, schwarzer Schwanz, kurzer schwarzer Schnabel, dunkle Beine. Männchen und Weibchen gleich. */
"use strict";
const { auf, V, klemm } = require("../rechnen.js"), { gans, heck } = require("./_gaense.js");
function farbe(o) {
  const { teil, x, y, p, u, v, z, r, hoch } = o, M = V.mi, schwarz = () => ({ c: M([20, 19, 22], [32, 31, 35], z), typ: 0, rand: [48, 48, 56], randb: .08, franse: .6, breit: .26, heb: .04, kehle: auf(-1.2, -2.2, y) });
  if (teil === "kopf") {
    const gesicht = x > -2.1 + .35 * Math.max(0, y) && y < 1.35 - .5 * auf(-.4, -2, x) && y > -3.2;
    const zuegel = x > -.2 && Math.abs(y + .12 + .12 * x) < .34;
    if (gesicht && !zuegel) return { c: M([242, 238, 222], [232, 227, 208], z), typ: 0, franse: .4, breit: .3, heb: .03, kehle: auf(-1.2, -2.2, y) };
    return schwarz();
  }
  if (teil === "hals") return schwarz();
  if (heck(o)) return { c: M([240, 238, 234], [226, 224, 218], z), typ: 0, franse: .5, breit: .4, heb: .08 };
  if (u > 4.4 && p[0] > 9.6 - (p[1] - 17) * .25) return schwarz();
  if (teil === "ruecken") { const b = Math.sin(p[0] * 1.45 - p[1] * .35); return { c: b > .3 ? [34, 34, 38] : b > -.15 ? [220, 222, 222] : M([128, 135, 143], [140, 147, 154], z), typ: 0, franse: .25, breit: .46, heb: .06 }; }
  if (teil === "hose") return { c: M([214, 214, 212], [190, 192, 192], z), typ: 0, franse: .6, breit: .36, heb: .14 };
  const bauch = auf(-.5, -.8, v);
  return { c: M(M([200, 202, 203], [210, 212, 211], z), [230, 229, 224], bauch), rand: [224, 224, 222], randb: .1, typ: 0, franse: .35, breit: .46, heb: .08 };
}
const schnabelfarbe = ({ h }) => V.mi([22, 21, 24], [50, 49, 54], h * .6);
module.exports = kleid => ({ name: "Nonnengans", laenge_cm: 64, spannweite_cm: 138, mcm: .17,
  ...gans({ km: [14.7, 36.8], kopf: .96, dick: 1.08, farbe, schnabelfarbe, kurz: ({ p, kopf, u }) => kopf > .3 ? .5 : u > 4 && p[0] > 7.5 - (p[1] - 17) * .25 && p[0] < 12 - (p[1] - 17) * .25 ? .9 : 0, flanken: { c: [176, 181, 186], saum: [236, 236, 232], randb: .25 }, schnabel: { lang: 4.2, oben: [[0, 2.8], [.18, 2.3], [.42, 1.65], [.68, 1.15], [.86, .88], [1, .55]] }, lippe: [28, 25, 28], rachen: [150, 90, 86], iris: [36, 22, 16], ring: [30, 28, 30], ringbreit: .5, beinfarbe: [62, 60, 64], kralle: [30, 28, 30], saat: 24, weidehoch: .9, spann: 58.2,
    toene: { band: 1, rueck: [126, 133, 142], saum: [224, 226, 224], deck: [142, 149, 157], hand: [42, 42, 47], arm: [78, 80, 86], vorn: [136, 143, 152], schwanz: [22, 22, 25], schwanzende: [28, 27, 30], unten: [172, 175, 178], lid: [[.012, .01, .012], [.03, .028, .03]], schaft: [.12, .12, .13] } }, kleid) });
