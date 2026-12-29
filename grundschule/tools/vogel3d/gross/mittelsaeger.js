const E = require("./_enten.js");
module.exports = (alt, kleid, X) => {
  const { V, F, M } = X, erpel = !kleid;
  const K = [15.4, 14.4, 3.1], r = K[2], farbe = kleid ? ["#8a5a3f", "#6f452f"] : ["#14271f", "#1d3a2e"];
  /* Doppelschopf: zwei zerzauste Büschel feiner Strähnen, nach hinten und leicht nach unten hängend */
  const zusatz = v => { let n = 3; const w = () => (n = n * 16807 % 2147483647, n / 2147483647); for (const [h, wi, l0] of [[.48, 172, 7.4], [-.12, 192, 6.8]]) for (let i = 0; i < 46; i++) { const z = (w() - .5) * 1.5, a = [K[0] - r * (h > 0 ? .72 : .92), K[1] + r * (h + (w() - .5) * .42), z], g = (wi + (w() - .5) * 26) * Math.PI / 180, l = l0 * (.6 + .5 * w()) * (kleid ? .85 : 1), d = [Math.cos(g), Math.sin(g), z * .12], fall = 1.6 + w() * 1.8, c = farbe[i % 2];
    for (const s of [1, -1]) v.feder(l, .24, 8, 2, (t, q) => ({ p: [a[0] + d[0] * l * t, a[1] + d[1] * l * t - fall * t * t + q * .16 * (1 - .7 * t), z + d[2] * l * t + s * .03], n: V.norm([-.2, .5, s]) }), () => F(c), { glanz: .3 }, 60 - .001, 1); } };
  const schwinge = E.schulter(alt, X, "#151617", "#1a1b1d", "#f0eee8");
  return E.form(alt, X, { typ: "saeger", m: .88, hoch: .98, tief: .9, brust: -.3, weich: .4, zart: .3, kopf: K, hals: [2.3, 2.1], schnabel: 1.02, zusatz, ...(erpel ? { schwinge, fluegel: { schulterfedern: 1.15 } } : {}), d3: { wesen: E.WESEN.saeger },
    /* großes weißes Flügelfeld zwischen schwarzem Rücken und grauer Flanke, Brustseite schwarz mit weißen Flecken */ feder: (c, p, w) => { if (!erpel || p.s > .62) return c; const x = p.x / .88, y = p.y; if (x > 4.6 && x < 7.6 && y > 1.6 && y < 9) { const f = Math.hypot(((x * 1.0 + 20) % 1.6 - .8) / .8, ((y + (Math.floor((x + 20) / 1.6) % 2) * 1 + 20) % 2 - 1) / 1); return { c: f < .72 ? "#f0eee8" : "#19191b", l: .55, b: .8 }; } if (p.v < .8 && p.s > .2 && Math.max(...w(c)) < .3) return { c: "#eeece6", l: 1.1, b: .5 }; return c; } });
};
