const G = require("./_gaense-taucher.js");
/* wie der Haubentaucher, aber gedrungener: rostroter Hals, hellgraue Wange, gelber Schnabelgrund */
module.exports = (alt, kleid, X) => ({
  kette: G.duenn(alt.kette, .86).map((p, i) => i === 0 ? [p[0] - .5, p[1] + .5, p[2], p[3]] : i < 3 ? [p[0], p[1] + .4, p[2], p[3]] : p),
  plus: [...alt.plus, ...G.mulde(4.5, -3.3, 4.4, 0)],
  fluegel: { schulter: [5.9, 4.0], spitze: [-14.2, 5.2], hoehe: 5.2, flanke: .3, schulterfedern: 1.3, schirm: .84, ende: .16 },
  farbe(p) { p = G.gerade(p, this.kette); const o = alt.farbe.call(this, p); return !kleid && p.s > .82 && p.ky > -.95 && p.ky <= .16 && p.kx > -1.05 ? { ...o, c: X.M("#aeada9", "#bdbcb8", p.w) } : o; },
  schwinge: G.rueckenfluegel(alt, X, "#3f352f", "#4c413a", "#665a50"),
  d3: { lappen: 1, schlag: 6.6, wesen: { gewichte: G.TAUCHER } } });
