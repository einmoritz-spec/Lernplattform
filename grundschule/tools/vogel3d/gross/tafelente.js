const E = require("./_enten.js");
module.exports = (alt, kleid, X) => {
  const { V, F, M } = X, erpel = !kleid;
  const K = [11.9, 14.2, 3.65], r = K[2], schwinge = E.schulter(alt, X, "#b4b5b6", "#bcbdbe", "#c4c5c5");
  return E.form(alt, X, { typ: "tauch", m: .78, hoch: 1.04, lang: .95, ruecken: .8, zart: .5, kopf: K, schnabel: .95, ...(erpel ? { schwinge, fluegel: { schulterfedern: 1.15 } } : {}), d3: { schlag: 7, wesen: E.WESEN.tauchente },
    /* Stirn läuft flach in den Schnabel */ plus: [[K[0] + .66 * r, K[1] + .10 * r, 0, .60 * r, .36 * r, .42 * r, .45 * r]], feder: (c, p, w) => { /* Nacken schwarz bis unter den Kopf, sonst zieht sich im Flug ein roter Keil über den Rücken */ if (erpel && p.s > .5 && p.s < .74 && p.v > .3) return { ...c, c: "#17181a" }; if (erpel && p.s > .7) { const q = w(c); if (q[0] > q[1] * 1.25 && q[0] > q[2] * 1.25) c.c = V.mul(q, 1.5); } return c; } });
};
