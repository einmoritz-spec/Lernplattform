const G = require("./_gaense-taucher.js");
/* hoher Scheitel, dünner Hals, runder Rücken; goldener Federfächer hinter dem Auge */
module.exports = (alt, kleid, X) => ({
  kette: [[-8.8, 4.0, 1.9, 1.2], [-6.7, 3.6, 3.8, 1.26], [-2.4, 2.8, 5.0, 1.26], [1.9, 2.3, 4.8, 1.22], [4.9, 3.3, 3.4, 1.12], [6.4, 7.0, 1.95, 1.02], [6.4, 10.4, 1.52, 1], [6.7, 13.0, 1.62, .97], [7.7, 14.0, 1.95, .92]],
  plus: [[9.0, 13.8, 0, 1.25, 1.0, .95, 1], [7.0, 15.4, 0, 1.4, 1.0, 1.0, 1], ...G.mulde(5, -2.0, 5.4, 0)],
  fluegel: { schulter: [3.9, 4.8], spitze: [-9.2, 6.0], hoehe: 5.2, flanke: .3, schulterfedern: 1.3, schirm: .84, ende: .2 },
  farbe(p) { p = G.gerade(p, this.kette); const o = alt.farbe.call(this, p), { kx, ky, s, w } = p; if (kleid) return o;
    if (s > .72) { const u = -kx + .28; return u > 0 && u < 1.75 && Math.abs(ky - .16 + u * .34) < .10 + u * .34 ? { c: X.M("#d9a63c", "#b07a2a", u * .4 + w * .3), l: 1.9, b: .16, heb: .12 } : { c: X.M("#17171a", "#242428", w), glanz: .3 }; }
    return s < .5 && p.x < 5 && p.v < .45 ? { ...o, c: X.M("#6f3a24", "#96583a", w) } : o; },
  schwinge: G.rueckenfluegel(alt, X, "#322d2b", "#3d3835", "#544c47"),
  d3: { lappen: 1, wesen: { gewichte: G.TAUCHER } } });
