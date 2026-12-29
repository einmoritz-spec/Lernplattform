"use strict";
const { eule, klemm } = require("./_greife-eulen.js");
/* Steinkauz: klein, gedrungen, flacher breiter Kopf, strenge weiße Brauen über gelben Augen, heller Bart, unten breit braun gestrichelt */
module.exports = (alt, kleid, H) => { const { M } = H; return eule(alt, H, { breit: 1.05, spreite: { },
  ton: .55, gross: .84, lid: .50, neig: -.30, auge: { farbe: "#f2d13a", pupille: .46, ring: "#1b130e" }, schnabel: { laenge: 1.0 }, wesen: { gewichte: { kopfwippen: 4, schlafen: .8, schreiten: 0, picken: 0 } },
  gesicht: { scheibe: ["#a08a6e", "#bfae94"], ab: .56, hoch: 1.15, ringe: .2, augen: "#4a3828", augenweit: .13, augenstark: .8, rand: "#6b5139", randBreit: .06, striche: [[[[.05, -.10], [.12, .18], [.28, .36], [.58, .40], [.74, .30]], "#f0eadc", .085, .5], [[[.06, -.22], [.20, -.42], [.46, -.46], [.64, -.32]], "#ebe3d3", .085, .6]] },
  kopf(p) { return p.ky < -.45 && p.kx > .2 ? { c: M("#e6ddcb", "#d8ccb6", p.w), b: .34 } : { c: M("#7d6146", "#93744f", p.w), muster: p.w > .45 ? ["#eadfc9", 4, .10] : null, b: .4 }; },
  unten(p) { const oben = klemm((p.y - this.kette[2][1]) / (this.kette[4][1] - this.kette[2][1])); return { c: M("#ece4d4", "#dfd3bd", p.w), muster: p.w > .62 - oben * .42 ? ["#7d5d40", 1, .18 + .22 * oben] : null, b: .42, l: 1.1 }; },
  oben(p) { return { c: M("#7d6146", "#93744f", p.w), muster: p.w > .5 ? ["#eadfc9", 4, .10] : null, b: .4 }; },
  schwinge(g, i, n, seite, f) { return seite === "u" || !/^(GD|MD|KD|SF)$/.test(g) ? f : { c: M("#775b41", "#8f7050", (i * 7 % 5) / 5), saum: ["#a88b67", .2], muster: i % 2 ? ["#efe6d3", 4, g === "KD" ? .07 : .08] : null }; },
}); };
