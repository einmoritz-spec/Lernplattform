const { fluegel, farbe, specht } = require("./_sth");
/* wie Buntspecht, das Schulterfeld etwas kleiner und die Fleckenreihen dichter */
module.exports = (alt, kleid, X) => ({
  ...specht(alt),
  /* der Bartstreif erreicht den Schnabel nicht */
  farbe: farbe(alt, p => p.s > .6 && p.kx > -.3 && p.ky < -.4 && p.ky > -.95 ? { c: X.M("#e6e2d6", "#d8d4c8", p.w), b: .34 } : null),
  schwinge: fluegel(alt, (u, v, g) => {
    const feld = Math.hypot((u - .28) / .17, (v - .74 + (u - .28) * .55) / .18), bank = u > .42 && v < .66 && Math.sin((u - .42) * 84) > .45;
    return feld < 1.2 ? X.M("#1c1d21", "#eeebe2", X.weich(1.15, .9, feld)) : bank && g !== "KD" ? "#e6e3d9" : "#1c1d21";
  }),
});
