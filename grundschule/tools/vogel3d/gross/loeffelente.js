const E = require("./_enten.js");
module.exports = (alt, kleid, X) => {
  const { V, F, M } = X, erpel = !kleid;
  const schwinge = E.schulter(alt, X, "#1b1c1e", E.streif("#17181a", "#f0eee8", .6), (t, q) => q > .15 ? "#1a1b1d" : "#f3f1eb");
  return E.form(alt, X, { schlag: 8.5, weib: !!kleid, m: .86, hoch: .94, lang: .97, tief: .5, flanken: .42, brust: .8, heck: .8, spatel: 1.75, kopf: [14.7, 14.9, 3.5], schnabel: .95, ...(erpel ? { schwinge } : {}), fluegel: { flanke: .5, schulterfedern: 1.15 },
    feder: (c, p, w) => { if (erpel && p.s < .66) { const q = w(c); if (q[0] > q[1] * 1.6 && q[0] > .25) c.c = [q[0] * 1.35, q[1] * 1.45, q[2] * 1.2]; } return c; } });
};
