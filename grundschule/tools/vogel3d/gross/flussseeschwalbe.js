/* Kurze Beine, schlank, lange spitze Flügel über dem Gabelschwanz: siehe _moewen-schreitvoegel.js */
const G = require("./_moewen-schreitvoegel.js");
module.exports = (alt, kleid, X) => ({ ...G.seeschwalbe(alt, kleid, X, { mantel: ["#a3abb1", "#aeb5ba"] }), schnabel: G.schnabel(alt, 1.17, 1) });
