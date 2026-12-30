/* Kurze Beine, schlank, lange spitze Flügel über dem Gabelschwanz: siehe _moewen-schreitvoegel.js */
const G = require("./_moewen-schreitvoegel.js");
/* schlägt deutlich schneller als die größeren Arten */
module.exports = (alt, kleid, X) => { const g = G.seeschwalbe(alt, kleid, X, { mantel: ["#a3abb1", "#aeb5ba"] }); return { ...g, schnabel: G.schnabel(alt, 1, 0.8), d3: { ...g.d3, wesen: { ...g.d3.wesen, schlag: 4.6 } } }; };
