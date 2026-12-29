"use strict";
const { eule, ohren, klemm } = require("./_greife-eulen.js");
/* Uhu: Brust rostgelb mit einzelnen breiten Tropfenstrichen statt schwarzem Band, Kehle klein, lange Federohren schräg nach außen, orange Augen weit offen */
module.exports = (alt, kleid, H) => ({ ...eule(alt, H, { wesen: { gewichte: { kopfwippen: .2, rufen: 1.6, blinzeln: 4 } }, oben: .54, neig: .30, gross: 1.0, vor: .22, matt: .6, hell: "#b8976c", auge: { farbe: "#ee7f12" }, farbe(p, c, H) {
  const unten = p.s > .02 && p.v < .3 && !(p.s > .74 && p.kx > .1 && p.ky > -.78);
  if (p.s > .80 && p.kx > .3 && H.linie([[.08, .26], [.22, .40], [.46, .56], [.66, .60]], Math.abs(p.kz), p.ky, .09, .5) > .5) return { c: "#2e2015", b: .2, l: .9, heb: .05 };
  if (!unten || p.s > .74 && p.kx <= .1) return c;
  if (p.s > .70 && p.ky < -.66 && p.ky > -.92 && p.kx > .45) return { c: "#ddd4c2", b: .34 };
  const oben = klemm((p.y - this.kette[2][1]) / (this.kette[4][1] - this.kette[2][1])), strich = p.w > .62 - oben * .22 ? .12 + .12 * oben : .05;
  return { c: H.M(H.M("#b08653", "#c49c66", p.w), "#d3b88c", (1 - oben) * .5), muster: ["#3a281a", 1, strich], b: .40, l: 1.05 };
} }), zusatz: ohren(H, 9.6, 2.3, ["#1f1610", "#8a6a45"], { seit: .85, hoch: .62, weit: .58 }) });
