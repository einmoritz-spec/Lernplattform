const E = require("./_enten-gaense.js");
/* weißes Kinnband breiter: von der Kehle hoch bis hinters Auge, auf den Fotos das Auffälligste am Kopf */
module.exports = alt => ({ ...E.gans(alt), farbe(p) { const c = alt.farbe.call(this, p); if (p.s <= .84) return c; const u = (p.kx + .08 - p.ky * .22) / .74, v = (p.ky + .45) / 1.12; return u * u + v * v < 1 + (p.r - .5) * .12 && !(p.kx > -.2 && p.ky > .08) ? { c: "#e6e3da", b: .4 } : c; } });
