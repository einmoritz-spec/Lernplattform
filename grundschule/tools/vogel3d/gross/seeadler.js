"use strict";
const { greif, klemm } = require("./_greife-eulen.js");
/* Seeadler: massig, heller Kopf und Hals, gewaltiger gelber Schnabel, weißer Keilschwanz, jede Deckfeder hell gesäumt. Schwerer Segler mit Brettflügeln */
module.exports = (alt, kleid, H) => { const { M, weich } = H; return greif(alt, H, { ton: .35, lidfarbe: "#a88f69", schwanz: { laengen: [30.5, 30, 28.6, 26.4, 24, 21.5] }, gross: 1.12, hals: .92, kehle: .03, iris: "#ecd68a", ring: "#5a4a30", pupille: .40, wulst: 1, lid: .50, neig: -.26, braue: "#94805f", decken: { farben: ["#6e5540", "#8f7355"], saum: "#c4a882", breit: .26 }, wesen: { vform: .02, gleiten: .6, gewichte: { kopfwippen: 0, rufen: 1, schreiten: .2, picken: 0 } },
  kopfkleid(p) { return { c: M("#d6c19c", "#c0a881", p.w), muster: p.w > .5 ? ["#8f7858", 1, .10] : null, b: .32 }; },
  unten(p) { const t = weich(.80, .52, p.s + (p.w - .5) * .12); if (p.s < .13) return { c: "#e2dccd" }; return { c: M(M("#c9b28a", "#b0956e", p.w), M("#6a503a", "#7f6249", p.w), t), saum: [M("#e0cca6", "#a58a68", t), .20], b: .42 }; },
  oben(p) { const t = weich(.80, .56, p.s + (p.w - .5) * .12); return { c: M(M("#c4ac85", "#a98e69", p.w), M("#674e39", "#806549", p.w), t), saum: ["#bfa47e", .22] }; } }); };
