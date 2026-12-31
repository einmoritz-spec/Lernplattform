const G = require("./_gaense-taucher.js");
/* kleiner Federball: runder Rücken, kurzer schlanker Hals, flauschiges helles Heck */
module.exports = (alt, kleid, X) => ({
  kette: [[-5.6, 2.6, 1.7, 1.2], [-4.3, 2.8, 3.0, 1.28], [-1.6, 2.6, 4.3, 1.28], [1.4, 2.1, 4.0, 1.22], [3.6, 2.9, 2.7, 1.12], [4.6, 5.2, 1.5, 1.03], [4.7, 7.3, 1.15, 1], [5.2, 8.9, 1.22, .97], [6.1, 9.6, 1.47, .95]],
  plus: [[7.0, 9.45, 0, .92, .8, .74, .8], [5.75, 8.85, .35, .95, .78, .82, .8], ...G.mulde(4.3, -1.4, 4.9, 0)],
  /* kurz, aber an der Wurzel kräftig */
  schnabel: { ...alt.schnabel, form: alt.schnabel.form.map(([t, a, b, c, d]) => [t, a * 1.35, b * (t < .3 && !kleid ? 2 : 1.35), c * (t < .3 ? 1.5 : 1.25), d]), /* gelber Fleck am Schnabelwinkel */ ...(kleid ? {} : { farbe: (t, h) => t > .88 ? "#cfc9b4" : t < .34 && h < .62 ? "#ddd68e" : "#1c1a1a" }) },
  auge: { ...alt.auge, vor: .4 },
  fluegel: { schulter: [2.6, 4.0], spitze: [-5.6, 4.6], hoehe: 3.6, flanke: .34, schulterfedern: 1.3, schirm: .84, ende: .18 },
  farbe(p) { p = G.gerade(p, this.kette); const f = alt.farbe.call(this, p), { kx, ky, s, w } = p; /* unter der Wasserlinie heller Bauch, nur im Flug zu sehen */ if (s < .5 && p.y < -.6 + w * .5) return { c: X.M(kleid ? "#d9cfc0" : "#a89a8a", kleid ? "#e6dfd3" : "#c2b6a8", w), l: 1.1, b: .3 };
    if (s > .62 && !kleid) { if (ky > -.02 + .10 * kx || kx > .62 && ky > -.6 || kx < -.62) return { c: X.M("#1d1614", "#2b211c", w), glanz: .3, l: .9 }; return { c: X.M(X.M("#7a2f1a", "#8a3a20", w), "#4a2318", G.auf(-1.4, -3, ky)), glanz: .2 }; }
     return p.x < -2.5 && p.s < .5 ? { ...f, l: Math.min(f.l || 1, 1.5), heb: Math.min(f.heb || 0, .24), b: Math.max(f.b || .4, .28) } : f; },
  schwinge: kleid ? G.rueckenfluegel(alt, X, "#4e4034", "#5c4c3e", "#7a6652") : G.rueckenfluegel(alt, X, "#40332a", "#4c3d32", "#66543f"),
  d3: { lappen: 1, schlag: 9, wesen: { schlank: .58, gewichte: G.TAUCHER } } });
