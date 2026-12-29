/* Kurze Beine, schlank, lange spitze Flügel über dem Gabelschwanz: siehe _moewen-schreitvoegel.js */
const G = require("./_moewen-schreitvoegel.js");
module.exports = (alt, kleid, X) => ({ ...G.seeschwalbe(alt, kleid, X, { mantel: ["#a0a8ae", "#abb2b8"] }), schnabel: G.schnabel(alt, 1.12, 1) });
