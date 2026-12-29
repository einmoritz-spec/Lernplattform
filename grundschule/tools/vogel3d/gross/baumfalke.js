"use strict";
const { greif, klemm } = require("./_greife-eulen.js");
/* Baumfalke: schlank, sehr lange Flügel, schwarze Haube mit Bartstreif, weiße Wangen, kräftig gestrichelte Brust, rostrote Hosen. Schnell und wendig */
module.exports = (alt, kleid, H) => { const { M, weich } = H; return greif(alt, H, { ton: .45, gross: 1.02, hals: .92, iris: "#20160f", ring: "#c9a83c", pupille: .8, lid: .62, neig: -.10, wulst: .3, decken: { farben: ["#4d555e", "#5e6771"], saum: "#7d8893", breit: .14 }, wesen: { gleiten: .4, vform: .05, gewichte: { kopfwippen: 1.8, schreiten: 0, picken: 0 } },
  unten(p) { if (p.s < .30) return { c: M("#a05c42", "#b46f51", p.w) }; if (p.s > .70) return { c: M("#f4eee0", "#e8dfcc", p.w), b: .36 }; return { c: M("#f0e6d0", "#e4d6ba", p.w), muster: p.w > .34 ? ["#3a322d", 1, .20] : null, b: .36, l: 1.1 }; } }); };
