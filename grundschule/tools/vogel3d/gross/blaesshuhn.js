const G = require("./_gaense-taucher.js");
/* rund und rußschwarz, Rücken hoch, Heck läuft flach aus; weiße Blesse. Nickt beim Schwimmen, taucht kurz */
module.exports = (alt, kleid, X) => ({
  kette: [[-13.4, 4.9, 1.2, 1.2], [-10.0, 4.9, 3.4, 1.26], [-3.8, 4.0, 5.8, 1.26], [2.6, 3.1, 5.7, 1.2], [7.6, 3.8, 4.0, 1.08], [9.8, 6.8, 2.7, 1], [10.2, 9.2, 2.05, 1], [10.7, 11.1, 2.1, .95], [11.7, 12.0, 2.3, .88]],
  plus: [[13.0, 11.7, 0, 1.6, 1.5, 1.3, 1.2], [11.2, 10.6, .5, 1.8, 1.5, 1.2, 1.2], ...G.mulde(5.7, -3, 6.4)],
  /* Stirnschild als Teil des Schnabels: glatt und auch von der Seite zu sehen */
  schnabel: { ...alt.schnabel, ort: [.66, .04], laenge: 4.2, form: [[0, 1.5, -.80, .85, -.22], [.14, 2.0, -.82, .86, -.23], [.26, 1.85, -.80, .78, -.24], [.40, 1.3, -.72, .64, -.24], [.58, .82, -.62, .48, -.22], [.8, .34, -.42, .30, -.18], [.94, .04, -.28, .15, -.16], [1, -.14, -.20, .04, -.18]], farbe: () => "#efebe0" },
  fluegel: { schulter: [7, 5.8], spitze: [-16.6, 6.6], hoehe: 7.4, flanke: .22, schulterfedern: 1.25, schirm: .82, ende: .15, bogen: .05 },
  schwanz: { ort: [-13.2, 5.2], laengen: [5.4, 5.3, 5, 4.4, 3.6], breite: 1.9, ruhe: 16, winkel: 8, dach: .5 },
  farbe(p) { p = G.gerade(p, this.kette); const { kx, ky, kz, s, w } = p; if (s > .74) return kx > .95 && ky > -.4 && ky < .95 && Math.abs(kz) < .3 ? { c: "#f4f1ea", kahl: true, glanz: .2 } : { c: X.M("#131417", "#1c1e21", w), glanz: .35, heb: 0, l: kx > -.2 && ky > -.2 ? .6 : 1 };
    return s > .58 ? { c: X.M("#18191c", "#232528", w), glanz: .2 } : { c: X.M("#2a2b2d", "#353639", w), saum: ["#434548", .08], b: .46 }; },
  schwinge(g, i, n, seite) { if (seite === "u") return alt.schwinge(g, i, n, seite); return g === "AS" ? { c: t => t > .95 ? "#eceae4" : "#2b2b2e", saum: ["#3d3f42", .1] } : g === "HS" || g === "ST" ? { c: "#1f2022", saum: ["#35373a", .1] } : { c: X.M("#2c2b2c", "#363536", i % 3 / 2), saum: ["#4a4a4c", .16] }; },
  d3: { lappen: 1, schlag: 5.6, wesen: { kopfruck: .2, gewichte: { tauchen: 2.5, gruendeln: .6, picken: 2.5, schwimmen: 5, schwanzwackeln: .4, rufen: 1 } } } });
