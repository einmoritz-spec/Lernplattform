const E = require("./_enten.js");
module.exports = (alt, kleid, X) => {
  const { V, F } = X, K = [15.4, 15.2, 3.1], r = K[2], farbe = kleid ? ["#8a5a3f", "#6f452f"] : ["#14271f", "#1d3a2e"];
  /* Doppelschopf: zwei zerzauste Büschel aus dünnen Federn, einer am Hinterkopf, einer im Nacken */
  const zusatz = v => { let n = 3; const w = () => (n = n * 16807 % 2147483647, n / 2147483647); for (const [h, wi, l0] of [[.52, 160, 5.2], [-.10, 180, 4.6]]) for (let i = 0; i < 13; i++) { const z = (w() - .5) * 1.5, a = [K[0] - r * (h > 0 ? .75 : .95), K[1] + r * (h + (w() - .5) * .42), z], g = (wi + (w() - .5) * 34) * Math.PI / 180, l = l0 * (.65 + .5 * w()) * (kleid ? .85 : 1), d = [Math.cos(g), Math.sin(g), z * .12], fall = .5 + w(), c = farbe[i % 2];
    for (const s of [1, -1]) v.feder(l, .6, 8, 2, (t, q) => ({ p: [a[0] + d[0] * l * t, a[1] + d[1] * l * t - fall * t * t + q * .24 * (1 - .7 * t), z + d[2] * l * t + s * .03], n: V.norm([-.2, .5, s]) }), () => F(c), { glanz: .3 }, 60 - .001, 1); } };
  return E.form(alt, X, { typ: "saeger", m: .88, hoch: 0.98, brust: -.3, kopf: K, hals: [2.3, 2.1], schnabel: .95, zusatz, d3: { wesen: E.WESEN.saeger } });
};
