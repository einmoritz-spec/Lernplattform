"use strict";
const { greif, klemm } = require("./_greife-eulen.js");
/* Schwarzmilan: graubraun, Kopf heller mit dunkler Augenmaske, Schwanz flach gegabelt. Segelflug mit flachen, eher hängenden Händen */
module.exports = (alt, kleid, H) => { const { M } = H; return greif(alt, H, { neigung: 16, fuss: 2, typ: "milan", spreite: { tief: 1.04, knick: [.10, 14] }, ton: .3, hals: .86, iris: "#8d6a45", pupille: .5, decken: { farben: ["#5e4636", "#7a5c46"], saum: "#a5835f" }, wesen: { vform: .04, gewichte: { kopfwippen: 0, schreiten: .2, picken: 0 } },
  kopfkleid(p) { const m = H.oval(.30, .02, .85, .40, p.kx, p.ky + (p.w - .5) * .1); return { c: M(M("#a59786", "#8c7d6c", p.w), "#5a4a3e", m), muster: m < .5 && p.w > .3 ? ["#54443a", 1, .13] : null, b: .33 }; },
  unten(p) { return { c: M("#7a5a42", "#8f6a4c", p.w), muster: p.w > .3 ? ["#3f2c20", 1, .14] : null, b: .36 }; },
  oben(p) { return { c: M("#5a4232", "#705441", p.w), saum: ["#967556", .18] }; } }); };
