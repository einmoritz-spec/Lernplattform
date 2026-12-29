"use strict";
const { greif, klemm } = require("./_greife-eulen.js");
/* Wanderfalke: kompakt und breitschultrig, schwarze Haube mit breitem Bartstreif, weiße Wange und Brust, Bauch fein gebändert. Flache, harte Schläge */
module.exports = (alt, kleid, H) => { const { M, weich } = H; return greif(alt, H, { breit: 1.08, spreite: { knick: [.10, 20] }, ton: .45, gross: 1.0, hals: .96, schultern: 1.14, iris: "#22130b", ring: "#d0ac38", pupille: .8, lid: .60, neig: -.14, wulst: 0.26, decken: { farben: ["#5a6570", "#6f7b86"], saum: "#93a0ab", breit: .18 }, wesen: { gleiten: .4, vform: .06, gewichte: { kopfwippen: 1.8, schreiten: 0, picken: 0 } },
  unten(p) { const t = weich(.56, .46, p.s + (p.w - .5) * .12); return p.s > .70 ? { c: M("#f6f0e3", "#ece4d4", p.w), b: .36 } : t > .5 ? { c: M("#efeae0", "#e2dcd0", p.w), muster: ["#5a5f66", 2, 2], b: .42 } : { c: M("#f3ead8", "#ebdfc9", p.w), muster: p.w > .84 ? ["#6b6561", 4, .10] : null, b: .38 }; } }); };
