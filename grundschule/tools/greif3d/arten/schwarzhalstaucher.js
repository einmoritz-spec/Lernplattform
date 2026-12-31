/* Schwarzhalstaucher. Klein, runder Rücken, dünner Hals, hoher Kopf mit steiler Stirn, feiner, leicht aufgeworfener Schnabel, leuchtend rotes Auge.
   Kleider: "" Prachtkleid (Kopf, Hals und Brust schwarz, goldene Ohrfedern als Fächer, rostrote Flanken), "winter" (dunkle Kappe bis unters Auge, weiße Kehle und Ohrfleck, grauer Hals, helle Flanken) */
"use strict";
const { auf, V } = require("../rechnen.js"), taucher = require("./_taucher.js"), { bueschel } = taucher;
module.exports = kleid => {
const w = kleid === "winter";
const SCHWARZ = [21, 19, 20], WEISS = [232, 231, 226], RUE = w ? [54, 52, 52] : [30, 27, 27], ROST = [110, 56, 32];
function farbe({ teil, p, x, y, u, v, z, r }) {
  const g = (r - .5) * .4;
  if (teil === "kopf" || teil === "hals" && p[1] > 24.6) {
    if (w) {
      /* weiß: Kehle und Wange, hinter der Wange ein Haken nach oben */
      const rand = -.9 + 1.5 * auf(-2.6, -3.8, x) - .1 * x * auf(-2, 0, x);
      if (y + g < rand && x > -4.9 && y > -4.2) return { c: V.mi(WEISS, [206, 204, 198], z), typ: 0, franse: .7, breit: .22, heb: .06 };
    }
    return { c: V.mi(SCHWARZ, [40, 36, 38], z), typ: 0, franse: .65, breit: .2, heb: .07 };
  }
  if (teil === "hals") return { c: w ? V.mi([128, 124, 120], [62, 60, 60], auf(-.1, .6, v + g)) : V.mi(SCHWARZ, [40, 36, 38], z), typ: 0, franse: .75, breit: .24, heb: .08 };
  if (teil === "steiss") return { c: V.mi([216, 208, 196], [164, 146, 130], z), typ: 0, franse: .95, breit: .2, heb: .3 };
  if (teil === "buerzel") return { c: V.mi(RUE, w ? [150, 144, 136] : [96, 58, 38], auf(.55, .95, z)), typ: 0, franse: .95, breit: .2, heb: .3 };
  if (teil === "ruecken" && u < 5.4) return { c: V.mi(RUE, [46, 42, 42], z), rand: [74, 68, 66], randb: .08, typ: 0, franse: .7, breit: .3, heb: .1 };
  const brust = auf(4.4, 5.6, u + g - .4 * v), bauch = auf(-.5, -.8, v), strich = auf(.3, .75, r);
  if (w) { let c = V.mi([216, 214, 208], [96, 92, 90], Math.min(1, auf(-.15, .4, v) + strich * .45)); c = V.mi(c, V.mi([150, 146, 140], [120, 116, 112], z), brust * auf(-.2, .3, v)); c = V.mi(c, WEISS, Math.max(bauch, auf(5.2, 6, u) * auf(.2, -.3, v))); return { c, typ: 0, franse: .9, breit: .24, heb: .15 }; }
  let c = V.mi([112, 54, 30], [76, 36, 24], z); c = V.mi(c, [34, 24, 22], Math.min(1, strich * .7 + auf(0, .45, v) + auf(.8, 1, z) * .3)); c = V.mi(c, SCHWARZ, brust); c = V.mi(c, [196, 188, 178], bauch);
  return { c, typ: 0, franse: .9, breit: .24, heb: .16 };
}
/* goldene Ohrfedern: vom Auge aus nach hinten und unten gefächert, dicht am Kopf */
const zusatz = a => {
  if (w) return [];
  const l = [], GOLD = [[198, 148, 56], [164, 110, 36], [216, 176, 84], [134, 84, 30]];
  /* viele feine Strähnen, alle entspringen dicht hinter dem Auge */
  for (let i = 0; i < 38; i++) { const f = ((i * 17) % 38) / 37, wi = .3 - .95 * f + .07 * ((i * 7) % 5 - 2) / 2, ab = (i * 5) % 4; l.push([7.35 - .28 * ab, 33.45 - .12 * ab - .45 * f, 2.7, -Math.cos(wi), Math.sin(wi), .03, 1.9 + .4 * ab - .7 * Math.abs(f - .35), GOLD[(i * 3) % 4], { breit: .022, franse: .2, heb: 0, ab: .1 + .004 * i }]); }
  return bueschel(l)(a);
};
const schnabelfarbe = ({ t }) => w ? V.mi([110, 112, 118], [36, 34, 36], auf(.1, .55, t)) : [24, 22, 24];
return taucher({
  name: "Schwarzhalstaucher", halslang: false, vh: { putz: { ruecken: { hv: -6, hh: -2.4, hs: 2.6 } } }, laenge_cm: 31, spannweite_cm: 58, mcm: .2613, spann: 46, saat: 13,
  achse: [[-16, 15.4, 2.0, 2.6, 3.0], [-13.5, 15.0, 4.8, 4.6, 5.6], [-9, 14.4, 7.2, 6.2, 7.8], [-3.5, 14.0, 8.2, 7.0, 8.8], [2, 14.0, 7.4, 7.0, 8.4], [6.6, 15.2, 5.8, 6.2, 6.4], [9.0, 18.6, 3.0, 3.6, 3.2], [8.6, 22.4, 1.9, 2.0, 2.0]],
  km: [10.4, 28.2], kk: 1.2, halsdick: .76, schaedel: { hoch: .85, gipfel: 7.0, stirn: .3, dick: 1.04 }, augenort: [8.0, 33.45], iris: [224, 30, 20], pupille: .36, auge: .56, ring: [150, 30, 20],
  flanke: { m: [-4, 13.2, 3.4], r: [10.5, 6.0, 5.4] },
  schnabel: { x: 9.0, lang: 5.6, ab: 10.0, rund: .97, eck: .9, kante: [[0, -.25], [.45, -.35], [.75, -.12], [1, .35]], oben: [[0, 1.55], [.2, 1.05], [.45, .66], [.75, .34], [1, .07]], unten: [[0, 1.05], [.3, .68], [.65, .38], [1, .06]], breit: [[0, .95], [.25, .60], [.55, .34], [.85, .18], [1, .06]] },
  schnabelfarbe, farbe, zusatz,
  fluegel: { hand: [44, 38, 36], deck: w ? [56, 54, 54] : [34, 30, 30], ruecken: RUE, rand: [66, 58, 56], spiegel: [232, 230, 222], schwanz: [40, 34, 32] }
}, kleid);
};
