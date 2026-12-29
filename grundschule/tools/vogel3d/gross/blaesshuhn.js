const G = require("./_gaense-taucher.js");
/* rund und rußschwarz, Rücken hoch, Heck läuft flach aus; weiße Blesse. Nickt beim Schwimmen, taucht kurz */
module.exports = (alt, kleid, X) => ({
  kette: [[-13.8, 4.9, 1.2, 1.2], [-10.2, 4.7, 3.2, 1.26], [-3.8, 3.7, 5.6, 1.26], [2.6, 2.9, 5.6, 1.2], [7.8, 3.8, 4.1, 1.08], [10.2, 7.4, 2.7, 1], [10.5, 10.3, 2.05, 1], [10.9, 12.4, 2.15, .95], [11.9, 13.3, 2.3, .88]],
  plus: [[13.2, 13.0, 0, 1.6, 1.5, 1.3, 1.2], [13.6, 14.1, 0, 1.0, 1.55, .8, .8], [11.4, 11.9, .5, 1.8, 1.5, 1.2, 1.2], ...G.mulde(5.6, -3, 6)],
  fluegel: { schulter: [7, 5.8], spitze: [-16.6, 6.6], hoehe: 7.4, flanke: .22, schulterfedern: 1.25, schirm: .82, ende: .15, bogen: .05 },
  schwanz: { ort: [-13.2, 5.2], laengen: [5.4, 5.3, 5, 4.4, 3.6], breite: 1.9, ruhe: 16, winkel: 8, dach: .5 },
  farbe(p) { p = G.gerade(p, this.kette); const { kx, ky, kz, s, w } = p; if (s > .74) return kx > .52 - ky * .02 && ky > .0 && ky < 1.15 && Math.abs(kz) < .52 && kx + ky * .25 > .86 || kx > 1 && ky > -.4 && Math.abs(kz) < .4 ? { c: "#f4f1ea", kahl: true, glanz: .2 } : { c: X.M("#131417", "#1c1e21", w), glanz: .35, heb: 0, l: kx > .1 && ky > .2 ? .4 : 1 };
    return s > .58 ? { c: X.M("#18191c", "#232528", w), glanz: .2 } : { c: X.M("#2a2b2d", "#353639", w), saum: ["#434548", .08], b: .46 }; },
  schwinge(g, i, n, seite) { if (seite === "u") return alt.schwinge(g, i, n, seite); return g === "AS" ? { c: t => t > .95 ? "#eceae4" : "#2b2b2e", saum: ["#3d3f42", .1] } : g === "HS" || g === "ST" ? { c: "#1f2022", saum: ["#35373a", .1] } : { c: X.M("#2c2b2c", "#363536", i % 3 / 2), saum: ["#4a4a4c", .16] }; },
  d3: { lappen: 1, wesen: { kopfruck: .2, gewichte: { tauchen: 2.5, gruendeln: .6, picken: 2.5, schwimmen: 5, schwanzwackeln: .4, rufen: 1 } } } });
