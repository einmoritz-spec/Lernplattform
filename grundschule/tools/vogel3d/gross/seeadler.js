"use strict";
const { greif, klemm } = require("./_greife-eulen.js");
/* Seeadler: massig, heller Kopf und Hals, gewaltiger gelber Schnabel, weißer Keilschwanz, jede Deckfeder hell gesäumt. Schwerer Segler mit Brettflügeln */
module.exports = (alt, kleid, H) => { const { M, weich } = H; return greif(alt, H, { neigung: 9, fuss: 2, typ: "seeadler", kopf: 1.07, breit: 1.10, spreite: { tief: 1.22, knick: [.05, 6] }, ton: .35, lidfarbe: "#a88f69", schwanz: { laengen: [30.5, 30, 28.6, 26.4, 24, 21.5], breite: 8.4 }, hals: .92, kehle: .03, iris: "#ecd68a", ring: "#5a4a30", pupille: .40, lid: .50, neig: -.26, braue: "#94805f", decken: { farben: ["#5a4637", "#786050"], saum: "#b8a286", breit: .26 }, wesen: { vform: .02, gleiten: .6, gewichte: { kopfwippen: 0, rufen: 1, schreiten: .2, picken: 0 } },
  kopfkleid(p) { return { c: M("#cdbd9f", "#b3a183", p.w), muster: p.w > .5 ? ["#8f7858", 1, .10] : null, b: .32 }; },
  unten(p) { const t = weich(.80, .52, p.s + (p.w - .5) * .12); if (p.s < .13) return { c: "#e2dccd" }; return { c: M(M("#b8a686", "#9c876a", p.w), M("#5a4637", "#6f5845", p.w), t), saum: [M("#e0cca6", "#a58a68", t), .20], b: .42 }; },
  oben(p) { const t = weich(.80, .56, p.s + (p.w - .5) * .12); return { c: M(M("#b5a282", "#988366", p.w), M("#574435", "#6d5644", p.w), t), saum: ["#bfa47e", .22] }; } }); };
