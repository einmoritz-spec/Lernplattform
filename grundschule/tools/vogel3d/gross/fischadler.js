"use strict";
const { greif, klemm } = require("./_greife-eulen.js");
/* Fischadler: oben dunkelbraun, unten weiß, dunkles Band durch das gelbe Auge bis in den Nacken, geflecktes Brustband, kleine Haube im Nacken. Flügel im Bug gewinkelt */
module.exports = (alt, kleid, H) => { const { M, linie, weich } = H; return greif(alt, H, { neigung: 9, fuss: 1.2, typ: "fischadler", spreite: { knick: [.16, 18] }, ton: .4, hals: .86, iris: "#f2c92e", pupille: .44, decken: { farben: ["#4d3a2e", "#665040"], saum: "#9c8268", breit: .18 }, wesen: { vform: .1, gleiten: .45, gewichte: { schreiten: .1, picken: 0 } },
  kopfkleid(p) { const { kx, ky, w } = p; if (linie([[1.3, .0], [.62, .16], [-.2, .06], [-.9, -.35], [-1.6, -1.2]], kx, ky + (w - .5) * .10, .24, .6) > .5) return { c: M("#4a382c", "#5c473a", w), b: .32 }; if (ky > .62 && w > .55) return { c: "#8a7260", b: .3 }; return { c: M("#f6f2e8", "#e8e2d5", w), b: .34 }; },
  unten(p) { const t = p.s > .56 && p.s < .74 ? weich(.56, .62, p.s) * weich(.76, .70, p.s) : 0; return p.w < t * .55 ? { c: M("#a5825f", "#b8966f", p.w * 2), muster: ["#5f4634", 1, .28], b: .38 } : { c: M("#f6f2e8", "#e9e3d6", p.w), b: .42 }; },
  oben(p) { return { c: M("#4d3a2e", "#614b3c", p.w), saum: ["#94795f", .16] }; } }); };
