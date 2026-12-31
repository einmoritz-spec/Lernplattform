/* Rostgans. Gerüst in _halbgaense.js. Rostorange, blass cremefarbener Kopf, schwarzer Schnabel, dunkle Beine, schwarze Schwingen und Schwanz, weiße Flügeldecken.
   Kleider: "" Erpel mit schmalem schwarzem Halsring, "w" Weibchen ohne Ring mit weißerem Gesicht */
"use strict";
const { V, auf } = require("../rechnen.js"), gans = require("./_halbgaense.js");
module.exports = kleid => {
const w = kleid === "w";
const ORANGE = [192, 100, 40], HELL = [214, 130, 58], KOPF = [222, 190, 142], SZ = [28, 26, 26];
function farbe({ teil, p, py, x, y, u, v, z, r }) {
  if (teil === "kopf" || teil === "hals") {
    const ring = py - 23.9 + .25 * (p[0] - 12) + (r - .5) * .04;
    if (!w && ring > -.45 && ring < .45 && teil === "hals") return { c: SZ, typ: 0, franse: .4, breit: .3, heb: .05 };
    let c = V.mi(ORANGE, KOPF, auf(23.0, 28.5, py));
    c = V.mi(c, [242, 232, 208], auf(w ? 4.2 : 3.2, w ? 2.2 : 1.4, Math.hypot(x - .9, (y + .2) * 1.3)) * (w ? 1 : .85));
    return { c: V.mi(c, [196, 150, 100], (1 - z) * .18), typ: 0, franse: .8, breit: .24, heb: .08, kehle: auf(-1.2, -2.2, y) };
  }
  const f = { typ: 0, franse: .5, breit: .44, heb: .1 };
  if (teil === "buerzel") return { c: V.mi(SZ, [44, 36, 30], z), ...f };
  let c = V.mi(ORANGE, HELL, z * .5 + r * .4); c = V.mi(c, [150, 72, 28], auf(.6, -.6, v) * .2 + (teil === "ruecken" ? .2 : 0));
  return { c, rand: [226, 156, 90], randb: z > .55 ? .12 : 0, ...f };
}
return gans({
  name: "Rostgans", laenge_cm: w ? 61 : 64, spannweite_cm: 135, mcm: .1659, saat: 37, hoch: 2.6, kopfmitte: [14.0, 31.8], kopf: .94, spann: w ? 56 : 55, picken: 2.4,
  farbe, beinfarbe: [58, 54, 52], iris: [40, 24, 16], ring: [34, 26, 22], auge: .52, lippe: [20, 18, 18],
  schnabelform: { x: 9.0, lang: 6.2, ab: 9.6, kante: [[0, -.05], [.4, -.6], [.75, -.95], [1, -1.0]], oben: [[0, 2.15], [.2, 1.6], [.45, .95], [.7, .65], [.9, .55], [1, .38]], unten: [[0, 1.0], [.35, .68], [.7, .42], [1, .25]], breit: [[0, 1.35], [.35, 1.15], [.7, 1.2], [1, 1.1]] },
  schnabelfarbe: ({ t, h }) => V.mi([36, 36, 40], [58, 58, 64], auf(.5, 1, h) * auf(.9, .4, t)),
  fluegel: { hand: [24, 23, 25], spiegel: [46, 78, 70], deck: [238, 235, 226], flugdeck: true, klein: [204, 118, 54], schulter: [184, 96, 40], schirm: [160, 80, 34], schwanz: [26, 24, 24], ende: [26, 24, 24] }
}, kleid);
};
