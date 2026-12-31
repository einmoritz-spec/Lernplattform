/* Brandgans. Gerüst in _halbgaense.js. Weiß mit flaschengrünem Kopf, rotem Schnabel (Prachtkleid mit Höcker), rostbraunem Brustband, schwarzem Schulterstreif und Bauchstreif.
   Kleider: "" Erpel im Prachtkleid, "schlicht" ohne Höcker, matter, hell am Schnabelgrund, Band verwaschen */
"use strict";
const { V, auf } = require("../rechnen.js"), gans = require("./_halbgaense.js");
module.exports = kleid => {
const schl = kleid === "schlicht", ROT = schl ? [206, 92, 92] : [214, 42, 52];
const WEISS = [238, 236, 228], ROST = schl ? [118, 80, 58] : [100, 50, 30], SZ = [24, 25, 26], GR = [8, 30, 24], GRD = [6, 15, 15];
/* Lage zum Brustband: gleich breit, schräg von der Brust zum Vorderrücken */
const band = (p, py) => p[0] + (py - 17) * .42, amBand = (p, py) => py < 25 && Math.min(Math.abs(band(p, py) - 6), Math.abs(band(p, py) - 12)) < .7;
function farbe({ teil, p, py, x, y, u, v, z, r }) {
  if (teil === "kopf" || teil === "hals" && py > 23.2 + (r - .5) * .4 - .22 * (p[0] - 11)) {
    if (schl && teil === "kopf" && x > .7 && x < 3.2 && y < .4 && y > -1.5 && r > .35) return { c: [214, 208, 198], typ: 0, franse: .6, breit: .3, heb: .05 };
    const c = V.mi(V.mi(GRD, GR, z), [14, 16, 20], auf(-.8, -2.4, y) * .7);
    return { c: schl ? V.mi(c, [52, 46, 40], .35) : c, rand: [16, 58, 42], randb: z > .8 ? .06 : 0, typ: 0, franse: .7, breit: .24, heb: .08, kehle: auf(-1.2, -2.2, y) };
  }
  const t = band(p, py) + (r - .5) * .1, f = { typ: 0, franse: .5, breit: .44, heb: .08 };
  if (teil !== "hose" && t > 6 && t < 12) return { c: V.mi(ROST, [88, 42, 24], z * .5), ...f };
  if (teil === "unten" || teil === "steiss" || teil === "hose") {
    if (v < -.80 && Math.abs(p[2]) < 1.9 + r && u > 1.6 && u < 5.2) return { c: V.mi(SZ, [44, 40, 36], z), ...f };
    if (teil === "steiss") return { c: V.mi([206, 160, 108], [222, 190, 146], z), ...f };
  }
  return { c: V.mi(WEISS, [214, 212, 204], (1 - z) * .35 + auf(-.2, -.9, v) * .4), rand: [246, 244, 238], randb: z > .6 ? .1 : 0, ...f };
}
const S = [40, 26, 24];
return gans({
  name: "Brandgans", laenge_cm: 62, spannweite_cm: 120, mcm: .17, saat: 31, hoch: 1.8, kopfmitte: [14.0, 31.6], kopf: .97, spann: 50, picken: 2.4,
  farbe, kante: amBand, marke: f => f.i === 1 || f.i === 2, markeBreit: 1.35, markeHoch: .24, beinfarbe: [222, 128, 132], iris: [52, 26, 16], ring: [20, 24, 20], auge: .52, lippe: [110, 30, 30],
  /* kurzer Schnabel mit eingesattelter Firste und leicht aufgeworfener Spitze */
  schnabelform: { x: 9.0, lang: 6.4, ab: 9.6, kante: [[0, -.05], [.4, -.65], [.75, -.95], [1, -.85]], oben: [[0, 2.2], [.2, 1.55], [.45, .72], [.7, .48], [.9, .55], [1, .4]], unten: [[0, 1.05], [.35, .7], [.7, .42], [1, .25]], breit: [[0, 1.35], [.35, 1.15], [.7, 1.3], [1, 1.2]] },
  schnabelfarbe: ({ t, h, w }) => t > .93 && w < .4 && h > .4 ? S : V.mi(ROT, [170, 34, 44], auf(.6, 1, h) * .25 + (schl ? auf(.6, 1, t) * .3 : 0)),
  kuppeln: schl ? [] : [{ m: [10.35, 33.7, 0], r: [1.55, .72, .62], w: .66, farbe: ROT }],
  fluegel: { hand: [28, 28, 30], spiegel: [26, 92, 66], deck: WEISS, klein: WEISS, schulter: WEISS, marke: [26, 25, 27], art1: WEISS, schirm: [106, 56, 32], buerzel: WEISS, schwanz: WEISS, ende: [30, 28, 28] }
}, kleid);
};
