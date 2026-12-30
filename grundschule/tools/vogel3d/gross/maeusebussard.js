"use strict";
const { greif, klemm } = require("./_greife-eulen.js");
/* Mäusebussard: gedrungen, rundlicher Kopf, warm braun mit hellen Federsäumen, helles Brustband, Bauch gebändert. Segelt im flachen V, wippt nicht */
module.exports = (alt, kleid, H) => { const { M } = H; return greif(alt, H, { neigung: 15, fuss: 2.2, typ: "bussard", breit: 1.07, spreite: { tief: 1.12, knick: [.05, 8] }, ton: .35, hals: .92, iris: "#7a4a24", pupille: .5, braue: "#3f2a1c", decken: { farben: ["#523a28", "#6d4f38"], saum: "#b0906a" }, wesen: { vform: .18, gewichte: { kopfwippen: 0, schreiten: .3, picken: 0 } },
  unten(p) { const h = p.y + (p.r - .5) * 6 + (p.w - .5) * 2.4; if (h > 26.5) return { c: M("#5b4230", "#73543c", p.w), muster: ["#4a3323", 1, .22], saum: ["#c4a47c", .16], b: .4 }; if (h > 20.5) return { c: M(M("#e6d5b4", "#cdb48c", p.w), "#7a5a40", p.r > .55 ? .75 : 0), muster: p.w > .35 ? ["#644730", 4, .24] : null, b: .42 }; return { c: M("#d6c19c", "#b7986f", p.w), muster: ["#644730", 2, 2.6], b: .42 }; },
  oben(p) { return { c: M("#523a28", "#6d4f38", p.w), saum: ["#a08060", .18], b: .4 }; } }); };
