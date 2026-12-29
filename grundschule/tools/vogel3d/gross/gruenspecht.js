const { specht, farbe, gruenFluegel } = require("./_sth");
module.exports = (alt, kleid, X) => ({ ...specht(alt), farbe: farbe(alt, p => p.s > .55 && p.ky > .34 && p.kx > -1.9 && p.kz < .85 ? { c: X.M("#9d2f2a", "#ad3a32", p.w), b: .34 } : p.s > .55 && Math.hypot((p.kx - .62) / .66, (p.ky - .06) / .40) < 1 ? { c: "#1d1c1d", b: .3 } : null), schwinge: gruenFluegel(alt, X) });
