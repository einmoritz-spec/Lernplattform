const E = require("./_enten.js");
module.exports = (alt, kleid, X) => {
  const { V, F } = X, erpel = !kleid;
  /* Spiegel: die blauen Armschwingen beginnen gleich hinter der weißen Binde der großen Decken */
  const schwinge = (g, i, n, seite) => g === "AS" && seite !== "u" ? { c: t => t > .94 ? "#efede8" : t > .87 ? "#101217" : t > .2 ? "#2b3f96" : "#6a6159", glanz: 1 } : g === "GD" && seite !== "u" ? { c: t => t > .93 ? "#14161a" : t > .78 ? "#ebe8e2" : kleid === "w" ? "#5d4c3c" : "#766d65" } : g === "SF" && seite !== "u" && erpel ? (i < 6 ? { c: "#8b8178" } : i < 12 ? { c: "#b5aea5", saum: ["#a39b92", .05] } : { c: "#6b4c39", saum: ["#7d5f4b", .06] }) : alt.schwinge(g, i, n, seite);
  return E.form(alt, X, { weib: !!kleid, /* der weiße Halsring ist im Nacken offen */ feder: (c, p, w) => { if (erpel && p.s > .52 && p.v > .5 && Math.min(...w(c)) > .6) c.c = "#33241f"; return c; }, m: 1, flanken: .26, schwinge, fluegel: { flanke: .3, hoehe: 7.2, schulterfedern: 1.7 }, kopf: [16.4, 19.2, 4.05], schnabel: .88, plus0: alt.plus.slice(0, 4),
    /* Erpellocken: vier nach vorn eingerollte schwarze Federn über dem Bürzel */
    ...(erpel ? { zusatz: v => { for (const [z, l, k] of [[.5, 6.2, 0], [-.5, 6.2, 0], [1.2, 5.2, .25], [-1.2, 5.2, .25]]) { const a = [-19.2 - k, 9.0, z]; let W = []; let p = a, w = 2.75; for (let i = 0; i <= 14; i++) { W.push([p, w]); p = [p[0] + Math.cos(w) * l / 14, p[1] + Math.sin(w) * l / 14, p[2]]; w -= .05 + i * .034; }
      v.feder(l, 1.5, 14, 2, (t, q) => { const i = Math.min(13, Math.floor(t * 14)), f = t * 14 - i, A = W[i], B = W[i + 1], g = A[1] + (B[1] - A[1]) * f; return { p: [A[0][0] + (B[0][0] - A[0][0]) * f, A[0][1] + (B[0][1] - A[0][1]) * f, z + q * .55], n: V.norm([-Math.sin(g), Math.cos(g), q * .4]) }; }, () => F("#14181a"), { glanz: .6 }, 2.6, 2); } } } : {}) });
};
