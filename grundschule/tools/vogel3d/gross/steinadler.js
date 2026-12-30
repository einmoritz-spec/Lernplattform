"use strict";
const { greif, klemm } = require("./_greife-eulen.js");
/* Steinadler: massig und dunkelbraun, goldener Nacken, strenger Blick unter starkem Überaugenwulst, befiederte Läufe. Segelt mit leicht angehobenen Flügeln */
module.exports = (alt, kleid, H) => { const { M, weich } = H; return greif(alt, H, { neigung: 12, fuss: 2.6, typ: "adler", breit: 1.06, spreite: { tief: 1.18, knick: [.06, 8] }, schwanz: { breite: 8 }, ton: .3, hals: .90, kehle: .03, iris: "#a8702c", ring: "#2a1c12", pupille: .46, lid: .46, neig: -.28, braue: "#2e1f14", decken: { farben: ["#463220", "#634930"], saum: "#9a784f", breit: .22 }, wesen: { vform: .14, gleiten: .6, gewichte: { kopfwippen: 0, schreiten: .2, picken: 0 } },
  kopfkleid(p) { const g = weich(.25, -.15, p.kx + (p.w - .5) * .3 - p.ky * .25); return { c: M(M("#4a3423", "#5f452f", p.w), M("#a9763c", "#c48f50", p.w), g), muster: g > .5 && p.w > .4 ? ["#7a5028", 1, .12] : null, b: .28, l: 1 + .3 * g }; },
  unten(p) { return { c: M("#483321", "#5d442e", p.w), saum: ["#7d5e40", .14], b: .42 }; },
  oben(p) { const g = weich(.62, .74, p.s + (p.w - .5) * .1); return { c: M(M("#463220", "#5c432d", p.w), M("#a4713a", "#bf8a4c", p.w), g), saum: g < .5 ? ["#96724c", .18] : null, muster: g > .5 ? ["#7a5028", 1, .12] : null, b: .34, l: 1 + .3 * g }; } }); };
