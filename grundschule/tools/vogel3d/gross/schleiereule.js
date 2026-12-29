"use strict";
const { eule, klemm } = require("./_greife-eulen.js");
/* Schleiereule: weißes Herzgesicht mit rostbraunem Rand, kleine schwarze Augen, rostiger Fleck am inneren Augenwinkel, Schnabel fast im Gefieder, oben goldgelb mit grauem Perlmuster */
module.exports = (alt, kleid, H) => { const { M, weich } = H, herz = [[0, .50], [.12, .74], [.38, .92], [.66, .80], [.84, .46], [.82, .04], [.62, -.42], [.32, -.82], [0, -1.0]];
  const form = (y, z) => { let d = 1e9, innen = false; const P = [...herz, [-.4, -.8], [-.4, .8]]; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; if (i < herz.length - 1) { const t = klemm(((z - a[0]) * (b[0] - a[0]) + (y - a[1]) * (b[1] - a[1])) / ((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2)); d = Math.min(d, Math.hypot(z - a[0] - (b[0] - a[0]) * t, y - a[1] - (b[1] - a[1]) * t)); } if (a[1] > y !== b[1] > y && z < a[0] + (y - a[1]) / (b[1] - a[1]) * (b[0] - a[0])) innen = !innen; } return innen ? -d : d; };
  return eule(alt, H, { spreite: { knick: [.08, 9] },
    ton: .7, gross: 0.67, lid: .66, neig: -.04, auge: { farbe: "#1d1210", pupille: .8, ring: "#1b120e" }, schnabel: { laenge: 1.7, ort: [.90, -.26], winkel: -62 }, wesen: { gewichte: { kopfwippen: 1.6, schlafen: 2, schreiten: 0, picken: 0 } },
    gesicht: { form, ab: .5, scheibe: ["#ece6da", "#faf7f0"], ringe: 0, augen: "#d6bfa4", augenweit: .10, augenstark: .5, rand: "#a8622a", randBreit: .10, striche: [[[[.20, -.02], [.12, -.16]], "#b3713c", .055, .9]] },
    kopf(p) { return p.kx > .1 && p.ky < -.55 ? { c: "#f0eadd", b: .34 } : { c: M(M("#cf9b55", "#dfb574", p.w), "#a39a92", weich(.5, .8, p.r) * .6), muster: p.w > .75 ? ["#f3ead8", 8, .07] : p.w < .18 ? ["#5b4a3c", 8, .07] : null, b: .36 }; },
    unten(p) { return { c: M("#f1ecdf", "#e8d4ae", weich(.5, .9, p.r) * .7), muster: p.w > .90 ? ["#5d4c40", 4, .11] : null, b: .42 }; },
    oben(p) { return { c: M(M("#d09c57", "#dfb677", p.w), "#9c958e", weich(.42, .72, p.r) * .75), muster: p.w > .75 ? ["#f3ead8", 8, .06] : p.w < .18 ? ["#5b4a3c", 4, .09] : null, b: .36 }; },
    schwinge(g, i, n, seite, f) { return seite === "u" || !/^(GD|MD|KD|SF)$/.test(g) ? f : { c: t => M(M("#d2a05c", "#dcb478", (i * 7 % 5) / 5), "#97908a", weich(.35, .85, t) * (.35 + (i * 3 % 5) * .12)), muster: i % 3 === 1 ? ["#f3ead8", 8, .035] : i % 3 ? ["#5f5046", 8, .03] : null }; },
  }); };
