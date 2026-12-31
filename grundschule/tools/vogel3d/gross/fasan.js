const { fluegel, mitMulde, nackenKurz } = require("./_sth");
/* Hahn: Decken weich von graubraun zu kastanienrot am Rücken. Henne: überall dasselbe Fleckenmuster, keine Blöcke */
module.exports = (alt, kleid, X) => nackenKurz(alt, mitMulde(alt, {
  auge: kleid === "w" ? { ...alt.auge, r: .19 } : { ...alt.auge, r: .2, farbe: "#e8b04a", ring: "#2a0d0c", pupille: .45 },
  bein: { ...alt.bein, flug: [-1, .3], hose: 1.6, hoseFarbe: kleid === "w" ? "#a98f6c" : "#5d3522" },
  kette: [[-27, 17.8, 1, 1.6], [-11.5, 19, 3.5, 1.1], [-3.4, 20.6, 6.5, 1.05], [4, 22.8, 7.3, 1.04], [9.6, 27, 5.5, 1.02], [12.4, 31.9, 3.5, .98], [13.4, 36.4, 2.75, .96], [15.2, 39.2, 2.8, .9]],
  fluegel: { ...alt.fluegel, schulter: [9, 27], spitze: [-14, 18.2], hoehe: 12, aussen: 2.2, armEnde: .66 }, schwanz: { ...alt.schwanz, ort: [-15.5, 18.4], winkel: 3, dach: .9, breite: 3.6 }, plus: alt.plus.slice(0, 1).concat([[-1.6, 15.6, 2.6, 2.4, 3, 1.9, 2.4]]),
  schwinge: kleid === "w"
    ? fluegel(alt, (u, v, g) => g === "HS" ? "#7b6c59" : X.M("#75604a", "#8a7259", X.weich(.3, .9, v)), { saum: ["#c3ab87", .14], muster: ["#4a3828", 5, .55] })
    : fluegel(alt, (u, v, g) => {
      if (g === "HS") return Math.sin(u * 44) > .55 && u > .6 ? "#8f7d62" : "#6c5b47";
      const decke = X.M("#96795a", "#8b4a27", X.weich(.55, .85, v));
      return X.M(decke, "#806040", X.weich(.30, .6, u));
    }, { saum: ["#6a4128", .15] }),
  d3: { schlag: 5.5, gleiten: .3, wesen: { kopfruck: .18, gewichte: { lauern: 0, schreiten: 4, picken: 3.5 } } },
}));
/* Nacken beim Picken: sehr kurze, ganz anliegende Federn, sonst stehen sie dort als Buckel aus Stacheln hoch */
const rund = module.exports;
module.exports = (alt, kleid, X) => { const o = rund(alt, kleid, X), f = o.farbe; return { ...o, farbe(p) { const r = f.call(this, p); if (!r || p.v < .1 || p.s < .42 || p.s > .86) return r; const c = r.c ? r : { c: r }; return { ...c, l: (c.l ?? 1) * .18, heb: 0 }; } }; };
