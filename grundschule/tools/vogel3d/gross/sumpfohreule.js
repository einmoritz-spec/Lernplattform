"use strict";
const { eule, klemm } = require("./_greife-eulen.js");
/* Sumpfohreule: Brust dicht gestrichelt, Bauch heller mit feinen Strichen, kein geschlossenes Band; jagt am Tag in niedrigem Gaukelflug, Flügel leicht angehoben */
module.exports = (alt, kleid, H) => { const o = eule(alt, H, { oben: .56, neig: .18, gross: 1.0, vor: .22, farbe(p, c, H) {
  if (!(p.v < .3 && (p.s <= .74 || p.ky < -.85))) return c;
  const oben = klemm((p.y - this.kette[2][1]) / (this.kette[4][1] - this.kette[2][1]));
  return { c: H.M("#dcc89f", "#e9dcc0", p.w), muster: ["#4a3526", 1, p.w > .7 - oben * .35 ? .09 + .11 * oben : .04], b: .42, l: 1.05 };
} }); return { ...o, d3: { ...o.d3, gleiten: .4, wesen: { vform: .28, gewichte: { kopfwippen: .6, schlafen: .8 } } } }; };
