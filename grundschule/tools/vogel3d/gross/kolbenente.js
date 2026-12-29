const E = require("./_enten.js");
module.exports = (alt, kleid, X) => {
  const { V, F, M } = X, erpel = !kleid;
  const schwinge = E.schulter(alt, X, "#8b7765", "#94806c", "#9c8873");
  return { gruendelt: true, ...E.form(alt, X, { typ: "tauch", m: .92, hoch: 1.02, heck: .8, kopf: [14.4, 17.4, 4.4], schnabel: .92, ...(erpel ? { schwinge } : {}), d3: { schlag: 6.5, wesen: { gewichte: { gruendeln: 2.5, tauchen: 2.5, picken: .6 } } },
    /* Rücken hell graubraun, vorn am Flügel ein weißer Schulterstrich */ feder: (c, p, w) => { if (erpel && p.s > .7) { const q = w(c); if (q[0] > q[1] * 1.25 && q[0] > q[2] * 1.25) c.c = V.mul(q, 1.15); } if (erpel && p.s < .62) { const q = w(c), x = p.x / .92; if (x > 5.9 && x < 8.2 && p.y > 7.4 && p.y < 11.6) return { c: "#efece4", l: .5, b: .85, heb: 0 }; if (q[0] > q[2] * 1.2 && q[0] < .6 && q[0] > .2) c.c = V.mul(q, 1.45); } return c; } }) };
};
