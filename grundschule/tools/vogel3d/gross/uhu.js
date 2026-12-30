"use strict";
const { eule, klemm } = require("./_greife-eulen.js");
/* Uhu: wuchtig, kräftige Federohren, orange Augen unter dunklen Brauen, weißer Kehlfleck, Brust mit breiten schwarzen Tropfen, Bauch fein gestrichelt */
module.exports = (alt, kleid, H) => { const { M } = H; return eule(alt, H, { breit: 1.16, spreite: { tief: 1.20, hand: 1.06 },
  ton: .45, gross: .90, lid: .54, neig: -.22, auge: { farbe: "#f08a18", pupille: .46, ring: "#17100c" }, wesen: { gewichte: { kopfwippen: .2, rufen: 1.6, blinzeln: 4, schreiten: 0, picken: 0 } },
  ohr: { l: .74, r: .24, seit: .72, hinten: .55, weit: .60, hoch: .66, vor: .30, farben: ["#1f1610", "#8c6b45"] },
  gesicht: { scheibe: ["#8a7050", "#a88c66"], ab: .64, ringe: .2, augen: "#4a3626", augenweit: .10, augenstark: .7, rand: "#4a3625", randBreit: .06, striche: [[[[.10, .16], [.24, .40], [.44, .60], [.70, .72]], "#2a1c12", .085, .6], [[[.05, -.10], [.12, .22], [.20, .42]], "#d9ccb4", .05, .7], [[[.12, -.24], [.26, -.40], [.46, -.42]], "#d6c8ae", .07, .7]] },
  kopf(p) { return { c: M("#7a5a3a", "#a07b4e", p.w), muster: ["#2e2015", 1, .24], b: .4 }; },
  unten(p) {
    { const q = Math.hypot((p.ky + .88) / .17, p.kz / .55) + (p.w - .5) * .7; if (p.s > .62 && p.kx > .2 && q < 1) return { c: M("#e6ded0", "#cbb48f", klemm(q * 1.3 - .4)), b: .34, l: .9 }; }
    const [u, o] = [this.kette[2][1], this.kette[4][1]], oben = klemm((p.y - u) / (o - u)), breit = p.w > .68 - oben * .14;
    return { c: M(M("#b98a52", "#cda468", p.w), "#d8bd90", (1 - oben) * .5), muster: breit ? ["#2e1e12", 1, .12 + .20 * oben] : p.w > .3 ? ["#7d5833", 9, 3] : null, b: .42, l: 1.1 };
  },
  oben(p) { return { c: M("#7d5d3b", "#a07a4d", p.w), muster: ["#4a3522", 9, 2], b: .4 }; },
  schwinge(g, i, n, seite, f) { return seite === "u" || !/^(GD|MD|KD|SF)$/.test(g) ? f : { c: i % 5 === 1 ? (t, q) => t > .6 && q > 0 ? "#cdb083" : "#80603d" : M("#7a5a3a", "#a8804f", (i * 7 % 5) / 5), muster: ["#3f2d1d", 9, 2.4] }; },
}); };
