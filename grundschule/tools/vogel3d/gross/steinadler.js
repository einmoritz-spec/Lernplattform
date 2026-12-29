"use strict";
const { greif, klemm } = require("./_greife-eulen.js");
/* Steinadler: massig und dunkelbraun, goldener Nacken, strenger Blick unter starkem Überaugenwulst, befiederte Läufe. Segelt mit leicht angehobenen Flügeln */
module.exports = (alt, kleid, H) => { const { M, weich } = H; return greif(alt, H, { breit: 1.06, spreite: { tief: 1.18, knick: [.06, 8] }, schwanz: { breite: 8 }, ton: .3, gross: 1.12, hals: .90, kehle: .03, iris: "#a8702c", ring: "#2a1c12", pupille: .46, wulst: 1, lid: .46, neig: -.28, braue: "#2e1f14", decken: { farben: ["#5a402b", "#7a583a"], saum: "#a07c52", breit: .22 }, wesen: { vform: .14, gleiten: .6, gewichte: { kopfwippen: 0, schreiten: .2, picken: 0 } },
  kopfkleid(p) { const g = weich(.25, -.15, p.kx + (p.w - .5) * .3 - p.ky * .25); return { c: M(M("#5e412a", "#74523a", p.w), M("#c08a48", "#d6a362", p.w), g), muster: g > .5 && p.w > .4 ? ["#7a5028", 1, .12] : null, b: .28, l: 1 + .3 * g }; },
  unten(p) { return { c: M("#5f432d", "#76563a", p.w), saum: ["#96704a", .14], b: .42 }; },
  oben(p) { const g = weich(.62, .74, p.s + (p.w - .5) * .1); return { c: M(M("#5a402b", "#725338", p.w), M("#b8843f", "#cf9c5a", p.w), g), saum: g < .5 ? ["#96724c", .18] : null, muster: g > .5 ? ["#7a5028", 1, .12] : null, b: .34, l: 1 + .3 * g }; } }); };
