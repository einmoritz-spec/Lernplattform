const { fluegel, farbe, specht } = require("./_sth");
/* schmale, unterbrochene weiße Querbinden auf schwarzem Flügel, die Schulter bleibt schwarz. Weibchen: nur die Stirn hell, Scheitel schwarz */
module.exports = (alt, kleid, X) => ({
  ...specht(alt),
  schnabel: { ...alt.schnabel, laenge: alt.schnabel.laenge * .8 },
  ...(kleid === "w" ? { farbe: farbe(alt, p => p.s > .6 && p.ky > .42 && p.kx < .22 ? { c: "#1b1c20", b: .34 } : null) } : {}),
  schwinge: fluegel(alt, (u, v) => u > .17 && u < .9 && Math.sin(u * 62 + v * 1.6) > .62 && Math.sin(v * 17 + u * 9) > -.62 ? "#e4e0d6" : "#1c1d21"),
});
