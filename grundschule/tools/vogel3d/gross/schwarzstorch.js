/* Unter dem Flügel dunkel, sonst blitzt der weiße Bauch durch die Schwingen */
const G = require("./_moewen-schreitvoegel.js");
module.exports = alt => G.flacher(alt, 14, { ...G.storch(), farbe: G.weiss(G.unterlegt(alt, alt.fluegel, "#1a2120", .1), true), schwanz: G.kurzschwanz(alt, .74) });
