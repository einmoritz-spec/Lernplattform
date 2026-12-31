/* Haubentaucher. Langer, dünner, aufrechter Hals, flacher Körper tief im Wasser, rosagrauer Dolchschnabel, rotes Auge, weißes Gesicht und weiße Halsvorderseite, braungrauer Rücken, rostbraun gefleckte Flanken.
   Kleider: "" Prachtkleid (schwarzer Scheitel mit zwei Federohren, rostrot-schwarzer Backenkragen), "winter" (ohne Kragen, kurze Haube, weiß über dem Auge, grauer) */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), taucher = require("./_taucher.js"), { bueschel } = taucher;
module.exports = kleid => {
const w = kleid === "winter";
const WEISS = [236, 233, 226], SCHWARZ = [20, 17, 17], ROST = [136, 76, 38];
const RUE = w ? [78, 70, 64] : [56, 46, 40], HINT = w ? [66, 60, 56] : [46, 36, 30], FL = w ? [152, 140, 128] : [108, 74, 50];
function farbe({ teil, p, x, y, l, u, v, z, r }) {
  if (teil === "kopf" || teil === "hals" && p[1] > 29.4) {
    const g = (r - .5) * .12, kappe = y - (w ? 1.4 : .95) - .06 * x + g, zuegel = Math.abs(y + .06 * x - .05) < .24 && x > .3;
    if (kappe > 0 || !w && y > -.1 && x < -5.4) return { c: V.mi(SCHWARZ, [36, 28, 24], z), typ: 0, franse: .5, breit: .22, heb: .03 };
    if (zuegel) return { c: [44, 34, 32], typ: 0, franse: .4, breit: .25, heb: .02 };
    if (!w) {
      /* Kragen: rund um die weiße Wange, innen rostorange, außen breit schwarzbraun */
      const d = Math.hypot((x + .2) / 1.15, y + .4) + g * 2;
      if (x < -.9 && d > 2.2) { const aussen = Math.max(auf(2.9, 3.5, d), auf(-2.4, -3.1, y)); return { c: V.mi(V.mi(ROST, [112, 58, 28], z * .5 + auf(2.6, 3.0, d) * .5), V.mi([30, 20, 15], [46, 28, 19], z), aussen), typ: 0, franse: .9, breit: .16, heb: .12 }; }
    }
    if (y < -3.6 && x < -3.6) return { c: V.mi(HINT, RUE, z), typ: 0, franse: .7, breit: .2, heb: .08 };
    return { c: V.mi(WEISS, [220, 214, 204], z * .6), typ: 0, franse: .4, breit: .22, heb: .03, kehle: auf(-1.2, -2.2, y) };
  }
  if (teil === "hals") {
    const hinten = v + (r - .5) * .15;
    if (hinten > .34) return { c: V.mi(HINT, RUE, z), typ: 0, franse: .7, breit: .2, heb: .07 };
    return { c: V.mi(WEISS, w ? [212, 210, 206] : [214, 190, 160], auf(-.15, .34, hinten)), typ: 0, franse: .6, breit: .24, heb: .07 };
  }
  if (p[0] < -16.2 && v > -.6) return { c: V.mi([222, 214, 200], [188, 174, 156], z), typ: 0, franse: 1, breit: .18, heb: .2 };
  if (teil === "steiss") return { c: V.mi([214, 204, 188], [180, 164, 144], z), typ: 0, franse: .95, breit: .2, heb: .25 };
  if (teil === "buerzel") return { c: V.mi(HINT, [130, 112, 94], auf(.4, .9, z)), typ: 0, franse: .95, breit: .2, heb: .22 };
  if (teil === "ruecken" && u > 1.2) return { c: V.mi(RUE, HINT, z), rand: [128, 110, 92], randb: .12, typ: 0, franse: .6, breit: .34, heb: .08 };
  /* Brust vorn weiß, Flanken rostbraun gestrichelt, Bauch weiß */
  const brust = auf(4.2, 5.6, u + (r - .5) * .6 - .5 * Math.max(0, v)), bauch = auf(-.42, -.7, v), flecke = auf(.3, .75, r);
  let c = V.mi(FL, HINT, auf(-.1, .3, v) * .9 + flecke * .5); c = V.mi(c, [200, 180, 156], auf(.7, 1, z) * .5); c = V.mi(c, WEISS, Math.max(brust, bauch));
  return { c, typ: brust > .5 || bauch > .5 ? 0 : 1, mc: V.mi(HINT, FL, z), w: 1.1, franse: .85, breit: .26, heb: .14 };
}
const zusatz = a => {
  const liste = [];
  /* zwei flache Federohren am Hinterscheitel, nach hinten gerichtet */
  for (let i = 0; i < 9; i++) { const f = i / 8, q = (i % 3) / 2; liste.push([5.6 - 1.4 * f, 35.35 - .45 * f, .85 + .45 * q, -1, .5 - .34 * f, .16, (w ? 1.3 : 2.7) * (1 - .3 * Math.abs(q - .5)), i % 2 ? [22, 18, 18] : [34, 25, 22], { breit: .26, ab: .05, heb: 0, franse: .7 }]); }
  if (!w) /* Kragen: viele feine Federn, weich und dicht nach hinten unten */
    for (let r = 0; r < 3; r++) for (let i = 0; i < 17; i++) { const f = (i + r * .33) / 17, a2 = mi(2.0, 4.4, f), rr = [3.45, 2.8, 2.2][r], x = 6.6 + Math.cos(a2) * rr * 1.1, y = 33.0 + Math.sin(a2) * rr;
      liste.push([x, y, 3.4, Math.cos(a2) - .35, Math.sin(a2) * .8 - .1, .22, r ? 1.05 : 1.35, r === 2 ? [128, 70, 34] : r ? (i % 2 ? [104, 52, 26] : [66, 36, 22]) : i % 2 ? [28, 18, 13] : [40, 25, 17], { breit: .14, ab: .03, heb: 0, franse: 1 }]); }
  return bueschel(liste)(a);
};
const schnabelfarbe = ({ t, h }) => h > .72 ? V.mi([72, 52, 50], [48, 38, 36], t) : V.mi(w ? [166, 128, 122] : [136, 106, 102], [128, 116, 110], auf(.7, 1, t));
return taucher({
  name: "Haubentaucher", laenge_cm: 46, spannweite_cm: 87, mcm: .2624, spann: 49, saat: 11,
  achse: [[-19.5, 13.7, .7, .9, 1.2], [-16, 13.5, 2.7, 3.2, 3.6], [-11, 13.1, 4.9, 5.2, 6.0], [-4.5, 13.0, 6.5, 6.2, 7.3], [2, 13.4, 6.4, 6.4, 7.2], [7.8, 14.8, 5.0, 5.8, 5.6], [11.0, 18.4, 2.3, 2.8, 2.5], [10.0, 24.6, 1.5, 1.55, 1.55]],
  km: [12.0, 32.4], kk: .98, halsdick: .66, schaedel: { dick: .86, kragen: w ? 0 : 1 }, iris: [176, 22, 22], pupille: .42, auge: .53,
  schnabel: { x: 9.0, lang: 6.1, ab: 10.0, rund: .97, eck: .9, kante: [[0, .15], [.5, -.1], [1, -.3]], oben: [[0, 1.55], [.18, 1.12], [.45, .72], [.75, .42], [1, .08]], unten: [[0, 1.1], [.3, .7], [.65, .39], [1, .06]], breit: [[0, .95], [.25, .62], [.55, .37], [.85, .19], [1, .06]] },
  schnabelfarbe, farbe, zusatz,
  fluegel: { hand: [52, 44, 40], deck: w ? [82, 74, 68] : [58, 48, 40], ruecken: RUE, rand: [106, 90, 74], spiegel: [232, 230, 222], schwanz: [70, 58, 48] },
  gewichte: { balz: 1.2 }, vh: { balz: 1.2 }
}, kleid);
};
