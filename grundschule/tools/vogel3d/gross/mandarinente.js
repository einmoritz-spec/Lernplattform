const E = require("./_enten-gaense.js");
module.exports = (alt, kleid, X) => {
  const k = E.kopf(alt, { backe: .9, hoch: 1.08 }), erpel = !kleid;
  /* Schopf hängt nach hinten in den Nacken, sonst sitzt ein eckiger Helm auf dem Kopf */
  const tief = [[0, 1, .9], [-.7, .85, .8], [-1.1, .8, .8]]; k.plus = k.plus.map((p, i) => i === 1 || i === 2 ? [p[0], p[1] + tief[i][0], p[2], p[3], p[4] * tief[i][1], p[5] * tief[i][2], p[6]] : p);
  return { ...k, fluegel: E.fluegel(alt), schwinge: E.ruecken(alt), schwanz: E.schwanz(alt), d3: { wesen: E.WESEN },
    /* die Segel: nach hinten gelegte, oben runde Dreiecke statt zweier aufrechter Pappen */
    ...(erpel ? { zusatz(v) { const { V, F, M } = X; for (const z of [1, -1]) { const l = 8.6, b = 6.4, a = [-3.4, 6.8, z * 2.4], d = V.norm([-.66, .76, z * .06]), q0 = V.norm([.70, .72, 0]);
      v.feder(l, b, 12, 6, (t, q) => ({ p: V.add(V.add(a, V.mul(d, l * t)), V.add(V.mul(q0, b * .5 * q * (.35 + .9 * t) - 2.4 * t * t), [0, 0, z * .3 * Math.sin(t * 3)])), n: V.norm([.05, .15, z]) }),
        (t, q) => F(q * z > .86 || q < -.86 ? "#e6e2d8" : t > .9 ? "#8a3f1e" : M("#b9602a", "#d8782c", t)), { glanz: .4 }, 2.6, 2); } } } : {}) };
};
