/* Reinweiß, Flügel und Rumpf im selben Ton */
const G = require("./_moewen-schreitvoegel.js");
module.exports = alt => ({ ...G.reiher(), farbe: G.weiss(alt.farbe, true), auge: { r: .25 }, schwanz: G.kurzschwanz(alt) });
