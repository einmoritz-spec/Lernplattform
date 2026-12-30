const G = require("./_gaense-taucher.js");
/* schlanker Hals auf flachem, tief liegendem Körper; Schwimmlappen, taucht, gründelt nie; Balz mit Kopfschütteln */
module.exports = (alt, kleid, X) => ({
  kette: [[-15.8, 3.1, 1.3, 1.3], [-11.6, 3.0, 3.2, 1.36], [-4.4, 2.4, 4.9, 1.34], [2.8, 1.9, 4.8, 1.26], [8.2, 2.8, 3.5, 1.12], [10.8, 7.0, 2.05, 1], [10.1, 12.6, 1.5, 1], [9.7, 18.2, 1.68, .95], [10.6, 20.4, 1.95, .86]],
  plus: [...alt.plus, ...G.mulde(4.9, -3.6, 4.6, 0)],
  fluegel: { schulter: [6.4, 4.4], spitze: [-15.4, 5.6], hoehe: 5.6, flanke: .3, bogen: .04, schulterfedern: 1.3, schirm: .84, ende: .16 },
  farbe(p) { p = G.gerade(p, this.kette); const o = alt.farbe.call(this, p), { x, y, w, v } = p; if (p.s > .54 || x > 5.6 || y < .2) return o;
    return y > 3.6 + w * .6 || v > .45 ? { c: X.M("#4c4037", "#5c4e43", w), saum: ["#75665a", .12] } : { c: X.M(kleid ? "#8b7d72" : "#7d6452", kleid ? "#a89b8f" : "#9a7c64", w), saum: ["#b39c86", .10], l: 1.2 }; },
  schwinge: G.rueckenfluegel(alt, X, "#53463c", "#605247", "#7d6d60"),
  d3: { lappen: 1, schlag: 6.2, wesen: { gewichte: { ...G.TAUCHER, balz: 1.2 } } } });
