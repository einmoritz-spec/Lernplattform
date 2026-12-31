/* Nilgans. Gerüst in _halbgaense.js. Hochbeinig mit rosa Beinen, heller Kopf mit braunem Augenfleck und Zügel, braunes Halsband und Brustfleck, sandgrauer Rumpf, brauner Rücken, weißer Vorderflügel, rosa Schnabel. */
"use strict";
const { V, auf } = require("../rechnen.js"), gans = require("./_halbgaense.js");
module.exports = kleid => {
const SAND = [176, 160, 136], HELL = [198, 188, 170], BRAUN = [100, 72, 56], FLECK = [86, 52, 38], KOPF = [214, 204, 186];
function farbe({ teil, p, py, x, y, u, v, z, r }) {
  if (teil === "kopf" || teil === "hals") {
    const f = { typ: 0, franse: .8, breit: .24, heb: .08, kehle: auf(-1.2, -2.2, y) };
    if (teil === "kopf") {
      /* Fleck ums Auge und Band zum Schnabelgrund */
      if (Math.hypot((x + .15) / 1.75, (y + .1) / 1.35) < 1 + (r - .5) * .25 || x > 0 && y > -.85 - .1 * x && y < .15 + .1 * x || x > 1.7 && y < .3 && y > -1.9) return { c: V.mi(FLECK, [104, 64, 46], z), ...f, franse: .5 };
    }
    if (py > 24.2 && py < 26.2 + (r - .5) * .5 && teil === "hals") return { c: V.mi([116, 82, 62], BRAUN, z), ...f };
    let c = V.mi(HELL, KOPF, auf(24, 30, py)); c = V.mi(c, [150, 120, 92], auf(30, 26, py) * auf(12.5, 9.5, p[0]) * .8 + (teil === "kopf" ? auf(1.6, 2.8, y) * .5 : 0));
    return { c: V.mi(c, [176, 160, 138], (1 - z) * .2), ...f };
  }
  const f = { typ: 0, franse: .45, breit: .44, heb: .08 };
  if (teil !== "ruecken" && Math.hypot((p[0] - 15) / 3.4, (py - 16.5) / 2.9) < 1 + (r - .5) * .35) return { c: V.mi(FLECK, BRAUN, z), ...f };
  if (teil === "buerzel") return { c: V.mi([84, 62, 50], [72, 54, 44], z), ...f };
  if (teil === "steiss") return { c: V.mi([178, 138, 98], [192, 156, 116], z), ...f };
  if (teil === "ruecken") return { c: V.mi([120, 92, 72], [112, 86, 68], z), rand: [134, 108, 88], randb: .07, ...f };
  return { c: V.mi(SAND, [198, 180, 154], z * .6 + auf(.2, -.8, v) * .4), typ: 2, mc: [150, 128, 104], w: 5, rand: [208, 192, 168], randb: z > .6 ? .08 : 0, franse: .55, breit: .42, heb: .08 };
}
const D = [62, 34, 34], ROSA = [218, 136, 136];
return gans({
  name: "Nilgans", laenge_cm: 70, spannweite_cm: 145, mcm: .1582, saat: 41, hoch: 5.0, kopfmitte: [13.8, 32.6], hals7: 12.5, kopf: .88, spann: 55, picken: 1.6,
  farbe, marke: f => f.i === 4 && f.r >= 3 && f.r <= 5, beinfarbe: [224, 122, 130], iris: [222, 132, 30], pupille: .5, ring: [120, 50, 40], auge: .60, lippe: D,
  schnabelform: { x: 9.0, lang: 6.0, ab: 9.6, kante: [[0, -.05], [.4, -.6], [.75, -.95], [1, -1.15]], oben: [[0, 2.3], [.25, 1.75], [.55, 1.05], [.8, .72], [1, .42]], unten: [[0, 1.05], [.35, .72], [.7, .45], [1, .28]], breit: [[0, 1.35], [.35, 1.15], [.7, 1.15], [1, 1.05]] },
  /* rosa mit dunklem Grund, Saum, Nasenfleck und Nagel */
  schnabelfarbe: ({ t, h, w }) => t > .9 && w < .5 || t < .16 || h < .09 || Math.hypot((t - .42) / .1, (h - .6) / .18) < 1 ? D : V.mi(ROSA, [196, 112, 116], auf(.5, .9, t)),
  fluegel: { hand: [28, 27, 30], spiegel: [30, 84, 62], deck: [236, 233, 224], flugdeck: true, klein: [122, 94, 76], schulter: [114, 84, 66], marke: [236, 233, 224], schirm: [124, 76, 50], schwanz: [28, 26, 26], ende: [28, 26, 26] }
}, kleid);
};
