/* Schleppe und Zeichnung stimmen; Armschwingen heller, damit kein dunkler Keil im grauen Flügel steht. Schlägt mehr, als er segelt, und fliegt gestreckt */
const G = require("./_moewen-schreitvoegel.js");
module.exports = alt => ({ farbe: G.unterlegt(alt, alt.fluegel, "#878c90", .15),
  schwinge(g, i, n, seite) { if (seite !== "u" && g === "AS") return { c: "#565b60", saum: ["#6d7277", .05] }; return alt.schwinge(g, i, n, seite); },
  d3: { wesen: { gewichte: { schreiten: 4.5, picken: 3, lauern: 0, rufen: 1.2 }, schrittdauer: .45, ruf: 4, schnabelruf: .5, gleiten: .3, schlag: 2.2, vform: .08 } } });
