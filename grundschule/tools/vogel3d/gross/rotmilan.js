"use strict";
const { greif } = require("./_greife-eulen.js");
/* Leuchtend rostrot statt dunkelbraun. Segelt fast ohne Schlag, Flügel flach, Schwanz steuert */
module.exports = (alt, kleid, H) => greif(alt, H, { ton: .12, iris: "#e0c46a", oben: .56, braue: false, wesen: { vform: .06, gewichte: { kopfwippen: 0 } }, farbe(p, c, H) { return p.s <= .72 && p.v <= .3 ? { ...c, c: typeof c.c === "string" ? H.M(c.c, "#c96c30", .55) : c.c } : c; }, schwinge(g, i, n, s, f, H) { const x = f.c ? f : { c: f }; return /^(ST|SF|KD|MD)$/.test(g) && typeof x.c === "string" ? { ...x, c: H.M(x.c, "#bd6230", .5) } : f; } });
