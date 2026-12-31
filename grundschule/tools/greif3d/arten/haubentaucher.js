/* Haubentaucher. Langer, dünner, aufrechter Hals, flacher Körper tief im Wasser, rosagrauer Dolchschnabel, rotes Auge, weißes Gesicht und weiße Halsvorderseite, braungrauer Rücken, rostbraun gefleckte Flanken.
   Kleider: "" Prachtkleid (schwarzer Scheitel mit zwei Federohren, rostrot-schwarzer Backenkragen), "winter" (ohne Kragen, kurze Haube, weiß über dem Auge, grauer) */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), taucher = require("./_taucher.js"), { bueschel } = taucher;
module.exports = kleid => {
const w = kleid === "winter";
const WEISS = [236, 233, 226], SCHWARZ = [20, 17, 17], ROST = [160, 72, 30];
const RUE = w ? [78, 70, 64] : [56, 46, 40], HINT = w ? [66, 60, 56] : [46, 36, 30], FL = w ? [156, 142, 128] : [124, 80, 48];
function farbe({ teil, p, x, y, l, u, v, z, r }) {
  if (teil === "kopf" || teil === "hals" && p[1] > 27.2) {
    const kappe = y - (w ? 1.45 : .95) - .06 * x + (r - .5) * .3, zuegel = Math.abs(y + .06 * x - .05) < .26 && x > .3;
    if (kappe > 0 || !w && y > -.1 && x < -5.2) return { c: V.mi(SCHWARZ, [40, 30, 26], z), typ: 0, franse: .7, breit: .2, heb: .08 };
    if (zuegel) return { c: [44, 34, 32], typ: 0, franse: .4, breit: .25, heb: .04 };
    if (!w) {
      /* Kragen: hinten und unten um die weiße Wange, innen rostrot, außen schwarz */
      const d = Math.hypot((x + .3) / 1.15, y + .5) + (r - .5) * .3;
      if (x < -.9 && d > 2.25) return d > 3.15 || y < -2.3 ? { c: V.mi([28, 18, 15], [50, 26, 18], z), typ: 0, franse: .9, breit: .2, heb: .2 } : { c: V.mi(ROST, [122, 50, 22], z * .8 + auf(2.9, 3.4, d) * .8), typ: 0, franse: .9, breit: .2, heb: .18 };
    }
    if (y < -3.4 && x < -3.6) return { c: V.mi(HINT, RUE, z), typ: 0, franse: .7, breit: .2, heb: .1 };
    return { c: V.mi(WEISS, [220, 214, 204], z * .6), typ: 0, franse: .5, breit: .22, heb: .06, kehle: auf(-1.2, -2.2, y) };
  }
  if (teil === "hals") {
    const hinten = v + (r - .5) * .15;
    if (hinten > .34) return { c: V.mi(HINT, RUE, z), typ: 0, franse: .7, breit: .2, heb: .07 };
    return { c: V.mi(WEISS, w ? [212, 210, 206] : [214, 190, 160], auf(-.15, .34, hinten)), typ: 0, franse: .6, breit: .24, heb: .07 };
  }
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
  /* Federohren: je ein Büschel hinten auf dem Scheitel */
  for (let i = 0; i < 9; i++) { const f = i / 8; liste.push([mi(6.4, 3.6, f), 35.2 - .35 * f * f, .75 + .5 * (i % 3) / 2, mi(-.25, -.9, f), mi(1, .42, f), .2, (w ? 1.3 : 2.5) * (1 - .15 * Math.abs(f - .55)), i % 2 ? [22, 18, 18] : [40, 28, 24]]); }
  if (!w) /* Backenkragen: kurzer Fächer, der seitlich absteht */
    for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) { const f = (i + r * .5) / 8.5, a2 = mi(1.95, 4.15, f), rr = r ? 1.9 : 2.95, x = 5.9 + Math.cos(a2) * rr * 1.1, y = 32.9 + Math.sin(a2) * rr * .95;
      liste.push([x, y, 2.5, -.8, Math.sin(a2) * .55 - .12, .45, r ? 1.0 : 1.9, r ? [150, 66, 28] : [30, 17, 13], { heb: .1, breit: .34 }]); }
  return bueschel(liste)(a);
};
const schnabelfarbe = ({ t, h }) => h > .72 ? V.mi([84, 52, 50], [56, 40, 38], t) : V.mi(w ? [198, 140, 132] : [158, 108, 100], [146, 130, 122], auf(.7, 1, t));
return taucher({
  name: "Haubentaucher", laenge_cm: 46, spannweite_cm: 87, mcm: .2624, spann: 49, saat: 11,
  achse: [[-18.5, 14.2, 1.6, 2.2, 2.2], [-15.5, 13.8, 3.5, 4.0, 4.3], [-10.5, 13.2, 5.5, 5.4, 6.3], [-4.5, 13.0, 6.6, 6.2, 7.3], [2, 13.4, 6.4, 6.4, 7.2], [7.8, 14.8, 5.0, 5.8, 5.6], [11.2, 18.2, 2.5, 3.0, 2.8], [10.4, 23.4, 1.85, 1.9, 1.9]],
  km: [12.4, 30.2], kk: 1, halsdick: .78, schaedel: { hoch: .1 }, iris: [186, 22, 22], pupille: .42, auge: .54,
  schnabel: { x: 9.0, lang: 6.8, ab: 10.0, rund: .97, eck: .9, kante: [[0, .15], [.5, -.1], [1, -.3]], oben: [[0, 1.6], [.18, 1.15], [.45, .72], [.75, .42], [1, .08]], unten: [[0, 1.15], [.3, .72], [.65, .40], [1, .06]], breit: [[0, 1.05], [.25, .68], [.55, .40], [.85, .2], [1, .06]] },
  schnabelfarbe, farbe, zusatz,
  fluegel: { hand: [52, 44, 40], deck: w ? [82, 74, 68] : [58, 48, 40], ruecken: RUE, rand: [106, 90, 74], spiegel: [232, 230, 222], schwanz: [70, 58, 48] },
  gewichte: { balz: 1.2 }, vh: { balz: 1.2 }
}, kleid);
};
