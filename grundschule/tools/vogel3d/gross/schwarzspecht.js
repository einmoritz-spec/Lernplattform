const { specht, farbe } = require("./_sth");
/* Männchen: rote Kappe vom Schnabel bis in den Nacken */
module.exports = (alt, kleid, X) => ({ ...specht(alt), ...(kleid === "w" ? {} : { farbe: farbe(alt, p => p.s > .55 && p.ky > .38 && p.kx > -1.9 ? { c: X.M("#a62b26", "#b8352d", p.w), b: .34 } : null) }) });
