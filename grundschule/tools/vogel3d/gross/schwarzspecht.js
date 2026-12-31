const { specht, farbe } = require("./_sth");
/* Hals schmaler als beim Buntspecht, der Kopf setzt sich ab */
const hals = S => ({ ...S, kette: S.kette.map(([x, y, r, z], i) => [x, y, r * ([1, 1, 1, 1, .86, .72, .84][i] ?? 1), z]) });
/* Männchen: rote Kappe vom Schnabel bis in den Nacken */
module.exports = (alt, kleid, X) => ({ ...hals(specht(alt)), ...(kleid === "w" ? {} : { farbe: farbe(alt, p => p.s > .55 && p.ky > .38 && p.kx > -1.9 ? { c: X.M("#a62b26", "#b8352d", p.w), b: .34 } : null) }) });
