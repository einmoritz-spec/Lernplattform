/* Unter dem Flügel dunkel, sonst blitzt der weiße Bauch durch die Schwingen */
const G = require("./_moewen-schreitvoegel.js");
module.exports = alt => G.flacher(alt, 14, { ...G.storch(), farbe: G.weiss(G.unterlegt({ farbe(p) { return p.s < .56 && p.v > -.32 ? { c: "#1a2120", b: .3, l: .9 } : alt.farbe.call(this, p); } }, alt.fluegel, "#1a2120", .1), true), schwanz: G.kurzschwanz(alt, .74) });
