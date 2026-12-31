const { fluegel, farbe, mitMulde } = require("./_sth"), kraeftig = require("./_farben");
/* Ansitzjäger: sitzt still, wippt mit dem Kopf, läuft nicht. Schwirrender, gerader Flug. Flügel blaugrün, auf den Decken Reihen kleiner türkiser Tupfen */
module.exports = (alt, kleid, X) => kraeftig(X, mitMulde(alt, {
  kette: [[-3.3, .8, .62, .95], [-2.45, 1.85, 1.35, .95], [-1.15, 3.4, 2.15, 1], [.05, 5.05, 2.32, 1.03], [.95, 6.6, 2.0, 1], [1.5, 7.85, 1.78, .98], [2.1, 8.65, 1.72, .94]],
  fluegel: { ...alt.fluegel, schulter: [1, 7], spitze: [-4.3, -.1], hoehe: 3.5, aussen: .75, armEnde: .68 },
  bein: { ...alt.bein, hose: 0, lauf: .55, dicke: .17 },
  /* Kinn und Kehle weiß, der blaue Bartstreif bleibt an der Seite */
  farbe: farbe(alt, p => p.s > .64 && p.ky < -.42 && p.ky > -1.7 && p.kx > -.55 && (p.kz < .62 || p.ky < -.72) ? { c: X.M("#e6e0d3", "#efeade", p.w), b: .34 } : null),
  schwinge: fluegel(alt, (u, v, g) => {
    if (g === "HS") return X.M("#1d5b69", "#26343c", X.weich(.5, .8, u));
    const grund = X.M("#1b6a80", "#1f7f92", X.weich(.2, .9, v)), r = Math.floor(u / .075), a = u / .075 - r - .5, b = ((v * 9 + r * .5) % 1 + 1) % 1 - .5;
    return u < .46 && g !== "AS" ? X.M(grund, "#62c3d6", X.weich(.30, .12, Math.hypot(a, b)) * .85) : grund;
  }, { glanz: .5 }),
  d3: { schlag: 9, wesen: { gewichte: { schreiten: 0, picken: 0, lauern: 0, strecken: .2, schauen: 5, kopfwippen: 2.5 } } },
}), alt, { satt: 1.55, hell: 1.2 });
