"use strict";
const { greif, klemm } = require("./_greife-eulen.js");
/* Rotmilan: schlank, hellgrauer Kopf fein gestrichelt, leuchtend rostroter Körper und Gabelschwanz, helles Deckenfeld. Segelt fast ohne Schlag, Schwanz steuert */
module.exports = (alt, kleid, H) => { const { M } = H; return greif(alt, H, { neigung: 14, fuss: 1.8, typ: "milan", spreite: { tief: 1.04, knick: [.12, 16] }, ton: .25, lidfarbe: "#a79d8c", bein: { hoseFarbe: q => ({ c: M("#a86d45", "#96603d", q), muster: ["#5a3b29", 1, .12] }) }, hals: .86, iris: "#e6cf86", ring: "#463c29", pupille: .42, wesen: { vform: .06, gewichte: { kopfwippen: 0, schreiten: .2, picken: 0 } },
  kopfkleid(p) { return { c: M("#d8d2c6", "#bdb5a6", p.w), muster: p.w > .35 ? ["#6b6055", 1, .10] : null, b: .32, l: 1.05 }; },
  unten(p) { return p.s > .64 ? { c: M("#a57d5a", "#bf9670", p.w), muster: ["#684b35", 1, .16], b: .34 } : { c: M("#9a5f3c", "#b1764d", p.w), muster: p.w > .3 ? ["#5a3b29", 1, .12] : null, b: .36 }; },
  oben(p) { return p.s < .22 ? { c: "#b67c52", muster: ["#744b34", 1, .14] } : { c: M("#684f3e", "#886449", p.w), saum: ["#c59b6d", .22] }; },
  schwinge(g, i, n, s, f) { if (s === "u") return; const z = (i * 7 % 5) / 5; if (g === "ST") return { c: M("#b67a52", "#a46a46", z), saum: ["#ce976c", .10] }; if (g === "MD" || g === "KD") return { c: M("#b08058", "#c99a6c", z), muster: ["#564130", 1, .20], saum: ["#e0b88c", .2] }; if (g === "SF") return { c: M("#684f3e", "#836248", z), saum: ["#c59b6d", .22] }; if (g === "GD" || g === "TF") return { c: M("#5e4334", "#70503c", z), saum: ["#b98a62", .16] }; } }); };
