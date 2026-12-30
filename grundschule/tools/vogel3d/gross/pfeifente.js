const E = require("./_enten.js");
module.exports = (alt, kleid, X) => {
  const { V, F, M } = X, erpel = !kleid;
  const schwinge = E.schulter(alt, X, "#9a9da2", "#a3a6ab", "#adb0b4");
  return E.form(alt, X, { schlag: 8.5, weib: !!kleid, m: .83, lang: 1.02, heck: .5, flanken: .30, brust: .3, zart: .55, kopf: [13.8, 17, 3.8], schnabel: .85, ...(erpel ? { schwinge } : {}), fluegel: { flanke: .5, schulterfedern: 1.15 },
    /* Kopf leuchtend rostrot ohne Punkte, Flanke hell blaugrau */ feder: (c, p, w) => { if (!erpel) return c; if (p.s > .7) delete c.muster; if (erpel && p.s > .7) { const q = w(c); if (q[0] > q[1] * 1.25 && q[0] > q[2] * 1.25) c.c = V.mul(q, 1.6); } const q = w(c); if (p.s < .66 && Math.abs(q[0] - q[2]) < .06 && q[0] > .3 && q[0] < .75) c.c = [q[0] * 1.12, q[1] * 1.15, q[2] * 1.22]; return c; } });
};
