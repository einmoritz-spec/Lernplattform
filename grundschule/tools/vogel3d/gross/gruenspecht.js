const { specht, farbe, gruenFluegel } = require("./_sth");
module.exports = (alt, kleid, X) => ({ ...specht(alt), farbe: farbe(alt, p => p.s > .55 && p.ky > .34 && p.kx > -1.9 && p.kz < .85 ? { c: X.M("#9d2f2a", "#ad3a32", p.w), b: .34 } : null), schwinge: gruenFluegel(alt, X) });
