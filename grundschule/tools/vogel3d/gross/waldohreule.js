"use strict";
const { eule, ohren, klemm } = require("./_greife-eulen.js");
/* Waldohreule: Längsstriche über die ganze Unterseite statt dunklem Band, Ohren lang und steil */
module.exports = (alt, kleid, H) => ({ ...eule(alt, H, { wesen: { gewichte: { kopfwippen: .4, schlafen: 2.6 } }, oben: .56, neig: .18, gross: .98, vor: .22, matt: .45, hell: "#bd9a6a", auge: { farbe: "#ee8415" }, farbe(p, c, H) {
  if (!(p.v < .3 && (p.s <= .74 || p.ky < -.85))) return c;
  return { c: H.M(H.M("#c09a66", "#d3b485", p.w), "#e0cfae", klemm(p.r * 1.6 - .5)), muster: ["#3b2b1e", 1, p.w > .55 ? .17 : .07], b: .42, l: 1.05 };
} }), zusatz: ohren(H, 6.4, 1.35, ["#1d1510", "#a07b4c"], { seit: .30, hinten: -.22, weit: .42, hoch: .66 }) });
