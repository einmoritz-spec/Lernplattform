"use strict";
const { eule, klemm } = require("./_greife-eulen.js");
/* Sumpfohreule: heller runder Schleier, gelbe Augen in schwarzen Flecken, Ohren nur Stummel, Brust dicht gestrichelt, Bauch hell mit feinen Strichen. Jagt am Tag in niedrigem Gaukelflug */
module.exports = (alt, kleid, H) => { const { M, weich } = H; return eule(alt, H, { spreite: { tief: 1.08, knick: [.08, 12] },
  ton: .55, gross: .82, lid: .60, neig: -.10, auge: { farbe: "#f0cf35", pupille: .48, ring: "#120d0a" }, d3: { gleiten: .4 }, wesen: { vform: .28, gewichte: { kopfwippen: .6, schlafen: .8, schreiten: 0, picken: 0 } },
  ohr: { l: .13, r: .10, seit: .10, hinten: .55, weit: .24, hoch: .84, vor: .42, farben: ["#4a3626", "#b99a6c"] },
  gesicht: { scheibe: ["#d3c2a0", "#e8dcc4"], ab: .63, ringe: .15, augen: "#1c140f", augenweit: .34, augenstark: 1, rand: "#6b5036", randBreit: .10, saum: "#dccba6", striche: [[[[.40, .10], [.48, .34]], "#2a1e15", .09, .9], [[[.06, -.2], [.12, .2], [.24, .5]], "#f0e8d8", .06, .6]] },
  kopf(p) { return { c: M("#a98a60", "#cbb082", p.w), muster: ["#4a3626", 1, .26], b: .4 }; },
  unten(p) { const oben = klemm((p.y - this.kette[2][1]) / (this.kette[4][1] - this.kette[2][1])); return { c: M(M("#d3b787", "#e3cfa6", p.w), "#ecdfc6", 1 - oben), muster: p.w > .72 - oben * .34 ? ["#4a3423", 1, .08 + .14 * oben] : null, b: .42, l: 1.1 }; },
  oben(p) { return { c: M("#a08058", "#cbab78", p.w), muster: ["#5c452f", 9, 2], b: .4 }; },
  schwinge(g, i, n, seite, f) { if (seite === "u") { /* unten fast weiß, dunkles Komma am Handgelenk, Binden nur an der Spitze */
    if (g === "HS") return { c: t => i < 5 && (t > .86 || t > .68 && t < .76) ? "#5b4532" : M("#efe6d3", "#dccdb0", t) }; if (g === "AS") return { c: t => t > .80 && t < .88 ? "#b39a78" : "#ece2ce" };
    if (g === "UG" && i < 2 || g === "UM" && i < 1) return { c: "#3e2c1f" }; if (g !== "ST") return { c: "#efe7d6" }; return f; } return !/^(GD|MD|KD|SF)$/.test(g) ? f : { c: i % 4 === 1 ? (t, q) => t > .5 && q > 0 ? "#e6d6b4" : "#86664a" : M("#8a6a4a", "#b8925f", (i * 7 % 5) / 5), muster: ["#4a3626", 9, 2] }; },
}); };
