const G = require("./_gaense-taucher.js");
/* kleiner Federball: runder Rücken, kurzer schlanker Hals, flauschiges helles Heck */
module.exports = (alt, kleid, X) => ({
  kette: [[-7.0, 3.2, 1.7, 1.2], [-5.3, 3.0, 3.2, 1.26], [-2.0, 2.4, 4.3, 1.26], [1.6, 2.0, 4.1, 1.22], [4.1, 2.9, 2.9, 1.12], [5.2, 5.4, 1.85, 1.03], [5.3, 7.3, 1.5, 1], [5.7, 8.8, 1.5, .97], [6.6, 9.6, 1.72, .95]],
  plus: [[7.6, 9.5, 0, 1.05, .92, .85, .9], [6.2, 8.8, .4, 1.2, .95, .95, .9], ...G.mulde(4.3, -1.8, 4.6, 0)],
  fluegel: { schulter: [3.2, 4.0], spitze: [-7.4, 5.0], hoehe: 4.4, flanke: .3, schulterfedern: 1.3, schirm: .84, ende: .2 },
  farbe(p) { p = G.gerade(p, this.kette); const f = alt.farbe.call(this, p), { kx, ky, s, w } = p;
    if (s > .62 && !kleid) { /* gelber Fleck nur am Schnabelwinkel, Wange kastanienrot */ if (kx > .62 && kx < 1.12 && Math.abs(ky + .36) < .17 && Math.abs(p.kz) > .22) return { c: "#ddd68e", l: .45 }; if (ky > -.02 + .10 * kx || kx > .62 && ky > -.6 || kx < -.62) return { c: X.M("#1d1614", "#2b211c", w), glanz: .3, l: .9 }; return { c: X.M(X.M("#7a2f1a", "#8a3a20", w), "#4a2318", G.auf(-1.4, -3, ky)), glanz: .2 }; }
     return p.x < -2.5 && p.s < .5 ? { ...f, l: Math.min(f.l || 1, 1.5), heb: Math.min(f.heb || 0, .24), b: Math.max(f.b || .4, .28) } : f; },
  schwinge: kleid ? G.rueckenfluegel(alt, X, "#4e4034", "#5c4c3e", "#7a6652") : G.rueckenfluegel(alt, X, "#40332a", "#4c3d32", "#66543f"),
  d3: { lappen: 1, schlag: 9, wesen: { gewichte: G.TAUCHER } } });
