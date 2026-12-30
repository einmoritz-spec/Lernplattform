const G = require("./_gaense-taucher.js");
/* brauner Rücken, schieferblauer Leib, weiße Flankenstriche, roter Stirnschild; Schwanz hoch, zuckt ständig, nickt beim Schwimmen */
module.exports = (alt, kleid, X) => ({
  kette: [[-10.6, 5.6, 1.3, 1.15], [-7.7, 4.8, 2.9, 1.2], [-2.7, 3.5, 4.4, 1.2], [2.2, 2.8, 4.4, 1.14], [6.1, 3.6, 3.3, 1.06], [8.2, 6.6, 2.2, 1], [8.7, 9.0, 1.7, 1], [9.1, 10.9, 1.72, .95], [9.9, 11.7, 1.85, .88]],
  plus: [[10.9, 11.6, 0, 1.25, 1.15, 1.0, 1], ...G.mulde(4.4, -2.4, 5.4)],
  /* Stirnschild als Teil des Schnabels */
  schnabel: { ...alt.schnabel, ort: [.66, .04], laenge: 3.6, form: [[0, 1.2, -.62, .66, -.16], [.14, 1.6, -.63, .66, -.17], [.27, 1.5, -.62, .58, -.17], [.41, .98, -.57, .48, -.17], [.6, .60, -.48, .36, -.15], [.83, .25, -.32, .22, -.12], [.95, .02, -.2, .1, -.11], [1, -.10, -.15, .03, -.13]], farbe: t => t > .70 ? "#d8c22e" : "#b3201c" },
  fluegel: { schulter: [5.5, 5.4], spitze: [-12.8, 7.0], hoehe: 5.6, flanke: .2, schulterfedern: 1.25, schirm: .84, ende: .15, bogen: .05 },
  schwanz: { ort: [-10.2, 6.0], winkel: -26, laengen: [6.6, 6.5, 6.1, 5.4, 4.6], breite: 1.7 },
  farbe(p) { p = G.gerade(p, this.kette); const { x, y, s, v, kx, ky, kz, w } = p; if (s > .74) return kx > .95 && ky > -.4 && ky < .9 && Math.abs(kz) < .3 ? { c: "#c4261f", kahl: true, glanz: .4 } : { c: X.M("#1a1c21", "#24272d", w), glanz: .3, heb: 0, l: kx > -.2 && ky > -.2 ? .6 : 1 };
    if (x < -8.2 - (5.4 - y) * .35 + w * .5 && y < 6.9 - (x + 10) * .4 && y > 2.8 && Math.abs(p.z) > .7) return { c: "#f1efe8", l: 1.2 };
    /* drei schräge weiße Striche statt eines Balkens */
    const st = (x + 5.4) / 3.1, k = Math.floor(st), f = st - k; if (k >= 0 && k < 3 && f > .12 && f < .9 && Math.abs(y - (2.0 + k * .42 + f * .75)) < .26) return { c: "#f1efe8", l: 1, b: .3 };
    if (v > .35 && s < .56) return { c: X.M("#4a3a2c", "#58462f", w), saum: ["#6d573f", .1], b: .46 };
    return { c: X.M("#2f343b", "#3c4249", w), saum: ["#474e55", .08], b: .46 }; },
  schwinge(g, i, n, seite) { if (seite === "u") return alt.schwinge(g, i, n, seite); return g === "HS" ? { c: "#2d261f", saum: ["#463a2e", .1] } : g === "AS" ? { c: "#3b3025", saum: ["#59483a", .14] } : g === "ST" ? { c: "#1f1c19" } : { c: X.M("#4b3a2a", "#594632", i % 3 / 2), saum: ["#755d43", .16] }; },
  d3: { schlag: 6, auge: { vor: .2 }, wesen: { kopfruck: .26, gewichte: { tauchen: .2, gruendeln: 0, picken: 3, schwimmen: 5, schwanzwackeln: 3.5 } } } });
