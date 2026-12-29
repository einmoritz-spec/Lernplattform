/* Wie die anderen Möwen; dazu eine Kapuze mit glatter Kante statt herabhängender Fransen */
const G = require("./_moewen-schreitvoegel.js");
module.exports = (alt, kleid, X) => ({ ...G.moewe(alt), ...(kleid ? {} : { farbe(p) { const k = p.s > .74 && alt.kapuze(p.kx, p.ky, p.w); if (k && k !== "#d9d5cd" && p.ky < -.82 - p.kx * .1) return { c: "#e9e8e4", b: .36, l: 1 }; const r = alt.farbe.call(this, p); return k && k !== "#d9d5cd" ? { ...r, l: .7, heb: 0 } : r; } }) });
