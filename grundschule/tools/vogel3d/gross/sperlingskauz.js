"use strict";
const { eule, klemm } = require("./_greife-eulen.js");
/* Sperlingskauz: starengroß, runder kleiner Kopf mit feinen Punkten, kurze weiße Brauen, kleine gelbe Augen, weiße Unterseite mit braunen Strichen; Scheingesicht am Hinterkopf aus der Werkstatt */
module.exports = (alt, kleid, H) => { const { M } = H; return eule(alt, H, { spreite: { arm: .80, hand: .82, tief: .92 },
  ton: .55, gross: .84, lid: .44, neig: -.22, auge: { farbe: "#f2ce2c", pupille: .46, ring: "#20160f" }, schnabel: { laenge: .78 }, wesen: { gewichte: { kopfwippen: 1.4, schwanzwackeln: 2, schlafen: .8, rufen: 1.4, schreiten: 0, picken: 0 } },
  gesicht: { scheibe: ["#7d6853", "#bdb09b"], ab: .58, ringe: .55, augen: "#54443a", augenweit: .08, augenstark: .7, randBreit: .02, striche: [[[[.05, -.14], [.12, .16], [.26, .36], [.44, .40]], "#f2ecdf", .07, .5], [[[.08, -.20], [.20, -.38], [.40, -.40]], "#e8dfce", .07, .6]] },
  kopf(p) { if (p.kx < -.35 && Math.hypot((Math.abs(p.kz) - .40) * .9, p.ky - .10) < .34) { const d = Math.hypot((Math.abs(p.kz) - .40) * .9, (p.ky - .10) * 1.2) + (p.w - .5) * .12; return { c: d < .15 ? "#33251b" : d < .30 ? M("#c9bba2", "#8d745a", p.w) : "#735840", b: .34 }; } return { c: M("#6b513b", "#806246", p.w), muster: p.w > .35 ? ["#e8dcc6", 4, .06] : null, b: .38 }; },
  unten(p) { const oben = klemm((p.y - this.kette[2][1]) / (this.kette[4][1] - this.kette[2][1])), seite = klemm(Math.abs(p.z) / this.kette[3][2]); return { c: M("#f2eee4", "#e3dac8", p.w), muster: p.w > .72 - seite * .4 ? ["#6e5139", 1, .16 + .16 * oben * seite] : null, b: .42, l: 1.1 }; },
  oben(p) { return { c: M("#6b513b", "#806246", p.w), muster: p.w > .5 ? ["#e8dcc6", 4, .07] : null, b: .4 }; },
  schwinge(g, i, n, seite, f) { if (g === "ST" && seite === "u") return { c: t => Math.sin(t * 27) > .66 ? "#ddd3c0" : "#6b5644" }; return seite === "u" || !/^(GD|MD|KD|SF)$/.test(g) ? f : { c: M("#664c37", "#7d5f44", (i * 7 % 5) / 5), saum: ["#8f7152", .2], muster: i % 3 === 0 ? ["#ebe1cd", 4, .06] : null }; },
}); };
