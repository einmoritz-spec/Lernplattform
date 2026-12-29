const E = require("./_enten.js");
module.exports = (alt, kleid, X) => {
  const { V, F, M } = X, erpel = !kleid;
  const schwinge = E.schulter(alt, X, "#141517", (t, q) => q > .3 ? "#121316" : "#f0efeb", "#f3f2ee");
  return E.form(alt, X, { typ: "saeger", m: .68, hoch: 1.16, lang: .95, tief: .7, weich: .3, zart: .5, kopf: [10.9, 12, 3.3], schnabel: .92, ...(erpel ? { schwinge, fluegel: { schulterfedern: 1.15 } } : {}), d3: { wesen: E.WESEN.saeger },
    /* Körper weiß, Schwarz nur schmal auf dem Rücken, zwei feine schwarze Linien an der Brustseite, runde Augenmaske */ feder: (c, p, w) => { if (!erpel) return c; const x = p.x / .68, y = p.y; if (p.s > .72 && p.kx > .05) { const d = Math.hypot((p.kx - .68) / .46, (p.ky - .06) / .37), q = w(c); if (d < 1) return { c: "#121317", glanz: .4, l: .6, b: .6 }; return Math.max(...q) < .4 ? { c: "#f2f1ed", l: .9 } : c; } if (p.s > .62) return c;
      /* je Bildpunkt der Feder gerechnet, sonst zerfallen die Linien in Kleckse. Federn liegen von vorn nach hinten */
      const linie = X1 => { const l1 = Math.abs(X1 - 10.2 + (y - 4) * .28), l2 = Math.abs(X1 - 6.4 + (y - 4) * .28); return l1 < .55 || l2 < .42 && y > 2; };
      if (p.v < .8 && p.v > -.4 && x > 3 && x < 14) { const le = alt.feder.rumpf * .85 * .5 / .68; return { c: t => linie(x - le * (t - .4)) ? "#17181b" : "#f2f1ed", l: .5, b: .95, heb: 0 }; }
      if (x < -13) return c; if (p.v < .84) { const g = x < 2 && p.v < .35; return { c: g ? "#dcdcda" : "#f2f1ed", l: 1.1, b: .5, ...(g ? { muster: ["#c9cacb", 7, 9] } : {}) }; } return c; } });
};
