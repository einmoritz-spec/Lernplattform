const G = require("./_gaense-taucher.js");
/* hoher Scheitel, dünner Hals, runder Rücken; goldener Federfächer hinter dem Auge */
module.exports = (alt, kleid, X) => ({
  kette: [[-7.4, 3.3, 2.0, 1.2], [-5.7, 3.5, 3.6, 1.28], [-2.1, 3.1, 5.1, 1.28], [1.8, 2.4, 4.7, 1.22], [4.6, 3.4, 3.1, 1.12], [5.8, 6.6, 1.6, 1.02], [5.8, 9.5, 1.18, 1], [6.3, 11.9, 1.3, .97], [7.4, 12.9, 1.65, .92]],
  plus: [[8.5, 12.7, 0, 1.08, .86, .82, .9], [7.45, 14.05, 0, .95, .76, .8, .9], ...G.mulde(5, -1.8, 5.8, 0)],
  /* Spitze leicht aufgeworfen */
  schnabel: { ...alt.schnabel, winkel: -3, form: alt.schnabel.form.map(([t, a, b, c, d]) => [t, a * 1.1 + t * t * .16, b * 1.1 + t * t * .16, c * 1.1, d + t * t * .16]) },
  fluegel: { schulter: [3.4, 4.9], spitze: [-7.2, 5.6], hoehe: 4.4, flanke: .34, schulterfedern: 1.3, schirm: .84, ende: .18 },
  farbe(p) { p = G.gerade(p, this.kette); const o = alt.farbe.call(this, p), { kx, ky, s, w } = p; /* unter der Wasserlinie weißer Bauch, nur im Flug zu sehen */ if (s < .5 && p.y < -.7 + w * .5) return { c: X.M("#e6e3dd", "#d8d4cd", w), l: 1.1, b: .3 }; if (kleid) return o;
    if (s > .72) { const u = -kx + .28; return /* Fächer feiner Strähnen, im Nacken offen */ u > 0 && u < 1.35 && Math.abs(p.kz) > .3 && Math.abs(ky - .12 + u * .36) < .08 + u * .36 && w < .92 - u * .32 ? { c: X.M("#d9a63c", "#b07a2a", u * .4 + w * .3), l: 1.9, b: .16, heb: .12 } : { c: X.M("#17171a", "#242428", w), glanz: .3 }; }
    return s < .5 && p.x < 5 && p.v < .45 ? { ...o, c: X.M("#6f3a24", "#96583a", w) } : o; },
  schwinge: G.rueckenfluegel(alt, X, "#322d2b", "#3d3835", "#544c47"),
  d3: { lappen: 1, schlag: 7.6, wesen: { schlank: .58, gewichte: G.TAUCHER } } });
