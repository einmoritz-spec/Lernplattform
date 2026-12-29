/* Reinweiß in einem Ton. Läuft im Flachwasser und schwenkt den Löffelschnabel (seihen) */
const G = require("./_moewen-schreitvoegel.js");
module.exports = alt => G.flacher(alt, 14, { farbe: G.weiss(alt.farbe, true), schwinge: (g, i) => ({ c: i % 3 ? "#ebeae6" : "#e6e5e1", saum: ["#d9d8d4", .06] }), schwanz: G.kurzschwanz(alt, .74), d3: { bau: "steher", wesen: { gewichte: { seihen: 5, picken: 1, schreiten: 3.5, lauern: 0, rufen: .2 }, picktempo: 1, schrittdauer: .45, ruf: 2, schlag: 2.4, gleiten: .35 } } });
