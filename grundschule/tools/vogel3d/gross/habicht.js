"use strict";
const { greif, klemm } = require("./_greife-eulen.js");
/* Habicht: bussardgroß und kräftig, dunkle Kappe mit weißem Überaugenstreif, orange Augen, Unterseite fein gebändert, starke gelbe Füße */
module.exports = (alt, kleid, H) => { const { M, linie } = H; return greif(alt, H, { neigung: 7, fuss: 1, typ: "griff", gross: .9, breit: 1.10, spreite: { tief: 1.05, knick: [.06, 10] }, ton: .4, hals: .90, iris: "#ea7a22", pupille: .40, lid: .52, neig: -.26, decken: { farben: ["#5a6570", "#6e7a85"], saum: "#8d9aa5", breit: .14 }, wesen: { gleiten: .45, vform: .08, gewichte: { kopfwippen: .6, schreiten: .1, picken: 0 } },
  kopfkleid(p) { const { kx, ky, w } = p; if (kx < .86 && linie([[.80, .40], [.3, .50], [-.5, .42], [-1.15, .14]], kx, ky, .12, .7) > .45 + (w - .5) * .3) return { c: "#f3f0e8", b: .3, l: .8 }; if (ky > -.30 + .12 * kx + (w - .5) * .1) return { c: M("#3d464f", "#4d5761", w), b: .34 }; return { c: M("#f0ede5", "#e2ded4", w), muster: w > .5 ? ["#8b8d92", 1, .08] : null, b: .34 }; },
  oben(p) { return p.s < .74 || p.kx < -.6 ? { c: M("#5a6570", "#6b7782", p.w), saum: ["#84919c", .16] } : null; },
  unten(p) { return p.s < .2 ? { c: "#f6f3ec" } : { c: M("#f2efe7", "#e6e2d8", p.w), muster: ["#7a7f87", 2, 2.6], b: .50, l: .85 }; } }); };
