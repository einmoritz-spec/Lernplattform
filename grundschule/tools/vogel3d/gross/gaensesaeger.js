const E = require("./_enten.js");
module.exports = (alt, kleid, X) => {
  const { V, F, M } = X, erpel = !kleid;
  const K = [18.2, 16.4, 3.6], r = K[2], schwinge = E.schulter(alt, X, "#141517", "#17181b", "#f2f0ea");
  return E.form(alt, X, { schlag: 7.5, typ: "saeger", m: 1, lang: 1.05, tief: 1.2, kopf: K, hals: [2.85, 2.5], schnabel: 1.15, ...(erpel ? { schwinge, fluegel: { schulterfedern: 1.15 } } : {}), d3: { wesen: E.WESEN.saeger },
    /* voller, eckiger Hinterkopf */ plus: erpel ? [[K[0] - .85 * r, K[1] + .02 * r, 0, .75 * r, .72 * r, .52 * r, .5 * r]] : [],
    /* Schwarz nur auf dem Rücken */ feder: (c, p, w) => { if (erpel && p.s < .62 && p.s > .2 && p.v < .78 && Math.max(...w(c)) < .5) return { c: "#f0ede6", l: 1.1, b: .5 }; return c; } });
};
