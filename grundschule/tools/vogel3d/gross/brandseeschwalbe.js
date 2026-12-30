/* Kurze Beine, schlank, lange spitze Flügel über dem Gabelschwanz: siehe _moewen-schreitvoegel.js */
const G = require("./_moewen-schreitvoegel.js");
module.exports = (alt, kleid, X) => ({ ...G.seeschwalbe(alt, kleid, X, { mantel: ["#b0b7bb", "#bac0c4"] }), schnabel: G.schnabel(alt, 1.32, 0.95),
  /* struppiger Schopf am Hinterkopf, liegt im Nacken an */
  zusatz(v) { const k = v.kopf, gr = Math.PI / 180, { V, F } = X; for (let i = 0; i < 9; i++) { const h = -.05 + i * .085, l = 1.5 + (i % 3) * .45, w = (216 - i * 3 + (i % 2) * 7) * gr, d = [Math.cos(w), Math.sin(w)], x = k.x - k.r * (.92 - Math.max(0, h - .2) * .5), y = k.y + k.r * h; for (const s of [1, -1]) v.feder(l, .6, 6, 2, (t, q) => ({ p: [x + d[0] * l * t, y + d[1] * l * t + q * .3 * (1 - .6 * t), (i % 3 - 1) * .45 + s * .03], n: V.norm([0, .3, s]) }), F("#1b1b1e"), {}, 59.999, 1); } } });
