const E = require("./_enten-gaense.js");
/* Bauch auf den Fotos fast einfarbig hell, die kräftigen Säume machten ihn scheckig */
module.exports = (alt, kleid, X) => ({ ...E.gans(alt), farbe(p) { const c = alt.farbe.call(this, p); return p.s < .6 && p.v < .2 && p.x > -10 && p.y < 23 ? { c: X.M("#b3aa9e", "#a89e92", p.w), saum: ["#c4bcb0", .08], b: .5 } : c; } });
