/* Größte Möwe: dicker Hals, wuchtiger Kopf und Schnabel, fast schwarzer Mantel */
const G = require("./_moewen-schreitvoegel.js"), b = G.grossmoewe(["#303338", "#3b3f44"], { flach: 1, hals: 1.2, kopf: 1.1 });
module.exports = (alt, kleid, X) => ({ ...b(alt, kleid, X), d3: { ...b(alt, kleid, X).d3, gleiten: .45 }, schnabel: G.schnabel(alt, 1.04, 1.22) });
