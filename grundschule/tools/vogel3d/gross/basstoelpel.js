/* Basstölpel: spitzes Heck in der Rückenlinie (die Schwingen kreuzen darüber), schmale schwarze Augenmaske statt schwarzem Bart */
module.exports = (alt, kleid, X) => {
  const K = alt.kette[0], G = require("./_gaense-taucher.js"), weiss = ["#f6f4e2", "#efeddb"];
  return {
    schwanz: { ...alt.schwanz, winkel: (alt.schwanz.winkel ?? 0) - 6, breite: alt.schwanz.breite * 1.5, ruhe: 12, dach: .3, laengen: alt.schwanz.laengen.map(l => l * .8) },
    plus: [...(alt.plus || []), [K[0] - 1, K[1] - .5, 0, K[2] * 2, K[2] * .85, K[2] * 1.2, K[2]]],
    farbe(p) {
      if (p.s < .86 || p.kx < .5 || p.ky < -.7 || p.ky > .7) return alt.farbe.call(this, p);
      const maske = p.kx > .86 && Math.abs(p.ky - .10 + (p.kx - .8) * .3) < .09;
      return maske ? { c: "#22262b", l: .45, b: .4 } : { c: X.M("#d6b777", "#e0c78f", p.w), l: .55 };
    },
    /* warmes Weiß wie am Körper, sonst wirkt der Flügel bläulich */
    schwinge(g, i, n, seite) { const o = alt.schwinge(g, i, n, seite); if (g === "HS" && seite !== "u") return { c: "#1d1c1e", saum: ["#3a393b", .08] }; return seite !== "u" && !["HS", "HD"].includes(g) ? { c: X.M(...weiss, i % 3 / 2), saum: ["#ddd8c8", .12] } : o; },
    d3: { ...alt.d3, schlag: 2.4, gleiten: .6, wesen: { gewichte: { gruendeln: 0, picken: 0, tauchen: 0, schwimmen: 4, fluegelschlagen: .8, schlafen: .6 } } },
  };
};
