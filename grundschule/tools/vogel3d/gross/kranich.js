/* Schleppe und Zeichnung stimmen; Armschwingen laufen weich ins Dunkle, damit kein Keil im grauen Flügel steht. Schlägt mehr, als er segelt, und fliegt gestreckt */
const G = require("./_moewen-schreitvoegel.js");
module.exports = alt => G.flacher(alt, 7, { farbe: G.weiss(G.unterlegt(alt, alt.fluegel, "#878c90", .15), true),
  schwinge(g, i, n, seite) { if (seite !== "u" && g === "HD") return { c: i % 2 ? "#878c90" : "#8b9093", saum: ["#979c9f", .05] }; if (seite !== "u" && g === "AS") return { c: t => { const k = Math.max(0, Math.min(1, (t - .48) / .24)); return [139 - 95 * k, 144 - 96 * k, 147 - 94 * k].map(x => x / 255); }, saum: ["#7d8287", .04] }; if (seite !== "u" && g === "HS") return { c: t => t < .36 ? "#8b9093" : "#212328", glanz: .3 }; return alt.schwinge(g, i, n, seite); },
  d3: { bau: "steher", wesen: { gewichte: { schreiten: 4.5, picken: 3, lauern: 0, rufen: 1.2 }, schrittdauer: .45, ruf: 4, schnabelruf: .5, gleiten: .3, schlag: 2.2, vform: .08 } } });
