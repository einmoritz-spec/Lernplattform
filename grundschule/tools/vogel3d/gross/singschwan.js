const E = require("./_enten-gaense.js");
/* Flügel flach an den Körper, sonst stehen weiße Zacken über dem Rücken; gründeln ja, tauchen nein */
module.exports = alt => ({ fluegel: E.fluegel(alt, { hoch: .84, spitze: .30, schulter: .08, sf: .8 }), schwinge: E.ruecken(alt), schwanz: E.schwanz(alt, .85, 1.1), d3: { wesen: { gewichte: { tauchen: 0 } } } });
