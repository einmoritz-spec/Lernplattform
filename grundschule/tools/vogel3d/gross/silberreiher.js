/* Reinweiß, Flügel und Rumpf im selben Ton */
const G = require("./_moewen-schreitvoegel.js");
module.exports = alt => G.flacher(alt, 13, { ...G.reiher(alt), farbe: G.weiss(alt.farbe, true), auge: { r: .25 }, schwanz: G.kurzschwanz(alt) });
