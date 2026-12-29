"use strict";
const { eule, klemm } = require("./_greife-eulen.js");
/* Waldkauz: graubrauner Schleier mit feinem dunklen Rand, helle Brauen vom Schnabel bis über die Stirn, große dunkle Augen, unten hell mit rindenartigen Strichen */
module.exports = (alt, kleid, H) => { const { M } = H; return eule(alt, H, { breit: 1.03, spreite: { tief: 1.05 },
  ton: .45, gross: 0.77, lid: .66, neig: -.06, auge: { farbe: "#3a2418", pupille: .8, ring: "#1c130e" }, wesen: { gewichte: { kopfwippen: .3, blinzeln: 4, schlafen: 2.2, schreiten: 0, picken: 0 } },
  gesicht: { scheibe: ["#a28a6e", "#c0ab8d"], ab: .63, ringe: .22, augen: "#6a503b", augenweit: .20, augenstark: .6, rand: "#38271b", randBreit: .11, saum: "#b89f7c", striche: [[[[.05, -.12], [.11, .20], [.17, .50], [.30, .82]], "#e3d9c6", .05, .6], [[[.10, -.18], [.20, -.36], [.36, -.42]], "#e0d6c3", .05, .6], [[[0, .28], [0, .9]], "#5a4230", .055, .5]] },
  kopf(p) { return { c: M("#7d6048", "#a08158", p.w), muster: [Math.abs(p.kz) < .16 ? "#3a291d" : "#4a3626", 1, .26], b: .4 }; },
  unten(p) { const f = p.w > .5; return { c: M(M("#cdbb9c", "#e0d5c0", p.w), "#b0946d", klemm((p.s - .5) * 1.6)), muster: f ? ["#5a4029", 9, 2.2] : null, b: .42, l: 1.1 }; },
  oben(p) { return { c: M("#86684a", "#9d7c58", p.w), muster: ["#4a3525", 9, 2.6], b: .4 }; },
  schwinge(g, i, n, seite, f) { if (seite === "u" || !/^(GD|MD|KD|SF)$/.test(g)) return f; const hell = g === "SF" ? i % 6 > 3 && i > 5 : (g === "GD" || g === "MD") && i % 3 === 1; return { c: hell ? (t, q) => t > .55 && q > .05 ? "#ddd0b8" : "#8f7050" : M("#80614a", "#a08059", (i * 7 % 5) / 5), muster: ["#4a3525", 9, 2.6] }; },
}); };
