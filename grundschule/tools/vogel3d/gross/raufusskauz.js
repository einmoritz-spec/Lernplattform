"use strict";
const { eule, klemm } = require("./_greife-eulen.js");
/* Raufußkauz: großer eckiger Kopf, fast weißer Schleier mit dunklem Rand, hochgezogene Brauen (erstaunter Blick), dunkler Keil zwischen Auge und Schnabel, Füße dicht befiedert */
module.exports = (alt, kleid, H) => { const { M, weich } = H; return eule(alt, H, { spreite: { },
  ton: .55, gross: .92, lid: .80, neig: .04, auge: { farbe: "#f4cf30", pupille: .46, ring: "#14100c" }, schnabel: { laenge: 1.05 }, wesen: { gewichte: { kopfwippen: .6, schlafen: 2, schreiten: 0, picken: 0 } },
  gesicht: { scheibe: ["#ddd4c4", "#f2ede2"], ab: .64, hoch: .80, tief: 1.0, ringe: .1, seite: 1.1, augen: "#4a392c", augenweit: .10, augenstark: .8, rand: "#35241a", randBreit: .12, striche: [[[[.20, -.02], [.12, -.18]], "#33251c", .08, .7], [[[.10, .34], [.24, .58], [.46, .74]], "#fbf8f1", .09, .7]] },
  kopf(p) { return { c: M("#6d4f39", "#83634a", p.w), muster: p.w > .4 ? ["#ece2cf", 4, .09] : null, b: .4 }; },
  unten(p) { const f = p.r > .54 ? weich(.54, .66, p.r) : 0; return { c: M(M("#f2ede2", "#e6ddcb", p.w), M("#94744f", "#b0926c", p.w), f * .85), b: .42, l: 1.1 }; },
  oben(p) { return { c: M("#6d4f39", "#83634a", p.w), muster: p.r > .5 ? ["#efe6d5", 4, .12] : null, b: .4 }; },
  schwinge(g, i, n, seite, f) { return seite === "u" || !/^(GD|MD|KD|SF)$/.test(g) ? f : { c: M("#6b4d37", "#80604a", (i * 7 % 5) / 5), saum: ["#94755a", .2], muster: i % 3 === 0 ? ["#f2eadb", 4, g === "SF" ? .12 : .09] : null }; },
}); };
