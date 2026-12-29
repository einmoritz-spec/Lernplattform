const { fluegel, specht } = require("./_sth");
/* dunkler Flügel, nur feine helle Fleckenreihen auf den Schwingen */
module.exports = (alt, kleid, X) => ({
  ...specht(alt),
  auge: { ...specht(alt).auge, ring: "#8f8d86" },
  schwinge: fluegel(alt, (u, v, g) => u > .45 && v < .6 && (g === "HS" || g === "AS" || g === "TF") && Math.sin(u * 52) > .72 && Math.sin(v * 30 + u * 8) > -.3 ? "#d6d4cc" : "#1c1c20"),
});
