"use strict";
const { greif, klemm } = require("./_greife-eulen.js");
/* Mäusebussard: gedrungen, rundlicher Kopf, warm braun mit hellen Federsäumen, helles Brustband, Bauch gebändert. Segelt im flachen V, wippt nicht */
module.exports = (alt, kleid, H) => { const { M } = H; return greif(alt, H, { breit: 1.07, spreite: { tief: 1.12, knick: [.05, 8] }, ton: .35, gross: 1.12, hals: .92, iris: "#7a4a24", pupille: .5, wulst: .7, braue: "#3f2a1c", decken: { farben: ["#5f442f", "#7d5c40"], saum: "#b0906a" }, wesen: { vform: .18, gewichte: { kopfwippen: 0, schreiten: .3, picken: 0 } },
  unten(p) { const h = p.y + (p.r - .5) * 6 + (p.w - .5) * 2.4; if (h > 26.5) return { c: M("#6b4c35", "#876347", p.w), muster: ["#4a3323", 1, .22], saum: ["#c4a47c", .16], b: .4 }; if (h > 20.5) return { c: M("#ead9b8", "#d6bd94", p.w), muster: p.w > .5 ? ["#7d583a", 4, .22] : null, b: .42 }; return { c: M("#dcc6a0", "#c4a478", p.w), muster: ["#7a553a", 2, 2.2], b: .42 }; },
  oben(p) { return { c: M("#5f442f", "#7d5c40", p.w), saum: ["#a88762", .18], b: .4 }; } }); };
