"use strict";
const { eule, klemm } = require("./_greife-eulen.js");
/* Waldohreule: schlank, lange aufrechte Federohren, rostgelber Schleier mit schwarzem und weißem Rand, helles X zwischen orangen Augen, dunkler Strich durchs Auge */
module.exports = (alt, kleid, H) => { const { M } = H; return eule(alt, H, { spreite: { knick: [.08, 9] },
  ton: .5, gross: .86, lid: .58, neig: -.12, auge: { farbe: "#f08c1c", pupille: .46, ring: "#17100c" }, wesen: { gewichte: { kopfwippen: .4, schlafen: 2.6, schreiten: 0, picken: 0 } },
  ohr: { l: 1.05, r: .20, seit: .16, hinten: .14, weit: .40, hoch: .66, vor: .34, farben: ["#241a12", "#c39a62"] },
  gesicht: { scheibe: ["#b98550", "#cf9f66"], ab: .63, ringe: .1, augen: "#33241a", augenweit: .10, augenstark: .85, rand: "#1f1610", randBreit: .11, saum: "#d8c8a8", striche: [[[[.40, .20], [.36, .42]], "#3a281b", .07, .7], [[[.42, -.12], [.46, -.34]], "#4a3220", .06, .7], [[[.03, -.20], [.10, .16], [.20, .46], [.36, .72]], "#e6dcc8", .075, .6], [[[.10, -.24], [.22, -.42], [.36, -.50]], "#e2d6c0", .06, .6]] },
  kopf(p) { return { c: M("#8f6f4a", "#b08c5e", p.w), muster: ["#3a2a1c", 1, .24], b: .4 }; },
  unten(p) { const oben = klemm((p.y - this.kette[2][1]) / (this.kette[4][1] - this.kette[2][1])); return { c: M(M("#c7a06a", "#dcc094", p.w), "#e6d7bc", klemm(p.r * 1.6 - .45)), muster: p.w > .60 ? ["#3d2a1b", 9, 1.8] : p.w > .4 ? ["#3d2a1b", 1, .08 + .08 * oben] : null, b: .42, l: 1.1 }; },
  oben(p) { return { c: M("#8f6f4a", "#b08c5e", p.w), muster: ["#5a442d", 9, 2], b: .4 }; },
  schwinge(g, i, n, seite, f) { return seite === "u" || !/^(GD|MD|KD|SF)$/.test(g) ? f : { c: i % 5 === 1 ? (t, q) => t > .6 && q > 0 ? "#e0d0b2" : "#8a6a48" : M("#87684a", "#b48c5a", (i * 7 % 5) / 5), muster: ["#40301f", 9, 2.4] }; },
}); };
