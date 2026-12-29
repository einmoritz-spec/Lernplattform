"use strict";
const { eule } = require("./_greife-eulen.js");
/* Strenge weiße Brauen, die waren im Schleier kaum zu sehen */
module.exports = (alt, kleid, H) => eule(alt, H, { wesen: { gewichte: { kopfwippen: 4, schlafen: .8 } }, oben: .47, neig: .34, vor: .22, farbe(p, c, H) {
  if (p.s > .78 && p.kx > .25) { const z = Math.abs(p.kz), b = H.linie([[.06, -.02], [.14, .28], [.32, .47], [.62, .46]], z, p.ky, .085, .5); if (b > .5) return { c: "#ece8dc", b: .2, l: .9, heb: .04 }; }
  return c; } });
